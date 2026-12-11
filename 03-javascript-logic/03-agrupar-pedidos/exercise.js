export function groupOrdersByStatus(orders) {
  return orders.reduce((groups, order) => {
    if (!Object.hasOwn(groups, order.status)) {
      Object.defineProperty(groups, order.status, {
        value: { count: 0, total: 0 },
        enumerable: true,
        configurable: true,
        writable: true,
      });
    }

    groups[order.status].count += 1;
    groups[order.status].total += order.total;

    return groups;
  }, {});
}
