const express = require("express");
const router = express.Router();
const nodemailer = require("nodemailer");

router.post("/", async(req, res) => {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ success: false, message: "Vui lòng điền đầy đủ thông tin bắt buộc!" });
    }

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "lamhan348@gmail.com",
            pass: "hwfq pmrp cchv xnwo", // Thay 16 ký tự mật khẩu ứng dụng của Gmail vào đây
        },
    });

    const mailOptions = {
        from: `"${name}" <${email}>`,
        to: "lamhan348@gmail.com",
        replyTo: email,
        subject: `[Viettel Contact] Yêu cầu tư vấn từ ${name}`,
        html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
        <h2 style="color: #ee0000;">Yêu cầu tư vấn mới từ Website Viettel</h2>
        <hr />
        <p><b>Họ và tên:</b> ${name}</p>
        <p><b>Số điện thoại:</b> ${phone || "Chưa cung cấp"}</p>
        <p><b>Email khách hàng:</b> ${email}</p>
        <p><b>Nội dung yêu cầu:</b></p>
        <blockquote style="background: #f9f9f9; padding: 15px; border-left: 4px solid #ee0000; font-style: italic;">
          ${message}
        </blockquote>
      </div>
    `,
    };

    try {
        await transporter.sendMail(mailOptions);
        res.status(200).json({ success: true, message: "Gửi email thành công!" });
    } catch (error) {
        console.error("Lỗi Nodemailer:", error);
        res.status(500).json({ success: false, message: "Không thể gửi email lúc này!" });
    }
});

module.exports = router;