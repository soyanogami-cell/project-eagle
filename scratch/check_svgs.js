const fs = require('fs');
const path = require('path');

const imgDir = path.join(__dirname, '..', 'frontend', 'public', 'assets', 'images', 'n2_mock4');
const svgs = ['task_garden_map.svg', 'task_office_layout.svg', 'task_packaging.svg', 'task_sales_graph.svg'];

let errors = 0;

svgs.forEach(filename => {
  const filePath = path.join(imgDir, filename);
  if (!fs.existsSync(filePath)) {
    console.error(`❌ [Missing File] ${filename} is not found at ${filePath}`);
    errors++;
    return;
  }
  
  const content = fs.readFileSync(filePath, 'utf8');
  
  // 1. Basic structural check
  if (!content.trim().startsWith('<svg') && !content.trim().startsWith('<?xml')) {
    console.error(`❌ [Format Error] ${filename} does not start with valid SVG opening tag.`);
    errors++;
  }
  if (!content.trim().endsWith('</svg>')) {
    console.error(`❌ [Format Error] ${filename} does not end with </svg>.`);
    errors++;
  }
  
  // 2. Brackets balance check
  const openCount = (content.match(/</g) || []).length;
  const closeCount = (content.match(/>/g) || []).length;
  if (openCount !== closeCount) {
    console.warn(`⚠️  [Tag Mismatch] ${filename} has unbalanced angle brackets: < (${openCount}) vs > (${closeCount})`);
  }
  
  // 3. Duplicate ID check in SVG (e.g. gradients or clipPaths)
  const idMatches = content.match(/id="([^"]+)"/g) || [];
  const ids = idMatches.map(m => m.match(/id="([^"]+)"/)[1]);
  const seenIds = new Set();
  ids.forEach(id => {
    if (seenIds.has(id)) {
      console.warn(`⚠️  [Duplicate SVG ID] ${filename} has duplicate element ID: '${id}'`);
    }
    seenIds.add(id);
  });
});

if (errors === 0) {
  console.log("✅ All SVG assets exist and are syntactically sound!");
  process.exit(0);
} else {
  console.error(`❌ SVG check failed with ${errors} blocker errors.`);
  process.exit(1);
}
