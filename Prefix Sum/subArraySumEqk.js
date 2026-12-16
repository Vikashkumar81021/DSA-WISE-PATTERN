//BRUTE FORCE

// function subArrayEqK(arr, k) {
//   let count = 0;
//   for (let i = 0; i < arr.length; i++) {
//     let sum = 0;
//     for (let j = i; j < arr.length; j++) {
//       sum += arr[j];
//       if (sum === k) {
//         count++;
//       }
//     }
//   }
//   return count;
// }

//OPTIMAL
// function subArrayEqK(arr, k) {
//   let count = 0;
//   let sum = 0;
//   let map = new Map();
//   map.set(0, 1);
//   for (let i = 0; i < arr.length; i++) {
//     sum += arr[i];
//     if (map.has(sum - k)) {
//       count += map.get(sum - k);
//     }
//     map.set(sum, (map.get(sum) || 0) + 1);
//   }
//   return count;
// }

function subArraySum(arr, k) {
  let count = 0;
  let sum = 0;
  let map = new Map();
  map.set(0, 1);
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
    if (map.has(sum - k)) {
      count += map.get(sum - k);
    }
    map.set(sum, (map.get(sum) || 0) + 1);
  }
  return count;
}

// let nums = [1, 1, 1],
//   k = 2;
// console.log(subArraySum(nums, k));

function longsetSubArraySum(arr, k) {
  let max = 0;
  for (let i = 0; i < arr.length; i++) {
    let sum = 0;
    for (let j = i; j < arr.length; j++) {
      sum += arr[j];

      if (sum === k) {
        max = Math.max(max, j - i + 1);
      }
    }
  }
  return max;
}

let arr = [10, 5, 2, 7, 1, -10],
  k = 15;
console.log(longsetSubArraySum(arr, k));
