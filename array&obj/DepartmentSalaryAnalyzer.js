function DepartmentSalaryAnalyzer(employe) {
  let totalSalary = 0;
  for (let i = 0; i < employe.length; i++) {
    if (employe[i].department === "IT") {
      totalSalary += employe[i].salary;
    }
  }
  return totalSalary;
}

const employees = [
  { id: 1, name: "Amit", department: "IT", salary: 50000 },
  { id: 2, name: "Rahul", department: "HR", salary: 30000 },
  { id: 3, name: "Neha", department: "IT", salary: 70000 },
  { id: 4, name: "Priya", department: "HR", salary: 40000 },
  { id: 5, name: "Rohit", department: "IT", salary: 60000 },
];
console.log(DepartmentSalaryAnalyzer(employees));
