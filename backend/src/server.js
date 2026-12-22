import { config } from './config/env.js';
import app from './app.js';
import { connectDB } from './config/db.js';
import { seedIfEmpty } from './services/seedData.js';

// No top-level await: some hosts load this file with require(), which rejects it.
// Requests served before MongoDB connects fall back to the JSON seed data.
app.listen(config.port, () => console.log(`API on port ${config.port} — CORS: ${config.corsOrigins.join(', ')}`));

connectDB()
  .then(ok => ok && seedIfEmpty())
  .catch(e => console.error('Database startup failed:', e.message));
