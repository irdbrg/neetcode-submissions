/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    leafPath(root, targetSum, currSum = 0) {
        if (!root) return false;
        currSum = currSum + root.val;

        if (!root.left && !root.right && targetSum == currSum) {
            return true;
        } else if (this.leafPath(root.left, targetSum, currSum)) {
            return true;
        } else if (this.leafPath(root.right, targetSum, currSum)) {
            return true;
        }

        currSum -= root.val;

        return false;
    }
    /**
     * @param {TreeNode} root
     * @param {number} targetSum
     * @return {boolean}
     */
    hasPathSum(root: TreeNode | null, targetSum: number): boolean {
        return this.leafPath(root, targetSum);
    }
}
