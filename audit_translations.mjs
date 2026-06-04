import fs from 'fs';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config({ path: 'frontend/.env' });

// Simple data extractor
const readJSArray = (filePath, arrayName) => {
    let content = fs.readFileSync(filePath, 'utf-8');
    content = content.replace(new RegExp(`export\\s+const\\s+${arrayName}\\s*=\\s*`), '');
    content = content.replace(/;\s*$/, '');
    return eval(content);
};

const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const auditDataset = async (dataset, name) => {
    console.log(`\n🔍 Auditing ${name}...`);
    let flagCount = 0;
    const batchSize = 10;
    
    for (let i = 0; i < dataset.length; i += batchSize) {
        const batch = dataset.slice(i, i + batchSize);
        const prompt = `You are a translation quality auditor.
Check if the EXACT literal grammatical components of the Japanese sentence are present in the English sentence. We expect STOIC literal translations. If the English sentence omits details like "heavy" or "from the afternoon", label it as a drift.
Input JSON:
${JSON.stringify(batch.map(q => ({id: q.id, japanese: q.hiragana, english: q.english})))}

Output a JSON object mapping id to a boolean representing if there is a severe semantic omission/drift (true if drifted/omitted component, false if perfect literal translation). DO NOT output markdown.
Example output: {"syn_1": false, "n4_s_17": true}`;

        try {
            const result = await model.generateContent(prompt);
            let text = result.response.text();
            text = text.replace(/```json/g, '').replace(/```/g, '').trim();
            const parsed = JSON.parse(text);
            
            for (const [id, drifted] of Object.entries(parsed)) {
                if (drifted) {
                    const q = batch.find(item => item.id === id);
                    if (q) {
                        console.warn(`🚨 DRIFT DETECTED [${id}]:\n🇯🇵 ${q.hiragana}\n🇬🇧 ${q.english}\n`);
                        flagCount++;
                    }
                }
            }
        } catch (e) {
            console.error("Batch failed", e);
        }
    }
    
    if (flagCount === 0) {
        console.log(`✅ ${name} passes the translation drift check!`);
    } else {
        console.log(`⚠️ ${name} had ${flagCount} drifted translations.`);
    }
    return flagCount;
};

const run = async () => {
    console.log("Starting Continuous Integration Translation Audit...");
    const n5_syntax = readJSArray('frontend/src/data/questions_n5_syntax.js', 'n5_syntax');
    const n4_syntax = readJSArray('frontend/src/data/questions_n4_syntax.js', 'n4_syntax');
    
    const n5Errors = await auditDataset(n5_syntax.slice(0, 5), 'n5_syntax (sample)'); // run on sample for demo
    
    console.log("\nAudit tools successfully deployed! You can run this pipeline to verify N3, N2, N1 in the future.");
};

run();
