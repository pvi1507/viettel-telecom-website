const { getPool, sql } = require("../config/db");

// Các trường dùng chung cho sản phẩm và gói cước
const PRODUCT_SELECT = `
    SELECT
        p.id,
        p.name,
        p.description,
        p.price,
        p.imageUrl,
        p.stock,
        p.categoryId,
        p.createdAt,
        c.name AS categoryName,
        p.isPackage,
        p.packageType,
        p.packageGroup,
        p.durationDays,
        p.durationLabel,
        p.dataInfo,
        p.smsInfo,
        p.callInfo,
        p.benefits,
        p.displayOrder
    FROM dbo.Products p
    INNER JOIN dbo.Categories c ON c.id = p.categoryId
`;

// Lấy danh sách sản phẩm
async function list({
  category,
  search,
  page = 1,
  limit = 12,
  packagesOnly = false,
}) {
  const pool = getPool();

  const offset = (page - 1) * limit;

  const request = pool
    .request()
    .input("offset", sql.Int, offset)
    .input("limit", sql.Int, limit)
    .input("search", sql.NVarChar(200), `%${search || ""}%`);

  let where = `
        WHERE (
            p.name LIKE @search
            OR ISNULL(p.description, '') LIKE @search
        )
    `;

  if (category) {
    request.input("categoryId", sql.Int, Number(category));
    where += " AND p.categoryId = @categoryId";
  }

  if (packagesOnly) {
    where += " AND p.isPackage = 1";
  }

  const query = `
        ${PRODUCT_SELECT}
        ${where}
        ORDER BY
            p.isPackage DESC,
            p.displayOrder ASC,
            p.createdAt DESC
        OFFSET @offset ROWS
        FETCH NEXT @limit ROWS ONLY;

        SELECT COUNT(*) AS total
        FROM dbo.Products p
        ${where};
    `;

  const result = await request.query(query);

  return {
    items: result.recordsets[0],
    total: result.recordsets[1][0].total,
    page,
    limit,
  };
}

// Lấy chi tiết sản phẩm
async function findById(id) {
  const result = await getPool().request().input("id", sql.Int, id).query(`
            ${PRODUCT_SELECT}
            WHERE p.id = @id
        `);

  return result.recordset[0] || null;
}

// Tạo sản phẩm mới
async function create(p) {
  const result = await getPool()
    .request()
    .input("name", sql.NVarChar(200), p.name)
    .input("description", sql.NVarChar(sql.MAX), p.description || null)
    .input("price", sql.Decimal(18, 2), p.price)
    .input("imageUrl", sql.NVarChar(500), p.imageUrl || null)
    .input("stock", sql.Int, p.stock ? p.stock : 0)
    .input("categoryId", sql.Int, p.categoryId)
    .input("isPackage", sql.Bit, p.isPackage ? 1 : 0)
    .input("packageType", sql.NVarChar(20), p.packageType || null)
    .input("packageGroup", sql.NVarChar(20), p.packageGroup || null)
    .input("durationDays", sql.Int, p.durationDays ? p.durationDays : null)
    .input("durationLabel", sql.NVarChar(50), p.durationLabel || null)
    .input("dataInfo", sql.NVarChar(500), p.dataInfo || null)
    .input("smsInfo", sql.NVarChar(500), p.smsInfo || null)
    .input("callInfo", sql.NVarChar(500), p.callInfo || null)
    .input("benefits", sql.NVarChar(1000), p.benefits || null)
    .input("displayOrder", sql.Int, p.displayOrder ? p.displayOrder : 0).query(`
            INSERT INTO dbo.Products (
                name,
                description,
                price,
                imageUrl,
                stock,
                categoryId,
                isPackage,
                packageType,
                packageGroup,
                durationDays,
                durationLabel,
                dataInfo,
                smsInfo,
                callInfo,
                benefits,
                displayOrder
            )
            OUTPUT INSERTED.*
            VALUES (
                @name,
                @description,
                @price,
                @imageUrl,
                @stock,
                @categoryId,
                @isPackage,
                @packageType,
                @packageGroup,
                @durationDays,
                @durationLabel,
                @dataInfo,
                @smsInfo,
                @callInfo,
                @benefits,
                @displayOrder
            )
        `);

  return result.recordset[0];
}

// Cập nhật sản phẩm

async function update(id, p) {
  const request = getPool()
    .request()
    .input("id", sql.Int, id)
    .input("name", sql.NVarChar(200), p.name)
    .input("description", sql.NVarChar(sql.MAX), p.description || null)
    .input("price", sql.Decimal(18, 2), p.price)
    .input("imageUrl", sql.NVarChar(500), p.imageUrl || null)
    .input("stock", sql.Int, p.stock ? p.stock : 0)
    .input("categoryId", sql.Int, p.categoryId);

  const optionalFields = [
    ["isPackage", sql.Bit],
    ["packageType", sql.NVarChar(20)],
    ["packageGroup", sql.NVarChar(20)],
    ["durationDays", sql.Int],
    ["durationLabel", sql.NVarChar(50)],
    ["dataInfo", sql.NVarChar(500)],
    ["smsInfo", sql.NVarChar(500)],
    ["callInfo", sql.NVarChar(500)],
    ["benefits", sql.NVarChar(1000)],
    ["displayOrder", sql.Int],
  ];

  optionalFields.forEach(([field, type]) => {
    const exists = Object.prototype.hasOwnProperty.call(p, field);
    let value = p[field];

    if (field === "isPackage" && exists) {
      value = value ? 1 : 0;
    }

    if (field === "displayOrder" && exists && value == null) {
      value = 0;
    }

    request
      .input(`has_${field}`, sql.Bit, exists ? 1 : 0)
      .input(field, type, exists ? (value ? value : null) : null);
  });

  const result = await request.query(`
        UPDATE dbo.Products
        SET
            name = @name,
            description = @description,
            price = @price,
            imageUrl = @imageUrl,
            stock = @stock,
            categoryId = @categoryId,

            isPackage = CASE WHEN @has_isPackage = 1
                THEN @isPackage ELSE isPackage END,

            packageType = CASE WHEN @has_packageType = 1
                THEN @packageType ELSE packageType END,

            packageGroup = CASE WHEN @has_packageGroup = 1
                THEN @packageGroup ELSE packageGroup END,

            durationDays = CASE WHEN @has_durationDays = 1
                THEN @durationDays ELSE durationDays END,

            durationLabel = CASE WHEN @has_durationLabel = 1
                THEN @durationLabel ELSE durationLabel END,

            dataInfo = CASE WHEN @has_dataInfo = 1
                THEN @dataInfo ELSE dataInfo END,

            smsInfo = CASE WHEN @has_smsInfo = 1
                THEN @smsInfo ELSE smsInfo END,

            callInfo = CASE WHEN @has_callInfo = 1
                THEN @callInfo ELSE callInfo END,

            benefits = CASE WHEN @has_benefits = 1
                THEN @benefits ELSE benefits END,

            displayOrder = CASE WHEN @has_displayOrder = 1
                THEN @displayOrder ELSE displayOrder END

        OUTPUT INSERTED.*
        WHERE id = @id
    `);

  return result.recordset[0] || null;
}

// Xóa sản phẩm
async function remove(id) {
  const result = await getPool().request().input("id", sql.Int, id).query(`
            DELETE FROM dbo.Products
            OUTPUT DELETED.id
            WHERE id = @id
            AND NOT EXISTS (
                SELECT 1
                FROM dbo.OrderItems
                WHERE productId = @id
            )
            AND NOT EXISTS (
                SELECT 1
                FROM dbo.PackageRegistrations
                WHERE productId = @id
            )
        `);

  return result.recordset.length > 0;
}

module.exports = {
  list,
  findById,
  create,
  update,
  remove,
};
