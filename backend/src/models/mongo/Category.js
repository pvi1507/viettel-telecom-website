const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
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
      maxlength: 100,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 100,
    },
    description: {
      type: String,
      default: null,
      maxlength: 500,
    },
  },
  {
    timestamps: {
      createdAt: false,
      updatedAt: false,
    },
    collection: "categories",
  },
);

module.exports = mongoose.model("Category", categorySchema);
