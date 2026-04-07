const express           = require('express');
const router            = express.Router();
const noticeController  = require('../controllers/noticeController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { noticeValidation, validate } = require('../middleware/validationMiddleware');

// ─── Admin Only Routes ────────────────────────────────────────
router.get( '/stats',        protect, adminOnly, noticeController.getDashboardStats);
router.post('/',             protect, adminOnly, noticeValidation, validate, noticeController.createNotice);
router.post('/:id/resend',   protect, adminOnly, noticeController.resendNotice);

// ─── Protected Routes (all roles) ────────────────────────────
router.get( '/',       protect, noticeController.getNotices);
router.get( '/saved',  protect, noticeController.getSavedNoticesController); // ⚠️ must be BEFORE /:id
router.get( '/unread', protect, noticeController.getUnreadNoticesController);
router.patch( '/mark-all-read', protect, noticeController.markAllAsReadController);
router.patch( '/:id/read',     protect, noticeController.markAsReadController);
router.get( '/:id',    protect, noticeController.getNoticeById);
router.post('/:id/save', protect, noticeController.toggleSaveNotice);

module.exports = router;
