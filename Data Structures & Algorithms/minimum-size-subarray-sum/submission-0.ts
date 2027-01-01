class Solution {
    /**
     * @param {number} target
     * @param {number[]} nums
     * @return {number}
     */
    minSubArrayLen(target: number, nums: number[]): number {
        let [l, total]  = [0, 0];
        let length = nums.length + 1;

        for (let r = 0; r < nums.length; r++) {
            total += nums[r];

            while(total >= target) {
                length = Math.min(r-l+1, length);
                total -= nums[l];
                l += 1;
            }
        }

        return length === nums.length + 1 ? 0 : length;
    }
}
