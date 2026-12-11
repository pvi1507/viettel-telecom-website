const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const contactRoutes = require("./routes/contactRoutes");
const subscriberRoutes = require("./routes/subscriberRoutes");

const { notFound, errorHandler } = require("./middlewares/errorHandler");

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  }),
);

app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

app.get("/api/health", (req, res) =>
  res.json({
    status: "ok",
    service: "Viettel Telecom API",
  }),
);

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", productRoutes);
app.use("/api/contact", contactRoutes);

// API đăng ký gói cước
app.use("/api/subscribers", subscriberRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
