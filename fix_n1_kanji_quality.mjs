import fs from 'fs';

// Load all N1 kanji data
const files = [];
for (let i = 1; i <= 10; i++) {
    files.push(`./frontend/src/data/questions_n1_kanji_vol${i}.js`);
}

let allQuestions = [];
for (const file of files) {
    let content = fs.readFileSync(file, 'utf8');
    content = content.substring(content.indexOf('['));
    content = content.substring(0, content.lastIndexOf(']') + 1);
    try {
        const parsed = eval(content);
        allQuestions.push(...parsed);
    } catch (e) {
        console.error("❌ Error parsing", file, e.message);
    }
}

console.log(`📊 Loaded ${allQuestions.length} questions`);

// Load N2 kanji for overlap removal
const n2Files = [
    './frontend/src/data/questions_n2_kanji_vol1.js',
    './frontend/src/data/questions_n2_kanji_vol2.js',
    './frontend/src/data/questions_n2_kanji_vol3.js',
    './frontend/src/data/questions_n2_kanji_vol4.js'
];
const n2Kanji = new Set();
for (const file of n2Files) {
    try {
        let content = fs.readFileSync(file, 'utf8');
        content = content.substring(content.indexOf('['));
        content = content.substring(0, content.lastIndexOf(']') + 1);
        const parsed = eval(content);
        for (const q of parsed) {
            const k = Array.isArray(q.kanji) ? q.kanji[0] : q.kanji;
            n2Kanji.add(k);
        }
    } catch (e) { /* skip */ }
}

let fixCount = 0;

// =========================================================
// FIX 1: Normalize kanji/hiragana to array format
// =========================================================
for (const q of allQuestions) {
    if (typeof q.kanji === 'string') {
        q.kanji = [q.kanji];
        fixCount++;
    }
    if (typeof q.hiragana === 'string') {
        q.hiragana = [q.hiragana];
        fixCount++;
    }
}
console.log(`✅ Fix 1: Normalized kanji/hiragana to array format`);

// =========================================================
// FIX 2: Fix duplicate reading options (correct answer appearing multiple times)
// =========================================================
for (const q of allQuestions) {
    if (!q.reading_options || q.reading_options.length === 0) continue;
    
    const correct = q.reading_options[0];
    const seen = new Set([correct]);
    const fixed = [correct];
    
    for (let i = 1; i < q.reading_options.length; i++) {
        if (!seen.has(q.reading_options[i])) {
            seen.add(q.reading_options[i]);
            fixed.push(q.reading_options[i]);
        }
    }
    
    // Pad to 4 if needed with plausible alternatives
    while (fixed.length < 4) {
        // Generate a plausible wrong reading by modifying the correct one
        const modifications = [
            correct.replace(/し/g, 'じ'),
            correct.replace(/か/g, 'が'),
            correct.replace(/た/g, 'だ'),
            correct + 'う',
            correct.slice(0, -1) + 'い',
            correct.replace(/く/g, 'ぐ'),
            correct.replace(/ちょう/g, 'ちゅう'),
            correct.replace(/とう/g, 'どう'),
        ];
        for (const mod of modifications) {
            if (mod !== correct && !seen.has(mod) && fixed.length < 4) {
                seen.add(mod);
                fixed.push(mod);
            }
        }
        if (fixed.length < 4) {
            // Last resort: add a random suffix
            const fallback = correct + ['き', 'つ', 'ん', 'め'][fixed.length - 1];
            if (!seen.has(fallback)) {
                seen.add(fallback);
                fixed.push(fallback);
            } else {
                fixed.push(correct + 'ー');
            }
        }
    }
    
    // Trim to 4
    if (fixed.length > 4) {
        fixed.length = 4;
    }
    
    if (JSON.stringify(q.reading_options) !== JSON.stringify(fixed)) {
        q.reading_options = fixed;
        fixCount++;
    }
}
console.log(`✅ Fix 2: Fixed duplicate reading options`);

// =========================================================
// FIX 3: Fix meaning options count (trim to 4 or pad)
// =========================================================
for (const q of allQuestions) {
    if (!q.meaning_options) continue;
    
    if (q.meaning_options.length > 4) {
        q.meaning_options = q.meaning_options.slice(0, 4);
        fixCount++;
    }
}
console.log(`✅ Fix 3: Normalized meaning options to 4`);

// =========================================================
// FIX 4: Remove duplicate kanji (keep first occurrence)
// =========================================================
const kanjiSeen = new Set();
const deduped = [];
let removedDupes = 0;

for (const q of allQuestions) {
    const k = q.kanji[0];
    if (kanjiSeen.has(k)) {
        removedDupes++;
        continue;
    }
    kanjiSeen.add(k);
    deduped.push(q);
}
allQuestions = deduped;
console.log(`✅ Fix 4: Removed ${removedDupes} duplicate kanji`);

// =========================================================
// FIX 5: Remove N2 overlap
// =========================================================
const beforeN2 = allQuestions.length;
allQuestions = allQuestions.filter(q => {
    const k = q.kanji[0];
    return !n2Kanji.has(k);
});
const removedN2 = beforeN2 - allQuestions.length;
console.log(`✅ Fix 5: Removed ${removedN2} N2 overlapping kanji`);

// =========================================================
// FIX 6: Fix hiragana mismatch with reading_options[0]
// =========================================================
for (const q of allQuestions) {
    if (!q.reading_options || !q.hiragana) continue;
    // Normalize hiragana (remove dots, katakana, etc.)
    const cleanHiragana = q.hiragana[0].replace(/[.・]/g, '').replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
    if (q.reading_options[0] !== q.hiragana[0] && q.reading_options[0] === cleanHiragana) {
        q.hiragana[0] = cleanHiragana;
        fixCount++;
    }
}
console.log(`✅ Fix 6: Fixed hiragana format mismatches`);

// =========================================================
// Re-assign IDs and write volumes
// =========================================================
for (let i = 0; i < allQuestions.length; i++) {
    allQuestions[i].id = `n1_k_${String(i+1).padStart(4, '0')}`;
    allQuestions[i].tags = ["n1", "kanji", "advanced"];
    // Remove internal tracking fields
    delete allQuestions[i]._file;
    delete allQuestions[i]._idx;
}

console.log(`\n📊 Final count after fixes: ${allQuestions.length} unique questions`);
console.log(`🔧 Total fixes applied: ${fixCount + removedDupes + removedN2}\n`);

// Write to volumes
for (let v = 1; v <= 10; v++) {
    const start = (v - 1) * 100;
    const end = v * 100;
    const volData = allQuestions.slice(start, end);
    if (volData.length > 0) {
        const content = `// Auto-generated N1 Kanji Vol\nexport const n1_kanji_vol${v} = ${JSON.stringify(volData, null, 4)};\n`;
        fs.writeFileSync(`./frontend/src/data/questions_n1_kanji_vol${v}.js`, content, 'utf8');
        console.log(`💾 Saved vol${v}: ${volData.length} items`);
    }
}

// Also update the temp cache
fs.writeFileSync('./tmp_n1_kanji_raw.json', JSON.stringify(allQuestions, null, 2), 'utf8');

console.log(`\n✨ Quality fix complete!`);
