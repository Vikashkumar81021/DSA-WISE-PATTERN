function FirstNonRepeatingElement(nums) {
  let obj = {};
  for (let i = 0; i < nums.length; i++) {
    if (obj[nums[i]]) {
      obj[nums[i]]++;
    } else {
      obj[nums[i]] = 1;
    }
  }
  for (let n in obj) {
    if (obj[n] === 1) {
      return Number(n);
    }
  }
  return null;
}
const nums = [4, 5, 1, 2, 1, 4, 5, 3];
console.log(FirstNonRepeatingElement(nums));
