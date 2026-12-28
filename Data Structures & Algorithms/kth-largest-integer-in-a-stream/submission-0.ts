class KthLargest {
    nums: number[];
    k: number;
    /**
     * @param {number} k
     * @param {number[]} nums
     */
    constructor(k: number, nums: number[]) {
        this.nums = [];
        this.k = k;
        
        nums.forEach(num => this.add(num));
    }


    /**
     * @param {number} val
     * @return {number}
     */
    add(val: number): number {
        // push
        if (this.nums[0] < val || this.nums.length < this.k) {
            this.nums.push(val);
        }
  

        let i = this.nums.length - 1;
        let parentI = Math.floor((i - 1) / 2);

        while (this.nums[i] < this.nums[parentI]) {
            const tmp = this.nums[i];
            this.nums[i] = this.nums[parentI];
            this.nums[parentI] = tmp;

            i = parentI;
            parentI = Math.floor((i-1) / 2);
        }

        if (this.nums.length > this.k) this.removeMin();
        
        // get kth
        return this.nums[0];
    }

    removeMin(): void {
        const last = this.nums.pop()!;
        if (this.nums.length === 0) return;
        this.nums[0] = last;

        let i = 0;
        while (true) {
            const left = 2 * i + 1;
            const right = 2 * i + 2;
            let smallest = i;
            
            if (left < this.nums.length && this.nums[left] < this.nums[smallest]) {
                smallest = left;
            } 
            if (right < this.nums.length && this.nums[right] < this.nums[smallest]) {
                smallest = right;
            }

            if (smallest === i) break;

            const tmp = this.nums[i];
            this.nums[i] = this.nums[smallest];
            this.nums[smallest] = tmp;

            i = smallest;
        }
    }
}
