class TreeNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

const root = new TreeNode(10);
root.left = new TreeNode(20);
root.right = new TreeNode(30);

function printRoot(root) {
  console.log(root.val);
}
printRoot(root);
function printLeft(root) {
  console.log(root.left.val);
}
// printLeft(root);
function printLeftKleft(root) {
  if (root.val === null) {
    console.log(root.val);
    return;
  }
  printLeftKleft(root.left);
}
printLeftKleft(root);
