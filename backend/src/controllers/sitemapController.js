import { listProjects } from '../services/catalog.js';

import { config } from '../config/env.js';

const SITE_URL = config.siteUrl;

export async function sitemap(req, res) {
  const pages = [['', 1], ['/projects', 0.9], ['/interiors', 0.8], ['/studio', 0.8], ['/news', 0.7], ['/contact', 0.6], ['/construction', 0.6]];
  const projects = (await listProjects()).map(p => [`/projects/${encodeURIComponent(p.id)}`, 0.8]);
  const urls = [...pages, ...projects].map(([p, pr]) => `<url><loc>${SITE_URL}${p}</loc><priority>${pr}</priority></url>`).join('');
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
}
