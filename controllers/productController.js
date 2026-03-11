/*
Product Controller
Handles product APIs
*/

const Product = require("../models/Product");

/*
GET /products
*/

exports.getProducts = async (req, res) => {

  try {

    const products = await Product.find();

    res.json(products);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};


/*
GET /products/:id
*/

exports.getProductById = async (req, res) => {

  try {

    const product = await Product.findById(req.params.id);

    if (!product) {

      return res.status(404).json({
        message: "Product not found"
      });

    }

    res.json(product);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};