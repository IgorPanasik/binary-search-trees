import { generateRandomNumbers } from './generateRandomNumbers.js';
import { Node } from './Node.js';
import { prettyPrint } from './prettyPrint.js';

class Tree {
	constructor(array = []) {
		// 1. remove duplicates, sort
		const sortedUnique = [...new Set(array)].sort((a, b) => a - b);
		// 2. build a tree and preserve the root
		this.root = this.buildTree(sortedUnique);
	}

	buildTree(sortedArray) {
		if (sortedArray.length === 0) return null;

		// 1. find a middle ground
		const mid = Math.floor(sortedArray.length / 2);
		const node = new Node(sortedArray[mid]);

		// 2. on the left are elements up to mid
		node.left = this.buildTree(sortedArray.slice(0, mid));
		// 3. on the right are the elements after mid
		node.right = this.buildTree(sortedArray.slice(mid + 1));
		return node;
	}

	insert(value) {
		// 1. empty tree
		if (!this.root) {
			this.root = new Node(value);
			return;
		}
		// 2. recursive descent and insertion
		this.root = this._insertRec(this.root, value);

		// Iteration version;
		// let parent = null;
		// let current = this.root;

		// while (current !== null) {
		// 	parent = current;
		// 	current = value < current.data ? current.left : current.right;
		// }

		// const newNode = new Node(value);
		// if (value < parent.data) {
		// 	parent.left = newNode;
		// } else {
		// 	parent.right = newNode;
		// }
	}

	_insertRec(node, value) {
		if (!node) return new Node(value);
		// skip the duplicate
		if (value === node.data) return node;

		if (value < node.data) {
			// recursively insert into the left subtree
			node.left = this._insertRec(node.left, value);
		} else {
			// otherwise - to the right
			node.right = this._insertRec(node.right, value);
		}
		// Return the node to the top of the tree to "assemble" it.
		return node;
	}

	deleteItem(value) {
		if (this.root === null) return;

		this.root = this._deleteItemRec(this.root, value);
	}

	_deleteItemRec(node, value) {
		if (node === null) return null;

		// Recursively go to the left and update node.left
		if (node.data > value) {
			node.left = this._deleteItemRec(node.left, value);
		} else if (node.data < value) {
			// Recursively go to the right and update node.right
			node.right = this._deleteItemRec(node.right, value);
		} else {
			// found a node to remove
			if (node.left === null) return node.right; // If there is no left child, return node.right
			if (node.right === null) return node.left; //If there is no right child, return node.left

			// Find the minimum node in the right subtree
			const successor = this._findMin(node.right);
			// Copy its data to the current node
			node.data = successor.data;
			// Recursively remove this successor from the right subtree
			node.right = this._deleteItemRec(node.right, successor.data);
		}
		return node;
	}

	_findMin(node) {
		// While the node has a left child, go left
		while (node.left) node = node.left;
		// Return the node (minimal in the given subtree)
		return node;
	}

	find(value) {
		// If the tree is empty, return null
		if (!this.root) return null;
		// otherwise, invoke a recursive search starting from the root
		return this._findRec(this.root, value);
	}

	_findRec(node, value) {
		// base case: if node is empty → return null
		if (!node) return null;
		// If a match is found, return the node itself.
		if (node.data === value) return node;
		// if the value is greater than the current node → search in the right subtree
		else if (node.data < value) return this._findRec(node.right, value);
		// otherwise (value less than current node) → search in left subtree
		else return this._findRec(node.left, value);
	}

	levelOrderForEach(callback) {
		if (!callback) throw new Error('You need to use a callback!');
		if (!this.root) return;

		// initialize the queue with the root
		const queue = [this.root];
		let start = 0;
		// Iteration version
		// while (start < queue.length) { until the queue is empty
		// 	const node = queue[start]; extract the first element
		// 	start += 1;
		// 	callback(node); call callback(node)

		// 	if (node.left) queue.push(node.left); If there is a left child → add to queue
		// 	if (node.right) queue.push(node.right); If there is a right child → add to queue
		// }

		//Recursive version
		function levelOrderRecursive(queue, cb) {
			// base case: if the queue is empty → terminate
			if (start >= queue.length) return;
			const node = queue[start];
			start += 1;
			cb(node);

			if (node.left) queue.push(node.left);
			if (node.right) queue.push(node.right);

			return levelOrderRecursive(queue, cb);
		}
		levelOrderRecursive(queue, callback);
	}

	preOrderForEach(callback) {
		// If callback is not passed → throw an error
		if (!callback) throw new Error('You need to use a callback!');
		// if the tree is empty → terminate
		if (!this.root) return;

		// Auxiliary recursive function
		function preOrderForEachRecursive(node, cb) {
			// Base case: if node is empty → terminate
			if (!node) return;
			// 1. First process the current node
			cb(node);
			// 2. Then recursively traverse the left subtree
			preOrderForEachRecursive(node.left, cb);
			// 2. Then recursively traverse the right subtree
			preOrderForEachRecursive(node.right, cb);
		}

		// 4. Start traversal from the root
		return preOrderForEachRecursive(this.root, callback);
	}

	inOrderForEach(callback) {
		if (!callback) throw new Error('You need to use a callback!');
		if (!this.root) return;

		function inOrderForEachRecursive(node, cb) {
			if (!node) return;
			// 1. First, recursively traverse the left subtree
			inOrderForEachRecursive(node.left, cb);
			// 2. Then process the current node
			cb(node);
			// 3. Then recursively traverse the right subtree
			inOrderForEachRecursive(node.right, cb);
		}
		return inOrderForEachRecursive(this.root, callback);
	}

	postOrderForEach(callback) {
		if (!callback) throw new Error('You need to use a callback!');
		if (!this.root) return;

		function postOrderForEachRecursive(node, cb) {
			if (!node) return;
			// 1. First, recursively traverse the left subtree
			postOrderForEachRecursive(node.left, cb);
			// 2. Then recursively traverse the right subtree
			postOrderForEachRecursive(node.right, cb);
			// 3. Then process the current node
			cb(node);
		}
		return postOrderForEachRecursive(this.root, callback);
	}

	height(value) {
		// 1. Find a node with a given value
		const foundNode = this.find(value);
		// 2. If the node is not found → return null
		if (!foundNode) return null;
		// 3. Auxiliary recursive function for calculating the height of a node
		function getMaxHeight(node) {
			// Base case: if node is empty → height = -1 (no edges)
			if (!node) return -1;
			// Recursively calculate the height of the left subtree
			const maxLeftSubTree = getMaxHeight(node.left);
			// Recursively calculate the height of the right subtree
			const maxRightSubTree = getMaxHeight(node.right);
			// Return 1 + the maximum of two heights
			// (the current node adds one edge to its deepest child)
			return 1 + Math.max(maxLeftSubTree, maxRightSubTree);
		}
		// 4. Start calculating the height from the found node
		return getMaxHeight(foundNode);
	}

	depth(value) {
		function getDepth(node, value) {
			// Base case: if node is empty → node not found → return null
			if (!node) return null;
			// If the current node contains the search value → depth = 0
			if (node.data === value) return 0;
			// Recursively search the left subtree
			const leftDepth = getDepth(node.left, value);
			// If node is found on the left → increase depth by 1 and return
			if (leftDepth !== null) return leftDepth + 1;
			// Otherwise, we search in the right subtree
			const rightDepth = getDepth(node.right, value);
			// If node is found on the right → increase depth by 1 and return
			if (rightDepth !== null) return rightDepth + 1;
			// If the node is not found either on the left or right → return null
			return null;
		}
		// Start depth search from the root of the tree
		return getDepth(this.root, value);
	}

	isBalanced() {
		function checkBalance(node) {
			// Base case: an empty node is considered balanced
			if (!node) return true;
			// Helper function for calculating the height of a node
			function getHeight(node) {
				// Base case: empty node → height -1
				if (!node) return -1;
				// Recursively calculate the height: 1 + maximum of the children's heights
				return 1 + Math.max(getHeight(node.left), getHeight(node.right));
			}

			// Calculate the height of the left and right subtrees
			const leftHeight = getHeight(node.left);
			const rightHeight = getHeight(node.right);
			// Find the difference in heights
			const diffHeight = Math.abs(leftHeight - rightHeight);
			// If the difference is greater than 1 → the tree is unbalanced
			if (diffHeight > 1) return false;

			// Recursively check the balance of the left and right subtrees
			return checkBalance(node.left) && checkBalance(node.right);
		}
		return checkBalance(this.root);
	}

	rebalance() {
		if (!this.root) return;
		const newArray = [];
		function inOrderRecursive(node) {
			if (!node) return;
			// 1. First, recursively traverse the left subtree
			inOrderRecursive(node.left);
			// 2. Then process the current node
			newArray.push(node.data);
			// 3. Then recursively traverse the right subtree
			inOrderRecursive(node.right);
		}
		inOrderRecursive(this.root);
		this.root = this.buildTree(newArray);
	}
}

const tree = new Tree(generateRandomNumbers());
console.log(tree.isBalanced());
console.log('======//====== Level Order');
tree.levelOrderForEach((val) => console.log('Level Order: ', val.data));
console.log('======//====== Pre Order');
tree.preOrderForEach((val) => console.log('Pre Order: ', val.data));
console.log('======//====== Post Order');
tree.postOrderForEach((val) => console.log('Post Order: ', val.data));
console.log('======//====== In Order');
tree.inOrderForEach((val) => console.log('In Order: ', val.data));
tree.insert(101);
tree.insert(102);
tree.insert(103);
console.log('======//======');
console.log(tree.isBalanced());
tree.rebalance();
console.log('======//======');
console.log(tree.isBalanced());

console.log('======//====== Level Order');
tree.levelOrderForEach((val) => console.log('Level Order: ', val.data));
console.log('======//====== Pre Order');
tree.preOrderForEach((val) => console.log('Pre Order: ', val.data));
console.log('======//====== Post Order');
tree.postOrderForEach((val) => console.log('Post Order: ', val.data));
console.log('======//====== In Order');
tree.inOrderForEach((val) => console.log('In Order: ', val.data));

prettyPrint(tree.root);
