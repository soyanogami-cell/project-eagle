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

const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const patchDataset = async (dataset, name, filePath) => {
    console.log(`\nEvaluating ${name} for Ghost Data...`);
    
    const ghosts = [];
    for (const q of dataset) {
        if (q.type !== 'syntax') continue;
        const answerMatch = q.answers.every(a => q.choices.includes(a));
        if (!answerMatch || q.id === "n3_s_27") {
             if (!ghosts.includes(q)) ghosts.push(q);
        }
    }
    
    console.log(`Found ${ghosts.length} ghosts.`);
    if (ghosts.length === 0) return;

    for (let i = 0; i < ghosts.length; i++) {
        const q = ghosts[i];
        console.log(`Patching ${q.id}...`);
        
        const puzzleItems = q.choices.join(', ');
        const prompt = `You are an expert Japanese teacher.
We have corrupted "Ghost Data" for a sentence builder puzzle.
Puzzle ID: ${q.id}
Display Template: ${q.display}
Available Choices: ${JSON.stringify(q.choices)}

Task:
1. Reconstruct the logical Japanese sentence using ALL the choices in the correct order based on the display template. 
2. Determine which specific string(s) from the 'choices' array falls exactly onto the ★ (star) position. It must be an EXACT string match from the choices array.
3. Write the full correct sentence reading in HIRAGANA ONLY. No kanji, spaces between syntactic words. But omit the surrounding parts that are not the blanks if you want, actually wait: provide the ENTIRE sentence reading in hiragana (Display text + choices placed). For example, "わたしは こえを だして なきたく なるほど かなしい。"
4. Write a strictly literal English translation (Stoic Literal Translation) reflecting every grammatical element.

Output strictly as a JSON object:
{
  "answers": ["exact_choice_string"],
  "hiragana": "full hiragana sentence",
  "english": "Strictly literal english translation"
}`;

        try {
            const result = await model.generateContent(prompt);
            let text = result.response.text();
            text = text.replace(/```json/g, '').replace(/```/g, '').trim();
            const parsed = JSON.parse(text);
            
            // Assign parsed data
            q.answers = parsed.answers;
            q.hiragana = parsed.hiragana;
            q.english = `${parsed.english} [Syntax]`;
            
            console.log(`✅ Fixed ${q.id}`);
            
        } catch (e) {
            console.error(`Failed on ${q.id}`, e);
        }
    }

    const newContent = `export const ${name} = ${JSON.stringify(dataset, null, 4)};\n`;
    fs.writeFileSync(filePath, newContent, 'utf-8');
    console.log(`Saved ${filePath}`);
};

const run = async () => {
    await patchDataset(n3_s_1, 'n3_s_1', 'frontend/src/data/questions_n3_syntax_1.js');
    await patchDataset(n3_s_2, 'n3_s_2', 'frontend/src/data/questions_n3_syntax_2.js');
    console.log("Ghost Patch Complete!");
};

run();
