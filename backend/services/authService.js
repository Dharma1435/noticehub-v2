const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Group = require('../models/Group');

const bcrypt = require('bcrypt');
const generateToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });

// ─── Register new user ────────────────────────────────────────
const registerUser = async ({ name, email, phone, password, role, rollNo, semester, department, groups }) => {
  const existingUser = await User.findOne({ email, isDeleted: { $ne: true } });
  if (existingUser) throw new Error('Email is already registered');

  // Only allow student and staff self-registration (not admin)
  const allowedRoles = ['student', 'staff'];
  const userRole = allowedRoles.includes(role) ? role : 'student';

  const user = await User.create({
    name, email, phone, password,
    role: userRole,
    rollNo, semester, department,
    groups: groups || [],
  });

  // Add user to selected groups
  if (groups && groups.length > 0) {
    await Group.updateMany(
      { _id: { $in: groups } },
      { $addToSet: { members: user._id } }
    );
  }

  const token = generateToken(user._id);
  return {
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      department: user.department,
      preferences: user.preferences,
    },
  };
};

// ─── Login user ───────────────────────────────────────────────
const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user || user.isDeleted) throw new Error('Invalid email or password');

  const isMatch = await user.matchPassword(password);
  if (!isMatch) throw new Error('Invalid email or password');

  if (!user.isActive) throw new Error('Your account has been deactivated. Contact admin.');

  const token = generateToken(user._id);
  return {
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      department: user.department,
      semester: user.semester,
      rollNo: user.rollNo,
      preferences: user.preferences,
    },
  };
};

// ─── Get logged-in user profile ───────────────────────────────
const getMyProfile = async (userId) => {
  const user = await User.findOne({ _id: userId, isDeleted: { $ne: true } })
    .select('-password')
    .populate('groups', 'name description members');

  if (!user) throw new Error('User not found');
  return user;
};

module.exports = { registerUser, loginUser, getMyProfile };