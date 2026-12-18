const crypto = require("crypto");

const {
    findSubscriber,
    registerPackage,
} = require("../models/subscriberModel");

const productModel = require("../models/productModel");

async function register(req, res, next) {
    try {
        const { phone, productId } = req.body;

        // Kiểm tra số điện thoại
        if (!phone || !/^0\d{9}$/.test(phone)) {
            return res.status(400).json({
                success: false,
                message: "Số điện thoại không hợp lệ.",
            });
        }

        // Kiểm tra ID sản phẩm
        const id = Number(productId);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Gói cước không hợp lệ.",
            });
        }

        // Tìm sản phẩm trong MongoDB
        const product = await productModel.findById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy gói cước.",
            });
        }

        // Kiểm tra thuê bao
        const subscriber = await findSubscriber(phone);

        if (!subscriber || subscriber.status !== "active") {
            const supportCode = crypto.randomBytes(8).toString("hex");

            return res.status(404).json({
                success: false,
                message: "Không tìm thấy thông tin thuê bao",
                supportCode,
            });
        }

        // Lưu đăng ký vào MongoDB
        const registration = await registerPackage(phone, id);

        return res.status(201).json({
            success: true,
            message: "Đăng ký gói cước thành công!",
            data: {
                registration,
                subscriberName: subscriber.fullName,
                productName: product.name,
            },
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    register,
};