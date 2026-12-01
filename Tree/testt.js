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
function levelOrderTraversal(root) {
  if (root === null) return null;
  let q = [root];
  let ans = [];

  while (q.length > 0) {
    let size = q.length;
    let temp = [];

    for (let i = 0; i < size; i++) {
      let node = q.shift();
      temp.push(node.val);
      if (node.left) {
        q.push(node.left);
      }
      if (node.right) {
        q.push(node.right);
      }
    }
    ans.push(temp);
  }
}
