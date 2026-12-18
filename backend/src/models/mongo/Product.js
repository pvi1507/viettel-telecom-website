const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    description: {
      type: String,
      default: null,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    imageUrl: {
      type: String,
      default: null,
      maxlength: 500,
    },
    stock: {
      type: Number,
      default: 0,
      min: 0,
    },
    // Giữ ID danh mục dạng số giống SQL Server
    categoryId: {
      type: Number,
      required: true,
    },
    isPackage: {
      type: Boolean,
      default: false,
    },
    packageType: {
      type: String,
      enum: ["4G5G", "5G", "HOT", "DCOM", "ROAMING", null],
      default: null,
    },
    packageGroup: {
      type: String,
      enum: ["OTHER", "30D", "LONG", null],
      default: null,
    },
    durationDays: {
      type: Number,
      default: null,
    },
    durationLabel: {
      type: String,
      default: null,
      maxlength: 50,
    },
    dataInfo: {
      type: String,
      default: null,
      maxlength: 500,
    },
    smsInfo: {
      type: String,
      default: null,
      maxlength: 500,
    },
    callInfo: {
      type: String,
      default: null,
      maxlength: 500,
    },
    benefits: {
      type: String,
      default: null,
      maxlength: 1000,
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: {
      createdAt: "createdAt",
      updatedAt: false,
    },
    collection: "products",
  },
);

productSchema.index({ categoryId: 1 });
productSchema.index({ isPackage: 1, displayOrder: 1 });

module.exports = mongoose.model("Product", productSchema);
