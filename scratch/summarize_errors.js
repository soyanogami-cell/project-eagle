import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function summarize() {
  const reportPath = path.resolve(__dirname, 'n2_audit_report.json');
  const content = await fs.readFile(reportPath, 'utf8');
  const report = JSON.parse(content);

  console.log(`Total Checked: ${report.totalQuestionsChecked}`);
  console.log(`Total Errors: ${report.totalErrors}`);
  console.log(`Total Warnings: ${report.totalWarnings}\n`);

  const errorCounts = {};
  const errorDetails = {};

  report.errors.forEach(err => {
    errorCounts[err.type] = (errorCounts[err.type] || 0) + 1;
    if (!errorDetails[err.type]) {
      errorDetails[err.type] = [];
    }
    errorDetails[err.type].push({
      file: err.file,
      id: err.id,
      detail: err.detail,
      loc: err.loc
    });
  });

  console.log('=== ERROR TYPES & COUNTS ===');
  for (const [type, count] of Object.entries(errorCounts)) {
    console.log(`- ${type}: ${count}`);
  }

  console.log('\n=== ERROR DETAILS BY TYPE ===');
  for (const [type, list] of Object.entries(errorDetails)) {
    console.log(`\n🔴 Type: ${type} (${list.length} occurrences)`);
    // Group by file
    const fileGroups = {};
    list.forEach(item => {
      fileGroups[item.file] = (fileGroups[item.file] || []);
      fileGroups[item.file].push(item);
    });

    for (const [file, items] of Object.entries(fileGroups)) {
      console.log(`  📁 File: ${file} (${items.length} items)`);
      if (items.length <= 5) {
        items.forEach(item => {
          console.log(`    - ID: ${item.id} | ${item.detail} | ${item.loc}`);
        });
      } else {
        console.log(`    - Show first 3:`);
        items.slice(0, 3).forEach(item => {
          console.log(`      - ID: ${item.id} | ${item.detail} | ${item.loc}`);
        });
        console.log(`    - ... and ${items.length - 3} more items`);
      }
    }
  }

  const warningCounts = {};
  report.warnings.forEach(warn => {
    warningCounts[warn.type] = (warningCounts[warn.type] || 0) + 1;
  });

  console.log('\n=== WARNING TYPES & COUNTS ===');
  for (const [type, count] of Object.entries(warningCounts)) {
    console.log(`- ${type}: ${count}`);
  }
}

summarize();
