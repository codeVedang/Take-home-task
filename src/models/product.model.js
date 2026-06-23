const mongoose = require('mongoose');
const { CATEGORIES } = require('../config/categories');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: CATEGORIES,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

productSchema.index({ updatedAt: -1, _id: -1 });
productSchema.index({ category: 1, updatedAt: -1, _id: -1 });

module.exports = mongoose.model('Product', productSchema);
