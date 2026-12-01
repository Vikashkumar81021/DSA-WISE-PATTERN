class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

const tree = new Node(1);

tree.left = new Node(2);
tree.right = new Node(3);

tree.left.left = new Node(4);
tree.right.right = new Node(5);

let ans = [];

function postOrder(root) {
  if (!root) return;

  postOrder(root.left);
  postOrder(root.right);
  ans.push(root.data);
}

postOrder(tree);

console.log(ans);
