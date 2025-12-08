// models/Nft.js
const mongoose = require('mongoose');

const nftSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  rarity: {
    type: String,
    required: true,
    enum: ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'], // Enforce rarity levels
    trim: true
  },
  price: {
    type: String,
    required: true,
    trim: true // e.g., '0.5 ETH'
  },
  image: {
    type: String,
    default: null // Optional: URL/path to image (e.g., '/assets/img1.jpeg')
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  link: {
    type: String,
    default: '#' // Default placeholder for mint link
  }
}, {
  timestamps: true // Adds createdAt and updatedAt
});

module.exports = mongoose.model('Nft', nftSchema);