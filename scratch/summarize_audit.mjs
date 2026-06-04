import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function summarize() {
  const reportPath = path.resolve(__dirname, 'n4_explanation_audit_report.json');
  const reportContent = await fs.readFile(reportPath, 'utf8');
  const report = JSON.parse(reportContent);

  console.log(`📋 Total Questions Checked: ${report.totalQuestionsChecked}`);
  console.log(`❌ Total Issues: ${report.totalIssues}`);

  const filesSummary = {};
  const typesSummary = {};

  report.issues.forEach(issue => {
    // Files summary
    if (!filesSummary[issue.file]) {
      filesSummary[issue.file] = {
        total: 0,
        types: {}
      };
    }
    filesSummary[issue.file].total++;
    filesSummary[issue.file].types[issue.type] = (filesSummary[issue.file].types[issue.type] || 0) + 1;

    // Types summary
    typesSummary[issue.type] = (typesSummary[issue.type] || 0) + 1;
  });

  console.log('\n=== Issues by Type ===');
  for (const [type, count] of Object.entries(typesSummary)) {
    console.log(`- ${type}: ${count}`);
  }

  console.log('\n=== Issues by File ===');
  for (const [file, info] of Object.entries(filesSummary)) {
    console.log(`\n📂 ${file} (${info.total} issues)`);
    for (const [type, count] of Object.entries(info.types)) {
      console.log(`  - ${type}: ${count}`);
    }
  }
}

summarize();
