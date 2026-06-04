/**
 * JLPT N2 Listening Question Generator (Mega Pipeline)
 * Generates 5 categories of listening questions using Gemini 2.5 Flash:
 * 1. Quick Response (即時応答) - 50 questions
 * 2. Task Understanding (課題理解) - 30 questions  
 * 3. Point Comprehension (ポイント理解) - 30 questions
 * 4. Expression (発話表現) - 30 questions
 * 5. Overview (概要理解) - 30 questions
 */
import { GoogleGenerativeAI } from '@google/generative-ai';
import { writeFileSync, readFileSync, existsSync } from 'fs';
import 'dotenv/config';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

const OUTPUT_DIR = 'frontend/src/data/courses/jlpt_n2';
const PROGRESS_FILE = 'scripts/.n2_listening_progress.json';

// ---------- Progress Management ----------
function loadProgress() {
    if (existsSync(PROGRESS_FILE)) {
        return JSON.parse(readFileSync(PROGRESS_FILE, 'utf-8'));
    }
    return { quick_response: [], task: [], point: [], expression: [], overview: [] };
}

function saveProgress(progress) {
    writeFileSync(PROGRESS_FILE, JSON.stringify(progress, null, 2));
}

// ---------- Category Configs ----------
const CATEGORIES = [
    {
        key: 'quick_response',
        target: 50,
        subCategory: 'quick_response',
        exportName: 'listeningQuickResponseData',
        outputFile: `${OUTPUT_DIR}/listening_quick_response_custom.js`,
        prompt: (batchNum) => `You are a JLPT N2 exam question creator. Generate 5 UNIQUE N2-level "Quick Response" (即時応答) listening questions as a JSON array.

CRITICAL RULES:
- Each question has ONE prompt speaker and THREE response options (1, 2, 3)
- Only ONE option is correct; the other two must contain CLEAR logical contradictions, tense mismatches, or inappropriate keigo
- Use N2-level grammar: ～ものの、～にもかかわらず、～たところ、～わけがない、～に違いない、～ことから、～上で、～次第、～以上、～一方で、etc.
- Topics: business negotiations, formal complaints, academic discussions, news reports, medical consultations, legal matters, real estate, financial advice
- ALL kanji must have furigana in [kanji](reading) format
- Each question MUST have a detailed English explanation analyzing why each option is correct/incorrect
- Batch ${batchNum}: Make these UNIQUE, do not repeat scenarios

Return ONLY a valid JSON array with this exact structure:
[{
  "id": "n2_listen_quick_custom_XXX",
  "type": "listening",
  "category": "listening", 
  "subCategory": "quick_response",
  "lessonId": "quick_XX",
  "options": ["1", "2", "3"],
  "answer": "1",
  "script": [
    {"speaker": "男の人", "text": "prompt text with [漢字](かんじ) furigana"},
    {"speaker": "1番", "text": "option 1"},
    {"speaker": "2番", "text": "option 2"},
    {"speaker": "3番", "text": "option 3"}
  ],
  "explanation": "Detailed English explanation...",
  "course": "jlpt_n2",
  "english": "Full English translation"
}]`
    },
    {
        key: 'task',
        target: 30,
        subCategory: 'task_understanding',
        exportName: 'listeningTaskData',
        outputFile: `${OUTPUT_DIR}/listening_task_custom.js`,
        prompt: (batchNum) => `You are a JLPT N2 exam question creator. Generate 3 UNIQUE N2-level "Task Understanding" (課題理解) listening questions as a JSON array.

CRITICAL RULES:
- Each question features a DIALOGUE between 2 speakers (男の人/女の人, or with titles like 部長/課長/先輩)
- The dialogue must discuss a specific TASK or ACTION that needs to be done
- The question asks: "What will the person do NEXT?" or "What should they do?"
- 4 answer options, only ONE is correct
- Use N2-level vocabulary and grammar throughout
- Topics: workplace projects, university research, event planning, travel arrangements, home renovation, investment decisions
- ALL kanji must have furigana in [kanji](reading) format
- Batch ${batchNum}: Make these UNIQUE

Return ONLY a valid JSON array:
[{
  "id": "n2_listen_task_custom_XXX",
  "type": "listening",
  "category": "listening",
  "subCategory": "task_understanding", 
  "lessonId": "task_XX",
  "options": ["1", "2", "3", "4"],
  "answer": "2",
  "script": [
    {"speaker": "男の人", "text": "dialogue line with [漢字](かんじ)"},
    {"speaker": "女の人", "text": "dialogue line with [漢字](かんじ)"},
    {"speaker": "男の人", "text": "dialogue continues..."},
    {"speaker": "女の人", "text": "dialogue continues..."},
    {"speaker": "質問", "text": "[男](おとこ)の[人](ひと)はこの[後](あと)[何](なに)をしますか。"},
    {"speaker": "1番", "text": "option 1"},
    {"speaker": "2番", "text": "option 2"},
    {"speaker": "3番", "text": "option 3"},
    {"speaker": "4番", "text": "option 4"}
  ],
  "explanation": "Detailed English explanation...",
  "course": "jlpt_n2",
  "english": "Full English translation of dialogue and options"
}]`
    },
    {
        key: 'point',
        target: 30,
        subCategory: 'point_comprehension',
        exportName: 'listeningPointData',
        outputFile: `${OUTPUT_DIR}/listening_point_custom.js`,
        prompt: (batchNum) => `You are a JLPT N2 exam question creator. Generate 3 UNIQUE N2-level "Point Comprehension" (ポイント理解) listening questions as a JSON array.

CRITICAL RULES:
- A question is stated BEFORE the dialogue begins
- The dialogue between 2 speakers contains the answer to that specific question
- Listeners must identify the KEY POINT from the conversation
- 4 answer options, only ONE is correct
- Use N2-level grammar and vocabulary
- Topics: reasons for decisions, opinions on policies, recommendations, causes of problems, future plans
- ALL kanji must have furigana in [kanji](reading) format
- Batch ${batchNum}: Make these UNIQUE

Return ONLY a valid JSON array:
[{
  "id": "n2_listen_point_custom_XXX",
  "type": "listening",
  "category": "listening",
  "subCategory": "point_comprehension",
  "lessonId": "point_XX",
  "options": ["1", "2", "3", "4"],
  "answer": "3",
  "script": [
    {"speaker": "質問", "text": "[女](おんな)の[人](ひと)が[一番](いちばん)[心配](しんぱい)していることは[何](なん)ですか。"},
    {"speaker": "男の人", "text": "dialogue with [漢字](かんじ)"},
    {"speaker": "女の人", "text": "dialogue with [漢字](かんじ)"},
    {"speaker": "男の人", "text": "dialogue continues..."},
    {"speaker": "1番", "text": "option 1"},
    {"speaker": "2番", "text": "option 2"},
    {"speaker": "3番", "text": "option 3"},
    {"speaker": "4番", "text": "option 4"}
  ],
  "explanation": "Detailed English explanation...",
  "course": "jlpt_n2",
  "english": "Full English translation"
}]`
    },
    {
        key: 'expression',
        target: 30,
        subCategory: 'expression',
        exportName: 'listeningExpressionData',
        outputFile: `${OUTPUT_DIR}/listening_expression_custom.js`,
        prompt: (batchNum) => `You are a JLPT N2 exam question creator. Generate 3 UNIQUE N2-level "Expression" (発話表現) listening questions as a JSON array.

CRITICAL RULES:
- A SITUATION is described, then the listener must choose the most appropriate UTTERANCE
- 3 answer options, only ONE is correct
- Focus on nuanced N2-level keigo, business Japanese, and socially appropriate expressions
- Topics: declining invitations politely, making formal requests, expressing disagreement tactfully, giving condolences, negotiating terms, apologizing for company mistakes
- ALL kanji must have furigana in [kanji](reading) format
- Batch ${batchNum}: Make these UNIQUE

Return ONLY a valid JSON array:
[{
  "id": "n2_listen_expr_custom_XXX",
  "type": "listening",
  "category": "listening",
  "subCategory": "expression",
  "lessonId": "expr_XX",
  "options": ["1", "2", "3"],
  "answer": "1",
  "script": [
    {"speaker": "状況説明", "text": "Situation description with [漢字](かんじ)"},
    {"speaker": "1番", "text": "expression option 1"},
    {"speaker": "2番", "text": "expression option 2"},
    {"speaker": "3番", "text": "expression option 3"}
  ],
  "explanation": "Detailed English explanation...",
  "course": "jlpt_n2",
  "english": "Full English translation"
}]`
    },
    {
        key: 'overview',
        target: 30,
        subCategory: 'overview',
        exportName: 'listeningOverviewData',
        outputFile: `${OUTPUT_DIR}/listening_overview_custom.js`,
        prompt: (batchNum) => `You are a JLPT N2 exam question creator. Generate 3 UNIQUE N2-level "Overview" (概要理解) listening questions as a JSON array.

CRITICAL RULES:
- A longer monologue or speech is given (announcement, lecture excerpt, news report)
- The listener must understand the OVERALL message, main argument, or speaker's intention
- 4 answer options, only ONE is correct
- Use formal/academic register appropriate for N2
- Topics: company announcements, university lectures, news commentary, public service announcements, seminar introductions
- ALL kanji must have furigana in [kanji](reading) format
- Batch ${batchNum}: Make these UNIQUE

Return ONLY a valid JSON array:
[{
  "id": "n2_listen_overview_custom_XXX",
  "type": "listening",
  "category": "listening",
  "subCategory": "overview",
  "lessonId": "overview_XX",
  "options": ["1", "2", "3", "4"],
  "answer": "4",
  "script": [
    {"speaker": "話者", "text": "Long monologue/speech with [漢字](かんじ)..."},
    {"speaker": "質問", "text": "[話者](わしゃ)が[最](もっと)も[伝](つた)えたいことは[何](なん)ですか。"},
    {"speaker": "1番", "text": "option 1"},
    {"speaker": "2番", "text": "option 2"},
    {"speaker": "3番", "text": "option 3"},
    {"speaker": "4番", "text": "option 4"}
  ],
  "explanation": "Detailed English explanation...",
  "course": "jlpt_n2",
  "english": "Full English translation"
}]`
    }
];

// ---------- Generation Logic ----------
async function generateBatch(category, batchNum, existingCount) {
    const prompt = category.prompt(batchNum);
    
    try {
        const result = await model.generateContent(prompt);
        const text = result.response.text();
        
        // Extract JSON from response
        const jsonMatch = text.match(/\[[\s\S]*\]/);
        if (!jsonMatch) throw new Error('No JSON array found in response');
        
        const questions = JSON.parse(jsonMatch[0]);
        
        // Re-number IDs based on existing count
        return questions.map((q, i) => {
            const num = existingCount + i + 1;
            const paddedNum = String(num).padStart(3, '0');
            return {
                ...q,
                id: q.id.replace(/\d{3}$/, paddedNum),
                lessonId: q.lessonId.replace(/\d+$/, String(num).padStart(2, '0'))
            };
        });
    } catch (err) {
        console.error(`  ⚠️ Batch error: ${err.message}`);
        return null;
    }
}

function saveDataFile(category, questions) {
    const content = `export const ${category.exportName} = ${JSON.stringify(questions, null, 2)};\n`;
    writeFileSync(category.outputFile, content, 'utf-8');
}

async function runPipeline() {
    console.log('\n🎧 JLPT N2 Listening Question Generator');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    
    const progress = loadProgress();
    
    for (const category of CATEGORIES) {
        const existing = progress[category.key] || [];
        console.log(`\n📂 [${category.key.toUpperCase()}] Starting... (${existing.length}/${category.target})`);
        
        if (existing.length >= category.target) {
            console.log(`  ✅ Already complete!`);
            saveDataFile(category, existing);
            continue;
        }
        
        let batchNum = Math.floor(existing.length / 5) + 1;
        
        while (existing.length < category.target) {
            console.log(`  [${category.key}] Generating batch ${batchNum}... (${existing.length}/${category.target})`);
            
            const newQuestions = await generateBatch(category, batchNum, existing.length);
            
            if (newQuestions && newQuestions.length > 0) {
                existing.push(...newQuestions);
                progress[category.key] = existing;
                saveProgress(progress);
                saveDataFile(category, existing);
                console.log(`  ✅ Saved! Total: ${existing.length} questions`);
            } else {
                console.log(`  ⏳ Retrying in 10s...`);
                await new Promise(r => setTimeout(r, 10000));
            }
            
            batchNum++;
            // Small delay between batches
            await new Promise(r => setTimeout(r, 3000));
        }
        
        console.log(`  🎉 [${category.key.toUpperCase()}] COMPLETE! (${existing.length} questions)`);
    }
    
    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🏆 ALL N2 LISTENING CATEGORIES COMPLETE!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
}

runPipeline().catch(err => {
    console.error('❌ Fatal:', err);
    process.exit(1);
});
