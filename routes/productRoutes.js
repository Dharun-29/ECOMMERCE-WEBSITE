const express = require("express");
const upload = require("../middleware/uploadMiddleware");
const {
  addProduct,
  getProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();

// Public Routes
router.get("/", getProducts);
router.get("/:id", getSingleProduct);

// Admin Routes
router.post("/", protect, admin, upload.single("image"), addProduct);
router.put("/:id", protect, admin, updateProduct);
router.delete("/:id", protect, admin, deleteProduct);

module.exports = router;