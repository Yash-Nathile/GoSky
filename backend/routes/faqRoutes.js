// routes/faqRoutes.js
const express = require('express');
const router = express.Router();
const faqController = require('../controllers/faqController');

// GET /api/faqs - Fetch all FAQs
router.get('/', faqController.getAllFaqs);

// POST /api/faqs - Create a new FAQ (optional, for seeding/admin)
router.post('/', faqController.createFaq);

module.exports = router;