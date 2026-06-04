const fs = require('fs');
let content = fs.readFileSync('./frontend/src/data/questions_n2_kanji_vol1.js', 'utf8');

content = content.replace(/"in the way",\s*"helpful",/g, '"bothersome",\n            "helpful",');
content = content.replace(/"english": \[\s*"in the way",\s*"bother"\s*\]/g, '"english": [\n            "bothersome",\n            "in the way",\n            "bother"\n        ]');

fs.writeFileSync('./frontend/src/data/questions_n2_kanji_vol1.js', content);
console.log("Fixed jama");
