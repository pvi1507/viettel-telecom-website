const bcrypt = require('bcryptjs');
const users = require('../models/userModel');
const { signToken } = require('../utils/jwt');
const sendEmail = require('../utils/sendEmail');

// Bộ nhớ tạm lưu OTP: Map<email, { otp, expires }>
const otpStorage = new Map();

const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

// 1. Gửi OTP Đăng ký
async function sendOtp(req, res, next) {
  try {
    const { email } = req.body;
    const lowerEmail = email.toLowerCase();

    if (await users.findByEmail(lowerEmail)) {
      return res.status(409).json({ message: 'Email này đã được đăng ký' });
    }

    const otp = generateOTP();
    const expires = Date.now() + 5 * 60 * 1000;
    otpStorage.set(lowerEmail, { otp, expires });

    await sendEmail({
      email: email,
      subject: 'Mã OTP đăng ký Viettel Telecom',
      message: `Mã OTP của bạn là: ${otp}. Mã có hiệu lực 5 phút.`,
    });

    res.json({ message: 'Mã OTP đã được gửi đến email của bạn' });
  } catch (e) {
    console.error('Lỗi gửi OTP:', e);
    next(e);
  }
}

// 2. Đăng ký
async function register(req, res, next) {
  try {
    const { fullName, email, password, phone, otp } = req.body;
    const lowerEmail = email.toLowerCase();

    const saved = otpStorage.get(lowerEmail);
    if (!saved) return res.status(400).json({ message: 'Vui lòng yêu cầu mã OTP trước' });
    if (saved.otp !== otp) return res.status(400).json({ message: 'Mã OTP không chính xác' });
    if (Date.now() > saved.expires) return res.status(400).json({ message: 'Mã OTP đã hết hạn' });

    otpStorage.delete(lowerEmail);

    const hash = await bcrypt.hash(password, 12);
    const user = await users.create({ fullName, email: lowerEmail, password: hash, phone });

    res.status(201).json({ user, token: signToken(user) });
  } catch (e) {
    next(e);
  }
}

// 3. Đăng nhập
async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await users.findByEmail(email.toLowerCase());
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Email hoặc mật khẩu không chính xác' });
    }
    const { password: ignored, ...safe } = user;
    res.json({ user: safe, token: signToken(user) });
  } catch (e) {
    next(e);
  }
}

// 4. Lấy thông tin cá nhân
async function me(req, res) {
  res.json({ user: req.user });
}

// 5. Gửi OTP Quên mật khẩu
async function sendForgotPasswordOtp(req, res, next) {
  try {
    const { email } = req.body;
    const lowerEmail = email.toLowerCase();

    const user = await users.findByEmail(lowerEmail);
    if (!user) {
      return res.status(404).json({ message: 'Email này chưa được đăng ký trong hệ thống' });
    }

    const otp = generateOTP();
    const expires = Date.now() + 5 * 60 * 1000;

    otpStorage.set(lowerEmail, { otp, expires });

    await sendEmail({
      email: email,
      subject: 'Mã OTP khôi phục mật khẩu - Viettel Telecom',
      message: `Mã OTP để đặt lại mật khẩu của bạn là: ${otp}. Mã có hiệu lực 5 phút.`,
    });

    res.json({ message: 'Mã OTP khôi phục đã được gửi đến email của bạn' });
  } catch (e) {
    console.error('Lỗi gửi OTP quên mật khẩu:', e);
    next(e);
  }
}

// 6. Đặt lại mật khẩu
async function resetPassword(req, res, next) {
  try {
    const { email, otp, newPassword } = req.body;
    const lowerEmail = email.toLowerCase();

    const saved = otpStorage.get(lowerEmail);
    if (!saved) return res.status(400).json({ message: 'Vui lòng yêu cầu mã OTP trước' });
    if (saved.otp !== otp) return res.status(400).json({ message: 'Mã OTP không chính xác' });
    if (Date.now() > saved.expires) return res.status(400).json({ message: 'Mã OTP đã hết hạn' });

    otpStorage.delete(lowerEmail);

    const hash = await bcrypt.hash(newPassword, 12);
    await users.updatePassword(lowerEmail, hash);

    res.json({ message: 'Đặt lại mật khẩu thành công. Vui lòng đăng nhập lại.' });
  } catch (e) {
    next(e);
  }
}

module.exports = { register, login, me, sendOtp, sendForgotPasswordOtp, resetPassword };