const fs = require('fs');
const data = fs.readFileSync('src/data/questions_n3_contextual_nouns.js', 'utf-8');

// Match all ruby_options array contents
let match;
let regex = /"ruby_options":\s*\[([\s\S]*?)\]/g;
let missing = [];

while ((match = regex.exec(data)) !== null) {
  let opts = match[1].split(',').map(s => s.trim().replace(/"/g, ''));
  for (let o of opts) {
    if (o && o.length > 0 && !o.includes('(')) {
      // Check if it contains kanji
      if (/[\u4e00-\u9faf]/.test(o)) {
         missing.push(o);
      }
    }
  }
}

console.log(Array.from(new Set(missing)));
