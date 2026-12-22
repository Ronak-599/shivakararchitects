import mongoose from 'mongoose';

export default mongoose.model('News', new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: { type: String, required: true },
  order: Number,
}, { strict: false }), 'news');
