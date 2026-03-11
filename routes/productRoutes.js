/*
-----------------------------------------
Product Routes
-----------------------------------------
This file defines routes for:
1. Fetching all products
2. Fetching a single product by ID
*/



const express = require("express");

// Import controller functions
const {
  getProducts,
  getProductById
} = require("../controllers/productController");

const router = express.Router();


/*
-----------------------------------------
GET /api/products
-----------------------------------------
Fetch all products from MongoDB
*/

router.get("/products", getProducts);



/*
-----------------------------------------
GET /api/products/:id
-----------------------------------------
Fetch a single product using its ID

Example:
GET /api/products/65e8f3c2a34b6d9a
*/

router.get("/products/:id", getProductById);


// Export router
module.exports = router;