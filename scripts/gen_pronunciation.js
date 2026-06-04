/**
 * Syntax問題にpronunciationフィールドを追加
 * N2: 30問, N1: 30問, N1v2: 20問 = 80問
 */
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const { GoogleGenerativeAI } = require("@google/generative-ai");
const apiKey = process.env.GEMINI_RUBY_API_KEY || process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

async function generatePronunciations(questions) {
    const items = questions.map(q => ({
        id: q.id,
        display: q.display,
        choices: q.choices,
        hiragana: q.hiragana || null,
    }));

    const prompt = `You are a Japanese pronunciation expert. Generate the full hiragana reading (pronunciation) for each sentence below.

For each sentence:
- Convert ALL kanji to hiragana
- Keep existing hiragana, katakana, punctuation, and blanks (___) as-is
- The pronunciation should match the COMPLETE sentence with the correct answer filled in
- Use spaces to separate words for readability

Sentences:
${items.map(i => `- ID: ${i.id} | "${i.display}" | choices: ${JSON.stringify(i.choices)}${i.hiragana ? ' | existing hiragana: ' + i.hiragana : ''}`).join('\n')}

Return a JSON array (SAME ORDER as input):
[{"id":"...","pronunciation":"full hiragana reading of the display text"}]

RULES:
- Keep ___ blanks exactly as they are
- Keep ★ as ★
- Return ONLY the JSON array`;

    const result = await model.generateContent(prompt);
    let text = result.response.text();
    if (text.includes('```json')) text = text.split('```json')[1].split('```')[0].trim();
    else if (text.includes('```')) text = text.split('```')[1].split('```')[0].trim();
    return JSON.parse(text);
}

async function processPool(filePath, exportName, label, isInlineJS) {
    console.log(`\n📘 ${label}...`);
    const data = require(filePath)[exportName];
    const needsPron = data.filter(q => q.display && !q.pronunciation);
    
    if (needsPron.length === 0) {
        console.log('   ✅ Already complete');
        return 0;
    }
    console.log(`   ${needsPron.length} questions need pronunciation`);

    // Generate all at once (80 questions max, small enough)
    const BATCH = 20;
    const allProns = {};

    for (let i = 0; i < needsPron.length; i += BATCH) {
        const batch = needsPron.slice(i, i + BATCH);
        try {
            const results = await generatePronunciations(batch);
            for (const r of results) {
                allProns[r.id] = r.pronunciation;
            }
            console.log(`   ✅ Batch ${Math.floor(i/BATCH)+1}: ${results.length} pronunciations`);
        } catch (e) {
            console.error(`   ❌ Error: ${e.message}`);
        }
    }

    // Inject into file
    let content = fs.readFileSync(filePath, 'utf8');
    let injected = 0;

    for (const [id, pron] of Object.entries(allProns)) {
        if (isInlineJS) {
            // Single-line JS format: { id: 'n2_s_1', type: 'syntax', display: '...', ...}
            const idPattern = `id: '${id}'`;
            const idx = content.indexOf(idPattern);
            if (idx === -1) continue;

            // Find 'display:' after this id
            const displayIdx = content.indexOf('display:', idx);
            if (displayIdx === -1) continue;
            
            // Find the value after display:
            const displayQuote = content.indexOf("'", displayIdx + 8);
            if (displayQuote === -1) continue;
            const displayEnd = content.indexOf("'", displayQuote + 1);
            if (displayEnd === -1) continue;

            // Check if pronunciation already exists
            const lineEnd = content.indexOf('\n', idx);
            const lineContent = content.substring(idx, lineEnd);
            if (lineContent.includes('pronunciation:')) continue;

            // Insert pronunciation after display value
            const pronEscaped = pron.replace(/'/g, "\\'");
            const insert = `, pronunciation: '${pronEscaped}'`;
            
            // Insert after the display field's closing quote and comma
            const afterDisplay = content.indexOf(',', displayEnd);
            if (afterDisplay === -1) continue;
            content = content.substring(0, afterDisplay + 1) + insert + content.substring(afterDisplay + 1);
            injected++;
        } else {
            // JSON-like format
            const idPattern = `"id": "${id}"`;
            const idx = content.indexOf(idPattern);
            if (idx === -1) continue;

            const displayIdx = content.indexOf('"display"', idx);
            if (displayIdx === -1) continue;

            // Find display value end
            const displayValStart = content.indexOf('"', displayIdx + 10);
            const displayValEnd = content.indexOf('"', displayValStart + 1);

            // Find next comma after display value
            const nextComma = content.indexOf(',', displayValEnd);
            if (nextComma === -1) continue;

            // Check if pronunciation exists
            const nextLines = content.substring(nextComma, nextComma + 200);
            if (nextLines.includes('"pronunciation"')) continue;

            const pronEscaped = pron.replace(/"/g, '\\"');
            const insert = `\n        "pronunciation": "${pronEscaped}",`;
            content = content.substring(0, nextComma + 1) + insert + content.substring(nextComma + 1);
            injected++;
        }
    }

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`   📝 Injected ${injected}/${Object.keys(allProns).length} pronunciations`);
    return injected;
}

async function main() {
    console.log('='.repeat(50));
    console.log('📚 Pronunciation補完 (syntax: 80問)');
    console.log('='.repeat(50));

    let total = 0;
    
    // N2 syntax (inline JS format in questions_jlpt_n2.js)
    total += await processPool(
        path.join(__dirname, '..', 'frontend', 'src', 'data', 'questions_jlpt_n2.js'),
        'n2_syntax', 'N2 Syntax (30問)', true
    );

    // N1 syntax (inline JS format in questions_jlpt_n1.js)
    total += await processPool(
        path.join(__dirname, '..', 'frontend', 'src', 'data', 'questions_jlpt_n1.js'),
        'n1_syntax', 'N1 Syntax (30問)', true
    );

    // N1 syntax v2 (JSON-like format)
    total += await processPool(
        path.join(__dirname, '..', 'frontend', 'src', 'data', 'questions_n1_syntax_v2.js'),
        'n1_syntax_v2', 'N1 Syntax V2 (20問)', false
    );

    console.log('\n' + '='.repeat(50));
    console.log(`✅ 完了！${total}問にpronunciationを追加`);
}

main().catch(console.error);
