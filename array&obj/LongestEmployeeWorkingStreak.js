function LongestEmployeeWorkingStreak(attendance) {
  let count = 1;
  let max = 1;
  let empId = null;

  for (let i = 0; i < attendance.length - 1; i++) {
    let day = attendance[i].day;
    if (
      attendance[i].empId === attendance[i + 1].empId &&
      day + 1 === attendance[i + 1].day
    ) {
      count++;
    } else {
      max = Math.max(max, count);

      count = 1;
    }
  }
  return max;
}
let attendance = [
  { empId: 101, day: 1 },
  { empId: 101, day: 2 },
  { empId: 101, day: 4 },
  { empId: 101, day: 5 },
  { empId: 101, day: 6 },
  { empId: 102, day: 1 },
  { empId: 102, day: 3 },
  { empId: 102, day: 4 },
];
console.log(LongestEmployeeWorkingStreak(attendance));
