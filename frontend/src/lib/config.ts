// Base URL of the Express API. Empty in local mode (Vite proxies /api to the backend);
// https://api.shivakararchitects.com in live mode. Set in .env.development / .env.production.
export const API_BASE = ((import.meta.env.VITE_API_URL as string | undefined) || '').replace(/\/$/, '');
export const apiUrl = (path: string) => `${API_BASE}${path}`;
