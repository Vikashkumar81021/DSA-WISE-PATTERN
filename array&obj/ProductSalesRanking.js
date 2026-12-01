function ProductSalesRanking(sales) {
  let max = 0;
  let productId = null;
  for (let i = 0; i < sales.length; i++) {
    let total = 0;
    let qt = sales[i].quantity;
    total = total + qt;
    for (let j = i + 1; j < sales.length; j++) {
      if (sales[i].productId === sales[j].productId) {
        total = total + sales[j].quantity;
      }
    }
    if (total > max) {
      max = total;
      productId = sales[i].productId;
    }
  }
  return {
    totalSold: max,
    productId,
  };
}
const sales = [
  { productId: 101, quantity: 5 },
  { productId: 102, quantity: 3 },
  { productId: 101, quantity: 4 },
  { productId: 103, quantity: 8 },
  { productId: 102, quantity: 6 },
  { productId: 101, quantity: 2 },
  { productId: 103, quantity: 1 },
];
console.log(ProductSalesRanking(sales));
