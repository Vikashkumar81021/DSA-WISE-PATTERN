function DetectOverloadedDeliveryDrivers(deliveries) {
  let res = [];

  for (let i = 0; i < deliveries.length; i++) {
    let existDriver = res.some(
      (item) => item.driverId === deliveries[i].driverId,
    );

    if (existDriver) continue;

    let count = 0;
    let totalDeliveryTime = 0;
    for (let j = i; j < deliveries.length; j++) {
      if (deliveries[i].driverId === deliveries[j].driverId) {
        totalDeliveryTime += deliveries[j].deliveryTime;
        count++;
      }
    }
    let avg = totalDeliveryTime / count;
    if (avg >= 40) {
      res.push({
        driverId: deliveries[i].driverId,
        avergaeTime: avg,
      });
    }
  }
  return res;
}
let deliveries = [
  { driverId: 101, deliveryTime: 30 },
  { driverId: 102, deliveryTime: 45 },
  { driverId: 101, deliveryTime: 50 },
  { driverId: 103, deliveryTime: 20 },
  { driverId: 102, deliveryTime: 40 },
  { driverId: 101, deliveryTime: 35 },
  { driverId: 103, deliveryTime: 60 },
];
console.log(DetectOverloadedDeliveryDrivers(deliveries));
