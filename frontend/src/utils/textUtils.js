import React from 'react';

export const ROMAJI_MAP = {
  'kya':'きゃ', 'kyu':'きゅ', 'kyo':'きょ', 'sha':'しゃ', 'shu':'しゅ', 'sho':'しょ', 'sya':'しゃ', 'syu':'しゅ', 'syo':'しょ', 'cha':'ちゃ', 'chu':'ちゅ', 'cho':'ちょ', 'tya':'ちゃ', 'tyu':'ちゅ', 'tyo':'ちょ', 'nya':'にゃ', 'nyu':'にゅ', 'nyo':'にょ', 'hya':'ひゃ', 'hyu':'ひゅ', 'hyo':'ひょ', 'mya':'みゃ', 'myu':'みゅ', 'myo':'みょ', 'rya':'りゃ', 'ryu':'りゅ', 'ryo':'りょ', 'gya':'ぎゃ', 'gyu':'ぎゅ', 'gyo':'ぎょ', 'jya':'じゃ', 'jyu':'じゅ', 'jyo':'じょ', 'ja':'じゃ', 'ju':'じゅ', 'jo':'じょ', 'bya':'びゃ', 'byu':'びゅ', 'byo':'びょ', 'pya':'ぴゃ', 'pyu':'ぴゅ', 'pyo':'ぴょ', 'shi':'し', 'si':'し', 'chi':'ち', 'ti':'ち', 'tsu':'つ', 'tu':'つ', 'fu':'ふ', 'hu':'ふ', 'ji':'じ', 'zi':'じ', 'ka':'か', 'ki':'き', 'ku':'く', 'ke':'け', 'ko':'こ', 'sa':'さ', 'su':'す', 'se':'せ', 'so':'そ', 'ta':'た', 'te':'て', 'to':'と', 'na':'な', 'ni':'に', 'nu':'ぬ', 'ne':'ね', 'no':'の', 'ha':'は', 'hi':'ひ', 'he':'へ', 'ho':'ほ', 'ma':'ま', 'mi':'み', 'mu':'む', 'me':'め', 'mo':'も', 'ya':'や', 'yu':'ゆ', 'yo':'よ', 'ra':'ら', 'ri':'り', 'ru':'る', 're':'れ', 'ro':'ろ', 'wa':'わ', 'wo':'を', 'ga':'が', 'gi':'ぎ', 'gu':'ぐ', 'ge':'げ', 'go':'ご', 'za':'ざ', 'zu':'ず', 'ze':'ぜ', 'zo':'zo', 'da':'だ', 'di':'ぢ', 'du':'づ', 'de':'で', 'do':'ど', 'ba':'ば', 'bi':'び', 'bu':'ぶ', 'be':'べ', 'bo':'ぼ', 'pa':'ぱ', 'pi':'ぴ', 'pu':'ぷ', 'pe':'ぺ', 'po':'ぽ', 'a':'あ', 'i':'い', 'u':'う', 'e':'え', 'o':'お', 'n':'ん', '-':'ー'
};

// Reverse map for Romaji lookup from Hiragana
let HIRA_TO_ROMAJI_MAP = null;

export const hiraToRomaji = (hira) => {
  if (!hira) return '';
  if (!HIRA_TO_ROMAJI_MAP) {
    HIRA_TO_ROMAJI_MAP = {};
    Object.keys(ROMAJI_MAP).forEach(rom => {
      const h = ROMAJI_MAP[rom];
      if (!HIRA_TO_ROMAJI_MAP[h] || rom.length < HIRA_TO_ROMAJI_MAP[h].length) {
        if (h === 'し' && rom === 'si') return;
        if (h === 'ち' && rom === 'ti') return;
        if (h === 'つ' && rom === 'tu') return;
        if (h === 'ふ' && rom === 'hu') return;
        if (h === 'じ' && rom === 'zi') return;
        HIRA_TO_ROMAJI_MAP[h] = rom;
      }
    });
    // Add additional explicit standard overrides
    HIRA_TO_ROMAJI_MAP['し'] = 'shi';
    HIRA_TO_ROMAJI_MAP['ち'] = 'chi';
    HIRA_TO_ROMAJI_MAP['つ'] = 'tsu';
    HIRA_TO_ROMAJI_MAP['ふ'] = 'fu';
    HIRA_TO_ROMAJI_MAP['じ'] = 'ji';
    HIRA_TO_ROMAJI_MAP['を'] = 'o';
    HIRA_TO_ROMAJI_MAP['ん'] = 'n';
  }

  let result = '';
  let i = 0;
  while (i < hira.length) {
    const char2 = hira.substr(i, 2);
    if (HIRA_TO_ROMAJI_MAP[char2]) {
      result += (result ? '-' : '') + HIRA_TO_ROMAJI_MAP[char2];
      i += 2;
    } else {
      const char1 = hira.charAt(i);
      if (char1 === 'っ' || char1 === 'ッ') {
        if (i + 1 < hira.length) {
          const next2 = hira.substr(i + 1, 2);
          const nextRomaji = HIRA_TO_ROMAJI_MAP[next2] || HIRA_TO_ROMAJI_MAP[hira.charAt(i + 1)];
          if (nextRomaji && !'aeiou'.includes(nextRomaji[0])) {
            result += (result ? '-' : '') + nextRomaji[0];
          } else {
            result += (result ? '-' : '') + 't';
          }
        } else {
          result += (result ? '-' : '') + 't';
        }
        i += 1;
      } else if (HIRA_TO_ROMAJI_MAP[char1]) {
        result += (result ? '-' : '') + HIRA_TO_ROMAJI_MAP[char1];
        i += 1;
      } else {
        result += char1;
        i += 1;
      }
    }
  }
  return result;
};

export const convertToHiragana = (text) => {
  let str = text.toLowerCase();
  
  // 末尾が単体の 'n' であるかチェックして一時退避（次に母音が来て な行 になるのを防ぐため）
  let hasPendingN = false;
  if (str.endsWith('n') && !str.endsWith('nn')) {
    hasPendingN = true;
    str = str.slice(0, -1);
  }
  
  let result = str.replace(/n(?=[bcdfghjklmpqrstvwz])/g, 'ん').replace(/nn/g, 'ん').replace(/([bcdfghjklmpqrstvwxyz])\1/g, 'っ$1');
  const keys = Object.keys(ROMAJI_MAP).sort((a, b) => b.length - a.length);
  for (let key of keys) {
    if (key === 'n') continue; // 単体の 'n' はここでは置換しない
    result = result.split(key).join(ROMAJI_MAP[key]);
  }
  
  // 退避させた 'n' を末尾に戻す
  if (hasPendingN) {
    result += 'n';
  }
  
  return result;
};

export const normalizeEagle = (t) => {
    if (!t || typeof t !== 'string') return "";
    let s = t.replace(/[Ａ-Ｚａ-ｚ０-９]/g, m => String.fromCharCode(m.charCodeAt(0) - 0xFEE0)).toLowerCase().replace(/[‘’'′]/g, "'").replace(/[.,!?""。、]/g, "");
    const regs = { "won't": "will not", "can't": "can not", "don't": "do not", "isn't": "is not", "aren't": "are not", "it's": "it is" };
    for (let key in regs) s = s.replace(new RegExp(`\\b${key}\\b`, 'g'), regs[key]);
    return s.trim();
};

export const cleanInputForEval = (str) => {
    if (!str || typeof str !== 'string') return "";
    return normalizeEagle(str).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\([^)]+\)/g, '').replace(/\s+/g, '').replace(/[\u30a1-\u30f6]/g, m => String.fromCharCode(m.charCodeAt(0) - 0x60));
};

export const stripTags = (str) => {
    if (!str || typeof str !== 'string') return "";
    return str.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\([^)]+\)/g, '');
};

export const calcSim = (a, b) => {
    const getV = (t) => { const v = {}; normalizeEagle(t).split(/\s+/).forEach(tok => { if(tok) v[tok] = (v[tok] || 0) + 1; }); return v; };
    const vA = getV(a), vB = getV(b);
    const common = Object.keys(vA).filter(k => vB[k]);
    let dot = 0; common.forEach(k => dot += vA[k] * vB[k]);
    const mag = (v) => Math.sqrt(Object.values(v).reduce((s, val) => s + val * val, 0));
    return (mag(vA) === 0 || mag(vB) === 0) ? 0 : dot / (mag(vA) * mag(vB));
};

export const formatWithFurigana = (baseText, kanaText, showFurigana = true) => {
    if (!showFurigana || !baseText || !kanaText) return baseText;
    if (!/[\u4e00-\u9faf\u3005]/.test(baseText)) return baseText; 

    const toHira = (str) => str.replace(/[\u30a1-\u30f6]/g, m => String.fromCharCode(m.charCodeAt(0) - 0x60));
    const pad = (s) => s.replace(/([。、！？!?\n])/g, ' $1 ').replace(/[^\S\n]+/g, ' ').trim();
    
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

            // Idea: If kWord is already perfectly formatted with parentheses (like in JLPT datasets)
            // e.g. kWord="文章(ぶんしょう)" and bWord="文章"
            if (kWord.replace(/（[^）]+）/g, '').replace(/\([^)]+\)/g, '') === bWord) {
                return kWord;
            }

            try {
                const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                const nonKanjiParts = bWord.split(/[\u4e00-\u9faf\u3005]+/);
                const kanjiParts = bWord.match(/[\u4e00-\u9faf\u3005]+/g);
                if (kanjiParts && nonKanjiParts.length === kanjiParts.length + 1) {
                    const regexStr = '^' + nonKanjiParts.map(p => {
                        const hiraP = toHira(p);
                        const escaped = escapeRegExp(hiraP);
                        return escaped.replace(/[a-zA-Z0-9%ヶゖ]+/g, '.*?');
                    }).join('(.+?)') + '$';
                    const match = toHira(kWord).match(new RegExp(regexStr));
                    if (match) {
                        let result = '';
                        let groups = match.slice(1);
                        for (let j = 0; j < kanjiParts.length - 1; j++) {
                            const delim = toHira(nonKanjiParts[j+1]);
                            if (delim && groups[j+1].startsWith(delim)) {
                                groups[j] = groups[j] + delim;
                                groups[j+1] = groups[j+1].slice(delim.length);
                            }
                        }
                        for (let j = 0; j < kanjiParts.length; j++) {
                            const cleanKana = groups[j].replace(/（[^）]+）/g, '').replace(/\([^)]+\)/g, '');
                            result += nonKanjiParts[j] + `${kanjiParts[j]}(${cleanKana})`;
                        }
                        return result + nonKanjiParts[nonKanjiParts.length - 1];
                    }
                }
            } catch(e) {}
            return bWord;
        });
        return mapped.join(' ');
    }
    return baseText;
};

export const renderGrammarColoredText = (text, showGrammarColor = false, showFurigana = true, weakWords = [], inBadge = false) => {
    if (!text || typeof text !== 'string') return text;
    
    // Idea 5: Treat text inside 【...】 as a distinct token
    // Note: \u30F6 (ヶ) is included in kanji class because it appears in compounds like 1ヶ月, 3ヶ所
    // Numeric prefixes (e.g. 1ヶ月, 50%) are captured together with kanji compounds
    const regex = /(\[[^\]]+\]\([^)]+\)|[\u4e00-\u9faf\u3005\u30F6\u3040-\u309f\u30a0-\u30ffー]+\([\u3040-\u309f]+\)|[0-9]*[\u4e00-\u9faf\u3005\u30F6]+(?:\([\u3040-\u309f]+\))?|[\u30a0-\u30f5\u30f7-\u30ffー]+|___+|(?:です|ます|ました|ません|でした|だ|じゃありません|ではありません|ください|ましょう|ませんか)(?=[。、！？!?]*$)|[。、！？!?\s\n]+|[\u3040-\u309f]+|[a-zA-Z0-9''%]+)/g;
    const tokens = text.split(regex).filter(Boolean);

    let inBracket = false;
    const elements = tokens.map((token, i) => {
        if (token.includes('【')) inBracket = true;
        const isBracketText = inBracket;
        if (token.includes('】')) inBracket = false;
        const kanjiMatch = token.match(/^([\u4e00-\u9faf\u3005\u30F6\u3040-\u309f\u30a0-\u30ffー]+)\(([\u3040-\u309f]+)\)$/) || token.match(/^([0-9]*[\u4e00-\u9faf\u3005\u30F6]+)(?:\(([\u3040-\u309f]+)\))?$/) || token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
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
            return <span key={i} style={{ color: color, fontWeight: fw }}>{kanjiMatch[1]}</span>;
        }

        if (isWeak) {
            color = 'var(--danger, #e74c3c)';
            fw = '900';
        } else if (showGrammarColor) {
            if (kanjiMatch || /^[\u30a0-\u30ffー]+$/.test(token) || /^[a-zA-Z0-9'’]+$/.test(token)) {
                color = '#3498db'; fw = '900';
            } else if (/^(です|ます|ました|ません|でした|だ|じゃありません|ではありません|ください|ましょう|ませんか)$/.test(token)) {
                color = '#e67e22'; fw = '900';
            } else if (/^[\u3040-\u309f]+$/.test(token)) {
                color = '#e74c3c'; fw = '900';
            }
        } else if (kanjiMatch) {
            fw = '900'; 
        }

        if (kanjiMatch) {
            if (kanjiMatch[2]) { 
                let baseText = kanjiMatch[1];
                let rubyText = kanjiMatch[2];
                let prefix = '';
                const isKana = (ch) => /^[\u3040-\u309f\u30a0-\u30ffー]$/.test(ch);
                while (baseText.length > 0 && isKana(baseText[0])) {
                    if (rubyText.startsWith(baseText[0])) {
                        break;
                    } else {
                        prefix += baseText[0];
                        baseText = baseText.slice(1);
                    }
                }

                const isVisible = showFurigana && showFurigana !== 'none' && showFurigana !== 'none_n5';
                const finalRubyText = showFurigana === 'romaji' ? hiraToRomaji(rubyText) : rubyText;
                
                const rubyEl = (
                    <ruby key={i} style={{ color: color, fontWeight: fw, rubyAlign: 'center' }}>
                        <span style={{ display: 'inline-block' }}>{baseText}</span>
                        <rt style={{ 
                            fontSize: showFurigana === 'romaji' ? '0.55em' : '0.65em', 
                            color: inBadge ? 'rgba(255, 255, 255, 0.9)' : (showGrammarColor ? '#e74c3c' : 'var(--text-muted, #7f8c8d)'), 
                            fontWeight: '800',
                            opacity: isVisible ? 1 : 0,
                            userSelect: isVisible ? 'auto' : 'none',
                            transition: 'opacity 0.3s ease-in-out',
                            letterSpacing: showFurigana === 'romaji' ? '0px' : 'inherit'
                        }}>
                            {finalRubyText}
                        </rt>
                    </ruby>
                );

                if (prefix) {
                    return (
                        <React.Fragment key={i}>
                            <span style={{ color: color, fontWeight: fw }}>{prefix}</span>
                            {rubyEl}
                        </React.Fragment>
                    );
                }
                return rubyEl;
            } else {
                return <span key={i} style={{ color: color, fontWeight: fw }}>{kanjiMatch[1]}</span>;
            }
        }
        
        // N5 Premium Feature: Convert pure Hiragana and Katakana tokens to Romaji dynamic ruby
        if (showFurigana === 'romaji') {
            const isHiragana = /^[\u3040-\u309fー]+$/.test(token);
            const isKatakana = /^[\u30a0-\u30ffー]+$/.test(token);
            if (isHiragana || isKatakana) {
                // Normalize Katakana to Hiragana dynamically for mapping lookup
                const hiraSrc = isKatakana 
                    ? token.replace(/[\u30a1-\u30f6]/g, m => String.fromCharCode(m.charCodeAt(0) - 0x60))
                    : token;
                const rubyText = hiraToRomaji(hiraSrc);
                return (
                    <ruby key={i} style={{ color: color, fontWeight: fw, rubyAlign: 'center' }}>
                        <span style={{ display: 'inline-block' }}>{token}</span>
                        <rt style={{ 
                            fontSize: '0.55em', 
                            color: inBadge ? 'rgba(255, 255, 255, 0.9)' : (showGrammarColor ? '#e74c3c' : 'var(--text-muted, #7f8c8d)'), 
                            fontWeight: '800',
                            opacity: 1,
                            userSelect: 'auto',
                            transition: 'opacity 0.3s ease-in-out',
                            letterSpacing: '0px'
                        }}>
                            {rubyText}
                        </rt>
                    </ruby>
                );
            }
        }
        
        return <span key={i} style={{ color: color, fontWeight: fw }}>{token}</span>;
    });

    return <span className="grammar-rendered-wrapper">{elements}</span>;
};

export const getDisplayText = (q, forceJapanese = false) => {
    if (!q) return "";

    // Type Defense Helper: Always return a safe string
    const extractString = (val) => {
        if (!val) return "";
        let str = Array.isArray(val) ? (val.length > 0 ? String(val[0]) : "") : String(val);
        // Clean up any raw HTML <u> tags from datasets and convert to JLPT brackets
        return str.replace(/<u>/g, '【').replace(/<\/u>/g, '】');
    };

    if (q.type === 'kana') return extractString(q.japanese);

    let rawText = q.display || q.question;
    
    if (rawText) {
        let text = extractString(rawText);
        if (text.includes('___') || text.includes('＿＿')) {
            if (q.type === 'kanji_reading' && q.kanji) {
                const target = Array.isArray(q.kanji) ? q.kanji[0] : q.kanji;
                text = text.replace(/___|＿＿/g, `【${target}】`);
            } else if (q.type === 'kanji' && q.hiragana) {
                const target = Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana;
                text = text.replace(/___|＿＿/g, `【${target}】`);
            } else {
                // Automatically convert underscores to standard Japanese parentheses (with 3 full-width spaces)
                // for general blank filling questions to perfectly match instructions.
                text = text.replace(/___|＿＿/g, '（　　　）');
            }
        }
        if (q.display) return text;
        // If it was q.question, we only return early if it's a mock exam or we explicitly want to
        if (q.question && q.examSection) return text;
    }

    if (q.type === 'counter') return extractString(q.emoji);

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

export const getTargetText = (q, modeOverride) => {
    if (q.correct) return q.correct;
    
    const targetMode = modeOverride || q.mode;
    if (q.type === 'syntax') return q.answers[0]; 
    if (['particle', 'reading', 'sentence', 'greeting', 'counter', 'phonics', 'minimal_pairs'].includes(q.type) && q.answers) return q.answers[0];
    if (q.type === 'kanji' || q.type === 'kanji_reading') {
        if (targetMode === 'JP_TO_EN') return Array.isArray(q.english) ? q.english[0] : q.english;
        return Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana;
    }
    if (q.direction === 'ja-to-en') return Array.isArray(q.english) ? q.english[0] : q.english;
    if (q.direction === 'en-to-ja') return Array.isArray(q.kanji) ? q.kanji[0] : (Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana);
    if (targetMode === 'JP_TO_EN') return Array.isArray(q.english) ? q.english[0] : q.english;
    return Array.isArray(q.kanji) ? q.kanji[0] : (Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana);
};

export const getSyntaxCorrectSentence = (q) => {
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

export const getEncyclopediaText = (q) => {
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
    
    return Array.from(matchedIndexes)
        .sort((a, b) => a - b)
        .map(idx => ST_COLORS[idx % ST_COLORS.length]);
}

export const renderSyntaxExplanation = (text, choices = [], showFurigana = true) => {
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
               const gradientPoints = matchedColors.map((c, idx) => `${c} ${(idx * 100) / (matchedColors.length - 1)}%`).join(', ');
               backgroundStyle = `linear-gradient(90deg, ${gradientPoints})`;
            }

            return (
                <span key={i} style={{ 
                    display: 'inline-block', 
                    background: backgroundStyle, 
                    color: '#fff', 
                    padding: '2px 8px', 
                    borderRadius: '6px', 
                    fontWeight: 'bold', 
                    margin: '0 4px', 
                    boxShadow: 'inset 0 -2px 0 rgba(0,0,0,0.2)' 
                }}>
                    {renderGrammarColoredText(innerText, false, showFurigana, [], true)}
                </span>
            );
        }
        if (part.includes('\n')) {
             return <span key={i}>{part.split('\n').map((line, j) => <React.Fragment key={j}>{renderGrammarColoredText(line, false, showFurigana)}<br/></React.Fragment>)}</span>;
        }
        return <span key={i}>{renderGrammarColoredText(part, false, showFurigana)}</span>;
    });
};
