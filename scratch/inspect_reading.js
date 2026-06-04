const fs = require('fs');
const path = require('path');

function loadEsModule(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/export const /g, 'global.');
  eval(content);
}

const basePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)';
const files = {
  questions_n3_reading: path.join(basePath, 'frontend/src/data/questions_n3_reading.js'),
  questions_n3_reading_short: path.join(basePath, 'frontend/src/data/questions_n3_reading_short.js'),
  questions_n3_reading_mid: path.join(basePath, 'frontend/src/data/questions_n3_reading_mid.js'),
  questions_n3_reading_long: path.join(basePath, 'frontend/src/data/questions_n3_reading_long.js'),
  questions_n3_reading_info: path.join(basePath, 'frontend/src/data/questions_n3_reading_info.js'),
  mock1_reading: path.join(basePath, 'frontend/src/data/courses/jlpt_n3/mock1_reading.js')
};

for (const [key, filePath] of Object.entries(files)) {
  loadEsModule(filePath);
}

const allArrays = {
  questions_n3_reading: global.questionsN3Reading1,
  questions_n3_reading_short: global.n3_reading_short,
  questions_n3_reading_mid: global.n3_reading_mid,
  questions_n3_reading_long: global.n3_reading_long,
  questions_n3_reading_info: global.n3_reading_info,
  mock1_reading: global.n3_mock1_reading
};

for (const [name, arr] of Object.entries(allArrays)) {
  console.log(`\n--- ${name} ---`);
  let missing = 0;
  let stringEx = 0;
  let objectEx = 0;
  let invalidEx = 0;
  
  arr.forEach(q => {
    if (!q.explanation) {
      missing++;
    } else if (typeof q.explanation === 'string') {
      stringEx++;
    } else if (typeof q.explanation === 'object') {
      if (q.explanation.en && q.explanation.ja) {
        objectEx++;
      } else {
        invalidEx++;
      }
    } else {
      invalidEx++;
    }
  });
  
  console.log(`Total: ${arr.length}`);
  console.log(`Missing explanation: ${missing}`);
  console.log(`String explanation: ${stringEx}`);
  console.log(`Valid object explanation: ${objectEx}`);
  console.log(`Invalid explanation: ${invalidEx}`);
}
