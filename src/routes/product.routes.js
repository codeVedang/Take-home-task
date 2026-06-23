const express = require('express');
const productController = require('../controllers/product.controller');
const asyncHandler = require('../middleware/asyncHandler');
const { validateProductQuery } = require('../middleware/validation.middleware');

const router = express.Router();

router.get('/', validateProductQuery, asyncHandler(productController.getProducts));

module.exports = router;
