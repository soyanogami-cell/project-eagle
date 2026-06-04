import fs from 'fs';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const apiKey = process.env.GOOGLE_API_KEY;
if (!apiKey) {
    console.error("GOOGLE_API_KEY is missing!");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);
// Use Gemini 3.1 Pro Preview as requested
const model = genAI.getGenerativeModel({ model: "gemini-3.1-pro-preview" });

const units = [
    { unit: 1, theme: "Verbs: Past & Future (過去と未来の動詞)", count: 50 },
    { unit: 2, theme: "Irregular Verbs (不規則動詞)", count: 50 },
    { unit: 3, theme: "Daily Chores & Life (家事と日常生活)", count: 50 },
    { unit: 4, theme: "Hobbies & Entertainment (趣味と娯楽)", count: 50 },
    { unit: 5, theme: "School Life & Subjects (学校生活と教科)", count: 50 },
    { unit: 6, theme: "Health, Body & Feelings (健康、体、感情)", count: 50 },
    { unit: 7, theme: "Town, Places & Directions (街、場所、道案内)", count: 50 },
    { unit: 8, theme: "Shopping, Money & Food (買い物、お金、食べ物)", count: 50 },
    { unit: 9, theme: "Nature, Weather & Seasons (自然、天気、季節)", count: 50 },
    { unit: 10, theme: "Important Adjectives (重要な形容詞)", count: 50 },
    { unit: 11, theme: "Adverbs & Prepositions (副詞と前置詞)", count: 50 },
    { unit: 12, theme: "Conjunctions & Phrases (接続詞と熟語)", count: 50 },
    { unit: 13, theme: "Missing Essential Words (必須単語の補完)", count: 50 }
];

async function generateUnit(unitInfo) {
    console.log(`Generating Unit ${unitInfo.unit}: ${unitInfo.theme}...`);
    
    const prompt = `You are an expert English teacher in Japan creating vocabulary materials for Eiken Grade 4 (Junior High School 2nd year level).
Generate EXACTLY ${unitInfo.count} unique essential vocabulary words/phrases for the theme: "${unitInfo.theme}".
Rules:
1. Target Level: STRICTLY Eiken Grade 4. Exclude very basic words from Eiken 5 (like "dog", "apple", "I", "play") unless they are used in a new specific Grade 4 phrase (e.g. "play the guitar").
2. Ensure no duplicates within this list.
3. Include Eiken 4 level grammar in the example sentences if possible (e.g., to-infinitive, gerund, comparative, future tense).
4. Output MUST be a valid JSON array of objects. Do not use Markdown block wrappers in the final JSON string if you can, just output the JSON.

Expected JSON format:
[
  {
    "word": "enjoy",
    "meaning": "～を楽しむ",
    "partOfSpeech": "動詞",
    "exampleEn": "I enjoy playing tennis with my friends.",
    "exampleJa": "私は友達とテニスをするのを楽しみます。"
  }
]
`;

    try {
        const result = await model.generateContent(prompt);
        let text = result.response.text();
        
        // Clean markdown backticks if present
        if (text.startsWith('\`\`\`json')) {
            text = text.replace(/^\`\`\`json/, '').replace(/\`\`\`$/, '');
        } else if (text.startsWith('\`\`\`')) {
            text = text.replace(/^\`\`\`/, '').replace(/\`\`\`$/, '');
        }

        const data = JSON.parse(text);
        if (data.length < unitInfo.count * 0.8) {
             console.warn(`Warning: Model only returned ${data.length} items for Unit ${unitInfo.unit}.`);
        }
        return data;
    } catch (e) {
        console.error(`Failed Unit ${unitInfo.unit}:`, e);
        return [];
    }
}

async function main() {
    const allUnits = [];
    for (const u of units) {
        const words = await generateUnit(u);
        allUnits.push({
            unit: u.unit,
            theme: u.theme,
            words: words
        });
        // 3 second delay to avoid API rate limits
        await new Promise(res => setTimeout(res, 3000));
    }
    
    const outputDir = './frontend/src/data/courses/eiken_4';
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }
    
    const outputPath = `${outputDir}/vocab_units.js`;
    
    let fileContent = `// Auto-generated Eiken 4 Vocabulary (Gemini 3.1 Pro Preview)\n\n`;
    fileContent += `export const eiken4_vocab_units = ${JSON.stringify(allUnits, null, 2)};\n\n`;
    
    fileContent += `
// Dynamically generate multiple-choice quiz questions from the units
export const eiken4_all_vocab_questions = eiken4_vocab_units.flatMap((unit) => 
    unit.words.map((w, wIdx) => {
        // Collect all possible meanings to use as distractors
        const allMeanings = eiken4_vocab_units.flatMap(u => u.words.map(xw => xw.meaning));
        const dummies = allMeanings.filter(m => m !== w.meaning).sort(() => 0.5 - Math.random()).slice(0, 3);
        const options = [w.meaning, ...dummies].sort(() => 0.5 - Math.random());
        
        return {
            id: \`eiken4_unit\${unit.unit}_\${wIdx}\`,
            type: 'word',
            mode: 'EN_TO_JP',
            examSection: 'VOCAB',
            taskLabel: \`Unit \${unit.unit}: \${unit.theme.split(' (')[0]}\`, 
            question: w.word,
            options: options,
            correct: w.meaning,
            explanation: \`【品詞】\${w.partOfSpeech}\\n【例文】\${w.exampleEn}\\n【訳】\${w.exampleJa}\`
        };
    })
);
`;

    fs.writeFileSync(outputPath, fileContent, 'utf8');
    console.log(`Successfully generated and saved to ${outputPath}`);
}

main();
