const router = require("express").Router();

const { body, validationResult } = require("express-validator");

const controller = require("../controllers/productController");
const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");

// Kiểm tra validation
const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: errors.array()[0].msg,
      errors: errors.array(),
    });
  }

  next();
};

// Quy tắc sản phẩm
const productRules = [
  body("name")
    .trim()
    .isLength({ min: 2, max: 200 })
    .withMessage("Tên sản phẩm phải từ 2 đến 200 ký tự"),

  body("price").isFloat({ min: 0 }).withMessage("Giá phải từ 0 trở lên"),

  body("stock")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Tồn kho không hợp lệ"),

  body("categoryId").isInt({ min: 1 }).withMessage("Danh mục không hợp lệ"),

  body("isPackage")
    .optional()
    .isBoolean()
    .withMessage("Trạng thái gói cước không hợp lệ"),

  body("packageType")
    .optional({ nullable: true })
    .isIn(["4G5G", "5G", "HOT", "DCOM", "ROAMING"])
    .withMessage("Loại gói cước không hợp lệ"),

  body("packageGroup")
    .optional({ nullable: true })
    .isIn(["OTHER", "30D", "LONG"])
    .withMessage("Nhóm gói cước không hợp lệ"),

  body("durationDays")
    .optional({ nullable: true })
    .isInt({ min: 1 })
    .withMessage("Thời hạn không hợp lệ"),

  body("displayOrder")
    .optional()
    .isInt()
    .withMessage("Thứ tự hiển thị không hợp lệ"),
];

// Danh sách sản phẩm
router.get("/", controller.list);

// Danh mục sản phẩm
router.get("/categories", controller.listCategories);

// Thêm danh mục
router.post(
  "/categories",
  auth,
  role("admin"),
  [
    body("name").trim().notEmpty().withMessage("Tên danh mục không được trống"),
    body("slug")
      .matches(/^[a-z0-9-]+$/)
      .withMessage("Slug không hợp lệ"),
    validate,
  ],
  controller.createCategory,
);

// Chi tiết sản phẩm
router.get("/:id", controller.detail);

// Thêm sản phẩm
router.post(
  "/",
  auth,
  role("admin"),
  productRules,
  validate,
  controller.create,
);

// Sửa sản phẩm
router.put(
  "/:id",
  auth,
  role("admin"),
  productRules,
  validate,
  controller.update,
);

// Xóa sản phẩm
router.delete("/:id", auth, role("admin"), controller.remove);

module.exports = router;
