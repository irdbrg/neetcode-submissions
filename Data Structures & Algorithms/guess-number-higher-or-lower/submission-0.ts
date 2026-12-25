/**
 * Forward declaration of guess API.
 * @param {number} num   your guess
 * @return 	     -1 if num is higher than the picked number
 *			      1 if num is lower than the picked number
 *               otherwise return 0
 * function guess(num) {}
 */

class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    guessNumber(n: number): number {
        let startRange = 1;
        let endRange = n;

        while (startRange <= endRange) {
            const middle = Math.floor((startRange + endRange) /2 );
            const guessRes = guess(middle);
            if (guessRes < 0) {
                endRange = middle - 1;
            } else if (guessRes > 0) {
                startRange = middle + 1;
            } else return middle;
        }

        return -1;
    }
}
