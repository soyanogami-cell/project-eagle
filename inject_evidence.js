// Safely inject evidence_highlight into N3 reading data files (v3 - final)
const fs = require('fs');

const evidenceMap = JSON.parse(fs.readFileSync('evidence_map.json', 'utf8'));

const files = [
  'frontend/src/data/questions_n3_reading_short.js',
  'frontend/src/data/questions_n3_reading_mid.js',
  'frontend/src/data/questions_n3_reading_long.js',
  'frontend/src/data/questions_n3_reading_info.js',
];

let totalInjected = 0;

for (const filePath of files) {
  console.log(`\n--- ${filePath} ---`);
  
  // First, remove any existing evidence_highlight to avoid duplicates
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/,?\n\s*evidence_highlight:\s*['"][^'"]*['"]/g, '');
  
  const lines = content.split('\n');
  const newLines = [];
  let injected = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Check if this line contains explanation field
    if (trimmed.includes('explanation:')) {
      // Find question ID by looking backward - match ONLY "id:" not "passage_id:"
      let questionId = null;
      for (let j = i; j >= Math.max(0, i - 30); j--) {
        // Match "id: 'xxx'" but NOT "passage_id: 'xxx'"
        const idMatch = lines[j].match(/(?<![a-z_])id:\s*'([^']+)'/);
        if (idMatch && !lines[j].includes('passage_id')) {
          questionId = idMatch[1];
          break;
        }
      }

      if (questionId && evidenceMap[questionId]) {
        const evidence = evidenceMap[questionId];

        // Choose quote style based on content
        let quotedEvidence;
        if (evidence.includes("'") && evidence.includes('"')) {
          // Both quotes present - use backticks
          quotedEvidence = '`' + evidence.replace(/`/g, '\\`') + '`';
        } else if (evidence.includes("'")) {
          quotedEvidence = `"${evidence}"`;
        } else {
          quotedEvidence = `'${evidence}'`;
        }

        // Determine indent
        const indent = line.match(/^(\s*)/)[1];

        // Ensure explanation line ends with comma
        let modLine = line;
        const trimEnd = modLine.trimEnd();
        if (!trimEnd.endsWith(',') && !trimEnd.endsWith('{') && !trimEnd.endsWith('[')) {
          modLine = trimEnd + ',';
        }
        newLines.push(modLine);
        newLines.push(`${indent}evidence_highlight: ${quotedEvidence}`);
        injected++;
        continue;
      }
    }

    newLines.push(line);
  }

  if (injected > 0) {
    const newContent = newLines.join('\n');

    // Syntax validation
    try {
      const testCode = newContent
        .replace(/export const /g, 'const ')
        .replace(/export default /g, 'const _d = ');
      new Function(testCode);
      console.log(`  ✅ PASSED (${injected} injected)`);
      fs.writeFileSync(filePath, newContent, 'utf8');
      totalInjected += injected;
    } catch (e) {
      console.error(`  ❌ SYNTAX FAILED - NOT SAVED`);
      console.error(`     ${e.message}`);
      const match = e.message.match(/\((\d+):(\d+)\)/);
      if (match) {
        const errLine = parseInt(match[1]) - 2;
        console.error(`     Line ~${errLine}: ${newLines[errLine]?.substring(0, 120)}`);
        // Show surrounding context
        for (let k = errLine - 2; k <= errLine + 2; k++) {
          if (newLines[k]) console.error(`     ${k}: ${newLines[k].substring(0, 120)}`);
        }
      }
    }
  } else {
    console.log(`  ⚠ 0 injections`);
  }
}

console.log(`\n=== Total: ${totalInjected} ===`);
