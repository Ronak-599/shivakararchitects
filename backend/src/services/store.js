// Small persistence layer for CRM records (leads, subscribers).
// Uses MongoDB when connected, otherwise a JSON file in data/ so the CRM
// keeps working on a machine without a database.
import mongoose from 'mongoose';
import { randomUUID } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync, renameSync, mkdirSync } from 'node:fs';
import { config } from '../config/env.js';
import { dbOnline } from '../config/db.js';
import path from 'node:path';


export function createStore(name, Model) {
  const file = path.join(config.storeDir, `${name}.store.json`);
  let queue = Promise.resolve(); // serialises file writes

  const readFile = () => existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : [];
  const writeFile = docs => {
    mkdirSync(config.storeDir, { recursive: true });
    const tmp = `${file}.tmp`;
    writeFileSync(tmp, JSON.stringify(docs, null, 2));
    renameSync(tmp, file);
  };
  const mutate = fn => (queue = queue.then(() => {
    const docs = readFile();
    const out = fn(docs);
    writeFile(docs);
    return out;
  }));
  const fromMongo = d => { const { _id, __v, ...rest } = d; return { ...rest, id: String(_id) }; };

  return {
    mode: () => dbOnline() ? 'mongodb' : 'file',

    async all() {
      const docs = dbOnline() ? (await Model.find({}).lean()).map(fromMongo) : readFile();
      return docs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },

    async get(id) {
      if (dbOnline()) {
        if (!mongoose.isValidObjectId(id)) return null;
        const d = await Model.findById(id).lean();
        return d ? fromMongo(d) : null;
      }
      return readFile().find(d => d.id === id) || null;
    },

    async create(data) {
      const now = new Date().toISOString();
      if (dbOnline()) return fromMongo((await Model.create(data)).toObject());
      const doc = { ...data, id: randomUUID(), createdAt: now, updatedAt: now };
      await mutate(docs => { docs.push(doc); });
      return doc;
    },

    // patch: object of fields to set; returns the updated doc or null
    async update(id, patch) {
      if (dbOnline()) {
        if (!mongoose.isValidObjectId(id)) return null;
        const d = await Model.findByIdAndUpdate(id, { $set: patch }, { new: true, runValidators: true }).lean();
        return d ? fromMongo(d) : null;
      }
      return mutate(docs => {
        const d = docs.find(x => x.id === id);
        if (!d) return null;
        Object.assign(d, patch, { updatedAt: new Date().toISOString() });
        return d;
      });
    },

    async push(id, field, item) {
      if (dbOnline()) {
        if (!mongoose.isValidObjectId(id)) return null;
        const d = await Model.findByIdAndUpdate(id, { $push: { [field]: item } }, { new: true }).lean();
        return d ? fromMongo(d) : null;
      }
      return mutate(docs => {
        const d = docs.find(x => x.id === id);
        if (!d) return null;
        (d[field] ||= []).push(item);
        d.updatedAt = new Date().toISOString();
        return d;
      });
    },

    async remove(id) {
      if (dbOnline()) {
        if (!mongoose.isValidObjectId(id)) return false;
        return !!(await Model.findByIdAndDelete(id));
      }
      return mutate(docs => {
        const i = docs.findIndex(x => x.id === id);
        if (i < 0) return false;
        docs.splice(i, 1);
        return true;
      });
    },
  };
}
