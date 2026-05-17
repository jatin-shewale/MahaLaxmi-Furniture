const Order = require("../models/Order");
const Product = require("../models/Product");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");
const sendEmail = require("../utils/sendEmail");
const emailSubjects = require("../utils/emailSubjects");
const { orderStatusTemplate } = require("../templates/orderTemplates");

const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find()
    .populate("user", "name email phone address")
    .populate("items.product", "name images")
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    data: orders,
  });
});

const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const order = await Order.findById(req.params.id)
    .populate("user", "name email")
    .populate("items.product", "name");

  if (!order) {
    throw new ApiError(404, "Order not found");
  }

  const previousStatus = order.status;
  order.status = status;

  if (status === "confirmed" && order.paymentType === "COD") {
    order.paymentStatus = "pending";
  }

  if (status === "cancelled" && previousStatus !== "cancelled") {
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product._id, { $inc: { stock: item.quantity } });
    }
  }

  await order.save();

  const templateConfig = {
    confirmed: {
      subject: emailSubjects.ORDER_CONFIRMED,
      heading: "Order confirmed",
      message: "Your order has been confirmed and is being prepared.",
    },
    shipped: {
      subject: emailSubjects.ORDER_SHIPPED,
      heading: "Order shipped",
      message: "Your order has been shipped and is on the way.",
    },
    delivered: {
      subject: emailSubjects.ORDER_DELIVERED,
      heading: "Order delivered",
      message: "Your order has been delivered. Thank you for shopping with us.",
    },
  };

  if (templateConfig[status]) {
    const template = templateConfig[status];
    await sendEmail(
      order.user.email,
      template.subject,
      orderStatusTemplate({
        userName: order.user.name,
        order,
        heading: template.heading,
        message: template.message,
      })
    );
  }

  res.json({
    success: true,
    message: "Order status updated successfully",
    data: order,
  });
});

const getDashboard = asyncHandler(async (req, res) => {
  const [totalOrders, totalProducts, pendingOrders, revenueData, recentOrders] = await Promise.all([
    Order.countDocuments(),
    Product.countDocuments(),
    Order.countDocuments({ status: "pending" }),
    Order.aggregate([
      {
        $match: {
          paymentStatus: "paid",
        },
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$totalAmount" },
        },
      },
    ]),
    Order.find().populate("user", "name email").sort({ createdAt: -1 }).limit(5),
  ]);

  res.json({
    success: true,
    data: {
      totalOrders,
      totalProducts,
      pendingOrders,
      totalRevenue: revenueData[0]?.totalRevenue || 0,
      recentOrders,
    },
  });
});

module.exports = {
  getAllOrders,
  getDashboard,
  updateOrderStatus,
};
