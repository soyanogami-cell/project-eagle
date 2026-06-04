const Jimp = require('jimp');

function colorDist(c1, c2) {
    let r1 = (c1 >> 24) & 0xff;
    let g1 = (c1 >> 16) & 0xff;
    let b1 = (c1 >> 8)  & 0xff;
    let r2 = (c2 >> 24) & 0xff;
    let g2 = (c2 >> 16) & 0xff;
    let b2 = (c2 >> 8)  & 0xff;
    return Math.abs(r1-r2) + Math.abs(g1-g2) + Math.abs(b1-b2);
}

Jimp.read('/Users/soyanogami/.gemini/antigravity/brain/6bc9c70f-c07f-46ff-8d9b-f259b9f4ce99/media__1774355171530.png')
  .then(img => {
      // Use 39.5 grid size
      const gridW = 39.5;
      const gridH = 39.5;
      const stepX = img.bitmap.width / gridW;
      const stepY = img.bitmap.height / gridH;
      
      const palette = [];
      const chars = ".123456789abcdefghijklmnopqrstuvwxyz";
      
      let out = "";
      for (let y = 0; y < 40; y++) {
          let line = "";
          for (let x = 0; x < 40; x++) {
              let px = Math.floor(x * stepX + stepX/2);
              let py = Math.floor(y * stepY + stepY/2);
              if (px >= img.bitmap.width) px = img.bitmap.width - 1;
              if (py >= img.bitmap.height) py = img.bitmap.height - 1;
              
              let color = img.getPixelColor(px, py);
              
              let bestIdx = -1;
              let bestDist = 999999;
              for(let i=0; i<palette.length; i++) {
                  let d = colorDist(color, palette[i]);
                  if (d < 60) { // Tolerant threshold for AA
                      bestDist = d;
                      bestIdx = i;
                  }
              }
              
              if (bestIdx === -1) {
                  palette.push(color);
                  bestIdx = palette.length - 1;
              }
              
              line += chars[bestIdx];
          }
          out += "'" + line + "',\n";
      }
      console.log(out);
      
      palette.forEach((c, i) => {
          console.log(`${chars[i]}: #${c.toString(16).padStart(8, '0')}`);
      });
  })
  .catch(console.error);
