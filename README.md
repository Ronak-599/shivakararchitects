# Shivakar Architects (MERN)

- **M**ongoDB + Mongoose — `backend/src/models`
- **E**xpress.js — `backend/src` (MVC: models, controllers, routes)
- **R**eact (Vite + TypeScript + React Router) — `frontend/`
- **N**ode.js

## Run it

    npm run install:all
    docker compose up -d     # starts MongoDB (or set MONGO_URI to an Atlas string in backend/.env)
    npm run dev              # React on http://localhost:3000, Express API on :5000

Without MongoDB, pages load from `backend/src/data/*.json` and leads are kept in `backend/data/leads.store.json`.
Vite proxies `/api` and `/sitemap.xml` to the backend, so the browser only talks to :3000.

## Production

    npm run build            # frontend/dist
    npm start                # API on :5000, built frontend preview on :3000

## Structure

| Path | Role |
|---|---|
| `backend/src/models` | **Model** — Mongoose schemas (Project, News, Lead, Subscriber) |
| `backend/src/controllers` | **Controller** — request handling (catalog, contact, auth, leads, sitemap) |
| `backend/src/routes` | Route tables: `publicRoutes.js`, `adminRoutes.js` |
| `backend/src/services` | Data access (MongoDB / JSON fallback store), mailer, seeding |
| `backend/src/middleware` | Admin auth, rate limiting, CORS, error handling |
| `backend/src/config` | Env and database connection |
| `backend/src/data` | `projects.json`, `news.json` seed content |
| `frontend/src/pages` | **View** — route-level pages |
| `frontend/src/components` | **View** — header, footer, hero, lightbox, admin CRM UI |
| `frontend/src/context`, `lib` | Shared state, API client, hooks |
| `frontend/public/assets` | Project images, plans, interiors |

## Editing content

Edit `backend/src/data/projects.json` or `news.json`, then `npm run seed` (replaces projects and news in MongoDB; leads and subscribers are kept).

## CRM and lead emails

Every Contact-page message is saved as a lead and emailed to `LEAD_TO`.
In `backend/.env` set `ADMIN_PASSWORD` (8+ chars), `SMTP_USER`, and `SMTP_PASS` (a Gmail App Password), restart, then open `/admin`.

## Local / live toggle

One `.env` per side, no separate environment files. Each has a LIVE block and a LOCAL block: comment out the one you are not using.

- `frontend/.env` — `VITE_API_URL`, `VITE_SITE_URL` (live: `https://api.shivakararchitects.com` / `https://shivakararchitects.com`; local: empty / `http://localhost:3000`)
- `backend/.env` — `CORS_ORIGIN`, `SITE_URL`, `COOKIE_SECURE`, `MONGO_URI`, `PORT`; secrets (`ADMIN_PASSWORD`, `SMTP_*`) sit above the toggle block

Restart `npm run dev` after changing either file. `npm run build` bakes the frontend `.env` into `frontend/dist`, so build with the LIVE block active for deployment.
