import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import 'dotenv/config';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

if (!GOOGLE_API_KEY) {
    console.error("❌ GOOGLE_API_KEY is not set.");
    process.exit(1);
}

async function callGemini(prompt) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GOOGLE_API_KEY}`;
    
    const body = {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
            temperature: 0.1, 
            responseMimeType: "application/json"
        }
    };

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    });

    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    return JSON.parse(data.candidates[0].content.parts[0].text);
}

async function checkRigorous() {
    const file1 = `file://${path.join(__dirname, 'frontend', 'src', 'data', 'questions_n3_syntax_1.js')}`;
    const file2 = `file://${path.join(__dirname, 'frontend', 'src', 'data', 'questions_n3_syntax_2.js')}`;

    console.log(`📦 Loading data...`);
    const mod1 = await import(file1);
    const mod2 = await import(file2);
    
    const allQuestions = [...mod1.n3_s_1, ...mod2.n3_s_2];

    console.log(`🔬 Rigorously scanning ALL ${allQuestions.length} questions for missing valid answers...`);

    const badQuestions = [];
    const BATCH_SIZE = 10;
    
    for (let i = 0; i < allQuestions.length; i += BATCH_SIZE) {
        const batch = allQuestions.slice(i, i + BATCH_SIZE);
        console.log(`   Scanning batch ${i+1} to ${i + batch.length}...`);

        const prompt = `You are a strict, top-tier Japanese native linguist formatting JLPT N3 quizzes.
Here are the quiz structures. In each quiz, a student must arrange 4 Japanese phrases provided in 'choices' into the 4 blank slots inside the 'display' string. The '★' indicates the target slot. The system only marks the student correct if the word they place in the '★' slot is defined in the 'answers' array.
HOWEVER, in Japanese, it is very common that multiple word orders are perfectly natural grammatically. If a student creates a perfectly natural sentence, the phrase that lands in the '★' slot MUST be inside the 'answers' array. If it is NOT, it is a fatal bug ("悪問").

Your strict instructions for each quiz object:
1. Identify in the 'display' which position the '★' is (e.g. 1st, 2nd, 3rd, or 4th slot).
2. Generate ALL perfectly natural Japanese sentences that use exactly the prefix/suffix in 'display' and all 4 'choices'. (Remember, adverbs, time words, or independent clauses can often swap!).
3. For EACH naturally valid arrangement you found, what 'choice' ends up in the '★' slot?
4. Are ALL of those valid '★' choices present in the 'answers' array?
5. If you find a naturally valid arrangement that places a choice in the '★' slot, BUT that choice is MISSING from the 'answers' array, mark "has_fatal_bug": true. Provide "missing_answer: [the missing string]" and detail the entire valid arrangement in "reason".

Input Quizzes:
${JSON.stringify(batch, null, 2)}

Return a strict JSON array of objects, one for each quiz:
[{ "id": "...", "has_fatal_bug": true/false, "missing_answers": ["...", "..."], "reason": "..." }, ...]
Leave "missing_answers" empty if "has_fatal_bug" is false.`;

        try {
            const batchResult = await callGemini(prompt);
            for (const res of batchResult) {
                if (res.has_fatal_bug) {
                    badQuestions.push(res);
                }
            }
        } catch (error) {
            console.error(`   ❌ Failed batch at index ${i}:`, error.message);
        }
        
        await new Promise(res => setTimeout(res, 2000));
    }

    console.log('\\n================= RIGOROUS AUDIT RESULTS ==================');
    if (badQuestions.length === 0) {
        console.log('🎉 ASTONISHING! Zero missing answers detected. The logic is impenetrable.');
    } else {
        console.log(`⚠️ AI detected ${badQuestions.length} fatal bugs where a correct valid answer is NOT in the answers array!`);
        for (const bq of badQuestions) {
            console.log(`\\n- ID: ${bq.id}`);
            console.log(`  Missing valid answer(s) for ★: ${JSON.stringify(bq.missing_answers)}`);
            console.log(`  Justification: ${bq.reason}`);
        }
    }
    console.log('===========================================================\\n');
}

checkRigorous();
