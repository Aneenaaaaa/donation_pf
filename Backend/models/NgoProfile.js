const mongoose = require('mongoose');

const ngoSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  orgName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  imageUrl: { type: String }, 
});

// Prevent OverwriteModelError in dev
module.exports = mongoose.models.NGO || mongoose.model('NGO', ngoSchema);