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
     maxHeight(node: TreeNode, height = 0): number {
        if (!node) return height;

        height += 1;
        const right = this.maxHeight(node.right, height);
        const left = this.maxHeight(node.left, height);
        
        return right > left ? right : left;
    }
    /**
     * @param {TreeNode} root
     * @return {boolean}
     */
    isBalanced(root: TreeNode | null): boolean {
        if (!root) return true; 

        const leftHeight = this.maxHeight(root.left);
        const rightHeight = this.maxHeight(root.right);

        if (Math.abs(leftHeight - rightHeight) >= 2) return false;

        return this.isBalanced(root.left) && this.isBalanced(root.right);
    }
}
