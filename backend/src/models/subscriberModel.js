const { getPool, sql } = require("../config/db");

async function findSubscriber(phone) {
  const pool = getPool();

  const result = await pool.request().input("phone", sql.NVarChar(10), phone)
    .query(`
      SELECT id, phone, fullName, status
      FROM dbo.SubscriberNumbers
      WHERE phone = @phone
    `);

  return result.recordset[0] || null;
}

async function registerPackage(phone, productId) {
  const pool = getPool();

  const result = await pool
    .request()
    .input("phone", sql.NVarChar(10), phone)
    .input("productId", sql.Int, productId).query(`
      INSERT INTO dbo.PackageRegistrations
        (phone, productId, status)
      OUTPUT
        INSERTED.id,
        INSERTED.phone,
        INSERTED.productId,
        INSERTED.status,
        INSERTED.createdAt
      VALUES
        (@phone, @productId, 'success')
    `);

  return result.recordset[0];
}

module.exports = {
  findSubscriber,
  registerPackage,
};
