/**
 * N5 全問題に解説を追加
 * - syntax (100問, 選択式): 全選択肢の正誤理由
 * - word/greeting/conjugation cards: 用法・例文・ニュアンス
 * - reading (53問): 読解のポイント
 * - counters (808問): カウンター用法解説
 * - speaking (50問): 発話のポイント
 */
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const { GoogleGenerativeAI } = require("@google/generative-ai");
const apiKey = process.env.GEMINI_RUBY_API_KEY || process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

// === PROMPT TEMPLATES ===
function syntaxPrompt(questions) {
    const items = questions.map(q => 
        `- ID: ${q.id} | "${q.display}" | Choices: ${JSON.stringify(q.choices)} | Answer: ${JSON.stringify(q.answers)}`
    ).join('\n');
    return `You are a JLPT N5 tutor for beginners. Generate bilingual explanations for syntax questions.
For each: explain why the answer is correct, why each wrong choice is wrong, and give a beginner-friendly grammar tip.
Questions:\n${items}
Return JSON array: [{"id":"...","en":"English (60-100 words)","ja":"日本語（40-80字）"}]
RULES: Cover ALL choices. No single quotes. ONLY JSON array.`;
}

function wordPrompt(questions, category) {
    const items = questions.map(q => 
        `- ID: ${q.id} | ${q.kanji ? q.kanji[0] : ''} (${q.hiragana ? q.hiragana[0] : ''}) = ${q.english ? q.english.join(', ') : ''}`
    ).join('\n');
    return `You are a JLPT N5 vocabulary tutor for beginners. Generate concise bilingual explanations.
Category: ${category}
For each word: meaning, common usage, and one simple example sentence.
Words:\n${items}
Return JSON array: [{"id":"...","en":"English (40-80 words)","ja":"日本語（30-60字）"}]
RULES: Keep it simple for beginners. No single quotes. ONLY JSON array.`;
}

function readingPrompt(questions) {
    const items = questions.map(q => 
        `- ID: ${q.id} | Passage: "${(q.passage||'').substring(0,100)}" | Q: "${q.question}" | Answer: ${JSON.stringify(q.answers)}`
    ).join('\n');
    return `You are a JLPT N5 reading tutor. Generate bilingual explanations for reading comprehension.
For each: explain where in the passage the answer is found, and key vocabulary.
Questions:\n${items}
Return JSON array: [{"id":"...","en":"English (40-80 words)","ja":"日本語（30-60字）"}]
RULES: No single quotes. ONLY JSON array.`;
}

function counterPrompt(questions) {
    const items = questions.map(q => 
        `- ID: ${q.id} | ${q.kanji[0]} (${q.hiragana[0]}) | Category: ${q.category} | English: ${q.english}`
    ).join('\n');
    return `You are a JLPT N5 tutor. Generate very brief explanations for Japanese counter words.
For each: explain the counter category and any reading irregularities.
Counters:\n${items}
Return JSON array: [{"id":"...","en":"English (20-40 words)","ja":"日本語（15-30字）"}]
RULES: Be very concise. No single quotes. ONLY JSON array.`;
}

function speakingPrompt(questions) {
    const items = questions.map(q => 
        `- ID: ${q.id} | "${q.japanese}" = "${q.english}"`
    ).join('\n');
    return `You are a JLPT N5 speaking tutor. Generate brief explanations for spoken phrases.
For each: explain usage context and politeness level.
Phrases:\n${items}
Return JSON array: [{"id":"...","en":"English (30-60 words)","ja":"日本語（20-40字）"}]
RULES: No single quotes. ONLY JSON array.`;
}

async function generate(prompt) {
    const result = await model.generateContent(prompt);
    let text = result.response.text();
    if (text.includes('```json')) text = text.split('```json')[1].split('```')[0].trim();
    else if (text.includes('```')) text = text.split('```')[1].split('```')[0].trim();
    return JSON.parse(text);
}

function injectIntoFile(filePath, explanations, isJSON) {
    let content = fs.readFileSync(filePath, 'utf8');
    let injected = 0;

    for (const { id, en, ja } of explanations) {
        // Find the question
        const patterns = isJSON
            ? [`"id": "${id}"`, `"id":"${id}"`]
            : [`id: '${id}'`, `id: "${id}"`];
        
        let idx = -1;
        for (const p of patterns) { idx = content.indexOf(p); if (idx !== -1) break; }
        if (idx === -1) continue;

        // Check if already has explanation
        const nextEntry = content.indexOf('\n  {', idx + 10);
        const searchEnd = nextEntry !== -1 ? nextEntry : Math.min(idx + 3000, content.length);
        const region = content.substring(idx, searchEnd);
        if (region.includes('explanation')) continue;

        // Find the closing } of this entry
        let depth = 0;
        let entryStart = content.lastIndexOf('{', idx);
        let entryEnd = -1;
        for (let i = entryStart; i < content.length; i++) {
            if (content[i] === '{') depth++;
            if (content[i] === '}') { depth--; if (depth === 0) { entryEnd = i; break; } }
        }
        if (entryEnd === -1) continue;

        // Insert before the closing }
        let insert;
        if (isJSON) {
            const enE = en.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, ' ');
            const jaE = ja.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, ' ');
            insert = `,\n    "explanation": {\n      "en": "${enE}",\n      "ja": "${jaE}"\n    }`;
        } else {
            const enE = en.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, ' ');
            const jaE = ja.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, ' ');
            // Check if it's inline (single line) or multi-line
            const entryContent = content.substring(entryStart, entryEnd);
            if (entryContent.includes('\n')) {
                insert = `,\n      explanation: { en: '${enE}', ja: '${jaE}' }`;
            } else {
                insert = `, explanation: { en: '${enE}', ja: '${jaE}' }`;
            }
        }
        
        content = content.substring(0, entryEnd) + insert + content.substring(entryEnd);
        injected++;
    }

    fs.writeFileSync(filePath, content, 'utf8');
    return injected;
}

async function processBatched(data, promptFn, label, BATCH = 20) {
    console.log(`\n📘 ${label}: ${data.length} questions`);
    const allResults = [];
    
    for (let i = 0; i < data.length; i += BATCH) {
        const batch = data.slice(i, i + BATCH);
        const batchNum = Math.floor(i / BATCH) + 1;
        const totalBatches = Math.ceil(data.length / BATCH);

        try {
            const prompt = promptFn(batch);
            const results = await generate(prompt);
            allResults.push(...results);
            console.log(`   ✅ Batch ${batchNum}/${totalBatches}: ${results.length}`);
        } catch (e) {
            console.error(`   ❌ Batch ${batchNum}: ${e.message.substring(0, 80)}`);
            // Retry in smaller chunks
            for (let s = 0; s < batch.length; s += 5) {
                try {
                    const small = batch.slice(s, s + 5);
                    const r = await generate(promptFn(small));
                    allResults.push(...r);
                } catch (e2) { console.error(`   ❌ Sub: ${e2.message.substring(0, 50)}`); }
            }
        }
    }
    return allResults;
}

async function main() {
    console.log('='.repeat(55));
    console.log('📚 N5 全問題に解説を追加');
    console.log('='.repeat(55));

    let grandTotal = 0;

    // 1. Syntax (100 questions, choices-based)
    const syntaxPath = path.join(__dirname, '..', 'frontend', 'src', 'data', 'questions_n5_syntax.js');
    const syntaxData = require(syntaxPath).n5_syntax.filter(q => !q.explanation);
    const syntaxResults = await processBatched(syntaxData, syntaxPrompt, 'N5 Syntax', 15);
    grandTotal += injectIntoFile(syntaxPath, syntaxResults, true);
    console.log(`   📝 ${syntaxResults.length} injected`);

    // 2. Word-type pools
    const wordPools = [
        ['n5_nouns', 'questions_n5_nouns.js', 'N5 Nouns', true],
        ['n5_verbs', 'questions_n5_verbs.js', 'N5 Verbs', true],
        ['n5_adjectives_others', 'questions_n5_adjectives_others.js', 'N5 Adjectives', true],
        ['n5_conjugations', 'questions_n5_conjugations.js', 'N5 Conjugations', true],
        ['n5_greetings', 'questions_n5_greetings.js', 'N5 Greetings', true],
        ['n5_kanji', 'questions_n5_kanji.js', 'N5 Kanji', true],
    ];
    for (const [name, file, label, isJSON] of wordPools) {
        const filePath = path.join(__dirname, '..', 'frontend', 'src', 'data', file);
        const data = require(filePath)[name].filter(q => !q.explanation);
        if (data.length === 0) { console.log(`\n✅ ${label}: already done`); continue; }
        const results = await processBatched(data, (qs) => wordPrompt(qs, label), label, 20);
        grandTotal += injectIntoFile(filePath, results, isJSON);
        console.log(`   📝 ${results.length} injected`);
    }

    // 3. Particles (30, has display + answers but no choices array)
    const particlePath = path.join(__dirname, '..', 'frontend', 'src', 'data', 'questions_n5_particles.js');
    const particleData = require(particlePath).n5_particles.filter(q => !q.explanation);
    if (particleData.length > 0) {
        const results = await processBatched(particleData, (qs) => wordPrompt(qs.map(q => ({
            ...q, kanji: [q.display || ''], hiragana: [q.pronunciation || ''], english: [q.english || '']
        })), 'N5 Particles'), 'N5 Particles', 15);
        grandTotal += injectIntoFile(particlePath, results, true);
        console.log(`   📝 ${results.length} injected`);
    }

    // 4. Reading (53)
    const readingPath = path.join(__dirname, '..', 'frontend', 'src', 'data', 'questions_n5_reading.js');
    const readingData = require(readingPath).n5_reading.filter(q => !q.explanation);
    if (readingData.length > 0) {
        const results = await processBatched(readingData, readingPrompt, 'N5 Reading', 10);
        grandTotal += injectIntoFile(readingPath, results, true);
        console.log(`   📝 ${results.length} injected`);
    }

    // 5. Speaking (50)
    const speakingPath = path.join(__dirname, '..', 'frontend', 'src', 'data', 'questions_n5_speaking.js');
    const speakingData = require(speakingPath).n5_speaking.filter(q => !q.explanation);
    if (speakingData.length > 0) {
        const results = await processBatched(speakingData, speakingPrompt, 'N5 Speaking', 20);
        grandTotal += injectIntoFile(speakingPath, results, true);
        console.log(`   📝 ${results.length} injected`);
    }

    // 6. Counters (808) — large, use very concise prompts
    const counterPath = path.join(__dirname, '..', 'frontend', 'src', 'data', 'questions_n5_counters.js');
    const counterData = require(counterPath).n5_counters.filter(q => !q.explanation);
    if (counterData.length > 0) {
        const results = await processBatched(counterData, counterPrompt, 'N5 Counters', 30);
        grandTotal += injectIntoFile(counterPath, results, true);
        console.log(`   📝 ${results.length} injected`);
    }

    // 7. Master Final (90) & Mono (30) — word-type
    const masterPath = path.join(__dirname, '..', 'frontend', 'src', 'data', 'questions_n5_master_final.js');
    const masterData = require(masterPath).n5_master_final.filter(q => !q.explanation);
    if (masterData.length > 0) {
        const results = await processBatched(masterData, (qs) => wordPrompt(qs, 'N5 Master Final'), 'N5 Master Final', 20);
        grandTotal += injectIntoFile(masterPath, results, true);
        console.log(`   📝 ${results.length} injected`);
    }

    // Mono file
    const monoPath = path.join(__dirname, '..', 'frontend', 'src', 'data', 'questions_jlpt_n5.js');
    const monoData = require(monoPath).questionsJLPT5.filter(q => !q.explanation);
    if (monoData.length > 0) {
        const results = await processBatched(monoData, (qs) => wordPrompt(qs, 'N5 Core'), 'N5 Core (mono)', 15);
        grandTotal += injectIntoFile(monoPath, results, false);
        console.log(`   📝 ${results.length} injected`);
    }

    console.log('\n' + '='.repeat(55));
    console.log(`✅ N5完了！合計 ${grandTotal} 問に解説を追加`);
}

main().catch(console.error);
