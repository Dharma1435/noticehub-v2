import axiosInstance from '../utils/axiosInstance';

// ─── Get all users (admin) ────────────────────────────────────
const getAllUsers = async () => {
  const { data } = await axiosInstance.get('/users');
  return data;
};

// ─── Get a single user by ID ──────────────────────────────────
const getUserById = async (userId) => {
  const { data } = await axiosInstance.get(`/users/${userId}`);
  return data;
};

// ─── Update notification preferences (student) ───────────────
const updatePreferences = async (preferences) => {
  const { data } = await axiosInstance.patch('/users/preferences', preferences);
  return data;
};

// ─── Delete a user (admin) ────────────────────────────────────
const deleteUser = async (userId) => {
  const { data } = await axiosInstance.delete(`/users/${userId}`);
  return data;
};

// ─── Change own password ──────────────────────────────────────
const changePassword = async ({ current, new: newPassword, confirm }) => {
  const { data } = await axiosInstance.put('/users/change-password', {
    currentPassword: current,
    newPassword,
    confirmPassword: confirm,
  });
  return data;
};

// ─── Delete own account ───────────────────────────────────────
const deleteAccount = async () => {
  const { data } = await axiosInstance.delete('/users/account');
  return data;
};

const userService = { getAllUsers, getUserById, updatePreferences, deleteUser, changePassword, deleteAccount };

export default userService;
