const express = require("express");
const { body, param } = require("express-validator");
const {
  createOrder,
  getMyOrders,
  getOrderById,
} = require("../controllers/orderController");
const protect = require("../middlewares/authMiddleware");
const validateRequest = require("../middlewares/validateRequest");

const router = express.Router();

router.use(protect);

router.post(
  "/",
  [
    body("items").isArray({ min: 1 }).withMessage("At least one item is required"),
    body("items.*.product").isMongoId().withMessage("Each product id must be valid"),
    body("items.*.quantity").isInt({ min: 1 }).withMessage("Quantity must be at least 1"),
    body("paymentType").isIn(["COD", "ONLINE"]).withMessage("Invalid payment type"),
    body("shippingAddress.name").notEmpty().withMessage("Shipping name is required"),
    body("shippingAddress.email").isEmail().withMessage("Shipping email is required"),
    body("shippingAddress.phone").notEmpty().withMessage("Shipping phone is required"),
    body("shippingAddress.address").notEmpty().withMessage("Shipping address is required"),
    body("shippingAddress.city").notEmpty().withMessage("Shipping city is required"),
    body("shippingAddress.state").notEmpty().withMessage("Shipping state is required"),
    body("shippingAddress.zip").notEmpty().withMessage("Shipping zip is required"),
  ],
  validateRequest,
  createOrder
);

router.get("/my", getMyOrders);
router.get(
  "/:id",
  [param("id").isMongoId().withMessage("Invalid order id")],
  validateRequest,
  getOrderById
);

module.exports = router;
