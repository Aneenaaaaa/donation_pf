// server.js or index.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// ------------------- NGO Schema & Model -------------------

const ngoSchema = new mongoose.Schema({
  orgName: { type: String, required: true },
  regNumber: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  address: { type: String, required: true },
  phone: { type: String, required: true },
  imageUrl: { type: String },
}, { collection: 'ngouser' });

const NGO = mongoose.model('NGO', ngoSchema);

// ------------------- NGO Routes -------------------

// Register NGO
app.post('/ngoregister', async (req, res) => {
  const { orgName, regNumber, email, username, password, address, phone } = req.body;

  try {
    const existing = await NGO.findOne({
      $or: [{ username }, { email }, { regNumber }],
    });

    if (existing) {
      return res.status(400).json({ error: 'Username, email, or registration number already exists' });
    }

    const newNGO = new NGO({ orgName, regNumber, email, username, password, address, phone });
    await newNGO.save();

    res.json({
      message: 'NGO registered successfully',
      ngo: { id: newNGO._id, username: newNGO.username, orgName: newNGO.orgName },
    });
  } catch (err) {
    console.error('Error registering NGO:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// NGO Login
app.post('/ngologin', async (req, res) => {
  const { username, password } = req.body;

  try {
    const ngo = await NGO.findOne({ username });

    if (!ngo) {
      return res.status(400).json({ error: 'NGO not found' });
    }

    if (ngo.password !== password) {
      return res.status(400).json({ error: 'Invalid password' });
    }

    res.json({
      ngo: {
        id: ngo._id,
        username: ngo.username,
        orgName: ngo.orgName,
        email: ngo.email,
        phone: ngo.phone,
        address: ngo.address,
        regNumber: ngo.regNumber,
        imageUrl: ngo.imageUrl || null,
      },
    });
  } catch (err) {
    console.error('Error during NGO login:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get NGO Profile
app.get('/api/ngos/:id', async (req, res) => {
  try {
    const ngo = await NGO.findById(req.params.id).select('-password');
    if (!ngo) return res.status(404).json({ error: 'NGO not found' });
    res.json(ngo);
  } catch (err) {
    console.error('Error fetching NGO profile:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update NGO Profile
app.put('/api/ngos/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const updatedNgo = await NGO.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedNgo) {
      return res.status(404).json({ error: 'NGO not found' });
    }

    res.json({
      message: 'NGO profile updated successfully',
      ngo: updatedNgo,
    });
  } catch (err) {
    console.error('Error updating NGO:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ------------------- Use Campaign Routes -------------------

const campaignRoutes = require('./routes/campaignRoutes');
app.use('/api/campaigns', campaignRoutes);
const donationRoutes = require('./routes/donationRoutes');
app.use('/api/donations', donationRoutes);

// ------------------- Start Server -------------------

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("🚀 Server running on http://localhost:${PORT}");
});