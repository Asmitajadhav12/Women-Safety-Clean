const express = require('express');
const router = express.Router();


// GET /api/analytics/summary
router.get('/summary', async (req, res) => {
  try {
    res.json({
      success: true,
      analytics: {
        totalAlerts: 12,
        hotspotAreas: ['Pune', 'Mumbai'],
        commonThreats: ['Lone Woman Detection', 'SOS Trigger']
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
