require("dotenv").config();
const app = require("./app");
const { connectDB } = require("./config/db");
const port = process.env.PORT || 5000;
(async () => {
  try {
    if (!process.env.DB_PASSWORD)
      throw new Error("Thiếu DB_PASSWORD trong backend/.env");
    if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 24)
      throw new Error("JWT_SECRET cần có ít nhất 24 ký tự");
    await connectDB();
    app.listen(port, () =>
      console.log(`Viettel API listening at http://localhost:${port}`),
    );
  } catch (e) {
    console.error("Không thể khởi động backend:", e.message);
    process.exit(1);
  }
})();
