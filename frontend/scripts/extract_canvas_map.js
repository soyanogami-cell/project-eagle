const Jimp = require('jimp');
const path = require('path');

const ARTIFACT_DIR = '/Users/soyanogami/.gemini/antigravity/brain/38726fe7-ee9a-4b59-a6b5-64748d3f62ae/';
const IMAGE_FILE = 'media__1773890831758.jpg'; 

async function preciseExtract() {
    const img = await Jimp.read(path.join(ARTIFACT_DIR, IMAGE_FILE));
    
    // Log original
    console.log(`Original: ${img.getWidth()}x${img.getHeight()}`);
    
    // Autocrop the white/off-white background
    img.autocrop({ tolerance: 0.1, leaveBorder: 0 }); // 10% tolerance for JPG artifacts
    
    console.log(`Cropped: ${img.getWidth()}x${img.getHeight()}`);
    
    // Nearest neighbor resize to exactly 20 pixels wide
    // (We will let height auto-calculate, but it should be ~26)
    img.resize(20, Jimp.AUTO, Jimp.RESIZE_NEAREST_NEIGHBOR);
    
    const w = img.getWidth();
    const h = img.getHeight();
    console.log(`Resized: ${w}x${h}`);
    
    const rgbToHex = (r, g, b) => '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');

    const colors = new Set();
    const mapRows = [];
    
    for (let r = 0; r < h; r++) {
        let rowStr = '';
        for (let c = 0; c < w; c++) {
            const color = Jimp.intToRGBA(img.getPixelColor(c, r));
            const hex = rgbToHex(color.r, color.g, color.b);
            
            // Define the known retro 16-color palette strictly!
            if (color.r > 230 && color.g > 230 && color.b > 230) rowStr += '.'; // transparent/white background
            else if (color.r < 80 && color.g < 80 && color.b < 80) rowStr += '1'; // black outline
            else if (color.r > 200 && color.g > 200 && color.b > 200) rowStr += '2'; // white head
            else if (color.r > 230 && color.g > 180 && color.b < 100) rowStr += '7'; // yellow beak
            else if (color.r > 180 && color.g > 120 && color.b < 80) rowStr += '8'; // orange shadow/feet
            else if (color.r < 110 && color.g < 80 && color.b < 60) rowStr += '4'; // dark brown shadow
            else if (color.r > 150 && color.g > 100 && color.b > 70) rowStr += '6'; // light brown highlight
            else rowStr += '5'; // medium brown base
            
            colors.add(hex);
        }
        mapRows.push(rowStr); // encapsulate into string
    }
    
    console.log("\nRaw Hex Map:");
    mapRows.forEach(r => console.log(`'${r}',`));
}

preciseExtract().catch(console.error);
