const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../frontend/src/components/QuizView.js');
let content = fs.readFileSync(filePath, 'utf8');

// Normalize line endings to LF before search
content = content.replace(/\r\n/g, '\n');

// Find the cleanExpText function block using regex and replace it with the dynamic masking version!
const pattern = /const cleanExpText = \(text\) => \{\n\s*if \(!text\) return '';[\s\S]*?return clean\.trim\(\);\n\s*\};/;

if (pattern.test(content)) {
    const replacement = `const cleanExpText = (text) => {
                                                             if (!text) return '';
                                                             let clean = text;
                                                             clean = clean.replace(/正しい(選択肢|オプション|答え)は[^「『]*?[「『].+?[」』]です。?\\s*/g, '');
                                                             clean = clean.replace(/正しい(選択肢|オプション|答え)は\\s*\\d+\\s*です。?\\s*/g, '');
                                                             clean = clean.replace(/正しい(選択肢|オプション|答え)は\\s*\\d+、\\s*[「『].+?[」』]\\s*/g, '');
                                                             clean = clean.replace(/正解は[^「『]*?[「『].+?[」』]です。?\\s*/g, '');
                                                             clean = clean.replace(/正解は\\s*\\d+\\s*です。?\\s*/g, '');
                                                             clean = clean.replace(/正解は\\s*\\d+\\s*番の[^「『]*?[「『].+?[」』](である理由)?。?\\s*/g, '');
                                                             clean = clean.replace(/正解は\\s*\\d+\\s*番\\s*(です|)?。?\\s*/g, '');
                                                             clean = clean.replace(/The correct (option|choice|answer) is\\s*(\\*\\*|['"])(.+?)\\2\\.?\\s*/gi, '');
                                                             clean = clean.replace(/The correct (option|choice|answer) is\\s+[\\d\\w]+\\s+of\\s*(\\*\\*|['"])(.+?)\\2\\.?\\s*/gi, '');
                                                             clean = clean.replace(/The correct (option|choice|answer) is\\s+[\\d\\w]+\\.?\\s*/gi, '');
                                                             clean = clean.replace(/(###\\s*)?Why the Correct Answer is\\s+[^\\n]+/gi, '');
                                                             clean = clean.replace(/(###\\s*)?Correct Answer:\\s*[^\\n]+/gi, '');
                                                             clean = clean.replace(/^,\\s*(which|that)?\\s*(means|is|refers to)\\s*/gi, '');
                                                             clean = clean.replace(/^[、，,。．.\\s\\-\\:\#]+/g, '');
                                                             clean = clean.replace(/^[a-z]/, (m) => m.toUpperCase());

                                                             // Dynamic Correct Answer Masking
                                                             try {
                                                                 const maskWords = new Set();
                                                                 const targetText = getTargetText(question);
                                                                 if (typeof targetText === 'string') maskWords.add(targetText);
                                                                 
                                                                 if (typeof question.correct === 'string') maskWords.add(question.correct);
                                                                 if (typeof question.answer === 'string') maskWords.add(question.answer);
                                                                 if (typeof question.correctAnswer === 'string') maskWords.add(question.correctAnswer);

                                                                 const addArrOrStr = (val) => {
                                                                     if (Array.isArray(val)) {
                                                                         val.forEach(v => { if (typeof v === 'string') maskWords.add(v); });
                                                                     } else if (typeof val === 'string') {
                                                                         maskWords.add(val);
                                                                     }
                                                                 };
                                                                 addArrOrStr(question.english);
                                                                 addArrOrStr(question.hiragana);
                                                                 addArrOrStr(question.kanji);

                                                                 if (Array.isArray(question.options)) {
                                                                     const idx = parseInt(question.correct || question.correctAnswerIndex || question.answer);
                                                                     if (!isNaN(idx)) {
                                                                         if (idx >= 0 && idx < question.options.length) maskWords.add(question.options[idx]);
                                                                         if (idx - 1 >= 0 && idx - 1 < question.options.length) maskWords.add(question.options[idx - 1]);
                                                                     }
                                                                 }

                                                                 const correctAnswers = Array.from(maskWords)
                                                                     .filter(w => typeof w === 'string' && w.trim().length > 1)
                                                                     .map(w => w.trim());
                                                                 
                                                                 correctAnswers.sort((a, b) => b.length - a.length);
                                                                 correctAnswers.forEach(word => {
                                                                     const escaped = word.replace(/[-\\/\\\\^$*+?.()|[\\]{}]/g, '\\\\$&');
                                                                     const regex = new RegExp(escaped, 'gi');
                                                                     clean = clean.replace(regex, '[???]');
                                                                 });
                                                             } catch (e) {}

                                                             return clean.trim();
                                                         };`;
    content = content.replace(pattern, () => replacement);
    fs.writeFileSync(filePath, content, 'utf8');
    console.log("✅ Successfully patched QuizView.js with Dynamic Correct Answer Masking!");
} else {
    console.log("❌ Target regex pattern NOT matched in QuizView.js!");
}
