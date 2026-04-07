const jwt = require('jsonwebtoken');
const User = require('../models/User');
const bcrypt = require('bcrypt');

// ─── Protect: verify JWT and attach user to req ───────────────
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = await User.findById(decoded.id).select('-password').populate('groups');

    if (!req.user) {
      return res.status(401).json({ message: 'User belonging to this token no longer exists.' });
    }

    next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token.' });
  }
};

// ─── AdminOnly: restrict to admin or staff roles ──────────────
const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin' && req.user.role !== 'staff') {
    return res.status(403).json({ message: 'Access restricted to Admin and Staff only.' });
  }
  next();
};

module.exports = { protect, adminOnly };
