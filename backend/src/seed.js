// `npm run seed` reloads projects and news from src/data/*.json into MongoDB.
import mongoose from 'mongoose';
import { config } from './config/env.js';
import { seedIfEmpty } from './services/seedData.js';

await mongoose.connect(config.mongoUri);
await seedIfEmpty(true);
console.log('Seeded projects and news.');
await mongoose.disconnect();
