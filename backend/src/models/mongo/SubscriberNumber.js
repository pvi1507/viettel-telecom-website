const mongoose = require("mongoose");

const subscriberNumberSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },
    phone: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      match: /^0\d{9}$/,
    },
    fullName: {
      type: String,
      default: null,
      maxlength: 100,
    },
    status: {
      type: String,
      enum: ["active", "blocked"],
      default: "active",
    },
  },
  {
    timestamps: {
      createdAt: "createdAt",
      updatedAt: false,
    },
    collection: "subscribernumbers",
  },
);

module.exports = mongoose.model("SubscriberNumber", subscriberNumberSchema);
