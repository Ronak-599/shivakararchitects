import { readFileSync } from 'node:fs';
import path from 'node:path';
import { config } from '../config/env.js';
import { Project, News } from '../models/index.js';

export const load = name => JSON.parse(readFileSync(path.join(config.seedDir, `${name}.json`), 'utf8'))
  .map((doc, order) => ({ ...doc, order }));

export async function seedIfEmpty(force = false) {
  for (const [Model, name] of [[Project, 'projects'], [News, 'news']]) {
    if (force) await Model.deleteMany({});
    if (!await Model.estimatedDocumentCount()) await Model.insertMany(load(name));
  }
}
