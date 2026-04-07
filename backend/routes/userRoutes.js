const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const { passwordValidation, validate } = require('../middleware/validationMiddleware');

router.get('/', protect, adminOnly, userController.getAllUsers);
router.get('/:id', protect, adminOnly, userController.getUserById);
router.delete('/:id', protect, adminOnly, userController.deleteUser);
router.patch('/preferences', protect, userController.updatePreferences);
router.put('/profile', protect, userController.updateProfile);

// Change Password (user identity comes from JWT — no :id needed)
router.put('/change-password', protect, passwordValidation, validate, userController.changePasswordController);

// Delete own Account
router.delete('/account', protect, userController.deleteUserController);
module.exports = router;