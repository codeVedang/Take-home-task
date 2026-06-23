const productService = require('../services/product.service');

async function getProducts(req, res) {
  const result = await productService.getProducts(req.validatedQuery);
  res.json(result);
}

async function getCategories(req, res) {
  const categories = await productService.getCategories();
  res.json({ categories });
}

module.exports = {
  getProducts,
  getCategories,
};
