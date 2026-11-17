function duplicatePayment(payments) {
  let set = new Set();
  let res = [];
  for (let i = 0; i < payments.length; i++) {
    let id = payments[i].transactionId;
    if (!set.has(id)) {
      set.add(id);
      res.push(payments[i]);
    } else {
      console.log("Transaction failed");
    }
  }
  return res;
}
const payments = [
  { userId: 1, amount: 500, transactionId: "TX101" },
  { userId: 2, amount: 700, transactionId: "TX102" },
  { userId: 1, amount: 500, transactionId: "TX101" },
  { userId: 3, amount: 900, transactionId: "TX103" },
  { userId: 2, amount: 700, transactionId: "TX102" },
  { userId: 1, amount: 300, transactionId: "TX104" },
];
console.log(duplicatePayment(payments));
