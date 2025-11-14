const express = require('express');
const router = express.Router();

const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

// /api/products
router.route('/')
  .post(createProduct)   // Create
  .get(getProducts);     // List

// /api/products/:id
router.route('/:id')
  .get(getProductById)   // Read one
  .put(updateProduct)    // Update
  .delete(deleteProduct);// Delete

module.exports = router;
