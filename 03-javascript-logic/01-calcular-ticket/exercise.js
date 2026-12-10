export function calculateCartTotal(items, taxRate) {
  const totalCart = {
    subtotal: 0,
    tax: 0,
    total: 0,
    itemCount: 0
  };

  for (const item of items) {
    const subtotal = item.price * item.quantity;
    totalCart.subtotal += subtotal;
    totalCart.itemCount += item.quantity;
  }

  totalCart.tax = totalCart.subtotal * taxRate;
  totalCart.total = totalCart.subtotal + totalCart.tax;

  return totalCart;
}