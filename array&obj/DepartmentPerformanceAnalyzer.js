function DepartmentPerformanceAnalyzer(employee) {
  let map = new Map();

  for (let i = 0; i < employee.length; i++) {
    let department = employee[i].department;
    if (employee[i].performance >= 80) {
      if (map.has(department)) {
        let data = map.get(department);

        data.totalSalary += employee[i].salary;
        data.employeeCount += 1;
        data.totalPerformance += employee[i].performance;
      } else {
        map.set(department, {
          department: department,
          totalSalary: employee[i].salary,
          employeeCount: 1,
          totalPerformance: employee[i].performance,
        });
      }
    }
  }

  let result = [];

  for (let [department, data] of map) {
    result.push({
      department: department,
      totalSalary: data.totalSalary,
      employeeCount: data.employeeCount,
      avgPerformance: data.totalPerformance / data.employeeCount,
    });
  }

  return result;
}

const employees = [
  { id: 1, name: "Amit", department: "IT", salary: 50000, performance: 85 },
  { id: 2, name: "Rahul", department: "HR", salary: 40000, performance: 60 },
  { id: 3, name: "Neha", department: "IT", salary: 60000, performance: 90 },
  { id: 4, name: "Priya", department: "HR", salary: 45000, performance: 80 },
  { id: 5, name: "Raj", department: "IT", salary: 70000, performance: 75 },
  {
    id: 6,
    name: "Simran",
    department: "Finance",
    salary: 55000,
    performance: 95,
  },
];
console.log(DepartmentPerformanceAnalyzer(employees));
