import fs from 'fs';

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
        allQuestions.push(...parsed.map((q, idx) => ({ ...q, _file: file, _idx: idx })));
    } catch (e) {
        console.error("❌ Error parsing", file, e.message);
    }
}

console.log(`\n${'='.repeat(60)}`);
console.log(`  N1 KANJI DATA QUALITY AUDIT`);
console.log(`${'='.repeat(60)}`);
console.log(`📊 Loaded ${allQuestions.length} questions from ${files.length} volumes\n`);

// =========================================================
// 1. STRUCTURAL INTEGRITY CHECK
// =========================================================
console.log(`\n${'─'.repeat(40)}`);
console.log(`  1. STRUCTURAL INTEGRITY`);
console.log(`${'─'.repeat(40)}`);

const requiredFields = ['id', 'kanji', 'hiragana', 'english', 'reading_options', 'meaning_options', 'exampleSentence', 'exampleTranslation'];
const structuralErrors = [];

for (const q of allQuestions) {
    for (const field of requiredFields) {
        if (!q[field]) {
            structuralErrors.push({ id: q.id || 'UNKNOWN', field, file: q._file });
        }
    }
}

if (structuralErrors.length === 0) {
    console.log("✅ All questions have all required fields");
} else {
    console.log(`❌ ${structuralErrors.length} missing fields found:`);
    structuralErrors.forEach(e => console.log(`   ${e.id}: missing "${e.field}" in ${e.file}`));
}

// =========================================================
// 2. KANJI FORMAT CONSISTENCY
// =========================================================
console.log(`\n${'─'.repeat(40)}`);
console.log(`  2. FORMAT CONSISTENCY`);
console.log(`${'─'.repeat(40)}`);

let arrayKanji = 0, stringKanji = 0;
let arrayHiragana = 0, stringHiragana = 0;

for (const q of allQuestions) {
    if (Array.isArray(q.kanji)) arrayKanji++; else stringKanji++;
    if (Array.isArray(q.hiragana)) arrayHiragana++; else stringHiragana++;
}

console.log(`Kanji field:    ${arrayKanji} array / ${stringKanji} string`);
console.log(`Hiragana field: ${arrayHiragana} array / ${stringHiragana} string`);
if (stringKanji > 0 || stringHiragana > 0) {
    console.log("⚠️  Mixed formats detected — some kanji/hiragana are strings instead of arrays");
}

// =========================================================
// 3. DUPLICATE KANJI CHECK
// =========================================================
console.log(`\n${'─'.repeat(40)}`);
console.log(`  3. DUPLICATE KANJI`);
console.log(`${'─'.repeat(40)}`);

const kanjiMap = new Map();
const kanjiDupes = [];

for (const q of allQuestions) {
    const k = Array.isArray(q.kanji) ? q.kanji[0] : q.kanji;
    if (kanjiMap.has(k)) {
        kanjiDupes.push({ kanji: k, ids: [kanjiMap.get(k).id, q.id] });
    } else {
        kanjiMap.set(k, q);
    }
}

if (kanjiDupes.length === 0) {
    console.log("✅ No duplicate kanji found");
} else {
    console.log(`❌ ${kanjiDupes.length} duplicate kanji found:`);
    kanjiDupes.slice(0, 20).forEach(d => console.log(`   "${d.kanji}" → ${d.ids.join(' & ')}`));
    if (kanjiDupes.length > 20) console.log(`   ... and ${kanjiDupes.length - 20} more`);
}

// =========================================================
// 4. READING OPTIONS VALIDATION
// =========================================================
console.log(`\n${'─'.repeat(40)}`);
console.log(`  4. READING OPTIONS`);
console.log(`${'─'.repeat(40)}`);

let readingIssues = [];
let duplicateReadingOptions = [];

for (const q of allQuestions) {
    if (!q.reading_options) continue;
    
    // Check option count
    if (q.reading_options.length !== 4) {
        readingIssues.push({ id: q.id, issue: `${q.reading_options.length} options (expected 4)` });
    }
    
    // Check correct answer matches hiragana
    const correctReading = q.reading_options[0];
    const expectedReading = Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana;
    if (correctReading !== expectedReading) {
        readingIssues.push({ id: q.id, issue: `reading_options[0]="${correctReading}" ≠ hiragana="${expectedReading}"` });
    }
    
    // Check for duplicate options
    const unique = new Set(q.reading_options);
    if (unique.size < q.reading_options.length) {
        duplicateReadingOptions.push({ id: q.id, options: q.reading_options });
    }
}

if (readingIssues.length === 0) {
    console.log("✅ All reading options valid");
} else {
    console.log(`❌ ${readingIssues.length} reading issues:`);
    readingIssues.slice(0, 15).forEach(i => console.log(`   ${i.id}: ${i.issue}`));
    if (readingIssues.length > 15) console.log(`   ... and ${readingIssues.length - 15} more`);
}

if (duplicateReadingOptions.length > 0) {
    console.log(`\n⚠️  ${duplicateReadingOptions.length} questions have duplicate reading options:`);
    duplicateReadingOptions.slice(0, 10).forEach(d => {
        const k = Array.isArray(kanjiMap.get(d.id)?.kanji) ? kanjiMap.get(d.id)?.kanji[0] : d.id;
        console.log(`   ${d.id}: [${d.options.join(', ')}]`);
    });
}

// =========================================================
// 5. MEANING OPTIONS VALIDATION
// =========================================================
console.log(`\n${'─'.repeat(40)}`);
console.log(`  5. MEANING OPTIONS`);
console.log(`${'─'.repeat(40)}`);

let meaningIssues = [];
let duplicateMeaningOptions = [];

for (const q of allQuestions) {
    if (!q.meaning_options) continue;
    
    if (q.meaning_options.length !== 4) {
        meaningIssues.push({ id: q.id, issue: `${q.meaning_options.length} options (expected 4)` });
    }
    
    const unique = new Set(q.meaning_options);
    if (unique.size < q.meaning_options.length) {
        duplicateMeaningOptions.push({ id: q.id, options: q.meaning_options });
    }
}

if (meaningIssues.length === 0) {
    console.log("✅ All meaning options valid");
} else {
    console.log(`❌ ${meaningIssues.length} meaning issues:`);
    meaningIssues.slice(0, 15).forEach(i => console.log(`   ${i.id}: ${i.issue}`));
}

if (duplicateMeaningOptions.length > 0) {
    console.log(`⚠️  ${duplicateMeaningOptions.length} questions have duplicate meaning options`);
    duplicateMeaningOptions.slice(0, 10).forEach(d => console.log(`   ${d.id}: [${d.options.join(', ')}]`));
}

// =========================================================
// 6. EXAMPLE SENTENCE CONTAINS KANJI
// =========================================================
console.log(`\n${'─'.repeat(40)}`);
console.log(`  6. EXAMPLE SENTENCE VALIDATION`);
console.log(`${'─'.repeat(40)}`);

let sentenceMissing = [];

for (const q of allQuestions) {
    if (!q.exampleSentence) continue;
    const k = Array.isArray(q.kanji) ? q.kanji[0] : q.kanji;
    if (!q.exampleSentence.includes(k)) {
        sentenceMissing.push({ id: q.id, kanji: k, sentence: q.exampleSentence.substring(0, 40) + '...' });
    }
}

if (sentenceMissing.length === 0) {
    console.log("✅ All example sentences contain their kanji");
} else {
    console.log(`⚠️  ${sentenceMissing.length} sentences don't contain the kanji:`);
    sentenceMissing.slice(0, 15).forEach(s => console.log(`   ${s.id} (${s.kanji}): ${s.sentence}`));
    if (sentenceMissing.length > 15) console.log(`   ... and ${sentenceMissing.length - 15} more`);
}

// =========================================================
// 7. ID SEQUENCE CHECK
// =========================================================
console.log(`\n${'─'.repeat(40)}`);
console.log(`  7. ID SEQUENCE`);
console.log(`${'─'.repeat(40)}`);

const idSet = new Set();
const idDupes = [];
for (const q of allQuestions) {
    if (idSet.has(q.id)) idDupes.push(q.id);
    idSet.add(q.id);
}

if (idDupes.length === 0) {
    console.log("✅ All IDs are unique");
} else {
    console.log(`❌ ${idDupes.length} duplicate IDs: ${idDupes.slice(0, 10).join(', ')}`);
}

// =========================================================
// 8. N2 OVERLAP CHECK
// =========================================================
console.log(`\n${'─'.repeat(40)}`);
console.log(`  8. N2 OVERLAP CHECK`);
console.log(`${'─'.repeat(40)}`);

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

const n1n2Overlap = [];
for (const q of allQuestions) {
    const k = Array.isArray(q.kanji) ? q.kanji[0] : q.kanji;
    if (n2Kanji.has(k)) {
        n1n2Overlap.push({ id: q.id, kanji: k });
    }
}

if (n1n2Overlap.length === 0) {
    console.log(`✅ No overlap with N2 kanji (checked ${n2Kanji.size} N2 items)`);
} else {
    console.log(`⚠️  ${n1n2Overlap.length} kanji overlap with N2:`);
    n1n2Overlap.forEach(o => console.log(`   ${o.id}: ${o.kanji}`));
}

// =========================================================
// SUMMARY
// =========================================================
console.log(`\n${'='.repeat(60)}`);
console.log(`  AUDIT SUMMARY`);
console.log(`${'='.repeat(60)}`);
console.log(`Total questions:          ${allQuestions.length}`);
console.log(`Unique kanji:             ${kanjiMap.size}`);
console.log(`Structural errors:        ${structuralErrors.length}`);
console.log(`Duplicate kanji:          ${kanjiDupes.length}`);
console.log(`Reading issues:           ${readingIssues.length}`);
console.log(`Duplicate reading opts:   ${duplicateReadingOptions.length}`);
console.log(`Meaning issues:           ${meaningIssues.length}`);
console.log(`Duplicate meaning opts:   ${duplicateMeaningOptions.length}`);
console.log(`Sentence missing kanji:   ${sentenceMissing.length}`);
console.log(`Duplicate IDs:            ${idDupes.length}`);
console.log(`N2 overlap:               ${n1n2Overlap.length}`);

const totalIssues = structuralErrors.length + kanjiDupes.length + readingIssues.length + 
                    duplicateReadingOptions.length + meaningIssues.length + 
                    duplicateMeaningOptions.length + idDupes.length;

if (totalIssues === 0) {
    console.log(`\n🎉 PERFECT SCORE! No critical issues found.`);
} else {
    console.log(`\n⚠️  ${totalIssues} total issues need attention.`);
}
