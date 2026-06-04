import fs from 'fs';
import path from 'path';

// Import the module dynamically to avoid string parsing hell
const fileUrl = 'file://' + path.join(process.cwd(), 'src/data/questions_n3_business_honorifics.js');

async function run() {
  const mod = await import(fileUrl);
  const data = mod.n3_business_honorifics;

  const baseQuestions = [];
  const followupQuestions = [];

  data.forEach(q => {
    const newQ = { ...q };
    if (q.distractors) {
      newQ.distractors = { ...q.distractors };
      for (const [key, dist] of Object.entries(newQ.distractors)) {
        if (dist.followUpQuestion) {
          // Push follow-up to separate array
          followupQuestions.push(dist.followUpQuestion);
          // Only store ID on the base distractor
          newQ.distractors[key] = {
             ...dist,
             followUpQuestionId: dist.followUpQuestion.id
          };
          delete newQ.distractors[key].followUpQuestion;
        }
      }
    }
    baseQuestions.push(newQ);
  });

  console.log(`Parsed. Base: ${baseQuestions.length}, Followups: ${followupQuestions.length}`);

  function formatJS(obj) {
    let s = JSON.stringify(obj, null, 4);
    s = s.replace(/"([a-zA-Z0-9_]+)":/g, '$1:');
    return s;
  }

  const newFileContent = `// File split for Lv 5 and Lv 5.5

export const n3_business_honorifics = ${formatJS(baseQuestions)};

export const n3_business_honorifics_followup = ${formatJS(followupQuestions)};
`;

  const outFile = path.join(process.cwd(), 'src/data/questions_n3_business_honorifics_split.js');
  fs.writeFileSync(outFile, newFileContent, 'utf8');
  console.log("Written successfully to questions_n3_business_honorifics_split.js");
}

run();
