class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        let leftPointer = 0;
        let rightPointer = nums.length -1;

        while (leftPointer <= rightPointer) {  
            const middle = Math.floor((rightPointer + leftPointer) / 2);
            console.log(middle, rightPointer, leftPointer)
            if (target > nums[middle]) {
                leftPointer = middle + 1;
            } else if (target < nums[middle]) {
                rightPointer = middle - 1;
            } else {
                return middle;
            }
        }

        return -1;
       
    }
}
