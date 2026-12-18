const path = require("path");
require("dotenv").config({
    path: path.resolve(__dirname, "../.env"),
});

const mongoose = require("mongoose");

const {
    sql,
    connectDB,
    getPool,
    closeDB,
} = require("../src/config/db");

const { connectMongo } = require("../src/config/mongo");

const User = require("../src/models/mongo/User");
const Category = require("../src/models/mongo/Category");
const Product = require("../src/models/mongo/Product");
const SubscriberNumber = require("../src/models/mongo/SubscriberNumber");
const PackageRegistration = require("../src/models/mongo/PackageRegistration");
const Counter = require("../src/models/mongo/Counter");

function maxId(rows) {
    return rows.reduce(
        (max, row) => Math.max(max, Number(row.id) || 0),
        0
    );
}

async function readTable(pool, tableName) {
    console.log(`Dang doc dbo.${tableName}...`);

    const result = await pool.request().query(
        `SELECT * FROM dbo.${tableName}`
    );

    console.log(`  Tim thay ${result.recordset.length} ban ghi.`);

    return result.recordset;
}

async function migrateCollection(model, rows, mapper) {
    if (rows.length === 0) {
        console.log(`Bo qua ${model.collection.collectionName}: khong co du lieu.`);
        return;
    }

    const operations = rows.map((row) => ({
        updateOne: {
            filter: { id: Number(row.id) },
            update: {
                $setOnInsert: mapper(row),
            },
            upsert: true,
        },
    }));

    const result = await model.collection.bulkWrite(
        operations, { ordered: false }
    );

    console.log(
        `${model.collection.collectionName}: ` +
        `${result.upsertedCount} ban ghi moi, ` +
        `${result.matchedCount} ban ghi da ton tai.`
    );

    // Đồng bộ bộ đếm để ID mới không bị trùng.
    await Counter.collection.updateOne({ _id: model.collection.collectionName }, {
        $max: {
            seq: maxId(rows),
        },
    }, { upsert: true });
}

async function main() {
    try {
        if (!process.env.DB_PASSWORD) {
            throw new Error("Thieu DB_PASSWORD trong backend/.env");
        }

        if (!process.env.MONGODB_URI) {
            throw new Error("Thieu MONGODB_URI trong backend/.env");
        }

        console.log("\n===== BAT DAU MIGRATION =====\n");

        // Kết nối hai database.
        await connectDB();
        await connectMongo();

        const pool = getPool();

        // Tạo index theo schema trước khi ghi dữ liệu.
        await Promise.all([
            User.init(),
            Category.init(),
            Product.init(),
            SubscriberNumber.init(),
            PackageRegistration.init(),
            Counter.init(),
        ]);

        // Đọc dữ liệu từ SQL Server.
        const users = await readTable(pool, "Users");
        const categories = await readTable(pool, "Categories");
        const products = await readTable(pool, "Products");
        const subscribers = await readTable(pool, "SubscriberNumbers");
        const registrations = await readTable(pool, "PackageRegistrations");

        console.log("\n===== BAT DAU GHI SANG MONGODB =====\n");

        // 1. Users
        await migrateCollection(User, users, (row) => ({
            id: Number(row.id),
            fullName: row.fullName,
            email: row.email,
            password: row.password,
            phone: row.phone ?? null,
            role: row.role || "user",
            otp: row.otp ?? null,
            otpExpires: row.otpExpires ?? null,
            createdAt: row.createdAt || new Date(),
        }));

        // 2. Categories
        await migrateCollection(Category, categories, (row) => ({
            id: Number(row.id),
            name: row.name,
            slug: row.slug,
            description: row.description ?? null,
        }));

        // 3. Products
        await migrateCollection(Product, products, (row) => ({
            id: Number(row.id),
            name: row.name,
            description: row.description ?? null,
            price: Number(row.price) || 0,
            imageUrl: row.imageUrl ?? null,
            stock: Number(row.stock) || 0,
            categoryId: Number(row.categoryId),
            isPackage: Boolean(row.isPackage),
            packageType: row.packageType ?? null,
            packageGroup: row.packageGroup ?? null,
            durationDays: row.durationDays == null ?
                null : Number(row.durationDays),
            durationLabel: row.durationLabel ?? null,
            dataInfo: row.dataInfo ?? null,
            smsInfo: row.smsInfo ?? null,
            callInfo: row.callInfo ?? null,
            benefits: row.benefits ?? null,
            displayOrder: Number(row.displayOrder) || 0,
            createdAt: row.createdAt || new Date(),
        }));

        // 4. SubscriberNumbers
        await migrateCollection(
            SubscriberNumber,
            subscribers,
            (row) => ({
                id: Number(row.id),
                phone: row.phone,
                fullName: row.fullName ?? null,
                status: row.status || "active",
                createdAt: row.createdAt || new Date(),
            })
        );

        // 5. PackageRegistrations
        await migrateCollection(
            PackageRegistration,
            registrations,
            (row) => ({
                id: Number(row.id),
                phone: row.phone,
                productId: Number(row.productId),
                status: row.status || "success",
                createdAt: row.createdAt || new Date(),
            })
        );

        console.log("\n===== MIGRATION HOAN TAT =====");
        console.log("Du lieu SQL Server goc khong bi thay doi.");

    } catch (error) {
        console.error("\nMIGRATION THAT BAI:");
        console.error(error);

        process.exitCode = 1;
    } finally {
        try {
            await mongoose.disconnect();
        } catch (error) {
            console.error("Loi dong ket noi MongoDB:", error.message);
        }

        try {
            await closeDB();
        } catch (error) {
            console.error("Loi dong ket noi SQL Server:", error.message);
        }
    }
}

main();