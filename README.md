# Jasmine – Product CRUD API Integration Guide

This folder contains Member 3's work for the Product CRUD API.

## Files to Copy Into the Main Project
Copy these files into the main project's MVC folders:

- /models/Product.js
- /controllers/productController.js
- /routes/productRoutes.js

## Add Route to server.js
In the main project's server.js (or app.js), add:

const productRoutes = require('./routes/productRoutes');
app.use('/api/products', productRoutes);

## Required Dependencies
The main project must have:

npm install express mongoose cors dotenv

## Request Endpoints

POST    /api/products
GET     /api/products
GET     /api/products/:id
PUT     /api/products/:id
DELETE  /api/products/:id

## Postman Collection
Use ShoppingProducts.postman_collection.json to test all CRUD functions.

## Evidence of Testing
Screenshots included:
- create_product.png
- get_products.png
- get_product_by_id.png
- update_product.png
- delete_product.png

