import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
import dotenv from 'dotenv';
dotenv.config();

const API_KEY = process.env.GOOGLE_API_KEY;
if (!API_KEY) {
    console.error("No GOOGLE_API_KEY found in .env");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(API_KEY);
// Using 2.0-flash because it is extremely stable and handles large bulk generation well
const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    generationConfig: {
        responseMimeType: "application/json",
    }
});

const delay = ms => new Promise(res => setTimeout(res, ms));

async function generateAndInject(type, promptStr, filePath) {
    console.log(`Generating ${type}...`);
    try {
        const result = await model.generateContent(promptStr);
        const text = result.response.text();
        const items = JSON.parse(text);
        
        let content = fs.readFileSync(filePath, 'utf8');
        const closingBracketIndex = content.lastIndexOf(']');
        
        if (closingBracketIndex !== -1) {
            let insertion = items.map(item => JSON.stringify(item, null, 4)).join(',\n  ');
            insertion = insertion.split('\n').map(line => '  ' + line).join('\n');
            const beforeBracket = content.substring(0, closingBracketIndex).trimEnd();
            const trailingComma = beforeBracket.endsWith(',') ? '' : ',';
            
            content = beforeBracket + trailingComma + '\n' + insertion + '\n];\n';
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`✅ Added ${items.length} new ${type} questions.`);
            return items.length;
        }
    } catch (e) {
        console.error(`❌ Failed on ${type}:`, e.message);
        return 0;
    }
}

async function run() {
    // Vocab to 100: missing 51-100 (50 questions)
    // Batch of 25 to avoid output token limits but reduce request count
    const vocabBatches = [
        { start: 51, end: 75 },
        { start: 76, end: 100 }
    ];
    
    for (const b of vocabBatches) {
        await generateAndInject(
            'vocab', 
            `Generate EXACTLY 25 Eiken Grade 5 (英検5級) vocabulary questions. Output ONLY a JSON array of objects. Schema: {"id": "eiken5_mock1_v_${b.start}", "examSection": "VOCAB", "type": "word", "taskLabel": "語彙", "question": "Sentence with (　　　).", "options": ["A", "B", "C", "D"], "correct": "A", "explanation": "Japanese explanation"} IDs must be strictly sequentially from eiken5_mock1_v_${String(b.start).padStart(2, '0')} to eiken5_mock1_v_${String(b.end).padStart(2, '0')}. Ensure the English level is junior high 1st year. Mix nouns, verbs, prepositions, and adjectives.`, 
            './frontend/src/data/courses/eiken_5/mock1_vocab.js'
        );
        await delay(5000); // 5 sec delay
    }

    // Conversation to 50: missing 26-50 (25 questions)
    await generateAndInject(
        'conversation', 
        `Generate EXACTLY 25 Eiken Grade 5 (英検5級) short conversation questions. Output ONLY a JSON array. Schema: {"id": "eiken5_mock1_c_26", "type": "word", "examSection": "READING", "taskLabel": "会話文", "question": "A: Sentence\\nB: (　　　).", "options": ["A", "B", "C", "D"], "correct": "A", "explanation": "Japanese explanation"} IDs must be strictly sequentially from eiken5_mock1_c_26 to eiken5_mock1_c_50. Difficulty: Eiken Grade 5. Typical daily greetings, permissions, and basic Q&A.`, 
        './frontend/src/data/courses/eiken_5/mock1_conversation.js'
    );
    await delay(5000);

    // Syntax to 50: missing 26-50 (25 questions)
    await generateAndInject(
        'syntax', 
        `Generate EXACTLY 25 Eiken Grade 5 (英検5級) sentence ordering (Syntax) questions. Output ONLY a JSON array. Schema: {"id": "eiken5_mock1_s_26", "type": "syntax", "examSection": "READING", "taskLabel": "語句整序", "english": "Full english sentence. [Syntax]", "display": "Japanese translation.\\nWord1 ＿＿ ＿＿ ★ ＿＿ WordX.", "choices": ["A", "B", "C", "D"], "answers": ["correct_choice_for_star"], "hiragana": "Full english sentence.", "explanation": {"en": "The correct order is '...'.", "ja": "正しい語順は... 3番目の空白（★）には... が入ります。"}} IDs must be strictly sequentially from eiken5_mock1_s_26 to eiken5_mock1_s_50. Display has exactly 4 blanks (＿＿), one is ★. Difficulty: Eiken Grade 5.`, 
        './frontend/src/data/courses/eiken_5/mock1_syntax.js'
    );
    
    console.log("All completion batches complete!");
}
run();
