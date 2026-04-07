const { body, validationResult } = require('express-validator');

// ─── Middleware: Handle Validation Results ───────────────────
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      message: errors.array()[0].msg, 
      errors: errors.array() 
    });
  }
  next();
};

// ─── Validation Sets ──────────────────────────────────────────

const registerValidation = [
  body('name').trim().notEmpty().withMessage('Full name is required'),
  body('email').isEmail().withMessage('Please provide a valid email address').normalizeEmail(),
  body('phone').isLength({ min: 10, max: 15 }).withMessage('Phone number must be between 10-15 digits'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role').isIn(['student', 'staff']).withMessage('Invalid user role'),
  body('department').notEmpty().withMessage('Department is required'),
];

const loginValidation = [
  body('email').isEmail().withMessage('Please provide a valid email address').trim().normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

const noticeValidation = [
  body('title').trim().notEmpty().withMessage('Notice title is required').isLength({ max: 200 }).withMessage('Title too long'),
  body('body').trim().notEmpty().withMessage('Notice content is required'),
  body('category').isIn(['general', 'academic', 'event', 'urgent', 'placement', 'reminder']).withMessage('Invalid category'),
];

const passwordValidation = [
  body('currentPassword').notEmpty().withMessage('Current password is required'),
  body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters'),
  body('confirmPassword').notEmpty().withMessage('Confirm password is required'),
];

module.exports = {
  validate,
  registerValidation,
  loginValidation,
  noticeValidation,
  passwordValidation,
};
