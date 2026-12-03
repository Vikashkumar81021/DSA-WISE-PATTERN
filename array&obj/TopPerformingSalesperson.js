function TopPerformingSalesperson(sales) {
  let map = new Map();

  for (let i = 0; i < sales.length; i++) {
    let empId = sales[i].employeeId;

    if (map.has(empId)) {
      map.set(empId, map.get(empId) + sales[i].amount);
    } else {
      map.set(empId, sales[i].amount);
    }
  }

  let topEmployee = null;
  let maxSales = 0;

  for (let [empId, totalSales] of map) {
    if (totalSales > maxSales) {
      maxSales = totalSales;
      topEmployee = empId;
    }
  }

  return {
    employeeId: topEmployee,
    totalSales: maxSales,
  };
}

console.log(TopPerformingSalesperson(sales));

const sales = [
  { employeeId: 101, amount: 5000 },
  { employeeId: 102, amount: 7000 },
  { employeeId: 101, amount: 3000 },
  { employeeId: 103, amount: 8000 },
  { employeeId: 102, amount: 1000 },
  { employeeId: 103, amount: 5000 },
  { employeeId: 104, amount: 4000 },
];
console.log(TopPerformingSalesperson(sales));
