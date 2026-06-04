import fs from 'fs';
import { n3_listening_1, n3_listening_2 } from './frontend/src/data/questions_n3_listening.js';
const allQuestions = [...n3_listening_1, ...n3_listening_2];
fs.writeFileSync('n3_listening.json', JSON.stringify(allQuestions, null, 2));
console.log("JSON dump complete!");
