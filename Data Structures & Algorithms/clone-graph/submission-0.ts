/**
 * // Definition for a Node.
 * class Node {
 *     constructor(val = 0, neighbors = []) {
 *       this.val = val;
 *       this.neighbors = neighbors;
 *     }
 * }
 */

class Solution {
    /**
     * @param {Node} node
     * @return {Node}
     */
    cloneGraph(node: Node | null, set = new Map<Node, Node>()): Node {
        if (node === null) return null;
        if (set.has(node)) return set.get(node);

        const clonedNode = new Node(node.val);
        set.set(node, clonedNode);

        node.neighbors.forEach(neighbor => {
            const clonedNeighbor = this.cloneGraph(neighbor, set);
            clonedNode.neighbors.push(clonedNeighbor);
        });

        return clonedNode;
    }
}
