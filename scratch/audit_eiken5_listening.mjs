import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MOCK_DATA_PATH = path.resolve(__dirname, '../frontend/src/data/courses/eiken_5/mock1_listening.js');

async function run() {
  console.log('🔍 [Project Eagle] Auditing Eiken 5 Listening Questions for explicit "Question" markers...');
  
  // Dynamic import of the mock test JS file via temp file strategy
  const tempPath = path.resolve(__dirname, 'temp_audit_eiken5.mjs');
  let mockData;
  try {
    let fileContent = await fs.readFile(MOCK_DATA_PATH, 'utf8');
    fileContent = fileContent.replace('export const eiken5_mock1_listening =', 'const pool =');
    await fs.writeFile(tempPath, fileContent + '\nexport { pool };', 'utf8');
    const mod = await import(`file://${tempPath}`);
    mockData = mod.pool;
  } catch (e) {
    console.error('❌ Failed to load Eiken 5 listening data file:', e);
    process.exit(1);
  } finally {
    try { await fs.unlink(tempPath); } catch (e) {}
  }

  let totalIssues = 0;

  mockData.forEach((q, idx) => {
    const qNum = idx + 1;
    const isPart1 = q.taskLabel && q.taskLabel.includes('第1部');
    const isPart2 = q.taskLabel && q.taskLabel.includes('第2部');
    const isPart3 = q.taskLabel && q.taskLabel.includes('第3部');

    console.log(`\n📋 Checking Q${qNum} (ID: ${q.id}) - ${q.taskLabel}`);

    // --- Q (Question) Explicit Check ---
    
    if (isPart1) {
      // For Part 1, the question on screen should be empty, which is correct for "response selection"
      if (q.question !== "") {
        console.error(`  ❌ ERROR: Part 1 question should be empty, but got "${q.question}"`);
        totalIssues++;
      }
      console.log(`  ✅ Part 1: Question is correctly empty for response selection format.`);
    } else if (isPart2 || isPart3) {
      // For Part 2 & 3, the UI question text MUST be explicitly defined and not empty
      if (!q.question || q.question.trim().length === 0) {
        console.error(`  ❌ ERROR: Part 2/3 question on screen is EMPTY!`);
        totalIssues++;
      } else {
        console.log(`  ✅ Screen Question: "${q.question}" (Explicitly Defined)`);
      }

      // Check if the audio script has an explicit "Question" marker at the end
      if (q.script && q.script.length > 0) {
        const lastLine = q.script[q.script.length - 1];
        if (lastLine.speaker !== 'N') {
          console.error(`  ❌ ERROR: The last speaker in audio script should be Narrator ("N"), but got "${lastLine.speaker}"`);
          totalIssues++;
        }
        
        const textLower = lastLine.text.toLowerCase();
        if (!textLower.startsWith('question')) {
          console.error(`  ❌ ERROR: Audio script does not end with an explicit "Question" prompt! Last text: "${lastLine.text}"`);
          totalIssues++;
        } else {
          console.log(`  ✅ Audio Prompt: "${lastLine.text}" (Starts with 'Question')`);
        }
      } else {
        console.error(`  ❌ ERROR: No script defined.`);
        totalIssues++;
      }
    }
  });

  console.log(`\n======================================`);
  if (totalIssues === 0) {
    console.log('✅ [SUCCESS] Q-Explicit Audit: 100% PERFECT! All questions explicitly present as required.');
  } else {
    console.log(`❌ [FAILURE] Q-Explicit Audit: Found ${totalIssues} issues!`);
    process.exit(1);
  }
}

run();
