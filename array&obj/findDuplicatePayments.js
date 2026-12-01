function findDuplicatePayments(payments) {
  let seen = new Set();
  let duplicates = new Set();
  let res = [];

  for (let i = 0; i < payments.length; i++) {
    let id = payments[i].transactionId;

    if (!seen.has(id)) {
      seen.add(id);
    } else if (!duplicates.has(id)) {
      duplicates.add(id);
      res.push(payments[i]);
    }
  }

  return res;
}

const payments = [
  { transactionId: 101, user: "Amit", amount: 500 },
  { transactionId: 102, user: "Rahul", amount: 300 },
  { transactionId: 101, user: "Amit", amount: 500 },
  { transactionId: 103, user: "Neha", amount: 700 },
  { transactionId: 102, user: "Rahul", amount: 300 },
  { transactionId: 104, user: "Priya", amount: 200 },
];

console.log(findDuplicatePayments(payments));
