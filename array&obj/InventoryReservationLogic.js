function inventoryReservationLogic(orders, inventory) {
  for (let i = 0; i < orders.length; i++) {
    for (let j = 0; j < inventory.length; j++) {
      if (orders[i].productId === inventory[j].productId) {
        if (inventory[j].stock >= orders[i].quantity) {
          orders[i].quantity += 1;
          inventory[j].stock -= orders[i].quantity;
        } else {
          console.log("AVAILABLE STOCK IS ALWAYS GREATER THAN QUANTITY ");
        }
      } else {
        console.log("order does not accepet");
      }
    }
  }
}
const orders = [
  { orderId: 101, productId: "P1", quantity: 3 },
  { orderId: 102, productId: "P2", quantity: 5 },
  { orderId: 103, productId: "P1", quantity: 4 },
  { orderId: 104, productId: "P3", quantity: 2 },
  { orderId: 105, productId: "P2", quantity: 2 },
];

const inventory = [
  { productId: "P1", stock: 5 },
  { productId: "P2", stock: 6 },
  { productId: "P3", stock: 1 },
];
console.log(inventoryReservationLogic(orders, inventory));
