class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}
let root = new TreeNode(
  3,
  new TreeNode(9),
  new TreeNode(20, new TreeNode(15), new TreeNode(7)),
);

function zigZagTraveral(root) {
  let ans = [];
  if (!root) return ans;
  let Q = [root];
  let bool = true;
  while (Q.length > 0) {
    let size = Q.length;
    let temp = [];
    for (let i = 0; i < size; i++) {
      let node = Q.shift();

      if (node.left) {
        Q.push(node.left);
      }
      if (node.right) {
        Q.push(node.right);
      }

      temp.push(node.val);
    }
    if (bool === false) {
      temp.reverse();
    }
    ans.push(temp);
    bool = !bool;
  }
}
