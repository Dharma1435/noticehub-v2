const userService = require('../services/userService');
const { deleteUserService } = require('../services/userService');

// ─── GET /api/users ───────────────────────────────────────────
const getAllUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─── GET /api/users/:id ───────────────────────────────────────
const getUserById = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);
    res.status(200).json(user);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

// ─── PATCH /api/users/preferences ────────────────────────────
const updatePreferences = async (req, res) => {
  try {
    const user = await userService.updatePreferences(req.user._id, req.body);
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─── DELETE /api/users/:id ────────────────────────────────────
const deleteUser = async (req, res) => {
  try {
    const result = await userService.deleteUser(req.params.id);
    res.status(200).json(result);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const user = await userService.updateProfile(req.user._id, req.body)
    res.status(200).json(user)
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

const changePasswordController = async (req, res) => {

  console.log('Request body:', req.body);
  console.log('User from token:', req.user._id);
  const { currentPassword, newPassword, confirmPassword } = req.body;

  if (!currentPassword || !newPassword || !confirmPassword) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  if (newPassword !== confirmPassword) {
    return res.status(400).json({ message: 'Passwords do not match' });
  }

  try {
    await userService.changePasswordService(req.user._id, currentPassword, newPassword);
    res.json({ message: 'Password changed successfully' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete own account
const deleteUserController = async (req, res) => {
  try {
    const userId = req.user.id; // From protect middleware

    await deleteUserService(userId);
    res.status(200).json({ message: 'Account deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



module.exports = {
  getAllUsers, getUserById, updatePreferences, deleteUser, updateProfile, changePasswordController,
  deleteUserController,
};
