import fs from 'fs';

const content = fs.readFileSync('frontend/src/data/questions_n4_honorifics.js', 'utf-8');
const arrayText = content.substring(content.indexOf('['), content.lastIndexOf(']') + 1);
let questions = [];
try {
  questions = new Function('return ' + arrayText)();
} catch(e) {
  console.log("Parse error", e);
  process.exit(1);
}

let hasError = false;
questions.forEach(q => {
  if (q.type !== 'syntax') return;

  if (q.choices.length !== 4) {
    console.log(`Error [${q.id}]: Choices length is ${q.choices.length}, should be 4.`);
    hasError = true;
  }

  const displayParts = q.display.split(' ');
  const starIndex = displayParts.findIndex(p => p.includes('★'));
  if (starIndex === -1) {
    console.log(`Error [${q.id}]: No star (★) found in display string.`);
    hasError = true;
  }

  let answerFoundInChoices = false;
  q.answers.forEach(ans => {
    const cleanAns = ans.replace(/\(.*?\)/g, '').replace(/（.*?）/g, '');
    q.choices.forEach(choice => {
       const cleanChoice = choice.replace(/\(.*?\)/g, '').replace(/（.*?）/g, '');
       if (cleanChoice.includes(cleanAns) || cleanAns.includes(cleanChoice)) {
         answerFoundInChoices = true;
       }
    });
  });
  
  if (!answerFoundInChoices) {
    console.log(`Warning [${q.id}]: None of the answers [${q.answers.join(', ')}] seem to match any choices [${q.choices.join(', ')}].`);
  }
});

if (!hasError) {
  console.log("Validation complete: No structural bad questions in honorifics.");
}
