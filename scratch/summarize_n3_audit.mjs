import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function summarize() {
  const reportPath = path.resolve(__dirname, 'n3_audit_report.json');
  const reportContent = await fs.readFile(reportPath, 'utf8');
  const report = JSON.parse(reportContent);

  console.log(`📋 Total Questions Checked: ${report.totalQuestionsChecked}`);
  console.log(`❌ Total Errors: ${report.totalErrors}`);
  console.log(`⚠️ Total Warnings: ${report.totalWarnings}\n`);

  const filesSummary = {};
  const typesSummary = {};

  report.errors.forEach(err => {
    // Files summary
    if (!filesSummary[err.file]) {
      filesSummary[err.file] = {
        total: 0,
        types: {}
      };
    }
    filesSummary[err.file].total++;
    filesSummary[err.file].types[err.type] = (filesSummary[err.file].types[err.type] || 0) + 1;

    // Types summary
    typesSummary[err.type] = (typesSummary[err.type] || 0) + 1;
  });

  console.log('=== Errors by Type ===');
  for (const [type, count] of Object.entries(typesSummary)) {
    console.log(`- ${type}: ${count}`);
  }

  console.log('\n=== Errors by File (Top 15) ===');
  const sortedFiles = Object.entries(filesSummary).sort((a, b) => b[1].total - a[1].total);
  sortedFiles.slice(0, 15).forEach(([file, info]) => {
    console.log(`\n📂 ${file} (${info.total} errors)`);
    for (const [type, count] of Object.entries(info.types)) {
      console.log(`  - ${type}: ${count}`);
    }
  });

  if (report.warnings.length > 0) {
    const warningsSummary = {};
    report.warnings.forEach(w => {
      warningsSummary[w.file] = (warningsSummary[w.file] || 0) + 1;
    });
    console.log('\n=== Warnings by File ===');
    for (const [file, count] of Object.entries(warningsSummary)) {
      console.log(`- ${file}: ${count} warnings`);
    }
  }
}

summarize();
