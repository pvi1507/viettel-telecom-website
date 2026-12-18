const products = require("../models/productModel");
const categories = require("../models/categoryModel");

// Lấy danh sách sản phẩm
async function list(req, res, next) {
    try {
        const page = Math.max(1, parseInt(req.query.page, 10) || 1);

        const limit = Math.min(
            50,
            Math.max(1, parseInt(req.query.limit, 10) || 12),
        );

        const result = await products.list({
            category: req.query.category,
            search: String(req.query.search || "").slice(0, 200),
            page,
            limit,
            packagesOnly: req.query.packagesOnly === "true",
        });

        res.json(result);
    } catch (error) {
        next(error);
    }
}

// Lấy chi tiết sản phẩm
async function detail(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id < 1) {
            return res.status(400).json({
                message: "ID sản phẩm không hợp lệ",
            });
        }

        const product = await products.findById(id);

        if (!product) {
            return res.status(404).json({
                message: "Không tìm thấy sản phẩm",
            });
        }

        res.json(product);
    } catch (error) {
        next(error);
    }
}

// Thêm sản phẩm
async function create(req, res, next) {
    try {
        const product = await products.create(req.body);

        res.status(201).json(product);
    } catch (error) {
        next(error);
    }
}

// Cập nhật sản phẩm
async function update(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id < 1) {
            return res.status(400).json({
                message: "ID sản phẩm không hợp lệ",
            });
        }

        const product = await products.update(id, req.body);

        if (!product) {
            return res.status(404).json({
                message: "Không tìm thấy sản phẩm",
            });
        }

        res.json(product);
    } catch (error) {
        next(error);
    }
}

// Xóa sản phẩm
// Xóa sản phẩm
async function remove(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id < 1) {
            return res.status(400).json({
                message: "ID sản phẩm không hợp lệ",
            });
        }

        const success = await products.remove(id);

        if (!success) {
            return res.status(409).json({
                message: "Không thể xóa sản phẩm đã có lịch sử đăng ký.",
            });
        }

        res.json({
            message: "Đã xóa sản phẩm thành công",
        });
    } catch (error) {
        next(error);
    }
}

// Danh sách danh mục
async function listCategories(req, res, next) {
    try {
        const result = await categories.all();
        res.json(result);
    } catch (error) {
        next(error);
    }
}

// Thêm danh mục
async function createCategory(req, res, next) {
    try {
        const result = await categories.create(req.body);
        res.status(201).json(result);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    list,
    detail,
    create,
    update,
    remove,
    listCategories,
    createCategory,
};