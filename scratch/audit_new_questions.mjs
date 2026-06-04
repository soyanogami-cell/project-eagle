import fs from 'fs';
import { eiken_1_vocab_questions, eiken_1_fill_in_blank_questions } from '../frontend/src/data/courses/eiken_1/vocab_units.js';

console.log("=== Launching Deep Quality Audit on Eiken 1 Target Cycles (16-20) ===");

const allQuestions = [...eiken_1_vocab_questions, ...eiken_1_fill_in_blank_questions];
// 拡張された第16〜20サイクルの問題のみにフィルタリング
const targetQuestions = allQuestions.filter(q => {
  if (!q.id) return false;
  return q.id.endsWith("_16") || q.id.endsWith("_17") || q.id.endsWith("_18") || q.id.endsWith("_19") || q.id.endsWith("_20");
});

console.log(`Total target questions (Cycles 16-20): ${targetQuestions.length}`);

let issuesCount = 0;

function reportIssue(questionId, type, message, details = "") {
  issuesCount++;
  console.error(`❌ [ISSUE #${issuesCount}][ID: ${questionId}][TYPE: ${type}]`);
  console.error(`   Message: ${message}`);
  if (details) {
    console.error(`   Details: ${JSON.stringify(details)}`);
  }
  console.error("--------------------------------------------------");
}

// プレースホルダーの厳密な検出
function hasPlaceholder(obj) {
  const serialized = JSON.stringify(obj).toLowerCase();
  
  if (serialized.includes("todo") || serialized.includes("tbd") || serialized.includes("placeholder")) {
    return true;
  }
  
  const fieldsToCheck = [
    obj.meaning,
    obj.explanation,
    obj.hint?.en,
    obj.hint?.ja,
    obj.advice?.mika?.en,
    obj.advice?.mika?.ja,
    obj.advice?.haruka?.en,
    obj.advice?.haruka?.ja
  ];

  for (const field of fieldsToCheck) {
    if (field) {
      const trimmed = field.trim();
      if (trimmed === "..." || trimmed === "---" || trimmed === "" || trimmed === "tbd") {
        return true;
      }
    }
  }

  if (obj.sentences) {
    for (const s of obj.sentences) {
      if (s.en?.trim() === "..." || s.ja?.trim() === "...") return true;
    }
  }

  return false;
}

// 監査の実行
for (let idx = 0; idx < targetQuestions.length; idx++) {
  const q = targetQuestions[idx];
  const qId = q.id;

  // 1. 基本的なフィールド存在チェック
  if (!q.id) reportIssue(qId, "MISSING_FIELD", "Missing 'id' field");
  if (!q.question) reportIssue(qId, "MISSING_FIELD", "Missing 'question' field");
  if (!q.correct) reportIssue(qId, "MISSING_FIELD", "Missing 'correct' field");
  if (!q.options || !Array.isArray(q.options)) {
    reportIssue(qId, "MISSING_FIELD", "Missing or invalid 'options' field");
    continue;
  }

  // 2. プレースホルダーの検出 (厳密チェック)
  if (hasPlaceholder(q)) {
    reportIssue(qId, "PLACEHOLDER_FOUND", "Strict placeholder text like 'TODO', 'TBD', or empty '...' detected in question object fields");
  }

  // 3. 選択肢 (options) の検証
  if (q.options.length !== 4) {
    reportIssue(qId, "INVALID_OPTIONS_COUNT", `Expected exactly 4 options, but found ${q.options.length}`);
  }

  // 選択肢の重複チェック
  const uniqueOptions = new Set(q.options);
  if (uniqueOptions.size !== q.options.length) {
    reportIssue(qId, "DUPLICATE_OPTIONS", "Duplicate values found in options array", q.options);
  }

  // 正解が選択肢に含まれているか
  if (!q.options.includes(q.correct)) {
    reportIssue(qId, "CORRECT_NOT_IN_OPTIONS", "The 'correct' answer is not included in 'options'", { correct: q.correct, options: q.options });
  }

  // 4. 日本語訳・解説の検証
  if (!q.meaning || q.meaning.trim() === "") {
    reportIssue(qId, "EMPTY_MEANING", "The 'meaning' field is empty");
  }

  // 例文 (sentences) の検証
  if (!q.sentences || !Array.isArray(q.sentences) || q.sentences.length === 0) {
    reportIssue(qId, "MISSING_SENTENCES", "Missing or empty 'sentences' array");
  } else {
    for (let sIdx = 0; sIdx < q.sentences.length; sIdx++) {
      const s = q.sentences[sIdx];
      if (!s.en || s.en.trim() === "") reportIssue(qId, "EMPTY_SENTENCE_EN", `Sentence at index ${sIdx} has empty English text`);
      if (!s.ja || s.ja.trim() === "") reportIssue(qId, "EMPTY_SENTENCE_JA", `Sentence at index ${sIdx} has empty Japanese text`);
    }
  }

  // ヒント (hint) の検証
  if (!q.hint) {
    reportIssue(qId, "MISSING_HINT", "Missing 'hint' object");
  } else {
    if (!q.hint.en || q.hint.en.trim() === "") reportIssue(qId, "EMPTY_HINT_EN", "Hint English is empty");
    if (!q.hint.ja || q.hint.ja.trim() === "") reportIssue(qId, "EMPTY_HINT_JA", "Hint Japanese is empty");
  }

  // 解説 (explanation) の検証
  if (!q.explanation || q.explanation.trim() === "") {
    reportIssue(qId, "EMPTY_EXPLANATION", "The 'explanation' field is empty");
  } else if (q.explanation.length < 30) {
    reportIssue(qId, "SHORT_EXPLANATION", `Explanation is suspiciously short (${q.explanation.length} chars)`, q.explanation);
  }

  // 5. キャラクターのアドバイス (advice) の検証
  if (!q.advice) {
    reportIssue(qId, "MISSING_ADVICE", "Missing 'advice' object");
  } else {
    const { mika, haruka } = q.advice;
    if (!mika) reportIssue(qId, "MISSING_MIKA_ADVICE", "Missing Mika's advice");
    else {
      if (!mika.en || mika.en.trim() === "") reportIssue(qId, "EMPTY_MIKA_EN", "Mika's English advice is empty");
      if (!mika.ja || mika.ja.trim() === "") reportIssue(qId, "EMPTY_MIKA_JA", "Mika's Japanese advice is empty");
    }

    if (!haruka) reportIssue(qId, "MISSING_HARUKA_ADVICE", "Missing Haruka's advice");
    else {
      if (!haruka.en || haruka.en.trim() === "") reportIssue(qId, "EMPTY_HARUKA_EN", "Haruka's English advice is empty");
      if (!haruka.ja || haruka.ja.trim() === "") reportIssue(qId, "EMPTY_HARUKA_JA", "Haruka's Japanese advice is empty");
    }

    // コピペ・同一アドバイスのチェック (Mika と Haruka が同じ内容を言っているのは悪解説)
    if (mika && haruka) {
      if (mika.ja === haruka.ja) {
        reportIssue(qId, "DUPLICATE_CHARACTER_ADVICE", "Mika and Haruka have identical Japanese advice");
      }
      if (mika.en === haruka.en) {
        reportIssue(qId, "DUPLICATE_CHARACTER_ADVICE", "Mika and Haruka have identical English advice");
      }
    }
  }

  // 6. 短文空所補充 (fill_in) の特定チェック: 問題文に下線 "_______" が含まれているか
  if (q.id.includes("fill_in")) {
    if (!q.question.includes("_______") && !q.question.includes("___")) {
      reportIssue(qId, "MISSING_UNDERLINE", "Fill-in-the-blank question is missing blank underline (e.g. '_______')", q.question);
    }
  }
}

console.log("==================================================");
if (issuesCount === 0) {
  console.log(`🎉 TARGET CYCLES AUDIT PASSED! All ${targetQuestions.length} questions in Cycles 16-20 are 100% PERFECT and free of bad content!`);
} else {
  console.error(`⚠️ Found ${issuesCount} quality issues. Please review and fix them to avoid bad questions.`);
}
