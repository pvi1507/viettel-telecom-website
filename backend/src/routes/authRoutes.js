const router = require('express').Router();
const { body, validationResult } = require('express-validator');
const c = require('../controllers/authController');
const auth = require('../middlewares/authMiddleware');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
  next();
};

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_+])[A-Za-z\d@$!%*?&#^()_+]{8,}$/;
const passwordMsg = 'Mật khẩu phải từ 8 ký tự, gồm chữ hoa, chữ thường, số và ký tự đặc biệt';

router.post('/send-otp', [body('email').isEmail().withMessage('Email không hợp lệ'), validate], c.sendOtp);

router.post('/register', [
  body('fullName').trim().isLength({ min: 2, max: 100 }),
  body('email').isEmail(),
  body('password').matches(passwordRegex).withMessage(passwordMsg),
  body('otp').isLength({ min: 6, max: 6 }).withMessage('OTP phải 6 số'),
  validate
], c.register);

router.post('/login', [body('email').isEmail(), body('password').notEmpty(), validate], c.login);

router.get('/me', auth, c.me);

router.post('/forgot-password', [
  body('email').isEmail().withMessage('Email không hợp lệ'),
  validate
], c.sendForgotPasswordOtp);

router.post('/reset-password', [
  body('email').isEmail().withMessage('Email không hợp lệ'),
  body('otp').isLength({ min: 6, max: 6 }).withMessage('OTP phải 6 số'),
  body('newPassword').matches(passwordRegex).withMessage(passwordMsg),
  validate
], c.resetPassword);

module.exports = router;