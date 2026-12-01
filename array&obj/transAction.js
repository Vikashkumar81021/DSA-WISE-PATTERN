function refund(payments, refunds) {
  let res = {};
  for (let i = 0; i < refunds.length; i++) {
    let totalRefund = totalRefund + refunds[i].refundAmount;
    for (let j = 0; j < payments.length; j++) {
        if (payments[i].amount > totalRefund) {
            res: {
                transactionId,
                    totalRefund,
                    remaning:refund[i].
          }
      } else {
        console.log("Invalid amount");
        res.status = "INVALID_REFUND";
      }
    }
  }
}
const payments = [
  { transactionId: "T1", amount: 500 },
  { transactionId: "T2", amount: 800 },
  { transactionId: "T3", amount: 300 },
  { transactionId: "T4", amount: 1000 },
];

const refunds = [
  { transactionId: "T1", refundAmount: 200 },
  { transactionId: "T2", refundAmount: 900 },
  { transactionId: "T1", refundAmount: 100 },
  { transactionId: "T3", refundAmount: 300 },
  { transactionId: "T4", refundAmount: 400 },
];
