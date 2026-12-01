function inventary(products) {
  let res = [];
  for (let i = 0; i < products.length; i++) {
    if (products[i].stock < 5 && products[i].stock > 0) {
      res.push(products[i].id);
    }
  }
  return res;
}

const products = [
  { id: 1, stock: 10 },
  { id: 2, stock: 3 },
  { id: 3, stock: 0 },
  { id: 4, stock: 7 },
  { id: 5, stock: 2 },
];
console.log(inventary(products));
