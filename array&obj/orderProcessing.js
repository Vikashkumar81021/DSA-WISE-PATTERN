function OrderProcessing(orders) {
  let totalAmount = 0;
  let count = 0;
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].status === "PAID") {
      count++;
      totalAmount += orders[i].amount;
    }
  }
  let avg = totalAmount / count;
  return {
    totalAmount: totalAmount,
    totalOrders: count,
    avgAmount: avg,
  };
}
const orders = [
  { id: 1, amount: 500, status: "PAID" },
  { id: 2, amount: 1200, status: "PENDING" },
  { id: 3, amount: 800, status: "PAID" },
  { id: 4, amount: 1500, status: "PAID" },
  { id: 5, amount: 2000, status: "CANCELLED" },
];

console.log(OrderProcessing(orders));
