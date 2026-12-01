var combinationSum = function (candidates, target) {
  let res = [];
  function Backtrack(i, curr, total) {
    if (total === target) {
      res.push([...curr]);
      return;
    }
    if (i >= candidates.length || target > total) {
      return;
    }

    curr.push(candidates[i]);
    Backtrack(i, curr, total + candidates[i]);
    curr.pop();
    Backtrack(i + 1, curr, total);
  }
  Backtrack(0, [], 0);
  return res;
};
