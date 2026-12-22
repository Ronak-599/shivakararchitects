import { isAdmin } from '../utils/session.js';

export const requireAdmin = (req, res, next) =>
  isAdmin(req) ? next() : res.status(401).json({ error: 'Please sign in.' });
