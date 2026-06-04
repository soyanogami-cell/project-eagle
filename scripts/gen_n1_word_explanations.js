/**
 * N1 解説インジェクション — 生成済みデータをファイルに注入
 * 1行JS形式（シングルクォート）に対応
 */
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const { GoogleGenerativeAI } = require("@google/generative-ai");
const apiKey = process.env.GEMINI_RUBY_API_KEY || process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });

const DATA_FILE = path.join(__dirname, '..', 'frontend', 'src', 'data', 'questions_jlpt_n1.js');

async function generateExplanations(words, category) {
    const prompt = `You are a JLPT N1 vocabulary expert. Generate bilingual (English + Japanese) explanations for each word below.

For each word, provide:
1. A clear explanation of the word's meaning and nuance
2. Common usage patterns or collocations
3. An example sentence using the word

Category: ${category}
Words:
${words.map(w => `- ${w.kanji[0]} (${w.hiragana[0]}) = ${w.english.join(', ')}`).join('\n')}

Return a JSON array (one object per word, in the SAME ORDER as the input):
[
  {
    "id": "the word's id",
    "en": "English explanation (2-3 sentences: meaning/nuance, usage pattern, example sentence with translation)",
    "ja": "Japanese explanation (2-3 sentences: 意味・ニュアンス、使い方のパターン、例文)"
  }
]

RULES:
- Keep explanations concise but informative (each 50-120 words / 50-150字)
- Include at least one example sentence in each language
- For verbs, mention transitivity (他動詞/自動詞) if relevant
- For な-adjectives, mention the な connection
- Do NOT use single quotes inside the text (use double quotes or rephrase)
- Escape all double quotes properly for JSON
- Return ONLY the JSON array, no markdown`;

    const result = await model.generateContent(prompt);
    let text = result.response.text();
    if (text.includes('```json')) text = text.split('```json')[1].split('```')[0].trim();
    else if (text.includes('```')) text = text.split('```')[1].split('```')[0].trim();
    return JSON.parse(text);
}

async function main() {
    const mono = require(DATA_FILE);
    const pools = [
        { name: 'n1_nouns', data: mono.n1_nouns, label: 'N1 Nouns' },
        { name: 'n1_verbs', data: mono.n1_verbs, label: 'N1 Verbs' },
        { name: 'n1_adjectives_others', data: mono.n1_adjectives_others, label: 'N1 Adjectives & Others' },
    ];

    const allExplanations = {};

    for (const pool of pools) {
        console.log(`\n📘 Generating explanations for ${pool.label} (${pool.data.length} words)...`);
        const BATCH = 15;
        for (let i = 0; i < pool.data.length; i += BATCH) {
            const batch = pool.data.slice(i, i + BATCH);
            console.log(`   Batch ${Math.floor(i/BATCH) + 1}/${Math.ceil(pool.data.length/BATCH)}...`);
            try {
                const results = await generateExplanations(batch, pool.label);
                for (let j = 0; j < results.length; j++) {
                    allExplanations[batch[j].id] = { en: results[j].en, ja: results[j].ja };
                }
                console.log(`   ✅ ${results.length} explanations generated`);
            } catch (e) {
                console.error(`   ❌ Batch error: ${e.message}. Retrying individually...`);
                for (const word of batch) {
                    try {
                        const r = await generateExplanations([word], pool.label);
                        allExplanations[word.id] = { en: r[0].en, ja: r[0].ja };
                        console.log(`   ✅ ${word.id} OK`);
                    } catch (e2) {
                        console.error(`   ❌ Failed: ${word.id}: ${e2.message}`);
                    }
                }
            }
        }
    }

    console.log(`\n📊 Total explanations generated: ${Object.keys(allExplanations).length}`);

    // Read the raw file and do line-by-line replacement
    let lines = fs.readFileSync(DATA_FILE, 'utf8').split('\n');
    let injected = 0;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        // Match: { id: 'n1_n_1', ... },  or  { id: 'n1_v_1', ... },
        const match = line.match(/id:\s*'(n1_[nva]_\d+)'/);
        if (!match) continue;
        const id = match[1];
        if (!allExplanations[id]) continue;
        if (line.includes('explanation')) continue; // already has one

        // Remove trailing comma and },
        let trimmed = line.trimEnd();
        const endsWithComma = trimmed.endsWith('},');
        const endsWithBrace = trimmed.endsWith('}');
        
        if (endsWithComma) {
            trimmed = trimmed.slice(0, -2); // remove },
        } else if (endsWithBrace) {
            trimmed = trimmed.slice(0, -1); // remove }
        }

        // Escape single quotes for JS string
        const enText = allExplanations[id].en.replace(/'/g, "\\'").replace(/\\/g, (m, offset, str) => {
            // Don't double-escape already escaped quotes
            if (str[offset + 1] === "'") return m;
            return m;
        });
        const jaText = allExplanations[id].ja.replace(/'/g, "\\'");

        // Re-escape properly: only escape unescaped single quotes
        const enSafe = allExplanations[id].en.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        const jaSafe = allExplanations[id].ja.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

        const newLine = `${trimmed}, explanation: { en: '${enSafe}', ja: '${jaSafe}' } }${endsWithComma ? ',' : ''}`;
        lines[i] = newLine;
        injected++;
    }

    fs.writeFileSync(DATA_FILE, lines.join('\n'), 'utf8');
    console.log(`✅ Injected ${injected} explanations into file`);
}

main().catch(console.error);
