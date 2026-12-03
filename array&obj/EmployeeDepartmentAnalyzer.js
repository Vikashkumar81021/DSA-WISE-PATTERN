function EmployeeDepartmentAnalyzer(emp) {
  let map = new Map();
  for (let i = 0; i < emp.length; i++) {
    let department = emp[i].department;
    let salary = emp[i].salary;

    if (map.has(department)) {
      let data = map.get(department);
      data.empCount = data.empCount + 1;
      data.totalSalary += salary;
      map.set(department, data);
    } else {
      map.set(department, {
        totalSalary: salary,
        empCount: 1,
      });
    }
  }
  return map;
}
const employees = [
  { id: 1, name: "Amit", department: "IT", salary: 50000 },
  { id: 2, name: "Rahul", department: "HR", salary: 40000 },
  { id: 3, name: "Neha", department: "IT", salary: 60000 },
  { id: 4, name: "Priya", department: "HR", salary: 45000 },
  { id: 5, name: "Raj", department: "IT", salary: 70000 },
  { id: 6, name: "Simran", department: "Finance", salary: 55000 },
];
console.log(EmployeeDepartmentAnalyzer(employees));

var countDigitOne = function (n) {
  if (n === 0) return 0;
  let countOne = 0;

  for (let i = 0; i <= n; i++) {
    let num = i;
    while (num > 0) {
      //   let digit = num % 10;
      //   console.log("digit", digit);
      //   if (digit === 1) {
      //     countOne++;
      //   }
      if (num % 10 === 1) {
        countOne++;
      }
      num = Math.floor(num / 10);
    }
  }
  return countOne;
};
console.log(countDigitOne(13));
