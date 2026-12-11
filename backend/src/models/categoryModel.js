const {getPool,sql}=require('../config/db');
async function all(){const r=await getPool().request().query('SELECT c.id,c.name,c.slug,c.description,COUNT(p.id) productCount FROM dbo.Categories c LEFT JOIN dbo.Products p ON p.categoryId=c.id GROUP BY c.id,c.name,c.slug,c.description ORDER BY c.id');return r.recordset;}
async function create({name,slug,description}){const r=await getPool().request().input('name',sql.NVarChar(100),name).input('slug',sql.NVarChar(100),slug).input('description',sql.NVarChar(500),description||null).query('INSERT INTO dbo.Categories(name,slug,description) OUTPUT INSERTED.* VALUES(@name,@slug,@description)');return r.recordset[0];}
module.exports={all,create};
