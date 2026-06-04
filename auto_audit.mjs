import fs from 'fs';

const files = [
    './frontend/src/data/questions_n2_kanji_vol1.js',
    './frontend/src/data/questions_n2_kanji_vol2.js',
    './frontend/src/data/questions_n2_kanji_vol3.js',
    './frontend/src/data/questions_n2_kanji_vol4.js'
];

let allQuestions = [];
for (const file of files) {
    const raw = fs.readFileSync(file, 'utf8');
    const match = raw.match(/export const \w+\s*=\s*(\[.*\]);/s);
    if (match) {
        allQuestions = allQuestions.concat(JSON.parse(match[1]));
    }
}

// Suspicious patterns
const suspicious = [];

allQuestions.forEach(q => {
    let reasons = [];
    
    const eng = q.english[0];
    
    // 1. Phrasal translations (contains more than 2 spaces) that are not nouns
    // Many nouns have "action of..." but let's just find anything long.
    if ((eng.match(/ /g) || []).length >= 2) {
        reasons.push("Long phrasal translation: " + eng);
    }
    
    // 2. Unbalanced distractors (e.g. one string is much longer than others)
    const options = q.meaning_options || [];
    if (options.length === 4) {
        const lengths = options.map(o => o.length);
        const max = Math.max(...lengths);
        const min = Math.min(...lengths);
        if (max > 25 && min < 10) {
            reasons.push("Unbalanced distractors: " + options.join(' | '));
        }
    }
    
    // 3. Known dangerously close synonyms (hardcoded heuristics)
    // - frequent vs constant
    // - error vs mistake
    // - purpose vs gist
    const engWords = new Set(eng.toLowerCase().split(/\s+/));
    const distractorWords = new Set(options.slice(1).join(' ').toLowerCase().split(/\s+/));
    
    // VERY primitive synonym check
    const badPairs = [
        ['frequent', 'constant'],
        ['error', 'mistake'],
        ['illusion', 'hallucination'],
        ['purpose', 'meaning'],
        ['measure', 'treatment'],
        ['rule', 'regulation'],
        ['steady', 'certain'],
        ['result', 'outcome'],
        ['reason', 'cause']
    ];
    
    const combinedStr = [eng, ...options.slice(1)].join(' ').toLowerCase();
    for (const [w1, w2] of badPairs) {
        if (combinedStr.includes(w1) && combinedStr.includes(w2)) {
            reasons.push(`Possible synonym overlap: ${w1} vs ${w2}`);
        }
    }

    if (reasons.length > 0) {
        suspicious.push({ id: q.id, word: q.kanji[0], reasons });
    }
});

console.log(`Found ${suspicious.length} suspicious questions out of ${allQuestions.length}:`);
console.log(JSON.stringify(suspicious, null, 2));
