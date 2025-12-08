const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');

// POST /api/contacts - Submit new contact
router.post('/', contactController.submitContact);

// GET /api/contacts - Get all contacts (for admin dashboard)
router.get('/', contactController.getAllContacts);

module.exports = router;