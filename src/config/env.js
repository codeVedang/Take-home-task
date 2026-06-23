require('dotenv').config();

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 3000),
  mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/product_catalog',
  defaultLimit: Number(process.env.DEFAULT_LIMIT || 20),
  maxLimit: Number(process.env.MAX_LIMIT || 100),
  seedCount: Number(process.env.SEED_COUNT || 200000),
  seedBatchSize: Number(process.env.SEED_BATCH_SIZE || 5000),
};

module.exports = env;
