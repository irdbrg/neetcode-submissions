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
    /**
     * @param {TreeNode} root
     * @return {number[]}
     */
    inorderTraversal(root: TreeNode | null, output = []): number[] {
        if (!root) return output;

        this.inorderTraversal(root.left, output);
        output.push(root.val);
        this.inorderTraversal(root.right, output);

        return output;
    }
}
