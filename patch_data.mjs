import fs from 'fs';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config({ path: 'frontend/.env' });

// We use eval to safely read the JS file
const readJSArray = (filePath, arrayName) => {
    let content = fs.readFileSync(filePath, 'utf-8');
    content = content.replace(new RegExp(`export\\s+const\\s+${arrayName}\\s*=\\s*`), '');
    content = content.replace(/;\s*$/, '');
    return eval(content);
};

const n5_syntax = readJSArray('frontend/src/data/questions_n5_syntax.js', 'n5_syntax');
const n4_syntax = readJSArray('frontend/src/data/questions_n4_syntax.js', 'n4_syntax');

console.log("N5 count:", n5_syntax.length);
console.log("N4 count:", n4_syntax.length);

const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const translateDataset = async (dataset, name, filePath) => {
    console.log(`Translating ${name}...`);
    const batchSize = 10;
    
    for (let i = 0; i < dataset.length; i += batchSize) {
        const batch = dataset.slice(i, i + batchSize);
        const prompt = `You are a strict Japanese linguistics expert creating FULL literal English translations for a Sentence Builder app.
We want the "Stoic Literal Translation" strategy: The English MUST contain EVERY grammatical constituent found in the Japanese perfectly reflecting the Japanese components, even if it sounds a bit unnatural. Do NOT oversimplify or paraphrase into conversational English if Japanese components are omitted.
Example 1: "午後からは 強い 雨 が 降る みたいです。" -> "It seems like heavy rain will fall from the afternoon."
Example 2: "わたしは あした くるまで がっこうへ いきます。" -> "I will go to school by car tomorrow."

Task:
Input JSON:
${JSON.stringify(batch.map(q => ({id: q.id, japanese: q.hiragana, current_english: q.english})))}

Output JSON: A flat JSON object mapping "id" to the "strictly literal english translation" string. Do NOT use markdown tags like \`\`\`json. Do not append "[Syntax]" tag, I will append it manually.
Example output: {"syn_1": "I will go to school by car tomorrow.", "n4_s_17": "It seems like heavy rain will fall from the afternoon."}`;

        try {
            const result = await model.generateContent(prompt);
            let text = result.response.text();
            text = text.replace(/```json/g, '').replace(/```/g, '').trim();
            const parsed = JSON.parse(text);
            
            for (let j = i; j < i + batchSize && j < dataset.length; j++) {
                const id = dataset[j].id;
                if (parsed[id]) {
                    dataset[j].english = `${parsed[id]} [Syntax]`;
                }
            }
            console.log(`Batch ${i / batchSize + 1} done.`);
        } catch (e) {
            console.error("Batch failed", e);
        }
    }

    const newContent = `export const ${name} = ${JSON.stringify(dataset, null, 4)};\n`;
    fs.writeFileSync(filePath, newContent, 'utf-8');
    console.log(`Saved ${filePath}`);
};

const run = async () => {
    await translateDataset(n5_syntax, 'n5_syntax', 'frontend/src/data/questions_n5_syntax.js');
    await translateDataset(n4_syntax, 'n4_syntax', 'frontend/src/data/questions_n4_syntax.js');
    console.log("Translation Patch Complete!");
};

run();
