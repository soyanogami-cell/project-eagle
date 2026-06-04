/**
 * 漢字問題に解説を追加 (N2: 400問, N1: 1000問)
 * Gemini 2.5 Flash で高速バッチ生成
 */
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const { GoogleGenerativeAI } = require("@google/generative-ai");
const apiKey = process.env.GEMINI_RUBY_API_KEY || process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

async function generateKanjiExplanations(questions) {
    const items = questions.map(q => ({
        id: q.id,
        kanji: q.kanji[0],
        reading: q.hiragana[0],
        meaning: q.english.join(', '),
        wrong_readings: q.reading_options.filter(r => r !== q.hiragana[0]),
        wrong_meanings: q.meaning_options.filter(m => !q.english.includes(m)),
    }));

    const prompt = `You are a JLPT kanji expert. Generate concise bilingual explanations for each kanji word.

For each word, explain:
1. Why the correct reading is what it is (on'yomi vs kun'yomi, common patterns)
2. Why the wrong reading options are incorrect (similar-looking kanji, common misreadings)
3. Brief meaning explanation with nuance

Kanji list:
${items.map(i => `- ${i.kanji} (${i.reading}) = ${i.meaning} | wrong readings: ${i.wrong_readings.join(', ')} | wrong meanings: ${i.wrong_meanings.join(', ')}`).join('\n')}

Return a JSON array (SAME ORDER as input):
[{"id":"...","en":"English explanation (2-3 sentences, max 100 words)","ja":"日本語の解説（2-3文、最大100字）"}]

RULES:
- Be concise — focus on what helps learners avoid mistakes
- Mention the kanji components if helpful for memorization
- Do NOT use single quotes in the text
- Return ONLY the JSON array`;

    const result = await model.generateContent(prompt);
    let text = result.response.text();
    if (text.includes('```json')) text = text.split('```json')[1].split('```')[0].trim();
    else if (text.includes('```')) text = text.split('```')[1].split('```')[0].trim();
    return JSON.parse(text);
}

async function processFile(filePath, exportName, label) {
    console.log(`\n📘 Processing ${label}...`);
    const data = require(filePath)[exportName];
    
    // Skip if already has explanations
    const needsExplanation = data.filter(q => !q.explanation);
    if (needsExplanation.length === 0) {
        console.log(`   ✅ Already complete (${data.length} questions)`);
        return 0;
    }
    console.log(`   ${needsExplanation.length}/${data.length} need explanations`);

    const allExplanations = {};
    const BATCH = 20;
    const CONCURRENCY = 2;

    for (let i = 0; i < needsExplanation.length; i += BATCH * CONCURRENCY) {
        const promises = [];
        for (let c = 0; c < CONCURRENCY; c++) {
            const start = i + c * BATCH;
            const batch = needsExplanation.slice(start, start + BATCH);
            if (batch.length === 0) continue;
            
            const batchNum = Math.floor(start / BATCH) + 1;
            const totalBatches = Math.ceil(needsExplanation.length / BATCH);
            
            promises.push(
                generateKanjiExplanations(batch)
                    .then(results => {
                        for (let j = 0; j < results.length; j++) {
                            allExplanations[batch[j].id] = { en: results[j].en, ja: results[j].ja };
                        }
                        console.log(`   ✅ Batch ${batchNum}/${totalBatches} (${results.length} items)`);
                    })
                    .catch(async (err) => {
                        console.log(`   ⚠️ Batch ${batchNum} failed, retrying in smaller chunks...`);
                        // Retry in chunks of 5
                        for (let s = 0; s < batch.length; s += 5) {
                            const small = batch.slice(s, s + 5);
                            try {
                                const r = await generateKanjiExplanations(small);
                                for (let j = 0; j < r.length; j++) {
                                    allExplanations[small[j].id] = { en: r[j].en, ja: r[j].ja };
                                }
                            } catch (e2) {
                                console.error(`   ❌ Sub-batch failed: ${e2.message}`);
                            }
                        }
                    })
            );
        }
        await Promise.all(promises);
    }

    // Inject into file
    let content = fs.readFileSync(filePath, 'utf8');
    let injected = 0;

    for (const [id, explanation] of Object.entries(allExplanations)) {
        // Find the line with this ID
        const patterns = [
            `"id": "${id}"`,
            `"id":"${id}"`,
        ];
        
        let idx = -1;
        for (const p of patterns) {
            idx = content.indexOf(p);
            if (idx !== -1) break;
        }
        if (idx === -1) continue;

        // Find the closing of this entry's tags array (last field before })
        // Look for "]" after "tags" near this id
        const tagsIdx = content.indexOf('"tags"', idx);
        if (tagsIdx === -1) continue;
        
        const tagsArrayEnd = content.indexOf(']', tagsIdx);
        if (tagsArrayEnd === -1) continue;

        // Check if explanation already exists
        const nextBrace = content.indexOf('}', tagsArrayEnd);
        if (nextBrace === -1) continue;
        const between = content.substring(tagsArrayEnd, nextBrace);
        if (between.includes('explanation')) continue;

        const enEscaped = explanation.en.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
        const jaEscaped = explanation.ja.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
        
        const insert = `,\n    "explanation": {\n      "en": "${enEscaped}",\n      "ja": "${jaEscaped}"\n    }`;
        content = content.substring(0, tagsArrayEnd + 1) + insert + content.substring(tagsArrayEnd + 1);
        injected++;
    }

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`   📝 Injected ${injected}/${Object.keys(allExplanations).length} explanations`);
    return injected;
}

async function main() {
    console.log('='.repeat(60));
    console.log('📚 漢字問題 解説追加 (N2: 400問 + N1: 1000問)');
    console.log('='.repeat(60));

    let totalInjected = 0;

    // N2 Kanji (4 volumes × 100)
    for (let i = 1; i <= 4; i++) {
        const filePath = path.join(__dirname, '..', 'frontend', 'src', 'data', `questions_n2_kanji_vol${i}.js`);
        totalInjected += await processFile(filePath, `n2_kanji_vol${i}`, `N2 Kanji Vol.${i}`);
    }

    // N1 Kanji (10 volumes × 100)
    for (let i = 1; i <= 10; i++) {
        const filePath = path.join(__dirname, '..', 'frontend', 'src', 'data', `questions_n1_kanji_vol${i}.js`);
        totalInjected += await processFile(filePath, `n1_kanji_vol${i}`, `N1 Kanji Vol.${i}`);
    }

    console.log('\n' + '='.repeat(60));
    console.log(`✅ 完了！合計 ${totalInjected} 問に解説を追加`);
    console.log('='.repeat(60));
}

main().catch(console.error);
