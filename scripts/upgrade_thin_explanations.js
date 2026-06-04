/**
 * 案5: 薄い解説の一括アップグレード
 * N2 + N1 の全プールから薄い解説を検出→Gemini Flashで詳細化
 */
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const { GoogleGenerativeAI } = require("@google/generative-ai");
const apiKey = process.env.GEMINI_RUBY_API_KEY || process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

async function upgradeExplanations(questions) {
    const items = questions.map(q => ({
        id: q.id,
        display: q.display || (q.kanji ? q.kanji[0] : ''),
        choices: q.choices || [],
        answers: q.answers || [],
        type: q.type,
    }));

    const prompt = `You are a JLPT exam tutor. Upgrade these thin explanations to comprehensive ones.

For EACH question, provide a detailed bilingual explanation:
1. Why the correct answer is right (grammar pattern, meaning, usage)
2. Why each wrong choice is wrong (specific reason)
3. A tip if applicable

Questions:
${items.map(i => `- ID: ${i.id} | Type: ${i.type} | "${i.display}" | Choices: ${JSON.stringify(i.choices)} | Answer: ${JSON.stringify(i.answers)}`).join('\n')}

Return JSON array (SAME ORDER):
[{"id":"...","en":"English (80-150 words, cover all choices)","ja":"日本語（60-120字、全選択肢カバー）"}]

RULES: Cover EVERY choice. No single quotes. ONLY JSON array.`;

    const result = await model.generateContent(prompt);
    let text = result.response.text();
    if (text.includes('```json')) text = text.split('```json')[1].split('```')[0].trim();
    else if (text.includes('```')) text = text.split('```')[1].split('```')[0].trim();
    return JSON.parse(text);
}

function isThin(q) {
    if (!q.explanation || !q.choices || q.choices.length === 0) return false;
    const exp = q.explanation;
    const enLen = typeof exp === 'object' ? (exp.en || '').length : (exp || '').length;
    const jaLen = typeof exp === 'object' ? (exp.ja || '').length : 0;
    return enLen < 80 || jaLen < 40;
}

// All files to process
const targets = [
    // [filePath, exportName, isJSON]
    ['questions_jlpt_n2.js', ['n2_particles', 'n2_context_vocab', 'n2_grammar_distinction', 'n2_syntax'], false],
    ['questions_n2_idioms.js', ['n2_idioms'], true],
    ['questions_jlpt_n1.js', ['n1_particles', 'n1_context_vocab', 'n1_grammar_distinction', 'n1_syntax'], false],
];

async function main() {
    console.log('='.repeat(55));
    console.log('📚 案5: 薄い解説の一括アップグレード');
    console.log('='.repeat(55));

    let grandTotal = 0;

    for (const [fileName, poolNames, isJSON] of targets) {
        const filePath = path.join(__dirname, '..', 'frontend', 'src', 'data', fileName);
        const mod = require(filePath);
        let content = fs.readFileSync(filePath, 'utf8');
        let fileUpgraded = 0;

        for (const poolName of poolNames) {
            const data = mod[poolName];
            if (!data) { console.log(`⚠️ ${poolName} not found`); continue; }

            const thin = data.filter(isThin);
            if (thin.length === 0) continue;
            console.log(`\n📘 ${poolName}: ${thin.length} thin explanations`);

            const BATCH = 15;
            for (let i = 0; i < thin.length; i += BATCH) {
                const batch = thin.slice(i, i + BATCH);
                const batchNum = Math.floor(i / BATCH) + 1;
                const totalBatches = Math.ceil(thin.length / BATCH);

                try {
                    const results = await upgradeExplanations(batch);
                    for (const r of results) {
                        // Replace explanation in content
                        const idPatterns = isJSON
                            ? [`"id": "${r.id}"`]
                            : [`id: '${r.id}'`];

                        let idx = -1;
                        for (const p of idPatterns) { idx = content.indexOf(p); if (idx !== -1) break; }
                        if (idx === -1) continue;

                        const expKey = isJSON ? '"explanation"' : 'explanation:';
                        const expIdx = content.indexOf(expKey, idx);
                        if (expIdx === -1 || expIdx - idx > 3000) continue;

                        const openBrace = content.indexOf('{', expIdx + expKey.length);
                        if (openBrace === -1) continue;

                        let depth = 0, closeBrace = -1;
                        for (let j = openBrace; j < content.length; j++) {
                            if (content[j] === '{') depth++;
                            if (content[j] === '}') { depth--; if (depth === 0) { closeBrace = j; break; } }
                        }
                        if (closeBrace === -1) continue;

                        let replacement;
                        if (isJSON) {
                            const en = r.en.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
                            const ja = r.ja.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
                            replacement = `{\n            "en": "${en}",\n            "ja": "${ja}"\n        }`;
                        } else {
                            const en = r.en.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
                            const ja = r.ja.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
                            replacement = `{ en: '${en}', ja: '${ja}' }`;
                        }

                        content = content.substring(0, openBrace) + replacement + content.substring(closeBrace + 1);
                        fileUpgraded++;
                    }
                    console.log(`   ✅ Batch ${batchNum}/${totalBatches}: ${results.length} upgraded`);
                } catch (e) {
                    console.error(`   ❌ Batch ${batchNum}: ${e.message.substring(0, 100)}`);
                }
            }
        }

        if (fileUpgraded > 0) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`📝 ${fileName}: ${fileUpgraded} explanations upgraded`);
        }
        grandTotal += fileUpgraded;
    }

    console.log('\n' + '='.repeat(55));
    console.log(`✅ 完了！合計 ${grandTotal} 問の解説をアップグレード`);
}

main().catch(console.error);
