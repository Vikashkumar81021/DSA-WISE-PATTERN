function ConsecutiveLoginStreak(users) {
  let res = [];

  for (let i = 0; i < users.length; i++) {
    let user = users[i];
    let count = 0;
    let maxStreak = 0;
    for (let j = 0; j < user.logins.length; j++) {
      if (user.logins[j] === true) {
        count++;
        maxStreak = Math.max(maxStreak, count);
      } else {
        count = 0;
      }
    }
    if (count >= 3) {
      res.push({
        id: users[i].id,
        name: users[i].name,
        maxStreak: count,
      });
    }
  }
  return res;
}

const users = [
  { id: 1, name: "Amit", logins: [true, true, false, true] },
  { id: 2, name: "Rahul", logins: [true, true, true, true] },
  { id: 3, name: "Neha", logins: [false, true, true, false] },
  { id: 4, name: "Priya", logins: [true, false, true, true] },
];
console.log(ConsecutiveLoginStreak(users));
