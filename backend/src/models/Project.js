import mongoose from 'mongoose';

// strict:false keeps every field of a project (blocks, plans, credits...) exactly as seeded
export default mongoose.model('Project', new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  order: Number,
}, { strict: false }));
