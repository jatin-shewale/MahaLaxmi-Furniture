const express = require("express");
const { body } = require("express-validator");
const {
  createRazorpayOrder,
  verifyPayment,
} = require("../controllers/paymentController");
const protect = require("../middlewares/authMiddleware");
const validateRequest = require("../middlewares/validateRequest");

const router = express.Router();

router.use(protect);

router.post(
  "/create-order",
  [body("orderId").isMongoId().withMessage("Valid order id is required")],
  validateRequest,
  createRazorpayOrder
);

router.post(
  "/verify",
  [
    body("orderId").isMongoId().withMessage("Valid order id is required"),
    body("razorpay_order_id").notEmpty().withMessage("razorpay_order_id is required"),
    body("razorpay_payment_id").notEmpty().withMessage("razorpay_payment_id is required"),
    body("razorpay_signature").notEmpty().withMessage("razorpay_signature is required"),
  ],
  validateRequest,
  verifyPayment
);

module.exports = router;
