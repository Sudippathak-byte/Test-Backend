const bcrypt = require('bcryptjs');
const generateToken = require('../utils/generateToken');
const { User, Admin } = require('../models');

async function register(req, res, isAdmin = false) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const existing = isAdmin
      ? await Admin.findOne({ where: { email } })
      : await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10);
    const created = isAdmin
      ? await Admin.create({ name, email, password: hashed })
      : await User.create({ name, email, password: hashed });

    const token = generateToken({ id: created.id, role: isAdmin ? 'admin' : 'customer' });
    res.status(201).json({
      id: created.id,
      name: created.name,
      email: created.email,
      role: isAdmin ? 'admin' : 'customer',
      token
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function login(req, res, isAdmin = false) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Missing credentials' });

    const user = isAdmin
      ? await Admin.findOne({ where: { email } })
      : await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const token = generateToken({ id: user.id, role: isAdmin ? 'admin' : 'customer' });
    res.json({ id: user.id, name: user.name, email: user.email, role: isAdmin ? 'admin' : 'customer', token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

function logout(req, res) {
  // For JWT stateless auth, client should discard token
  res.json({ message: 'Logged out' });
}

module.exports = { register, login, logout };


