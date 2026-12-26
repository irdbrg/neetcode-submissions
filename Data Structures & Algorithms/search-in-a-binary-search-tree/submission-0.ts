/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number;
 *     left: TreeNode | null;
 *     right: TreeNode | null;
 *     constructor(val = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    /**
     * @param {TreeNode} root
     * @param {number} val
     * @return {TreeNode}
     */
    searchBST(root: TreeNode | null, val: number): TreeNode | null {
        if (!root) return null;

        if (root.val > val) {
            return this.searchBST(root.left, val);
        } else if (root.val < val) {
            return this.searchBST(root.right, val);
        } else {
            return root;
        }

        return null;
    }
}
