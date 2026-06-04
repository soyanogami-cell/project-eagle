import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Directories
const DATA_DIR = path.resolve(__dirname, '../frontend/src/data');
const COURSE_N3_DIR = path.resolve(__dirname, '../frontend/src/data/courses/jlpt_n3');
const REPORT_PATH = path.resolve(__dirname, 'n3_explanation_quality_report.json');
const PROGRESS_PATH = path.resolve(__dirname, 'fix_n3_progress.json');

// Initialize Gemini API
const API_KEY = process.env.GOOGLE_API_KEY;
if (!API_KEY) {
  console.error('❌ GOOGLE_API_KEY is not defined in .env');
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(API_KEY);
// Using gemini-2.5-flash as it is fast, highly capable, and has rich context support.
const model = genAI.getGenerativeModel({
  model: 'gemini-2.5-flash',
  generationConfig: { responseMimeType: 'application/json' }
});

const delay = ms => new Promise(res => setTimeout(res, ms));

// Helper for Exponential Backoff Retry
async function generateWithRetry(prompt, retries = 5) {
  for (let i = 0; i < retries; i++) {
    try {
      const result = await model.generateContent(prompt);
      const text = result.response.text().trim();
      
      // Clean up response if it has markdown code block formatting
      let cleanedText = text;
      if (cleanedText.startsWith('```')) {
        cleanedText = cleanedText.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
      }
      
      return JSON.parse(cleanedText);
    } catch (e) {
      console.warn(`   ⚠️ [Attempt ${i + 1}/${retries}] Gemini API error: ${e.message}`);
      if (i < retries - 1) {
        const waitTime = Math.pow(2, i) * 2000 + Math.random() * 1000;
        console.log(`   ⏳ Retrying in ${(waitTime / 1000).toFixed(1)}s...`);
        await delay(waitTime);
      } else {
        throw e;
      }
    }
  }
}

// Find actual file path from file name
function resolveFilePath(fileName) {
  // Check regular data dir
  const regPath = path.resolve(DATA_DIR, fileName);
  // Check course dir
  const coursePath = path.resolve(COURSE_N3_DIR, fileName);
  
  return fs.access(regPath).then(() => regPath).catch(() => coursePath);
}

// Parse JS file and return array and wrapper strings
async function parseJsFile(filePath) {
  const content = await fs.readFile(filePath, 'utf8');
  
  // Find exported array variable dynamically
  const match = content.match(/export\s+const\s+(\w+)\s*=/);
  if (!match) {
    throw new Error(`Could not find exported array variable in ${filePath}`);
  }
  const varName = match[1];

  const arrayStartIdx = content.indexOf('[');
  const arrayEndIdx = content.lastIndexOf(']');

  if (arrayStartIdx === -1 || arrayEndIdx === -1 || arrayStartIdx > arrayEndIdx) {
    throw new Error(`Could not find array bounds in ${filePath}`);
  }

  const prefix = content.substring(0, arrayStartIdx);
  const suffix = content.substring(arrayEndIdx + 1);
  const arrayStr = content.substring(arrayStartIdx, arrayEndIdx + 1);

  // We can load the file content using a temporary module just like the auditor does
  const dir = path.dirname(filePath);
  const tempPath = path.resolve(dir, `temp_load_${path.basename(filePath).replace('.js', '.mjs')}`);
  
  let modContent = content.replace(/export\s+const\s+(\w+)\s*=/, 'const $1 =');
  const jsonImportRegex = /import\s+(\w+)\s+from\s+['"]\.\/([^'"]+\.json)['"];?/g;
  if (jsonImportRegex.test(modContent)) {
    modContent = `import fs from 'fs/promises';\n` + modContent;
    jsonImportRegex.lastIndex = 0;
    modContent = modContent.replace(jsonImportRegex, (match, vName, jsonFile) => {
      return `const ${vName} = JSON.parse(await fs.readFile(new URL('./${jsonFile}', import.meta.url), 'utf8'));`;
    });
  }
  const relativeImportRegex = /import\s+({[^}]+}|\w+|\*\s+as\s+\w+)\s+from\s+['"]\.\/([^'"]+)['"];?/g;
  modContent = modContent.replace(relativeImportRegex, (match, imports, importPath) => {
    if (!importPath.endsWith('.js') && !importPath.endsWith('.mjs') && !importPath.endsWith('.json')) {
      return `import ${imports} from './${importPath}.js';`;
    }
    return match;
  });

  await fs.writeFile(tempPath, modContent + `\nexport const pool = ${varName};`, 'utf8');
  
  let pool;
  try {
    const mod = await import(`file://${tempPath}`);
    pool = mod.pool || [];
  } finally {
    try { await fs.unlink(tempPath); } catch (e) {}
  }

  return { prefix, suffix, pool };
}

// Generate premium bilingual explanations using Gemini
async function processChunk(chunk, fileType) {
  // Minimize the context sent to Gemini to keep it fast
  const cleanedQuestions = chunk.map(q => {
    const clean = {
      id: q.id,
      type: q.type || 'unknown',
      question: q.question || '',
      options: q.options || [],
      answers: q.answers || q.hiragana || q.english || []
    };
    
    // Include specific context fields depending on the type of question
    if (q.kanji) clean.kanji = q.kanji;
    if (q.script) clean.script = q.script;
    if (q.passage) clean.passage = q.passage;
    if (q.exampleSentence) clean.exampleSentence = q.exampleSentence;
    if (q.exampleTranslation) clean.exampleTranslation = q.exampleTranslation;
    if (q.grammarPoint) clean.grammarPoint = q.grammarPoint;
    if (q.english) clean.english = q.english;
    
    // Provide existing explanation as hint (if it's a string, we want to upgrade it)
    if (q.explanation && typeof q.explanation === 'string') {
      clean.existingExplanation = q.explanation;
    }
    
    return clean;
  });

  const prompt = `
You are an elite bilingual Japanese-English educator and curriculum developer.
Your task is to generate premium, highly detailed, and natural Japanese-English bilingual explanations for the following JLPT N3 questions.

Requirements for each explanation object { en, ja }:
1. "ja" (Japanese explanation):
   - Must be polite, professional, and encouraging (丁寧語, です/ます調).
   - Must clearly explain why the correct answer is correct based on the question context, vocabulary meaning, or grammatical rules.
   - For listening/reading or grammar, explain the exact nuance of the correct option and why other options (distractors) are incorrect or less appropriate.
   - Maintain a premium standard: no placeholders, no lazy or extremely short sentences. At least 2-3 detailed sentences.
2. "en" (English explanation):
   - Must be natural, grammatically flawless, and professional English.
   - Must explain the same key concepts as the Japanese version, including why the correct answer is correct and why other choices are wrong.
   - Provide a clear translation of important vocabulary or key phrases inside the explanation where appropriate.
   - Keep it comprehensive. At least 3-4 detailed sentences.
3. Strictly return a JSON array of objects. Each object MUST contain EXACTLY "id" and "explanation".
   - "explanation" MUST be an object with keys "en" and "ja".

Questions JSON:
${JSON.stringify(cleanedQuestions, null, 2)}
`;

  const response = await generateWithRetry(prompt);
  if (!Array.isArray(response)) {
    throw new Error('Gemini did not return an array');
  }
  return response;
}

async function run() {
  console.log('🚀 [N3 Premiumizer] Starting JLPT N3 Explanation Upgrade...');

  // 1. Load progress
  let progress = {};
  try {
    const rawProgress = await fs.readFile(PROGRESS_PATH, 'utf8');
    progress = JSON.parse(rawProgress);
    console.log(`📈 Loaded progress. Already completed: ${Object.keys(progress).length} questions.`);
  } catch (e) {
    console.log('📈 Starting fresh. No progress file found.');
  }

  // 2. Load audit report
  let report;
  try {
    const rawReport = await fs.readFile(REPORT_PATH, 'utf8');
    report = JSON.parse(rawReport);
  } catch (e) {
    console.error('❌ Failed to read quality report. Please run audit_n3_explanations.mjs first.', e.message);
    process.exit(1);
  }

  const { issues } = report;
  const issuesToFix = issues.filter(iss => !progress[iss.id] && iss.type !== 'PARSE_ERROR');
  console.log(`📋 Total issues to fix: ${issuesToFix.length} / ${issues.length}`);

  if (issuesToFix.length === 0) {
    console.log('🎉 No issues left to fix! N3 explanations are already premiumized.');
    return;
  }

  // 3. Group issues by file
  const fileGroups = {};
  issuesToFix.forEach(iss => {
    if (!fileGroups[iss.file]) {
      fileGroups[iss.file] = [];
    }
    fileGroups[iss.file].push(iss);
  });

  const files = Object.keys(fileGroups);
  console.log(`📂 Found ${files.length} unique files with issues.`);

  // 4. Process file by file
  for (const fileName of files) {
    console.log(`\n==================================================`);
    console.log(`📂 Processing File: ${fileName}`);
    console.log(`==================================================`);

    let filePath;
    try {
      filePath = await resolveFilePath(fileName);
    } catch (e) {
      console.error(`❌ Could not resolve file path for ${fileName}:`, e.message);
      continue;
    }

    let parsed;
    try {
      parsed = await parseJsFile(filePath);
    } catch (e) {
      console.error(`❌ Failed to parse JS file ${fileName}:`, e.message);
      continue;
    }

    const { prefix, suffix, pool } = parsed;
    const fileIssues = fileGroups[fileName];
    const idsToFix = new Set(fileIssues.map(iss => iss.id));

    // Gather questions to process
    const questionsToFix = pool.filter(q => idsToFix.has(q.id));
    console.log(`   📝 Found ${questionsToFix.length} questions to fix in this file.`);

    // Chunk size of 15 questions per request is a safe balance for speed, token limits, and quality
    const chunkSize = 15;
    let completedInFile = 0;

    for (let i = 0; i < questionsToFix.length; i += chunkSize) {
      const chunk = questionsToFix.slice(i, i + chunkSize);
      console.log(`   ⏳ Processing chunk ${Math.floor(i / chunkSize) + 1}/${Math.ceil(questionsToFix.length / chunkSize)} (${chunk.length} questions)...`);

      try {
        const explanations = await processChunk(chunk, fileName);
        
        // Merge explanations back into the pool
        explanations.forEach(exp => {
          const target = pool.find(q => q.id === exp.id);
          if (target) {
            target.explanation = exp.explanation;
            // Record progress
            progress[exp.id] = {
              timestamp: new Date().toISOString(),
              file: fileName,
              status: 'premiumized'
            };
            completedInFile++;
          }
        });

        // Save progress immediately
        await fs.writeFile(PROGRESS_PATH, JSON.stringify(progress, null, 2), 'utf8');
        console.log(`   ✅ Chunk processed successfully. Progress saved.`);

        // Short throttle delay to respect API limits
        await delay(3000);
      } catch (e) {
        console.error(`   ❌ Failed to process chunk:`, e.message);
        console.log('   ⏳ Cooling down for 10 seconds before next attempt...');
        await delay(10000);
      }
    }

    // Rewrite the JS file with the updated pool
    if (completedInFile > 0) {
      try {
        const newArrayStr = JSON.stringify(pool, null, 4);
        const newContent = `${prefix}${newArrayStr}${suffix}`;
        await fs.writeFile(filePath, newContent, 'utf8');
        console.log(`   💾 Safely saved ${completedInFile} premiumized explanations back to: ${fileName}`);
      } catch (e) {
        console.error(`   ❌ Failed to write updated pool back to ${fileName}:`, e.message);
      }
    }
  }

  console.log('\n==================================================');
  console.log(`🎉 [N3 Premiumizer] Upgrade Process Complete!`);
  console.log(`📋 Total Completes recorded in progress: ${Object.keys(progress).length}`);
  console.log('==================================================\n');
}

run();
