class Solution {
    /**
     * @param {number[]} nums1
     * @param {number} m
     * @param {number[]} nums2
     * @param {number} n
     * @return {void} Do not return anything, modify nums1 in-place instead.
     */
    merge(nums1: number[], m: number, nums2: number[], n: number): void {
        let firstIndex = m - 1;
        let secondIndex = n - 1;
        let setIndex = m + n - 1;

        while(secondIndex >= 0 && firstIndex >= 0) {
            const val1 = nums1[firstIndex];
            const val2 = nums2[secondIndex];

            if (val1 > val2) {
                nums1[setIndex] = val1;
                firstIndex -= 1;
            } else {
                nums1[setIndex] = val2;
                secondIndex -= 1;
            }
       
            setIndex -= 1;
        }
        
        while (secondIndex >= 0) {
            nums1[setIndex] = nums2[secondIndex];

            secondIndex -= 1;
            setIndex -= 1;
        }
    }
}
