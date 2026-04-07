import axiosInstance from '../utils/axiosInstance';

// ─── Get all notices (with optional filters) ──────────────────
const getAllNotices = async ({ category, status, page = 1, limit = 15 } = {}) => {
  const params = new URLSearchParams({ page, limit });
  if (category && category !== 'all') params.append('category', category);
  if (status && status !== 'all') params.append('status', status);

  const { data } = await axiosInstance.get(`/notices?${params}`);
  return data;
};


const getSavedNotices = async () => {
  const { data } = await axiosInstance.get('/notices/saved');
  return data;
};

// ─── Get a single notice by ID ────────────────────────────────
const getNoticeById = async (noticeId) => {
  const { data } = await axiosInstance.get(`/notices/${noticeId}`);
  return data;
};

// ─── Create and send a notice (admin) ────────────────────────
const createNotice = async (noticeData) => {
  const { data } = await axiosInstance.post('/notices', noticeData);
  return data;
};

// ─── Resend a notice (admin) ──────────────────────────────────
const resendNotice = async (noticeId) => {
  const { data } = await axiosInstance.post(`/notices/${noticeId}/resend`);
  return data;
};

// ─── Toggle save a notice (student) ──────────────────────────
const toggleSaveNotice = async (noticeId) => {
  const { data } = await axiosInstance.post(`/notices/${noticeId}/save`);
  return data;
};

// ─── Get dashboard stats (admin) ─────────────────────────────
const getDashboardStats = async () => {
  const { data } = await axiosInstance.get('/notices/stats');
  return data;
};

const getUnreadNotices = async () => {
  const { data } = await axiosInstance.get('/notices/unread');
  return data;
};

const markAllAsRead = async () => {
  const { data } = await axiosInstance.patch('/notices/mark-all-read');
  return data;
};

const markAsRead = async (noticeId) => {
  const { data } = await axiosInstance.patch(`/notices/${noticeId}/read`);
  return data;
};

const noticeService = {
  getAllNotices,
  getSavedNotices,
  getUnreadNotices,
  markAllAsRead,
  markAsRead,
  getNoticeById,
  createNotice,
  resendNotice,
  toggleSaveNotice,
  getDashboardStats,
};

export default noticeService;
