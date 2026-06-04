import fs from 'fs';

const p = 'frontend/src/data/questions_n3_business_honorifics.js';
const c = fs.readFileSync(p, 'utf-8');
const arrayStr = c.substring(c.indexOf('['), c.lastIndexOf(']') + 1);

let data;
try {
  data = eval(arrayStr);
} catch(e) {
  console.error("Syntax near eval:", e);
  process.exit(1);
}

const followups = [];
const base = [];

data.forEach((q) => {
  const newQ = { ...q, distractors: { ...q.distractors } };
  for (const [key, dist] of Object.entries(newQ.distractors || {})) {
    if (dist.followUpQuestion) {
      followups.push(dist.followUpQuestion);
      // Replace with ID
      newQ.distractors[key] = {
        ...dist,
        followUpQuestionId: dist.followUpQuestion.id
      };
      delete newQ.distractors[key].followUpQuestion;
    }
  }
  base.push(newQ);
});

// Format output
function formatJS(obj) {
  let s = JSON.stringify(obj, null, 4);
  // remove quotes from keys where possible
  s = s.replace(/"([a-zA-Z0-9_]+)":/g, '$1:');
  return s;
}

const outStr = `export const questions_n3_business_honorifics = ${formatJS(base)};

export const questions_n3_business_honorifics_followup = ${formatJS(followups)};
`;

fs.writeFileSync('frontend/src/data/questions_n3_business_honorifics_split.js', outStr, 'utf-8');
console.log(`Split completed. Base: ${base.length}, Followups: ${followups.length}`);
