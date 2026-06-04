import fs from 'fs';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini API
if (!process.env.GEMINI_API_KEY) {
    console.error("Please set GEMINI_API_KEY environment variable.");
    process.exit(1);
}
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    systemInstruction: "You are an expert Japanese linguist and JLPT N3 instructor."
});

// Load questions
import { n3_s_1 } from './frontend/src/data/questions_n3_syntax_1.js';
import { n3_s_2 } from './frontend/src/data/questions_n3_syntax_2.js';
const allQuestions = [...n3_s_1, ...n3_s_2];

async function analyze() {
    console.log(`Starting analysis of ${allQuestions.length} N3 Syntax questions...`);
    
    const BATCH_SIZE = 25;
    let ambiguousQuestions = [];

    for (let i = 0; i < allQuestions.length; i += BATCH_SIZE) {
        const batch = allQuestions.slice(i, i + BATCH_SIZE);
        const batchPrompt = batch.map(q => {
            return `ID: ${q.id}
Prefix: ${q.display.split('＿＿')[0]}
Choices (Canonical Order): ${JSON.stringify(q.choices)}
Suffix: ${q.display.split('＿＿').pop().replace('★', '')}
`;
        }).join('\n\n');

        const prompt = `Review the following JLPT N3 Syntax puzzle questions. For each question, decide if there is MORE THAN ONE grammatically natural and logically sound order of the 4 choices that fits between the prefix and suffix.

Note: The "Choices (Canonical Order)" provided is the intended sequence.
If there is NO other natural way to arrange all 4 choices, ignore the question.
If there IS another natural, grammatically correct way to arrange all 4 choices without changing the meaning of the sentence significantly, list the alternate full sequence.

Output a JSON array of objects.
Format:
[
  {
    "id": "n3_s_x",
    "ambiguity_reason": "Explanation of why the alternate order is also natural",
    "canonical_sequence": ["A", "B", "C", "D"],
    "alternate_valid_sequences": [
      ["C", "A", "B", "D"]
    ]
  }
]

Questions:
${batchPrompt}`;

        console.log(`Processing batch ${i / BATCH_SIZE + 1} / Math.ceil(${allQuestions.length} / ${BATCH_SIZE})...`);
        try {
            const result = await model.generateContent(prompt);
            let responseText = result.response.text();
            
            // Clean markdown formatting if present
            if (responseText.includes('\`\`\`json')) {
                responseText = responseText.split('\`\`\`json')[1].split('\`\`\`')[0].trim();
            } else if (responseText.includes('\`\`\`')) {
                responseText = responseText.split('\`\`\`')[1].split('\`\`\`')[0].trim();
            }

            const json = JSON.parse(responseText);
            if (json && json.length > 0) {
                ambiguousQuestions.push(...json);
            }
        } catch (error) {
            console.error(`Error processing batch ${i / BATCH_SIZE + 1}:`, error);
        }
    }

    fs.writeFileSync('./n3_syntax_ambiguities.json', JSON.stringify(ambiguousQuestions, null, 2));
    console.log(`\nAnalysis complete! Found ${ambiguousQuestions.length} potentially ambiguous questions. Saved to n3_syntax_ambiguities.json`);
}

analyze();
