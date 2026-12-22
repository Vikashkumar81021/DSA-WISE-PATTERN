function firstOutOfStock(sales) {
  for (let i = 0; i < sales.length; i++) {
    let calculateStock = 0;
    for (let j = 0; j < sales.length; j++) {
      if (sales[i].productId === sales[j].productId) {
        calculateStock += sales[j].stock;
      }
    }

    if (calculateStock <= 0) {
      return {
        productId: sales[i].productId,
        name: sales[i].name,
        totalStock: calculateStock,
      };
    }
  }
  return null;
}

const sales = [
  { productId: 101, name: "Laptop", stock: 5 },
  { productId: 102, name: "Mouse", stock: 2 },
  { productId: 103, name: "Keyboard", stock: 4 },
  { productId: 101, name: "Laptop", stock: -3 },
  { productId: 102, name: "Mouse", stock: -2 },
  { productId: 104, name: "Monitor", stock: 3 },
  { productId: 103, name: "Keyboard", stock: -5 },
];

console.log(firstOutOfStock(sales));

function firstUserfailedConsecutive(logins) {
  let count = 1;
  for (let i = 0; i < logins.length; i++) {
    if (logins[i].userId === logins[i + 1].userId) {
      count++;
    }
  }
}
const logins = [
  { userId: 101, status: "failed" },
  { userId: 102, status: "success" },
  { userId: 101, status: "failed" },
  { userId: 103, status: "failed" },
  { userId: 101, status: "success" },
  { userId: 102, status: "failed" },
  { userId: 103, status: "failed" },
  { userId: 103, status: "failed" },
];
