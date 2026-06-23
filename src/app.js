const express = require('express');
const productRoutes = require('./routes/product.routes');
const categoryRoutes = require('./routes/category.routes');
const { notFound, errorHandler } = require('./middleware/error.middleware');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Product Catalog API is running',
    endpoints: {
      products: '/products',
      categories: '/categories',
    },
  });
});

app.use('/products', productRoutes);
app.use('/categories', categoryRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
