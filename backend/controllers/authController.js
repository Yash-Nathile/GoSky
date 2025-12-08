const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Users = require('../models/Users');

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';

exports.register = async (req, res) => {
  console.log('[auth.register] payload:', req.body);
  try {
    const { name, email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

    const existing = await Users.findOne({ email });
    if (existing) return res.status(400).json({ error: 'User already exists' });

    const hashed = await bcrypt.hash(password, 10);
    const user = await Users.create({ name, email, password: hashed });

    const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    return res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    console.error('[auth.register] error:', err && err.message ? err.message : err);
    return res.status(500).json({ error: 'Registration failed', details: err && err.message });
  }
};

exports.login = async (req, res) => {
  console.log('[auth.login] payload:', req.body);
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

    const user = await Users.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    return res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    console.error('[auth.login] error:', err && err.message ? err.message : err);
    return res.status(500).json({ error: 'Login failed', details: err && err.message });
  }
};

// Add this endpoint to allow frontend to check if an email is registered
exports.check = async (req, res) => {
  console.log('[auth.check] query:', req.query);
  try {
    const email = (req.query.email || '').toLowerCase().trim();
    if (!email) return res.status(400).json({ error: 'Email required' });

    const user = await Users.findOne({ email });
    return res.json({ exists: !!user });
  } catch (err) {
    console.error('[auth.check] error:', err && err.message ? err.message : err);
    return res.status(500).json({ error: 'Check failed', details: err && err.message });
  }
};
