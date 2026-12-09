// DSA mein 1-based indexing ki zarurat ho, especially Prefix Sum aur Range Sum problems mein, toh dummy 0 index use karna kaafi convenient hota hai.
//WITH EXTRA ARRAY
// function runningSum(arr) {
//   let prefix = [arr[0]];

//   for (let i = 1; i < arr.length; i++) {
//     prefix[i] = prefix[i - 1] + arr[i];
//   }
//   return prefix;
// }
// //WITHOUT EXTRA ARRAY
// function runningSum(arr) {
//   for (let i = 1; i < arr.length; i++) {
//     arr[i] = arr[i - 1] + arr[i];
//   }
//   return arr;
// }
// let arr = [2, 1, 3, 4, 5];
// console.log(runningSum(arr));

//  Prefix Sum with 1-based indexing
// let arr = [0, 2, 1, 3, 4, 5];
// let prefix = [0];
// for (let i = 1; i < arr.length; i++) {
//   prefix[i] = prefix[i - 1] + arr[i];
// }

// console.log(prefix);

//brute force
// function rangeSum(arr, l, r) {
//   let sum = 0;
//   for (let i = l; i <= r; i++) {
//     sum += arr[i - 1];
//   }
//   return sum;
// }
// let arr = [1, 2, 3, 4, 5];
// console.log(rangeSum(arr, 1, 4));

// //add dummy zero
// // function rangeSum(arr, l, r) {
// //   let sum = 0;

// //   for (let i = l; i <= r; i++) {
// //     sum += arr[i];
// //   }

// //   return sum;
// // }

// // let arr = [0, 1, 2, 3, 4, 5];

// // console.log(rangeSum(arr, 1, 4));

//optimal
// RangeSum(l,r)=prefix[r]−prefix[l−1]

function sumRange(arr, l, r) {
  let prefix = [0];
  for (let i = 1; i < arr.length; i++) {
    prefix[i] = prefix[i - 1] + arr[i];
  }
  return prefix[r] - prefix[l - 1];
}
let arr = [0, 1, 2, 3, 4, 5];
//    l=2,r=4 2+3+4=9
console.log(sumRange(arr, 2, 4));
