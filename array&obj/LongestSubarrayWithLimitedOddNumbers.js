function longestLimitetOdd(arr) {
  let left = 0;
  let max = 0;
  let oddCount = 0;
  for (let right = 0; right < arr.length; right++) {
    if (arr[right] % 2 !== 0) {
      oddCount++;
    }
    while (oddCount > 2) {
      if (arr[left] % 2 !== 0) {
        oddCount--;
      }
      left++;
    }

    let current = right - left + 1;
    max = Math.max(max, current);
  }
  return max;
}

let arr = [2, 5, 8, 7, 4, 3, 6, 9, 10];
console.log(longestLimitetOdd(arr));
//curr=4

//odd=2
