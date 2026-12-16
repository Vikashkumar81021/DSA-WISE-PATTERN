function deliveryDelay(arr) {
  let maxTime = -Infinity;
  let orderId = null;
  for (let i = 0; i < arr.length; i++) {
    let deliver = arr[i].delivered;
    let expected = arr[i].expected;
    let delay = deliver - expected;

    if (delay > maxTime) {
      maxTime = delay;
      orderId = arr[i].orderId;
    }
  }

  if (orderId === null) return null;
  return { orderId, delay: maxTime };
}

let orders = [
  { orderId: 101, expected: 10, delivered: 12 },
  { orderId: 102, expected: 15, delivered: 14 },
  { orderId: 103, expected: 20, delivered: 25 },
  { orderId: 104, expected: 12, delivered: 12 },
  { orderId: 105, expected: 18, delivered: 22 },
];
console.log(deliveryDelay(orders));
