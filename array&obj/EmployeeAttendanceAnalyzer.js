function EmployeeAttendanceAnalyzer(arr) {
  let map = new Map();

  for (let i = 0; i < arr.length; i++) {
    let empId = arr[i].empId;
    let status = arr[i].status;
    console.log(empId, status);
    if (map.has(empId)) {
      if (status === "Present") {
        map.get(empId).countPresent++;
      } else if (status === "Absent") {
        map.get(empId).countAbsent++;
      }
    } else {
      map.set(empId, {
        empId: empId,
        countPresent: status === "Present" ? 1 : 0,
        countAbsent: status === "Absent" ? 1 : 0,
      });
    }
  }
  return Array.from(map.values());
}

let attendance = [
  { empId: 101, date: "2026-12-01", status: "Present" },
  { empId: 102, date: "2026-12-01", status: "Absent" },
  { empId: 101, date: "2026-12-02", status: "Absent" },
  { empId: 103, date: "2026-12-01", status: "Present" },
  { empId: 101, date: "2026-12-03", status: "Present" },
  { empId: 102, date: "2026-12-02", status: "Present" },
  { empId: 103, date: "2026-12-02", status: "Absent" },
];

console.log(EmployeeAttendanceAnalyzer(attendance));
