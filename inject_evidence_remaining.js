// Inject evidence into missing questions by finding the closing brace of each question block
const fs = require('fs');

const evidenceMap = JSON.parse(fs.readFileSync('evidence_map.json', 'utf8'));

const files = [
  'frontend/src/data/questions_n3_reading_long.js',
  'frontend/src/data/questions_n3_reading_info.js',
];

for (const filePath of files) {
  console.log(`\n--- ${filePath} ---`);
  let content = fs.readFileSync(filePath, 'utf8');
  let injected = 0;

  // Find all question IDs that need evidence
  for (const [id, evidence] of Object.entries(evidenceMap)) {
    // Skip if not in this file
    if (!content.includes(`id: '${id}'`)) continue;
    
    // Skip if already has evidence_highlight in this block
    const idIdx = content.indexOf(`id: '${id}'`);
    const nextIdIdx = content.indexOf("id: '", idIdx + 10);
    const blockEnd = nextIdIdx > -1 ? nextIdIdx : content.length;
    const block = content.substring(idIdx, blockEnd);
    
    if (block.includes('evidence_highlight')) continue;

    // Find the closing brace "  }," or "  }" for this block
    // It's the first line that starts with "  }" after the id line
    const lines = content.split('\n');
    let idLineIdx = -1;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].includes(`id: '${id}'`)) {
        idLineIdx = i;
        break;
      }
    }
    
    if (idLineIdx === -1) continue;

    // Find the closing brace - it's "  }," or "  }" at indent level 2
    let braceIdx = -1;
    for (let i = idLineIdx + 1; i < lines.length; i++) {
      const t = lines[i].trim();
      if ((t === '},' || t === '}') && lines[i].match(/^\s{2,4}\}/)) {
        braceIdx = i;
        break;
      }
    }

    if (braceIdx === -1) continue;

    // Choose quote style
    let quotedEvidence;
    if (evidence.includes("'") && evidence.includes('"')) {
      quotedEvidence = '`' + evidence.replace(/`/g, '\\`') + '`';
    } else if (evidence.includes("'")) {
      quotedEvidence = `"${evidence}"`;
    } else {
      quotedEvidence = `'${evidence}'`;
    }

    // Get indent of the line before the brace
    const prevLine = lines[braceIdx - 1];
    const indent = prevLine.match(/^(\s*)/)[1];

    // Ensure the line before brace ends with comma
    if (!lines[braceIdx - 1].trimEnd().endsWith(',') && !lines[braceIdx - 1].trimEnd().endsWith("'")) {
      lines[braceIdx - 1] = lines[braceIdx - 1].trimEnd() + ',';
    }
    // If ends with quote but no comma
    if (lines[braceIdx - 1].trimEnd().endsWith("'") && !lines[braceIdx - 1].trimEnd().endsWith(',')) {
      // It's a field value ending - it should already have comma from data
    }

    // Insert evidence_highlight line before the closing brace
    lines.splice(braceIdx, 0, `${indent}evidence_highlight: ${quotedEvidence}`);
    content = lines.join('\n');
    injected++;
  }

  if (injected > 0) {
    // Syntax validation
    try {
      const testCode = content.replace(/export const /g, 'const ').replace(/export default /g, 'const _d = ');
      new Function(testCode);
      console.log(`  ✅ PASSED (${injected} injected)`);
      fs.writeFileSync(filePath, content, 'utf8');
    } catch (e) {
      console.error(`  ❌ SYNTAX FAILED: ${e.message}`);
      const match = e.message.match(/\((\d+):(\d+)\)/);
      if (match) {
        const errLine = parseInt(match[1]) - 2;
        const lines = content.split('\n');
        for (let k = errLine - 2; k <= errLine + 2; k++) {
          if (lines[k]) console.error(`  ${k}: ${lines[k].substring(0, 120)}`);
        }
      }
    }
  }
}
