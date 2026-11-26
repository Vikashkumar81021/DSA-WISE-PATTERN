function CountConsecutiveIncreasingElements(arr) {
  let left = 0;
  let len = 0;
  let max = 1;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1]) {
      left = i;
    }
    let len = i - left + 1;
    max = Math.max(len, max);
  }
  return max;
}
let arr = [2, 4, 6, 3, 5, 8, 10, 1];
console.log(CountConsecutiveIncreasingElements(arr));
