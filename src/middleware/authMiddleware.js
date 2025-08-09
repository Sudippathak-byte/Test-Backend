const jwt = require('jsonwebtoken');
const { User, Admin } = require('../models');

async function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;
    if (!token) return res.status(401).json({ message: 'Not authorized, no token' });

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'supersecret');
    // the token contains { id, role }
    let user = null;
    if (decoded.role === 'admin') {
      user = await Admin.findByPk(decoded.id);
    } else {
      user = await User.findByPk(decoded.id);
    }
    if (!user) return res.status(401).json({ message: 'Not authorized' });
    req.user = { id: user.id, role: decoded.role };
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Token invalid or expired' });
  }
}

module.exports = authMiddleware;


