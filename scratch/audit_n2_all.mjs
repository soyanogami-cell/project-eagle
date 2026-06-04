import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Directories to scan
const DATA_DIR = path.resolve(__dirname, '../frontend/src/data');
const COURSE_N2_DIR = path.resolve(__dirname, '../frontend/src/data/courses/jlpt_n2');

const EXCLUDE_FILES = [
  'mock_test_no1_archive.js'
];

async function findN2Files() {
  const files = [];

  // Scan regular data dir for questions_n2_*.js, n2_*.js, and questions_jlpt_n2.js
  try {
    const regularFiles = await fs.readdir(DATA_DIR);
    regularFiles.forEach(f => {
      if (((f.startsWith('questions_n2_') || f.startsWith('n2_') || f === 'questions_jlpt_n2.js') && f.endsWith('.js') && !f.endsWith('.bak'))) {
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
    const courseFiles = await fs.readdir(COURSE_N2_DIR);
    courseFiles.forEach(f => {
      if (f.endsWith('.js')) {
        if (EXCLUDE_FILES.includes(f)) return;
        files.push({
          name: f,
          path: path.resolve(COURSE_N2_DIR, f),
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
  const tempPath = path.resolve(dir, `temp_audit_n2_${fileInfo.name.replace('.js', '.mjs')}`);
  try {
    let content = await fs.readFile(fileInfo.path, 'utf8');

    // Resolve JSON imports
    const jsonImportRegex = /import\s+(\w+)\s+from\s+['"]\.\/([^'"]+\.json)['"];?/g;
    if (jsonImportRegex.test(content)) {
      content = `import fs from 'fs/promises';\n` + content;
      jsonImportRegex.lastIndex = 0;
      content = content.replace(jsonImportRegex, (match, varName, jsonFile) => {
        return `const ${varName} = JSON.parse(await fs.readFile(new URL('./${jsonFile}', import.meta.url), 'utf8'));`;
      });
    }

    // Resolve relative JS/MJS imports lacking an extension
    const relativeImportRegex = /import\s+({[^}]+}|\w+|\*\s+as\s+\w+)\s+from\s+['"]\.\/([^'"]+)['"];?/g;
    content = content.replace(relativeImportRegex, (match, imports, importPath) => {
      if (!importPath.endsWith('.js') && !importPath.endsWith('.mjs') && !importPath.endsWith('.json')) {
        return `import ${imports} from './${importPath}.js';`;
      }
      return match;
    });

    await fs.writeFile(tempPath, content, 'utf8');
    
    const mod = await import(`file://${tempPath}`);
    
    let mergedPool = [];
    for (const key of Object.keys(mod)) {
      const val = mod[key];
      if (Array.isArray(val)) {
        val.forEach((item, index) => {
          if (item && typeof item === 'object') {
            const cloned = JSON.parse(JSON.stringify(item));
            cloned.__origin_export__ = key;
            cloned.__origin_index__ = index;
            mergedPool.push(cloned);
          }
        });
      }
    }
    return mergedPool;
  } catch (e) {
    throw new Error(`Failed to parse file ${fileInfo.name}: ${e.message}`);
  } finally {
    try { await fs.unlink(tempPath); } catch (e) {}
  }
}

async function runAudit() {
  console.log('🔍 [N2 Question Audit] Starting comprehensive JLPT N2 quality audit...');
  
  const files = await findN2Files();
  console.log(`📁 Found ${files.length} N2 question files to audit.\n`);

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

    if (!pool || pool.length === 0) {
      console.log(`  ⚠️ Could not programmatically parse (empty or no array exports found).`);
      continue;
    }

    console.log(`  📋 Loaded ${pool.length} questions.`);
    totalQuestionsChecked += pool.length;

    pool.forEach((q, index) => {
      const exportName = q.__origin_export__;
      const originalIndex = q.__origin_index__;
      const loc = `[${fileInfo.name}] Export: ${exportName}, Index ${originalIndex} (ID: ${q.id || 'MISSING'})`;

      const isVocabularyList = q.type === 'greeting' || q.type === 'vocabulary_list' || q.type === 'conjugation' || exportName === 'n2_conjugations';
      const isDailyKanji = q.type && q.type.startsWith('kanji') && (fileInfo.name.includes('daily_meaning') || fileInfo.name.includes('daily_reading'));

      // 1. Basic properties
      if (!q.id) {
        errorsList.push({
          file: fileInfo.name,
          export: exportName,
          index: originalIndex,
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
            export: exportName,
            index: originalIndex,
            id: q.id,
            type: 'DUPLICATE_ID',
            loc,
            detail: `Duplicate ID '${q.id}' (First seen in ${idToOrigin[q.id]})`
          });
          totalErrors++;
        }
        globalIdSet.add(q.id);
        idToOrigin[q.id] = `${fileInfo.name} -> export ${exportName}`;
      }

      // 2. Question Text Checks
      const isListening = q.examSection === 'LISTENING' || q.type === 'listening' || fileInfo.name.includes('listening');
      const questionText = q.question || q.text || q.display || q.english || q.passage || q.japanese ||
                           (Array.isArray(q.kanji) ? q.kanji[0] : q.kanji) || 
                           (Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana);
      
      if (!questionText && !isListening) {
        errorsList.push({
          file: fileInfo.name,
          export: exportName,
          index: originalIndex,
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
            export: exportName,
            index: originalIndex,
            id: q.id,
            type: 'MISSING_AUDIO_SCRIPT',
            loc,
            detail: "Listening question missing both 'audioPath' and 'script'"
          });
          totalWarnings++;
        }
      }

      // Helper function to validate choices and answers
      const validateChoicesAndAnswers = (targetObj, targetLoc, isSubQuestion = false) => {
        const choices = targetObj.choices || targetObj.options;
        const isReading = q.examSection === 'READING' || q.type === 'reading' || fileInfo.name.includes('reading');

        if (choices) {
          if (!Array.isArray(choices)) {
            errorsList.push({
              file: fileInfo.name,
              export: exportName,
              index: originalIndex,
              id: q.id,
              type: 'INVALID_CHOICES_TYPE',
              loc: targetLoc,
              detail: "'choices'/'options' is not an array"
            });
            totalErrors++;
            return;
          }

          if (choices.length < 2) {
            errorsList.push({
              file: fileInfo.name,
              export: exportName,
              index: originalIndex,
              id: q.id,
              type: 'TOO_FEW_CHOICES',
              loc: targetLoc,
              detail: `Choices array has too few options (${choices.length})`
            });
            totalErrors++;
          }

          // Ensure no duplicate choices
          const uniqueChoices = new Set(choices);
          if (uniqueChoices.size !== choices.length) {
            errorsList.push({
              file: fileInfo.name,
              export: exportName,
              index: originalIndex,
              id: q.id,
              type: 'DUPLICATE_CHOICES',
              loc: targetLoc,
              detail: `Duplicate choices found: [${choices.join(', ')}]`
            });
            totalErrors++;
          }

          // Parse and extract the correct answer value(s)
          let correctProp = targetObj.correct !== undefined ? targetObj.correct :
                            targetObj.answer !== undefined ? targetObj.answer :
                            targetObj.correctAnswer !== undefined ? targetObj.correctAnswer :
                            targetObj.correct_answer !== undefined ? targetObj.correct_answer : null;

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
                        export: exportName,
                        index: originalIndex,
                        id: q.id,
                        type: 'SYNTAX_TOKEN_NOT_IN_CHOICES',
                        loc: targetLoc,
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
                export: exportName,
                index: originalIndex,
                id: q.id,
                type: 'SYNTAX_MISSING_ANSWERS',
                loc: targetLoc,
                detail: "Syntax question is missing 'answers' / 'answer'"
              });
              totalErrors++;
            }

            const hasValidStarAns = resolvedAnswers.some(ans => choices.includes(ans));
            if (!hasValidStarAns) {
              errorsList.push({
                file: fileInfo.name,
                export: exportName,
                index: originalIndex,
                id: q.id,
                type: 'SYNTAX_STAR_NOT_IN_CHOICES',
                loc: targetLoc,
                detail: `None of the resolved star answers [${resolvedAnswers.join(', ')}] are in choices [${choices.join(', ')}]`
              });
              totalErrors++;
            }
          } else {
            // Standard Multiple Choice Checks
            const ansList = Array.isArray(targetObj.answers) 
              ? targetObj.answers 
              : (correctProp !== null ? [correctProp] : []).filter(Boolean);

            // Special evaluation for daily word matching if standard correct answer is not set
            if (ansList.length === 0 && isDailyKanji) {
              if (q.mode === 'JP_TO_EN' && Array.isArray(q.english)) {
                // Find matching english in options
                const found = q.english.find(en => choices.includes(en));
                if (found) ansList.push(found);
              } else if (q.mode === 'EN_TO_JP' && Array.isArray(q.hiragana)) {
                // Find matching hiragana in options
                const found = q.hiragana.find(h => choices.includes(h));
                if (found) ansList.push(found);
              }
            }

            // Special evaluation for N2 Kanji dictionary style reading/writing test (without direct correct answer)
            if (ansList.length === 0 && q.type && q.type.startsWith('kanji')) {
              if (Array.isArray(q.hiragana) && choices.includes(q.hiragana[0])) {
                ansList.push(q.hiragana[0]);
              } else if (Array.isArray(q.kanji) && choices.includes(q.kanji[0])) {
                ansList.push(q.kanji[0]);
              } else if (typeof q.kanji === 'string' && choices.includes(q.kanji)) {
                ansList.push(q.kanji);
              }
            }

            if (ansList.length > 0) {
              let hasValidAns = false;
              
              for (const ans of ansList) {
                if (choices.includes(ans)) {
                  hasValidAns = true;
                  break;
                }
                
                const parsedInt = parseInt(ans, 10);
                if (!isNaN(parsedInt)) {
                  if (parsedInt >= 0 && parsedInt < choices.length) {
                    hasValidAns = true;
                    break;
                  }
                  if (parsedInt >= 1 && parsedInt <= choices.length) {
                    hasValidAns = true;
                    break;
                  }
                }
              }

              if (!hasValidAns) {
                errorsList.push({
                  file: fileInfo.name,
                  export: exportName,
                  index: originalIndex,
                  id: q.id,
                  type: 'ANSWER_NOT_IN_CHOICES',
                  loc: targetLoc,
                  detail: `None of the correct answers [${ansList.join(', ')}] are in choices [${choices.join(', ')}]`
                });
                totalErrors++;
              }
            } else {
              if (!isVocabularyList) {
                errorsList.push({
                  file: fileInfo.name,
                  export: exportName,
                  index: originalIndex,
                  id: q.id,
                  type: 'MISSING_ANSWER',
                  loc: targetLoc,
                  detail: 'Multiple choice question has choices but is missing correct answer property'
                });
                totalErrors++;
              }
            }
          }
        } else if (isReading && !isSubQuestion) {
          if (!q.passage || q.passage.trim() === '') {
            errorsList.push({
              file: fileInfo.name,
              export: exportName,
              index: originalIndex,
              id: q.id,
              type: 'READING_MISSING_PASSAGE',
              loc: targetLoc,
              detail: "Reading question missing or empty 'passage'"
            });
            totalErrors++;
          }
        }
      };

      // Execute choice/answer checks for top-level question
      validateChoicesAndAnswers(q, loc);

      // Recursive Check for sub-questions (highly common in reading comprehension passages)
      if (q.questions && Array.isArray(q.questions)) {
        q.questions.forEach((subQ, subIdx) => {
          const subLoc = `${loc} -> SubQuestion Index ${subIdx} (ID: ${subQ.id || 'MISSING'})`;
          validateChoicesAndAnswers(subQ, subLoc, true);
        });
      }

      // 4. Bracket/Furigana format checks
      if (questionText && typeof questionText === 'string') {
        if ((questionText.includes('【') && !questionText.includes('】')) || (!questionText.includes('【') && questionText.includes('】'))) {
          errorsList.push({
            file: fileInfo.name,
            export: exportName,
            index: originalIndex,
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
            export: exportName,
            index: originalIndex,
            id: q.id,
            type: 'MISMATCHED_BRACKETS_PAREN',
            loc,
            detail: "Mismatched parenthesis brackets '（ ）' in question text"
          });
          totalErrors++;
        }
        if ((questionText.includes('「') && !questionText.includes('」')) || (!questionText.includes('「') && questionText.includes('」'))) {
          errorsList.push({
            file: fileInfo.name,
            export: exportName,
            index: originalIndex,
            id: q.id,
            type: 'MISMATCHED_BRACKETS_QUOTE',
            loc,
            detail: "Mismatched quote brackets '「 」' in question text"
          });
          totalErrors++;
        }
      }

      // 5. Undefined or Null fields (representing structural bugs)
      const hasForbiddenValue = (obj) => {
        if (obj === null || obj === undefined) return false;
        if (typeof obj === 'string') {
          return obj === 'undefined' || obj === 'null';
        }
        if (typeof obj === 'object') {
          for (const key in obj) {
            if (key === '__origin_export__' || key === '__origin_index__') continue;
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
          export: exportName,
          index: originalIndex,
          id: q.id,
          type: 'FORBIDDEN_NULL_UNDEFINED',
          loc,
          detail: "Contains forbidden string value 'undefined' or 'null' inside property fields"
        });
        totalErrors++;
      }

      // 6. Explanation Presence and Validity Checks
      if (!isVocabularyList && !isDailyKanji) {
        if (!q.explanation) {
          errorsList.push({
            file: fileInfo.name,
            export: exportName,
            index: originalIndex,
            id: q.id,
            type: 'MISSING_EXPLANATION',
            loc,
            detail: "Missing 'explanation' property entirely"
          });
          totalErrors++;
        } else {
          if (typeof q.explanation === 'string') {
            warningsList.push({
              file: fileInfo.name,
              export: exportName,
              index: originalIndex,
              id: q.id,
              type: 'STRING_EXPLANATION',
              loc,
              detail: "Explanation is a single string instead of a premium日英 `{ en, ja }` object"
            });
            totalWarnings++;
          } else if (typeof q.explanation === 'object') {
            const enVal = q.explanation.en;
            const jaVal = q.explanation.ja;

            if (!enVal || !jaVal) {
              errorsList.push({
                file: fileInfo.name,
                export: exportName,
                index: originalIndex,
                id: q.id,
                type: 'INCOMPLETE_EXPLANATION_KEYS',
                loc,
                detail: `Explanation object is incomplete: en: ${!!enVal}, ja: ${!!jaVal}`
              });
              totalErrors++;
            } else {
              // Recursively extract all text inside premium explanations (supporting deeply nested keys)
              const extractText = (val) => {
                if (!val) return '';
                if (typeof val === 'string') return val;
                if (typeof val === 'object') {
                  let text = '';
                  for (const k in val) {
                    text += ' ' + extractText(val[k]);
                  }
                  return text;
                }
                return '';
              };

              const enText = extractText(enVal);
              const jaText = extractText(jaVal);

              if (enText.trim() === '' || jaText.trim() === '') {
                errorsList.push({
                  file: fileInfo.name,
                  export: exportName,
                  index: originalIndex,
                  id: q.id,
                  type: 'EMPTY_EXPLANATION_CONTENT',
                  loc,
                  detail: "Explanation text content (en or ja) is empty"
                });
                totalErrors++;
              }
            }
          } else {
            errorsList.push({
              file: fileInfo.name,
              export: exportName,
              index: originalIndex,
              id: q.id,
              type: 'INVALID_EXPLANATION_TYPE',
              loc,
              detail: "Explanation is neither a string nor a valid object"
            });
            totalErrors++;
          }
        }
      }
    });
  }

  console.log('\n==================================================');
  console.log(`🎉 [N2 Question Audit] Quality check completed.`);
  console.log(`📋 Total Questions Checked: ${totalQuestionsChecked}`);
  console.log(`❌ Total Errors (悪問): ${totalErrors}`);
  console.log(`⚠️ Total Warnings (要確認): ${totalWarnings}`);
  console.log('==================================================');

  // Save report to JSON file in scratch dir
  const reportPath = path.resolve(__dirname, 'n2_audit_report.json');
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
