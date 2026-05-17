const baseTemplate = require("./baseTemplate");

const renderItems = (items) =>
  items
    .map(
      (item) => `
        <tr>
          <td style="padding:10px;border-bottom:1px solid #eee;">${item.product?.name || item.name || "Product"}</td>
          <td style="padding:10px;border-bottom:1px solid #eee;text-align:center;">${item.quantity}</td>
          <td style="padding:10px;border-bottom:1px solid #eee;text-align:right;">Rs. ${Number(item.price).toLocaleString("en-IN")}</td>
        </tr>
      `
    )
    .join("");

const orderTable = (order) => `
  <table style="width:100%;border-collapse:collapse;margin:20px 0;">
    <thead>
      <tr style="background:#f3ebe3;">
        <th style="padding:10px;text-align:left;">Product</th>
        <th style="padding:10px;text-align:center;">Qty</th>
        <th style="padding:10px;text-align:right;">Price</th>
      </tr>
    </thead>
    <tbody>${renderItems(order.items)}</tbody>
  </table>
`;

const orderPlacedUserTemplate = ({ userName, order }) =>
  baseTemplate({
    title: "Order placed successfully",
    preview: "Awaiting confirmation",
    content: `
      <p>Hello ${userName},</p>
      <p>We received your order and it is currently waiting for confirmation.</p>
      <p><strong>Order ID:</strong> ${order._id}<br /><strong>Payment:</strong> ${order.paymentType}<br /><strong>Status:</strong> ${order.status}</p>
      ${orderTable(order)}
      <p><strong>Total:</strong> Rs. ${Number(order.totalAmount).toLocaleString("en-IN")}</p>
    `,
  });

const orderPlacedAdminTemplate = ({ order, customer }) =>
  baseTemplate({
    title: "New order received",
    preview: "Admin notification",
    content: `
      <p>A new order has been placed on MahaLaxmi Furniture.</p>
      <p><strong>Customer:</strong> ${customer.name}<br /><strong>Email:</strong> ${customer.email}<br /><strong>Phone:</strong> ${customer.phone || "N/A"}</p>
      <p><strong>Order ID:</strong> ${order._id}<br /><strong>Payment:</strong> ${order.paymentType}</p>
      ${orderTable(order)}
      <p><strong>Total:</strong> Rs. ${Number(order.totalAmount).toLocaleString("en-IN")}</p>
      <p><strong>Shipping Address:</strong><br />${formatAddress(order.shippingAddress)}</p>
    `,
  });

const orderStatusTemplate = ({ userName, order, heading, message }) =>
  baseTemplate({
    title: heading,
    preview: "Order update",
    content: `
      <p>Hello ${userName},</p>
      <p>${message}</p>
      <p><strong>Order ID:</strong> ${order._id}<br /><strong>Status:</strong> ${order.status}<br /><strong>Payment Status:</strong> ${order.paymentStatus}</p>
      ${orderTable(order)}
      <p><strong>Total:</strong> Rs. ${Number(order.totalAmount).toLocaleString("en-IN")}</p>
    `,
  });

module.exports = {
  orderPlacedAdminTemplate,
  orderPlacedUserTemplate,
  orderStatusTemplate,
};
const formatAddress = (shippingAddress) => `
  ${shippingAddress.name}<br />
  ${shippingAddress.address}<br />
  ${shippingAddress.city}, ${shippingAddress.state} - ${shippingAddress.zip}<br />
  Phone: ${shippingAddress.phone}<br />
  Email: ${shippingAddress.email}
`;
