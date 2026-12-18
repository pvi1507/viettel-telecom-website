const Product = require("./mongo/Product");
const Category = require("./mongo/Category");
const PackageRegistration = require("./mongo/PackageRegistration");
const { getNextId } = require("./counterHelper");

// Chuyển chuỗi tìm kiếm thành biểu thức regex an toàn
function escapeRegex(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Kiểm tra danh mục có tồn tại không
async function validateCategory(categoryId) {
    const category = await Category.exists({
        id: Number(categoryId),
    });

    if (!category) {
        throw new Error("Danh mục sản phẩm không tồn tại");
    }
}

// Lấy thông tin sản phẩm kèm tên danh mục
async function findProductWithCategory(id) {
    const result = await Product.aggregate([{
            $match: {
                id: Number(id),
            },
        },
        {
            $lookup: {
                from: Category.collection.collectionName,
                localField: "categoryId",
                foreignField: "id",
                as: "category",
            },
        },
        {
            $unwind: "$category",
        },
        {
            $set: {
                categoryName: "$category.name",
            },
        },
        {
            $project: {
                _id: 0,
                category: 0,
            },
        },
    ]);

    return result[0] || null;
}

// Lấy danh sách sản phẩm
async function list({
    category,
    search,
    page = 1,
    limit = 12,
    packagesOnly = false,
}) {
    page = Math.max(1, Number(page) || 1);
    limit = Math.min(50, Math.max(1, Number(limit) || 12));

    const offset = (page - 1) * limit;

    const match = {};

    if (category) {
        match.categoryId = Number(category);
    }

    if (packagesOnly) {
        match.isPackage = true;
    }

    if (search && String(search).trim()) {
        const keyword = new RegExp(
            escapeRegex(String(search).trim()),
            "i"
        );

        match.$or = [
            { name: keyword },
            { description: keyword },
        ];
    }

    const result = await Product.aggregate([{
            $match: match,
        },
        {
            $lookup: {
                from: Category.collection.collectionName,
                localField: "categoryId",
                foreignField: "id",
                as: "category",
            },
        },
        {
            $unwind: "$category",
        },
        {
            $set: {
                categoryName: "$category.name",
            },
        },
        {
            $project: {
                _id: 0,
                category: 0,
            },
        },
        {
            $sort: {
                isPackage: -1,
                displayOrder: 1,
                createdAt: -1,
            },
        },
        {
            $facet: {
                items: [
                    { $skip: offset },
                    { $limit: limit },
                ],
                metadata: [
                    { $count: "total" },
                ],
            },
        },
    ]);

    const data = result[0] || {
        items: [],
        metadata: [],
    };

    return {
        items: data.items,
        total: data.metadata[0]?.total || 0,
        page,
        limit,
    };
}

// Lấy chi tiết sản phẩm
async function findById(id) {
    return await findProductWithCategory(id);
}

// Tạo sản phẩm mới
async function create(p) {
    await validateCategory(p.categoryId);

    const id = await getNextId("products");

    await Product.create({
        id,
        name: p.name,
        description: p.description || null,
        price: Number(p.price),
        imageUrl: p.imageUrl || null,
        stock: p.stock ?? 0,
        categoryId: Number(p.categoryId),
        isPackage: p.isPackage ?? false,
        packageType: p.packageType || null,
        packageGroup: p.packageGroup || null,
        durationDays: p.durationDays ?? null,
        durationLabel: p.durationLabel || null,
        dataInfo: p.dataInfo || null,
        smsInfo: p.smsInfo || null,
        callInfo: p.callInfo || null,
        benefits: p.benefits || null,
        displayOrder: p.displayOrder ?? 0,
    });

    return await findProductWithCategory(id);
}

// Cập nhật sản phẩm
async function update(id, p) {
    await validateCategory(p.categoryId);

    const updateData = {
        name: p.name,
        description: p.description || null,
        price: Number(p.price),
        imageUrl: p.imageUrl || null,
        stock: p.stock ?? 0,
        categoryId: Number(p.categoryId),
    };

    // Chỉ cập nhật trường tùy chọn khi request có gửi trường đó
    const optionalFields = [
        "isPackage",
        "packageType",
        "packageGroup",
        "durationDays",
        "durationLabel",
        "dataInfo",
        "smsInfo",
        "callInfo",
        "benefits",
        "displayOrder",
    ];

    for (const field of optionalFields) {
        if (Object.prototype.hasOwnProperty.call(p, field)) {
            updateData[field] =
                field === "displayOrder" && p[field] == null ?
                0 :
                p[field];
        }
    }

    const result = await Product.findOneAndUpdate({ id: Number(id) }, { $set: updateData }, {
        new: true,
        runValidators: true,
    });

    if (!result) {
        return null;
    }

    return await findProductWithCategory(id);
}

// Xóa sản phẩm
async function remove(id) {
    const productId = Number(id);

    // Không xóa sản phẩm đã có đăng ký gói cước
    const registration = await PackageRegistration.exists({
        productId,
    });

    if (registration) {
        return false;
    }

    // Orders và OrderItems không được chuyển vì chức năng
    // quản lý đơn hàng đã được loại bỏ khỏi dự án.
    const result = await Product.deleteOne({
        id: productId,
    });

    return result.deletedCount > 0;
}

module.exports = {
    list,
    findById,
    create,
    update,
    remove,
};