import fs from 'fs';
import path from 'path';

// Import data
import { n1_kanji_vol1 } from '../frontend/src/data/questions_n1_kanji_vol1.js';
import { n1_context_vocab_v2 } from '../frontend/src/data/questions_n1_context_vocab_v2.js';
import { n1_context_adj } from '../frontend/src/data/questions_n1_context_adj.js';
import { n1_context_verbs } from '../frontend/src/data/questions_n1_context_verbs.js';
import { n1_grammar_dist_v2 } from '../frontend/src/data/questions_n1_grammar_dist_v2.js';
import { n1_syntax_v2 } from '../frontend/src/data/questions_n1_syntax_v2.js';
import { n1_reading_v2 } from '../frontend/src/data/questions_n1_reading_v2.js';

import { listeningTaskData } from '../frontend/src/data/courses/jlpt_n1/listening_task_custom.js';
import { listeningPointData } from '../frontend/src/data/courses/jlpt_n1/listening_point_custom.js';
import { listeningOverviewData } from '../frontend/src/data/courses/jlpt_n1/listening_overview_custom.js';
import { listeningQuickResponseData } from '../frontend/src/data/courses/jlpt_n1/listening_quick_response_custom.js';
import { listeningIntegratedData } from '../frontend/src/data/courses/jlpt_n1/listening_integrated_custom.js';

// Configuration
const CONFIG = {
  vocab: [
    { pool: n1_kanji_vol1, count: 6, type: 'kanji_reading', section: 'VOCABULARY' },
    { pool: n1_context_vocab_v2, count: 7, type: 'context_vocab', section: 'VOCABULARY' },
    { pool: n1_context_adj, count: 6, type: 'context_vocab', section: 'VOCABULARY' },
    { pool: n1_context_verbs, count: 6, type: 'context_vocab', section: 'VOCABULARY' }
  ],
  grammar: [
    { pool: n1_grammar_dist_v2, count: 15, type: 'grammar_distinction', section: 'GRAMMAR' },
    { pool: n1_syntax_v2, count: 5, type: 'syntax', section: 'GRAMMAR' }
  ],
  reading: [
    { pool: n1_reading_v2, count: 26, type: 'reading', section: 'READING' }
  ],
  listening: [
    { pool: listeningTaskData, count: 6, type: 'listening', section: 'LISTENING' },
    { pool: listeningPointData, count: 7, type: 'listening', section: 'LISTENING' },
    { pool: listeningOverviewData, count: 6, type: 'listening', section: 'LISTENING' },
    { pool: listeningQuickResponseData, count: 14, type: 'listening', section: 'LISTENING' },
    { pool: listeningIntegratedData, count: 4, type: 'listening', section: 'LISTENING' }
  ]
};

let allMockQuestions = [];

// Helper to shuffle array
function shuffle(array) {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

// Generate the exam
for (const sectionKey of Object.keys(CONFIG)) {
  const items = CONFIG[sectionKey];
  for (const item of items) {
    const pool = item.pool;
    if (!pool || pool.length < item.count) {
      console.warn(`Warning: Not enough items in pool for ${item.type} in ${item.section}. Needed ${item.count}, got ${pool ? pool.length : 0}`);
    }
    const sampled = shuffle(pool).slice(0, item.count);
    
    // Transform formatting to fit mock format
    const transformed = sampled.map((q, idx) => {
      let mapped = { ...q };
      mapped.examSection = item.section;
      mapped.isMock = true;
      mapped.id = `n1_m1_${item.type}_${Date.now()}_${Math.random().toString(36).substring(7)}`;
      
      // Fix types specifically if they are mapped differently in the app
      if (item.type === 'kanji_reading') mapped.type = 'kanji_reading';
      if (item.type === 'context_vocab') mapped.type = 'context_vocab';
      if (item.type === 'grammar_distinction') mapped.type = 'grammar_distinction';
      if (item.type === 'syntax') mapped.type = 'syntax';
      if (item.type === 'reading') mapped.type = 'reading';
      if (item.type === 'listening') mapped.type = 'listening';
      
      // Ensure reading questions have an answer structure expected by mock test
      if (item.section === 'READING') {
        if (!mapped.answers && mapped.answer) mapped.answers = [mapped.answer];
      }
      
      return mapped;
    });
    
    allMockQuestions = allMockQuestions.concat(transformed);
  }
}

// Write to file
const dataDir = path.join(process.cwd(), 'frontend', 'src', 'data', 'courses', 'jlpt_n1');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const outPath = path.join(dataDir, 'mock_test_no1.js');
const fileContent = `// Auto-generated — N1 Mock Exam No.1
export const n1_mock_no1_pool = ${JSON.stringify(allMockQuestions, null, 2)};
`;

fs.writeFileSync(outPath, fileContent, 'utf-8');
console.log(`🎉 Generated ${allMockQuestions.length} questions and saved to ${outPath}!`);
