const Jimp = require('/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/node_modules/jimp');
const path = require('path');

const sourceImage = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/public/images/haruka_tsundere.png';
const targetImage = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/public/images/haruka_tsundere.png';

Jimp.read(sourceImage)
    .then(async (image) => {
        const width = image.bitmap.width;
        const height = image.bitmap.height;
        console.log(`Image loaded successfully: ${width}x${height}`);

        const visited = new Set();
        const queue = [];

        // Add border pixels to start BFS
        for (let x = 0; x < width; x++) {
            queue.push([x, 0]);
            queue.push([x, height - 1]);
            visited.add(`${x},0`);
            visited.add(`${x},${height - 1}`);
        }
        for (let y = 0; y < height; y++) {
            queue.push([0, y]);
            queue.push([width - 1, y]);
            visited.add(`0,${y}`);
            visited.add(`${width - 1},${y}`);
        }

        const isWhite = (color) => {
            // Check if the color is solid white or extremely close (RGB >= 250)
            return color.r >= 250 && color.g >= 250 && color.b >= 250;
        };

        let transparentCount = 0;

        while (queue.length > 0) {
            const [x, y] = queue.shift();
            const pixelHex = image.getPixelColor(x, y);
            const color = Jimp.intToRGBA(pixelHex);

            if (isWhite(color)) {
                // Set alpha to 0 (make transparent)
                image.setPixelColor(Jimp.rgbaToInt(color.r, color.g, color.b, 0), x, y);
                transparentCount++;

                // 4-directional neighborhood search
                const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
                for (const [dx, dy] of dirs) {
                    const nx = x + dx;
                    const ny = y + dy;
                    if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
                        const key = `${nx},${ny}`;
                        if (!visited.has(key)) {
                            visited.add(key);
                            queue.push([nx, ny]);
                        }
                    }
                }
            }
        }

        console.log(`Transparency processing finished. Made ${transparentCount} pixels transparent.`);

        // Save target image
        await image.writeAsync(targetImage);
        console.log(`Saved transparent image to: ${targetImage}`);
    })
    .catch(err => {
        console.error('Error during image processing:', err);
    });
