const express = require('express');
const router = express.Router();
const {
  getAllAnnouncements,
  createAnnouncement
} = require('../controllers/announcementController');

// GET /api/announcements - Fetch all announcements
router.get('/', getAllAnnouncements);

// POST /api/announcements - Create a new announcement (protect with auth middleware if needed)
router.post('/', createAnnouncement);

module.exports = router;