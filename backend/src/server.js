require("dotenv").config();

const app = require("./app");
const { connectMongo } = require("./config/mongo");

const port = process.env.PORT || 5000;
const host = "0.0.0.0";

(async() => {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error("Thiếu cấu hình MONGODB_URI");
        }

        if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 24) {
            throw new Error("JWT_SECRET cần có ít nhất 24 ký tự");
        }

        // Kết nối MongoDB Atlas
        await connectMongo();

        // Khởi động API
        app.listen(port, host, () => {
            console.log(`Viettel API listening on port ${port}`);
        });
    } catch (error) {
        console.error("Không thể khởi động backend:", error.message);
        process.exit(1);
    }
})();