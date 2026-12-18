const sql = require("mssql");
require("dotenv").config();

const isProduction = process.env.NODE_ENV === "production";

const getBoolean = (value, fallback) => {
  if (value === undefined || value === "") return fallback;
  return String(value).toLowerCase() === "true";
};

const config = {
  server: process.env.DB_SERVER || (!isProduction ? "localhost" : undefined),

  port: Number(process.env.DB_PORT || 1433),

  database: process.env.DB_DATABASE || "ViettelDataBase",

  user: process.env.DB_USER || (!isProduction ? "sa" : undefined),

  password: process.env.DB_PASSWORD,

  options: {
    encrypt: getBoolean(process.env.DB_ENCRYPT, isProduction),

    trustServerCertificate: getBoolean(
      process.env.DB_TRUST_SERVER_CERTIFICATE,
      !isProduction,
    ),
  },

  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },

  connectionTimeout: 15000,
  requestTimeout: 30000,
};

if (
  isProduction &&
  (!config.server || !config.database || !config.user || !config.password)
) {
  throw new Error("Missing required SQL Server environment variables");
}

let pool;

async function connectDB() {
  if (pool) return pool;

  const newPool = new sql.ConnectionPool(config);

  try {
    pool = await newPool.connect();

    pool.on("error", (err) => {
      console.error("SQL pool error:", err.message);
    });

    console.log("Connected to SQL Server");

    return pool;
  } catch (error) {
    pool = null;
    throw error;
  }
}

function getPool() {
  if (!pool) {
    throw new Error("Database pool has not connected");
  }

  return pool;
}

module.exports = { sql, connectDB, getPool, closeDB };

async function closeDB() {
  if (pool) {
    await pool.close();
    pool = null;
    console.log("SQL Server connection closed");
  }
}
