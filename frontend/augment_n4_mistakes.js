const fs = require('fs');
const path = require('path');

// We will add common_mistakes to some of the tricky ones. 
// If the user types a specific wrong answer, they get a custom hint instead of just "Incorrect".
const mistakes = {
  'n4_k_1': { // 親切
    'parent': '🙅 "親" (Oya) means "Parent", but combined with "切", "親切" (Shinsetsu) means "Kind".',
    'cut': '🙅 "切" (Kiru) means "Cut", but "親切" (Shinsetsu) means "Kind".'
  },
  'n4_k_2': { // 世話
    'world': '🙅 "世" (Yo) can mean "World/Society", but "世話" means "Help/Looking after".'
  },
  'n4_k_6': { // 急行
    'express': '🙅 "急行" is specifically an "Express Train"!', // handled by our synonym expansion to some degree, but good to have
    'hurry': '🙅 "急" means "Hurry/Urgent", but "急行" refers to an "Express Train".'
  },
  'n4_k_12': { // 複雑
    'multiple': '🙅 "複" means "Multiple/Compound", but "複雑" (Fukuzatsu) means "Complex/Complicated".'
  },
  'n4_k_13': { // 危険
    'safe': '🙅 Ah, opposite! "危険" (Kiken) means "Danger". "安全" (Anzen) means "Safe".'
  },
  'n4_k_14': { // 安全
    'danger': '🙅 Ah, opposite! "安全" (Anzen) means "Safe". "危険" (Kiken) means "Danger".'
  },
  'n4_k_22': { // 心配 (Worry)
    'heart': '🙅 "心" means "Heart", but "心配" means "Worry/Concern".'
  },
  'n4_k_26': { // 輸出 (Export)
    'import': '🙅 Opposite! "輸出" (Yushutsu) means "Export". "輸入" (Yunyuu) means "Import".'
  },
  'n4_k_27': { // 輸入 (Import)
    'export': '🙅 Opposite! "輸入" (Yunyuu) means "Import". "輸出" (Yushutsu) means "Export".'
  },
  'n4_k_45': { // 適当 (Suitable / Appropriate)
    'hit': '🙅 "当" can mean "Hit", but "適当" (Tekitou) means "Suitable/Proper".'
  }
};

const filePath = path.join(__dirname, 'src', 'data', 'questions_n4_kanji.js');
let content = fs.readFileSync(filePath, 'utf-8');

const lines = content.split('\n');
let currentId = null;

const updatedLines = lines.map(line => {
  const idMatch = line.match(/id:\s*'([^']+)'/);
  if (idMatch) {
    currentId = idMatch[1];
  }

  // Insert common_mistakes after english: [...]
  if (currentId && line.includes('english:') && mistakes[currentId]) {
    const mistakesObjStr = JSON.stringify(mistakes[currentId]).replace(/"([^"]+)":/g, "'$1':");
    const replacement = line.replace(/(english:\s*\[[^\]]+\])/, `$1, common_mistakes: ${mistakesObjStr}`);
    currentId = null;
    return replacement;
  }
  
  return line;
});

fs.writeFileSync(filePath, updatedLines.join('\n'), 'utf-8');
console.log('Successfully added common_mistakes to questions_n4_kanji.js!');
