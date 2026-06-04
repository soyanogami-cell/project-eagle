import fs from 'fs';
import path from 'path';

const files = [
  'frontend/src/data/courses/jlpt_n3/listening_quick_response_custom.js',
  'frontend/src/data/questions_n3_listening_grammar_old.js',
  'frontend/src/data/courses/jlpt_n3/listening_expression_custom.js',
  'frontend/src/data/courses/jlpt_n3/listening_task_custom.js',
  'frontend/src/data/courses/jlpt_n3/listening_point_custom.js',
  'frontend/src/data/courses/jlpt_n3/listening_overview_custom.js',
  'frontend/src/data/courses/jlpt_n3/mock1_listening.js',
  'frontend/src/data/questions_n3_master_final.js'
];

const basePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)';

async function audit() {
  for (const relPath of files) {
    const fullPath = path.join(basePath, relPath);
    if (!fs.existsSync(fullPath)) {
      console.log(`❌ File not found: ${relPath}`);
      continue;
    }
    const content = fs.readFileSync(fullPath, 'utf8');
    
    // We can evaluate the file or extract JSON array with a regex / dynamic import
    // Since it's ES module, let's parse using basic regex or dynamic import
    // Let's create a temporary .mjs file where we change "export const X =" to "export default X" and load it
    const tempFile = path.join(basePath, 'scratch', `temp_${path.basename(relPath, '.js')}.mjs`);
    // Convert "export const ... = " to "export default " or similar
    let tempContent = content.replace(/export\s+const\s+\w+\s*=\s*/, 'export default ');
    // Also handle possible "module.exports =" if any
    tempContent = tempContent.replace(/module\.exports\s*=\s*/, 'export default ');
    
    fs.writeFileSync(tempFile, tempContent, 'utf8');
    
    try {
      const module = await import(tempFile);
      const data = module.default;
      fs.unlinkSync(tempFile);
      
      if (!Array.isArray(data)) {
        console.log(`⚠️ ${relPath}: Expected array but got ${typeof data}`);
        continue;
      }
      
      let missingOrInvalid = 0;
      let ok = 0;
      let stringType = 0;
      
      for (const item of data) {
        const exp = item.explanation;
        if (!exp) {
          missingOrInvalid++;
        } else if (typeof exp === 'string') {
          stringType++;
        } else if (typeof exp === 'object' && exp.en && exp.ja) {
          ok++;
        } else {
          missingOrInvalid++;
        }
      }
      
      console.log(`📊 ${relPath}: Total: ${data.length} | OK (en/ja): ${ok} | Plain String: ${stringType} | Missing/Invalid: ${missingOrInvalid}`);
    } catch (err) {
      console.error(`❌ Error parsing ${relPath}:`, err.message);
      if (fs.existsSync(tempFile)) fs.unlinkSync(tempFile);
    }
  }
}

audit();
