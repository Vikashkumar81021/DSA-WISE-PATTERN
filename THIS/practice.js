// function examp() {
//   let userName = "vikash";
//   console.log(this.userName);
// }
// examp();
let examp = () => {
  let name = "vikahs";
  console.log(this.name);
};
// examp();

// const obj = {
//   name: "vikash",
//   age: 20,
//   sayHi: function () {
//     console.log("my name is " + this.name);
//   },
// };

// const anotherObj = {
//   name: "Shashi",
// };
// anotherObj.sayHello = obj.sayHi;
// anotherObj.sayHello();
// obj.sayHi();

// function Book(id, title, price) {
//   ((this.id = id), (this.title = title), (this.price = price));
// }
// let B1 = new Book(1, "js", 5000);
// console.log(B1);

// //this use in  arroe function
// const obj1 = {
//   name: "rohit",
//   age: 25,

//   greet: function () {
//     const sayHello = () => {
//       console.log(this.name);
//     };
//     sayHello();
//   },
// };

// obj1.greet();

// const arr = () => {
//   console.log(this);
// };
// arr();

// //here print undefined
// const user2 = {
//   name: "Vikash",

//   greet: () => {
//     console.log(this.name);
//   },
// };

// user2.greet();

const obj = {
  a: 10,
  f1: function () {
    console.log(this.a);
    setTimeout(function () {
      console.log(this);
    }, 2000);
  },
  f2: function () {
    console.log(this.a);
    setTimeout(() => {
      console.log(this);
    }, 2000);
  },
};
