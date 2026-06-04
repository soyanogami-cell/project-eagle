import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Directories to scan
const DATA_DIR = path.resolve(__dirname, '../frontend/src/data');
const COURSE_N3_DIR = path.resolve(__dirname, '../frontend/src/data/courses/jlpt_n3');

const EXCLUDE_FILES = [
  'questions_n3_syntax.js',
  'questions_n3_kanji_pool.js',
  'questions_n3_listening.js',
  'mock_test_no1.js'
];

async function findN3Files() {
  const files = [];

  // Scan regular data dir for questions_n3_*.js and n3_*.js
  try {
    const regularFiles = await fs.readdir(DATA_DIR);
    regularFiles.forEach(f => {
      if ((f.startsWith('questions_n3_') || f.startsWith('n3_')) && f.endsWith('.js') && !f.endsWith('.bak')) {
        if (EXCLUDE_FILES.includes(f)) return;
        files.push({
          name: f,
          path: path.resolve(DATA_DIR, f),
          type: 'regular'
        });
      }
    });
  } catch (e) {
    console.error('❌ Failed to read data directory:', e.message);
  }

  // Scan course directory for all JS files
  try {
    const courseFiles = await fs.readdir(COURSE_N3_DIR);
    courseFiles.forEach(f => {
      if (f.endsWith('.js')) {
        if (EXCLUDE_FILES.includes(f)) return;
        files.push({
          name: f,
          path: path.resolve(COURSE_N3_DIR, f),
          type: 'course'
        });
      }
    });
  } catch (e) {
    console.error('❌ Failed to read course directory:', e.message);
  }

  return files;
}

async function loadFilePool(fileInfo) {
  const dir = path.dirname(fileInfo.path);
  const tempPath = path.resolve(dir, `temp_audit_n3_${fileInfo.name.replace('.js', '.mjs')}`);
  try {
    let content = await fs.readFile(fileInfo.path, 'utf8');
    
    // Find exported array variable dynamically
    const match = content.match(/export\s+const\s+(\w+)\s*=/);
    if (!match) {
      return null;
    }
    const varName = match[1];

    content = content.replace(/export\s+const\s+(\w+)\s*=/, 'const $1 =');

    const jsonImportRegex = /import\s+(\w+)\s+from\s+['"]\.\/([^'"]+\.json)['"];?/g;
    if (jsonImportRegex.test(content)) {
      content = `import fs from 'fs/promises';\n` + content;
      jsonImportRegex.lastIndex = 0;
      content = content.replace(jsonImportRegex, (match, varName, jsonFile) => {
        return `const ${varName} = JSON.parse(await fs.readFile(new URL('./${jsonFile}', import.meta.url), 'utf8'));`;
      });
    }

    // Append .js extension to relative imports lacking an extension (necessary for native ES module loading in Node)
    const relativeImportRegex = /import\s+({[^}]+}|\w+|\*\s+as\s+\w+)\s+from\s+['"]\.\/([^'"]+)['"];?/g;
    content = content.replace(relativeImportRegex, (match, imports, importPath) => {
      if (!importPath.endsWith('.js') && !importPath.endsWith('.mjs') && !importPath.endsWith('.json')) {
        return `import ${imports} from './${importPath}.js';`;
      }
      return match;
    });

    await fs.writeFile(tempPath, content + `\nexport const pool = ${varName};`, 'utf8');
    
    const mod = await import(`file://${tempPath}`);
    return mod.pool || [];
  } catch (e) {
    throw new Error(`Failed to parse file ${fileInfo.name}: ${e.message}`);
  } finally {
    try { await fs.unlink(tempPath); } catch (e) {}
  }
}

async function runAudit() {
  console.log('🔍 [N3 Question Audit] Starting comprehensive N3 quality audit...');
  
  const files = await findN3Files();
  console.log(`📁 Found ${files.length} N3 question files to audit.\n`);

  let totalErrors = 0;
  let totalWarnings = 0;
  let totalQuestionsChecked = 0;
  const globalIdSet = new Set();
  const idToOrigin = {};
  const errorsList = [];
  const warningsList = [];

  for (const fileInfo of files) {
    console.log(`📂 Auditing: ${fileInfo.name} (${fileInfo.type}) ...`);
    
    let pool;
    try {
      pool = await loadFilePool(fileInfo);
    } catch (e) {
      console.error(`  ❌ [PARSE ERROR] ${fileInfo.name}: ${e.message}`);
      errorsList.push({
        file: fileInfo.name,
        type: 'PARSE_ERROR',
        loc: `[${fileInfo.name}]`,
        detail: e.message
      });
      totalErrors++;
      continue;
    }

    if (!pool) {
      console.log(`  ⚠️ Could not programmatically parse (empty or no array export).`);
      continue;
    }

    if (!Array.isArray(pool)) {
      console.error(`  ❌ [ERROR] Exported variable is not an array!`);
      errorsList.push({
        file: fileInfo.name,
        type: 'INVALID_EXPORT',
        loc: `[${fileInfo.name}]`,
        detail: 'Exported variable is not an array'
      });
      totalErrors++;
      continue;
    }

    console.log(`  📋 Loaded ${pool.length} questions.`);
    totalQuestionsChecked += pool.length;

    pool.forEach((q, index) => {
      const loc = `[${fileInfo.name}] Index ${index} (ID: ${q.id || 'MISSING'})`;

      // 1. Basic properties
      if (!q.id) {
        errorsList.push({
          file: fileInfo.name,
          index,
          id: 'MISSING',
          type: 'MISSING_ID',
          loc,
          detail: "Missing 'id' property"
        });
        totalErrors++;
      } else {
        if (globalIdSet.has(q.id)) {
          errorsList.push({
            file: fileInfo.name,
            index,
            id: q.id,
            type: 'DUPLICATE_ID',
            loc,
            detail: `Duplicate ID '${q.id}' (First seen in ${idToOrigin[q.id]})`
          });
          totalErrors++;
        }
        globalIdSet.add(q.id);
        idToOrigin[q.id] = fileInfo.name;
      }

      // 2. Question Text Checks
      const isListening = q.examSection === 'LISTENING' || q.type === 'listening' || fileInfo.name.includes('listening');
      const questionText = q.question || q.text || q.display || q.english || q.passage || q.japanese ||
                           (Array.isArray(q.kanji) ? q.kanji[0] : q.kanji) || 
                           (Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana);
      
      if (!questionText && !isListening) {
        errorsList.push({
          file: fileInfo.name,
          index,
          id: q.id,
          type: 'MISSING_QUESTION_TEXT',
          loc,
          detail: 'Missing any recognizable question text or vocabulary entry'
        });
        totalErrors++;
      } else if (isListening) {
        if (!q.audioPath && (!q.script || q.script.length === 0)) {
          warningsList.push({
            file: fileInfo.name,
            index,
            id: q.id,
            type: 'MISSING_AUDIO_SCRIPT',
            loc,
            detail: "Listening question missing both 'audioPath' and 'script'"
          });
          totalWarnings++;
        }
      }

      // 3. Option Mismatches & Answer Integrity
      const choices = q.choices || q.options;
      const isReading = q.examSection === 'READING' || q.type === 'reading' || fileInfo.name.includes('reading');

      if (choices) {
        if (!Array.isArray(choices)) {
          errorsList.push({
            file: fileInfo.name,
            index,
            id: q.id,
            type: 'INVALID_CHOICES_TYPE',
            loc,
            detail: "'choices'/'options' is not an array"
          });
          totalErrors++;
        } else {
          // Ensure no duplicate choices
          const uniqueChoices = new Set(choices);
          if (uniqueChoices.size !== choices.length) {
            errorsList.push({
              file: fileInfo.name,
              index,
              id: q.id,
              type: 'DUPLICATE_CHOICES',
              loc,
              detail: `Duplicate choices found: [${choices.join(', ')}]`
            });
            totalErrors++;
          }

          if (q.type === 'syntax') {
            let starIdx = -1;
            if (q.display) {
              const slotsMarker = q.display.match(/(＿＿|★)/g) || [];
              starIdx = slotsMarker.findIndex(s => s.includes('★'));
            }
            
            let resolvedAnswers = [];
            if (q.answers && Array.isArray(q.answers)) {
              q.answers.forEach(a => {
                if (Array.isArray(a)) {
                  if (starIdx > -1 && starIdx < a.length) {
                    resolvedAnswers.push(a[starIdx]);
                  } else {
                    resolvedAnswers.push(a[0]);
                  }
                  a.forEach(token => {
                    if (!choices.includes(token)) {
                      errorsList.push({
                        file: fileInfo.name,
                        index,
                        id: q.id,
                        type: 'SYNTAX_TOKEN_NOT_IN_CHOICES',
                        loc,
                        detail: `Token '${token}' from answers is not in choices [${choices.join(', ')}]`
                      });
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
              errorsList.push({
                file: fileInfo.name,
                index,
                id: q.id,
                type: 'SYNTAX_MISSING_ANSWERS',
                loc,
                detail: "Syntax question is missing 'answers' / 'answer'"
              });
              totalErrors++;
            }

            const hasValidStarAns = resolvedAnswers.some(ans => choices.includes(ans));
            if (!hasValidStarAns) {
              errorsList.push({
                file: fileInfo.name,
                index,
                id: q.id,
                type: 'SYNTAX_STAR_NOT_IN_CHOICES',
                loc,
                detail: `None of the resolved star answers [${resolvedAnswers.join(', ')}] are in choices [${choices.join(', ')}]`
              });
              totalErrors++;
            }
          } else {
            // Standard Multiple Choice Checks
            const ansList = Array.isArray(q.answers) ? q.answers : [q.correct || q.answer || q.correctAnswer || q.correct_answer || (Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana)].filter(Boolean);
            if (ansList.length > 0) {
              const hasValidAns = ansList.some(ans => choices.includes(ans));
              if (!hasValidAns) {
                errorsList.push({
                  file: fileInfo.name,
                  index,
                  id: q.id,
                  type: 'ANSWER_NOT_IN_CHOICES',
                  loc,
                  detail: `None of the correct answers [${ansList.join(', ')}] are in choices [${choices.join(', ')}]`
                });
                totalErrors++;
              }
            } else {
              errorsList.push({
                file: fileInfo.name,
                index,
                id: q.id,
                type: 'MISSING_ANSWER',
                loc,
                detail: 'Multiple choice question has choices but is missing correct answer property'
              });
              totalErrors++;
            }
          }
        }
      } else if (isReading) {
        if (!q.passage || q.passage.trim() === '') {
          errorsList.push({
            file: fileInfo.name,
            index,
            id: q.id,
            type: 'READING_MISSING_PASSAGE',
            loc,
            detail: "Reading question missing or empty 'passage'"
          });
          totalErrors++;
        }
        if (!q.answers || !Array.isArray(q.answers) || q.answers.length === 0) {
          if (!q.questions) {
            errorsList.push({
              file: fileInfo.name,
              index,
              id: q.id,
              type: 'READING_MISSING_ANSWERS',
              loc,
              detail: "Reading question missing 'answers' array"
            });
            totalErrors++;
          }
        }
      }

      // 4. Bracket/Furigana format checks
      if (questionText && typeof questionText === 'string') {
        if ((questionText.includes('【') && !questionText.includes('】')) || (!questionText.includes('【') && questionText.includes('】'))) {
          errorsList.push({
            file: fileInfo.name,
            index,
            id: q.id,
            type: 'MISMATCHED_BRACKETS_KANJI',
            loc,
            detail: "Mismatched kanji-reading highlight brackets '【 】' in question text"
          });
          totalErrors++;
        }
        if ((questionText.includes('（') && !questionText.includes('）')) || (!questionText.includes('（') && questionText.includes('）'))) {
          errorsList.push({
            file: fileInfo.name,
            index,
            id: q.id,
            type: 'MISMATCHED_BRACKETS_PAREN',
            loc,
            detail: "Mismatched parenthesis brackets '（ ）' in question text"
          });
          totalErrors++;
        }
      }

      // 5. Undefined or Null fields
      const hasForbiddenValue = (obj) => {
        if (obj === null || obj === undefined) return false;
        if (typeof obj === 'string') {
          return obj === 'undefined' || obj === 'null';
        }
        if (typeof obj === 'object') {
          for (const key in obj) {
            const val = obj[key];
            if (val === undefined) return true;
            if (typeof val === 'string' && (val === 'undefined' || val === 'null')) return true;
            if (typeof val === 'object' && hasForbiddenValue(val)) return true;
          }
        }
        return false;
      };
      if (hasForbiddenValue(q)) {
        errorsList.push({
          file: fileInfo.name,
          index,
          id: q.id,
          type: 'FORBIDDEN_NULL_UNDEFINED',
          loc,
          detail: "Contains forbidden 'undefined' or 'null' in values"
        });
        totalErrors++;
      }

      // 6. Explanation Presence Check
      if (!q.explanation) {
        errorsList.push({
          file: fileInfo.name,
          index,
          id: q.id,
          type: 'MISSING_EXPLANATION',
          loc,
          detail: "Missing 'explanation' property"
        });
        totalErrors++;
      }
    });
  }

  console.log('\n==================================================');
  console.log(`🎉 [N3 Question Audit] Quality check completed.`);
  console.log(`📋 Total Questions Checked: ${totalQuestionsChecked}`);
  console.log(`❌ Total Errors (悪問): ${totalErrors}`);
  console.log(`⚠️ Total Warnings (要確認): ${totalWarnings}`);
  console.log('==================================================');

  // Save report to JSON file in scratch dir
  const reportPath = path.resolve(__dirname, 'n3_audit_report.json');
  await fs.writeFile(reportPath, JSON.stringify({
    totalQuestionsChecked,
    totalErrors,
    totalWarnings,
    errors: errorsList,
    warnings: warningsList
  }, null, 2), 'utf8');
  console.log(`📝 Detailed report written to: ${reportPath}`);

  if (totalErrors > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

runAudit();
