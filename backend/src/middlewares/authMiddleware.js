const jwt = require("jsonwebtoken");
const users = require("../models/userModel");
async function authMiddleware(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) return res.status(401).json({ message: "Vui lòng đăng nhập" });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await users.findById(decoded.id);
    if (!user)
      return res.status(401).json({ message: "Tài khoản không tồn tại" });
    req.user = user;
    next();
  } catch (e) {
    return res
      .status(401)
      .json({ message: "Phiên đăng nhập không hợp lệ hoặc đã hết hạn" });
  }
}
module.exports = authMiddleware;
