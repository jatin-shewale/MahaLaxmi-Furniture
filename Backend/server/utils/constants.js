const PRODUCT_CATEGORIES = ["furniture", "electronics", "home_decor"];
const PAYMENT_TYPES = ["COD", "ONLINE"];
const PAYMENT_STATUSES = ["pending", "paid", "failed"];
const ORDER_STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled"];
const USER_ROLES = ["user", "admin"];

module.exports = {
  ORDER_STATUSES,
  PAYMENT_STATUSES,
  PAYMENT_TYPES,
  PRODUCT_CATEGORIES,
  USER_ROLES,
};
