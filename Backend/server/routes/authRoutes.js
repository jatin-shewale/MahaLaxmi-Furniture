const express = require("express");
const { body } = require("express-validator");
const {
  getProfile,
  login,
  register,
  resendOtp,
  verifyOtp,
} = require("../controllers/authController");
const protect = require("../middlewares/authMiddleware");
const validateRequest = require("../middlewares/validateRequest");

const router = express.Router();

router.post(
  "/register",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
    body("phone").optional().isLength({ min: 10, max: 15 }).withMessage("Phone must be 10 to 15 digits"),
    body("address").optional().isString(),
  ],
  validateRequest,
  register
);

router.post(
  "/verify-otp",
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("otp").isLength({ min: 6, max: 6 }).withMessage("OTP must be 6 digits"),
  ],
  validateRequest,
  verifyOtp
);

router.post(
  "/resend-otp",
  [body("email").isEmail().withMessage("Valid email is required")],
  validateRequest,
  resendOtp
);

router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  validateRequest,
  login
);

router.get("/me", protect, getProfile);

module.exports = router;
