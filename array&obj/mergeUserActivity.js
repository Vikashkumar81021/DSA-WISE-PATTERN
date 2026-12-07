function userMergeActivity(arr) {
  let res = [];
  for (let i = 0; i < arr.length; i++) {
    let exisiting = res.find((item) => item.userId === arr[i].userId);
    if (exisiting) {
      exisiting.duration += arr[i].duration;
    } else {
      res.push({
        userId: arr[i].userId,
        duration: arr[i].duration,
      });
    }
  }
  return res;
}
let activities = [
  { userId: 1, duration: 20 },
  { userId: 2, duration: 30 },
  { userId: 1, duration: 40 },
  { userId: 3, duration: 15 },
  { userId: 2, duration: 10 },
  { userId: 1, duration: 25 },
];
console.log(userMergeActivity(activities));
