const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  category: {
    type: String,
    enum: ['help-account', 'general-feedback', 'report-bug', 'collaboration'],
    required: true
  },
  name: {
    type: String,
    required: function() {
      return this.category !== 'report-bug';
    }
  },
  email: {
    type: String,
    required: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  subject: {
    type: String,
    required: function() {
      return this.category === 'report-bug';
    }
  },
  description: {
    type: String,
    required: true
  },
  collection: {
    type: String,
    required: function() {
      return this.category === 'collaboration';
    }
  },
  telegramUsername: {
    type: String,
    required: function() {
      return this.category === 'collaboration';
    }
  },
  files: [{
    type: String,
    default: []
  }],
  submittedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  suppressReservedKeysWarning: true
});

module.exports = mongoose.model('Contact', contactSchema);