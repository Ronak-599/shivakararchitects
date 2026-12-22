import { adminEnabled, checkPassword, startSession, endSession, isAdmin } from '../utils/session.js';

export const me = (req, res) => res.json({ enabled: adminEnabled(), authed: isAdmin(req) });

export function login(req, res) {
  if (!adminEnabled()) return res.status(503).json({ error: 'Set ADMIN_PASSWORD (min 8 characters) in backend/.env to enable the CRM.' });
  if (!checkPassword(req.body?.password)) return res.status(401).json({ error: 'Incorrect password.' });
  startSession(res);
  res.json({ ok: true });
}

export function logout(req, res) {
  endSession(res);
  res.json({ ok: true });
}
