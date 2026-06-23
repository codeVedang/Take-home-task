const express = require('express');
const productController = require('../controllers/product.controller');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();

router.get('/', asyncHandler(productController.getCategories));

module.exports = router;
