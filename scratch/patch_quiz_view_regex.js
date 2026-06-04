const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../frontend/src/components/QuizView.js');
let content = fs.readFileSync(filePath, 'utf8');

// Normalize line endings to LF before search
content = content.replace(/\r\n/g, '\n');

// Find the cleanExpText function block using regex
const pattern = /const cleanExpText = \(text\) => \{\n\s*if \(!text\) return '';[\s\S]*?return clean;\n\s*\};/;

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
                                                            clean = clean.replace(/^[、，,。．.\\s\\-\\:\\#]+/g, '');
                                                            clean = clean.replace(/^[a-z]/, (m) => m.toUpperCase());
                                                            return clean.trim();
                                                        };`;
    content = content.replace(pattern, replacement);
    fs.writeFileSync(filePath, content, 'utf8');
    console.log("✅ Successfully patched QuizView.js via regex pattern!");
} else {
    console.log("❌ Target regex pattern NOT matched in QuizView.js!");
}
