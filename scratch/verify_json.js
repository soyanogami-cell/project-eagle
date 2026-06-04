const fs = require('fs');
const path = require('path');

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/scratch/n3_premium_explanations_reading.json';

try {
  const content = fs.readFileSync(filePath, 'utf8');
  const parsed = JSON.parse(content);
  
  if (!Array.isArray(parsed)) {
    console.error('❌ JSON is not an array!');
    process.exit(1);
  }
  
  console.log(`✅ JSON loaded successfully. Array length: ${parsed.length}`);
  
  let validCount = 0;
  let invalidCount = 0;
  
  parsed.forEach((item, index) => {
    const hasId = typeof item.id === 'string' && item.id.length > 0;
    const hasExplanation = item.explanation && 
                           typeof item.explanation.en === 'string' && item.explanation.en.length > 0 &&
                           typeof item.explanation.ja === 'string' && item.explanation.ja.length > 0;
                           
    if (hasId && hasExplanation) {
      validCount++;
    } else {
      invalidCount++;
      console.log(`❌ Invalid item at index ${index}:`, item);
    }
  });
  
  console.log(`Summary:`);
  console.log(`- Valid items: ${validCount}`);
  console.log(`- Invalid items: ${invalidCount}`);
  
  if (invalidCount > 0) {
    process.exit(1);
  } else {
    console.log('🎉 Verification complete: File is 100% valid!');
  }
} catch (e) {
  console.error('❌ Failed to parse JSON:', e.message);
  process.exit(1);
}
