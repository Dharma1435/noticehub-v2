import axiosInstance from '../utils/axiosInstance';

// ─── Register a new user ──────────────────────────────────────
const register = async (userData) => {
  const { data } = await axiosInstance.post('/auth/register', userData);
  return data;
};

// ─── Login user ───────────────────────────────────────────────
const login = async (email, password) => {
  const { data } = await axiosInstance.post('/auth/login', { email, password });
  // Store token in localStorage
  localStorage.setItem('nh_token', data.token);
  return data;
};

// ─── Logout user ──────────────────────────────────────────────
const logout = () => {
  localStorage.removeItem('nh_token');
};

// ─── Get logged-in user profile ───────────────────────────────
const getMyProfile = async () => {
  const { data } = await axiosInstance.get('/auth/me');
  return data;
};


const changePassword = async ({ currentPassword, newPassword, confirmPassword }) => {
  const { data } = await axiosInstance.put('/users/change-password', {
    currentPassword,
    newPassword,
    confirmPassword,
  });
  return data;
};

// ─── Delete account ──────────────────────────────────────────
const deleteAccount = async () => {
  const { data } = await axiosInstance.delete('/users/account');
  return data;
};

const authService = { register, login, logout, getMyProfile, changePassword, deleteAccount };

export default authService;