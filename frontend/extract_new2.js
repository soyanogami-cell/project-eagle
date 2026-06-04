const Jimp = require('jimp');

Jimp.read('/Users/soyanogami/.gemini/antigravity/brain/6bc9c70f-c07f-46ff-8d9b-f259b9f4ce99/media__1774355171530.png')
  .then(img => {
      const gridW = 39.5;
      const gridH = 39.5;
      const stepX = img.bitmap.width / gridW;
      const stepY = img.bitmap.height / gridH;
      
      let out = "";
      for (let y = 0; y < 40; y++) {
          let line = "";
          let hasDog = false;
          for (let x = 0; x < 40; x++) {
              let px = Math.floor(x * stepX + stepX/2);
              let py = Math.floor(y * stepY + stepY/2);
              if (px >= img.bitmap.width) px = img.bitmap.width - 1;
              if (py >= img.bitmap.height) py = img.bitmap.height - 1;
              
              let color = img.getPixelColor(px, py);
              let r = (color >> 24) & 0xff;
              let g = (color >> 16) & 0xff;
              let b = (color >> 8)  & 0xff;
              
              // Sky and grass background detection
              if (r < 150 && b > 200) { line += "."; continue; } // Blue sky
              if (g > 150 && r < 180 && b < 100) { line += "."; continue; } // Green grass
              if (r > 200 && g > 200 && b > 200) { line += "."; continue; } // White checkers
              if (r > 150 && g > 150 && b > 150 && Math.abs(r-g)<20 && Math.abs(g-b)<20) { line += "."; continue; } // Gray checkers
              
              // Colors
              if (r < 100 && g < 80 && b < 80) { line += "1"; hasDog = true; } // Outline / Dark Brown (#440803)
              else if (r > 230 && Math.abs(r-g)<30 && b > 180) { line += "3"; hasDog = true; } // White fur / Cream (#fdecc0)
              else if (r > 230 && g < 180 && b < 150) { line += "6"; hasDog = true; } // Blush pink (#fccea2)
              else if (r > 200 && g > 120 && b < 120) { line += "5"; hasDog = true; } // Mid Orange (#faaa4b) -> Base orange (will map to 2)
              else if (r > 150 && g > 80 && b < 80) { line += "4"; hasDog = true; } // Shadow Orange (#88431d)
              else if (r > 180 && g > 150 && b > 100) { line += "a"; hasDog = true; } // Shadow White (#d3b17b)
              else { line += "?"; hasDog = true; } // Undefined
          }
          if (hasDog) out += "'" + line + "',\n";
      }
      console.log(out);
  });
