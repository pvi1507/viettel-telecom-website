const Category = require("./mongo/Category");
const Product = require("./mongo/Product");
const { getNextId } = require("./counterHelper");

// Lấy danh sách danh mục và số lượng sản phẩm
async function all() {
  const categories = await Category.aggregate([
    {
      $lookup: {
        from: Product.collection.collectionName,
        localField: "id",
        foreignField: "categoryId",
        as: "products",
      },
    },
    {
      $project: {
        _id: 0,
        id: 1,
        name: 1,
        slug: 1,
        description: 1,
        productCount: { $size: "$products" },
      },
    },
    {
      $sort: { id: 1 },
    },
  ]);

  return categories;
}

// Tạo danh mục mới
async function create({ name, slug, description }) {
  const id = await getNextId("categories");

  const category = await Category.create({
    id,
    name,
    slug,
    description: description || null,
  });

  return {
    id: category.id,
    name: category.name,
    slug: category.slug,
    description: category.description,
  };
}

module.exports = {
  all,
  create,
};
