const Order = require("../models/Order");
const Product = require("../models/Product");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");
const sendEmail = require("../utils/sendEmail");
const emailSubjects = require("../utils/emailSubjects");
const {
  orderPlacedAdminTemplate,
  orderPlacedUserTemplate,
} = require("../templates/orderTemplates");

const populateOrder = (query) =>
  query.populate("user", "name email phone address").populate("items.product", "name images");

const createOrder = asyncHandler(async (req, res) => {
  const { items, shippingAddress, paymentType } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    throw new ApiError(400, "At least one order item is required");
  }

  const productIds = items.map((item) => item.product);
  const products = await Product.find({ _id: { $in: productIds } });
  const productMap = new Map(products.map((product) => [String(product._id), product]));

  let totalAmount = 0;
  const orderItems = [];

  for (const item of items) {
    const product = productMap.get(String(item.product));

    if (!product) {
      throw new ApiError(404, `Product not found: ${item.product}`);
    }

    if (product.stock < item.quantity) {
      throw new ApiError(400, `${product.name} does not have enough stock`);
    }

    product.stock -= item.quantity;
    await product.save();

    orderItems.push({
      product: product._id,
      quantity: item.quantity,
      price: product.price,
    });

    totalAmount += product.price * item.quantity;
  }

  const order = await Order.create({
    user: req.user._id,
    items: orderItems,
    totalAmount,
    paymentType,
    paymentStatus: "pending",
    status: "pending",
    shippingAddress,
  });

  const populatedOrder = await populateOrder(Order.findById(order._id));

  await Promise.all([
    sendEmail(
      req.user.email,
      emailSubjects.ORDER_PLACED_USER,
      orderPlacedUserTemplate({ userName: req.user.name, order: populatedOrder })
    ),
    sendEmail(
      process.env.ADMIN_EMAIL,
      emailSubjects.ORDER_PLACED_ADMIN,
      orderPlacedAdminTemplate({ order: populatedOrder, customer: req.user })
    ),
  ]);

  res.status(201).json({
    success: true,
    message: "Order placed successfully",
    data: populatedOrder,
  });
});

const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await populateOrder(
    Order.find({ user: req.user._id }).sort({ createdAt: -1 })
  );

  res.json({
    success: true,
    data: orders,
  });
});

const getOrderById = asyncHandler(async (req, res) => {
  const order = await populateOrder(Order.findById(req.params.id));

  if (!order) {
    throw new ApiError(404, "Order not found");
  }

  const isOwner = String(order.user._id) === String(req.user._id);
  if (!isOwner && req.user.role !== "admin") {
    throw new ApiError(403, "You do not have access to this order");
  }

  res.json({
    success: true,
    data: order,
  });
});

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
};
