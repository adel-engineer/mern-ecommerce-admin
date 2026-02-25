const express = require("express");
const router = express.Router();
const { body } = require("express-validator");

const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const productController = require("../controllers/productController");

// CREATE PRODUCT
router.post(
  "/",
  auth,
  admin,
  [
    body("name").notEmpty(),
    body("price").isNumeric(),
    body("stock").isNumeric()
  ],
  productController.createProduct
);

// GET ALL PRODUCTS
router.get("/", productController.getProducts);

// GET SINGLE PRODUCT
router.get("/:id", productController.getSingleProduct);

// UPDATE PRODUCT
router.put("/:id", auth, admin, productController.updateProduct);

// DELETE PRODUCT
router.delete("/:id", auth, admin, productController.deleteProduct);

module.exports = router;
