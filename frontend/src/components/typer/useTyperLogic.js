import { useState, useEffect, useCallback, useRef } from 'react';
import { playTypeSound, playErrorSound } from './sfx';
import { flowEngine } from './FlowAudioEngine';

export const useTyperLogic = (initialVocabList, mode = 'romaji', isSentenceMode = false) => {
    const [vocabList, setVocabList] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [typed, setTyped] = useState('');
    const [startTime, setStartTime] = useState(null);
    const [wpm, setWpm] = useState(0);
    const [combo, setCombo] = useState(0);
    const [mistakes, setMistakes] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const [wordsCompleted, setWordsCompleted] = useState(0);
    const [errorMap, setErrorMap] = useState({});
    const [wordTimes, setWordTimes] = useState([]);
    const [wordStartTime, setWordStartTime] = useState(null);
    const [currentWordMistakes, setCurrentWordMistakes] = useState(0);
    const [passedWords, setPassedWords] = useState([]);
    const [wpmHistory, setWpmHistory] = useState([]);
    
    const mistakesRef = useRef(0);
    const prevMistakesRef = useRef(0);
    
    useEffect(() => { mistakesRef.current = mistakes; }, [mistakes]);

    useEffect(() => {
        setVocabList(initialVocabList);
        setCurrentIndex(0);
        setTyped('');
        setStartTime(null);
        setWpm(0);
        setCombo(0);
        setMistakes(0);
        setIsFinished(false);
        setWordsCompleted(0);
        setErrorMap({});
        setWordTimes([]);
        setWordStartTime(null);
        setCurrentWordMistakes(0);
        setPassedWords([]);
        setWpmHistory([]);
        prevMistakesRef.current = 0;
        flowEngine.stopAll();
        
        // Cleanup on unmount
        return () => {
            flowEngine.stopAll();
        };
    }, [initialVocabList]);

    const inputRef = useRef(null);

    // Get current word object and target string
    const currentWord = vocabList[currentIndex] || {};
    let targetField = mode;
    if (isSentenceMode) {
        if (mode === 'romaji') targetField = 'example_romaji';
        if (mode === 'english') targetField = 'example_english';
    }
    const rawTarget = currentWord[targetField] || currentWord[mode] || '';
    // Clean typing target: strip parenthetical supplements and take only the first meaning before comma
    const targetString = rawTarget
        .replace(/\s*\([^)]*\)/g, '')   // remove (parenthetical info)
        .split(',')[0]                   // take first meaning only
        .replace(/\s{2,}/g, ' ')         // collapse double spaces
        .trim();

    // Play native audio when the word changes
    useEffect(() => {
        if (!currentWord.id || isFinished) return;
        const level = currentWord.id.split('_')[0];
        
        const jaAudioPath = isSentenceMode ? `/audio/typer/${level}/${currentWord.id}_example_ja.mp3` : `/audio/typer/${level}/${currentWord.id}_ja.mp3`;
        const enAudioPath = isSentenceMode ? `/audio/typer/${level}/${currentWord.id}_example_en.mp3` : `/audio/typer/${level}/${currentWord.id}_en.mp3`;
        
        const jaAudio = new Audio(jaAudioPath);
        const enAudio = new Audio(enAudioPath);
        
        // Use a flag to prevent overlapping if word changes quickly
        let isCancelled = false;

        const playAudio = (audioObj) => {
            return new Promise((resolve) => {
                audioObj.onended = resolve;
                audioObj.onerror = resolve; // Continue even if error
                audioObj.play().catch((e) => {
                    console.debug("Audio play blocked or missing:", e);
                    resolve();
                });
            });
        };

        const playSequence = async () => {
            if (isCancelled) return;
            // If typing English, play English first, then Japanese
            if (mode === 'english') {
                await playAudio(enAudio);
                if (!isCancelled) await playAudio(jaAudio);
            } else {
                // Otherwise (Romaji mode), play Japanese first, then English
                await playAudio(jaAudio);
                if (!isCancelled) await playAudio(enAudio);
            }
        };

        playSequence();

        return () => {
            isCancelled = true;
            jaAudio.pause();
            enAudio.pause();
        };
    }, [currentWord.id, isFinished, mode]);

    // WPM calculation
    // Standard WPM is (characters / 5) / minutes
    const calculateWpm = useCallback(() => {
        if (!startTime) return { calculatedWpm: 0, rawWpm: 0 };
        const timeElapsedMin = (Date.now() - startTime) / 60000;
        if (timeElapsedMin === 0) return { calculatedWpm: 0, rawWpm: 0 };
        
        // Count total characters in completed words + currently typed correct characters
        let totalChars = 0;
        for (let i = 0; i < currentIndex; i++) {
            totalChars += (vocabList[i][mode] || '').length;
        }
        totalChars += typed.length; // Only correct chars are added to 'typed' state normally

        const calculatedWpm = Math.round((totalChars / 5) / timeElapsedMin);
        const rawWpm = Math.round(((totalChars + mistakes) / 5) / timeElapsedMin);
        return { calculatedWpm: calculatedWpm > 0 ? calculatedWpm : 0, rawWpm: rawWpm > 0 ? rawWpm : 0 };
    }, [startTime, currentIndex, typed, vocabList, mode, mistakes]);

    // Update WPM periodically
    useEffect(() => {
        if (!startTime || isFinished) return;
        const interval = setInterval(() => {
            const { calculatedWpm, rawWpm } = calculateWpm();
            setWpm(calculatedWpm);
            
            setWpmHistory(prev => {
                const sec = prev.length + 1;
                const mists = mistakesRef.current - prevMistakesRef.current;
                prevMistakesRef.current = mistakesRef.current;
                return [...prev, { time: sec, wpm: calculatedWpm, rawWpm, mistakes: mists }];
            });
        }, 1000);
        return () => clearInterval(interval);
    }, [startTime, isFinished, calculateWpm]);

    const handleKeyDown = useCallback((e) => {
        if (isFinished) return;
        
        // Ignore modifiers and non-character keys
        if (e.key.length > 1 && e.key !== 'Backspace') return;
        if (e.ctrlKey || e.altKey || e.metaKey) return;

        // Start timer on first keypress
        if (!startTime) {
            const now = Date.now();
            setStartTime(now);
            setWordStartTime(now);
            flowEngine.start();
        }

        if (e.key === 'Backspace') {
            return;
        }
        
        if (e.key === ' ') {
            e.preventDefault();
        }

        const expectedChar = targetString[typed.length];
        
        if (e.key === expectedChar) {
            // Correct key
            playTypeSound(combo, e.key);
            const newTyped = typed + e.key;
            setTyped(newTyped);

            if (newTyped === targetString) {
                // Word completed
                const timeTaken = Date.now() - (wordStartTime || startTime || Date.now());
                const wordWpm = Math.round((targetString.length / 5) / (timeTaken / 60000));
                
                setWordTimes(prev => [...prev, { word: currentWord, time: timeTaken, wpm: wordWpm, mistakes: currentWordMistakes }]);
                setWordStartTime(Date.now());

                // SRS Micro-Level Check: Must be perfect (0 mistakes) and fast enough (>= 40 WPM)
                const isPerfect = currentWordMistakes === 0;
                const isFast = wordWpm >= 40;
                
                if (isPerfect && isFast) {
                    if (!passedWords.includes(currentWord.id)) {
                        setPassedWords(prev => [...prev, currentWord.id]);
                    }
                } else if (!isPerfect) {
                    // Penalty: Re-add word to the end of the queue ONLY if they made a typo.
                    // If they were just slow, let them finish the session but don't grant SRS mastery.
                    setVocabList(prev => [...prev, currentWord]);
                }

                setWordsCompleted(prev => prev + 1);
                setCombo(prev => { const n = prev + 1; flowEngine.updateCombo(n); return n; });
                setTyped('');
                setCurrentWordMistakes(0);
                
                if (currentIndex + 1 < vocabList.length) {
                    setCurrentIndex(prev => prev + 1);
                } else {
                    setIsFinished(true);
                    flowEngine.stop();
                    setWpm(calculateWpm().calculatedWpm); // Final WPM
                }
            }
        } else {
            // Incorrect key
            playErrorSound();
            setMistakes(prev => prev + 1);
            setCurrentWordMistakes(prev => prev + 1);
            setCombo(0);
            flowEngine.updateCombo(0);
            if (expectedChar && expectedChar !== ' ') {
                setErrorMap(prev => ({ ...prev, [expectedChar]: (prev[expectedChar] || 0) + 1 }));
            }
            
            // Add visual shake effect trigger if needed
            // Can be implemented by returning a visual warning state
        }
    }, [isFinished, startTime, typed, targetString, currentIndex, vocabList.length, calculateWpm]);

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);

    const reset = () => {
        setCurrentIndex(0);
        setTyped('');
        setStartTime(null);
        setWpm(0);
        setCombo(0);
        setMistakes(0);
        setIsFinished(false);
        setWordsCompleted(0);
        setErrorMap({});
        setWordTimes([]);
        setCurrentWordMistakes(0);
        setPassedWords([]);
    };

    // Force finish from outside (e.g. Time Attack timer)
    const forceFinish = () => {
        setIsFinished(true);
        setWpm(calculateWpm());
    };

    return {
        currentWord: vocabList[currentIndex] || {},
        targetString,
        typed,
        wpm,
        combo,
        mistakes,
        isFinished,
        wordsCompleted,
        reset,
        forceFinish,
        expectedChar: targetString[typed.length] || '',
        handleKeyDown,
        errorMap,
        wordTimes,
        startTime,
        passedWords,
        vocabList,
        currentIndex
    };
};
