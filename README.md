# Balanced Binary Search Tree (BST) Implementation

This project implements a balanced Binary Search Tree (BST) in JavaScript. It includes core tree operations such as insertion, deletion, traversal, height/depth calculation, balance checking, and rebalancing. The tree is built from an array of numbers and maintains optimal structure for efficient operations.

## 🚀 Features

- **Node class**: Represents individual tree nodes with `data`, `left`, and `right` attributes.
- **Tree class**: Accepts an array of numbers and builds a balanced BST.
- **buildTree(array)**: Constructs a balanced BST from a sorted, duplicate-free array.
- **insert(value)**: Inserts a value into the tree while maintaining BST properties.
- **deleteItem(value)**: Deletes a value from the tree, handling all node configurations (leaf, one child, two children).
- **find(value)**: Returns the node containing the specified value.
- **Traversal methods**:
  - `levelOrderForEach(callback)` — Breadth-first traversal
  - `inOrderForEach(callback)` — Left → Root → Right
  - `preOrderForEach(callback)` — Root → Left → Right
  - `postOrderForEach(callback)` — Left → Right → Root
- **height(value)**: Returns the height of the node (longest path to a leaf).
- **depth(value)**: Returns the depth of the node (distance from root).
- **isBalanced()**: Checks if the tree is balanced at every node.
- **rebalance()**: Rebuilds the tree into a balanced BST using in-order traversal.

## ⚠️ Constraints

- Duplicate values are not allowed. They are removed during tree construction and ignored during insertion.
- All operations are implemented by traversing and manipulating tree nodes directly — not by relying on the original input array.

## 📦 Visualization

Use the provided `prettyPrint(node)` function to visualize the tree structure in the console:

```js
prettyPrint(tree.root);
```

## 📖 Original Assignment

This project is based on [The Odin Project: Binary Search Trees](https://www.theodinproject.com/lessons/javascript-binary-search-trees).
