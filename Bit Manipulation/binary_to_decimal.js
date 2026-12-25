let n = 11001;
let sum = 0;
let power = 0;
while (n !== 0) {
  let rem = n % 10;
  let pow = Math.pow(2, power);
  sum += rem * pow;
  power++;
  n = Math.floor(n / 10);
}

console.log(sum);
