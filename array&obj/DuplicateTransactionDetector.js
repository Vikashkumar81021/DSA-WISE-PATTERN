function DuplicateTransactionDetector(arr) {
  let map = new Map();
  let res = [];
  for (let i = 0; i < arr.length; i++) {
    let userId = arr[i].userId;
    let amount = arr[i].amount;
    if (map.has(userId)) {
      if (map.get(userId).has(amount)) {
        res.push({
          userId: userId,
          amount: amount,
        });
      } else {
        map.get(userId).add(amount);
      }
    } else {
      map.set(userId, new Set([amount]));
    }
  }
  return res;
}

let transactions = [
  { userId: 101, amount: 500 },
  { userId: 102, amount: 300 },
  { userId: 101, amount: 500 },
  { userId: 103, amount: 700 },
  { userId: 102, amount: 300 },
  { userId: 101, amount: 200 },
];
console.log(DuplicateTransactionDetector(transactions));
