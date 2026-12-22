import { dbOnline } from '../config/db.js';
import { listProjects, listNews, findProject } from '../services/catalog.js';
import { str } from '../utils/text.js';

export const health = (req, res) => res.json({ ok: true, db: dbOnline() ? 'connected' : 'fallback' });

export const getProjects = async (req, res) => res.json(await listProjects());

export async function getProject(req, res) {
  const id = str(req.params.id).trim();
  if (!id) return res.status(400).json({ error: 'Invalid project id.' });
  const project = await findProject(id);
  if (!project) return res.status(404).json({ error: 'Project not found.' });
  res.json(project);
}

export const getNews = async (req, res) => res.json(await listNews());
