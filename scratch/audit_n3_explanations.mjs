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
  const tempPath = path.resolve(dir, `temp_exp_n3_${fileInfo.name.replace('.js', '.mjs')}`);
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

    // Append .js extension to relative imports lacking an extension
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
  console.log('🔍 [N3 Explanation Quality Audit] Starting comprehensive N3 explanation audit...');
  
  const files = await findN3Files();
  console.log(`📁 Found ${files.length} N3 question files to check.\n`);

  let totalIssues = 0;
  let totalQuestionsChecked = 0;
  const issuesList = [];

  for (const fileInfo of files) {
    let pool;
    try {
      pool = await loadFilePool(fileInfo);
    } catch (e) {
      console.error(`  ❌ [PARSE ERROR] ${fileInfo.name}: ${e.message}`);
      issuesList.push({
        file: fileInfo.name,
        type: 'PARSE_ERROR',
        loc: `[${fileInfo.name}]`,
        detail: e.message
      });
      totalIssues++;
      continue;
    }

    if (!pool || !Array.isArray(pool)) continue;

    console.log(`📂 Checking: ${fileInfo.name} (${pool.length} questions) ...`);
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
          detail: "Explanation property is completely missing"
        });
        totalIssues++;
        return;
      }

      if (typeof exp !== 'object') {
        // In some cases, explanations can be a single string. Let's flag this as an issue (needs bilingual upgrade).
        issuesList.push({
          loc,
          id: q.id,
          file: fileInfo.name,
          type: 'INVALID_TYPE',
          detail: `Explanation is type '${typeof exp}' (string or other), expected premium bilingual object { en, ja }`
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
      const MIN_LEN_EN = 15; // English explanation should be at least 15 chars
      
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
  console.log(`📊 Explanation Quality Audit Summary:`);
  console.log(`📋 Total Questions Checked: ${totalQuestionsChecked}`);
  console.log(`❌ Total Issues Found: ${totalIssues}`);
  console.log('==================================================\n');

  // Write detailed report to a JSON file
  const reportPath = path.resolve(__dirname, 'n3_explanation_quality_report.json');
  await fs.writeFile(reportPath, JSON.stringify({
    totalQuestionsChecked,
    totalIssues,
    issues: issuesList
  }, null, 2), 'utf8');
  console.log(`📝 Detailed report written to: ${reportPath}`);

  if (totalIssues > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

runAudit();
