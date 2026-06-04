import fs from 'fs/promises';
import path from 'path';

async function main() {
  const reportPath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/scratch/n3_audit_report.json';
  const data = JSON.parse(await fs.readFile(reportPath, 'utf8'));

  const counts = {};
  const filesWithErrors = {};

  for (const err of data.errors) {
    counts[err.type] = (counts[err.type] || 0) + 1;
    if (!filesWithErrors[err.file]) {
      filesWithErrors[err.file] = {};
    }
    filesWithErrors[err.file][err.type] = (filesWithErrors[err.file][err.type] || 0) + 1;
  }

  console.log('=== ERROR TYPES COUNT ===');
  console.log(JSON.stringify(counts, null, 2));

  console.log('\n=== FILE BREAKDOWN ===');
  console.log(JSON.stringify(filesWithErrors, null, 2));
}

main().catch(console.error);
