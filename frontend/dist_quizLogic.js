"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getTargetText = exports.generateDynamicQuizSession = exports.generateChoicesHelper = exports.checkAnswerCore = void 0;
var _textUtils = require("./dist_textUtils.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
const checkAnswerCore = function (input, q, category) {
  var _rejectedSynonyms$act;
  let rejectedSynonyms = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
  // Dynamically deduce the true direction if explicitly missing (JP_TO_EN mode means answering in English, i.e., ja-to-en)
  const qDirection = q.direction || (q.mode === 'JP_TO_EN' ? 'ja-to-en' : 'en-to-ja');
  const processedInput = qDirection === 'ja-to-en' ? (0, _textUtils.cleanInputForEval)(input) : (0, _textUtils.cleanInputForEval)((0, _textUtils.convertToHiragana)(input)).replace(/n$/i, 'ん');
  const actualId = q.baseQuestionId || q.id;
  const blacklistedReason = rejectedSynonyms === null || rejectedSynonyms === void 0 || (_rejectedSynonyms$act = rejectedSynonyms[actualId]) === null || _rejectedSynonyms$act === void 0 || (_rejectedSynonyms$act = _rejectedSynonyms$act[qDirection]) === null || _rejectedSynonyms$act === void 0 ? void 0 : _rejectedSynonyms$act[processedInput];
  if (blacklistedReason) {
    let fallbackTarget = Array.isArray(q.english) ? q.english[0] : q.english || '';
    if (qDirection !== 'ja-to-en') {
      fallbackTarget = Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana || '';
    }
    return {
      isCorrect: false,
      correctText: fallbackTarget,
      isAdminRejected: true,
      adminReason: blacklistedReason
    };
  }

  // --- Choice-based Exam Questions (Eiken, JLPT Mock, etc.) ---
  // For questions with pre-defined options and a correct answer (e.g., type: "word"),
  // the user's input is always one of the options verbatim.
  // We MUST compare directly without hiragana conversion to avoid garbling English answers.
  if (q.correct && q.options) {
    const isCorrect = (0, _textUtils.cleanInputForEval)(q.correct) === (0, _textUtils.cleanInputForEval)(input);
    return {
      isCorrect,
      correctText: q.correct,
      sim: isCorrect ? 1 : 0
    };
  }
  if (q.answer && q.choices) {
    const isCorrect = (0, _textUtils.cleanInputForEval)(q.answer) === (0, _textUtils.cleanInputForEval)(input);
    return {
      isCorrect,
      correctText: q.answer,
      sim: isCorrect ? 1 : 0
    };
  }

  // --- New N3 Format Shortcut Validation ---
  if (q.correct) {
    const isCorrect = (0, _textUtils.cleanInputForEval)(q.correct) === processedInput;
    if (isCorrect) return {
      isCorrect: true,
      correctText: q.correct,
      sim: 1
    };
    // Do NOT early-return false here. Allow it to fall through so robust synonym checks can evaluate alternative correct answers!
  }
  if (q.type === 'kana' || q.type === 'kana_word') {
    const cInput = (0, _textUtils.cleanInputForEval)(input);
    const cInputHira = (0, _textUtils.cleanInputForEval)((0, _textUtils.convertToHiragana)(input));
    const isCorrect = cInput === (0, _textUtils.cleanInputForEval)(q.english) || q.japanese && cInput === (0, _textUtils.cleanInputForEval)(q.japanese) || q.japanese && cInputHira === (0, _textUtils.cleanInputForEval)((0, _textUtils.convertToHiragana)(q.japanese)) || q.katakana && cInput === (0, _textUtils.cleanInputForEval)(q.katakana) || q.hiragana && cInput === (0, _textUtils.cleanInputForEval)(q.hiragana);
    return {
      isCorrect,
      correctText: q.english,
      sim: isCorrect ? 1 : 0
    };
  }
  if (q.type === 'syntax') {
    let possibleAnswers = q.answers ? [...q.answers] : [];

    // Dynamic Star Coordinate Alignment (Source of Truth Override)
    let starIdx = -1;
    if (q.display && q.choices) {
      const slotsMarker = q.display.match(/(＿＿|★)/g) || [];
      starIdx = slotsMarker.findIndex(s => s.includes('★'));
      if (starIdx > -1 && q.choices[starIdx]) {
        possibleAnswers = [q.choices[starIdx], ...possibleAnswers];
      }
    }
    if (q.direction === 'ja-to-en' && q.synonyms_ja_to_en) possibleAnswers.push(...q.synonyms_ja_to_en);else if (q.direction === 'en-to-ja' && q.synonyms_en_to_ja) possibleAnswers.push(...q.synonyms_en_to_ja);
    if (q.synonyms) possibleAnswers.push(...q.synonyms);
    const isCorrect = possibleAnswers.some(a => {
      let targetStr = a;
      if (Array.isArray(a)) {
        targetStr = starIdx > -1 && starIdx < a.length ? a[starIdx] : a[0];
      }
      if (targetStr == null) return false;
      if (Array.isArray(targetStr)) targetStr = targetStr[0]; // Extra deep safety
      if (typeof targetStr !== 'string') targetStr = String(targetStr);
      let cleanTarget = (0, _textUtils.cleanInputForEval)(targetStr);
      if (qDirection !== 'ja-to-en') {
        // Ensure target is also converted to Hiragana for valid comparison against processedInput
        cleanTarget = (0, _textUtils.cleanInputForEval)((0, _textUtils.convertToHiragana)(targetStr)).replace(/n$/i, 'ん');
      }
      return cleanTarget === processedInput;
    });
    if (!isCorrect && q.common_mistakes) {
      const match = Object.keys(q.common_mistakes).find(k => (0, _textUtils.cleanInputForEval)(k) === processedInput);
      if (match) return {
        isCorrect: false,
        correctText: null,
        customMessage: q.common_mistakes[match]
      };
    }
    return {
      isCorrect,
      correctText: null
    };
  }
  if (category === 'conjugations' || ['particle', 'reading', 'sentence', 'greeting', 'counter', 'conjugation', 'conjugations', 'context_vocab', 'grammar_distinction', 'listening', 'listening_task', 'listening_point', 'listening_expression', 'listening_quick'].includes(q.type)) {
    const kanjiArr = Array.isArray(q.kanji) ? q.kanji : q.kanji ? [q.kanji] : [];
    const hiraganaArr = Array.isArray(q.hiragana) ? q.hiragana : q.hiragana ? [q.hiragana] : [];
    const englishArr = Array.isArray(q.english) ? q.english : q.english ? [q.english] : [];
    let possibleAnswers = qDirection === 'ja-to-en' ? [...englishArr] : q.answers || [...kanjiArr, ...hiraganaArr];
    if (qDirection === 'ja-to-en' && q.synonyms_ja_to_en) possibleAnswers.push(...q.synonyms_ja_to_en);else if (qDirection === 'en-to-ja' && q.synonyms_en_to_ja) possibleAnswers.push(...q.synonyms_en_to_ja);
    if (q.synonyms) possibleAnswers = [...possibleAnswers, ...q.synonyms];
    if (q.choices && q.correctAnswerIndex !== undefined) possibleAnswers = [q.choices[Number(q.correctAnswerIndex)], ...possibleAnswers];
    if (q.correctAnswer) possibleAnswers = [q.correctAnswer, ...possibleAnswers];
    if (q.answer) possibleAnswers = [q.answer, ...possibleAnswers];
    // For choice-based reading questions, use direct comparison without convertToHiragana
    // to prevent ASCII letters (e.g. SNS, DVD) from being corrupted into hiragana
    const compareInput = q.type === 'reading' ? (0, _textUtils.cleanInputForEval)(input) : processedInput;
    const isCorrect = possibleAnswers.some(a => (0, _textUtils.cleanInputForEval)(a) === compareInput);
    const correctText = possibleAnswers[0] || '';
    if (!isCorrect && q.common_mistakes) {
      const match = Object.keys(q.common_mistakes).find(k => (0, _textUtils.cleanInputForEval)(k) === compareInput);
      if (match) return {
        isCorrect: false,
        correctText,
        customMessage: q.common_mistakes[match]
      };
    }
    return {
      isCorrect,
      correctText
    };
  }
  if (q.type === 'kanji_reading') {
    let possibleAnswers = Array.isArray(q.hiragana) ? [...q.hiragana] : q.hiragana ? [q.hiragana] : [];
    if (q.answer && !possibleAnswers.includes(q.answer)) possibleAnswers.push(q.answer);
    const isCorrect = possibleAnswers.some(a => (0, _textUtils.cleanInputForEval)(a) === processedInput);
    const correctText = possibleAnswers[0] || '';
    return {
      isCorrect,
      correctText
    };
  }
  if (q.type === 'kanji' && q.mode === 'EN_TO_JP') {
    let possibleAnswers = q.hiragana || [];
    if (q.kanji) possibleAnswers = [...(Array.isArray(q.kanji) ? q.kanji : [q.kanji]), ...possibleAnswers];
    if (qDirection === 'ja-to-en' && q.synonyms_ja_to_en) possibleAnswers.push(...q.synonyms_ja_to_en);else if (qDirection === 'en-to-ja' && q.synonyms_en_to_ja) possibleAnswers.push(...q.synonyms_en_to_ja);
    if (q.synonyms) possibleAnswers = [...possibleAnswers, ...q.synonyms];
    if (q.correctAnswer) possibleAnswers = [q.correctAnswer, ...possibleAnswers];
    const isCorrect = possibleAnswers.some(a => (0, _textUtils.cleanInputForEval)(a) === processedInput);
    const correctText = possibleAnswers[0] || '';
    if (!isCorrect && q.common_mistakes) {
      const match = Object.keys(q.common_mistakes).find(k => (0, _textUtils.cleanInputForEval)(k) === processedInput);
      if (match) return {
        isCorrect: false,
        correctText,
        customMessage: q.common_mistakes[match]
      };
    }
    return {
      isCorrect,
      correctText
    };
  }
  let possible = q.answers ? [...q.answers] : q.mode === 'JP_TO_EN' || q.examMode === 'LISTENING' ? Array.isArray(q.english) ? q.english : [q.english] : [...(q.kanji || []), ...(q.hiragana || [])];
  if (qDirection === 'ja-to-en' && q.synonyms_ja_to_en) possible.push(...q.synonyms_ja_to_en);else if (qDirection === 'en-to-ja' && q.synonyms_en_to_ja) possible.push(...q.synonyms_en_to_ja);
  if (q.synonyms) possible = [...possible, ...q.synonyms];
  if (q.correctAnswer) possible = [q.correctAnswer, ...possible];
  if (q.answer) possible = [q.answer, ...possible];
  let max = 0;
  const stripArticlesAndTo = str => (0, _textUtils.normalizeEagle)(str).replace(/^(to\s+|a\s+|an\s+|the\s+)/i, '');
  possible.forEach(p => {
    const s = (0, _textUtils.calcSim)(input, p);
    if (s > max) max = s;
    if ((0, _textUtils.cleanInputForEval)(p) === processedInput) max = 1;

    // Secondary forgive check for English verbs/nouns starting with "to ", "a ", "the "
    const s2 = (0, _textUtils.calcSim)(stripArticlesAndTo(input), stripArticlesAndTo(p));
    if (s2 > max) max = s2;
    if ((0, _textUtils.cleanInputForEval)(stripArticlesAndTo(p)) === (0, _textUtils.cleanInputForEval)(stripArticlesAndTo(input))) max = 1; // Direct english equality without forced hiragana conversion
  });
  const isCorrect = max >= 0.8;
  const correctText = possible[0] || '';
  if (!isCorrect && q.common_mistakes) {
    // Here we are comparing the original english text input directly against the keys of common_mistakes
    const match = Object.keys(q.common_mistakes).find(k => (0, _textUtils.cleanInputForEval)(k) === (0, _textUtils.cleanInputForEval)(input));
    if (match) return {
      isCorrect: false,
      correctText,
      sim: max,
      customMessage: q.common_mistakes[match]
    };
  }
  return {
    isCorrect,
    correctText,
    sim: max
  };
};
exports.checkAnswerCore = checkAnswerCore;
const getTargetText = (q, modeOverride) => {
  const targetMode = modeOverride || q.mode;
  if (q.choices && q.correctAnswerIndex !== undefined) return q.choices[Number(q.correctAnswerIndex)];
  if (q.correctAnswer) return q.correctAnswer;
  if (q.answer) return q.answer;
  if (q.type === 'syntax') {
    if (q.display && q.choices) {
      const slotsMarker = q.display.match(/(＿＿|★)/g) || [];
      const starIdx = slotsMarker.findIndex(s => s.includes('★'));
      if (starIdx > -1 && q.choices[starIdx]) return q.choices[starIdx];
    }
    return q.answers[0];
  }
  if (q.type === 'kana' || q.type === 'kana_word') return q.english;
  if (['grammar', 'particle', 'reading', 'sentence', 'greeting', 'counter', 'context_vocab', 'grammar_distinction', 'listening'].includes(q.type) && q.answers) return q.answers[0];
  if (q.type === 'kanji' || q.type === 'kanji_reading') {
    if (targetMode === 'JP_TO_EN') return Array.isArray(q.english) ? q.english[0] : q.english;
    return Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana;
  }
  if (q.direction === 'ja-to-en') return Array.isArray(q.english) ? q.english[0] : q.english;
  if (q.direction === 'en-to-ja') {
    const fallbackJa = Array.isArray(q.kanji) ? q.kanji[0] : Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana;
    if (fallbackJa) return fallbackJa;
  }
  if (targetMode === 'JP_TO_EN') return Array.isArray(q.english) ? q.english[0] : q.english;
  let baseTarget = Array.isArray(q.kanji) ? q.kanji[0] : q.kanji;
  if (!baseTarget) {
    baseTarget = Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana;
  }
  if (!baseTarget && q.options && q.options.length > 0) return q.options[0];
  return baseTarget || '';
};
exports.getTargetText = getTargetText;
const seededShuffle = (array, seedStr) => {
  if (!seedStr) return [...array];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = seedStr.charCodeAt(i) + ((seed << 5) - seed);
  }
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const random = Math.abs(Math.sin(seed++) * 10000);
    const j = Math.floor(random % (i + 1));
    var _ref = [result[j], result[i]];
    result[i] = _ref[0];
    result[j] = _ref[1];
  }
  return result;
};
const generateChoicesHelper = function (q, mode, pool) {
  let memoryHP = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 100;
  if (q.choices) {
    if (q.correctAnswerIndex !== undefined) return [...q.choices];
    // Mock exam: apply seeded shuffle to pseudo-randomize uniformly for all users,
    // EXCEPT for listening questions which are pre-aligned to audio numbers.
    if (q.examSection) {
      const isListening = q.examSection === 'LISTENING' || q.type === 'listening' || q.type && q.type.startsWith('listening_');
      if (isListening) return [...q.choices];
      return seededShuffle(q.choices, q.id);
    }
    return [...q.choices].sort(() => 0.5 - Math.random());
  }
  if (q.options) {
    const isSequentialNumbers = (q.options.length === 4 || q.options.length === 3) && q.options.every((opt, i) => opt === String(i + 1));
    const isOverview = q.subCategory === 'overview';
    const isListening = q.type === 'listening' || q.type === 'listening_image_parent' || q.type === 'listening_quick_response';
    return isSequentialNumbers || isOverview || isListening ? [...q.options] : [...q.options].sort(() => 0.5 - Math.random());
  }
  const correct = getTargetText(q, mode);
  if (q.wrong_answers && q.wrong_answers.length > 0) {
    return [correct, ...q.wrong_answers.slice(0, 3)].sort(() => 0.5 - Math.random());
  }
  let wrongPool = pool.filter(x => x.id !== q.id && x.type === q.type);
  if (wrongPool.length < 3) wrongPool = pool.filter(x => x.id !== q.id);
  let wrongs = [];

  // Adaptive Distractors Logic (Memory HP based)
  if (memoryHP >= 40 && memoryHP < 60) {
    // Level A: Confusing Distractors (Same first character or same length)
    const correctFirstChar = correct ? correct.charAt(0) : '';
    const correctLength = correct ? correct.length : 0;

    // Filter pool based on similarity
    let similarPool = wrongPool.filter(w => {
      const t = getTargetText(_objectSpread(_objectSpread({}, w), {}, {
        mode: q.mode,
        direction: q.direction
      }), mode);
      if (!t) return false;
      return t.charAt(0) === correctFirstChar || t.length === correctLength;
    });
    similarPool = similarPool.sort(() => 0.5 - Math.random());
    for (let w of similarPool) {
      let t = getTargetText(_objectSpread(_objectSpread({}, w), {}, {
        mode: q.mode,
        direction: q.direction
      }), mode);
      if (t !== correct && !wrongs.includes(t) && t !== undefined) wrongs.push(t);
      if (wrongs.length >= 3) break;
    }
  }

  // Level B or Fill remaining slots (Random Distractors)
  if (wrongs.length < 3) {
    wrongPool = wrongPool.sort(() => 0.5 - Math.random());
    for (let w of wrongPool) {
      let t = getTargetText(_objectSpread(_objectSpread({}, w), {}, {
        mode: q.mode,
        direction: q.direction
      }), mode);
      if (t !== correct && !wrongs.includes(t) && t !== undefined) wrongs.push(t);
      if (wrongs.length >= 3) break;
    }
  }
  return [correct, ...wrongs].sort(() => 0.5 - Math.random());
};

// ==========================================
// Dynamic Quiz Generation
// ==========================================
exports.generateChoicesHelper = generateChoicesHelper;
const generateDynamicQuizSession = (pool, targetTag, count) => {
  if (!pool || !Array.isArray(pool)) return [];

  // 1. Filter by target tag
  const filteredPool = pool.filter(q => q.tags && q.tags.includes(targetTag));

  // 2. Shuffle entire filtered pool using Fisher-Yates (or simple sort for now)
  const shuffledPool = [...filteredPool].sort(() => 0.5 - Math.random());

  // 3. Slice to desired count
  const sessionQuestions = shuffledPool.slice(0, count);
  return sessionQuestions;
};
exports.generateDynamicQuizSession = generateDynamicQuizSession;