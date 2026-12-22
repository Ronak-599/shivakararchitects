import mongoose from 'mongoose';
import { config } from './env.js';

mongoose.set('bufferCommands', false);

export const dbOnline = () => mongoose.connection.readyState === 1;

export async function connectDB() {
  try {
    await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 4000 });
    console.log('MongoDB connected');
    return true;
  } catch (e) {
    console.warn(`MongoDB not available (${e.message}).`);
    console.warn('Pages load from src/data/*.json; leads are stored in data/*.store.json.');
    await mongoose.disconnect();
    return false;
  }
}
