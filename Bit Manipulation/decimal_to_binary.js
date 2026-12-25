let n = 27;

let res = "";
while (n !== 0) {
  let rem = n % 2;

  res += rem;

  n = Math.floor(n / 2);
}
console.log(res.split("").reverse().join(""));
