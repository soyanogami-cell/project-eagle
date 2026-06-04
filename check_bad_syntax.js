import fs from 'fs';

const content = fs.readFileSync('frontend/src/data/questions_n4_syntax.js', 'utf-8');
const arrayText = content.substring(content.indexOf('['), content.lastIndexOf(']') + 1);
let questions = [];
try {
  questions = new Function('return ' + arrayText)();
} catch(e) {
  process.exit(1);
}

let suspiciousQuestions = [];
questions.forEach(q => {
  if (q.type !== 'syntax') return;

  // Check for duplicate particles or adverbs that could swap
  let parts = q.choices.map(c => c.replace(/\(.*?\)/g, '').replace(/（.*?）/g, ''));
  
  let particleCount = { 'に': 0, 'で': 0, 'を': 0, 'が': 0, 'は': 0 };
  parts.forEach(p => {
    if (p === 'に' || p.endsWith('に')) particleCount['に']++;
    if (p === 'で' || p.endsWith('で')) particleCount['で']++;
    if (p === 'を' || p.endsWith('を')) particleCount['を']++;
    if (p === 'が' || p.endsWith('が')) particleCount['が']++;
    if (p === 'は' || p.endsWith('は')) particleCount['は']++;
  });

  for (let key in particleCount) {
    if (particleCount[key] > 1) {
      suspiciousQuestions.push(`[${q.id}] Multiple '${key}': ${q.choices.join(', ')}`);
    }
  }
});

console.log("Suspicious Questions (Potential Swapping Traps):");
suspiciousQuestions.forEach(sq => console.log(sq));

