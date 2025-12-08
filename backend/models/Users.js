const mongoose = require('mongoose');

const UsersSchema = new mongoose.Schema({
  name: { type: String, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

// third parameter forces collection name "Users"
module.exports = mongoose.model('Users', UsersSchema, 'Users');
