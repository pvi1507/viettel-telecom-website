const mongoose = require("mongoose");

async function connectMongo() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("Thiếu cấu hình MONGODB_URI trong file .env");
  }

  try {
    await mongoose.connect(uri, {
      dbName: "viettel_telecom",
      serverSelectionTimeoutMS: 10000,
    });

    console.log("Connected to MongoDB Atlas");

    return mongoose.connection;
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
}

module.exports = { connectMongo };
