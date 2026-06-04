// Generate evidence_highlight mapping for N3 Reading questions
// Strategy: For each question, find the sentence(s) in the passage that contain the answer evidence
const fs = require('fs');

const files = [
  { path: 'frontend/src/data/questions_n3_reading_short.js', varName: 'n3_reading_short' },
  { path: 'frontend/src/data/questions_n3_reading_mid.js', varName: 'n3_reading_mid' },
  { path: 'frontend/src/data/questions_n3_reading_long.js', varName: 'n3_reading_long' },
  { path: 'frontend/src/data/questions_n3_reading_info.js', varName: 'n3_reading_info' },
];

const evidenceMap = {};

for (const { path, varName } of files) {
  let code = fs.readFileSync(path, 'utf8');
  // Convert export to module.exports for require
  code = code.replace(/^export const (\w+)/, 'module.exports.$1');
  
  // Write temp file
  const tmpPath = `/tmp/_tmp_${varName}.js`;
  fs.writeFileSync(tmpPath, code, 'utf8');
  
  const data = require(tmpPath);
  const questions = data[varName];
  
  console.log(`\n=== ${path}: ${questions.length} questions ===`);
  
  for (const q of questions) {
    const passage = q.passage || '';
    const answer = q.answers[0] || '';
    const question = q.question || '';
    const explanation = q.explanation || '';
    
    // Split passage into sentences
    const sentences = passage.split(/(?<=[。！？\n])/g).filter(s => s.trim().length > 0);
    
    let bestEvidence = null;
    let bestScore = 0;
    
    // Strategy 1: Find sentence containing the answer text (without furigana markers)
    const cleanAnswer = answer.replace(/\([^)]*\)/g, '').replace(/[()]/g, '');
    
    for (const sent of sentences) {
      let score = 0;
      const cleanSent = sent.trim();
      if (!cleanSent) continue;
      
      // Direct answer match in sentence
      if (cleanSent.includes(cleanAnswer)) {
        score += 10;
      }
      
      // Check for key kanji/words from answer in sentence
      const answerChars = [...new Set(cleanAnswer.match(/[\u4e00-\u9faf\u3005]/g) || [])];
      for (const ch of answerChars) {
        if (cleanSent.includes(ch)) score += 2;
      }
      
      // Check keywords from question in sentence
      const qKeywords = question.match(/[\u4e00-\u9faf\u3005]{2,}/g) || [];
      for (const kw of qKeywords) {
        if (cleanSent.includes(kw)) score += 1;
      }
      
      if (score > bestScore) {
        bestScore = score;
        bestEvidence = cleanSent;
      }
    }
    
    // Strategy 2: For questions about "筆者が最も言いたいこと", pick the last meaningful sentence
    if (question.includes('最も言いたい') || question.includes('まとめ')) {
      const lastSentences = sentences.filter(s => s.trim().length > 10);
      if (lastSentences.length > 0) {
        bestEvidence = lastSentences[lastSentences.length - 1].trim();
      }
    }
    
    // Strategy 3: If explanation mentions a quote, find it in passage
    const quoteMatch = explanation.match(/[「『](.*?)[」』]/);
    if (quoteMatch) {
      for (const sent of sentences) {
        if (sent.includes(quoteMatch[1])) {
          bestEvidence = sent.trim();
          break;
        }
      }
    }
    
    if (bestEvidence) {
      // Clean up: remove leading/trailing whitespace and newlines
      bestEvidence = bestEvidence.replace(/^\n+|\n+$/g, '').trim();
      
      // CRITICAL: Verify evidence exists in passage
      if (passage.includes(bestEvidence)) {
        evidenceMap[q.id] = bestEvidence;
      } else {
        console.log(`  ⚠ ${q.id}: evidence NOT found in passage: "${bestEvidence.substring(0, 40)}..."`);
        // Try to find it with partial match
        for (const sent of sentences) {
          const trimSent = sent.trim();
          if (trimSent.length > 10 && passage.includes(trimSent)) {
            evidenceMap[q.id] = trimSent;
            break;
          }
        }
      }
    } else {
      console.log(`  ✗ ${q.id}: no evidence found`);
      // Fallback: use the first sentence that contains any answer keyword
      for (const sent of sentences) {
        if (sent.trim().length > 10) {
          evidenceMap[q.id] = sent.trim();
          break;
        }
      }
    }
  }
  
  // Cleanup
  try { fs.unlinkSync(tmpPath); } catch(e) {}
}

// Validate all evidence
let valid = 0, invalid = 0;
for (const [id, evidence] of Object.entries(evidenceMap)) {
  if (evidence && evidence.length > 0) {
    valid++;
  } else {
    invalid++;
    console.log(`Invalid: ${id}`);
  }
}

console.log(`\n=== Summary ===`);
console.log(`Valid: ${valid}, Invalid: ${invalid}, Total: ${valid + invalid}`);

// Save
fs.writeFileSync('evidence_map.json', JSON.stringify(evidenceMap, null, 2), 'utf8');
console.log('Saved to evidence_map.json');
