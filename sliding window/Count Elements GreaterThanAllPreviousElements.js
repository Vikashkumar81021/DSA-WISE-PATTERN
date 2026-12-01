function CountElementsGreaterThanAllPreviousElements(arr) {
  if (arr.length === 0) return 0;
  let count = 1;

  for (let i = 1; i < arr.length; i++) {
    let found = true;
    for (let j = 0; j < i; j++) {
      if (arr[i] <= arr[j]) {
        found = false;
        break;
      }
    }
    if (found === true) {
      count++;
    }
  }
  return count;
}

let arr = [3, 4, 2, 7, 5, 8, 1, 10];
console.log(CountElementsGreaterThanAllPreviousElements(arr));
