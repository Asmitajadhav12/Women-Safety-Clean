const express = require('express');
const router = express.Router();
const Guardian = require('../models/Guardian');
const User = require('../models/User');

// Add a guardian
router.post('/', async (req, res) => {
  try {
    const { userId, name, phone, email, relationship } = req.body;
    if (!userId || !name || !phone) return res.status(400).json({ success: false, error: 'userId, name, and phone are required' });

    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });

    const guardian = await Guardian.create({ userId, name, phone, email, relationship });
    res.status(201).json({ success: true, guardian });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// Get guardians for a user
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });

    const guardians = await Guardian.findAll({
      where: { userId },
      attributes: ['id', 'name', 'phone', 'email', 'relationship', 'createdAt', 'updatedAt']
    });

    res.json({ success: true, guardians });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

module.exports = router;
