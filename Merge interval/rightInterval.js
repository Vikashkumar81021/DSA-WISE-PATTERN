var findRightInterval = function (intervals) {
  let res = [];

  for (let i = 0; i < intervals.length; i++) {
    let minStart = Infinity;
    let minIndex = -1;
    for (let j = 0; j < intervals.length; j++) {
      if (intervals[j][0] >= intervals[i][1]) {
        if (intervals[j][0] < minStart) {
          minStart = intervals[j][0];
          minIndex = j;
        }
      }
    }
    res.push(minIndex);
  }
  return res;
};
let intervals = [[1, 2]];
console.log(findRightInterval(intervals));
