class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones: number[]): number {
        const heap = [];

        stones.forEach(stone => this.addStone(heap, stone));

        while (heap.length > 1) {
            const firstMax = this.removeMax(heap);
            const secondMax = this.removeMax(heap);

            if (firstMax !== secondMax) {
                this.addStone(heap, firstMax - secondMax);
            }
        }

        return heap.length === 1 ? heap[0] : 0;
    }

        /**
     * @param {number} val
     * @return {number}
     */
    addStone(heap: number[], val: number): void {
        // push
        heap.push(val);

        let i = heap.length - 1;
        let parentI = Math.floor((i - 1) / 2);

        while (heap[i] > heap[parentI]) {
            const tmp = heap[i];
            heap[i] = heap[parentI];
            heap[parentI] = tmp;

            i = parentI;
            parentI = Math.floor((i-1) / 2);
        }
    }

     removeMax(heap): number {
        const max = heap[0];
        const last = heap.pop();
        if (heap.length === 0) return max;
        heap[0] = last;

        let i = 0;
        while (true) {
            const left = 2 * i + 1;
            const right = 2 * i + 2;
            let smallest = i;
            
            if (left < heap.length && heap[left] > heap[smallest]) {
                smallest = left;
            } 
            if (right < heap.length && heap[right] > heap[smallest]) {
                smallest = right;
            }

            if (smallest === i) break;

            const tmp = heap[i];
            heap[i] = heap[smallest];
            heap[smallest] = tmp;

            i = smallest;
        }

        return max;
    }
}
