class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums: number[]): number {
        let maxSum = nums[0];
        let curSum = 0;

        nums.forEach(num => {
            curSum = Math.max(curSum, 0);
            curSum += num;

            maxSum = Math.max(maxSum, curSum);
        });
        
        return maxSum;
    }
}
