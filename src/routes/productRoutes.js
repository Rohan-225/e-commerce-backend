const express = require("express");
const router = express.Router();

const {
  createProduct,
  getProducts,
  getProductById,
  getMyProducts,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// Public APIs
router.get("/", getProducts);

// Seller's products — keep before /:id
router.get(
  "/seller/my-products",
  protect,
  authorize("seller", "admin"),
  getMyProducts
);

// Single Product API
router.get("/:id", getProductById);

// Create Product
router.post(
  "/",
  protect,
  authorize("seller", "admin"),
  createProduct
);

// Update Product
router.put(
  "/:id",
  protect,
  authorize("seller", "admin"),
  updateProduct
);

// Delete Product
router.delete(
  "/:id",
  protect,
  authorize("seller", "admin"),
  deleteProduct
);

module.exports = router;