const express = require("express");
const { body, param } = require("express-validator");
const {
  createProduct,
  deleteProduct,
  getProductById,
  getProducts,
  updateProduct,
} = require("../controllers/productController");
const adminOnly = require("../middlewares/adminMiddleware");
const protect = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware");
const validateRequest = require("../middlewares/validateRequest");

const router = express.Router();

router.get("/", getProducts);
router.get(
  "/:id",
  [param("id").isMongoId().withMessage("Invalid product id")],
  validateRequest,
  getProductById
);

router.post(
  "/",
  protect,
  adminOnly,
  upload.array("images", 6),
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("description").notEmpty().withMessage("Description is required"),
    body("price").isFloat({ min: 0 }).withMessage("Price must be a positive number"),
    body("category").isIn(["furniture", "electronics", "home_decor"]).withMessage("Invalid category"),
    body("stock").isInt({ min: 0 }).withMessage("Stock must be a non-negative integer"),
  ],
  validateRequest,
  createProduct
);

router.put(
  "/:id",
  protect,
  adminOnly,
  upload.array("images", 6),
  [
    param("id").isMongoId().withMessage("Invalid product id"),
    body("price").optional().isFloat({ min: 0 }),
    body("category").optional().isIn(["furniture", "electronics", "home_decor"]),
    body("stock").optional().isInt({ min: 0 }),
  ],
  validateRequest,
  updateProduct
);

router.delete(
  "/:id",
  protect,
  adminOnly,
  [param("id").isMongoId().withMessage("Invalid product id")],
  validateRequest,
  deleteProduct
);

module.exports = router;
