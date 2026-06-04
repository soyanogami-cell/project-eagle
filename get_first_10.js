const fs = require('fs');
let content = fs.readFileSync('./frontend/src/data/questions_n2_kanji_vol1.js', 'utf8');
const match = content.match(/export const n2_kanji_vol1 = (\[.*?\]);/s);
if (match) {
    const data = JSON.parse(match[1]);
    console.log(JSON.stringify(data.slice(0, 5), null, 2));
}
