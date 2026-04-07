const express          = require('express');
const router           = express.Router();
const groupController  = require('../controllers/groupController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// ─── Admin Only Routes ────────────────────────────────────────
router.post(  '/',               protect, adminOnly, groupController.createGroup);
router.patch( '/:id/members',    protect, adminOnly, groupController.updateGroupMembers);
router.delete('/:id',            protect, adminOnly, groupController.deleteGroup);

// ─── Public Routes ──────────────────────────────────────────────
router.get(   '/public',         groupController.getPublicGroups);

// ─── Protected Routes (all roles can view groups) ─────────────
router.get(   '/',               protect, groupController.getAllGroups);
router.get(   '/:id',            protect, groupController.getGroupById);

module.exports = router;
