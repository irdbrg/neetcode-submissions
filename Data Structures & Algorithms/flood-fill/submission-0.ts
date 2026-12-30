class Solution {
    /**
     * @param {number[][]} image
     * @param {number} sr
     * @param {number} sc
     * @param {number} color
     * @return {number[][]}
     */
    floodFill(
        image: number[][],
        sr: number,
        sc: number,
        color: number,
    ): number[][] {

        const initialColor = image[sr][sc];
        if (initialColor === color) return image;

        this.fillColor(image, sr, sc, initialColor, color);
        return image;
    }


    fillColor(     
        image: number[][],
        sr: number,
        sc: number,
        initialColor: number,
        color: number,
    ): void {
        if (sr < 0 || sc < 0 || sr >= image.length || sc >= image[0].length) return;
        if (image[sr][sc] !== initialColor) return;

        image[sr][sc] = color;

        this.fillColor(image, sr + 1, sc, initialColor, color);
        this.fillColor(image, sr - 1, sc, initialColor, color);
        this.fillColor(image, sr, sc + 1, initialColor, color);
        this.fillColor(image, sr, sc - 1, initialColor, color);
    }
}
