const Contact = require('../models/Contact');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure uploads directory exists
const uploadDir = 'uploads';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  console.log('Created uploads directory');
}

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024, files: 10 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|pdf|doc|docx/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only JPG, PNG, PDF, DOC, DOCX files are allowed!'));
    }
  }
});

// POST /api/contacts
exports.submitContact = [
  upload.array('files', 10),
  async (req, res) => {
    try {
      console.log('Received body:', req.body);
      console.log('Received files:', req.files ? req.files.length : 0);

      const { category, name, email, subject, description, collection, telegramUsername } = req.body;

      if (!category || !description || !email) {
        return res.status(400).json({ error: 'Category, description, and email are required.' });
      }
      if (category === 'report-bug' && !subject) {
        return res.status(400).json({ error: 'Subject is required for bug reports.' });
      }
      if (category === 'collaboration' && (!collection || !telegramUsername)) {
        return res.status(400).json({ error: 'Collection and Telegram username are required for collaborations.' });
      }
      if (['help-account', 'general-feedback'].includes(category) && !name) {
        return res.status(400).json({ error: 'Name is required.' });
      }

      const filePaths = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

      const newContact = new Contact({
        category,
        name: category !== 'report-bug' ? name : undefined,
        email,
        subject: category === 'report-bug' ? subject : undefined,
        description,
        collection: category === 'collaboration' ? collection : undefined,
        telegramUsername: category === 'collaboration' ? telegramUsername : undefined,
        files: filePaths
      });

      const savedContact = await newContact.save();
      console.log('Contact saved:', savedContact._id);

      res.status(201).json({
        message: 'Contact submitted successfully!',
        data: { id: savedContact._id, category, submittedAt: savedContact.submittedAt }
      });
    } catch (error) {
      console.error('Error submitting contact:', error);
      if (error.name === 'ValidationError') {
        res.status(400).json({ error: 'Validation failed: ' + Object.values(error.errors)[0].message });
      } else if (error.message.includes('Only JPG')) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Server error while submitting contact.' });
      }
    }
  }
];

// GET /api/contacts
exports.getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ submittedAt: -1 });
    res.status(200).json({ data: contacts });
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({ error: 'Server error while fetching contacts.' });
  }
};