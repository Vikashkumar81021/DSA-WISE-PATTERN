let cart = [
  { name: "Shirt", price: 500, quantity: 2 },
  { name: "Shoes", price: 1200, quantity: 1 },
  { name: "Watch", price: 800, quantity: 2 },
  { name: "Jeans", price: 1000, quantity: 1 },
];
let totalPayment = 0;
for (let i = 0; i < cart.length; i++) {
  totalPayment += cart[i].price * cart[i].quantity;
}
let discount = 0;
if (totalPayment >= 4000) {
  discount = (totalPayment * 10) / 100;
}
console.log(totalPayment - discount);

// Kisi bhi number ka percentage nikalne ka formula:-Number×Percentage/100

function levelOrderTravesal(root) {
  let ans = [];
  let Q = [];

  if (!root) return ans;
  Q.push(root);

  while (Q.length > 0) {
    let node = Q.shift();
    ans.push(node.data);

    if (node.left) {
      Q.push(node.left);
    }
    if (node.right) {
      Q.push(node.right);
    }
  }
}
