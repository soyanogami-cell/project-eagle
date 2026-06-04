const fs = require('fs');
const path = require('path');

const cssPath = path.join(__dirname, '../src/styles/pixel-eagles.css');
let cssContent = fs.readFileSync(cssPath, 'utf8');

// COLOR PALETTE
const c = {
    '.': null,
    'o': '#7A5B43', // Outline
    'b': '#DAB693', // Body
    'w': '#FFFFFF', // White Face
    'e': '#000000', // Eye
    'p': '#FF80AB', // Pink Blush
    'k': '#FF9800', // Beak
    'f': '#FF9800', // Feet
    'x': '#000000', // Blink Eye
    'h': '#000000', // Happy Eye
};

// 13x12 TRUE GRID from Original Image
const idleMap = [
    ". . . o o o o o o o . . .",
    ". . o b b b b b b b o . .",
    ". o b b w w w w w b b o .",
    "o b b w e e w e e w b b o",
    "o b b w w e w e w w b b o", // 5:e, 7:e
    "o p w w w k k k w w w p o",
    ". o b w w w k w w w b o .",
    ". o b b w w w w w b b o .",
    ". . o b b b b b b b o . .",
    ". . . o o o o o o o . . .",
    ". . . . f f . f f . . . .",
    ". . . f f f . f f f . . ." 
];

const blinkMap = [
    ". . . o o o o o o o . . .",
    ". . o b b b b b b b o . .",
    ". o b b w w w w w b b o .",
    "o b b w w w w w w w b b o",
    "o b b w x x w x x w b b o",
    "o p w w w k k k w w w p o",
    ". o b w w w k w w w b o .",
    ". o b b w w w w w b b o .",
    ". . o b b b b b b b o . .",
    ". . . o o o o o o o . . .",
    ". . . . f f . f f . . . .",
    ". . . f f f . f f f . . ." 
];

// Arches
const happyMap = [
    ". . . o o o o o o o . . .",
    ". . o b b b b b b b o . .",
    ". o b b w w w w w b b o .",
    "o b b w h h w h h w b b o",
    "o b b h w w w w w h b b o",
    "o p w w w k k k w w w p o",
    ". o b w w w k w w w b o .",
    ". o b b w w w w w b b o .",
    ". . o b b b b b b b o . .",
    ". . . o o o o o o o . . .",
    ". . . . f f . f f . . . .",
    ". . . f f f . f f f . . ." 
];

// Downward droop
const sadMap = [
    ". . . o o o o o o o . . .",
    ". . o b b b b b b b o . .",
    ". o b b w w w w w b b o .",
    "o b b w e e w e e w b b o",
    "o b b e w w w w w e b b o",
    "o p w w w k k k w w w p o",
    ". o b w w w k w w w b o .",
    ". o b b w w w w w b b o .",
    ". . o b b b b b b b o . .",
    ". . . o o o o o o o . . .",
    ". . . . f f . f f . . . .",
    ". . . f f f . f f f . . ." 
];

function generatePixels(map) {
    let px = [];
    for (let y = 0; y < map.length; y++) {
        const row = map[y].split(' ');
        for (let x = 0; x < row.length; x++) {
            const char = row[x];
            if (c[char]) {
                px.push({ x: x * 6, y: y * 6, color: c[char] });
            }
        }
    }
    return px;
}

function pxToString(pxArray) {
    return pxArray.map(p => `${p.x}px ${p.y}px 0 0 ${p.color}`).join(', ');
}

let babyIdleCss = pxToString(generatePixels(idleMap));
let babyBlinkCss = pxToString(generatePixels(blinkMap));
let babyHappyCss = pxToString(generatePixels(happyMap));
let babySadCss = pxToString(generatePixels(sadMap));

cssContent = cssContent.replace(/--baby-idle:\s*[^;]+;/, `--baby-idle:\n    ${babyIdleCss};`);
cssContent = cssContent.replace(/--baby-blink:\s*[^;]+;/, `--baby-blink:\n    ${babyBlinkCss};`);
cssContent = cssContent.replace(/--baby-happy:\s*[^;]+;/, `--baby-happy:\n    ${babyHappyCss};`);
cssContent = cssContent.replace(/--baby-sad:\s*[^;]+;/, `--baby-sad:\n    ${babySadCss};`);

fs.writeFileSync(cssPath, cssContent);
console.log("Successfully rebuilt PERFECT original BABY EAGLE with 13x12 proportions!");
