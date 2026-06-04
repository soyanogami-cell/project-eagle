const Jimp = require('jimp');

Jimp.read('/Users/soyanogami/.gemini/antigravity/brain/6bc9c70f-c07f-46ff-8d9b-f259b9f4ce99/media__1774355171530.png')
  .then(img => {
      console.log(`Image Size: ${img.bitmap.width}x${img.bitmap.height}`);
      
      let runs = [];
      let lastColor = img.getPixelColor(0, img.bitmap.height / 2 | 0);
      let run = 0;
      for(let x = 0; x < img.bitmap.width; x++) {
          let c = img.getPixelColor(x, img.bitmap.height / 2 | 0);
          if(c === lastColor) {
              run++;
          } else {
              runs.push(run);
              run = 1;
              lastColor = c;
          }
      }
      runs.push(run);
      console.log("Horizontal runs at mid: ", runs.join(', '));
  })
  .catch(console.error);
