// routes/campaignRoutes.js

const express = require('express');
const router = express.Router();
const Campaign = require('../models/NgoCampaign');

// Create a campaign
router.post('/', async (req, res) => {
  try {
    const {
      title,
      description,
      goal,
      startDate,
      endDate,
      category,
      imageUrl,
      ngoId,
    } = req.body;

    if (!ngoId) return res.status(400).json({ error: 'NGO ID is required' });

    const campaign = new Campaign({
      title,
      description,
      goal,
      raised: 0,
      donors: 0,
      startDate,
      endDate,
      category,
      imageUrl,
      ngoId,
    });

    await campaign.save();
    res.status(201).json({ message: 'Campaign created successfully', campaign });
  } catch (err) {
    console.error('Error creating campaign:', err);
    res.status(500).json({ error: 'Failed to create campaign' });
  }
});

// Get all campaigns
router.get('/', async (req, res) => {
  try {
    const campaigns = await Campaign.find();
    res.json({ campaigns });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch campaigns' });
  }
});

// Get campaigns by NGO ID
const mongoose = require('mongoose');

router.get('/ngo/:ngoId', async (req, res) => {
  try {
    const { ngoId } = req.params;

    // 🔎 Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(ngoId)) {
      return res.status(400).json({ error: 'Invalid NGO ID format' });
    }

    // 🔍 Try fetching campaigns
    const campaigns = await Campaign.find({ ngoId: new mongoose.Types.ObjectId(ngoId) });
    res.json({ campaigns });

  } catch (err) {
    console.error('❌ Error in /ngo/:ngoId route:', err); // 🧨 Log full error
    res.status(500).json({ error: 'Failed to fetch campaigns for NGO' });
  }
});


// Delete a campaign by ID
router.delete('/:id', async (req, res) => {
  try {
    const campaign = await Campaign.findByIdAndDelete(req.params.id);
    if (!campaign) {
      return res.status(404).json({ error: 'Campaign not found' });
    }
    res.json({ message: 'Campaign deleted successfully' });
  } catch (err) {
    console.error('Error deleting campaign:', err);
    res.status(500).json({ error: 'Failed to delete campaign' });
  }
});

module.exports = router;