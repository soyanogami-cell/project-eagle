const fs = require('fs');
const content = fs.readFileSync('/Users/soyanogami/Desktop/project-eagle/frontend/src/data/questions_jlpt_n1.js', 'utf8');
const lines = content.split('\n');
for(let i=369; i<=374; i++) {
  console.log(`Line ${i}:`, lines[i]);
  let hex = '';
  for(let j=0; j<lines[i].length; j++) {
    hex += lines[i].charCodeAt(j).toString(16) + ' ';
  }
  console.log(`Hex: ${hex}`);
}
