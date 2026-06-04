import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const apiKey = process.env.GOOGLE_API_KEY || process.env.REACT_APP_GEMINI_API_KEY;
if (!apiKey) {
  console.error("❌ GOOGLE_API_KEY or REACT_APP_GEMINI_API_KEY is not defined in .env");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);
// We'll use gemini-2.5-flash as verified by the other test scripts in scratch/
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const generatorPath = path.join(__dirname, 'generate_mock_test_no3.mjs');
let content = fs.readFileSync(generatorPath, 'utf8');

// We want to extract the listeningQuestions array from generate_mock_test_no3.mjs
// It starts with "const listeningQuestions = [" and ends before "];" and "pool.push(...listeningQuestions);"
const startMarker = 'const listeningQuestions = [';
const endMarker = '];\n\npool.push(...listeningQuestions);';

const startIndex = content.indexOf(startMarker);
const endIndex = content.indexOf(endMarker);

if (startIndex === -1 || endIndex === -1) {
  console.error("❌ Could not find listeningQuestions array in generate_mock_test_no3.mjs");
  process.exit(1);
}

const arrayContentStr = content.substring(startIndex + startMarker.length, endIndex).trim();

// To safely parse and manipulate, we will evaluate it as a real JS array of objects.
// Since the generator is ES Module, we can eval the array string by wrapping it in brackets.
let listeningQuestions;
try {
  listeningQuestions = eval('[' + arrayContentStr + ']');
} catch (e) {
  console.error("❌ Failed to parse listeningQuestions array:", e);
  process.exit(1);
}

console.log(`Loaded ${listeningQuestions.length} listening questions to translate...`);

async function translateText(text) {
  const prompt = `Translate this Japanese JLPT Listening context and question into natural, clear English. Keep it concise. Do not output anything other than the raw translation. Do not wrap in quotes.
Text: "${text}"`;
  
  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let translated = response.text().trim();
    // Strip surrounding quotes if the model added them
    if (translated.startsWith('"') && translated.endsWith('"')) {
      translated = translated.substring(1, translated.length - 1);
    }
    if (translated.startsWith("'") && translated.endsWith("'")) {
      translated = translated.substring(1, translated.length - 1);
    }
    return translated;
  } catch (e) {
    console.error(`Error translating: "${text}". Details:`, e.message);
    return null;
  }
}

// Translate each question that doesn't have an english property
for (let i = 0; i < listeningQuestions.length; i++) {
  const q = listeningQuestions[i];
  if (q.english && q.english.trim() !== "") {
    console.log(`[SKIP] ${q.id} already has English translation.`);
    continue;
  }
  
  // Usually the question statement is the first item in script
  const originalJpText = q.script?.[0]?.text;
  if (!originalJpText) {
    console.warn(`[WARN] ${q.id} has no narrator script!`);
    continue;
  }
  
  console.log(`[TRANSLATE] Translating ${q.id}: "${originalJpText}"...`);
  const englishTranslation = await translateText(originalJpText);
  if (englishTranslation) {
    q.english = englishTranslation;
    console.log(`  -> Translated: "${englishTranslation}"`);
  } else {
    console.warn(`[WARN] Failed to translate for ${q.id}`);
  }
  
  // Wait a small bit to avoid rate limits
  await new Promise(resolve => setTimeout(resolve, 500));
}

// Convert back to string representation
// To match the formatting nicely, we'll format the array of objects into readable JS code
const formattedArrayStr = listeningQuestions.map(q => {
  return `  {\n` +
    `    "id": ${JSON.stringify(q.id)},\n` +
    `    "type": ${JSON.stringify(q.type)},\n` +
    `    "examSection": ${JSON.stringify(q.examSection)},\n` +
    `    "isMock": ${q.isMock},\n` +
    (q.audioPath ? `    "audioPath": ${JSON.stringify(q.audioPath)},\n` : '') +
    `    "choices": ${JSON.stringify(q.choices, null, 2).split('\n').map((line, idx) => idx === 0 ? line : '    ' + line).join('\n')},\n` +
    `    "answers": ${JSON.stringify(q.answers)},\n` +
    `    "script": ${JSON.stringify(q.script, null, 2).split('\n').map((line, idx) => idx === 0 ? line : '    ' + line).join('\n')},\n` +
    `    "tts": ${JSON.stringify(q.tts)},\n` +
    `    "audioText": ${JSON.stringify(q.audioText)},\n` +
    `    "english": ${JSON.stringify(q.english)},\n` +
    `    "explanation": ${JSON.stringify(q.explanation, null, 2).split('\n').map((line, idx) => idx === 0 ? line : '    ' + line).join('\n')}\n` +
    `  }`;
}).join(',\n');

// Replace in the original file content
const newContent = content.substring(0, startIndex + startMarker.length) +
  '\n' + formattedArrayStr + '\n' +
  content.substring(endIndex);

fs.writeFileSync(generatorPath, newContent, 'utf8');
console.log("✅ Successfully updated generate_mock_test_no3.mjs with English translations.");
