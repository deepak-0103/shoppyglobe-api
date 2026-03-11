/*
-----------------------------------------
Cart Routes
-----------------------------------------
This file defines routes for:
1. Add product to cart
2. Update cart item quantity
3. Delete item from cart

These routes are protected using JWT
authentication middleware.
*/

const express = require("express");

// Import authentication middleware
const verifyToken = require("../middleware/authMiddleware");

// Import controller functions
const {
  addToCart,
  updateCart,
  deleteCart
} = require("../controllers/cartController");

const router = express.Router();


/*
-----------------------------------------
POST /api/cart
-----------------------------------------
Add product to cart

Header:
Authorization: Bearer TOKEN

Body Example:
{
  "productId": "65e8f3c2a34b6d9a",
  "quantity": 2
}
*/

router.post("/cart", verifyToken, addToCart);


/*
-----------------------------------------
PUT /api/cart/:id
-----------------------------------------
Update quantity of cart item

Example:
PUT /api/cart/65e9123abcde

Body Example:
{
  "quantity": 3
}
*/

router.put("/cart/:id", verifyToken, updateCart);


/*
-----------------------------------------
DELETE /api/cart/:id
-----------------------------------------
Remove product from cart

Example:
DELETE /api/cart/65e9123abcde
*/

router.delete("/cart/:id", verifyToken, deleteCart);


// Export router
module.exports = router;