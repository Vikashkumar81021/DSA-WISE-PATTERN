// function hash(key) {
//   let result = 0;

//   for (let i = 0; i < key.length; i++) {
//     result = (result * 31 + key.charCodeAt(i)) >>> 0;
//   }

//   return result;
// }

// console.log(hash("user:101"));
// console.log(hash("Redis-1"));
// const serverIndex = hash("user:101") % 3;
// console.log("server index", serverIndex);

// const servers = ["Redis-1", "Redis-2", "Redis-3"];

// function getServer(key) {
//   const index = hash(key) % servers.length;
//   return servers[index];
// }
// console.log(getServer(hash()));

function longestIncrease(arr) {
  if (arr.length === 0) return 0;
  let maxLen = 0;
  let currentLen = 1;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > arr[i - 1]) {
      currentLen++;
    } else {
      currentLen = 1;
    }
    maxLen = Math.max(maxLen, currentLen);
  }
  return maxLen;
}
// const nums = [2, 4, 6, 3, 5, 7, 8, 1];
// console.log(longestIncrease(nums));

function alternaticeParity(nums) {
  if (nums.length == 0) return 0;
  let max = 1;
  let current = 1;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] % 2 !== nums[i - 1] % 2) {
      current++;
    } else {
      current = 1;
    }
    max = Math.max(current, max);
  }
  return max;
}
// const nums = [2, 5, 8, 3, 6, 7, 4, 9];
// console.log(alternaticeParity(nums));
var minimumDifference = function (nums) {
  let arr1 = [];
  let arr2 = [];
  let mid = nums.length / 2;
  for (let i = 0; i < mid; i++) {
    arr1.push(nums[i]);
  }
  for (let i = mid; i < nums.length; i++) {
    arr2.push(nums[i]);
  }
  console.log("Arr1", arr1);
  console.log("Arr2", arr2);

  let arr1Sum = 0;
  for (let i = 0; i < arr1.length; i++) {
    arr1Sum += arr1[i];
  }

  let arr2Sum = 0;
  for (let i = 0; i < arr2.length; i++) {
    arr2Sum += arr2[i];
  }
  console.log("Arr1Sum", arr1Sum);
  console.log("arr2Sum", arr2Sum);

  let diff = Math.abs(arr1Sum - arr2Sum);
  console.log("diff", diff);

  return diff;
};
let arr = [2, -1, 0, 4, -2, -9];
console.log(minimumDifference(arr));
