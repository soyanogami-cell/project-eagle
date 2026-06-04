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

const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const run = async () => {
    console.log(`Checking ${all_n3.length} items for commutative ambiguity...`);
    const ambiguous = [];

    const batchSize = 10;
    for (let i = 0; i < all_n3.length; i += batchSize) {
        const batch = all_n3.slice(i, i + batchSize);
        console.log(`Processing batch ${i/batchSize + 1}...`);
        
        const prompts = batch.map(q => {
            return `ID: ${q.id} | Display: ${q.display} | Choices: ${JSON.stringify(q.choices)}`;
        }).join('\n');

        const prompt = `You are a strict Japanese JLPT N3 grammar auditor.
Below are several sentence builder puzzles. For each puzzle, the player must place the 4 Choices into the 4 slots (★ is one of the slots).

Analyze if the 4 Choices can be placed in MULTIPLE DIFFERENENT COMBINATIONS that are BOTH grammatically perfect and logically sound.
For example, if choices are ["A", "B", "and", "or"], maybe "A and B" OR "B and A" are both possible.
If there is ONLY ONE perfectly natural Japanese sequence, mark it "OK".
If there are MULTIPLE natural valid structural permutations (commutativity, floating adverbs, interchangeable nouns), mark it "AMBIGUOUS".

${prompts}

Output as pure JSON object mapping ID to "AMBIGUOUS" or "OK", AND provide the alt sequence if AMBIGUOUS.
Example: {"n3_s_1": {"status": "OK"}, "n3_s_2": {"status": "AMBIGUOUS", "alt": "フランスご ばかりか えいご も"}}
`;
        try {
            const result = await model.generateContent(prompt);
            let text = result.response.text();
            text = text.replace(/```json/g, '').replace(/```/g, '').trim();
            const parsed = JSON.parse(text);
            
            for (const [id, data] of Object.entries(parsed)) {
                if (data.status === "AMBIGUOUS") {
                    const q = batch.find(b => b.id === id);
                    ambiguous.push({q, alt: data.alt});
                    console.log(`🚨 [AMBIGUOUS] ${id}: ${data.alt}`);
                }
            }
        } catch (e) {
            console.error('Error on batch', e);
        }
    }
    
    console.log(`Total Ambiguous Found: ${ambiguous.length}`);
};

run();
