const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  getCart,
  addToCart,
  removeFromCart,
  updateQuantity
} = require("../controllers/cartController");

// Get Cart
router.get("/", auth, getCart);

// Add to Cart
router.post("/add", auth, addToCart);

// Remove Item
router.post("/remove", auth, removeFromCart);

// Update Quantity
router.put("/update", auth, updateQuantity);

module.exports = router;