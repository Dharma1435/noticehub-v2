const express        = require('express');
const router         = express.Router();
const authController = require('../controllers/authController');
const { protect }    = require('../middleware/authMiddleware');
const { registerValidation, loginValidation, validate } = require('../middleware/validationMiddleware');

// ─── Public Routes ────────────────────────────────────────────
router.post('/register', registerValidation, validate, authController.register);
router.post('/login',    loginValidation,    validate, authController.login);

// ─── Protected Routes ─────────────────────────────────────────
router.get('/me', protect, authController.getMe);

module.exports = router;
