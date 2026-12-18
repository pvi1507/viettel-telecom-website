const SubscriberNumber = require("./mongo/SubscriberNumber");
const PackageRegistration = require("./mongo/PackageRegistration");
const Product = require("./mongo/Product");
const { getNextId } = require("./counterHelper");

// Tìm thuê bao theo số điện thoại
async function findSubscriber(phone) {
    return await SubscriberNumber.findOne({
            phone: String(phone).trim(),
        })
        .select("id phone fullName status")
        .lean();
}

// Đăng ký gói cước
async function registerPackage(phone, productId) {
    const normalizedPhone = String(phone).trim();
    const numericProductId = Number(productId);

    // Kiểm tra sản phẩm có tồn tại
    const product = await Product.findOne({
        id: numericProductId,
    }).lean();

    if (!product) {
        throw new Error("Gói cước hoặc sản phẩm không tồn tại");
    }

    // Tạo ID tự tăng
    const id = await getNextId("packageregistrations");

    const registration = await PackageRegistration.create({
        id,
        phone: normalizedPhone,
        productId: numericProductId,
        status: "success",
    });

    return {
        id: registration.id,
        phone: registration.phone,
        productId: registration.productId,
        status: registration.status,
        createdAt: registration.createdAt,
    };
}

module.exports = {
    findSubscriber,
    registerPackage,
};