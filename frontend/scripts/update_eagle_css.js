const fs = require('fs');
const content = fs.readFileSync('index.css', 'utf8');

// The new pixel art definitions for the baby eagle
const newCuteIdle = `  --cute-idle:
    24px 0px 0 0 #BCAAA4, 30px 0px 0 0 #BCAAA4, 36px 0px 0 0 #BCAAA4,
    18px 6px 0 0 #BCAAA4, 24px 6px 0 0 #FFFFFF, 30px 6px 0 0 #FFFFFF, 36px 6px 0 0 #FFFFFF, 42px 6px 0 0 #BCAAA4,
    12px 12px 0 0 #BCAAA4, 18px 12px 0 0 #FFFFFF, 24px 12px 0 0 #FFFFFF, 30px 12px 0 0 #FFFFFF, 36px 12px 0 0 #FFFFFF, 42px 12px 0 0 #FFFFFF, 48px 12px 0 0 #BCAAA4,
    6px 18px 0 0 #BCAAA4, 12px 18px 0 0 #FFFFFF, 18px 18px 0 0 #000000, 24px 18px 0 0 #FFFFFF, 30px 18px 0 0 #FFFFFF, 36px 18px 0 0 #FFFFFF, 42px 18px 0 0 #000000, 48px 18px 0 0 #FFFFFF, 54px 18px 0 0 #BCAAA4,
    6px 24px 0 0 #BCAAA4, 12px 24px 0 0 #F48FB1, 18px 24px 0 0 #000000, 24px 24px 0 0 #FFFFFF, 30px 24px 0 0 #FFB74D, 36px 24px 0 0 #FFFFFF, 42px 24px 0 0 #000000, 48px 24px 0 0 #F48FB1, 54px 24px 0 0 #BCAAA4,
    6px 30px 0 0 #BCAAA4, 12px 30px 0 0 #FFFFFF, 18px 30px 0 0 #FFFFFF, 24px 30px 0 0 #FFFFFF, 30px 30px 0 0 #FFFFFF, 36px 30px 0 0 #FFFFFF, 42px 30px 0 0 #FFFFFF, 48px 30px 0 0 #FFFFFF, 54px 30px 0 0 #BCAAA4,
    12px 36px 0 0 #BCAAA4, 18px 36px 0 0 #FFFFFF, 24px 36px 0 0 #FFFFFF, 30px 36px 0 0 #FFFFFF, 36px 36px 0 0 #FFFFFF, 42px 36px 0 0 #FFFFFF, 48px 36px 0 0 #BCAAA4,
    18px 42px 0 0 #BCAAA4, 24px 42px 0 0 #BCAAA4, 30px 42px 0 0 #BCAAA4, 36px 42px 0 0 #BCAAA4, 42px 42px 0 0 #BCAAA4;`;

const newCuteBlink = `  --cute-blink:
    24px 0px 0 0 #BCAAA4, 30px 0px 0 0 #BCAAA4, 36px 0px 0 0 #BCAAA4,
    18px 6px 0 0 #BCAAA4, 24px 6px 0 0 #FFFFFF, 30px 6px 0 0 #FFFFFF, 36px 6px 0 0 #FFFFFF, 42px 6px 0 0 #BCAAA4,
    12px 12px 0 0 #BCAAA4, 18px 12px 0 0 #FFFFFF, 24px 12px 0 0 #FFFFFF, 30px 12px 0 0 #FFFFFF, 36px 12px 0 0 #FFFFFF, 42px 12px 0 0 #FFFFFF, 48px 12px 0 0 #BCAAA4,
    6px 18px 0 0 #BCAAA4, 12px 18px 0 0 #FFFFFF, 18px 18px 0 0 #FFFFFF, 24px 18px 0 0 #FFFFFF, 30px 18px 0 0 #FFFFFF, 36px 18px 0 0 #FFFFFF, 42px 18px 0 0 #FFFFFF, 48px 18px 0 0 #FFFFFF, 54px 18px 0 0 #BCAAA4,
    6px 24px 0 0 #BCAAA4, 12px 24px 0 0 #F48FB1, 18px 24px 0 0 #000000, 24px 24px 0 0 #000000, 30px 24px 0 0 #FFB74D, 36px 24px 0 0 #000000, 42px 24px 0 0 #000000, 48px 24px 0 0 #F48FB1, 54px 24px 0 0 #BCAAA4,
    6px 30px 0 0 #BCAAA4, 12px 30px 0 0 #FFFFFF, 18px 30px 0 0 #FFFFFF, 24px 30px 0 0 #FFFFFF, 30px 30px 0 0 #FFFFFF, 36px 30px 0 0 #FFFFFF, 42px 30px 0 0 #FFFFFF, 48px 30px 0 0 #FFFFFF, 54px 30px 0 0 #BCAAA4,
    12px 36px 0 0 #BCAAA4, 18px 36px 0 0 #FFFFFF, 24px 36px 0 0 #FFFFFF, 30px 36px 0 0 #FFFFFF, 36px 36px 0 0 #FFFFFF, 42px 36px 0 0 #FFFFFF, 48px 36px 0 0 #BCAAA4,
    18px 42px 0 0 #BCAAA4, 24px 42px 0 0 #BCAAA4, 30px 42px 0 0 #BCAAA4, 36px 42px 0 0 #BCAAA4, 42px 42px 0 0 #BCAAA4;`;

const newCuteHappy = `  --cute-happy:
    24px 0px 0 0 #BCAAA4, 30px 0px 0 0 #BCAAA4, 36px 0px 0 0 #BCAAA4,
    18px 6px 0 0 #BCAAA4, 24px 6px 0 0 #FFFFFF, 30px 6px 0 0 #FFFFFF, 36px 6px 0 0 #FFFFFF, 42px 6px 0 0 #BCAAA4,
    12px 12px 0 0 #BCAAA4, 18px 12px 0 0 #FFFFFF, 24px 12px 0 0 #FFFFFF, 30px 12px 0 0 #FFFFFF, 36px 12px 0 0 #FFFFFF, 42px 12px 0 0 #FFFFFF, 48px 12px 0 0 #BCAAA4,
    6px 18px 0 0 #BCAAA4, 12px 18px 0 0 #FFFFFF, 18px 18px 0 0 #000000, 24px 18px 0 0 #FFFFFF, 30px 18px 0 0 #FFFFFF, 36px 18px 0 0 #000000, 42px 18px 0 0 #FFFFFF, 48px 18px 0 0 #FFFFFF, 54px 18px 0 0 #BCAAA4,
    6px 24px 0 0 #BCAAA4, 12px 24px 0 0 #F48FB1, 18px 24px 0 0 #FFFFFF, 24px 24px 0 0 #000000, 30px 24px 0 0 #FFB74D, 36px 24px 0 0 #000000, 42px 24px 0 0 #FFFFFF, 48px 24px 0 0 #F48FB1, 54px 24px 0 0 #BCAAA4,
    6px 30px 0 0 #BCAAA4, 12px 30px 0 0 #FFFFFF, 18px 30px 0 0 #FFFFFF, 24px 30px 0 0 #FFFFFF, 30px 30px 0 0 #FFFFFF, 36px 30px 0 0 #FFFFFF, 42px 30px 0 0 #FFFFFF, 48px 30px 0 0 #FFFFFF, 54px 30px 0 0 #BCAAA4,
    12px 36px 0 0 #BCAAA4, 18px 36px 0 0 #FFFFFF, 24px 36px 0 0 #FFFFFF, 30px 36px 0 0 #FFFFFF, 36px 36px 0 0 #FFFFFF, 42px 36px 0 0 #FFFFFF, 48px 36px 0 0 #BCAAA4,
    18px 42px 0 0 #BCAAA4, 24px 42px 0 0 #BCAAA4, 30px 42px 0 0 #BCAAA4, 36px 42px 0 0 #BCAAA4, 42px 42px 0 0 #BCAAA4;`;

const newCuteSad = `  --cute-sad:
    24px 6px 0 0 #BCAAA4, 30px 6px 0 0 #BCAAA4, 36px 6px 0 0 #BCAAA4,
    18px 12px 0 0 #BCAAA4, 24px 12px 0 0 #FFFFFF, 30px 12px 0 0 #FFFFFF, 36px 12px 0 0 #FFFFFF, 42px 12px 0 0 #BCAAA4,
    12px 18px 0 0 #BCAAA4, 18px 18px 0 0 #FFFFFF, 24px 18px 0 0 #FFFFFF, 30px 18px 0 0 #FFFFFF, 36px 18px 0 0 #FFFFFF, 42px 18px 0 0 #FFFFFF, 48px 18px 0 0 #BCAAA4,
    6px 24px 0 0 #BCAAA4, 12px 24px 0 0 #FFFFFF, 18px 24px 0 0 #000000, 24px 24px 0 0 #FFFFFF, 30px 24px 0 0 #FFFFFF, 36px 24px 0 0 #FFFFFF, 42px 24px 0 0 #000000, 48px 24px 0 0 #FFFFFF, 54px 24px 0 0 #BCAAA4,
    6px 30px 0 0 #BCAAA4, 12px 30px 0 0 #F48FB1, 18px 30px 0 0 #000000, 24px 30px 0 0 #4FC3F7, 30px 30px 0 0 #FFB74D, 36px 30px 0 0 #4FC3F7, 42px 30px 0 0 #000000, 48px 30px 0 0 #F48FB1, 54px 30px 0 0 #BCAAA4,
    6px 36px 0 0 #BCAAA4, 12px 36px 0 0 #FFFFFF, 18px 36px 0 0 #FFFFFF, 24px 36px 0 0 #4FC3F7, 30px 36px 0 0 #FFFFFF, 36px 36px 0 0 #4FC3F7, 42px 36px 0 0 #FFFFFF, 48px 36px 0 0 #FFFFFF, 54px 36px 0 0 #BCAAA4,
    12px 42px 0 0 #BCAAA4, 18px 42px 0 0 #FFFFFF, 24px 42px 0 0 #FFFFFF, 30px 42px 0 0 #FFFFFF, 36px 42px 0 0 #FFFFFF, 42px 42px 0 0 #FFFFFF, 48px 42px 0 0 #BCAAA4,
    18px 48px 0 0 #BCAAA4, 24px 48px 0 0 #BCAAA4, 30px 48px 0 0 #BCAAA4, 36px 48px 0 0 #BCAAA4, 42px 48px 0 0 #BCAAA4;`;

// Replace the old variables with the new ones. 
// We use a regex to match from the beginning of the variable to the semicolon
let updatedContent = content.replace(/--cute-idle:[\s\S]*?;/, newCuteIdle);
updatedContent = updatedContent.replace(/--cute-blink:[\s\S]*?;/, newCuteBlink);
updatedContent = updatedContent.replace(/--cute-happy:[\s\S]*?;/, newCuteHappy);
updatedContent = updatedContent.replace(/--cute-sad:[\s\S]*?;/, newCuteSad);

fs.writeFileSync('index.css', updatedContent);
console.log('Successfully updated index.css with new pixel art!');
