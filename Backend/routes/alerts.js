// routes/alerts.js
const express = require('express');
const router = express.Router();
const Alert = require('../models/Alert');
const User = require('../models/User');
const Guardian = require('../models/Guardian');

// ➡️ Send SOS alert
router.post('/send', async (req, res) => {
  try {
    const { userId, location, message } = req.body;

    if (!userId || !location) {
      return res.status(400).json({ success: false, error: 'userId and location are required' });
    }

    // Ensure user exists
    const user = await User.findByPk(userId, {
      include: [{ model: Guardian, as: 'guardians' }]
    });
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    // Save alert in DB
    const newAlert = await Alert.create({
      userId: user.id,
      type: 'SOS',
      locationLat: location.lat,
      locationLng: location.lng,
      locationPlace: location.address,
      details: { message: message || 'SOS Alert Triggered' }
    });

    // Simulate notifying guardians
    const guardians = user.guardians || [];
    guardians.forEach(g => {
      console.log(`SMS sent to ${g.phone}: ${newAlert.details.message}. Location: ${location.lat}, ${location.lng}`);
      // Replace console.log with real SMS API if needed
    });

    // Simulate notifying emergency services
    const emergencyNumber = '000';
    console.log(`Emergency service notified at ${emergencyNumber}: ${newAlert.details.message}. Location: ${location.lat}, ${location.lng}`);

    res.json({ success: true, alert: newAlert, message: 'SOS alert sent successfully' });
  } catch (err) {
    console.error('Error sending SOS alert:', err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// ➡️ Get alert history for a user
router.get('/history/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const alerts = await Alert.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']]
    });
    res.json({ success: true, alerts });
  } catch (err) {
    console.error('Error fetching alert history:', err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

module.exports = router;
