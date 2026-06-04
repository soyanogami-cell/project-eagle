import fs from 'fs';
const content = fs.readFileSync('frontend/src/data/questions_n3_business_honorifics.js', 'utf-8');
const arrayContent = content.replace('export const questions_n3_business_honorifics = ', '').replace(/;\s*$/, '');
try {
  const data = eval(arrayContent);
  console.log(`Successfully parsed array. Length: ${data.length}`);
} catch (e) {
  console.error("Syntax Error:", e);
}
