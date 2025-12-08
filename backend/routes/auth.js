const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// per-route debug logger
router.use((req, res, next) => {
  console.log(`[auth route] ${req.method} ${req.originalUrl} - query: ${JSON.stringify(req.query)}`);
  next();
});

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/check', authController.check);

// Optional: Named catch-all
router.use('/:catchAll(.*)', (req, res) => {
  res.status(404).json({ error: 'Auth sub-route not found' });
});

module.exports = router;