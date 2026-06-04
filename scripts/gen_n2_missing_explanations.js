const fs = require('fs');
const path = require('path');

// Read API key
require('dotenv').config();
const apiKey = process.env.GEMINI_RUBY_API_KEY || process.env.GEMINI_API_KEY;
if (!apiKey) {
    console.error('GEMINI_RUBY_API_KEY or GEMINI_API_KEY is not set.');
    process.exit(1);
}

const { GoogleGenerativeAI } = require("@google/generative-ai");
const genAI = new GoogleGenerativeAI(apiKey);
// Use Gemini 2.5 Pro for best reasoning
const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });

const DATA_FILE = path.join(__dirname, '../frontend/src/data/questions_jlpt_n2.js');

const TARGET_VARS = ['n2_nouns', 'n2_verbs', 'n2_adjectives_others'];

async function generateExplanation(q) {
    const prompt = `
You are an expert Japanese teacher creating explanations for JLPT N2 level questions.
The following question has no explanation. Please provide a rich, detailed, bilingual explanation (English and Japanese) for it.

Question details:
- Display: ${q.display}
- Choices: ${JSON.stringify(q.choices)}
- Correct Answer: ${JSON.stringify(q.answers)}
- English Translation of the sentence: ${q.english || 'N/A'}

Requirements for the explanation:
1. Start by directly confirming why the correct answer is correct in the context.
2. Explicitly explain why EVERY OTHER distractor (incorrect choice) is wrong. Detail the nuance or context where those words would normally be used.
3. Provide the explanation in a structured JSON format with 'en' and 'ja' fields.
4. Keep the tone professional, educational, and engaging.

Respond ONLY with valid JSON in this format, with no markdown code blocks or extra text:
{
  "en": "...",
  "ja": "..."
}
`;

    try {
        const result = await model.generateContent(prompt);
        const text = result.response.text();
        // Extract JSON
        let jsonStr = text;
        if (text.includes('```json')) {
            jsonStr = text.split('```json')[1].split('```')[0].trim();
        } else if (text.includes('```')) {
            jsonStr = text.split('```')[1].split('```')[0].trim();
        }
        return JSON.parse(jsonStr);
    } catch (e) {
        console.error('Failed to generate for', q.id, e.message);
        return null;
    }
}

async function main() {
    let rawContent = fs.readFileSync(DATA_FILE, 'utf-8');
    
    const tempFile = path.join(__dirname, 'temp_n2.js');
    fs.writeFileSync(tempFile, rawContent.replace(/export\s+const\s+(\w+)\s*=/g, 'const $1 = exports.$1 ='));
    const mod = require('./temp_n2.js');
    
    let totalUpdated = 0;

    for (const varName of TARGET_VARS) {
        const data = mod[varName];
        if (!data) continue;
        
        console.log(`Processing ${varName} (${data.length} items)...`);
        
        // Find missing
        const missing = data.filter(q => !q.explanation);
        console.log(`  Found ${missing.length} missing explanations.`);
        
        const CONCURRENCY = 10;
        for (let i = 0; i < missing.length; i += CONCURRENCY) {
            const chunk = missing.slice(i, i + CONCURRENCY);
            await Promise.all(chunk.map(async (q) => {
                console.log(`  Generating explanation for ${q.id}...`);
                const exp = await generateExplanation(q);
                if (exp) {
                    q.explanation = exp;
                    totalUpdated++;
                    console.log(`  ✅ Success: ${q.id}`);
                }
            }));
        }
        
        if (missing.length > 0) {
            const regex = new RegExp(`export const ${varName}\\s*=\\s*\\[[\\s\\S]*?\\];\\s*\\n`);
            const newArrayStr = `export const ${varName} = ` + JSON.stringify(data, null, 2).replace(/"([^"]+)":/g, '$1:') + ';\n';
            if (regex.test(rawContent)) {
                rawContent = rawContent.replace(regex, newArrayStr);
                console.log(`✅ Replaced ${varName} block in source code.`);
            }
        }
    }
    
    if (fs.existsSync(tempFile)) fs.unlinkSync(tempFile);
    
    if (totalUpdated > 0) {
        fs.writeFileSync(DATA_FILE, rawContent);
        console.log(`\\n🎉 Successfully updated ${totalUpdated} explanations!`);
    } else {
        console.log('\\nNo explanations were updated.');
    }
}

main();
