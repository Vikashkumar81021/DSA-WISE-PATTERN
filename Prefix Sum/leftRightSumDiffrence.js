function leftRightDiffrence(arr) {
  let totalSum = 0;
  for (let i = 0; i < arr.length; i++) {
    totalSum += arr[i];
  }
  let leftSum = 0;
  let ans = [];

  for (let i = 0; i < arr.length; i++) {
    let rightSum = totalSum - leftSum - arr[i];
    ans[i] = Math.abs(leftSum - rightSum);
    leftSum += nums[i];
  }
  return ans;
  // let prefix = [arr[0]];
  // for (let i = 1; i < arr.length; i++) {
  //   prefix[i] = prefix[i - 1] + arr[i];
  // }

  // let suffix = [];
  // suffix[arr.length - 1] = arr[arr.length - 1];
  // for (let i = arr.length - 2; i >= 0; i--) {
  //   suffix[i] = suffix[i + 1] + arr[i];
  // }
  // console.log("suffix", suffix);
  // console.log("prefix", prefix);
}

let nums = [10, 4, 8, 3];
console.log(leftRightDiffrence(nums));
