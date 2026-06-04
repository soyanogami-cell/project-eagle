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

const output = [];
for (const [fileKey, arr] of Object.entries(allArrays)) {
  arr.forEach(q => {
    output.push({
      id: q.id,
      file: fileKey,
      passage: q.passage,
      question: q.question,
      correct: q.answers ? q.answers[0] : (q.options ? q.options[0] : ''), // mock1 might have options
      wrong: q.wrong_answers || (q.options ? q.options.filter(o => o !== q.answers[0]) : []),
      english: q.english || '',
      originalExplanation: q.explanation || ''
    });
  });
}

fs.writeFileSync(path.join(basePath, 'scratch/extracted_questions.json'), JSON.stringify(output, null, 2), 'utf8');
console.log(`Extracted ${output.length} questions to scratch/extracted_questions.json`);
