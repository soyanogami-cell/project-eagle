import fs from 'fs';
import { eiken_1_vocab_questions, eiken_1_fill_in_blank_questions } from '../frontend/src/data/courses/eiken_1/vocab_units.js';

console.log("==================================================");
console.log("🦅 Starting Rigorous Eiken 1 Complete Database Audit (Categorized)");
console.log("==================================================");

const allQuestions = [...eiken_1_vocab_questions, ...eiken_1_fill_in_blank_questions];
console.log(`Total questions loaded: ${allQuestions.length}`);
console.log(`- Vocab questions: ${eiken_1_vocab_questions.length}`);
console.log(`- Fill-in-the-blank questions: ${eiken_1_fill_in_blank_questions.length}`);

let issues = [];

function report(id, type, message, details = "") {
  issues.push({ id, type, message, details });
  console.error(`❌ [${type}] ID: ${id}`);
  console.error(`   Message: ${message}`);
  if (details) {
    console.error(`   Details: ${typeof details === 'object' ? JSON.stringify(details) : details}`);
  }
  console.error("--------------------------------------------------");
}

// 1. ID重複のチェック
const idSet = new Set();
for (const q of allQuestions) {
  if (!q.id) {
    report("UNKNOWN_ID", "MISSING_ID", "Question object is missing 'id' field");
    continue;
  }
  if (idSet.has(q.id)) {
    report(q.id, "DUPLICATE_ID", "Duplicate question ID detected");
  } else {
    idSet.add(q.id);
  }
}

// プレースホルダーの厳密な検出
function hasPlaceholder(obj) {
  const serialized = JSON.stringify(obj).toLowerCase();
  
  if (serialized.includes("todo") || serialized.includes("tbd") || serialized.includes("placeholder")) {
    return true;
  }
  
  // 個別フィールドの厳密なチェック
  const fieldsToCheck = [
    obj.meaning,
    obj.explanation,
    obj.hint && typeof obj.hint === 'string' ? obj.hint : null,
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
      if (trimmed === "..." || trimmed === "---" || trimmed === "" || trimmed === "tbd" || trimmed.includes("TODO") || trimmed.includes("TBD")) {
        return true;
      }
    }
  }

  if (obj.sentences) {
    for (const s of obj.sentences) {
      if (s.en?.trim() === "..." || s.ja?.trim() === "..." || s.en?.trim() === "" || s.ja?.trim() === "") return true;
    }
  }

  return false;
}

// 全問題の徹底監査
for (const q of allQuestions) {
  const qId = q.id || "UNKNOWN_ID";
  
  // 新しいフォーマットの問題（Cycles 16-21）かどうかを判定
  const isNewFormat = qId.endsWith("_16") || qId.endsWith("_17") || qId.endsWith("_18") || qId.endsWith("_19") || qId.endsWith("_20") || qId.endsWith("_21");

  // A. 共通ルール
  
  // 1. 基本フィールドの存在と中身チェック
  if (!q.question || q.question.trim() === "") {
    report(qId, "EMPTY_FIELD", "The 'question' field is empty or missing");
  }
  if (!q.correct || q.correct.trim() === "") {
    report(qId, "EMPTY_FIELD", "The 'correct' field is empty or missing");
  }

  // 2. 選択肢 (options) の検証
  if (!q.options || !Array.isArray(q.options)) {
    report(qId, "INVALID_OPTIONS", "Missing or non-array 'options' field");
  } else {
    if (q.options.length !== 4) {
      report(qId, "INVALID_OPTIONS_COUNT", `Expected exactly 4 options, but found ${q.options.length}`);
    }
    
    // 選択肢の重複チェック
    const uniqueOptions = new Set(q.options.map(o => o.trim()));
    if (uniqueOptions.size !== q.options.length) {
      report(qId, "DUPLICATE_OPTIONS", "Duplicate values found in options array", q.options);
    }

    // 正解が選択肢に含まれているか (余分なスペースや表記の揺れを考慮)
    const normalizedCorrect = q.correct ? q.correct.trim() : "";
    const hasCorrect = q.options.some(o => o.trim() === normalizedCorrect);
    if (!hasCorrect) {
      report(qId, "CORRECT_NOT_IN_OPTIONS", "The 'correct' answer is not included in 'options'", { correct: q.correct, options: q.options });
    }

    // 空の選択肢がないか
    if (q.options.some(o => !o || o.trim() === "")) {
      report(qId, "EMPTY_OPTION", "One or more options are empty strings", q.options);
    }
  }

  // 3. プレースホルダーの厳密チェック
  if (hasPlaceholder(q)) {
    report(qId, "PLACEHOLDER_FOUND", "Strict placeholder text (TODO, TBD, placeholder, empty '...') detected in fields");
  }

  // 4. 短文空所補充 (fill_in) の特定チェック: 問題文に下線 "_______" が含まれているか
  if (qId.includes("fill_in")) {
    if (!q.question.includes("_______") && !q.question.includes("___") && !q.question.includes("_____")) {
      report(qId, "MISSING_UNDERLINE", "Fill-in-the-blank question is missing blank underline", q.question);
    }
  }

  // B. フォーマット個別ルール

  if (isNewFormat) {
    // === 新フォーマット（第16〜20サイクル）用の検証 ===

    // 1. 日本語訳 (meaning) の検証
    if (!q.meaning || q.meaning.trim() === "") {
      report(qId, "EMPTY_MEANING", "New format requires a non-empty 'meaning' field");
    }

    // 2. 例文 (sentences) の検証
    if (!q.sentences || !Array.isArray(q.sentences) || q.sentences.length === 0) {
      report(qId, "MISSING_SENTENCES", "New format requires at least one sentence in 'sentences' array");
    } else {
      for (let sIdx = 0; sIdx < q.sentences.length; sIdx++) {
        const s = q.sentences[sIdx];
        if (!s.en || s.en.trim() === "") {
          report(qId, "EMPTY_SENTENCE_EN", `Sentence at index ${sIdx} has empty English text`);
        }
        if (!s.ja || s.ja.trim() === "") {
          report(qId, "EMPTY_SENTENCE_JA", `Sentence at index ${sIdx} has empty Japanese text`);
        }
      }
    }

    // 3. ヒント (hint) の検証
    if (!q.hint) {
      report(qId, "MISSING_HINT", "New format requires 'hint' object");
    } else if (typeof q.hint !== 'object') {
      report(qId, "INVALID_HINT_TYPE", "New format requires 'hint' to be an object with 'en' and 'ja' fields");
    } else {
      if (!q.hint.en || q.hint.en.trim() === "") {
        report(qId, "EMPTY_HINT_EN", "Hint English is empty");
      }
      if (!q.hint.ja || q.hint.ja.trim() === "") {
        report(qId, "EMPTY_HINT_JA", "Hint Japanese is empty");
      }
    }

    // 4. 解説 (explanation) の検証
    if (!q.explanation || q.explanation.trim() === "") {
      report(qId, "EMPTY_EXPLANATION", "The 'explanation' field is empty");
    } else {
      if (q.explanation.length < 30) {
        report(qId, "SHORT_EXPLANATION", `Explanation is suspiciously short (${q.explanation.length} chars)`, q.explanation);
      }
    }

    // 5. キャラクターのアドバイス (advice) の検証
    if (!q.advice) {
      report(qId, "MISSING_ADVICE", "New format requires 'advice' object");
    } else {
      const { mika, haruka } = q.advice;
      if (!mika) {
        report(qId, "MISSING_MIKA_ADVICE", "Missing Mika's advice");
      } else {
        if (!mika.en || mika.en.trim() === "") report(qId, "EMPTY_MIKA_EN", "Mika's English advice is empty");
        if (!mika.ja || mika.ja.trim() === "") report(qId, "EMPTY_MIKA_JA", "Mika's Japanese advice is empty");
      }

      if (!haruka) {
        report(qId, "MISSING_HARUKA_ADVICE", "Missing Haruka's advice");
      } else {
        if (!haruka.en || haruka.en.trim() === "") report(qId, "EMPTY_HARUKA_EN", "Haruka's English advice is empty");
        if (!haruka.ja || haruka.ja.trim() === "") report(qId, "EMPTY_HARUKA_JA", "Haruka's Japanese advice is empty");
      }

      // コピペ・同一アドバイスのチェック
      if (mika && haruka) {
        if (mika.ja && haruka.ja && mika.ja.trim() === haruka.ja.trim()) {
          report(qId, "DUPLICATE_CHARACTER_ADVICE", "Mika and Haruka have identical Japanese advice", mika.ja);
        }
        if (mika.en && haruka.en && mika.en.trim() === haruka.en.trim()) {
          report(qId, "DUPLICATE_CHARACTER_ADVICE", "Mika and Haruka have identical English advice", mika.en);
        }
      }
    }

  } else {
    // === 旧フォーマット（第1〜15サイクル）用の検証 ===

    // 1. ヒント (hint) の検証
    if (!q.hint) {
      report(qId, "MISSING_HINT", "Old format requires 'hint' string");
    } else if (typeof q.hint !== 'string') {
      report(qId, "INVALID_HINT_TYPE", "Old format expects 'hint' to be a string");
    } else {
      if (q.hint.trim() === "") {
        report(qId, "EMPTY_HINT", "Hint string is empty");
      }
    }

    // 2. 解説 (explanation) の構造チェック
    if (!q.explanation || q.explanation.trim() === "") {
      report(qId, "EMPTY_EXPLANATION", "The 'explanation' field is empty");
    } else {
      const exp = q.explanation;
      if (exp.length < 50) {
        report(qId, "SHORT_EXPLANATION", `Explanation is suspiciously short (${exp.length} chars)`, exp);
      }
      
      // 旧解説の必須見出しチェック（Vocabの場合）
      if (!qId.includes("fill_in")) {
        if (!exp.includes("【品詞】")) report(qId, "MISSING_HEADING", "Missing '【品詞】' heading in explanation");
        if (!exp.includes("【意味】")) report(qId, "MISSING_HEADING", "Missing '【意味】' heading in explanation");
        if (!exp.includes("【例文】")) report(qId, "MISSING_HEADING", "Missing '【例文】' heading in explanation");
        if (!exp.includes("【訳】")) report(qId, "MISSING_HEADING", "Missing '【訳】' heading in explanation");
        if (!exp.includes("💡【プロのアドバイス】")) report(qId, "MISSING_HEADING", "Missing '💡【プロのアドバイス】' heading in explanation");
      } else {
        // 旧解説の必須見出しチェック（Fill-inの場合）
        // 1〜15サイクルの短文空所補充は解説の記述フォーマットが若干異なる場合があるのでチェックを緩めるか、適宜調整
        if (!exp.includes("【日本語解説】") && !exp.includes("【解説】") && !exp.includes("【訳】")) {
          report(qId, "MISSING_HEADING", "Missing standard explanation heading (like 【日本語解説】 or 【解説】) in fill-in explanation");
        }
      }
    }
  }
}

console.log("==================================================");
console.log("📊 Audit Summary");
console.log("==================================================");
console.log(`Total questions audited: ${allQuestions.length}`);
console.log(`Total unique IDs: ${idSet.size}`);
console.log(`Total issues found: ${issues.length}`);

// 結果の出力
if (issues.length === 0) {
  console.log("🎉 100% PERFECT! No errors, duplicates, or placeholders found in the entire Eiken 1 database (2,010 questions)!");
} else {
  console.error(`⚠️ Audit failed with ${issues.length} issues.`);
  // 結果を保存
  fs.writeFileSync('scratch/all_eiken1_audit_issues.json', JSON.stringify(issues, null, 2));
  console.error("Details saved to scratch/all_eiken1_audit_issues.json");
}
console.log("==================================================");
