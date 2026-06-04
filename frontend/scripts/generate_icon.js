const Jimp = require('jimp');

const palette = {
    '.': 0x00000000, 
    '1': 0x2d211bff, 
    '2': 0xfde047ff, 
    '3': 0xf3f4f6ff, 
    '4': 0xca8a04ff, 
    '5': 0xeab308ff, 
    '6': 0xb47b49ff, 
    '7': 0xfacc15ff, 
    '8': 0xd97706ff, 
    '9': 0xfca5a5ff,
    'w': 0xffffffff, 
    's': 0x00000022 // shadow
};

const baby_idle = [
    '..111111..',
    '.12222221.',
    '1222222221',
    '121w22w121',
    '1211221121',
    '1292772921',
    '1222882221',
    '1222222221',
    '1222222221',
    '.12444421.',
    '..111111..',
    '...ssss...'
];

const baby_wing_left = [
    '.11',
    '121',
    '141',
    '.11'
];

const baby_wing_right = [
    '11.',
    '121',
    '141',
    '11.'
];

// Let's create an 18x18 square to perfectly frame the chick.
// Chick width: bodyX (4) to bodyX+10 => 14. WingLx=2, WingRx=13+3=16. 
// So width is x=2 to x=16 (total 14 px width).
// Chick height: bodyY (9) to 21 (12 px height).
// So let's frame it nicely with a bit of padding. 
// Let's just create a 20x20 image. Offset everything so it's centered perfectly.
// X offset: -2 (so wings start at 0), then wait, wings span 0 to 14. Let's shift X by +3 to center in 20.
// Y offset: Shift Y by -5 so body starts at 4 instead of 9, ending at 16. Centers in 20.

const bg_color = 0x1992d4ff; // Soya Project Eagle blue

async function generate() {
    console.log("Creating base 20x20 image...");
    const base = await new Jimp(20, 20, bg_color);

    const drawMatrix = (matrix, ox, oy) => {
        for(let row=0; row<matrix.length; row++) {
            for(let col=0; col<matrix[row].length; col++) {
                const char = matrix[row][col];
                if(char && char !== '.') {
                    base.setPixelColor(palette[char], ox + col, oy + row);
                }
            }
        }
    };

    // Calculate offsets to center in 20x20
    // Original: bodyX=4, WingLx=2, WingRx=13. Box = [2, 16] (14w).
    // Center in 20 = (20-14)/2 = 3. So offset X = 3 - 2 = +1.
    // Original Y: bodyY=9. body Height=12. Box = [9, 21] (12h).
    // Center in 20 = (20-12)/2 = 4. So offset Y = 4 - 9 = -5.

    const dx = 1;
    const dy = -5;

    drawMatrix(baby_wing_left, 2 + dx, 13 + dy);
    drawMatrix(baby_wing_right, 13 + dx, 13 + dy);
    drawMatrix(baby_idle, 4 + dx, 9 + dy);

    const publicDir = '/Users/soyanogami/Desktop/project-eagle/frontend/public';

    // 192x192
    const logo192 = base.clone();
    logo192.resize(192, 192, Jimp.RESIZE_NEAREST_NEIGHBOR);
    await logo192.writeAsync(`${publicDir}/logo192.png`);
    console.log("logo192.png written");

    // 512x512
    const logo512 = base.clone();
    logo512.resize(512, 512, Jimp.RESIZE_NEAREST_NEIGHBOR);
    await logo512.writeAsync(`${publicDir}/logo512.png`);
    console.log("logo512.png written");

    // Favicon (64x64 converted to PNG)
    const favicon = base.clone();
    favicon.resize(64, 64, Jimp.RESIZE_NEAREST_NEIGHBOR);
    await favicon.writeAsync(`${publicDir}/favicon.ico`);
    console.log("favicon.ico written as PNG format");
}

generate().catch(console.error);
