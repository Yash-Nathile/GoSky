// models/Faq.js
const mongoose = require('mongoose');

const faqSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true,
    trim: true
  },
  answer: {
    type: String,
    required: true,
    trim: true
  },
  image: {
    type: String,
    default: null // Optional: URL/path to image (e.g., '/uploads/img1.jpeg')
  }
}, {
  timestamps: true // Adds createdAt and updatedAt
});

module.exports = mongoose.model('Faq', faqSchema);