function processOrder(user, product) {
  if (!user || !product) return "Invalid Data";

  if (user.balance >= product.price) {
    return "Order Success";
  } else {
    return "Order Failed";
  }
}
module.exports = { processOrder };
