const fs = require('fs');
const path = require('path');

const synonyms = {
  'n4_k_1': ['kind', 'nice', 'friendly', 'helpful'],
  'n4_k_2': ['help', 'looking after', 'care', 'taking care', 'assistance'],
  'n4_k_3': ['reason', 'cause', 'excuse', 'motive'],
  'n4_k_4': ['economy', 'economics', 'finance'],
  'n4_k_5': ['guidance', 'information', 'guide', 'showing around', 'lead'],
  'n4_k_6': ['express train', 'express', 'fast train'],
  'n4_k_7': ['caution', 'attention', 'care', 'warning', 'notice'],
  'n4_k_8': ['meaning', 'significance', 'sense'],
  'n4_k_9': ['preparation', 'prep', 'preparing', 'getting ready', 'setup'],
  'n4_k_10': ['promise', 'appointment', 'engagement', 'vow'],
  'n4_k_11': ['experience', 'background', 'practice'],
  'n4_k_12': ['complex', 'complicated', 'intricate', 'mixed'],
  'n4_k_13': ['danger', 'peril', 'hazard', 'risky', 'dangerous'],
  'n4_k_14': ['safety', 'secure', 'safe', 'security'],
  'n4_k_15': ['with utmost effort', 'very hard', 'as hard as one can', 'with all one\'s might', 'desperately'],
  'n4_k_16': ['industry', 'business'],
  'n4_k_17': ['nature', 'natural'],
  'n4_k_18': ['scenery', 'view', 'landscape', 'scene'],
  'n4_k_19': ['season', 'time of year'],
  'n4_k_20': ['temperature', 'heat'],
  'n4_k_21': ['feeling', 'mood', 'state of mind'],
  'n4_k_22': ['worry', 'concern', 'anxiety', 'anxious'],
  'n4_k_23': ['circumstances', 'convenience', 'availability', 'condition'],
  'n4_k_24': ['tool', 'instrument', 'equipment', 'implement', 'gear'],
  'n4_k_25': ['case', 'situation', 'occasion', 'circumstance'],
  'n4_k_26': ['export', 'exportation', 'exporting'],
  'n4_k_27': ['import', 'importation', 'importing'],
  'n4_k_28': ['cause', 'origin', 'root', 'source'],
  'n4_k_29': ['result', 'consequence', 'outcome', 'effect'],
  'n4_k_30': ['failure', 'mistake', 'blunder', 'error'],
  'n4_k_31': ['broadcast', 'broadcasting', 'airing', 'transmission'],
  'n4_k_32': ['reply', 'answer', 'response'],
  'n4_k_33': ['reservation', 'appointment', 'booking'],
  'n4_k_34': ['contact', 'communication', 'connection', 'getting in touch'],
  'n4_k_35': ['departure', 'departing', 'leaving', 'starting'],
  'n4_k_36': ['arrival', 'arriving', 'reaching'],
  'n4_k_37': ['use', 'utilization', 'application', 'taking advantage'],
  'n4_k_38': ['discovery', 'finding', 'finding out'],
  'n4_k_39': ['invention', 'inventing'],
  'n4_k_40': ['development', 'growth', 'advancement', 'evolution'],
  'n4_k_41': ['relation', 'connection', 'relationship', 'involvement'],
  'n4_k_42': ['peace of mind', 'relief', 'relieved', 'reassurance'],
  'n4_k_43': ['worry', 'concern', 'anxiousness', 'fearful'],
  'n4_k_44': ['enough', 'sufficient', 'plenty', 'adequately'],
  'n4_k_45': ['suitable', 'proper', 'appropriate', 'fitting', 'adequate'],
  'n4_k_46': ['unusual', 'rare', 'uncommon', 'novel'],
  'n4_k_47': ['detailed', 'accurate', 'specific', 'in detail', 'knowledgeable'],
  'n4_k_48': ['terrible', 'dreadful', 'terrifying', 'scary', 'frightening'],
  'n4_k_49': ['correct', 'right', 'accurate', 'proper', 'true'],
  'n4_k_50': ['kind', 'gentle', 'affectionate', 'tender']
};

const filePath = path.join(__dirname, 'src', 'data', 'questions_n4_kanji.js');
let content = fs.readFileSync(filePath, 'utf-8');

const lines = content.split('\n');
const updatedLines = lines.map(line => {
  const match = line.match(/id:\s*'([^']+)'/);
  if (match) {
    const id = match[1];
    if (synonyms[id]) {
      const englishStrs = synonyms[id].map(s => `'${s.replace(/'/g, "\\'")}'`).join(', ');
      return line.replace(/english:\s*\[[^\]]+\]/, `english: [${englishStrs}]`);
    }
  }
  return line;
});

fs.writeFileSync(filePath, updatedLines.join('\n'), 'utf-8');
console.log('Successfully updated questions_n4_kanji.js with AI augmented synonyms!');
