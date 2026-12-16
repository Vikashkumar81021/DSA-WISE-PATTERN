function detectSuspiciousElement(attendence) {
  let res = [];
  for (let i = 0; i < attendance.length; i++) {
    let workingHour = 0;
    let alreadyExists = res.some((item) => item.empId === attendance[i].empId);

    if (alreadyExists) continue;

    for (let j = i; j < attendance.length; j++) {
      if (attendence[i].empId === attendence[j].empId) {
        let checkIn = attendance[j].checkIn;
        let checkOut = attendance[j].checkOut;
        workingHour += checkOut - checkIn;
      }
    }
    if (workingHour > 10) {
      res.push({
        empId: attendance[i].empId,
        totalHours: workingHour,
      });
    }
  }
  return res;
}

let attendance = [
  { empId: 101, checkIn: 9, checkOut: 18 },
  { empId: 102, checkIn: 10, checkOut: 15 },
  { empId: 101, checkIn: 19, checkOut: 22 },
  { empId: 103, checkIn: 8, checkOut: 17 },
  { empId: 102, checkIn: 16, checkOut: 20 },
  { empId: 101, checkIn: 23, checkOut: 24 },
];

console.log(detectSuspiciousElement(attendance));
