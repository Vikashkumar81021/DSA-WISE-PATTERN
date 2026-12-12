function ProductStockAlert(arr) {
  let res = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i].stock <= 5) {
      res.push({
        id: arr[i].id,
        name: arr[i].name,
        stock: arr[i].stock,
      });
    }
  }
  return res;
}

let products = [
  { id: 1, name: "Laptop", stock: 5 },
  { id: 2, name: "Mouse", stock: 20 },
  { id: 3, name: "Keyboard", stock: 3 },
  { id: 4, name: "Monitor", stock: 15 },
  { id: 5, name: "Headphones", stock: 2 },
];
console.log(ProductStockAlert(products));
