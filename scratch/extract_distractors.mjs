import fs from 'fs';
import path from 'path';

const basePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)';
const oldGrammarPath = path.join(basePath, 'frontend/src/data/questions_n3_listening_grammar_old.js');
const tempFile = path.join(basePath, 'scratch', 'temp_grammar_distractors.mjs');

async function extractDistractors() {
  const content = fs.readFileSync(oldGrammarPath, 'utf8');
  let tempContent = content.replace(/export\s+const\s+\w+\s*=\s*/, 'export default ');
  
  fs.writeFileSync(tempFile, tempContent, 'utf8');
  
  try {
    const module = await import(tempFile);
    const data = module.default;
    fs.unlinkSync(tempFile);
    
    if (!Array.isArray(data)) {
      console.log("❌ Old grammar data is not an array");
      return;
    }
    
    const distractorsMap = {};
    
    data.forEach(item => {
      distractorsMap[item.id] = {
        correct: item.correct,
        distractors: {}
      };
      
      if (item.distractors) {
        for (const [key, value] of Object.entries(item.distractors)) {
          distractorsMap[item.id].distractors[key] = value.nuanceExplanation || '';
        }
      }
    });
    
    const outPath = path.join(basePath, 'scratch', 'grammar_distractors.json');
    fs.writeFileSync(outPath, JSON.stringify(distractorsMap, null, 2), 'utf8');
    console.log(`✅ Extracted distractors for ${data.length} questions to ${outPath}`);
  } catch (err) {
    console.error("❌ Error:", err.message);
    if (fs.existsSync(tempFile)) fs.unlinkSync(tempFile);
  }
}

extractDistractors();
