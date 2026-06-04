import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Lists of N4 files to audit
const MOCK_FILES = [
  {
    name: 'mock1_vocab.js',
    path: path.resolve(__dirname, '../frontend/src/data/courses/jlpt_n4/mock1_vocab.js'),
    exportVar: 'n4_mock1_vocab'
  },
  {
    name: 'mock1_grammar_reading.js',
    path: path.resolve(__dirname, '../frontend/src/data/courses/jlpt_n4/mock1_grammar_reading.js'),
    exportVar: 'n4_mock1_grammar_reading'
  },
  {
    name: 'mock1_listening.js',
    path: path.resolve(__dirname, '../frontend/src/data/courses/jlpt_n4/mock1_listening.js'),
    exportVar: 'n4_mock1_listening'
  }
];

const REGULAR_FILES = [
  { name: 'questions_n4_adjectives_others.js', exportVar: 'questionsN4Adjectives' },
  { name: 'questions_n4_conjugations.js', exportVar: 'questionsN4Conjugations' },
  { name: 'questions_n4_greetings.js', exportVar: 'questionsN4Greetings' },
  { name: 'questions_n4_honorifics.js', exportVar: 'questionsN4Honorifics' },
  { name: 'questions_n4_kanji.js', exportVar: 'questionsN4Kanji' },
  { name: 'questions_n4_listening.js', exportVar: 'questionsN4Listening' },
  { name: 'questions_n4_master_final.js', exportVar: 'questionsN4MasterFinal' },
  { name: 'questions_n4_nouns.js', exportVar: 'questionsN4Nouns' },
  { name: 'questions_n4_particles.js', exportVar: 'questionsN4Particles' },
  { name: 'questions_n4_reading.js', exportVar: 'questionsN4Reading' },
  { name: 'questions_n4_syntax.js', exportVar: 'questionsN4Syntax' },
  { name: 'questions_n4_verbs.js', exportVar: 'questionsN4Verbs' }
].map(f => ({
  name: f.name,
  path: path.resolve(__dirname, `../frontend/src/data/${f.name}`),
  exportVar: f.exportVar
}));

const ALL_FILES = [...MOCK_FILES, ...REGULAR_FILES];

async function loadFilePool(fileInfo) {
  const dir = path.dirname(fileInfo.path);
  const tempPath = path.resolve(dir, `temp_exp_${fileInfo.name.replace('.js', '.mjs')}`);
  try {
    let content = await fs.readFile(fileInfo.path, 'utf8');
    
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

    await fs.writeFile(tempPath, content + `\nexport const pool = ${varName};`, 'utf8');
    
    const mod = await import(`file://${tempPath}`);
    return mod.pool || [];
  } catch (e) {
    console.error(`❌ Failed to parse file ${fileInfo.name}:`, e.message);
    return null;
  } finally {
    try { await fs.unlink(tempPath); } catch (e) {}
  }
}

const PLACEHOLDERS_EN = [
  /\bno explanation\b/,
  /\bexplanation here\b/,
  /\btbd\b/,
  /\btodo\b/,
  /\bunder construction\b/
];

const PLACEHOLDERS_JA = [
  '解説はありません',
  '解説はまだありません',
  '解説予定',
  '作成中'
];

function isPlaceholder(text) {
  if (!text) return true;
  const normalized = text.toLowerCase().trim();
  if (normalized.length === 0) return true;
  
  const hasJaPlaceholder = PLACEHOLDERS_JA.some(p => normalized.includes(p));
  if (hasJaPlaceholder) return true;

  const hasEnPlaceholder = PLACEHOLDERS_EN.some(regex => regex.test(normalized));
  return hasEnPlaceholder;
}

async function runAudit() {
  console.log('🔍 [N4 Explanation Quality Audit] Starting detail audit...');
  
  let totalIssues = 0;
  let totalQuestionsChecked = 0;
  const issuesList = [];

  for (const fileInfo of ALL_FILES) {
    try {
      await fs.access(fileInfo.path);
    } catch (e) {
      continue;
    }

    const pool = await loadFilePool(fileInfo);
    if (!pool) continue;

    totalQuestionsChecked += pool.length;

    pool.forEach((q, index) => {
      const loc = `[${fileInfo.name}] Index ${index} (ID: ${q.id || 'MISSING'})`;
      const exp = q.explanation;

      if (!exp) {
        issuesList.push({
          loc,
          id: q.id,
          file: fileInfo.name,
          type: 'MISSING',
          detail: 'Explanation object is completely missing'
        });
        totalIssues++;
        return;
      }

      if (typeof exp !== 'object') {
        issuesList.push({
          loc,
          id: q.id,
          file: fileInfo.name,
          type: 'INVALID_TYPE',
          detail: `Explanation is type '${typeof exp}', expected object with 'en' and 'ja'`
        });
        totalIssues++;
        return;
      }

      const enText = exp.en || '';
      const jaText = exp.ja || '';

      // Check placeholder
      if (isPlaceholder(enText) || isPlaceholder(jaText)) {
        issuesList.push({
          loc,
          id: q.id,
          file: fileInfo.name,
          type: 'PLACEHOLDER',
          detail: `Placeholder found. en: "${enText}", ja: "${jaText}"`
        });
        totalIssues++;
        return;
      }

      // Check length (too short)
      const MIN_LEN_JA = 10; // Japanese explanation should be at least 10 chars
      const MIN_LEN_EN = 15; // English explanation should be at least 15 chars (longer due to word count)
      
      if (jaText.length < MIN_LEN_JA) {
        issuesList.push({
          loc,
          id: q.id,
          file: fileInfo.name,
          type: 'TOO_SHORT_JA',
          detail: `Japanese explanation is too short (${jaText.length} chars): "${jaText}"`
        });
        totalIssues++;
      }

      if (enText.length < MIN_LEN_EN) {
        issuesList.push({
          loc,
          id: q.id,
          file: fileInfo.name,
          type: 'TOO_SHORT_EN',
          detail: `English explanation is too short (${enText.length} chars): "${enText}"`
        });
        totalIssues++;
      }
    });
  }

  console.log('\n==================================================');
  console.log(`📊 Explanation Audit Summary:`);
  console.log(`📋 Total Questions Checked: ${totalQuestionsChecked}`);
  console.log(`❌ Total Issues Found: ${totalIssues}`);
  console.log('==================================================\n');

  // Write detailed report to a JSON file
  const reportPath = path.resolve(__dirname, 'n4_explanation_audit_report.json');
  await fs.writeFile(reportPath, JSON.stringify({
    totalQuestionsChecked,
    totalIssues,
    issues: issuesList
  }, null, 2), 'utf8');
  console.log(`📝 Detailed report written to: ${reportPath}`);

  if (totalIssues > 0) {
    console.log(`⚠️ ${totalIssues} issues found. Please check the JSON report.`);
    process.exit(1);
  } else {
    console.log('🌟 EXCELLENT: All explanations look high quality!');
    process.exit(0);
  }
}

runAudit();
