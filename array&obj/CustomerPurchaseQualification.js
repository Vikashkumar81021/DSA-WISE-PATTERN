function CustomerPurchaseQualification(customers) {
  let res = [];
  for (let i = 0; i < customers.length; i++) {
    let totalPurchase = 0;
    let len = customers[i].purchases.length;
    for (let j = 0; j < len; j++) {
      totalPurchase += customers[i].purchases[j];
    }
    [
      { id: 1, name: "Amit", total: 1500 },
      { id: 3, name: "Neha", total: 2500 },
      { id: 4, name: "Priya", total: 1500 },
    ];
    if (totalPurchase >= 1000) {
      res.push({
        id: customers[i].id,
        name: customers[i].name,
        total: totalPurchase,
      });
    }
  }
  return res;
}
const customers = [
  { id: 1, name: "Amit", purchases: [500, 700, 300] },
  { id: 2, name: "Rahul", purchases: [200, 100] },
  { id: 3, name: "Neha", purchases: [1000, 1500] },
  { id: 4, name: "Priya", purchases: [400, 600, 500] },
  { id: 5, name: "Rohit", purchases: [] },
];
console.log(CustomerPurchaseQualification(customers));
