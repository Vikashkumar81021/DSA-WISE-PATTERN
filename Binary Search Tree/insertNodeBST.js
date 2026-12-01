class TreeNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}
const root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);

root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);

root.right.left = new TreeNode(6);
root.right.right = new TreeNode(7);

function insertBST(root, node) {
  if (root === null) return node;
  if (node < root.val) {
    root.left = insertBST(root.left, node);
  } else {
    root.left = insertBST(root.right, node);
  }
  return root;
}
