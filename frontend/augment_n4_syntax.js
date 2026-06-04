const fs = require('fs');
const path = require('path');

const variations = {
  'n4_s_1': ['ふる', '降る'],
  'n4_s_2': ['ので、', 'ので'],
  'n4_s_3': ['なる', '成る'],
  'n4_s_4': ['まま', '儘'],
  'n4_s_5': ['かきかた', '書き方'],
  'n4_s_6': ['おんがくを', '音楽を'],
  'n4_s_7': ['とても', '凄く'],
  'n4_s_8': ['はなせる', '話せる'],
  'n4_s_9': ['すこし', '少し'],
  'n4_s_10': ['わたしは', '私は'],
  'n4_s_11': ['べんきょうする', '勉強する'],
  'n4_s_12': ['かならず', '必ず'],
  'n4_s_13': ['あいだ', '間'],
  'n4_s_14': ['あとで、', '後で、', 'あとで', '後で'],
  'n4_s_15': ['で、ともだち', 'で、友達'],
  'n4_s_16': ['いそがし', '忙し'],
  'n4_s_17': ['ふる', '降る'],
  'n4_s_18': ['ほうが', '方が'],
  'n4_s_19': ['を'],
  'n4_s_20': ['いった', '行った'],
  'n4_s_21': ['たくさん', '沢山'],
  'n4_s_22': ['ちゃんと', 'キチンと', 'きちんと'],
  'n4_s_23': ['ぜんぶ', '全部'],
  'n4_s_24': ['じゅんび', '準備'],
  'n4_s_25': ['に'],
  'n4_s_26': ['せんせい', '先生'],
  'n4_s_27': ['し'],
  'n4_s_28': ['ためる', '貯める'],
  'n4_s_29': ['に'],
  'n4_s_30': ['やくそくした', '約束した'],
  'n4_s_31': ['とらない', '撮らない'],
  'n4_s_32': ['ださ', '出さ'],
  'n4_s_33': ['いこう', '行こう'],
  'n4_s_34': ['そうじ', '掃除'],
  'n4_s_35': ['と'],
  'n4_s_36': ['ふる', '降る'],
  'n4_s_37': ['あしたは', '明日は'],
  'n4_s_38': ['という', 'と言う'],
  'n4_s_39': ['よう', '様'],
  'n4_s_40': ['に'],
  'n4_s_41': ['だいじょうぶ', '大丈夫'],
  'n4_s_42': ['たべる', '食べる'],
  'n4_s_43': ['こと', '事'],
  'n4_s_44': ['おけば', '置けば'],
  'n4_s_45': ['とても'],
  'n4_s_46': ['つかって', '使って'],
  'n4_s_47': ['ように', '様に', 'ように'],
  'n4_s_48': ['そうな'],
  'n4_s_49': ['を'],
  'n4_s_50': ['いた', '居た']
};

const filePath = path.join(__dirname, 'src', 'data', 'questions_n4_syntax.js');
let content = fs.readFileSync(filePath, 'utf-8');

const lines = content.split('\n');
let currentId = null;

const updatedLines = lines.map(line => {
  const idMatch = line.match(/id:\s*'([^']+)'/);
  if (idMatch) {
    currentId = idMatch[1];
  }

  if (currentId && line.includes('answers:') && variations[currentId]) {
    const varStrs = variations[currentId].map(s => `'${s.replace(/'/g, "\\'")}'`).join(', ');
    
    // Using regex to replace just the answers array, preserving comments at the end
    // E.g. answers: ['ふる'], // comment -> answers: ['ふる', '降る'], // comment
    const newLine = line.replace(/(answers:\s*\[)[^\]]+(\])/, `$1${varStrs}$2`);
    currentId = null; // reset until next id
    return newLine;
  }
  
  return line;
});

fs.writeFileSync(filePath, updatedLines.join('\n'), 'utf-8');
console.log('Successfully updated questions_n4_syntax.js with Kanji variations!');
