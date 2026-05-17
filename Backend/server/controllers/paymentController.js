const crypto = require("crypto");
const Order = require("../models/Order");
const getRazorpayInstance = require("../config/razorpay");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");
const sendEmail = require("../utils/sendEmail");
const emailSubjects = require("../utils/emailSubjects");
const { orderStatusTemplate } = require("../templates/orderTemplates");

const createRazorpayOrder = asyncHandler(async (req, res) => {
  const { orderId } = req.body;
  const order = await Order.findById(orderId).populate("items.product", "name");

  if (!order) {
    throw new ApiError(404, "Order not found");
  }

  if (String(order.user) !== String(req.user._id)) {
    throw new ApiError(403, "You do not have access to this order");
  }

  if (order.paymentType !== "ONLINE") {
    throw new ApiError(400, "Razorpay order can only be created for online payments");
  }

  const razorpay = getRazorpayInstance();
  const razorpayOrder = await razorpay.orders.create({
    amount: Math.round(order.totalAmount * 100),
    currency: "INR",
    receipt: String(order._id),
    notes: {
      orderId: String(order._id),
      customerEmail: req.user.email,
    },
  });

  order.razorpayOrderId = razorpayOrder.id;
  await order.save();

  res.json({
    success: true,
    data: {
      orderId: order._id,
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      key: process.env.RAZORPAY_KEY_ID,
    },
  });
});

const verifyPayment = asyncHandler(async (req, res) => {
  const { orderId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  const order = await Order.findById(orderId)
    .populate("user", "name email")
    .populate("items.product", "name");

  if (!order) {
    throw new ApiError(404, "Order not found");
  }

  if (String(order.user._id) !== String(req.user._id)) {
    throw new ApiError(403, "You do not have access to this order");
  }

  const generatedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  if (generatedSignature !== razorpay_signature) {
    order.paymentStatus = "failed";
    await order.save();
    throw new ApiError(400, "Payment verification failed");
  }

  order.paymentStatus = "paid";
  order.paymentId = razorpay_payment_id;
  order.razorpayOrderId = razorpay_order_id;
  order.status = "confirmed";
  await order.save();

  await sendEmail(
    order.user.email,
    emailSubjects.ORDER_CONFIRMED,
    orderStatusTemplate({
      userName: order.user.name,
      order,
      heading: "Order confirmed",
      message: "Your payment was verified successfully and your order is now confirmed.",
    })
  );

  res.json({
    success: true,
    message: "Payment verified successfully",
    data: order,
  });
});

module.exports = {
  createRazorpayOrder,
  verifyPayment,
};
