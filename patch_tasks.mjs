import fs from 'fs';

const filePath = './frontend/src/data/questions_n5_syntax.js';
let content = fs.readFileSync(filePath, 'utf8');

// Patch syn_93
content = content.replace(
    /("id":\s*"syn_93"[\s\S]*?"english":\s*\[?\s*)"I bought a new blue shirt and black shoes yesterday\.\s*\[Syntax\]"(\s*\]?[\s\S]*?"choices":\s*\[\s*)"あたらしい",\s*"あおい",\s*"シャツ",\s*"を"(\s*\][\s\S]*?"answers":\s*\[\s*)"シャツ"(\s*\][\s\S]*?"hiragana":\s*)"きのう わたしは くろい くつと、あたらしい あおい シャツ を かいました。"/,
    `$1"I bought black shoes and a very expensive shirt yesterday. [Syntax]"$2"とても", "たかい", "シャツ", "を"$3"シャツ"$4"きのう わたしは くろい くつと、とても たかい シャツ を かいました。"`
);

// Patch syn_94
content = content.replace(
    /("id":\s*"syn_94"[\s\S]*?"english":\s*\[?\s*)"I didn't watch that TV show last night because I was busy\.\s*\[Syntax\]"(\s*\]?[\s\S]*?"choices":\s*\[\s*)"いつもの",\s*"あの",\s*"テレビ",\s*"を"(\s*\][\s\S]*?"answers":\s*\[\s*)"テレビ"(\s*\][\s\S]*?"hiragana":\s*)"ゆうべ わたしは いそがしかったので、いつもの あの テレビ を みませんでした。"/,
    `$1"I didn't watch Japanese TV last night because I was busy. [Syntax]"$2"にほんご", "の", "テレビ", "を"$3"テレビ"$4"ゆうべ わたしは いそがしかったので、にほんご の テレビ を みませんでした。"`
);

fs.writeFileSync(filePath, content, 'utf8');
console.log("Patched syn_93 and syn_94 in questions_n5_syntax.js");
