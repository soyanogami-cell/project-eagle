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
    // Basic extraction
    const match = raw.match(/export const \w+\s*=\s*(\[.*\]);/s);
    if (match) {
        allQuestions = allQuestions.concat(JSON.parse(match[1]));
    }
}

console.log(`Loaded ${allQuestions.length} questions for validation.`);

let badQuestions = [];

allQuestions.forEach(q => {
    let issues = [];

    // Check reading arrays
    if (!q.hiragana || q.hiragana.length === 0) issues.push("Missing hiragana array");
    else if (!q.reading_options || q.reading_options.length !== 4) issues.push(`Reading options count is not 4 (${q.reading_options?.length})`);
    else {
        // Does reading_options contain at least one of the correct hiragana?
        const hasCorrectReading = q.hiragana.some(h => q.reading_options.includes(h));
        if (!hasCorrectReading) issues.push("reading_options does not contain correct hiragana: " + q.hiragana.join(','));

        // Check for duplicates in reading_options
        const uniqueReadings = new Set(q.reading_options);
        if (uniqueReadings.size !== q.reading_options.length) issues.push("Duplicates in reading_options");
    }

    // Check meaning arrays
    if (!q.english || q.english.length === 0) issues.push("Missing english array");
    else if (!q.meaning_options || q.meaning_options.length !== 4) issues.push(`Meaning options count is not 4 (${q.meaning_options?.length})`);
    else {
        // Does meaning_options contain at least one of the correct english?
        const hasCorrectMeaning = q.english.some(e => q.meaning_options.includes(e));
        if (!hasCorrectMeaning) issues.push("meaning_options does not contain correct english: " + q.english.join(','));

        // Check for duplicates in meaning_options
        const uniqueMeanings = new Set(q.meaning_options);
        if (uniqueMeanings.size !== q.meaning_options.length) issues.push("Duplicates in meaning_options");
    }

    if (issues.length > 0) {
        badQuestions.push({
            id: q.id,
            kanji: q.kanji,
            issues: issues
        });
    }
});

console.log(`Found ${badQuestions.length} bad questions.`);
if (badQuestions.length > 0) {
    console.log(JSON.stringify(badQuestions, null, 2));
}
