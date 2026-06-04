import fs from 'fs';
import { eiken_1_vocab_questions, eiken_1_fill_in_blank_questions, eiken_1_all_questions } from '../frontend/src/data/courses/eiken_1/vocab_units.js';

const filePath = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/courses/eiken_1/vocab_units.js';

console.log("=== Automatic Correct Mismatch Fixer ===");

const mismatchMap = {
  "eiken_1_vocab_acquiesce_21": "黙認する、不本意ながら従う",
  "eiken_1_vocab_fastidious_21": "細心の注意を払う、こだわりが強い、気難しい",
  "eiken_1_vocab_garrulous_21": "おしゃべりな、饒舌な、言葉数の多い",
  "eiken_1_vocab_iconoclast_21": "伝統破壊者、反伝統主義者、異端児",
  "eiken_1_vocab_laconic_21": "簡潔な、言葉数の少ない、寡黙な",
  "eiken_1_vocab_obfuscate_21": "〜を曖昧にする、混乱させる、分かりにくくする",
  "eiken_1_vocab_palliating_21": "〜を一時的に和らげる、軽減する、緩和する",
  "eiken_1_vocab_querulous_21": "不満だらけの、愚痴っぽい、不平を言う",
  "eiken_1_vocab_recalcitrant_21": "反抗的な、頑強な、言うことを聞かない",
  "eiken_1_vocab_sycophant_21": "お世辞屋、へつらう者、ごますり",
  "eiken_1_vocab_taciturn_21": "寡黙な、無口な、口が重い",
  "eiken_1_vocab_ubiquitous_21": "至る所にある、偏在する、どこにでも存在する",
  "eiken_1_vocab_vacillate_21": "〜の間で迷う、躊躇する、揺れ動く",
  "eiken_1_vocab_xenophobic_21": "外国人嫌いの、排他的な、他国嫌いの",
  "eiken_1_vocab_give_rise_to_21": "〜を引き起こす、〜の原因となる、〜を生む",
  "eiken_1_vocab_lay_foundation_for_21": "〜の基礎を築く、土台を作る",
  "eiken_1_vocab_pave_the_way_for_21": "〜の道を開く、〜を容易にする、〜の基盤を作る",
  "eiken_1_vocab_shed_light_on_21": "〜を明らかにする、〜解明の手がかりを与える",
  "eiken_1_vocab_add_insult_to_injury_21": "（悪い状況に）さらに追い打ちをかける、さらに状況を悪化させる"
};

let fixedCount = 0;

for (const q of eiken_1_vocab_questions) {
  if (mismatchMap[q.id]) {
    const original = q.correct;
    q.correct = mismatchMap[q.id];
    console.log(`[FIXED] ID: ${q.id} | Correct: "${original}" -> "${q.correct}"`);
    fixedCount++;
  }
}

const cleanAllQuestions = [...eiken_1_vocab_questions, ...eiken_1_fill_in_blank_questions];

const newFileContent = `export const eiken_1_vocab_questions = ${JSON.stringify(eiken_1_vocab_questions, null, 4)};

export const eiken_1_fill_in_blank_questions = ${JSON.stringify(eiken_1_fill_in_blank_questions, null, 4)};

export const eiken_1_all_questions = ${JSON.stringify(cleanAllQuestions, null, 4)};
`;

fs.writeFileSync(filePath, newFileContent, 'utf8');
console.log(`✅ Successfully fixed ${fixedCount} option mismatch issues!`);
