class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const seen = new Set<number>();

         for (const num of nums) {
            if (!seen.has(num)) seen.add(num);
            else return true;
        }

        return false;
    }
}
