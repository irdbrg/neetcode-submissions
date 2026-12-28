class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones: number[]): number {
        const stoneHeap = [];

        stones.forEach(stone => this.addStone(stoneHeap, stone));

        while (stoneHeap.length > 1) {
            const firstMax = this.removeMaxStone(stoneHeap);
            const secondMax = this.removeMaxStone(stoneHeap);

            if (firstMax !== secondMax) {
                this.addStone(stoneHeap, firstMax - secondMax);
            }
        }

        return stoneHeap.length === 1 ? stoneHeap[0] : 0;
    }

    addStone(stoneHeap: number[], val: number): void {
        stoneHeap.push(val);

        let i = stoneHeap.length - 1;
        let parentI = Math.floor((i - 1) / 2);

        while (stoneHeap[i] > stoneHeap[parentI]) {
            const tmp = stoneHeap[i];
            stoneHeap[i] = stoneHeap[parentI];
            stoneHeap[parentI] = tmp;

            i = parentI;
            parentI = Math.floor((i-1) / 2);
        }
    }

     removeMaxStone(stoneHeap): number {
        const max = stoneHeap[0];
        const last = stoneHeap.pop();
        if (stoneHeap.length === 0) return max;
        stoneHeap[0] = last;

        let i = 0;
        while (true) {
            const left = 2 * i + 1;
            const right = 2 * i + 2;
            let smallest = i;
            
            if (left < stoneHeap.length && stoneHeap[left] > stoneHeap[smallest]) {
                smallest = left;
            } 
            if (right < stoneHeap.length && stoneHeap[right] > stoneHeap[smallest]) {
                smallest = right;
            }

            if (smallest === i) break;

            const tmp = stoneHeap[i];
            stoneHeap[i] = stoneHeap[smallest];
            stoneHeap[smallest] = tmp;

            i = smallest;
        }

        return max;
    }
}
