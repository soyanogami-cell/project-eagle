import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function summarize() {
  const reportPath = path.resolve(__dirname, 'n3_explanation_quality_report.json');
  let data;
  try {
    const raw = await fs.readFile(reportPath, 'utf8');
    data = JSON.parse(raw);
  } catch (e) {
    console.error('❌ Failed to read report:', e.message);
    return;
  }

  const { totalQuestionsChecked, totalIssues, issues } = data;

  const typeCounts = {};
  const fileCounts = {};

  issues.forEach(iss => {
    // Type aggregate
    typeCounts[iss.type] = (typeCounts[iss.type] || 0) + 1;

    // File aggregate
    if (!fileCounts[iss.file]) {
      fileCounts[iss.file] = {
        total: 0,
        byType: {}
      };
    }
    fileCounts[iss.file].total++;
    fileCounts[iss.file].byType[iss.type] = (fileCounts[iss.file].byType[iss.type] || 0) + 1;
  });

  console.log('==================================================');
  console.log('📋 N3 Explanation Quality Audit Summary');
  console.log(`- Total Questions Checked: ${totalQuestionsChecked}`);
  console.log(`- Total Quality Issues: ${totalIssues}`);
  console.log('==================================================\n');

  console.log('=== Issues by Type ===');
  Object.entries(typeCounts).sort((a,b) => b[1] - a[1]).forEach(([type, count]) => {
    console.log(`- ${type}: ${count} occurrences`);
  });
  console.log();

  console.log('=== Issues by File (Top list) ===');
  Object.entries(fileCounts)
    .sort((a,b) => b[1].total - a[1].total)
    .forEach(([file, info]) => {
      console.log(`📂 ${file} (${info.total} issues)`);
      Object.entries(info.byType).forEach(([type, count]) => {
        console.log(`  - ${type}: ${count}`);
      });
    });
}

summarize();
