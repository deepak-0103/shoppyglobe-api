/*
-----------------------------------------
Authentication Routes
-----------------------------------------
This file defines routes for:
1. User Registration
2. User Login
*/

const express = require("express");

// Import authentication controller functions
const { register, login } = require("../controllers/authController");

const router = express.Router();

/*
-----------------------------------------
POST /api/register
-----------------------------------------
Registers a new user in the database

Body Example:
{
  "name": "Rahul",
  "email": "rahul@gmail.com",
  "password": "123456"
}
*/

router.post("/register", register);


/*
-----------------------------------------
POST /api/login
-----------------------------------------
Authenticates user and returns JWT token

Body Example:
{
  "email": "rahul@gmail.com",
  "password": "123456"
}
*/

router.post("/login", login);


// Export router
module.exports = router;