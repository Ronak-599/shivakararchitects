import mongoose from 'mongoose';

export default mongoose.model('Subscriber', new mongoose.Schema({
  email: { type: String, trim: true, required: true, unique: true, lowercase: true, maxlength: 200, match: /^\S+@\S+\.\S+$/ },
}, { timestamps: true }));
