function TopSpendingCustomers(customers) {
  let res = [];
  for (let i = 0; i < customers.length; i++) {
    let totalSpent = 0;
    let order = customers[i].orders;
    for (let j = 0; j < order.length; j++) {
      totalSpent += order[j];
    }
    if (totalSpent >= 1000) {
      res.push({
        id: customers[i].id,
        name: customers[i].name,
        totalSpent: totalSpent,
      });
    }
  }
  return res;
}

const customers = [
  {
    id: 1,
    name: "Amit",
    orders: [500, 300, 200],
  },
  {
    id: 2,
    name: "Rahul",
    orders: [100, 200],
  },
  {
    id: 3,
    name: "Neha",
    orders: [1000, 500],
  },
  {
    id: 4,
    name: "Priya",
    orders: [400, 400, 400],
  },
];

console.log(TopSpendingCustomers(customers));
