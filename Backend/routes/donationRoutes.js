const express = require('express');
const router = express.Router();
const Donation = require('../models/NgoDonation');

// Get all donor details for a specific NGO with campaign title
router.get('/ngo/:ngoId', async (req, res) => {
  const { ngoId } = req.params;

  try {
    const donations = await Donation.find({ ngoId })
      .populate('campaignId', 'title') // Populate campaign title only
      .sort({ createdAt: -1 });

    // Map donations to format with campaign title or 'N/A'
    const formattedDonations = donations.map(donation => ({
      donorId: donation.donorId,
      donorName: donation.donorName,
      donorEmail: donation.donorEmail,
      donorPhone: donation.donorPhone,
      donationType: donation.donationType,
      amount: donation.amount,
      paymentMethod: donation.paymentMethod,
      transactionId: donation.transactionId,
      campaignTitle: donation.campaignId ? donation.campaignId.title : 'N/A',
      isAnonymous: donation.isAnonymous,
      createdAt: donation.createdAt,
    }));

    res.json({ donations: formattedDonations });
  } catch (error) {
    console.error('Error fetching donors:', error);
    res.status(500).json({ error: 'Error fetching donor data' });
  }
});

module.exports = router;