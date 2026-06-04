/**
 * JLPT N1 Listening Question Generator (Mega Pipeline)
 * Generates 5 categories of N1-level listening questions using Gemini 2.5 Flash:
 * 1. Quick Response (即時応答) - 50 questions
 * 2. Task Understanding (課題理解) - 30 questions  
 * 3. Point Comprehension (ポイント理解) - 30 questions
 * 4. Integrated Comprehension (統合理解) - 30 questions
 * 5. Overview (概要理解) - 30 questions
 * 
 * N1-SPECIFIC: Uses advanced grammar, literary expressions, abstract reasoning,
 * academic/professional discourse, and nuanced keigo throughout.
 */
import { GoogleGenerativeAI } from '@google/generative-ai';
import { writeFileSync, readFileSync, existsSync } from 'fs';
import 'dotenv/config';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

const OUTPUT_DIR = 'frontend/src/data/courses/jlpt_n1';
const PROGRESS_FILE = 'scripts/.n1_listening_progress.json';

// ---------- Progress Management ----------
function loadProgress() {
    if (existsSync(PROGRESS_FILE)) {
        return JSON.parse(readFileSync(PROGRESS_FILE, 'utf-8'));
    }
    return { quick_response: [], task: [], point: [], integrated: [], overview: [] };
}

function saveProgress(progress) {
    writeFileSync(PROGRESS_FILE, JSON.stringify(progress, null, 2));
}

// ---------- N1-LEVEL Category Configs ----------
const CATEGORIES = [
    {
        key: 'quick_response',
        target: 50,
        subCategory: 'quick_response',
        exportName: 'listeningQuickResponseData',
        outputFile: `${OUTPUT_DIR}/listening_quick_response_custom.js`,
        prompt: (batchNum) => `You are an expert JLPT N1 exam question creator. Generate 5 UNIQUE **N1-level** "Quick Response" (即時応答) listening questions as a JSON array.

⚠️ CRITICAL: These MUST be at genuine JLPT N1 difficulty — NOT N2 or N3. N1 is the HIGHEST level.

N1-LEVEL REQUIREMENTS:
- Use N1 grammar patterns: ～ともなると、～をものともせず、～たりとも～ない、～ずにはおかない、～をおいて～ない、～ならでは、～まじき、～べからず、～かたわら、～が早いか、～や否や、～んばかり、～ないまでも、～にたえない、～極まりない、～の至り
- Vocabulary must include: 低俗, 繁栄, 顕著, 是正, 措置, 遺憾, 懸念, 抜本的, 趣旨, 甚大, 施行, 委嘱, 答申, 諮問, 斡旋, 紛糾 level words
- Speakers use sophisticated keigo: 謙譲語II (丁重語), 美化語, and complex 敬語 layering
- Topics: government policy debates, academic peer reviews, corporate board discussions, legal consultations, diplomatic negotiations, medical ethics, philosophical discourse
- Wrong options must contain SUBTLE errors that only N1-level learners can detect (not obvious はい/いいえ contradictions)
- ALL kanji must have furigana in [kanji](reading) format

Return ONLY a valid JSON array:
[{
  "id": "n1_listen_quick_custom_XXX",
  "type": "listening",
  "category": "listening", 
  "subCategory": "quick_response",
  "lessonId": "quick_XX",
  "options": ["1", "2", "3"],
  "answer": "1",
  "script": [
    {"speaker": "男の人", "text": "prompt with [漢字](かんじ) furigana"},
    {"speaker": "1番", "text": "option 1"},
    {"speaker": "2番", "text": "option 2"},
    {"speaker": "3番", "text": "option 3"}
  ],
  "explanation": "Detailed English explanation analyzing N1 grammar/vocabulary in each option...",
  "course": "jlpt_n1",
  "english": "Full English translation"
}]

Batch ${batchNum}: Generate completely unique scenarios.`
    },
    {
        key: 'task',
        target: 30,
        subCategory: 'task_understanding',
        exportName: 'listeningTaskData',
        outputFile: `${OUTPUT_DIR}/listening_task_custom.js`,
        prompt: (batchNum) => `You are an expert JLPT N1 exam question creator. Generate 3 UNIQUE **N1-level** "Task Understanding" (課題理解) listening questions as a JSON array.

⚠️ CRITICAL: Genuine N1 difficulty — complex multi-step tasks with implicit information.

N1-LEVEL REQUIREMENTS:
- Dialogues involve COMPLEX workplace/academic scenarios with multiple constraints and conditions
- Speakers use indirect expressions: ～かねる、～いかんによっては、～ないことには、～ともなれば
- Tasks require inferring unstated priorities and reading between the lines
- 4 answer options with SUBTLE distinctions — wrong answers may be partially correct but miss a key detail
- Topics: research project coordination, merger negotiations, policy implementation, grant applications, international conference planning
- ALL kanji must have furigana

Return ONLY a valid JSON array:
[{
  "id": "n1_listen_task_custom_XXX",
  "type": "listening",
  "category": "listening",
  "subCategory": "task_understanding", 
  "lessonId": "task_XX",
  "options": ["1", "2", "3", "4"],
  "answer": "2",
  "script": [
    {"speaker": "男の教授", "text": "dialogue with [漢字](かんじ)"},
    {"speaker": "女の研究員", "text": "dialogue with [漢字](かんじ)"},
    {"speaker": "男の教授", "text": "dialogue continues..."},
    {"speaker": "女の研究員", "text": "dialogue continues..."},
    {"speaker": "質問", "text": "[女](おんな)の[研究員](けんきゅういん)はこの[後](あと)[何](なに)をしなければなりませんか。"},
    {"speaker": "1番", "text": "option 1"},
    {"speaker": "2番", "text": "option 2"},
    {"speaker": "3番", "text": "option 3"},
    {"speaker": "4番", "text": "option 4"}
  ],
  "explanation": "Detailed English explanation...",
  "course": "jlpt_n1",
  "english": "Full English translation"
}]

Batch ${batchNum}: Generate completely unique scenarios.`
    },
    {
        key: 'point',
        target: 30,
        subCategory: 'point_comprehension',
        exportName: 'listeningPointData',
        outputFile: `${OUTPUT_DIR}/listening_point_custom.js`,
        prompt: (batchNum) => `You are an expert JLPT N1 exam question creator. Generate 3 UNIQUE **N1-level** "Point Comprehension" (ポイント理解) listening questions as a JSON array.

⚠️ CRITICAL: Genuine N1 difficulty — requires understanding nuanced opinions and implicit reasoning.

N1-LEVEL REQUIREMENTS:
- Question is stated BEFORE the dialogue
- Dialogues contain complex arguments where speakers qualify, hedge, and reverse positions
- Listeners must identify the PRECISE point amidst sophisticated rhetorical strategies
- Use expressions like: ～とは言い切れない、～という見方もある、一概には～、～と言わざるを得ない
- Topics: economic analysis, social criticism, environmental policy, technology ethics, cultural preservation debates
- 4 options with nuanced differences — distractors capture partial truths
- ALL kanji must have furigana

Return ONLY a valid JSON array:
[{
  "id": "n1_listen_point_custom_XXX",
  "type": "listening",
  "category": "listening",
  "subCategory": "point_comprehension",
  "lessonId": "point_XX",
  "options": ["1", "2", "3", "4"],
  "answer": "3",
  "script": [
    {"speaker": "質問", "text": "[男](おとこ)の[人](ひと)が[問題](もんだい)の[根本的](こんぽんてき)な[原因](げんいん)だと[考](かんが)えていることは[何](なん)ですか。"},
    {"speaker": "男の人", "text": "dialogue with [漢字](かんじ)"},
    {"speaker": "女の人", "text": "dialogue with [漢字](かんじ)"},
    {"speaker": "1番", "text": "option 1"},
    {"speaker": "2番", "text": "option 2"},
    {"speaker": "3番", "text": "option 3"},
    {"speaker": "4番", "text": "option 4"}
  ],
  "explanation": "Detailed English explanation...",
  "course": "jlpt_n1",
  "english": "Full English translation"
}]

Batch ${batchNum}: Generate completely unique scenarios.`
    },
    {
        key: 'integrated',
        target: 30,
        subCategory: 'integrated_comprehension',
        exportName: 'listeningIntegratedData',
        outputFile: `${OUTPUT_DIR}/listening_integrated_custom.js`,
        prompt: (batchNum) => `You are an expert JLPT N1 exam question creator. Generate 3 UNIQUE **N1-level** "Integrated Comprehension" (統合理解) listening questions as a JSON array.

⚠️ CRITICAL: This is an N1-ONLY question type. It requires synthesizing information from MULTIPLE speakers or comparing contrasting viewpoints.

N1-LEVEL REQUIREMENTS:
- TWO or more speakers present DIFFERENT perspectives on the SAME topic
- The listener must COMPARE and INTEGRATE their viewpoints to answer
- Use formal debate language: ～に対して、～とは裏腹に、～であるにせよ、～いかんにかかわらず
- Topics: panel discussions, academic debates, policy roundtables, editorial vs. counter-editorial
- 4 options — answers require synthesizing both speakers' positions
- ALL kanji must have furigana

Return ONLY a valid JSON array:
[{
  "id": "n1_listen_integrated_custom_XXX",
  "type": "listening",
  "category": "listening",
  "subCategory": "integrated_comprehension",
  "lessonId": "integrated_XX",
  "options": ["1", "2", "3", "4"],
  "answer": "4",
  "script": [
    {"speaker": "男の専門家", "text": "first speaker's argument with [漢字](かんじ)..."},
    {"speaker": "女の専門家", "text": "second speaker's counter-argument with [漢字](かんじ)..."},
    {"speaker": "質問", "text": "[二人](ふたり)の[意見](いけん)が[一致](いっち)している[点](てん)は[何](なん)ですか。"},
    {"speaker": "1番", "text": "option 1"},
    {"speaker": "2番", "text": "option 2"},
    {"speaker": "3番", "text": "option 3"},
    {"speaker": "4番", "text": "option 4"}
  ],
  "explanation": "Detailed English explanation analyzing both viewpoints...",
  "course": "jlpt_n1",
  "english": "Full English translation"
}]

Batch ${batchNum}: Generate completely unique scenarios.`
    },
    {
        key: 'overview',
        target: 30,
        subCategory: 'overview',
        exportName: 'listeningOverviewData',
        outputFile: `${OUTPUT_DIR}/listening_overview_custom.js`,
        prompt: (batchNum) => `You are an expert JLPT N1 exam question creator. Generate 3 UNIQUE **N1-level** "Overview" (概要理解) listening questions as a JSON array.

⚠️ CRITICAL: Genuine N1 difficulty — long academic/professional monologues with abstract reasoning.

N1-LEVEL REQUIREMENTS:
- Extended monologue (8-12 sentences) from a professor, politician, CEO, or journalist
- Content involves ABSTRACT concepts, theoretical frameworks, or philosophical arguments
- Speaker builds a complex argument with caveats, counter-examples, and qualifications
- Use literary/academic expressions: ～と言っても過言ではない、～にほかならない、～を余儀なくされる、～の感を禁じ得ない
- Topics: keynote speeches, academic lectures on sociology/economics/philosophy, editorial commentaries, award ceremony speeches
- 4 options — listener must grasp the OVERALL thesis, not just individual details
- ALL kanji must have furigana

Return ONLY a valid JSON array:
[{
  "id": "n1_listen_overview_custom_XXX",
  "type": "listening",
  "category": "listening",
  "subCategory": "overview",
  "lessonId": "overview_XX",
  "options": ["1", "2", "3", "4"],
  "answer": "2",
  "script": [
    {"speaker": "教授", "text": "Long academic monologue with [漢字](かんじ)... multiple sentences building an argument..."},
    {"speaker": "質問", "text": "[教授](きょうじゅ)の[主張](しゅちょう)として[最](もっと)も[適切](てきせつ)なものはどれですか。"},
    {"speaker": "1番", "text": "option 1"},
    {"speaker": "2番", "text": "option 2"},
    {"speaker": "3番", "text": "option 3"},
    {"speaker": "4番", "text": "option 4"}
  ],
  "explanation": "Detailed English explanation...",
  "course": "jlpt_n1",
  "english": "Full English translation"
}]

Batch ${batchNum}: Generate completely unique scenarios.`
    }
];

// ---------- Generation Logic ----------
async function generateBatch(category, batchNum, existingCount) {
    const prompt = category.prompt(batchNum);
    
    try {
        const result = await model.generateContent(prompt);
        const text = result.response.text();
        
        const jsonMatch = text.match(/\[[\s\S]*\]/);
        if (!jsonMatch) throw new Error('No JSON array found in response');
        
        const questions = JSON.parse(jsonMatch[0]);
        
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
    console.log('\n🎧 JLPT N1 Listening Question Generator (最高難度)');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    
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
            await new Promise(r => setTimeout(r, 3000));
        }
        
        console.log(`  🎉 [${category.key.toUpperCase()}] COMPLETE! (${existing.length} questions)`);
    }
    
    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🏆 ALL N1 LISTENING CATEGORIES COMPLETE!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
}

runPipeline().catch(err => {
    console.error('❌ Fatal:', err);
    process.exit(1);
});
