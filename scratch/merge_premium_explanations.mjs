import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Directories
const DATA_DIR = path.resolve(__dirname, '../frontend/src/data');
const COURSE_N3_DIR = path.resolve(__dirname, '../frontend/src/data/courses/jlpt_n3');
const REPORT_PATH = path.resolve(__dirname, 'n3_explanation_quality_report.json');

// Find actual file path from file name
async function resolveFilePath(fileName) {
  const regPath = path.resolve(DATA_DIR, fileName);
  const coursePath = path.resolve(COURSE_N3_DIR, fileName);
  
  try {
    await fs.access(regPath);
    return regPath;
  } catch (e) {
    return coursePath;
  }
}

// Parse JS file and return array and wrapper strings (safe parser)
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

  // Load the file content using a temporary module safely
  const dir = path.dirname(filePath);
  const tempPath = path.resolve(dir, `temp_load_${path.basename(filePath).replace('.js', '.mjs')}`);
  
  let modContent = content.replace(/export\s+const\s+(\w+)\s*=/, 'const $1 =');
  
  // Handle JSON imports if any
  const jsonImportRegex = /import\s+(\w+)\s+from\s+['"]\.\/([^'"]+\.json)['"];?/g;
  if (jsonImportRegex.test(modContent)) {
    modContent = `import fs from 'fs/promises';\n` + modContent;
    jsonImportRegex.lastIndex = 0;
    modContent = modContent.replace(jsonImportRegex, (match, vName, jsonFile) => {
      return `const ${vName} = JSON.parse(await fs.readFile(new URL('./${jsonFile}', import.meta.url), 'utf8'));`;
    });
  }
  
  // Fix local JS imports to have .js extension if missing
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

async function run() {
  console.log('🚀 [N3 Merger] Starting offline explanation merge process...');

  // 1. Gather all subagent generated explanation JSON files
  const scratchFiles = await fs.readdir(__dirname);
  const jsonFiles = scratchFiles.filter(f => f.startsWith('n3_premium_explanations_') && f.endsWith('.json'));
  
  if (jsonFiles.length === 0) {
    console.warn('⚠️ No subagent JSON files (n3_premium_explanations_*.json) found in scratch directory.');
    console.warn('   Please ensure subagents have generated and saved their JSON files.');
    return;
  }

  console.log(`📂 Found ${jsonFiles.length} subagent JSON files: ${jsonFiles.join(', ')}`);

  // 2. Load and build a consolidated map of ID -> explanation
  const mergedMap = new Map();
  let totalExplanationsLoaded = 0;

  for (const file of jsonFiles) {
    const filePath = path.resolve(__dirname, file);
    try {
      const content = await fs.readFile(filePath, 'utf8');
      const data = JSON.parse(content);
      
      let count = 0;
      if (Array.isArray(data)) {
        data.forEach(item => {
          if (item.id && item.explanation) {
            mergedMap.set(item.id, item.explanation);
            count++;
          }
        });
      } else if (typeof data === 'object') {
        Object.entries(data).forEach(([id, exp]) => {
          mergedMap.set(id, exp);
          count++;
        });
      }
      
      console.log(`   ✅ Loaded ${count} explanations from ${file}`);
      totalExplanationsLoaded += count;
    } catch (e) {
      console.error(`   ❌ Failed to load/parse ${file}:`, e.message);
    }
  }

  console.log(`📊 Consolidated map contains ${mergedMap.size} unique premium explanations.`);

  // 3. Load quality report to identify target files
  let report;
  try {
    const rawReport = await fs.readFile(REPORT_PATH, 'utf8');
    report = JSON.parse(rawReport);
  } catch (e) {
    console.error('❌ Failed to read quality report.', e.message);
    return;
  }

  const { issues } = report;
  
  // Group issues by file
  const fileGroups = {};
  issues.forEach(iss => {
    if (iss.type !== 'PARSE_ERROR') {
      if (!fileGroups[iss.file]) {
        fileGroups[iss.file] = [];
      }
      fileGroups[iss.file].push(iss);
    }
  });

  const files = Object.keys(fileGroups);
  console.log(`📂 Found ${files.length} unique files with quality issues to be merged.`);

  let totalMergedCount = 0;
  let totalFilesUpdated = 0;

  // 4. Process each file offline
  for (const fileName of files) {
    const fileIssues = fileGroups[fileName];
    const idsToMerge = new Set(fileIssues.map(iss => iss.id));
    
    // Check if we have at least one explanation in our map for this file
    const hasAnyExp = [...idsToMerge].some(id => mergedMap.has(id));
    if (!hasAnyExp) {
      console.log(`\n⏭️ Skipping ${fileName}: No premium explanations found in JSON files for this file's issues.`);
      continue;
    }

    console.log(`\n--------------------------------------------------`);
    console.log(`📂 Merging into File: ${fileName}`);
    console.log(`--------------------------------------------------`);

    const filePath = await resolveFilePath(fileName);
    let parsed;
    try {
      parsed = await parseJsFile(filePath);
    } catch (e) {
      console.error(`   ❌ Failed to parse JS file ${fileName}:`, e.message);
      continue;
    }

    const { prefix, suffix, pool } = parsed;
    let mergedInFile = 0;

    // Replace the explanations
    pool.forEach(q => {
      if (idsToMerge.has(q.id) && mergedMap.has(q.id)) {
        q.explanation = mergedMap.get(q.id);
        mergedInFile++;
      }
    });

    if (mergedInFile > 0) {
      try {
        const newArrayStr = JSON.stringify(pool, null, 4);
        const newContent = `${prefix}${newArrayStr}${suffix}`;
        await fs.writeFile(filePath, newContent, 'utf8');
        console.log(`   💾 Safely saved ${mergedInFile} premiumized explanations back to: ${fileName}`);
        totalMergedCount += mergedInFile;
        totalFilesUpdated++;
      } catch (e) {
        console.error(`   ❌ Failed to write updated pool back to ${fileName}:`, e.message);
      }
    } else {
      console.log(`   ℹ️ No explanations were merged for ${fileName}`);
    }
  }

  console.log('\n==================================================');
  console.log(`🎉 [N3 Offline Merger] Process Complete!`);
  console.log(`📊 Updated ${totalFilesUpdated} files with ${totalMergedCount} premium explanations.`);
  console.log('==================================================\n');
}

run();
