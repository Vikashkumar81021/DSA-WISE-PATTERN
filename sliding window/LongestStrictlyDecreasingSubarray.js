function LongestStrictlyDecreasingSubarray(arr) {
  if (arr.length === 0) return 0;
  let len = 0;
  let max = 0;
  let left = 0;
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > arr[i - 1]) {
      left = i;
    }
    len = i - left + 1;
    max = Math.max(len, max);
  }
  return max;
}
let arr = [9, 7, 5, 8, 6, 4, 2, 10, 3];
console.log(LongestStrictlyDecreasingSubarray(arr));
