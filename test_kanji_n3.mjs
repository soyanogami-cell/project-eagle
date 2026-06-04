import { n3_s_1 } from './frontend/src/data/questions_n3_syntax_1.js';
import { n3_s_2 } from './frontend/src/data/questions_n3_syntax_2.js';

const all_n3 = [...n3_s_1, ...n3_s_2];
const kanjiRegex = /[\u4e00-\u9faf]/;

let issueHiragana = 0;
let issueChoices = 0;

for (const q of all_n3) {
    if (kanjiRegex.test(q.hiragana)) {
        console.log(`[HIRAGANA KANJI] ID: ${q.id} -> ${q.hiragana}`);
        issueHiragana++;
    }
    
    // check choices
    let choiceHasKanji = false;
    for (const c of q.choices) {
        if (kanjiRegex.test(c)) {
            choiceHasKanji = true;
        }
    }
    if (choiceHasKanji) issueChoices++;
}

console.log(`Hiragana Kanji Issues: ${issueHiragana}`);
console.log(`Choices with Kanji: ${issueChoices}/${all_n3.length}`);
