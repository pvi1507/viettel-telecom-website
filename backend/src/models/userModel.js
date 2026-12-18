const User = require("./mongo/User");
const { getNextId } = require("./counterHelper");

// Tìm tài khoản theo email (cần lấy cả password để đăng nhập)
async function findByEmail(email) {
  return await User.findOne({
    email: email.trim().toLowerCase(),
  })
    .select("+password")
    .lean();
}

// Tìm tài khoản theo ID dạng số
async function findById(id) {
  return await User.findOne({
    id: Number(id),
  })
    .select("-password -otp -otpExpires")
    .lean();
}

// Tạo tài khoản mới
async function create({ fullName, email, password, phone }) {
  const id = await getNextId("users");

  const user = await User.create({
    id,
    fullName,
    email: email.trim().toLowerCase(),
    password,
    phone: phone || null,
  });

  // Trả về thông tin an toàn, không trả password
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    role: user.role,
    createdAt: user.createdAt,
  };
}

// Cập nhật mật khẩu
async function updatePassword(email, newPasswordHash) {
  const result = await User.updateOne(
    {
      email: email.trim().toLowerCase(),
    },
    {
      $set: {
        password: newPasswordHash,
      },
    },
  );

  return result.modifiedCount > 0;
}

module.exports = {
  findByEmail,
  findById,
  create,
  updatePassword,
};
