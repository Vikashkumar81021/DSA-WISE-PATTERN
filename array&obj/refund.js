const orders = [
  {
    id: 101,
    status: "delivered",
    paymentStatus: "paid",
    daysSinceDelivery: 3,
    amount: 2000,
  },
  {
    id: 102,
    status: "shipped",
    paymentStatus: "paid",
    daysSinceDelivery: 0,
    amount: 1500,
  },
  {
    id: 103,
    status: "delivered",
    paymentStatus: "paid",
    daysSinceDelivery: 10,
    amount: 3000,
  },
  {
    id: 104,
    status: "delivered",
    paymentStatus: "pending",
    daysSinceDelivery: 2,
    amount: 1000,
  },
  {
    id: 105,
    status: "delivered",
    paymentStatus: "paid",
    daysSinceDelivery: 5,
    amount: 500,
  },
];

let autoApproved = 0;
let manualApproval = 0;
let rejected = 0;

for (let i = 0; i < orders.length; i++) {
  if (orders[i].status === "delivered") {
    if (orders[i].paymentStatus === "paid") {
      if (orders[i].daysSinceDelivery <= 7) {
        if (orders[i].amount > 1000) {
          console.log(orders[i].id, "MANUAL_APPROVAL");
          manualApproval++;
        } else {
          console.log(orders[i].id, "AUTO_APPROVED");
          autoApproved++;
        }
      } else {
        console.log(orders[i].id, "REJECTED");
        rejected++;
      }
    } else {
      console.log(orders[i].id, "REJECTED");
      rejected++;
    }
  } else {
    console.log(orders[i].id, "REJECTED");
    rejected++;
  }
}

console.log("Auto Approved:", autoApproved);
console.log("Manual Approval:", manualApproval);
console.log("Rejected:", rejected);
