const mongoose = require("mongoose");

const packageRegistrationSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },
    phone: {
      type: String,
      required: true,
      match: /^0\d{9}$/,
    },
    // Giữ productId dạng số giống SQL Server
    productId: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["success", "cancelled"],
      default: "success",
    },
  },
  {
    timestamps: {
      createdAt: "createdAt",
      updatedAt: false,
    },
    collection: "packageregistrations",
  },
);

packageRegistrationSchema.index({ phone: 1, createdAt: -1 });

module.exports = mongoose.model(
  "PackageRegistration",
  packageRegistrationSchema,
);
