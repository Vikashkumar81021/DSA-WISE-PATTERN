function deliveryAgent(agents) {
  let bestAgent = null;

  for (let i = 0; i < agents.length; i++) {
    let current = agents[i];

    if (current.activeOrders <= 3) {
      if (
        bestAgent === null ||
        current.distance < bestAgent.distance ||
        (current.distance === bestAgent.distance &&
          current.activeOrders < bestAgent.activeOrders)
      ) {
        bestAgent = current;
      }
    }
  }

  return bestAgent;
}

const agents = [
  { id: 1, name: "Amit", activeOrders: 3, distance: 5 },
  { id: 2, name: "Rahul", activeOrders: 1, distance: 8 },
  { id: 3, name: "Neha", activeOrders: 2, distance: 3 },
  { id: 4, name: "Priya", activeOrders: 1, distance: 4 },
  { id: 5, name: "Rohit", activeOrders: 4, distance: 2 },
];

console.log(deliveryAgent(agents));
