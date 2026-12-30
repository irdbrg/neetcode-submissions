class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    shortestPathBinaryMatrix(grid: number[][]): number {
        const ROWS = grid.length;
        const COLS = grid[0].length;
        if (grid[0][0] === 1 || grid[ROWS - 1][COLS - 1] === 1) return -1;
        const visit = new Set();
        const queue = [];
        let head = 0;
        queue.push([0, 0]);
        visit.add("0,0");

        let length = 1;
        while (head < queue.length) {
          

            const levelSize = queue.length - head;

            for (let i = 0; i < levelSize; i++) {
                const [r, c] = queue[head++];

                if (r === ROWS - 1 && c === COLS - 1) {
                    return length;
                }

                const neighbors = [
                    [0, 1], [0, -1], [1, 0], [-1, 0], 
                    [1, 1], [-1, -1], [-1, 1], [1, -1]
                ];
                for (const [dr, dc] of neighbors) {
                    const nr = r + dr;
                    const nc = c + dc;

                    if (
                        Math.min(nr, nc) < 0 ||
                        nr === ROWS ||
                        nc === COLS ||
                        visit.has(nr + "," + nc) ||
                        grid[nr][nc] === 1
                    ) {
                        continue;
                    }

                    queue.push([nr, nc]);
                    visit.add(nr + "," + nc);
                }
            }

            length += 1;
        }

  

        return -1;
    }
}
