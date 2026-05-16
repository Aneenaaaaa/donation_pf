const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  donorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // or your donor schema
  campaignId: { type: mongoose.Schema.Types.ObjectId, ref: 'Campaign' }, // Reference to Campaign
  ngoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Ngo' },
  donorName: String,
  donorEmail: String,
  donorPhone: String,
  donorAddress: String,
  donationType: String,
  amount: Number,
  paymentMethod: String,
  transactionId: String,
  details: String,
  isAnonymous: Boolean,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Donation', donationSchema);