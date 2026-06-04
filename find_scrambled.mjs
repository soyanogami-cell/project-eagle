import fs from 'fs';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config({ path: 'frontend/.env' });

const readJSArray = (filePath, arrayName) => {
    let content = fs.readFileSync(filePath, 'utf-8');
    content = content.replace(new RegExp(`export\\s+const\\s+${arrayName}\\s*=\\s*`), '');
    content = content.replace(/;\s*$/, '');
    return eval(content);
};

const n3_s_1 = readJSArray('frontend/src/data/questions_n3_syntax_1.js', 'n3_s_1');
const n3_s_2 = readJSArray('frontend/src/data/questions_n3_syntax_2.js', 'n3_s_2');
const all_n3 = [...n3_s_1, ...n3_s_2];

const getSyntaxCorrectSentence = (q) => {
    if (!q || q.type !== 'syntax' || !q.display || !q.choices) return null;
    let combined = q.display.replace(/★/g, '＿＿').replace(/\s+/g, ' ');
    q.choices.forEach(choice => {
        combined = combined.replace('＿＿', choice.replace(/\([\u3040-\u309f]+\)/g, '')); // remove ruby for reading
    });
    return combined.trim();
};

const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const run = async () => {
    console.log(`Checking ${all_n3.length} items for scrambled choices...`);
    const scrambled = [];

    const batchSize = 10;
    for (let i = 0; i < all_n3.length; i += batchSize) {
        const batch = all_n3.slice(i, i + batchSize);
        console.log(`Processing batch ${i/batchSize + 1}...`);
        
        const prompts = batch.map(q => {
            const sentence = getSyntaxCorrectSentence(q);
            return `ID: ${q.id} | Sentence: ${sentence} | English: ${q.english}`;
        }).join('\n');

        const prompt = `You are a strict Japanese grammar auditor.
Below are several constructed Japanese sentences. Some of them have been assembled from scrambled puzzle parts and have UNNATURAL or INCORRECT word order. 

Analyze each sentence. If the word order is weird, non-standard, or scrambled (e.g. splitting a set phrase like "絶対に違いない" into "違い絶対にない"), mark it as SCRAMBLED.
If it is perfectly natural and grammatic, mark it OK.

${prompts}

Output as pure JSON object mapping ID to "SCRAMBLED" or "OK". 
Example: {"n3_s_1": "OK", "n3_s_2": "SCRAMBLED"}
`;
        try {
            const result = await model.generateContent(prompt);
            let text = result.response.text();
            text = text.replace(/```json/g, '').replace(/```/g, '').trim();
            const parsed = JSON.parse(text);
            
            for (const [id, status] of Object.entries(parsed)) {
                if (status === "SCRAMBLED") {
                    const q = batch.find(b => b.id === id);
                    scrambled.push(q);
                    console.log(`🚨 [SCRAMBLED] ${id}: ${getSyntaxCorrectSentence(q)}`);
                }
            }
        } catch (e) {
            console.error('Error on batch', e);
        }
    }
    
    console.log(`Total Scrambled Found: ${scrambled.length}`);
};

run();
