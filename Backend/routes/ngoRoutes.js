const express = require('express');
const bcrypt = require('bcryptjs');
const NGO = require('../models/NgoProfile');

const router = express.Router();

// ✅ Register NGO
router.post('/register', async (req, res) => {
  const { username, password, orgName, email, phone, imageUrl } = req.body;

  try {
    const existingNGO = await NGO.findOne({ username });
    if (existingNGO) {
      return res.status(400).json({ error: 'Username already taken' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newNGO = new NGO({
      username,
      password: hashedPassword,
      orgName,
      email,
      phone,
      imageUrl,
    });

    await newNGO.save();

    res.status(201).json({ message: 'NGO registered successfully' });
  } catch (error) {
    console.error('Error registering NGO:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ✅ NGO Login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    const ngo = await NGO.findOne({ username });
    if (!ngo) {
      return res.status(400).json({ error: 'NGO not found' });
    }

    const isMatch = await bcrypt.compare(password, ngo.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid password' });
    }

    res.json({
      ngo: {
        id: ngo._id,
        username: ngo.username,
        orgName: ngo.orgName,
        email: ngo.email,
        phone: ngo.phone,
        imageUrl: ngo.imageUrl || '',
      },
    });
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ✅ Get NGO by ID
router.get('/:id', async (req, res) => {
  try {
    const ngo = await NGO.findById(req.params.id).select('-password');
    if (!ngo) {
      return res.status(404).json({ error: 'NGO not found' });
    }
    res.json(ngo);
  } catch (error) {
    console.error('Error fetching NGO:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ✅ Update NGO profile
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const updatedNgo = await NGO.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedNgo) {
      return res.status(404).json({ error: 'NGO not found' });
    }

    res.json({ message: 'NGO profile updated', ngo: updatedNgo });
  } catch (error) {
    console.error('Error updating NGO:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;