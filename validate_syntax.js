import fs from 'fs';

const content = fs.readFileSync('frontend/src/data/questions_n4_syntax.js', 'utf-8');
// Very hacky way to parse the exported array without a full parser
const arrayText = content.substring(content.indexOf('['), content.lastIndexOf(']') + 1);
let questions = [];
try {
  // Use Function to evaluate the array
  questions = new Function('return ' + arrayText)();
} catch(e) {
  console.log("Parse error", e);
  process.exit(1);
}

let hasError = false;
questions.forEach(q => {
  if (q.type !== 'syntax') return;

  // 1. Check choices length
  if (q.choices.length !== 4) {
    console.log(`Error [${q.id}]: Choices length is ${q.choices.length}, should be 4.`);
    console.log(`Choices: ${JSON.stringify(q.choices)}`);
    hasError = true;
  }

  // 2. Check star position
  const displayParts = q.display.split(' ');
  const starIndex = displayParts.findIndex(p => p.includes('★'));
  if (starIndex === -1) {
    console.log(`Error [${q.id}]: No star (★) found in display string.`);
    hasError = true;
  }
  
  // Find which slots are underscores
  const slots = displayParts.filter(p => p.includes('＿') || p.includes('★'));
  const actualStarIndex = slots.findIndex(p => p.includes('★'));

  // 3. Check if answer matches one of the choices (or at least one of the answers is a substring of a choice)
  // Usually, the correct answer text is exactly one of the choices, or very close (kanji/hiragana differences).
  let answerFoundInChoices = false;
  q.answers.forEach(ans => {
    // Remove ruby parenthesis for comparison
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
  console.log("Validation complete: No structural bad questions (number of choices, star position) found.");
}
