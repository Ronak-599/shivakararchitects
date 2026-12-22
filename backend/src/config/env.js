// Loads backend/.env (toggle LIVE / LOCAL blocks there by commenting lines).
import 'dotenv/config';
import { fileURLToPath } from 'node:url';

const e = process.env;

export const config = {
  port: e.PORT || 5000,
  mongoUri: e.MONGO_URI || 'mongodb://127.0.0.1:27017/shivakar',
  corsOrigins: (e.CORS_ORIGIN || 'http://localhost:3000').split(',').map(s => s.trim()).filter(Boolean),
  siteUrl: (e.SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  adminPassword: e.ADMIN_PASSWORD || '',
  sessionSecret: e.SESSION_SECRET || '',
  cookieSecure: e.COOKIE_SECURE === 'true',
  leadTo: e.LEAD_TO || 'shivakar.architects@gmail.com',
  mail: {
    host: e.SMTP_HOST || 'smtp.gmail.com',
    port: Number(e.SMTP_PORT || 465),
    user: e.SMTP_USER,
    pass: e.SMTP_PASS,
    from: e.MAIL_FROM || e.SMTP_USER,
  },
  seedDir: fileURLToPath(new URL('../data/', import.meta.url)),
  storeDir: fileURLToPath(new URL('../../data/', import.meta.url)),
};
