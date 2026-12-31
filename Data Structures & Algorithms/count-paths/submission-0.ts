class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m: number, n: number): number {
        let prevRow = new Array(n).fill(0);

        for (let i = m - 1; i>=0; i--) {
            const currRow = new Array(n).fill(0);
            currRow[n-1] = 1;

            for (let c = n -2; c>=0; c--) {
                currRow[c] = currRow[c+1] + prevRow[c];
            }
            prevRow = currRow;
        }

        return prevRow[0];
    }
}
