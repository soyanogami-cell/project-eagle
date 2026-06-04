import { normalizeEagle, convertToHiragana, calcSim, cleanInputForEval } from './textUtils';

export const checkAnswerCore = (input, q, category, rejectedSynonyms = {}) => {
    // Dynamically deduce the true direction if explicitly missing (JP_TO_EN mode means answering in English, i.e., ja-to-en)
    const qDirection = q.direction || (q.mode === 'JP_TO_EN' ? 'ja-to-en' : 'en-to-ja');
    const processedInput = qDirection === 'ja-to-en' ? cleanInputForEval(input) : cleanInputForEval(convertToHiragana(input.replace(/\s+/g, ''))).replace(/n$/i, 'ん');

    const actualId = q.baseQuestionId || q.id;
    const blacklistedReason = rejectedSynonyms?.[actualId]?.[qDirection]?.[processedInput];
    
    if (blacklistedReason) {
         let fallbackTarget = Array.isArray(q.english) ? q.english[0] : (q.english || '');
         if (qDirection !== 'ja-to-en') {
             fallbackTarget = Array.isArray(q.hiragana) ? q.hiragana[0] : (q.hiragana || '');
         }
         return { isCorrect: false, correctText: fallbackTarget, isAdminRejected: true, adminReason: blacklistedReason };
    }

    // --- Choice-based Exam Questions (Eiken, JLPT Mock, etc.) ---
    // For questions with pre-defined options and a correct answer (e.g., type: "word"),
    // the user's input is always one of the options verbatim.
    // We MUST compare directly without hiragana conversion to avoid garbling English answers.
    if (q.correct && q.options) {
        let possible = [q.correct];
        if (q.synonyms) possible.push(...q.synonyms);
        if (q.synonyms_en_to_ja) possible.push(...q.synonyms_en_to_ja);
        if (q.synonyms_ja_to_en) possible.push(...q.synonyms_ja_to_en);

        const isCorrect = possible.some(p => {
            const cleanP = cleanInputForEval(p);
            const cleanI = cleanInputForEval(input);
            if (cleanP === cleanI) return true;

            // Also allow matching against processedInput (with Hiragana/Romaji conversion)
            const processedP = qDirection === 'ja-to-en' ? cleanP : cleanInputForEval(convertToHiragana(p)).replace(/n$/i, 'ん');
            if (processedP === processedInput) return true;

            return false;
        });

        if (isCorrect) {
            return { isCorrect: true, correctText: q.correct, sim: 1 };
        }
        return { isCorrect: false, correctText: q.correct, sim: 0 };
    }
    if (q.answer && q.choices) {
        let possible = [q.answer];
        if (q.synonyms) possible.push(...q.synonyms);
        if (q.synonyms_en_to_ja) possible.push(...q.synonyms_en_to_ja);
        if (q.synonyms_ja_to_en) possible.push(...q.synonyms_ja_to_en);

        const isCorrect = possible.some(p => {
            const cleanP = cleanInputForEval(p);
            const cleanI = cleanInputForEval(input);
            if (cleanP === cleanI) return true;

            // Also allow matching against processedInput (with Hiragana/Romaji conversion)
            const processedP = qDirection === 'ja-to-en' ? cleanP : cleanInputForEval(convertToHiragana(p)).replace(/n$/i, 'ん');
            if (processedP === processedInput) return true;

            return false;
        });

        if (isCorrect) {
            return { isCorrect: true, correctText: q.answer, sim: 1 };
        }
        return { isCorrect: false, correctText: q.answer, sim: 0 };
    }
    if (q.options && !q.correctAnswerIndex && !q.correct && !q.answer && !q.answers) {
        let correctTarget = null;
        if (q.type === 'kanji_reading') correctTarget = Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana;
        else if (q.type === 'kanji') correctTarget = Array.isArray(q.kanji) ? q.kanji[0] : q.kanji;
        
        if (correctTarget) {
            // Compare verbatim since mock exam options are verbatim Japanese strings
            const isCorrect = cleanInputForEval(correctTarget) === cleanInputForEval(input);
            return { isCorrect, correctText: correctTarget, sim: isCorrect ? 1 : 0 };
        }
    }

    // --- New N3 Format Shortcut Validation ---
    if (q.correct) {
        const isCorrect = cleanInputForEval(q.correct) === processedInput;
        if (isCorrect) return { isCorrect: true, correctText: q.correct, sim: 1 };
        // Do NOT early-return false here. Allow it to fall through so robust synonym checks can evaluate alternative correct answers!
    }

    if (q.type === 'kana' || q.type === 'kana_word') {
        const cInput = cleanInputForEval(input);
        const cInputHira = cleanInputForEval(convertToHiragana(input));
        
        const isCorrect = 
            cInput === cleanInputForEval(q.english) || 
            (q.japanese && cInput === cleanInputForEval(q.japanese)) ||
            (q.japanese && cInputHira === cleanInputForEval(convertToHiragana(q.japanese))) ||
            (q.katakana && cInput === cleanInputForEval(q.katakana)) ||
            (q.hiragana && cInput === cleanInputForEval(q.hiragana));
            
        return { isCorrect, correctText: q.english, sim: isCorrect ? 1 : 0 };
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

        // Support for Eiken 3 Sentence Builders without ★
        if (starIdx === -1) {
            if (q.correctAnswer) possibleAnswers.push(q.correctAnswer);
            if (q.correct) possibleAnswers.push(q.correct);
            if (q.english) possibleAnswers.push(q.english);
        }

        if (q.direction === 'ja-to-en' && q.synonyms_ja_to_en) possibleAnswers.push(...q.synonyms_ja_to_en);
        else if (q.direction === 'en-to-ja' && q.synonyms_en_to_ja) possibleAnswers.push(...q.synonyms_en_to_ja);
        if (q.synonyms) possibleAnswers.push(...q.synonyms);
        
        const isCorrect = possibleAnswers.some(a => {
            let targetStr = a;
            if (Array.isArray(a)) {
                targetStr = starIdx > -1 && starIdx < a.length ? a[starIdx] : a.join(' ');
            }
            if (targetStr == null) return false;
            if (Array.isArray(targetStr)) targetStr = targetStr[0]; // Extra deep safety
            if (typeof targetStr !== 'string') targetStr = String(targetStr);
            let cleanTarget = cleanInputForEval(targetStr);
            if (qDirection !== 'ja-to-en') {
                // Ensure target is also converted to Hiragana for valid comparison against processedInput
                cleanTarget = cleanInputForEval(convertToHiragana(targetStr)).replace(/n$/i, 'ん');
            }
            return cleanTarget === processedInput;
        });

        if (!isCorrect && q.common_mistakes) {
            const match = Object.keys(q.common_mistakes).find(k => cleanInputForEval(k) === processedInput);
            if (match) return { isCorrect: false, correctText: null, customMessage: q.common_mistakes[match] };
        }
        return { isCorrect, correctText: null };
    }

    if (category === 'conjugations' || ['particle', 'reading', 'sentence', 'greeting', 'counter', 'conjugation', 'conjugations', 'context_vocab', 'grammar_distinction', 'listening', 'listening_task', 'listening_point', 'listening_expression', 'listening_quick'].includes(q.type)) {
        const kanjiArr = Array.isArray(q.kanji) ? q.kanji : (q.kanji ? [q.kanji] : []);
        const hiraganaArr = Array.isArray(q.hiragana) ? q.hiragana : (q.hiragana ? [q.hiragana] : []);
        const englishArr = Array.isArray(q.english) ? q.english : (q.english ? [q.english] : []);
        let possibleAnswers = q.answers ? [...q.answers] : (qDirection === 'ja-to-en' ? [...englishArr] : [...kanjiArr, ...hiraganaArr]);
        if (qDirection === 'ja-to-en' && q.synonyms_ja_to_en) possibleAnswers.push(...q.synonyms_ja_to_en);
        else if (qDirection === 'en-to-ja' && q.synonyms_en_to_ja) possibleAnswers.push(...q.synonyms_en_to_ja);
        if (q.synonyms) possibleAnswers = [...possibleAnswers, ...q.synonyms];
        if (q.choices && q.correctAnswerIndex !== undefined) possibleAnswers = [q.choices[Number(q.correctAnswerIndex)], ...possibleAnswers];
        if (q.correctAnswer) possibleAnswers = [q.correctAnswer, ...possibleAnswers];
        if (q.answer) possibleAnswers = [q.answer, ...possibleAnswers];
        // For choice-based reading questions, use direct comparison without convertToHiragana
        // to prevent ASCII letters (e.g. SNS, DVD) from being corrupted into hiragana
        const compareInput = q.type === 'reading' ? cleanInputForEval(input) : processedInput;
        const isCorrect = possibleAnswers.some(a => cleanInputForEval(a) === compareInput);
        const correctText = possibleAnswers[0] || '';
        if (!isCorrect && q.common_mistakes) {
            const match = Object.keys(q.common_mistakes).find(k => cleanInputForEval(k) === compareInput);
            if (match) return { isCorrect: false, correctText, customMessage: q.common_mistakes[match] };
        }
        return { isCorrect, correctText }; 
    }

    if (q.type === 'kanji_reading') {
        let possibleAnswers = Array.isArray(q.hiragana) ? [...q.hiragana] : (q.hiragana ? [q.hiragana] : []);
        if (q.answer && !possibleAnswers.includes(q.answer)) possibleAnswers.push(q.answer);
        const isCorrect = possibleAnswers.some(a => cleanInputForEval(a) === processedInput);
        const correctText = possibleAnswers[0] || '';
        return { isCorrect, correctText };
    }

    if (q.type === 'kanji' && q.mode === 'EN_TO_JP') {
        let possibleAnswers = (q.hiragana || []);
        if (q.kanji) possibleAnswers = [...(Array.isArray(q.kanji) ? q.kanji : [q.kanji]), ...possibleAnswers];
        if (qDirection === 'ja-to-en' && q.synonyms_ja_to_en) possibleAnswers.push(...q.synonyms_ja_to_en);
        else if (qDirection === 'en-to-ja' && q.synonyms_en_to_ja) possibleAnswers.push(...q.synonyms_en_to_ja);
        if (q.synonyms) possibleAnswers = [...possibleAnswers, ...q.synonyms];
        if (q.correctAnswer) possibleAnswers = [q.correctAnswer, ...possibleAnswers];
        const isCorrect = possibleAnswers.some(a => cleanInputForEval(a) === processedInput);
        const correctText = possibleAnswers[0] || '';
        if (!isCorrect && q.common_mistakes) {
            const match = Object.keys(q.common_mistakes).find(k => cleanInputForEval(k) === processedInput);
            if (match) return { isCorrect: false, correctText, customMessage: q.common_mistakes[match] };
        }
        return { isCorrect, correctText };
    }

    let possible = q.answers ? [...q.answers] : (q.mode === 'JP_TO_EN' || q.examMode === 'LISTENING' ? (Array.isArray(q.english) ? q.english : [q.english]) : [...(q.kanji || []), ...(q.hiragana || [])]);
    if (qDirection === 'ja-to-en' && q.synonyms_ja_to_en) possible.push(...q.synonyms_ja_to_en);
    else if (qDirection === 'en-to-ja' && q.synonyms_en_to_ja) possible.push(...q.synonyms_en_to_ja);
    if (q.synonyms) possible = [...possible, ...q.synonyms];
    if (q.correctAnswer) possible = [q.correctAnswer, ...possible];
    if (q.answer) possible = [q.answer, ...possible];
    let max = 0; 
    const stripArticlesAndTo = (str) => normalizeEagle(str).replace(/^(to\s+|a\s+|an\s+|the\s+)/i, '');
    possible.forEach(p => { 
        const s = calcSim(input, p); 
        if(s > max) max = s; 
        if(cleanInputForEval(p) === processedInput) max = 1; 
        
        // Secondary forgive check for English verbs/nouns starting with "to ", "a ", "the "
        const s2 = calcSim(stripArticlesAndTo(input), stripArticlesAndTo(p));
        if (s2 > max) max = s2;
        if (cleanInputForEval(stripArticlesAndTo(p)) === cleanInputForEval(stripArticlesAndTo(input))) max = 1; // Direct english equality without forced hiragana conversion
    });
    
    const isCorrect = max >= 0.8;
    const correctText = possible[0] || '';
    
    if (!isCorrect && q.common_mistakes) {
        // Here we are comparing the original english text input directly against the keys of common_mistakes
        const match = Object.keys(q.common_mistakes).find(k => cleanInputForEval(k) === cleanInputForEval(input));
        if (match) return { isCorrect: false, correctText, sim: max, customMessage: q.common_mistakes[match] };
    }
    
    return { isCorrect, correctText, sim: max };
};

export const getTargetText = (q, modeOverride) => {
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
        const fallbackJa = Array.isArray(q.kanji) ? q.kanji[0] : (Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana);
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
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
};

export const generateChoicesHelper = (q, mode, pool, memoryHP = 100) => {
    // Robust argument correction for backward compatibility (e.g. generateChoicesHelper(q, pool))
    if (Array.isArray(mode)) {
        memoryHP = pool !== undefined ? pool : 100;
        pool = mode;
        mode = q.mode || 'JP_TO_EN';
    }
    
    // Safety check to ensure we always have a valid array to filter against
    if (!pool || !Array.isArray(pool)) {
        pool = q.options ? q.options : [];
    }

    if (q.choices) {
        if (q.correctAnswerIndex !== undefined) return [...q.choices];
        // Mock exam: apply seeded shuffle to pseudo-randomize uniformly for all users,
        // EXCEPT for listening questions which are pre-aligned to audio numbers.
        if (q.examSection) {
            const isListening = q.examSection === 'LISTENING' || q.type === 'listening' || (q.type && q.type.startsWith('listening_'));
            if (isListening) return [...q.choices];
            return seededShuffle(q.choices, q.id);
        }
        return [...q.choices].sort(()=>0.5-Math.random());
    }
    if (q.options) {
        const isSequentialNumbers = (q.options.length === 4 || q.options.length === 3) && q.options.every((opt, i) => opt === String(i + 1));
        const isOverview = q.subCategory === 'overview';
        const isListening = q.type === 'listening' || q.type === 'listening_image_parent' || q.type === 'listening_quick_response';
        return (isSequentialNumbers || isOverview || isListening) ? [...q.options] : [...q.options].sort(()=>0.5-Math.random());
    }

    const correct = getTargetText(q, mode);
    if (q.wrong_answers && q.wrong_answers.length > 0) {
        return [correct, ...q.wrong_answers.slice(0, 3)].sort(()=>0.5-Math.random());
    }

    let wrongPool = pool.filter(x => x.id !== q.id && x.type === q.type);
    if(wrongPool.length < 3) wrongPool = pool.filter(x => x.id !== q.id);
    
    let wrongs = [];
    
    // Adaptive Distractors Logic (Memory HP based)
    if (memoryHP >= 40 && memoryHP < 60) {
        // Level A: Confusing Distractors (Same first character or same length)
        const correctFirstChar = correct ? correct.charAt(0) : '';
        const correctLength = correct ? correct.length : 0;
        
        // Filter pool based on similarity
        let similarPool = wrongPool.filter(w => {
            const t = getTargetText({...w, mode: q.mode, direction: q.direction}, mode);
            if (!t) return false;
            return t.charAt(0) === correctFirstChar || t.length === correctLength;
        });
        
        similarPool = similarPool.sort(() => 0.5 - Math.random());
        
        for(let w of similarPool) {
            let t = getTargetText({...w, mode: q.mode, direction: q.direction}, mode);
            if(t !== correct && !wrongs.includes(t) && t !== undefined) wrongs.push(t);
            if(wrongs.length >= 3) break;
        }
    }
    
    // Level B or Fill remaining slots (Random Distractors)
    if (wrongs.length < 3) {
        wrongPool = wrongPool.sort(() => 0.5 - Math.random());
        for(let w of wrongPool) {
            let t = getTargetText({...w, mode: q.mode, direction: q.direction}, mode);
            if(t !== correct && !wrongs.includes(t) && t !== undefined) wrongs.push(t);
            if(wrongs.length >= 3) break;
        }
    }

    return [correct, ...wrongs].sort(()=>0.5-Math.random());
};

// ==========================================
// Dynamic Quiz Generation
// ==========================================
export const generateDynamicQuizSession = (pool, targetTag, count) => {
    if (!pool || !Array.isArray(pool)) return [];
    
    // 1. Filter by target tag
    const filteredPool = pool.filter(q => q.tags && q.tags.includes(targetTag));
    
    // 2. Shuffle entire filtered pool using Fisher-Yates (or simple sort for now)
    const shuffledPool = [...filteredPool].sort(() => 0.5 - Math.random());
    
    // 3. Slice to desired count
    const sessionQuestions = shuffledPool.slice(0, count);
    
    return sessionQuestions;
};
