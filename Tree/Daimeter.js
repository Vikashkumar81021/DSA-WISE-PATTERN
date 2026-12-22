class TreeNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}
let root = new TreeNode(1);
root.left = 2;
root.right = 3;

function height(root) {
  if (root === null) return 0;

  let left = height(root.left);
  let right = height(root.right);

  return 1 + Math.max(left, right);
}
function diameter(root) {
  if (root == null) return 0;

  let leftDiameter = diameter(root.left);
  let rightDiametr = diameter(root.right);
  let currDiamter = height(root.left) + height(root.right);
  return Math.max(currDiamter, Math.max(leftDiameter, rightDiametr));
}
