function EmployeeWorkloadAnalyzer(emp) {
  let res = [];
  let min = Infinity;

  for (let i = 0; i < emp.length; i++) {
    if (emp[i].tasks < min) {
      min = emp[i].tasks;
      res = [emp[i]];
    } else if (emp[i].tasks === min) {
      res.push(emp[i]);
    }
  }

  return res;
}
const employees = [
  { id: 1, name: "Amit", tasks: 5 },
  { id: 2, name: "Rahul", tasks: 2 },
  { id: 3, name: "Neha", tasks: 7 },
  { id: 4, name: "Priya", tasks: 2 },
  { id: 5, name: "Rohit", tasks: 4 },
];
console.log(EmployeeWorkloadAnalyzer(employees));
