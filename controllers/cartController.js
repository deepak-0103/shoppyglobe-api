/*
Cart Controller
Handles cart operations
*/

const Cart = require("../models/Cart");
const Product = require("../models/Product");

/*
Add product to cart
*/

exports.addToCart = async (req, res) => {

  try {

    const { productId, quantity } = req.body;

    const product = await Product.findById(productId);

    if (!product) {

      return res.status(404).json({
        message: "Product not found"
      });

    }

    const cartItem = new Cart({
      userId: req.user.id,
      productId,
      quantity
    });

    await cartItem.save();

    res.status(201).json(cartItem);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};


/*
Update cart quantity
*/

exports.updateCart = async (req, res) => {

  try {

    const cartItem = await Cart.findByIdAndUpdate(
      req.params.id,
      { quantity: req.body.quantity },
      { new: true }
    );

    res.json(cartItem);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};


/*
Delete cart item
*/

exports.deleteCart = async (req, res) => {

  try {

    await Cart.findByIdAndDelete(req.params.id);

    res.json({
      message: "Item removed from cart"
    });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};