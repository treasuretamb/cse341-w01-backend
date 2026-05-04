const express = require('express');
const router = express.Router();
const professionalData = require('../data/professional.json');

// GET /professional
// Returns all professional profile data for the frontend
router.get('/', (req, res) => {
  try {
    res.status(200).json(professionalData);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve professional data.' });
  }
});

module.exports = router;
