import { createHmac, timingSafeEqual } from 'node:crypto';
import { config } from '../config/env.js';

// Single-admin login. ADMIN_PASSWORD enables the CRM; sessions are HMAC-signed cookies.
const PASSWORD = config.adminPassword;
const SECRET = config.sessionSecret || `crm:${PASSWORD}`;
const COOKIE = 'crm_session';
const TTL = 7 * 24 * 3600 * 1000;

const sign = v => createHmac('sha256', SECRET).update(v).digest('base64url');
const same = (a, b) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y); };
const hash = p => createHmac('sha256', 'pw').update(p).digest('hex');

export const adminEnabled = () => PASSWORD.length >= 8;
export const checkPassword = p => adminEnabled() && typeof p === 'string' && same(hash(p), hash(PASSWORD));

const cookieOf = req => Object.fromEntries((req.headers.cookie || '').split(';').map(c => c.trim().split(/=(.*)/s).slice(0, 2)))[COOKIE];

export function startSession(res) {
  const exp = String(Date.now() + TTL);
  const flags = `HttpOnly; SameSite=Lax; Path=/; Max-Age=${TTL / 1000}${config.cookieSecure ? '; Secure' : ''}`;
  res.setHeader('Set-Cookie', `${COOKIE}=${exp}.${sign(exp)}; ${flags}`);
}
export const endSession = res => res.setHeader('Set-Cookie', `${COOKIE}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`);

export function isAdmin(req) {
  const [exp, sig] = (cookieOf(req) || '').split('.');
  return !!(exp && sig && same(sig, sign(exp)) && Number(exp) > Date.now());
}
