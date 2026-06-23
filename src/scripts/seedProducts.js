const mongoose = require('mongoose');
const connectDB = require('../config/db');
const env = require('../config/env');
const { CATEGORIES } = require('../config/categories');
const Product = require('../models/product.model');

const DAY_IN_MS = 24 * 60 * 60 * 1000;

async function seedProducts() {
  await connectDB();

  console.time('Seed finished');
  await clearCollection();

  let inserted = 0;

  while (inserted < env.seedCount) {
    const batchSize = Math.min(env.seedBatchSize, env.seedCount - inserted);
    const products = buildProducts(inserted, batchSize);

    await Product.collection.insertMany(products, { ordered: false });
    inserted += batchSize;
    process.stdout.write(`Inserted ${inserted}/${env.seedCount}\r`);
  }

  await Product.syncIndexes();
  console.log(`\nSeeded ${inserted} products.`);
  console.timeEnd('Seed finished');
}

async function clearCollection() {
  try {
    await Product.collection.drop();
  } catch (error) {
    if (error.codeName !== 'NamespaceNotFound') {
      throw error;
    }
  }
}

function buildProducts(offset, batchSize) {
  const products = [];
  const now = Date.now();

  for (let i = 0; i < batchSize; i += 1) {
    const productNumber = offset + i + 1;
    const category = CATEGORIES[productNumber % CATEGORIES.length];
    const updatedAt = randomDate(now, 365);
    const createdAt = new Date(updatedAt.getTime() - randomInt(0, 90) * DAY_IN_MS);

    products.push({
      name: `${category} Product ${productNumber}`,
      category,
      price: randomPrice(),
      createdAt,
      updatedAt,
    });
  }

  return products;
}

function randomDate(now, daysBack) {
  return new Date(now - randomInt(0, daysBack * DAY_IN_MS));
}

function randomPrice() {
  return Number((Math.random() * 999 + 1).toFixed(2));
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

seedProducts()
  .catch((error) => {
    console.error('\nSeed failed:', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.connection.close();
  });
