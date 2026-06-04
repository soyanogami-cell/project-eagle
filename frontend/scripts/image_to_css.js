const Jimp = require('jimp');
const fs = require('fs');
const path = require('path');

const imagePath = '/Users/soyanogami/.gemini/antigravity/brain/38726fe7-ee9a-4b59-a6b5-64748d3f62ae/media__1773846656594.jpg'; 
const targetCssFile = path.join(__dirname, '../src/styles/epic-eagle.css');

async function generate() {
    console.log("Loading high-res image...");
    const image = await Jimp.read(imagePath);
    console.log(`Original size: ${image.bitmap.width}x${image.bitmap.height}`);
    
    // The image uploaded is likely scaled up (e.g. 1 pixel of art = 10 pixels of JPEG)
    // We want to downscale it so each art-pixel is 1 data point, avoiding a 1-million shadow string.
    // Let's force it to a reasonable width for CSS shadow performance
    const MAX_WIDTH = 120;
    if (image.bitmap.width > MAX_WIDTH) {
        console.log(`Downscaling to ${MAX_WIDTH} width to preserve browser rendering speed...`);
        image.resize(MAX_WIDTH, Jimp.AUTO, Jimp.RESIZE_NEAREST_NEIGHBOR);
    }
    
    const w = image.bitmap.width;
    const h = image.bitmap.height;
    
    console.log(`Scanning ${w}x${h} pixels...`);
    
    let shadows = [];
    // We increase the scale back up via CSS width/height to make it look big
    const cssNodeSize = 4; // Each CSS shadow block will be 4x4 pixels on screen
    
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            const hexColor = image.getPixelColor(x, y);
            const rgba = Jimp.intToRGBA(hexColor);
            
            // Skip fully transparent
            if (rgba.a === 0) continue;
            
            // Convert to css hex: #RRGGBB
            const r = rgba.r.toString(16).padStart(2, '0');
            const g = rgba.g.toString(16).padStart(2, '0');
            const b = rgba.b.toString(16).padStart(2, '0');
            
            shadows.push(`${x * cssNodeSize}px ${y * cssNodeSize}px 0 0 #${r}${g}${b}`);
        }
    }
    
    const cssStr = shadows.join(',\n  ');
    
    const outputCss = `/* AUTO-GENERATED EPIC EAGLE SCENE */
/* Contains ${shadows.length} DOM-rendered pixel shadows */

.epic-scene-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 2rem 0;
  overflow: hidden;
}

.epic-scene-container {
  width: ${w * cssNodeSize}px;
  height: ${h * cssNodeSize}px;
  position: relative;
  /* Add a bouncing float animation for life */
  animation: epicFloat 4s ease-in-out infinite;
  box-shadow: 0 20px 50px rgba(0,0,0,0.5);
  border-radius: 8px;
  overflow: hidden;
}

.epic-scene {
  width: ${cssNodeSize}px;
  height: ${cssNodeSize}px;
  background: transparent;
  position: absolute;
  top: 0;
  left: 0;
  box-shadow: 
  ${cssStr};
}

@keyframes epicFloat {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
}
`;
    
    fs.writeFileSync(targetCssFile, outputCss);
    console.log(`\n\n[SUCCESS] Custom CSS generated at ${targetCssFile}`);
    console.log(`Rendered Node Count: ${shadows.length} box-shadows!`);
}

generate().catch(console.error);
