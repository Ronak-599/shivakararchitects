import mongoose from 'mongoose';

const str = { type: String, trim: true };

export const STATUSES = ['new', 'contacted', 'qualified', 'proposal', 'won', 'lost'];
export const PRIORITIES = ['low', 'normal', 'high'];

export default mongoose.model('Lead', new mongoose.Schema({
  name: { ...str, required: true, maxlength: 120 },
  email: { ...str, required: true, maxlength: 200, lowercase: true, match: /^\S+@\S+\.\S+$/ },
  phone: { ...str, maxlength: 40 },
  type: { ...str, maxlength: 60 },
  message: { ...str, required: true, maxlength: 5000 },
  source: { ...str, default: 'website', maxlength: 40 },
  status: { type: String, enum: STATUSES, default: 'new' },
  priority: { type: String, enum: PRIORITIES, default: 'normal' },
  value: { type: Number, min: 0, default: 0 },
  followUp: { ...str, maxlength: 10 }, // YYYY-MM-DD
  notes: [{ _id: false, text: String, at: String }],
  mail: { _id: false, status: String, error: String, sentAt: String },
}, { timestamps: true }));
