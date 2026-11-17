function bookingSeatAllocation(seats, bookings) {
  let count = 0;
  for (let i = 0; i < seats.length; i++) {
    if (seats[i].status === "available") {
      count++;
    }
  }
  for (let i = 0; i < seats.length; i++) {
    for (let j = 0; j < bookings.length; j++) {
      if (bookings[j].requestedSeats <= count) {
        if (seats[i].status === "available") {
          seats[i].status = "booked";
          console.log("seat book");
        }
      } else {
        console.log("Seat are not available");
      }
    }
  }
}
const seats = [
  { seatNo: "A1", status: "available" },
  { seatNo: "A2", status: "booked" },
  { seatNo: "A3", status: "available" },
  { seatNo: "A4", status: "available" },
  { seatNo: "A5", status: "booked" },
];

const bookings = [
  { bookingId: 101, customer: "Rahul", requestedSeats: 2 },
  { bookingId: 102, customer: "Amit", requestedSeats: 2 },
  { bookingId: 103, customer: "Neha", requestedSeats: 1 },
  { bookingId: 104, customer: "Ravi", requestedSeats: 1 },
];

console.log(bookingSeatAllocation(seats, bookings));
console.log("seats", seats);
