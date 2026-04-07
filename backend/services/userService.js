const User = require('../models/User');
const Group = require('../models/Group');
const bcrypt = require('bcrypt');

// ─── Get all users (admin) — excludes soft-deleted ──────────
const getAllUsers = async () => {
  const users = await User.find({ isDeleted: { $ne: true } })
    .select('-password')
    .populate('groups', 'name');

  return users;
};

// ─── Get a single user by ID — excludes soft-deleted ─────────
const getUserById = async (userId) => {
  const user = await User.findOne({ _id: userId, isDeleted: { $ne: true } })
    .select('-password')
    .populate('groups', 'name');

  if (!user) {
    throw new Error('User not found');
  }

  return user;
};

// ─── Update notification preferences ─────────────────────────
const updatePreferences = async (userId, { email, whatsapp, portal }) => {
  const user = await User.findByIdAndUpdate(
    userId,
    { preferences: { email, whatsapp, portal } },
    { new: true, runValidators: true }
  ).select('-password');

  if (!user) {
    throw new Error('User not found');
  }

  return user;
};

// ─── Deactivate a user (admin) ────────────────────────────────
const deactivateUser = async (userId) => {
  const user = await User.findByIdAndUpdate(
    userId,
    { isActive: false },
    { new: true }
  ).select('-password');

  if (!user) {
    throw new Error('User not found');
  }

  return { message: 'User deactivated successfully' };
};

// ─── Soft delete a user (admin) ──────────────────────────────
const deleteUser = async (userId) => {
  const user = await User.findOneAndUpdate(
    { _id: userId, isDeleted: { $ne: true } },
    { isDeleted: true },
    { new: true }
  );

  if (!user) {
    throw new Error('User not found or already deleted');
  }

  return { message: 'User deleted successfully' };
};

const updateProfile = async (userId, { name, phone, department, semester, rollNo, groups }) => {
  console.log({ userId });

  const existingUser = await User.findById(userId);
  if (!existingUser) throw new Error('User not found');

  const payload = { name, phone, department, semester, rollNo };

  if (groups !== undefined) {
    payload.groups = groups;

    const previousGroups = existingUser.groups.map(id => id.toString());
    const newGroups = groups.map(id => id.toString());

    const addedGroups = newGroups.filter(g => !previousGroups.includes(g));
    const removedGroups = previousGroups.filter(g => !newGroups.includes(g));

    if (addedGroups.length > 0) {
      await Group.updateMany({ _id: { $in: addedGroups } }, { $addToSet: { members: userId } });
    }
    if (removedGroups.length > 0) {
      await Group.updateMany({ _id: { $in: removedGroups } }, { $pull: { members: userId } });
    }
  }

  const user = await User.findByIdAndUpdate(
    userId,
    payload,
    { new: true, runValidators: true }
  )
    .select('-password') // ✅ correct
    .populate('groups', 'name description'); // ✅ correct

  console.log(user);

  return user;
};

const changePasswordService = async (userId, currentPassword, newPassword) => {
  const user = await User.findById(userId);
  if (!user) throw new Error('User not found');

  // Compare current password against stored hash
  const match = await bcrypt.compare(currentPassword, user.password);
  if (!match) throw new Error('Current password is incorrect');

  // Set plain new password — the User model's pre('save') hook will hash it
  user.password = newPassword;
  await user.save();

  return true;
};

// ─── Soft delete own account ──────────────────────────────────
const deleteUserService = async (userId) => {
  const user = await User.findOneAndUpdate(
    { _id: userId, isDeleted: { $ne: true } },
    { isDeleted: true },
    { new: true }
  );

  if (!user) {
    throw new Error('User not found or already deleted');
  }

  return { message: 'Account deleted successfully' };
};


module.exports = {
  getAllUsers,
  getUserById,
  updatePreferences,
  deactivateUser,
  deleteUser,
  updateProfile,
  changePasswordService,
  deleteUserService,
};
