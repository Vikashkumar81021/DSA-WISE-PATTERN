function orderAmountFilter(orders) {
  let res = [];
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].status === "PAID" && orders[i].amount >= 1500) {
      res.push(orders[i]);
    }
  }
  return res;
}
const orders = [
  { id: 101, customer: "Amit", amount: 1200, status: "PAID" },
  { id: 102, customer: "Rahul", amount: 500, status: "PENDING" },
  { id: 103, customer: "Neha", amount: 2500, status: "PAID" },
  { id: 104, customer: "Priya", amount: 1800, status: "PAID" },
  { id: 105, customer: "Rohit", amount: 3000, status: "CANCELLED" },
];
console.log(orderAmountFilter(orders));
