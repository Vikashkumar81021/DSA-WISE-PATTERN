function nearestTemprature(temperatures, target) {
  let minDiff = Infinity;
  let tempId = null;
  let near = -1;
  for (let i = 0; i < temperatures.length; i++) {
    let diff = Math.abs(temperatures[i] - target);

    if (diff < minDiff) {
      tempId = temperatures[i];

      minDiff = diff;
      near = i;
    }
  }

  return {
    tempId,
    near,
  };
}
let temperatures = [30, 25, 28, 35, 22, 27];

console.log(nearestTemprature(temperatures, 26));
