const express = require("express");
const { body, param } = require("express-validator");
const {
  getAllOrders,
  getDashboard,
  updateOrderStatus,
} = require("../controllers/adminController");
const adminOnly = require("../middlewares/adminMiddleware");
const protect = require("../middlewares/authMiddleware");
const validateRequest = require("../middlewares/validateRequest");

const router = express.Router();

router.use(protect, adminOnly);

router.get("/orders", getAllOrders);
router.put(
  "/orders/:id/status",
  [
    param("id").isMongoId().withMessage("Invalid order id"),
    body("status")
      .isIn(["pending", "confirmed", "shipped", "delivered", "cancelled"])
      .withMessage("Invalid order status"),
  ],
  validateRequest,
  updateOrderStatus
);
router.get("/dashboard", getDashboard);

module.exports = router;
