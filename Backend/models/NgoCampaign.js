const mongoose = require('mongoose');

const campaignSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  goal: { type: Number, required: true },
  raised: { type: Number, default: 0 },
  donors: { type: Number, default: 0 },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  category: { type: String, required: true },
  imageUrl: { type: String },
  ngoId: { type: mongoose.Schema.Types.ObjectId, ref: 'NGO', required: true },
}, { collection: 'campaigns' });

module.exports = mongoose.model('Campaign', campaignSchema);