// Check N2 Kanji exampleSentences for issues:
// 1. Kanji from the question not appearing in the example sentence
// 2. Missing okurigana (e.g. 豊な instead of 豊かな)
// 3. Empty or missing exampleSentence/exampleTranslation

import { n2_kanji_vol1 } from './frontend/src/data/questions_n2_kanji_vol1.js';
import { n2_kanji_vol2 } from './frontend/src/data/questions_n2_kanji_vol2.js';
import { n2_kanji_vol3 } from './frontend/src/data/questions_n2_kanji_vol3.js';
import { n2_kanji_vol4 } from './frontend/src/data/questions_n2_kanji_vol4.js';

const allQuestions = [
    ...n2_kanji_vol1.map((q, i) => ({ ...q, source: 'vol1', index: i })),
    ...n2_kanji_vol2.map((q, i) => ({ ...q, source: 'vol2', index: i })),
    ...n2_kanji_vol3.map((q, i) => ({ ...q, source: 'vol3', index: i })),
    ...n2_kanji_vol4.map((q, i) => ({ ...q, source: 'vol4', index: i })),
];

console.log(`\n=== N2 Kanji Example Sentence Quality Check ===`);
console.log(`Total questions: ${allQuestions.length}\n`);

let issueCount = 0;

// --- CHECK 1: Missing or empty exampleSentence / exampleTranslation ---
console.log(`--- CHECK 1: Missing exampleSentence or exampleTranslation ---`);
allQuestions.forEach(q => {
    const kanji = Array.isArray(q.kanji) ? q.kanji[0] : q.kanji;
    if (!q.exampleSentence || q.exampleSentence.trim() === '') {
        console.log(`  ❌ [${q.source}] ${q.id} (${kanji}): MISSING exampleSentence`);
        issueCount++;
    }
    if (!q.exampleTranslation || q.exampleTranslation.trim() === '') {
        console.log(`  ❌ [${q.source}] ${q.id} (${kanji}): MISSING exampleTranslation`);
        issueCount++;
    }
});

// --- CHECK 2: Kanji not found in exampleSentence ---
console.log(`\n--- CHECK 2: Kanji not found in exampleSentence ---`);
allQuestions.forEach(q => {
    const kanji = Array.isArray(q.kanji) ? q.kanji[0] : q.kanji;
    if (!q.exampleSentence) return;
    
    // Strip trailing okurigana for the check (e.g. 豊かな → check for 豊)
    // But also check for the full kanji word
    const kanjiBase = kanji.replace(/[ぁ-ん]+$/, ''); // strip trailing hiragana
    
    if (!q.exampleSentence.includes(kanji) && !q.exampleSentence.includes(kanjiBase)) {
        console.log(`  ⚠️  [${q.source}] ${q.id}: Kanji "${kanji}" (base: "${kanjiBase}") NOT found in sentence: "${q.exampleSentence}"`);
        issueCount++;
    }
});

// --- CHECK 3: Kanji with okurigana - check if okurigana is preserved in sentence ---
console.log(`\n--- CHECK 3: Okurigana consistency (kanji has hiragana suffix but sentence might be missing it) ---`);
allQuestions.forEach(q => {
    const kanji = Array.isArray(q.kanji) ? q.kanji[0] : q.kanji;
    if (!q.exampleSentence) return;
    
    // Check if kanji entry has trailing hiragana (okurigana pattern)
    const okuriganaMatch = kanji.match(/^(.+?)([ぁ-ん]+)$/);
    if (okuriganaMatch) {
        const kanjiPart = okuriganaMatch[1]; // e.g. 豊
        const okurigana = okuriganaMatch[2]; // e.g. かな
        
        // Check if the kanji base appears in the sentence WITHOUT the expected okurigana
        // Find all occurrences of kanjiPart in the sentence
        let idx = 0;
        let foundCorrect = false;
        let foundBroken = false;
        
        while (idx < q.exampleSentence.length) {
            const pos = q.exampleSentence.indexOf(kanjiPart, idx);
            if (pos === -1) break;
            
            const afterKanji = q.exampleSentence.substring(pos + kanjiPart.length);
            
            // Check if okurigana follows
            if (afterKanji.startsWith(okurigana)) {
                foundCorrect = true;
            } else {
                // The kanji appears but okurigana is different/missing
                const nextChars = afterKanji.substring(0, okurigana.length + 2);
                foundBroken = true;
            }
            idx = pos + 1;
        }
        
        if (foundBroken && !foundCorrect) {
            const sentenceSnippet = q.exampleSentence;
            console.log(`  🔴 [${q.source}] ${q.id}: Kanji "${kanji}" (漢字部: "${kanjiPart}", 送り仮名: "${okurigana}") — sentence may have wrong okurigana: "${sentenceSnippet}"`);
            issueCount++;
        }
    }
});

// --- CHECK 4: Duplicate exampleSentences ---
console.log(`\n--- CHECK 4: Duplicate exampleSentences ---`);
const sentenceMap = {};
allQuestions.forEach(q => {
    if (!q.exampleSentence) return;
    if (!sentenceMap[q.exampleSentence]) sentenceMap[q.exampleSentence] = [];
    sentenceMap[q.exampleSentence].push(q.id);
});
Object.entries(sentenceMap).forEach(([sentence, ids]) => {
    if (ids.length > 1) {
        console.log(`  ⚠️  Duplicate sentence: "${sentence}" → used by: ${ids.join(', ')}`);
        issueCount++;
    }
});

// --- CHECK 5: Reading options don't include correct answer ---
console.log(`\n--- CHECK 5: Correct reading not in reading_options ---`);
allQuestions.forEach(q => {
    const hiragana = Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana;
    if (q.reading_options && !q.reading_options.includes(hiragana)) {
        const kanji = Array.isArray(q.kanji) ? q.kanji[0] : q.kanji;
        console.log(`  ❌ [${q.source}] ${q.id} (${kanji}): Correct reading "${hiragana}" NOT in options: [${q.reading_options.join(', ')}]`);
        issueCount++;
    }
});

// --- CHECK 6: Meaning options don't include correct answer ---
console.log(`\n--- CHECK 6: Correct meaning not in meaning_options ---`);
allQuestions.forEach(q => {
    const english = Array.isArray(q.english) ? q.english[0] : q.english;
    if (q.meaning_options && !q.meaning_options.includes(english)) {
        const kanji = Array.isArray(q.kanji) ? q.kanji[0] : q.kanji;
        console.log(`  ❌ [${q.source}] ${q.id} (${kanji}): Correct meaning "${english}" NOT in options: [${q.meaning_options.join(', ')}]`);
        issueCount++;
    }
});

console.log(`\n========================================`);
console.log(`Total issues found: ${issueCount}`);
console.log(`========================================\n`);
