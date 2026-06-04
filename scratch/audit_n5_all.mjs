import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Lists of N5 files to audit
const MOCK_FILES = [
  {
    name: 'mock1_vocab.js',
    path: path.resolve(__dirname, '../frontend/src/data/courses/jlpt_n5/mock1_vocab.js'),
    exportVar: 'n5_mock1_vocab'
  },
  {
    name: 'mock1_grammar_reading.js',
    path: path.resolve(__dirname, '../frontend/src/data/courses/jlpt_n5/mock1_grammar_reading.js'),
    exportVar: 'n5_mock1_grammar_reading'
  },
  {
    name: 'mock1_listening.js',
    path: path.resolve(__dirname, '../frontend/src/data/courses/jlpt_n5/mock1_listening.js'),
    exportVar: 'n5_mock1_listening'
  }
];

const REGULAR_FILES = [
  { name: 'questions_jlpt_n5.js', exportVar: 'questionsJLPT5' },
  { name: 'questions_n5_adjectives_others.js', exportVar: 'questionsN5Adjectives' },
  { name: 'questions_n5_conjugations.js', exportVar: 'questionsN5Conjugations' },
  { name: 'questions_n5_counters.js', exportVar: 'questionsN5Counters' },
  { name: 'questions_n5_greetings.js', exportVar: 'questionsN5Greetings' },
  { name: 'questions_n5_kanji.js', exportVar: 'questionsN5Kanji' },
  { name: 'questions_n5_listening_pics.js', exportVar: 'questionsN5ListeningPics' },
  { name: 'questions_n5_master_final.js', exportVar: 'questionsN5MasterFinal' },
  { name: 'questions_n5_nouns.js', exportVar: 'questionsN5Nouns' },
  { name: 'questions_n5_particles.js', exportVar: 'questionsN5Particles' },
  { name: 'questions_n5_reading.js', exportVar: 'questionsN5Reading' },
  { name: 'questions_n5_speaking.js', exportVar: 'questionsN5Speaking' },
  { name: 'questions_n5_syntax.js', exportVar: 'questionsN5Syntax' },
  { name: 'questions_n5_verbs.js', exportVar: 'questionsN5Verbs' }
].map(f => ({
  name: f.name,
  path: path.resolve(__dirname, `../frontend/src/data/${f.name}`),
  exportVar: f.exportVar
}));

const ALL_FILES = [...MOCK_FILES, ...REGULAR_FILES];

async function loadFilePool(fileInfo) {
  const dir = path.dirname(fileInfo.path);
  const tempPath = path.resolve(dir, `temp_${fileInfo.name.replace('.js', '.mjs')}`);
  try {
    let content = await fs.readFile(fileInfo.path, 'utf8');
    
    // Find the exported variable name dynamically
    const match = content.match(/export\s+const\s+(\w+)\s*=/);
    if (!match) {
      console.error(`❌ No export const found in ${fileInfo.name}`);
      return null;
    }
    const varName = match[1];

    // Strip 'export' keyword from the original export statement to make it a local variable
    content = content.replace(/export\s+const\s+(\w+)\s*=/, 'const $1 =');

    // Replace any JSON imports with programmatic fs reading to avoid Node ES modules JSON import issues
    const jsonImportRegex = /import\s+(\w+)\s+from\s+['"]\.\/([^'"]+\.json)['"];?/g;
    if (jsonImportRegex.test(content)) {
      content = `import fs from 'fs/promises';\n` + content;
      // Reset regex index because of test()
      jsonImportRegex.lastIndex = 0;
      content = content.replace(jsonImportRegex, (match, varName, jsonFile) => {
        return `const ${varName} = JSON.parse(await fs.readFile(new URL('./${jsonFile}', import.meta.url), 'utf8'));`;
      });
    }

    // Append export const pool = varName; at the end
    await fs.writeFile(tempPath, content + `\nexport const pool = ${varName};`, 'utf8');
    
    const mod = await import(`file://${tempPath}`);
    return mod.pool || [];
  } catch (e) {
    console.error(`❌ Failed to parse file ${fileInfo.name}:`, e.stack || e.message);
    return null;
  } finally {
    try { await fs.unlink(tempPath); } catch (e) {}
  }
}

async function runAudit() {
  console.log('🔍 [N5 Question Audit] Starting comprehensive N5 quality audit...');
  
  let totalErrors = 0;
  let totalWarnings = 0;
  let totalQuestionsChecked = 0;
  const globalIdSet = new Set();
  const idToOrigin = {};

  for (const fileInfo of ALL_FILES) {
    console.log(`\n📂 Auditing file: ${fileInfo.name} ...`);
    
    // Check if file exists
    try {
      await fs.access(fileInfo.path);
    } catch (e) {
      console.warn(`  ⚠️ File does not exist, skipping: ${fileInfo.name}`);
      continue;
    }

    const pool = await loadFilePool(fileInfo);
    if (!pool) {
      totalErrors++;
      continue;
    }

    console.log(`  📋 Loaded ${pool.length} questions.`);
    totalQuestionsChecked += pool.length;

    pool.forEach((q, index) => {
      const loc = `[${fileInfo.name}] Index ${index} (ID: ${q.id || 'MISSING'})`;

      // 1. Basic properties
      if (!q.id) {
        console.error(`  ❌ [ERROR] ${loc}: Missing 'id'`);
        totalErrors++;
      } else {
        if (globalIdSet.has(q.id)) {
          console.error(`  ❌ [ERROR] ${loc}: Duplicate ID '${q.id}' (First seen in ${idToOrigin[q.id]})`);
          totalErrors++;
        }
        globalIdSet.add(q.id);
        idToOrigin[q.id] = fileInfo.name;
      }

      // 2. Question Text Checks
      const questionText = q.question || q.text || q.display || q.english || q.passage || (Array.isArray(q.kanji) ? q.kanji[0] : q.kanji) || (Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana);
      if (!questionText) {
        console.error(`  ❌ [ERROR] ${loc}: Missing any recognizable question text or vocabulary entry`);
        totalErrors++;
      }

      // 3. Option Mismatches & Answer Integrity
      const choices = q.choices || q.options;
      const isReading = q.examSection === 'READING' || q.type === 'reading';

      if (choices) {
        // Multiple choice question standard checks (including mock test Reading questions)
        if (!Array.isArray(choices)) {
          console.error(`  ❌ [ERROR] ${loc}: 'choices'/'options' is not an array`);
          totalErrors++;
        } else {
          // Ensure no duplicate choices
          const uniqueChoices = new Set(choices);
          if (uniqueChoices.size !== choices.length) {
            console.error(`  ❌ [ERROR] ${loc}: Duplicate choices found: [${choices.join(', ')}]`);
            totalErrors++;
          }

          if (q.type === 'syntax') {
            // For syntax questions:
            // Find the star index
            let starIdx = -1;
            if (q.display) {
              const slotsMarker = q.display.match(/(＿＿|★)/g) || [];
              starIdx = slotsMarker.findIndex(s => s.includes('★'));
            }
            
            // Resolve target answer(s)
            let resolvedAnswers = [];
            if (q.answers && Array.isArray(q.answers)) {
              q.answers.forEach(a => {
                if (Array.isArray(a)) {
                  if (starIdx > -1 && starIdx < a.length) {
                    resolvedAnswers.push(a[starIdx]);
                  } else {
                    resolvedAnswers.push(a[0]);
                  }
                  // Also verify that all elements in the array are present in choices!
                  a.forEach(token => {
                    if (!choices.includes(token)) {
                      console.error(`  ❌ [ERROR] ${loc}: Token '${token}' from answers is not in choices [${choices.join(', ')}]`);
                      totalErrors++;
                    }
                  });
                } else {
                  resolvedAnswers.push(a);
                }
              });
            } else if (q.answer) {
              resolvedAnswers.push(q.answer);
            } else {
              console.error(`  ❌ [ERROR] ${loc}: Syntax question is missing 'answers' / 'answer'`);
              totalErrors++;
            }

            // Verify that each resolved answer is in choices
            resolvedAnswers.forEach(ans => {
              if (!choices.includes(ans)) {
                console.error(`  ❌ [ERROR] ${loc}: Resolved star answer '${ans}' is not in choices [${choices.join(', ')}]`);
                totalErrors++;
              }
            });
          } else {
            // Standard Multiple Choice Checks
            // Ensure correct answer matches one of choices
            const ans = q.answer || q.correctAnswer || q.correct_answer || (Array.isArray(q.answers) ? q.answers[0] : q.answers) || (Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana);
            if (ans) {
              if (!choices.includes(ans)) {
                console.error(`  ❌ [ERROR] ${loc}: Correct answer '${ans}' is not in choices list [${choices.join(', ')}]`);
                totalErrors++;
              }
            } else {
              console.error(`  ❌ [ERROR] ${loc}: Multiple choice question has choices but is missing correct answer property (no 'answer', 'correct_answer', 'answers', or 'hiragana')`);
              totalErrors++;
            }
          }
        }
      } else if (isReading) {
        // Open-ended reading questions (without choices)
        if (!q.passage || q.passage.trim() === '') {
          console.error(`  ❌ [ERROR] ${loc}: Reading question missing or empty 'passage'`);
          totalErrors++;
        }
        if (!q.answers || !Array.isArray(q.answers) || q.answers.length === 0) {
          console.error(`  ❌ [ERROR] ${loc}: Reading question missing 'answers' array`);
          totalErrors++;
        }
        if (q.wrong_answers) {
          if (!Array.isArray(q.wrong_answers)) {
            console.error(`  ❌ [ERROR] ${loc}: 'wrong_answers' is not an array`);
            totalErrors++;
          } else {
            // Check correct answer is not inside wrong answers
            if (q.answers && q.wrong_answers.includes(q.answers[0])) {
              console.error(`  ❌ [ERROR] ${loc}: Correct answer '${q.answers[0]}' is also in 'wrong_answers'`);
              totalErrors++;
            }
            // Check for duplicate wrong answers
            const uniqueWrongs = new Set(q.wrong_answers);
            if (uniqueWrongs.size !== q.wrong_answers.length) {
              console.error(`  ❌ [ERROR] ${loc}: Duplicate wrong answers: [${q.wrong_answers.join(', ')}]`);
              totalErrors++;
            }
          }
        }
      } else {
        // Non-multiple-choice, non-reading questions (e.g. some counter questions or conjugations that use answers/wrong_answers directly or fill-in-the-blank)
        if (q.answers && q.wrong_answers) {
          if (!Array.isArray(q.answers) || !Array.isArray(q.wrong_answers)) {
            console.error(`  ❌ [ERROR] ${loc}: 'answers' or 'wrong_answers' is not an array`);
            totalErrors++;
          } else {
            // Check correct answer is not inside wrong answers
            if (q.answers.some(ans => q.wrong_answers.includes(ans))) {
              console.error(`  ❌ [ERROR] ${loc}: Correct answer is also in 'wrong_answers'`);
              totalErrors++;
            }
            // Check for duplicate wrong answers
            const uniqueWrongs = new Set(q.wrong_answers);
            if (uniqueWrongs.size !== q.wrong_answers.length) {
              console.error(`  ❌ [ERROR] ${loc}: Duplicate wrong answers: [${q.wrong_answers.join(', ')}]`);
              totalErrors++;
            }
          }
        }
      }

      // 4. Bracket/Furigana format checks
      if (questionText && typeof questionText === 'string') {
        // Check mismatched brackets
        if ((questionText.includes('【') && !questionText.includes('】')) || (!questionText.includes('【') && questionText.includes('】'))) {
          console.error(`  ❌ [ERROR] ${loc}: Mismatched kanji-reading highlight brackets '【 】' in question text`);
          totalErrors++;
        }
        if ((questionText.includes('（') && !questionText.includes('）')) || (!questionText.includes('（') && questionText.includes('）'))) {
          console.error(`  ❌ [ERROR] ${loc}: Mismatched parenthesis brackets '（ ）' in question text`);
          totalErrors++;
        }
      }

      // 5. Undefined or Null fields
      const jsonStr = JSON.stringify(q);
      if (jsonStr.includes('"undefined"') || jsonStr.includes('null') || jsonStr.includes(':undefined')) {
        console.error(`  ❌ [ERROR] ${loc}: Contains forbidden 'undefined' or 'null' in values`);
        totalErrors++;
      }

      // 6. Explanation Checks (Mandatory for Premium Quality)
      if (q.explanation) {
        if (typeof q.explanation === 'object') {
          if (!q.explanation.en || q.explanation.en.trim() === '') {
            console.error(`  ❌ [ERROR] ${loc}: Empty English explanation`);
            totalErrors++;
          }
          if (!q.explanation.ja || q.explanation.ja.trim() === '') {
            console.error(`  ❌ [ERROR] ${loc}: Empty Japanese explanation`);
            totalErrors++;
          }
        } else if (typeof q.explanation === 'string') {
          if (q.explanation.trim() === '') {
            console.error(`  ❌ [ERROR] ${loc}: Empty explanation string`);
            totalErrors++;
          }
        } else {
          console.error(`  ❌ [ERROR] ${loc}: Explanation is not an object or string`);
          totalErrors++;
        }
      } else {
        console.error(`  ❌ [ERROR] ${loc}: Missing 'explanation'`);
        totalErrors++;
      }
    });
  }

  console.log('\n==================================================');
  console.log(`🎉 [N5 Question Audit] Quality check completed.`);
  console.log(`📋 Total Questions Checked: ${totalQuestionsChecked}`);
  console.log(`❌ Total Errors (悪問): ${totalErrors}`);
  console.log(`⚠️ Total Warnings (要確認): ${totalWarnings}`);
  console.log('==================================================');

  if (totalErrors > 0) {
    console.error('🔥 CRITICAL: Found defective questions (悪問) in the N5 course!');
    process.exit(1);
  } else {
    console.log('🌟 EXCELLENT: No critical defective questions (悪問) found in N5 course!');
    process.exit(0);
  }
}

runAudit();
