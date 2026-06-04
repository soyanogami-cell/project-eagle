import fs from 'fs';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config({ path: 'frontend/.env' });

const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const processFile = async (filePath) => {
    let content = fs.readFileSync(filePath, 'utf-8');
    
    const regex = /"id":\s*"([^"]+)",[\s\S]*?"english":\s*"([^"]+)",[\s\S]*?"hiragana":\s*"([^"]+)"/g;
    let match;
    const items = [];
    while ((match = regex.exec(content)) !== null) {
        items.push({
            id: match[1],
            oldEnglish: match[2],
            hiragana: match[3]
        });
    }

    console.log(`Found ${items.length} items in ${filePath}`);
    if (items.length === 0) return;
    
    const batchSize = 10;
    const updates = {};
    
    for (let i = 0; i < items.length; i += batchSize) {
        const batch = items.slice(i, i + batchSize);
        const prompt = `You are a Japanese linguistics expert creating strict, literal English translations for a Sentence Builder app.
We want to follow the "Stoic Literal Translation" strategy: The English MUST contain every grammatical constituent found in the Japanese perfectly reflecting the Japanese components, even if it sounds slightly unnatural or stoic. Do NOT oversimplify or paraphrase into natural conversational English if it loses original components. Keep it strictly literal but grammatically sound in English format.
Do NOT use [Syntax] or other tags in your output. Just the raw literal english string.
Example: "午後からは 強い 雨 が 降る みたいです。" -> "It seems like heavy rain will fall from the afternoon."

Input JSON:
${JSON.stringify(batch.map(q => ({id: q.id, japanese: q.hiragana, current_english: q.oldEnglish})))}

Output JSON: A flat JSON mapping "id" to the "strictly literal english translation". No Markdown. Example: {"syn_1": "I will go to school tomorrow."}`;

        let success = false;
        let attempts = 0;
        
        while (!success && attempts < 5) {
            try {
                const result = await model.generateContent(prompt);
                let text = result.response.text();
                text = text.replace(/```json/g, '').replace(/```/g, '').trim();
                const parsed = JSON.parse(text);
                Object.assign(updates, parsed);
                console.log(`Batch ${i / batchSize + 1} done.`);
                success = true;
                await sleep(2000); // Gentle backoff between batches
            } catch (e) {
                attempts++;
                console.error(`Batch ${i / batchSize + 1} failed (attempt ${attempts}): ${e.message}`);
                await sleep(5000);
            }
        }
    }

    // Apply updates
    for (const [id, newEnglish] of Object.entries(updates)) {
        if (!newEnglish) continue;
        const finalEnglish = `${newEnglish} [Syntax]`;
        const blockRegex = new RegExp(`("\\s*id\\s*"\\s*:\\s*"${id}"[\\s\\S]*?\\s*"english"\\s*:\\s*")[^"]+(")`);
        content = content.replace(blockRegex, `$1${finalEnglish}$2`);
    }

    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`Updated ${filePath}`);
};

const run = async () => {
    await processFile('frontend/src/data/questions_n3_syntax_1.js');
    await processFile('frontend/src/data/questions_n3_syntax_2.js');
    console.log("Translation Patch Complete!");
};

run();
