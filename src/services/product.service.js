const Product = require('../models/product.model');
const { CATEGORIES } = require('../config/categories');
const { encodeCursor } = require('./cursor.service');

async function getProducts({ limit, category, cursor }) {
  const snapshotTime = cursor ? cursor.snapshotTime : new Date();
  const query = {
    updatedAt: { $lte: snapshotTime },
  };

  if (category) {
    query.category = category;
  }

  if (cursor) {
    query.$or = [
      { updatedAt: { $lt: cursor.lastUpdatedAt } },
      { updatedAt: cursor.lastUpdatedAt, _id: { $lt: cursor.lastId } },
    ];
  }

  const results = await Product.find(query)
    .sort({ updatedAt: -1, _id: -1 })
    .limit(limit + 1)
    .lean();

  const products = results.slice(0, limit);
  const hasNextPage = results.length > limit;

  return {
    products,
    nextCursor: hasNextPage ? buildNextCursor(products, snapshotTime, category) : '',
    snapshotTime: snapshotTime.toISOString(),
  };
}

async function getCategories() {
  const categories = await Product.distinct('category');
  return CATEGORIES.filter((category) => categories.includes(category));
}

function buildNextCursor(products, snapshotTime, category) {
  const lastProduct = products[products.length - 1];

  return encodeCursor({
    lastUpdatedAt: lastProduct.updatedAt,
    lastId: lastProduct._id,
    snapshotTime,
    category,
  });
}

module.exports = {
  getProducts,
  getCategories,
};
