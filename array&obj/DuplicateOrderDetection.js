function DuplicateOrderDetection(orders) {
  let seen = new Set();
  let duplicateIds = new Set();
  let res = [];

  for (let i = 0; i < orders.length; i++) {
    let id = orders[i].orderId;

    if (seen.has(id)) {
      if (!duplicateIds.has(id)) {
        duplicateIds.add(id);
        res.push(orders[i]);
      }
    } else {
      seen.add(id);
    }
  }

  return res;
}
const orders = [
  { orderId: 101, customer: "Amit", amount: 500 },
  { orderId: 102, customer: "Rahul", amount: 800 },
  { orderId: 101, customer: "Amit", amount: 500 },
  { orderId: 103, customer: "Neha", amount: 1200 },
  { orderId: 102, customer: "Rahul", amount: 800 },
  { orderId: 104, customer: "Priya", amount: 600 },
];
console.log(DuplicateOrderDetection(orders));
