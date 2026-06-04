import fs from 'fs';
import { questionsN3Reading1, questionsN3Reading2 } from './frontend/src/data/questions_n3_reading.js';
const allReadingQuestions = [...questionsN3Reading1, ...questionsN3Reading2];
fs.writeFileSync('n3_reading.json', JSON.stringify(allReadingQuestions, null, 2));
console.log("Reading JSON dump complete!");
