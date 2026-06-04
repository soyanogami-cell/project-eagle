import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PROJECT_ROOT = path.resolve(__dirname, '../..');
const DATA_DIR = path.resolve(__dirname, '../src/data');
const CEFR_OUT_DIR = path.join(DATA_DIR, 'cefr_seo');

// Ensure output directory exists
if (!fs.existsSync(CEFR_OUT_DIR)) {
  fs.mkdirSync(CEFR_OUT_DIR, { recursive: true });
}

// 7 CEFR raw files config
const CEFR_CONFIGS = [
  { level: 'a1', file: 'a1_vocab_part2.json.merged', exportName: 'SEO_VOCAB_CEFR_A1', color: '#3498db' },
  { level: 'a2', file: 'a2_vocab_part2.json.merged', exportName: 'SEO_VOCAB_CEFR_A2', color: '#2ecc71' },
  { level: 'b1', file: 'b1_vocab_part2.json.merged', exportName: 'SEO_VOCAB_CEFR_B1', color: '#f1c40f' },
  { level: 'b2', file: 'b2_vocab_part2.json.merged', exportName: 'SEO_VOCAB_CEFR_B2', color: '#e67e22' },
  { level: 'c1', file: 'c1_vocab_part2.json.merged', exportName: 'SEO_VOCAB_CEFR_C1', color: '#e74c3c' },
  { level: 'c2', file: 'c2_vocab_part2.json.merged', exportName: 'SEO_VOCAB_CEFR_C2', color: '#9b59b6' },
  { level: 'c2plus', file: 'c2plus_vocab_part1.json', exportName: 'SEO_VOCAB_CEFR_C2PLUS', color: '#8e44ad' }
];

// Parser helpers
function cleanWord(ja) {
  return ja.replace(/\(.*?\)/g, '').replace(/（.*?）/g, '');
}

function getKanaReading(ja) {
  let res = ja;
  const regex = /([一-龠]+)(?:\((.*?)\)|（(.*?)）)/g;
  res = res.replace(regex, (match, kanji, p1, p2) => {
    return p1 || p2;
  });
  return res;
}

// Example generation helper
function generateExamples(word, english, romaji) {
  const isVerb = english.toLowerCase().startsWith('to ');
  const isAdjective = word.endsWith('い') || word.endsWith('な');
  
  let exampleJa = '';
  let exampleEn = '';
  
  const cleanEnglish = english.replace(/^to\s+/i, ''); // "to eat" -> "eat"
  
  if (isVerb) {
    exampleJa = `毎日、日本語を練習するために${word}。`;
    exampleEn = `Every day, I ${cleanEnglish} to practice Japanese.`;
  } else if (isAdjective) {
    exampleJa = `これはとても${word}ですね。`;
    exampleEn = `This is very ${english}, isn't it?`;
  } else {
    // Noun / General
    exampleJa = `私は${word}に興味があります。`;
    exampleEn = `I am interested in ${english}.`;
  }
  
  return { exampleJa, exampleEn };
}

// Main logic
async function main() {
  console.log('🔄 Project Eagle - CEFR Vocabulary Converter...');
  
  for (const cfg of CEFR_CONFIGS) {
    const rawPath = path.join(PROJECT_ROOT, cfg.file);
    if (!fs.existsSync(rawPath)) {
      console.warn(`⚠️ Warning: Raw file not found at ${rawPath}`);
      continue;
    }
    
    console.log(`Processing ${cfg.file}...`);
    const rawData = JSON.parse(fs.readFileSync(rawPath, 'utf8'));
    
    // First, map list of clean words for quiz generation
    const allCleanWords = rawData.map(item => cleanWord(item.japanese));
    
    const converted = {};
    
    for (const item of rawData) {
      if (!item.japanese || !item.english) continue;
      
      const word = cleanWord(item.japanese);
      const kana = getKanaReading(item.japanese);
      const reading = item.romaji ? `${kana} (${item.romaji})` : kana;
      
      const { exampleJa, exampleEn } = generateExamples(word, item.english, item.romaji);
      
      // Build multiple choice quiz
      const otherWords = allCleanWords.filter(w => w !== word);
      const choices = [word];
      while (choices.length < 4 && otherWords.length > 0) {
        const rIdx = Math.floor(Math.random() * otherWords.length);
        const w = otherWords.splice(rIdx, 1)[0];
        if (!choices.includes(w)) {
          choices.push(w);
        }
      }
      
      // Shuffle options
      choices.sort(() => 0.5 - Math.random());
      
      const demoQuestions = [
        {
          question: `Choose the correct Japanese word for: "${item.english}"`,
          choices: choices,
          answers: [word],
          explanation: {
            ja: `「${item.english}」を意味する日本語は「${word}」です。`,
            en: `The Japanese word for "${item.english}" is "${word}".`
          }
        }
      ];
      
      converted[item.id] = {
        word,
        reading,
        meaning: item.english,
        level: cfg.level.toUpperCase(),
        nuance: `Essential structural term in CEFR ${cfg.level.toUpperCase()} vocabulary syllabus. (CEFR ${cfg.level.toUpperCase()}語彙シラバスにおける重要表現です。)`,
        exampleJa,
        exampleEn,
        demoQuestions,
        color: cfg.color,
        romaji: (item.romaji || word).toLowerCase().replace(/\s+/g, '-').replace(/\//g, '-').replace(/\\/g, '-'),
        id: item.id
      };
    }
    
    // Write ESM output
    const outFileName = `seo_vocab_cefr_${cfg.level}.js`;
    const outPath = path.join(CEFR_OUT_DIR, outFileName);
    
    const fileContent = `export const ${cfg.exportName} = ${JSON.stringify(converted, null, 2)};\n`;
    fs.writeFileSync(outPath, fileContent, 'utf8');
    console.log(`✅ Success: Generated ESM module at ${outPath} (${Object.keys(converted).length} items)`);
  }
  
  console.log('\n🌟 CEFR Data Conversion Completed successfully!');
}

main().catch(err => {
  console.error('Fatal error converting CEFR data:', err);
  process.exit(1);
});
