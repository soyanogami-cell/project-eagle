"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.stripTags = exports.renderSyntaxExplanation = exports.renderGrammarColoredText = exports.normalizeEagle = exports.getTargetText = exports.getSyntaxCorrectSentence = exports.getEncyclopediaText = exports.getDisplayText = exports.formatWithFurigana = exports.convertToHiragana = exports.cleanInputForEval = exports.calcSim = exports.ROMAJI_MAP = void 0;
var _react = _interopRequireDefault(require("react"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const ROMAJI_MAP = exports.ROMAJI_MAP = {
  'kya': 'きゃ',
  'kyu': 'きゅ',
  'kyo': 'きょ',
  'sha': 'しゃ',
  'shu': 'しゅ',
  'sho': 'しょ',
  'sya': 'しゃ',
  'syu': 'しゅ',
  'syo': 'しょ',
  'cha': 'ちゃ',
  'chu': 'ちゅ',
  'cho': 'ちょ',
  'tya': 'ちゃ',
  'tyu': 'ちゅ',
  'tyo': 'ちょ',
  'nya': 'にゃ',
  'nyu': 'にゅ',
  'nyo': 'にょ',
  'hya': 'ひゃ',
  'hyu': 'ひゅ',
  'hyo': 'ひょ',
  'mya': 'みゃ',
  'myu': 'みゅ',
  'myo': 'みょ',
  'rya': 'りゃ',
  'ryu': 'りゅ',
  'ryo': 'りょ',
  'gya': 'ぎゃ',
  'gyu': 'ぎゅ',
  'gyo': 'ぎょ',
  'jya': 'じゃ',
  'jyu': 'じゅ',
  'jyo': 'じょ',
  'ja': 'じゃ',
  'ju': 'じゅ',
  'jo': 'じょ',
  'bya': 'びゃ',
  'byu': 'びゅ',
  'byo': 'びょ',
  'pya': 'ぴゃ',
  'pyu': 'ぴゅ',
  'pyo': 'ぴょ',
  'shi': 'し',
  'si': 'し',
  'chi': 'ち',
  'ti': 'ち',
  'tsu': 'つ',
  'tu': 'つ',
  'fu': 'ふ',
  'hu': 'ふ',
  'ji': 'じ',
  'zi': 'じ',
  'ka': 'か',
  'ki': 'き',
  'ku': 'く',
  'ke': 'け',
  'ko': 'こ',
  'sa': 'さ',
  'su': 'す',
  'se': 'せ',
  'so': 'そ',
  'ta': 'た',
  'te': 'て',
  'to': 'と',
  'na': 'な',
  'ni': 'に',
  'nu': 'ぬ',
  'ne': 'ね',
  'no': 'の',
  'ha': 'は',
  'hi': 'ひ',
  'he': 'へ',
  'ho': 'ほ',
  'ma': 'ま',
  'mi': 'み',
  'mu': 'む',
  'me': 'め',
  'mo': 'も',
  'ya': 'や',
  'yu': 'ゆ',
  'yo': 'よ',
  'ra': 'ら',
  'ri': 'り',
  'ru': 'る',
  're': 'れ',
  'ro': 'ろ',
  'wa': 'わ',
  'wo': 'を',
  'ga': 'が',
  'gi': 'ぎ',
  'gu': 'ぐ',
  'ge': 'げ',
  'go': 'ご',
  'za': 'ざ',
  'zu': 'ず',
  'ze': 'ぜ',
  'zo': 'ぞ',
  'da': 'だ',
  'di': 'ぢ',
  'du': 'づ',
  'de': 'で',
  'do': 'ど',
  'ba': 'ば',
  'bi': 'び',
  'bu': 'ぶ',
  'be': 'べ',
  'bo': 'ぼ',
  'pa': 'ぱ',
  'pi': 'ぴ',
  'pu': 'ぷ',
  'pe': 'ぺ',
  'po': 'ぽ',
  'a': 'あ',
  'i': 'い',
  'u': 'う',
  'e': 'え',
  'o': 'お',
  '-': 'ー'
};
const convertToHiragana = text => {
  let result = text.toLowerCase().replace(/n(?=[bcdfghjklmpqrstvwz])/g, 'ん').replace(/nn/g, 'ん').replace(/([bcdfghjklmpqrstvwxyz])\1/g, 'っ$1');
  const keys = Object.keys(ROMAJI_MAP).sort((a, b) => b.length - a.length);
  for (let key of keys) result = result.split(key).join(ROMAJI_MAP[key]);
  return result;
};
exports.convertToHiragana = convertToHiragana;
const normalizeEagle = t => {
  if (!t) return "";
  let s = t.replace(/[Ａ-Ｚａ-ｚ０-９]/g, m => String.fromCharCode(m.charCodeAt(0) - 0xFEE0)).toLowerCase().replace(/[‘’'′]/g, "'").replace(/[.,!?""。、]/g, "");
  const regs = {
    "won't": "will not",
    "can't": "can not",
    "don't": "do not",
    "isn't": "is not",
    "aren't": "are not",
    "it's": "it is"
  };
  for (let key in regs) s = s.replace(new RegExp("\\b".concat(key, "\\b"), 'g'), regs[key]);
  return s.trim();
};
exports.normalizeEagle = normalizeEagle;
const cleanInputForEval = str => normalizeEagle(str).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\([^)]+\)/g, '').replace(/\s+/g, '').replace(/[\u30a1-\u30f6]/g, m => String.fromCharCode(m.charCodeAt(0) - 0x60));
exports.cleanInputForEval = cleanInputForEval;
const stripTags = str => {
  if (!str || typeof str !== 'string') return str;
  return str.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\([^)]+\)/g, '');
};
exports.stripTags = stripTags;
const calcSim = (a, b) => {
  const getV = t => {
    const v = {};
    normalizeEagle(t).split(/\s+/).forEach(tok => {
      if (tok) v[tok] = (v[tok] || 0) + 1;
    });
    return v;
  };
  const vA = getV(a),
    vB = getV(b);
  const common = Object.keys(vA).filter(k => vB[k]);
  let dot = 0;
  common.forEach(k => dot += vA[k] * vB[k]);
  const mag = v => Math.sqrt(Object.values(v).reduce((s, val) => s + val * val, 0));
  return mag(vA) === 0 || mag(vB) === 0 ? 0 : dot / (mag(vA) * mag(vB));
};
exports.calcSim = calcSim;
const formatWithFurigana = function (baseText, kanaText) {
  let showFurigana = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;
  if (!showFurigana || !baseText || !kanaText) return baseText;
  if (!/[\u4e00-\u9faf\u3005]/.test(baseText)) return baseText;
  const toHira = str => str.replace(/[\u30a1-\u30f6]/g, m => String.fromCharCode(m.charCodeAt(0) - 0x60));
  const pad = s => s.replace(/([。、！？!?\n])/g, ' $1 ').replace(/[^\S\n]+/g, ' ').trim();
  const bWords = pad(baseText).split(' ');
  const kWords = pad(kanaText).split(' ');
  if (bWords.length === kWords.length) {
    const mapped = bWords.map((bWord, i) => {
      const kWord = kWords[i];
      if (bWord === kWord) return bWord;
      if (bWord.includes(kWord)) return bWord;
      if (!/[\u4e00-\u9faf\u3005]/.test(bWord)) return bWord;

      // Skip if bWord already contains explicitly formatted ruby text like 漢字(かな)
      if (/[\u4e00-\u9faf\u3005]+\([\u3040-\u309f]+\)/.test(bWord)) return bWord;
      try {
        const escapeRegExp = str => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const nonKanjiParts = bWord.split(/[\u4e00-\u9faf\u3005]+/);
        const kanjiParts = bWord.match(/[\u4e00-\u9faf\u3005]+/g);
        if (kanjiParts && nonKanjiParts.length === kanjiParts.length + 1) {
          const regexStr = '^' + nonKanjiParts.map(p => escapeRegExp(toHira(p))).join('(.+?)') + '$';
          const match = toHira(kWord).match(new RegExp(regexStr));
          if (match) {
            let result = '';
            for (let j = 0; j < kanjiParts.length; j++) {
              const cleanKana = match[j + 1].replace(/（[^）]+）/g, '').replace(/\([^)]+\)/g, '');
              result += nonKanjiParts[j] + "".concat(kanjiParts[j], "(").concat(cleanKana, ")");
            }
            return result + nonKanjiParts[nonKanjiParts.length - 1];
          }
        }
      } catch (e) {}
      return bWord;
    });
    return mapped.join(' ');
  }
  return baseText;
};
exports.formatWithFurigana = formatWithFurigana;
const renderGrammarColoredText = function (text) {
  let showGrammarColor = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
  let showFurigana = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;
  let weakWords = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : [];
  let inBadge = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : false;
  if (!text || typeof text !== 'string') return text;

  // Idea 5: Treat text inside 【...】 as a distinct token
  const regex = /(\[[^\]]+\]\([^)]+\)|[\u4e00-\u9faf\u3005]+(?:\([\u3040-\u309f]+\))?|[\u30a0-\u30ffー]+|___+|(?:です|ます|ました|ません|でした|だ|じゃありません|ではありません|ください|ましょう|ませんか)(?=[。、！？!?]*$)|[。、！？!?\s\n]+|[\u3040-\u309f]+|[a-zA-Z0-9'’]+)/g;
  const tokens = text.split(regex).filter(Boolean);
  let inBracket = false;
  const elements = tokens.map((token, i) => {
    if (token.includes('【')) inBracket = true;
    const isBracketText = inBracket;
    if (token.includes('】')) inBracket = false;
    const kanjiMatch = token.match(/^([\u4e00-\u9faf\u3005]+)(?:\(([\u3040-\u309f]+)\))?$/) || token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    const baseText = kanjiMatch ? kanjiMatch[1] : token;
    let color = isBracketText ? 'var(--primary)' : 'inherit';
    let fw = isBracketText ? '900' : 'inherit';
    let isWeak = weakWords && weakWords.length > 0 && weakWords.some(w => baseText.includes(w));

    // Intercept SVOC tags unconditionally so they bypass ruby formatting completely
    if (kanjiMatch && ['S', 'V', 'O', 'C', 'P'].includes(kanjiMatch[2])) {
      const role = kanjiMatch[2];
      if (isWeak) {
        color = 'var(--danger, #e74c3c)';
      } else if (showGrammarColor) {
        if (role === 'S') color = '#9b59b6'; // Subject: Purple
        else if (role === 'V') color = '#e67e22'; // Verb: Orange
        else if (role === 'O') color = '#2ecc71'; // Object: Green
        else if (role === 'C') color = '#f1c40f'; // Complement: Yellow
        else if (role === 'P') color = '#e74c3c'; // Preposition: Red
      }
      fw = '900';
      return /*#__PURE__*/_react.default.createElement("span", {
        key: i,
        style: {
          color: color,
          fontWeight: fw
        }
      }, kanjiMatch[1]);
    }
    if (isWeak) {
      color = 'var(--danger, #e74c3c)';
      fw = '900';
    } else if (showGrammarColor) {
      if (kanjiMatch || /^[\u30a0-\u30ffー]+$/.test(token) || /^[a-zA-Z0-9'’]+$/.test(token)) {
        color = '#3498db';
        fw = '900';
      } else if (/^(です|ます|ました|ません|でした|だ|じゃありません|ではありません|ください|ましょう|ませんか)$/.test(token)) {
        color = '#e67e22';
        fw = '900';
      } else if (/^[\u3040-\u309f]+$/.test(token)) {
        color = '#e74c3c';
        fw = '900';
      }
    } else if (kanjiMatch) {
      fw = '900';
    }
    if (kanjiMatch) {
      if (kanjiMatch[2]) {
        return /*#__PURE__*/_react.default.createElement("ruby", {
          key: i,
          style: {
            color: color,
            fontWeight: fw
          }
        }, kanjiMatch[1], /*#__PURE__*/_react.default.createElement("rt", {
          style: {
            fontSize: '0.65em',
            color: inBadge ? 'rgba(255, 255, 255, 0.9)' : showGrammarColor ? '#e74c3c' : 'var(--text-muted, #7f8c8d)',
            fontWeight: '800',
            opacity: showFurigana ? 1 : 0,
            userSelect: showFurigana ? 'auto' : 'none',
            transition: 'opacity 0.3s ease-in-out'
          }
        }, kanjiMatch[2]));
      } else {
        return /*#__PURE__*/_react.default.createElement("span", {
          key: i,
          style: {
            color: color,
            fontWeight: fw
          }
        }, kanjiMatch[1]);
      }
    }
    return /*#__PURE__*/_react.default.createElement("span", {
      key: i,
      style: {
        color: color,
        fontWeight: fw
      }
    }, token);
  });
  return /*#__PURE__*/_react.default.createElement("span", {
    className: "grammar-rendered-wrapper"
  }, elements);
};
exports.renderGrammarColoredText = renderGrammarColoredText;
const getDisplayText = function (q) {
  let forceJapanese = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
  if (!q) return "";

  // Type Defense Helper: Always return a safe string
  const extractString = val => {
    if (!val) return "";
    if (Array.isArray(val)) return val.length > 0 ? String(val[0]) : "";
    return String(val);
  };
  if (q.display) return extractString(q.display);
  if (q.type === 'counter') return extractString(q.emoji);

  // Mock exam questions: always show the question field (all mock data has examSection)
  if (q.question && q.examSection) return extractString(q.question);

  // Phase 1 (Idea 5): Force Japanese return for JLPT courses
  if (forceJapanese) {
    if (q.japanese) return extractString(q.japanese);
    if (q.kanji) return extractString(q.kanji);
    if (q.hiragana) return extractString(q.hiragana);
    return extractString(q.english); // Ultimate fallback
  }
  if (q.type === 'kanji' || q.type === 'kanji_reading') {
    // Safe check for New N3 format which has 'japanese' but no 'english'
    if (q.japanese && !q.english) {
      return extractString(q.japanese);
    }

    // For Kanji Reading, we ALWAYS show the kanji as the prompt
    if (q.type === 'kanji_reading') return extractString(q.kanji || q.japanese);

    // For Kanji Meaning (JP_TO_EN): show the kanji so user identifies its meaning
    if (q.mode === 'JP_TO_EN') return extractString(q.kanji || q.japanese);

    // For Kanji Orthography/Spelling (EN_TO_JP): show hiragana so user writes kanji
    if (q.mode === 'EN_TO_JP') return extractString(q.english);

    // Fallback
    return extractString(q.kanji || q.japanese);
  }
  if (q.direction === 'ja-to-en') return extractString(q.kanji || q.hiragana);
  if (q.direction === 'en-to-ja') return extractString(q.english);
  if (q.mode === 'JP_TO_EN' || q.examMode === 'LISTENING') return extractString(q.kanji || q.hiragana || q.question);
  if (q.question) return extractString(q.question);
  return extractString(q.english);
};
exports.getDisplayText = getDisplayText;
const getTargetText = (q, modeOverride) => {
  if (q.correct) return q.correct;
  const targetMode = modeOverride || q.mode;
  if (q.type === 'syntax') return q.answers[0];
  if (['particle', 'reading', 'sentence', 'greeting', 'counter', 'phonics', 'minimal_pairs'].includes(q.type) && q.answers) return q.answers[0];
  if (q.type === 'kanji' || q.type === 'kanji_reading') {
    if (targetMode === 'JP_TO_EN') return Array.isArray(q.english) ? q.english[0] : q.english;
    return Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana;
  }
  if (q.direction === 'ja-to-en') return Array.isArray(q.english) ? q.english[0] : q.english;
  if (q.direction === 'en-to-ja') return Array.isArray(q.kanji) ? q.kanji[0] : Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana;
  if (targetMode === 'JP_TO_EN') return Array.isArray(q.english) ? q.english[0] : q.english;
  return Array.isArray(q.kanji) ? q.kanji[0] : Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana;
};
exports.getTargetText = getTargetText;
const getSyntaxCorrectSentence = q => {
  if (!q || q.type !== 'syntax') return null;

  // Idea 4 Failsafe: Always fallback to answers array if display or choices are malformed
  if (!q.display || !q.choices) {
    if (q.answers && Array.isArray(q.answers) && Array.isArray(q.answers[0])) {
      return q.answers[0].join('');
    }
    return null;
  }
  let combined = q.display.replace(/★/g, '＿＿').replace(/\s+/g, ' ');
  q.choices.forEach(choice => {
    combined = combined.replace('＿＿', choice);
  });

  // Sanity check: if ＿＿ still exists, it means the choices array was too short.
  if (combined.includes('＿＿')) {
    if (q.answers && Array.isArray(q.answers) && Array.isArray(q.answers[0])) {
      return q.answers[0].join(''); // Strong fallback to exact answer
    }
    return q.choices.join(''); // Ultimate fallback
  }
  return combined.trim();
};
exports.getSyntaxCorrectSentence = getSyntaxCorrectSentence;
const getEncyclopediaText = q => {
  if (!q) return "";
  if (q.display) return String(q.display);
  if (q.type === 'counter') return String(q.emoji || "");

  // Always prioritize original Japanese text regardless of 'mode'
  if (q.japanese) {
    return String(q.japanese);
  }
  if (q.type === 'read_aloud' && q.japanese) {
    return String(q.japanese);
  }
  if (q.kanji && q.kanji.length > 0 && q.kanji[0] !== '') {
    return String(Array.isArray(q.kanji) ? q.kanji[0] : q.kanji);
  }
  if (q.hiragana && q.hiragana.length > 0 && q.hiragana[0] !== '') {
    return String(Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana);
  }

  // Fallback: Make sure we NEVER return undefined
  if (q.english) {
    return String(Array.isArray(q.english) ? q.english[0] : q.english);
  }
  return "???";
};
exports.getEncyclopediaText = getEncyclopediaText;
const ST_COLORS = ['#FF5A5A', '#3296FF', '#FFAA00', '#32C864'];
function getMatchedColors(keyword, choices) {
  if (!choices || choices.length === 0) return [];
  const rawKeyword = keyword.replace(/\([^)]+\)/g, '').replace(/[、。]/g, '');
  const readingKeyword = keyword.replace(/([一-龯]+)\(([^)]+)\)/g, "$2").replace(/[、。]/g, '');
  const rawParts = rawKeyword.split(/[〜/／\s+＋]+/).filter(Boolean);
  const readingParts = readingKeyword.split(/[〜/／\s+＋]+/).filter(Boolean);
  const allParts = [...new Set([...rawParts, ...readingParts])];
  let matchedIndexes = new Set();
  choices.forEach((choice, index) => {
    if (!choice) return;
    const rawChoice = choice.replace(/\([^)]+\)/g, '').replace(/[、。]/g, '');
    const readingChoice = choice.replace(/([一-龯]+)\(([^)]+)\)/g, "$2").replace(/[、。]/g, '');
    allParts.forEach(part => {
      if (part.length === 1) {
        if (rawChoice === part || readingChoice === part || rawChoice.endsWith(part) || readingChoice.endsWith(part)) {
          matchedIndexes.add(index);
        }
      } else {
        if (rawChoice.includes(part) || readingChoice.includes(part) || part.includes(rawChoice) || part.includes(readingChoice)) {
          matchedIndexes.add(index);
        }
      }
    });
  });
  return Array.from(matchedIndexes).sort((a, b) => a - b).map(idx => ST_COLORS[idx % ST_COLORS.length]);
}
const renderSyntaxExplanation = function (text) {
  let choices = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : [];
  let showFurigana = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;
  if (!text) return null;
  const parts = text.split(/(\[[^\]]+\])/g);
  let colorIndex = 0;
  return parts.map((part, i) => {
    if (part.startsWith('[') && part.endsWith(']')) {
      const innerText = part.slice(1, -1);
      const matchedColors = getMatchedColors(innerText, choices);
      let backgroundStyle;
      if (matchedColors.length === 0) {
        backgroundStyle = ST_COLORS[colorIndex % ST_COLORS.length];
        colorIndex++;
      } else if (matchedColors.length === 1) {
        backgroundStyle = matchedColors[0];
      } else {
        const gradientPoints = matchedColors.map((c, idx) => "".concat(c, " ").concat(idx * 100 / (matchedColors.length - 1), "%")).join(', ');
        backgroundStyle = "linear-gradient(90deg, ".concat(gradientPoints, ")");
      }
      return /*#__PURE__*/_react.default.createElement("span", {
        key: i,
        style: {
          display: 'inline-block',
          background: backgroundStyle,
          color: '#fff',
          padding: '2px 8px',
          borderRadius: '6px',
          fontWeight: 'bold',
          margin: '0 4px',
          boxShadow: 'inset 0 -2px 0 rgba(0,0,0,0.2)'
        }
      }, renderGrammarColoredText(innerText, false, showFurigana, [], true));
    }
    if (part.includes('\n')) {
      return /*#__PURE__*/_react.default.createElement("span", {
        key: i
      }, part.split('\n').map((line, j) => /*#__PURE__*/_react.default.createElement(_react.default.Fragment, {
        key: j
      }, renderGrammarColoredText(line, false, showFurigana), /*#__PURE__*/_react.default.createElement("br", null))));
    }
    return /*#__PURE__*/_react.default.createElement("span", {
      key: i
    }, renderGrammarColoredText(part, false, showFurigana));
  });
};
exports.renderSyntaxExplanation = renderSyntaxExplanation;