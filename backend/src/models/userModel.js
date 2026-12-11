const { getPool, sql } = require('../config/db');

async function findByEmail(email) {
  const r = await getPool().request().input('email', sql.NVarChar(150), email).query('SELECT id,fullName,email,password,phone,role,createdAt FROM dbo.Users WHERE email=@email');
  return r.recordset[0] || null;
}

async function findById(id) {
  const r = await getPool().request().input('id', sql.Int, id).query('SELECT id,fullName,email,phone,role,createdAt FROM dbo.Users WHERE id=@id');
  return r.recordset[0] || null;
}

async function create({ fullName, email, password, phone }) {
  const r = await getPool().request()
    .input('fullName', sql.NVarChar(100), fullName)
    .input('email', sql.NVarChar(150), email)
    .input('password', sql.NVarChar(255), password)
    .input('phone', sql.NVarChar(15), phone || null)
    .query('INSERT INTO dbo.Users(fullName,email,password,phone) OUTPUT INSERTED.id,INSERTED.fullName,INSERTED.email,INSERTED.phone,INSERTED.role,INSERTED.createdAt VALUES(@fullName,@email,@password,@phone)');
  return r.recordset[0];
}

async function updatePassword(email, newPasswordHash) {
  await getPool().request()
    .input('email', sql.NVarChar(150), email)
    .input('password', sql.NVarChar(255), newPasswordHash)
    .query('UPDATE dbo.Users SET password=@password WHERE email=@email');
}

// Đã thêm updatePassword vào đây
module.exports = { findByEmail, findById, create, updatePassword };