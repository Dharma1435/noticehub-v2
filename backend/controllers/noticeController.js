const noticeService = require('../services/noticeService');

// ─── POST /api/notices ────────────────────────────────────────
const createNotice = async (req, res) => {
  try {
    const { title, body, category, targetGroups, channels, scheduledAt } = req.body;

    const notice = await noticeService.createNotice({
      title,
      body,
      category,
      targetGroups,
      channels,
      scheduledAt,
      createdBy: req.user._id,
    });

    res.status(201).json(notice);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─── GET /api/notices ─────────────────────────────────────────
const getNotices = async (req, res) => {
  try {
    const { category, status, page, limit } = req.query;

    const result = await noticeService.getNotices({
      role:       req.user.role,
      userGroups: req.user.groups,
      category,
      status,
      page,
      limit,
    });

    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─── GET /api/notices/stats ───────────────────────────────────
const getDashboardStats = async (req, res) => {
  try {
    const stats = await noticeService.getDashboardStats();
    res.status(200).json(stats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─── GET /api/notices/:id ─────────────────────────────────────
const getNoticeById = async (req, res) => {
  try {
    const notice = await noticeService.getNoticeById(
      req.params.id,
      req.user._id,
      req.user.role
    );
    res.status(200).json(notice);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

// ─── POST /api/notices/:id/resend ─────────────────────────────
const resendNotice = async (req, res) => {
  try {
    const result = await noticeService.resendNotice(req.params.id);
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─── POST /api/notices/:id/save ───────────────────────────────
const toggleSaveNotice = async (req, res) => {
  try {
    const result = await noticeService.toggleSaveNotice(req.params.id, req.user._id);
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const getSavedNoticesController = async (req, res) => {
  try {
    const result = await noticeService.getSavedNoticesService(req.user._id);
    res.status(200).json({ notices: result.notices, total: result.total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};




const getUnreadNoticesController = async (req, res) => {
  try {
    const result = await noticeService.getUnreadNotices(req.user._id, req.user.groups);
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const markAllAsReadController = async (req, res) => {
  try {
    const result = await noticeService.markAllAsRead(req.user._id, req.user.groups);
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const markAsReadController = async (req, res) => {
  try {
    const result = await noticeService.markAsRead(req.params.id, req.user._id);
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createNotice,
  getNotices,
  getDashboardStats,
  getNoticeById,
  resendNotice,
  toggleSaveNotice,
  getSavedNoticesController,
  getUnreadNoticesController,
  markAllAsReadController,
  markAsReadController,
};
