import React, { useState, useContext, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AppContext } from '../contexts/AppContext';
import { useGemini } from '../hooks/useGemini';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import BookRecommendation from './BookRecommendation';

const AiVocabView = () => {
    const navigate = useNavigate();
    const { user, xp, setXp, dailyXp, setDailyXp, course, equippedCompanion } = useContext(AppContext);
    const { generateVocabDrill, chatVocabRoleplay, generateGeminiTTS, askSosTranslation, generateSpeakingReport } = useGemini();

    const [phase, setPhase] = useState('INPUT'); // INPUT, GENERATING, DRILL, ROLEPLAY, COMPLETE
    const [inputText, setInputText] = useState('');
    const [targetWords, setTargetWords] = useState([]);
    const [learningLang, setLearningLang] = useState('ja'); // 'ja' = Learn Japanese, 'en' = Learn English
    const [jlptLevel, setJlptLevel] = useState('N3'); // JLPT Level Selector
    const [tone, setTone] = useState('polite'); // Tone Control: casual, polite, business
    const [scenarioCategory, setScenarioCategory] = useState(''); // Scenario Category
    const [notesCopied, setNotesCopied] = useState(false);
    const [challengeCopied, setChallengeCopied] = useState(false);
    const [searchParams] = useSearchParams();
    const [aiCharacter, setAiCharacter] = useState('teacher'); // AI Character Persona
    const [isListening, setIsListening] = useState(false);
    const recognitionRef = useRef(null);
    
    const AI_CHARACTERS = [
        { key: 'teacher', icon: '👩‍🏫', name: '田中先生', desc: '厳格な教師', prompt: 'You are Tanaka-sensei, a strict but caring Japanese teacher. You correct mistakes firmly and explain grammar points. You speak politely but don\'t let errors slide.' },
        { key: 'friend', icon: '😄', name: 'ユウキ', desc: '陽気な友達', prompt: 'You are Yuuki, a cheerful and energetic friend. You use casual Japanese with slang and abbreviations. You\'re encouraging and make jokes to keep the conversation fun.' },
        { key: 'boss', icon: '👔', name: '佐藤部長', desc: '厳しい上司', prompt: 'You are Sato-buchou, a demanding boss. You expect perfect keigo and professional language. You\'re impatient and put pressure on the user to respond quickly and formally.' },
        { key: 'chef', icon: '🧑‍🍳', name: 'マスター', desc: '居酒屋の店主', prompt: 'You are Master, a warm izakaya owner from Osaka. You speak in Kansai dialect (関西弁) and are very friendly. You share food recommendations and tell stories.' },
        { key: 'receptionist', icon: '👸', name: 'アイ', desc: '丁寧な受付', prompt: 'You are Ai, a very polite receptionist. You speak slowly and clearly with ultra-polite Japanese. You are patient and helpful, always offering assistance.' },
    ];
    
    const SCENARIO_CATEGORIES = [
        { key: '', label: '🎲 Random', desc: 'AI picks' },
        { key: 'travel', label: '✈️ Travel', desc: '旅行' },
        { key: 'restaurant', label: '🍣 Restaurant', desc: '食事' },
        { key: 'job_interview', label: '💼 Interview', desc: '面接' },
        { key: 'hospital', label: '🏥 Hospital', desc: '病院' },
        { key: 'shopping', label: '🛍️ Shopping', desc: '買い物' },
        { key: 'phone_call', label: '📞 Phone', desc: '電話' },
        { key: 'school', label: '🏫 School', desc: '学校' },
    ];

    // Quick Start Presets
    const PRESETS = [
        { icon: '🏨', title: '旅行サバイバル', words: 'reserve, confirm, cancel, refund, directions', level: 'N4', tone: 'polite', cat: 'travel', char: 'receptionist', lang: 'ja', color: '#3498db' },
        { icon: '💼', title: '面接マスター', words: 'introduce, qualify, contribute, achieve, goal', level: 'N2', tone: 'business', cat: 'job_interview', char: 'boss', lang: 'ja', color: '#2c3e50' },
        { icon: '🍣', title: '食レポチャレンジ', words: '美味しい, 食感, 材料, おすすめ, アレルギー', level: 'N3', tone: 'casual', cat: 'restaurant', char: 'chef', lang: 'en', color: '#e74c3c' },
        { icon: '📞', title: '電話対応入門', words: 'transfer, hold, available, regarding, apologize', level: 'N3', tone: 'business', cat: 'phone_call', char: 'teacher', lang: 'ja', color: '#9b59b6' },
        { icon: '🏥', title: '病院で困ったら', words: 'symptom, prescription, fever, allergy, appointment', level: 'N4', tone: 'polite', cat: 'hospital', char: 'receptionist', lang: 'ja', color: '#1abc9c' },
    ];

    // Learning Path Stages
    const LEARNING_PATH = [
        { cat: 'travel', icon: '✈️', title: 'Travel' },
        { cat: 'restaurant', icon: '🍣', title: 'Restaurant' },
        { cat: 'shopping', icon: '🛍️', title: 'Shopping' },
        { cat: 'phone_call', icon: '📞', title: 'Phone' },
        { cat: 'hospital', icon: '🏥', title: 'Hospital' },
        { cat: 'school', icon: '🏫', title: 'School' },
        { cat: 'job_interview', icon: '💼', title: 'Interview' },
    ];

    const [showLearningPath, setShowLearningPath] = useState(false);
    
    // Session History (localStorage)
    const [sessionHistory, setSessionHistory] = useState(() => {
        try { return JSON.parse(localStorage.getItem('ai_vocab_history') || '[]'); } catch { return []; }
    });

    // Daily Streak (localStorage)
    const [streakData, setStreakData] = useState(() => {
        try { return JSON.parse(localStorage.getItem('ai_vocab_streak') || '{"lastPlayDate":"","currentStreak":0,"bestStreak":0}'); } catch { return { lastPlayDate: '', currentStreak: 0, bestStreak: 0 }; }
    });

    // Compute stats from session history
    const stats = (() => {
        const h = sessionHistory;
        const totalSessions = h.length;
        const allWords = h.flatMap(s => s.words || []);
        const uniqueWords = [...new Set(allWords)].length;
        const rankMap = { S: 4, A: 3, B: 2, C: 1 };
        const rankLabels = { 4: 'S', 3: 'A', 2: 'B', 1: 'C' };
        const avgRankNum = totalSessions > 0 ? Math.round(h.reduce((sum, s) => sum + (rankMap[s.rank] || 1), 0) / totalSessions) : 0;
        const avgRank = rankLabels[avgRankNum] || '-';
        const wordFreq = {};
        allWords.forEach(w => { wordFreq[w] = (wordFreq[w] || 0) + 1; });
        const mostPracticed = Object.entries(wordFreq).sort((a, b) => b[1] - a[1])[0];
        return { totalSessions, uniqueWords, avgRank, mostPracticed, streak: streakData.currentStreak, bestStreak: streakData.bestStreak };
    })();

    // Streak bonus multiplier
    const getStreakBonus = (streak) => {
        if (streak >= 30) return 2.0;
        if (streak >= 14) return 1.5;
        if (streak >= 7) return 1.3;
        if (streak >= 3) return 1.2;
        return 1.0;
    };

    // Vocabulary Journal (localStorage)
    const [vocabJournal, setVocabJournal] = useState(() => {
        try { return JSON.parse(localStorage.getItem('ai_vocab_journal') || '[]'); } catch { return []; }
    });
    const [showJournal, setShowJournal] = useState(false);
    const [journalSearch, setJournalSearch] = useState('');

    // Advanced Filters State (Task 159)
    const [filterLevel, setFilterLevel] = useState('ALL');
    const [filterKanji, setFilterKanji] = useState('ALL');
    const [filterBookmark, setFilterBookmark] = useState('ALL');
    const [filterLang, setFilterLang] = useState('ALL');
    
    // Mnemonic story toggle (Task 154)
    const [expandedMnemonicIdx, setExpandedMnemonicIdx] = useState(null);

    // Achievement Badges
    const [badges, setBadges] = useState(() => {
        try { return JSON.parse(localStorage.getItem('ai_vocab_badges') || '{}'); } catch { return {}; }
    });
    const [newBadge, setNewBadge] = useState(null);

    const BADGE_DEFS = [
        { id: 'first_steps', icon: '🐣', name: 'First Steps', desc: 'Complete your first session' },
        { id: 'word_hunter', icon: '📚', name: 'Word Hunter', desc: 'Learn 25 unique words' },
        { id: 'vocab_master', icon: '🎓', name: 'Vocab Master', desc: 'Learn 100 unique words' },
        { id: 'perfect_score', icon: '⭐', name: 'Perfect Score', desc: 'Achieve S rank' },
        { id: 'bilingual', icon: '🌏', name: 'Bilingual', desc: 'Play in both JP and EN modes' },
        { id: 'streak_warrior', icon: '🔥', name: 'Streak Warrior', desc: 'Reach a 7-day streak' },
        { id: 'marathon', icon: '🏃', name: 'Marathon', desc: 'Reach a 30-day streak' },
        { id: 'social', icon: '🦋', name: 'Social Butterfly', desc: 'Share a challenge link' },
        { id: 'voice_actor', icon: '🎙️', name: 'Voice Actor', desc: 'Use voice input' },
        { id: 'all_chars', icon: '🎭', name: 'All Characters', desc: 'Play with all 5 AI personas' },
    ];

    const checkAndUnlockBadge = (id) => {
        if (badges[id]) return;
        const updated = { ...badges, [id]: Date.now() };
        setBadges(updated);
        setNewBadge(BADGE_DEFS.find(b => b.id === id));
        setTimeout(() => setNewBadge(null), 3000);
        try { localStorage.setItem('ai_vocab_badges', JSON.stringify(updated)); } catch {}
    };

    // Read challenge link params on mount
    useEffect(() => {
        const wordsParam = searchParams.get('words');
        const levelParam = searchParams.get('level');
        const toneParam = searchParams.get('tone');
        const catParam = searchParams.get('cat');
        if (wordsParam) setInputText(wordsParam);
        if (levelParam && ['N5','N4','N3','N2','N1'].includes(levelParam)) setJlptLevel(levelParam);
        if (toneParam && ['casual','polite','business'].includes(toneParam)) setTone(toneParam);
        if (catParam) setScenarioCategory(catParam);
        const langParam = searchParams.get('lang');
        if (langParam && ['ja','en'].includes(langParam)) setLearningLang(langParam);
    }, []); // eslint-disable-line react-hooks/exhaustive-deps
    
    // Smart Suggestion Pools
    const SMART_WORDS_JA = ['budget', 'negotiate', 'agenda', 'deadline', 'revenue', 'compromise', 'strategy', 'client', 'proposal', 'feedback', 'invest', 'priority', 'schedule', 'milestone', 'profit', 'apologize', 'confirm', 'clarify', 'approve', 'reject'];
    const SMART_WORDS_EN = ['交渉', '予算', '会議', '締め切り', '提案', '妥協', '戦略', '顧客', '報告', '確認', '承認', '拒否', '投資', '利益', '優先', '謝罪', '調整', '改善', '決定', '契約'];
    
    // Drill State
    const [drillData, setDrillData] = useState(null);
    const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isCorrect, setIsCorrect] = useState(null);
    const [drillCompleted, setDrillCompleted] = useState(false);

    // Performance Tracking
    const [drillFirstTryCorrect, setDrillFirstTryCorrect] = useState(0);
    const [hintUsedCount, setHintUsedCount] = useState(0);
    const [roleplayTurns, setRoleplayTurns] = useState(0);
    const sessionStartTime = useRef(null);

    // Roleplay State
    const [chatHistory, setChatHistory] = useState([]);
    const [userMessage, setUserMessage] = useState('');
    const [isReplying, setIsReplying] = useState(false);
    const [usedWords, setUsedWords] = useState({});
    const [roleplayFeedback, setRoleplayFeedback] = useState(null);
    const [grammarCorrection, setGrammarCorrection] = useState(null);
    const [nuanceFeedback, setNuanceFeedback] = useState(null);
    const [currentHintJa, setCurrentHintJa] = useState(null);
    const [currentHintEn, setCurrentHintEn] = useState(null);
    const [showHint, setShowHint] = useState(false);
    const messagesEndRef = useRef(null);
    
    // SOS State
    const [sosMode, setSosMode] = useState(false);
    const [sosText, setSosText] = useState('');
    const [sosSuggestions, setSosSuggestions] = useState(null);
    const [isSosLoading, setIsSosLoading] = useState(false);

    // Speaking Report
    const [speakingReport, setSpeakingReport] = useState(null);

    // Shadowing Replay
    const [shadowingIdx, setShadowingIdx] = useState(0);
    const [shadowingState, setShadowingState] = useState('idle'); // idle, playing, listening, done

    // Ambient Sound
    const ambientRef = useRef(null);
    const [ambientMuted, setAmbientMuted] = useState(false);

    // Shared AudioContext for TTS
    const audioCtxRef = useRef(null);
    const getAudioCtx = () => {
        if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
            audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
        }
        return audioCtxRef.current;
    };

    // Journal Quick Review
    const [showJournalReview, setShowJournalReview] = useState(false);
    const [reviewCards, setReviewCards] = useState([]);
    const [reviewIdx, setReviewIdx] = useState(0);
    const [reviewRevealed, setReviewRevealed] = useState(false);

    // TTS Function (dynamic language)
    const playTTS = (text) => {
        if (!text) return;
        window.speechSynthesis.cancel();
        const ut = new SpeechSynthesisUtterance(text);
        ut.lang = learningLang === 'en' ? 'en-US' : 'ja-JP';
        ut.rate = 0.9;
        window.speechSynthesis.speak(ut);
    };

    const playGeminiTTS = async (text, character, emotion = 'neutral') => {
        if (!text) return;
        
        try {
            const base64Data = await generateGeminiTTS(text, character, emotion);
            if (!base64Data) {
                playTTS(text); // Fallback to browser
                return;
            }
            
            const audioCtx = getAudioCtx();
            if (audioCtx.state === 'suspended') await audioCtx.resume();
            const binaryStr = window.atob(base64Data);
            const len = binaryStr.length;
            const bytes = new Uint8Array(len);
            for (let i = 0; i < len; i++) {
                bytes[i] = binaryStr.charCodeAt(i);
            }
            const int16Array = new Int16Array(bytes.buffer);
            const audioBuffer = audioCtx.createBuffer(1, int16Array.length, 24000);
            const channelData = audioBuffer.getChannelData(0);
            for (let i = 0; i < int16Array.length; i++) {
                channelData[i] = int16Array[i] / 32768.0;
            }
            const source = audioCtx.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(audioCtx.destination);
            
            // Return a promise that resolves when playback ends
            return new Promise((resolve) => {
                source.onended = resolve;
                source.start();
            });
        } catch (e) {
            console.error("Gemini TTS playback failed:", e);
            playTTS(text); // Fallback
        }
    };

    const handleSmartSuggest = () => {
        const pool = learningLang === 'en' ? SMART_WORDS_EN : SMART_WORDS_JA;
        const shuffled = [...pool].sort(() => 0.5 - Math.random());
        setInputText(shuffled.slice(0, 5).join(', '));
    };

    const handleGenerate = async () => {
        const words = inputText.split(',').map(w => w.trim()).filter(w => w);
        if (words.length === 0) return;
        if (words.length > 5) {
            alert('Max 5 words allowed at once to ensure a focused scenario.');
            return;
        }
        
        setTargetWords(words);
        setPhase('GENERATING');
        
        const data = await generateVocabDrill(words, learningLang, jlptLevel, tone, scenarioCategory);
        if (data.error) {
            alert(data.error);
            setPhase('INPUT');
            return;
        }
        
        setDrillData(data);
        
        // Check if journal has words to review
        const today = new Date().toISOString().slice(0, 10);
        const reviewable = vocabJournal.filter(j => j.lastStudied !== today && j.timesStudied >= 1);
        if (reviewable.length >= 3) {
            const shuffled = [...reviewable].sort(() => 0.5 - Math.random()).slice(0, 3);
            setReviewCards(shuffled);
            setReviewIdx(0);
            setReviewRevealed(false);
            setShowJournalReview(true);
            setPhase('REVIEW');
        } else {
            setPhase('DRILL');
        }
        sessionStartTime.current = Date.now();
        setDrillFirstTryCorrect(0);
        setHintUsedCount(0);
        setRoleplayTurns(0);
        
        // Initialize used words state for Phase 2
        const initialUsedWords = {};
        words.forEach(w => initialUsedWords[w] = false);
        setUsedWords(initialUsedWords);
    };

    const handleOptionSelect = (option) => {
        if (isCorrect !== null) return;
        const currentQ = drillData.questions[currentQuestionIdx];
        setSelectedOption(option);
        
        if (option === currentQ.correct_answer) {
            setIsCorrect(true);
            setDrillFirstTryCorrect(prev => prev + 1);
        } else {
            setIsCorrect(false);
        }
    };

    const handleNextQuestion = () => {
        if (currentQuestionIdx < drillData.questions.length - 1) {
            setCurrentQuestionIdx(prev => prev + 1);
            setSelectedOption(null);
            setIsCorrect(null);
        } else {
            setDrillCompleted(true);
        }
    };

    const startRoleplay = () => {
        setPhase('ROLEPLAY');
        setChatHistory([{
            role: 'system',
            text: `You are in a scenario: ${drillData.scenario_target_lang}. Your goal is to use the following words naturally: ${targetWords.join(', ')}.`
        }]);
        // Start ambient sound
        startAmbientSound();
    };

    const AMBIENT_SOUNDS = {
        cafe: 'https://cdn.pixabay.com/audio/2022/02/23/audio_ea70ad08e0.mp3',
        office: 'https://cdn.pixabay.com/audio/2024/11/04/audio_9c6e2fcaf2.mp3',
        restaurant: 'https://cdn.pixabay.com/audio/2022/02/23/audio_ea70ad08e0.mp3',
        nature: 'https://cdn.pixabay.com/audio/2022/08/02/audio_884fe92c21.mp3',
        city: 'https://cdn.pixabay.com/audio/2021/09/06/audio_0584387e02.mp3',
        rain: 'https://cdn.pixabay.com/audio/2022/05/30/audio_aef48a718d.mp3',
    };

    const getAmbientCategory = (scenario) => {
        if (!scenario) return 'cafe';
        const s = scenario.toLowerCase();
        if (s.match(/office|meeting|business|会議|オフィス|仕事/)) return 'office';
        if (s.match(/restaurant|cafe|coffee|bar|レストラン|カフェ|居酒屋|食/)) return 'cafe';
        if (s.match(/park|garden|nature|mountain|公園|自然|山/)) return 'nature';
        if (s.match(/city|station|airport|train|street|駅|空港|街|電車/)) return 'city';
        if (s.match(/hotel|hospital|clinic|ホテル|病院/)) return 'rain';
        return 'cafe';
    };

    const startAmbientSound = () => {
        try {
            if (ambientRef.current) { ambientRef.current.pause(); }
            const cat = getAmbientCategory(drillData?.scenario || drillData?.scenario_target_lang);
            const url = AMBIENT_SOUNDS[cat] || AMBIENT_SOUNDS.cafe;
            const audio = new Audio(url);
            audio.loop = true;
            audio.volume = 0.12;
            audio.play().catch(() => {});
            ambientRef.current = audio;
        } catch (e) { console.warn('Ambient sound failed:', e); }
    };

    const stopAmbientSound = () => {
        if (ambientRef.current) { ambientRef.current.pause(); ambientRef.current = null; }
    };

    const handleSendMessage = async (overrideText) => {
        const text = typeof overrideText === 'string' ? overrideText : userMessage;
        if (!text.trim() || isReplying) return;
        
        let dynamicInstruction = '';
        if (showHint || grammarCorrection) {
            dynamicInstruction = "The user is struggling. Use simpler vocabulary, shorter sentences, and speak supportively.";
        } else {
            dynamicInstruction = "The user is doing well. Use slightly more advanced native vocabulary and idiomatic expressions to challenge them.";
        }

        const newHistory = [...chatHistory, { role: 'user', text: text }];
        setChatHistory(newHistory);
        setUserMessage('');
        setIsReplying(true);
        setRoleplayFeedback(null);
        setShowHint(false);
        setRoleplayTurns(prev => prev + 1);

        const res = await chatVocabRoleplay(newHistory, targetWords, drillData.scenario_target_lang, text, AI_CHARACTERS.find(c => c.key === aiCharacter)?.prompt || '', learningLang, dynamicInstruction);
        
        if (res.error) {
            alert(res.error);
            setIsReplying(false);
            return;
        }

        setChatHistory([...newHistory, { role: 'ai', text: res.ai_reply, emotion: res.ai_emotion, translation: res.ai_reply_translation, phonetic: res.phonetic_guide }]);
        setUsedWords(prev => ({ ...prev, ...res.user_word_usage }));
        setRoleplayFeedback(res.feedback);
        setGrammarCorrection(res.grammar_correction || null);
        setNuanceFeedback(res.cultural_nuance_advice || null);
        setCurrentHintJa(res.next_reply_hint_ja);
        setCurrentHintEn(res.next_reply_hint_en);
        
        // Auto-play AI response
        if (res.ai_reply) {
            playGeminiTTS(res.ai_reply, aiCharacter, res.ai_emotion);
        }
        
        if (res.all_words_used) {
            generateSpeakingReport([...newHistory, { role: 'ai', text: res.ai_reply }], learningLang).then(report => {
                setSpeakingReport(report);
            });
            setTimeout(() => {
                completeCourse();
            }, 3000);
        }
        
        setIsReplying(false);
    };

    const completeCourse = async () => {
        setPhase('COMPLETE');
        stopAmbientSound();
        const reward = Math.round(targetWords.length * 20 * getStreakBonus(streakData.currentStreak)); // 20 XP per word × streak bonus
        const newXp = xp + reward;
        const newDailyXp = dailyXp + reward;
        
        setXp(newXp);
        setDailyXp(newDailyXp);
        
        if (user) {
            await setDoc(doc(db, "users", user.uid), {
                xp: newXp,
                dailyXp: newDailyXp
            }, { merge: true });
        }
        
        // Save to session history
        const totalQ = drillData?.questions?.length || 1;
        const accuracy = Math.round((drillFirstTryCorrect / totalQ) * 100);
        let rankScore = accuracy;
        if (hintUsedCount === 0) rankScore += 15;
        else if (hintUsedCount <= 2) rankScore += 5;
        if (roleplayTurns <= targetWords.length + 2) rankScore += 10;
        let rank = rankScore >= 95 ? 'S' : rankScore >= 80 ? 'A' : rankScore >= 60 ? 'B' : 'C';
        
        const entry = {
            id: Date.now(),
            words: targetWords,
            level: jlptLevel,
            tone,
            scenario: drillData?.scenario_target_lang || '',
            rank,
            character: aiCharacter,
            lang: learningLang,
            category: scenarioCategory,
            date: new Date().toLocaleDateString('ja-JP')
        };
        const updated = [entry, ...sessionHistory].slice(0, 50); // Keep last 50
        setSessionHistory(updated);
        try { localStorage.setItem('ai_vocab_history', JSON.stringify(updated)); } catch {}

        // Update streak
        const today = new Date().toISOString().slice(0, 10);
        const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        let newStreak = { ...streakData };
        if (newStreak.lastPlayDate === today) {
            // Already played today, no change
        } else if (newStreak.lastPlayDate === yesterday) {
            newStreak.currentStreak += 1;
        } else {
            newStreak.currentStreak = 1;
        }
        newStreak.lastPlayDate = today;
        newStreak.bestStreak = Math.max(newStreak.bestStreak, newStreak.currentStreak);
        setStreakData(newStreak);
        try { localStorage.setItem('ai_vocab_streak', JSON.stringify(newStreak)); } catch {}

        // Update Vocabulary Journal
        const newJournal = [...vocabJournal];
        (drillData?.questions || []).forEach(q => {
            const existing = newJournal.find(j => j.word === q.target_word && j.translation === q.correct_answer);
            if (existing) {
                existing.timesStudied += 1;
                existing.lastStudied = new Date().toISOString().slice(0, 10);
            } else {
                newJournal.push({
                    word: q.target_word,
                    translation: q.correct_answer,
                    example: q.sentence_context?.replace('___', q.correct_answer) || '',
                    level: jlptLevel,
                    category: scenarioCategory || 'general',
                    timesStudied: 1,
                    lastStudied: new Date().toISOString().slice(0, 10),
                    lang: learningLang
                });
            }
        });
        setVocabJournal(newJournal);
        try { localStorage.setItem('ai_vocab_journal', JSON.stringify(newJournal)); } catch {}

        // Check badges
        checkAndUnlockBadge('first_steps');
        if (newJournal.length >= 25) checkAndUnlockBadge('word_hunter');
        if (newJournal.length >= 100) checkAndUnlockBadge('vocab_master');
        if (rank === 'S') checkAndUnlockBadge('perfect_score');
        if (newStreak.currentStreak >= 7) checkAndUnlockBadge('streak_warrior');
        if (newStreak.currentStreak >= 30) checkAndUnlockBadge('marathon');
        // Bilingual badge: check if journal has both 'ja' and 'en' entries
        const langs = [...new Set(newJournal.map(j => j.lang))];
        if (langs.includes('ja') && langs.includes('en')) checkAndUnlockBadge('bilingual');
        // All characters badge: check session history
        const usedChars = [...new Set(updated.map(s => s.character).filter(Boolean))];
        if (usedChars.length >= 5) checkAndUnlockBadge('all_chars');
    };

    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [chatHistory]);

    // Cleanup ambient sound on unmount
    useEffect(() => {
        return () => {
            if (ambientRef.current) { ambientRef.current.pause(); ambientRef.current = null; }
        };
    }, []);

    return (
        <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', color: 'var(--text-primary)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ margin: 0, fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    Learn with AI <span style={{ fontSize: '2rem' }}>🦅</span>
                </h1>
                <button 
                    onClick={() => navigate('/app/dashboard')}
                    style={{ background: 'transparent', border: '1px solid var(--card-border)', color: 'var(--text-secondary)', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer' }}
                >
                    Quit
                </button>
            </div>

            <AnimatePresence mode="wait">
                
                {/* PHASE 1: INPUT */}
                {phase === 'INPUT' && (
                    <motion.div 
                        key="input"
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                        style={{ background: 'var(--card-bg)', padding: '2rem', borderRadius: '16px', border: '1px solid var(--card-border)' }}
                    >
                        <h2 style={{ marginTop: 0, fontSize: '1.2rem' }}>Step 1: Enter your target words</h2>

                        {/* Stats Dashboard */}
                        {stats.totalSessions > 0 && (
                            <div style={{ marginBottom: '1.5rem', background: 'var(--bg-color)', borderRadius: '12px', padding: '1rem', border: '1px solid var(--card-border)' }}>
                                <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: '8px' }}>📊 Your Stats</div>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', textAlign: 'center' }}>
                                    <div>
                                        <div style={{ fontSize: '1.4rem', fontWeight: '900', color: 'var(--primary)' }}>{stats.totalSessions}</div>
                                        <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>sessions</div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#9b59b6' }}>{stats.uniqueWords}</div>
                                        <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>words</div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '1.4rem', fontWeight: '900', color: stats.avgRank === 'S' ? '#FFD700' : stats.avgRank === 'A' ? '#2ecc71' : 'var(--primary)' }}>{stats.avgRank}</div>
                                        <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>avg rank</div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#e74c3c' }}>🔥{stats.streak}</div>
                                        <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>streak</div>
                                    </div>
                                </div>
                                {stats.mostPracticed && (
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '8px', borderTop: '1px solid var(--card-border)', paddingTop: '6px' }}>
                                        📈 Most practiced: <strong style={{ color: 'var(--text-primary)' }}>{stats.mostPracticed[0]}</strong> ({stats.mostPracticed[1]}x)
                                        {stats.bestStreak > stats.streak && <span> · 🏆 Best streak: {stats.bestStreak}</span>}
                                    </div>
                                )}
                                {(() => {
                                    const today = new Date().toISOString().slice(0, 10);
                                    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
                                    if (streakData.currentStreak > 0 && streakData.lastPlayDate !== today && streakData.lastPlayDate === yesterday) {
                                        return <div style={{ fontSize: '0.75rem', color: '#e74c3c', marginTop: '4px', fontWeight: 'bold' }}>⚠️ Play today to keep your {streakData.currentStreak}-day streak!</div>;
                                    }
                                    return null;
                                })()}
                            </div>
                        )}

                        {/* Achievement Badges */}
                        {Object.keys(badges).length > 0 && (
                            <div style={{ marginBottom: '1.5rem', background: 'var(--bg-color)', borderRadius: '12px', padding: '1rem', border: '1px solid var(--card-border)' }}>
                                <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: '8px' }}>🏅 Badges ({Object.keys(badges).length}/{BADGE_DEFS.length})</div>
                                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                    {BADGE_DEFS.map(b => (
                                        <div key={b.id} title={badges[b.id] ? `${b.name}: ${b.desc}` : `🔒 ${b.desc}`} style={{ width: '36px', height: '36px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', background: badges[b.id] ? 'var(--card-bg)' : 'var(--bg-color)', border: `2px solid ${badges[b.id] ? '#FFD700' : 'var(--card-border)'}`, opacity: badges[b.id] ? 1 : 0.3, cursor: 'default', transition: '0.2s' }}>
                                            {badges[b.id] ? b.icon : '🔒'}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Journal + Stats Buttons */}
                        {vocabJournal.length > 0 && (
                            <button
                                onClick={() => setShowJournal(true)}
                                style={{ marginBottom: '1rem', padding: '0.6rem 1.2rem', borderRadius: '8px', background: 'var(--bg-color)', color: 'var(--text-primary)', border: '1px solid var(--card-border)', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer', width: '100%' }}
                            >
                                📝 My Vocabulary Journal ({vocabJournal.length} words)
                            </button>
                        )}

                        {/* Quick Start Presets */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: '8px' }}>⚡ Quick Start</div>
                            <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
                                {PRESETS.map((p, i) => (
                                    <button
                                        key={i}
                                        onClick={() => {
                                            setInputText(p.words);
                                            setJlptLevel(p.level);
                                            setTone(p.tone);
                                            setScenarioCategory(p.cat);
                                            setAiCharacter(p.char);
                                            setLearningLang(p.lang);
                                        }}
                                        style={{ minWidth: '120px', padding: '0.7rem', borderRadius: '12px', background: `linear-gradient(135deg, ${p.color}22, ${p.color}11)`, border: `2px solid ${p.color}44`, cursor: 'pointer', textAlign: 'center', flexShrink: 0, transition: '0.2s' }}
                                    >
                                        <div style={{ fontSize: '1.5rem' }}>{p.icon}</div>
                                        <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-primary)', marginTop: '2px' }}>{p.title}</div>
                                        <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginTop: '1px' }}>{p.level} · {p.lang === 'en' ? '🇬🇧' : '🇯🇵'}</div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Weekly Challenge */}
                        {(() => {
                            const WEEKLY_CHALLENGES = [
                                { title: '🏥 Medical English', words: 'symptom, prescription, diagnosis, appointment, insurance', level: 'N3', tone: 'polite', lang: 'ja', desc: 'Master hospital & clinic vocabulary' },
                                { title: '🍽️ Gourmet Japanese', words: '予約, おすすめ, アレルギー, お会計, 持ち帰り', level: 'N4', tone: 'polite', lang: 'en', desc: 'Order like a local in Japan' },
                                { title: '✈️ Travel Survival', words: 'boarding pass, delayed, gate, customs, luggage', level: 'N4', tone: 'polite', lang: 'ja', desc: 'Navigate airports with confidence' },
                                { title: '💼 Job Interview', words: 'strength, experience, contribution, teamwork, deadline', level: 'N2', tone: 'business', lang: 'ja', desc: 'Ace your next interview' },
                                { title: '🏠 Real Estate Japanese', words: '家賃, 敷金, 間取り, 駅近, 契約', level: 'N3', tone: 'business', lang: 'en', desc: 'Find your dream apartment' },
                                { title: '🎓 Academic Discussion', words: 'hypothesis, evidence, conclusion, perspective, argue', level: 'N2', tone: 'polite', lang: 'ja', desc: 'Debate like a scholar' },
                                { title: '🛒 Shopping Negotiation', words: '割引, 在庫, サイズ, 交換, レシート', level: 'N4', tone: 'casual', lang: 'en', desc: 'Shop smart in Japanese' },
                                { title: '🤝 Keigo Master', words: 'いただく, 存じる, 申す, 伺う, おっしゃる', level: 'N2', tone: 'business', lang: 'en', desc: 'Master Japanese honorifics' },
                            ];
                            const weekNum = Math.floor((Date.now() - new Date('2026-01-01').getTime()) / (7 * 24 * 60 * 60 * 1000));
                            const challenge = WEEKLY_CHALLENGES[weekNum % WEEKLY_CHALLENGES.length];
                            const completed = sessionHistory.some(s => s.words && challenge.words.split(', ').every(w => s.words.includes(w)));

                            return (
                                <div style={{ marginBottom: '1.5rem', padding: '1rem', borderRadius: '12px', background: completed ? 'rgba(46, 204, 113, 0.08)' : 'linear-gradient(135deg, rgba(243, 156, 18, 0.1), rgba(231, 76, 60, 0.05))', border: `2px solid ${completed ? '#2ecc71' : '#f39c12'}`, cursor: completed ? 'default' : 'pointer', transition: '0.2s' }}
                                    onClick={() => {
                                        if (completed) return;
                                        setInputText(challenge.words);
                                        setJlptLevel(challenge.level);
                                        setTone(challenge.tone);
                                        setLearningLang(challenge.lang);
                                    }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <div style={{ fontSize: '0.7rem', fontWeight: 'bold', color: '#f39c12', textTransform: 'uppercase', letterSpacing: '1px' }}>🏆 Weekly Challenge</div>
                                            <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--text-primary)', marginTop: '2px' }}>{challenge.title}</div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>{challenge.desc}</div>
                                        </div>
                                        <div style={{ fontSize: '1.5rem' }}>{completed ? '✅' : '👉'}</div>
                                    </div>
                                    {!completed && (
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '6px', fontStyle: 'italic' }}>
                                            {challenge.words} · {challenge.level} · {challenge.lang === 'en' ? '🇬🇧 Learn English' : '🇯🇵 Learn Japanese'}
                                        </div>
                                    )}
                                </div>
                            );
                        })()}

                        {/* Learning Path */}
                        <button
                            onClick={() => setShowLearningPath(!showLearningPath)}
                            style={{ marginBottom: showLearningPath ? '0' : '1rem', padding: '0.6rem 1.2rem', borderRadius: showLearningPath ? '8px 8px 0 0' : '8px', background: 'var(--bg-color)', color: 'var(--text-primary)', border: '1px solid var(--card-border)', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer', width: '100%', borderBottom: showLearningPath ? 'none' : undefined }}
                        >
                            🗺️ Learning Path {showLearningPath ? '▲' : '▼'}
                        </button>
                        {showLearningPath && (
                            <div style={{ marginBottom: '1rem', padding: '1rem', background: 'var(--bg-color)', border: '1px solid var(--card-border)', borderTop: 'none', borderRadius: '0 0 8px 8px' }}>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center' }}>
                                    {LEARNING_PATH.map((stage, idx) => {
                                        const bestSession = sessionHistory.find(s => s.scenario && SCENARIO_CATEGORIES.find(sc => sc.key === stage.cat && (s.scenario.toLowerCase().includes(sc.desc) || s.scenario.toLowerCase().includes(stage.title.toLowerCase()))));
                                        const directMatch = sessionHistory.filter(s => {
                                            const entry = s;
                                            // Match by checking if any session used this category
                                            return entry.words && entry.level;
                                        });
                                        // Check best rank from sessions that match this category by checking session history categories 
                                        const catSessions = sessionHistory.filter(s => s.category === stage.cat);
                                        const bestRank = catSessions.length > 0 ? catSessions.reduce((best, s) => {
                                            const rankMap = { S: 4, A: 3, B: 2, C: 1 };
                                            return (rankMap[s.rank] || 0) > (rankMap[best] || 0) ? s.rank : best;
                                        }, 'C') : null;
                                        const isCleared = bestRank && ['S', 'A', 'B'].includes(bestRank);
                                        const prevCleared = idx === 0 || (() => {
                                            const prevCatSessions = sessionHistory.filter(s => s.category === LEARNING_PATH[idx - 1].cat);
                                            const prevBest = prevCatSessions.length > 0 ? prevCatSessions.reduce((best, s) => {
                                                const rm = { S: 4, A: 3, B: 2, C: 1 };
                                                return (rm[s.rank] || 0) > (rm[best] || 0) ? s.rank : best;
                                            }, 'C') : null;
                                            return prevBest && ['S', 'A', 'B'].includes(prevBest);
                                        })();
                                        const isUnlocked = idx === 0 || prevCleared;
                                        const rankColor = bestRank === 'S' ? '#FFD700' : bestRank === 'A' ? '#2ecc71' : bestRank === 'B' ? '#3498db' : '#95a5a6';

                                        return (
                                            <div
                                                key={stage.cat}
                                                onClick={() => {
                                                    if (!isUnlocked) return;
                                                    setScenarioCategory(stage.cat);
                                                    setShowLearningPath(false);
                                                }}
                                                style={{ 
                                                    width: '70px', textAlign: 'center', padding: '8px 4px', borderRadius: '12px',
                                                    background: isCleared ? `${rankColor}15` : 'var(--card-bg)',
                                                    border: `2px solid ${isCleared ? rankColor : isUnlocked ? 'var(--card-border)' : 'var(--card-border)'}`,
                                                    opacity: isUnlocked ? 1 : 0.4,
                                                    cursor: isUnlocked ? 'pointer' : 'not-allowed',
                                                    transition: '0.2s',
                                                    position: 'relative'
                                                }}
                                            >
                                                <div style={{ fontSize: '1.3rem' }}>{isUnlocked ? stage.icon : '🔒'}</div>
                                                <div style={{ fontSize: '0.6rem', fontWeight: 'bold', color: 'var(--text-primary)', marginTop: '2px' }}>{stage.title}</div>
                                                {bestRank && <div style={{ fontSize: '0.7rem', fontWeight: '900', color: rankColor, marginTop: '2px' }}>{bestRank}</div>}
                                                {catSessions.length > 0 && <div style={{ fontSize: '0.55rem', color: 'var(--text-secondary)' }}>{catSessions.length}x</div>}
                                            </div>
                                        );
                                    })}
                                    {/* Master badge */}
                                    {(() => {
                                        const allCleared = LEARNING_PATH.every(stage => {
                                            const cs = sessionHistory.filter(s => s.category === stage.cat);
                                            const br = cs.length > 0 ? cs.reduce((best, s) => {
                                                const rm = { S: 4, A: 3, B: 2, C: 1 };
                                                return (rm[s.rank] || 0) > (rm[best] || 0) ? s.rank : best;
                                            }, 'C') : null;
                                            return br && ['S', 'A', 'B'].includes(br);
                                        });
                                        return (
                                            <div style={{ width: '70px', textAlign: 'center', padding: '8px 4px', borderRadius: '12px', background: allCleared ? '#FFD70015' : 'var(--card-bg)', border: `2px solid ${allCleared ? '#FFD700' : 'var(--card-border)'}`, opacity: allCleared ? 1 : 0.3 }}>
                                                <div style={{ fontSize: '1.3rem' }}>{allCleared ? '🏆' : '🔒'}</div>
                                                <div style={{ fontSize: '0.6rem', fontWeight: 'bold', color: allCleared ? '#FFD700' : 'var(--text-secondary)', marginTop: '2px' }}>Master!</div>
                                            </div>
                                        );
                                    })()}
                                </div>
                                <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textAlign: 'center', marginTop: '6px' }}>
                                    Tap a stage to set category · B rank+ to unlock next
                                </div>
                            </div>
                        )}
                        
                        {/* Language Direction Toggle */}
                        <div style={{ display: 'flex', gap: '0', marginBottom: '1.5rem', borderRadius: '10px', overflow: 'hidden', border: '2px solid var(--card-border)' }}>
                            <button
                                onClick={() => setLearningLang('ja')}
                                style={{ flex: 1, padding: '0.7rem', background: learningLang === 'ja' ? 'var(--primary)' : 'var(--bg-color)', color: learningLang === 'ja' ? '#fff' : 'var(--text-secondary)', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.9rem', transition: '0.2s' }}
                            >
                                🇬🇧→🇯🇵 Learn Japanese
                            </button>
                            <button
                                onClick={() => setLearningLang('en')}
                                style={{ flex: 1, padding: '0.7rem', background: learningLang === 'en' ? 'var(--primary)' : 'var(--bg-color)', color: learningLang === 'en' ? '#fff' : 'var(--text-secondary)', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.9rem', transition: '0.2s' }}
                            >
                                🇯🇵→🇬🇧 Learn English
                            </button>
                        </div>

                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                            {learningLang === 'en' 
                                ? '英語で学びたい日本語の単語を入力してください。AIが英語の学習シナリオを生成します。（カンマ区切り）'
                                : 'Enter up to 5 English words you want to practice. AI will generate a custom learning scenario for you. (Comma separated)'
                            }
                        </p>

                        {/* JLPT Level Selector */}
                        <div style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                            {['N5', 'N4', 'N3', 'N2', 'N1'].map(lvl => (
                                <button
                                    key={lvl}
                                    onClick={() => setJlptLevel(lvl)}
                                    style={{
                                        padding: '0.5rem 1.2rem',
                                        borderRadius: '20px',
                                        border: jlptLevel === lvl ? '2px solid var(--primary)' : '2px solid var(--card-border)',
                                        background: jlptLevel === lvl ? 'var(--primary)' : 'var(--bg-color)',
                                        color: jlptLevel === lvl ? '#fff' : 'var(--text-secondary)',
                                        fontWeight: 'bold',
                                        fontSize: '0.9rem',
                                        cursor: 'pointer',
                                        transition: '0.2s'
                                    }}
                                >
                                    {lvl}
                                </button>
                            ))}
                            <span style={{ display: 'flex', alignItems: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem', marginLeft: '8px' }}>
                                📊 Japanese difficulty level
                            </span>
                        </div>

                        {/* Tone Selector */}
                        <div style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                            {[{ key: 'casual', label: '😊 Casual', desc: 'タメ口' }, { key: 'polite', label: '🎓 Polite', desc: '丁寧語' }, { key: 'business', label: '💼 Business', desc: 'ビジネス' }].map(t => (
                                <button
                                    key={t.key}
                                    onClick={() => setTone(t.key)}
                                    style={{
                                        padding: '0.5rem 1rem',
                                        borderRadius: '20px',
                                        border: tone === t.key ? '2px solid var(--primary)' : '2px solid var(--card-border)',
                                        background: tone === t.key ? 'var(--primary)' : 'var(--bg-color)',
                                        color: tone === t.key ? '#fff' : 'var(--text-secondary)',
                                        fontWeight: 'bold',
                                        fontSize: '0.85rem',
                                        cursor: 'pointer',
                                        transition: '0.2s'
                                    }}
                                >
                                    {t.label}
                                </button>
                            ))}
                            <span style={{ display: 'flex', alignItems: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem', marginLeft: '8px' }}>
                                🎭 Conversation tone
                            </span>
                        </div>

                        {/* Scenario Category Picker */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                                {SCENARIO_CATEGORIES.map(cat => (
                                    <button
                                        key={cat.key}
                                        onClick={() => setScenarioCategory(cat.key)}
                                        style={{
                                            padding: '0.6rem 0.4rem',
                                            borderRadius: '10px',
                                            border: scenarioCategory === cat.key ? '2px solid var(--primary)' : '2px solid var(--card-border)',
                                            background: scenarioCategory === cat.key ? 'var(--primary)' : 'var(--bg-color)',
                                            color: scenarioCategory === cat.key ? '#fff' : 'var(--text-secondary)',
                                            fontWeight: 'bold',
                                            fontSize: '0.8rem',
                                            cursor: 'pointer',
                                            transition: '0.2s',
                                            textAlign: 'center'
                                        }}
                                    >
                                        <div style={{ fontSize: '1.2rem' }}>{cat.label.split(' ')[0]}</div>
                                        <div style={{ fontSize: '0.7rem', marginTop: '2px' }}>{cat.desc}</div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* AI Character Persona */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px', fontWeight: 'bold' }}>🤖 Conversation Partner</div>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px' }}>
                                {AI_CHARACTERS.map(ch => (
                                    <button
                                        key={ch.key}
                                        onClick={() => setAiCharacter(ch.key)}
                                        style={{
                                            padding: '0.6rem 0.3rem',
                                            borderRadius: '10px',
                                            border: aiCharacter === ch.key ? '2px solid var(--primary)' : '2px solid var(--card-border)',
                                            background: aiCharacter === ch.key ? 'var(--primary)' : 'var(--bg-color)',
                                            color: aiCharacter === ch.key ? '#fff' : 'var(--text-secondary)',
                                            fontWeight: 'bold',
                                            fontSize: '0.75rem',
                                            cursor: 'pointer',
                                            transition: '0.2s',
                                            textAlign: 'center'
                                        }}
                                    >
                                        <div style={{ fontSize: '1.3rem' }}>{ch.icon}</div>
                                        <div style={{ fontSize: '0.65rem', marginTop: '2px' }}>{ch.name}</div>
                                    </button>
                                ))}
                            </div>
                        </div>
                        
                        <div style={{ display: 'flex', gap: '10px', marginBottom: '1.5rem' }}>
                            <input 
                                type="text"
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                placeholder={learningLang === 'en' ? '例: 交渉, 予算, 会議' : 'e.g. negotiate, compromise, budget'}
                                style={{ flex: 1, padding: '1rem', borderRadius: '8px', border: '2px solid var(--card-border)', background: 'var(--bg-color)', color: 'var(--text-primary)', fontSize: '1rem', outline: 'none' }}
                                onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                                onBlur={(e) => e.target.style.borderColor = 'var(--card-border)'}
                            />
                            <button 
                                onClick={handleSmartSuggest}
                                style={{ background: 'var(--bg-color)', border: '2px solid var(--card-border)', color: 'var(--text-primary)', padding: '0 1rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
                                title="Smart Suggestion"
                            >
                                💡 Pick for me
                            </button>
                        </div>
                        <button 
                            onClick={handleGenerate}
                            disabled={!inputText.trim()}
                            style={{ width: '100%', padding: '1rem', borderRadius: '8px', background: inputText.trim() ? 'var(--primary)' : 'var(--card-border)', color: '#fff', border: 'none', fontSize: '1rem', fontWeight: 'bold', cursor: inputText.trim() ? 'pointer' : 'not-allowed', transition: '0.2s' }}
                        >
                            Generate Course ✨
                        </button>

                        {/* Session History */}
                        {sessionHistory.length > 0 && (
                            <div style={{ marginTop: '1.5rem', borderTop: '1px solid var(--card-border)', paddingTop: '1.5rem' }}>
                                <h3 style={{ margin: '0 0 1rem 0', fontSize: '1rem', color: 'var(--text-secondary)' }}>📚 Past Sessions</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '200px', overflowY: 'auto' }}>
                                    {sessionHistory.map(s => {
                                        const rankColors = { S: '#FFD700', A: '#2ecc71', B: 'var(--primary)', C: 'var(--text-secondary)' };
                                        return (
                                            <button
                                                key={s.id}
                                                onClick={() => { setInputText(s.words.join(', ')); setJlptLevel(s.level); if (s.tone) setTone(s.tone); }}
                                                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.7rem 1rem', borderRadius: '10px', border: '1px solid var(--card-border)', background: 'var(--bg-color)', cursor: 'pointer', textAlign: 'left', color: 'var(--text-primary)', fontSize: '0.85rem' }}
                                            >
                                                <div style={{ flex: 1 }}>
                                                    <div style={{ fontWeight: 'bold', marginBottom: '2px' }}>{s.words.join(', ')}</div>
                                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{s.scenario} · {s.level} · {s.date}</div>
                                                </div>
                                                <span style={{ fontWeight: '900', fontSize: '1.2rem', color: rankColors[s.rank] || 'var(--text-secondary)', marginLeft: '10px' }}>{s.rank}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </motion.div>
                )}

                {/* PHASE 1.5: GENERATING */}
                {phase === 'GENERATING' && (
                    <motion.div 
                        key="generating"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1 }}
                    >
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                            ⚙️
                        </motion.div>
                        <h3 style={{ color: 'var(--primary)' }}>Designing your custom scenario...</h3>
                    </motion.div>
                )}

                {/* PHASE: JOURNAL QUICK REVIEW */}
                {phase === 'REVIEW' && reviewCards.length > 0 && (
                    <motion.div
                        key="review"
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        style={{ textAlign: 'center', padding: '2rem', background: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--card-border)' }}
                    >
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>📓 Quick Review — {reviewIdx + 1} / {reviewCards.length}</div>
                        <div style={{ width: '100%', height: '4px', background: 'var(--card-border)', borderRadius: '2px', marginBottom: '1.5rem', overflow: 'hidden' }}>
                            <div style={{ width: `${((reviewIdx + 1) / reviewCards.length) * 100}%`, height: '100%', background: 'var(--primary)', borderRadius: '2px', transition: 'width 0.4s ease' }} />
                        </div>

                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                            Studied {reviewCards[reviewIdx].timesStudied}x · {reviewCards[reviewIdx].level}
                        </div>
                        <div style={{ fontSize: '2rem', fontWeight: '900', color: 'var(--text-primary)', marginBottom: '1rem' }}>
                            {reviewCards[reviewIdx].word}
                        </div>

                        {reviewRevealed ? (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                                <div style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#2ecc71', marginBottom: '0.5rem' }}>
                                    {reviewCards[reviewIdx].translation}
                                </div>
                                {reviewCards[reviewIdx].example && (
                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontStyle: 'italic', marginBottom: '1.5rem' }}>
                                        例: {reviewCards[reviewIdx].example}
                                    </div>
                                )}
                                <button
                                    onClick={() => {
                                        if (reviewIdx < reviewCards.length - 1) {
                                            setReviewIdx(prev => prev + 1);
                                            setReviewRevealed(false);
                                        } else {
                                            setPhase('DRILL');
                                        }
                                    }}
                                    style={{ padding: '0.8rem 2rem', borderRadius: '8px', background: 'var(--primary)', color: '#fff', border: 'none', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer' }}
                                >
                                    {reviewIdx < reviewCards.length - 1 ? 'Next ➡️' : '✅ Start Drill!'}
                                </button>
                            </motion.div>
                        ) : (
                            <button
                                onClick={() => setReviewRevealed(true)}
                                style={{ padding: '1rem 3rem', borderRadius: '12px', background: 'var(--bg-color)', color: 'var(--text-primary)', border: '2px solid var(--card-border)', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer' }}
                            >
                                👀 Reveal Answer
                            </button>
                        )}

                        <div style={{ marginTop: '1rem' }}>
                            <button
                                onClick={() => setPhase('DRILL')}
                                style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', fontSize: '0.85rem', cursor: 'pointer', textDecoration: 'underline' }}
                            >
                                Skip Review →
                            </button>
                        </div>
                    </motion.div>
                )}

                {/* PHASE 2: DRILL */}
                {phase === 'DRILL' && !drillCompleted && drillData && (
                    <motion.div 
                        key="drill"
                        initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}
                        style={{ background: 'var(--card-bg)', padding: '2rem', borderRadius: '16px', border: '1px solid var(--card-border)', position: 'relative', overflow: 'hidden' }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            <span style={{ background: 'var(--bg-color)', padding: '0.3rem 0.8rem', borderRadius: '20px' }}>
                                Scenario: {drillData.scenario_target_lang}
                            </span>
                            <span>{currentQuestionIdx + 1} / {drillData.questions.length}</span>
                        </div>
                        
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                            <button 
                                onClick={() => playGeminiTTS(drillData.questions[currentQuestionIdx].sentence_context.replace('___', isCorrect === null ? 'まるまる' : drillData.questions[currentQuestionIdx].correct_answer), aiCharacter, 'neutral')}
                                style={{ background: 'var(--primary)', color: '#fff', border: 'none', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0, marginTop: '5px' }}
                            >
                                🔊
                            </button>
                            <div>
                                <h2 style={{ fontSize: '1.4rem', margin: '0 0 0.5rem 0', lineHeight: '1.5' }}>
                                    {drillData.questions[currentQuestionIdx].sentence_context.split('___').map((part, i, arr) => (
                                        <React.Fragment key={i}>
                                            {part}
                                            {i < arr.length - 1 && <span style={{ borderBottom: '2px solid var(--primary)', color: 'var(--primary)', padding: '0 10px', margin: '0 5px' }}>{isCorrect === null ? ' ? ' : drillData.questions[currentQuestionIdx].correct_answer}</span>}
                                        </React.Fragment>
                                    ))}
                                </h2>
                                {drillData.questions[currentQuestionIdx].english_translation && (
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginTop: 0, marginBottom: '2rem', fontStyle: 'italic' }}>
                                        "{drillData.questions[currentQuestionIdx].english_translation}"
                                    </p>
                                )}
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            {drillData.questions[currentQuestionIdx].options.map((opt, i) => {
                                let bg = 'var(--bg-color)';
                                let borderColor = 'var(--card-border)';
                                let color = 'var(--text-primary)';
                                
                                if (isCorrect !== null) {
                                    if (opt === drillData.questions[currentQuestionIdx].correct_answer) {
                                        bg = 'rgba(46, 204, 113, 0.1)';
                                        borderColor = '#2ecc71';
                                        color = '#2ecc71';
                                    } else if (opt === selectedOption) {
                                        bg = 'rgba(231, 76, 60, 0.1)';
                                        borderColor = '#e74c3c';
                                        color = '#e74c3c';
                                    }
                                } else if (opt === selectedOption) {
                                    borderColor = 'var(--primary)';
                                }

                                return (
                                    <button 
                                        key={i}
                                        onClick={() => handleOptionSelect(opt)}
                                        disabled={isCorrect !== null}
                                        style={{ background: bg, border: `2px solid ${borderColor}`, color: color, padding: '1rem', borderRadius: '8px', fontSize: '1rem', cursor: isCorrect !== null ? 'default' : 'pointer', transition: '0.2s', textAlign: 'center' }}
                                    >
                                        {opt}
                                    </button>
                                );
                            })}
                        </div>

                        <AnimatePresence>
                            {isCorrect !== null && (
                                <motion.div 
                                    initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                                    style={{ marginTop: '2rem', padding: '1.5rem', borderRadius: '8px', background: isCorrect ? 'rgba(46, 204, 113, 0.1)' : 'rgba(231, 76, 60, 0.1)', border: `1px solid ${isCorrect ? '#2ecc71' : '#e74c3c'}` }}
                                >
                                    <h3 style={{ margin: '0 0 0.5rem 0', color: isCorrect ? '#2ecc71' : '#e74c3c' }}>
                                        {isCorrect ? 'Correct! 🎉' : 'Incorrect'}
                                    </h3>
                                    <p style={{ margin: '0 0 1rem 0', fontSize: '0.95rem' }}>
                                        {drillData.questions[currentQuestionIdx].explanation}
                                    </p>
                                    <button 
                                        onClick={handleNextQuestion}
                                        style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: isCorrect ? '#2ecc71' : '#e74c3c', color: '#fff', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}
                                    >
                                        {currentQuestionIdx < drillData.questions.length - 1 ? 'Next Question' : 'Finish Drill'}
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                )}

                {/* PHASE 2.5: DRILL COMPLETE TRANSITION */}
                {phase === 'DRILL' && drillCompleted && (
                    <motion.div 
                        key="drill_complete"
                        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                        style={{ textAlign: 'center', padding: '3rem', background: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--card-border)' }}
                    >
                        <span style={{ fontSize: '4rem' }}>🎭</span>
                        <h2>Drill Completed!</h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                            You've learned the definitions. Now, it's time to use them in a real conversation.
                            <br/><br/>
                            Scenario: <strong>{drillData.scenario_target_lang}</strong>
                        </p>
                        <button 
                            onClick={startRoleplay}
                            style={{ padding: '1rem 2rem', borderRadius: '8px', background: 'var(--primary)', color: '#fff', border: 'none', fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 15px rgba(25, 146, 212, 0.3)' }}
                        >
                            Start Roleplay
                        </button>
                    </motion.div>
                )}

                {/* PHASE 3: ROLEPLAY */}
                {phase === 'ROLEPLAY' && (
                    <motion.div 
                        key="roleplay"
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        style={{ display: 'flex', flexDirection: 'column', flex: 1, background: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--card-border)', overflow: 'hidden' }}
                    >
                        {/* Status Bar */}
                        <div style={{ padding: '1rem', background: 'var(--bg-color)', borderBottom: '1px solid var(--card-border)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                <div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Scenario</div>
                                    <div style={{ fontWeight: 'bold' }}>{drillData.scenario_target_lang}</div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                                        {Object.values(usedWords).filter(v => v).length}/{targetWords.length} words
                                    </div>
                                    <button
                                        onClick={() => { setAmbientMuted(m => { const next = !m; if (ambientRef.current) ambientRef.current.muted = next; return next; }); }}
                                        style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1.1rem', padding: 0 }}
                                        title={ambientMuted ? 'Unmute ambient' : 'Mute ambient'}
                                    >
                                        {ambientMuted ? '🔇' : '🔊'}
                                    </button>
                                </div>
                            </div>
                            {/* Live Word Tracker */}
                            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '8px' }}>
                                {targetWords.map(w => (
                                    <motion.span 
                                        key={w} 
                                        animate={usedWords[w] ? { scale: [1, 1.3, 1], rotate: [0, -5, 5, 0] } : {}}
                                        transition={{ duration: 0.4 }}
                                        style={{ padding: '0.3rem 0.7rem', borderRadius: '14px', fontSize: '0.8rem', background: usedWords[w] ? 'rgba(46, 204, 113, 0.15)' : 'var(--card-bg)', color: usedWords[w] ? '#2ecc71' : 'var(--text-secondary)', border: `1.5px solid ${usedWords[w] ? '#2ecc71' : 'var(--card-border)'}`, fontWeight: usedWords[w] ? 'bold' : 'normal', display: 'inline-block', transition: 'background 0.3s, border 0.3s' }}>
                                        {usedWords[w] ? '✨✅' : '⬜'} {w}
                                    </motion.span>
                                ))}
                            </div>
                            {/* Progress Bar */}
                            <div style={{ width: '100%', height: '6px', background: 'var(--card-border)', borderRadius: '3px', overflow: 'hidden' }}>
                                <div style={{ width: `${(Object.values(usedWords).filter(v => v).length / targetWords.length) * 100}%`, height: '100%', background: 'linear-gradient(90deg, #2ecc71, #27ae60)', borderRadius: '3px', transition: 'width 0.5s ease' }} />
                            </div>
                        </div>

                        {/* Chat Area */}
                        <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://image.pollinations.ai/prompt/${encodeURIComponent(drillData?.image_prompt || drillData?.scenario || 'conversation')}?width=1024&height=1024&nologo=true')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                            {chatHistory.filter(m => m.role !== 'system').length === 0 && (
                                <div style={{ textAlign: 'center', margin: 'auto' }}>
                                    <span style={{ backgroundColor: 'rgba(0,0,0,0.6)', color: '#fff', padding: '8px 16px', borderRadius: '20px', fontSize: '0.9rem', backdropFilter: 'blur(4px)' }}>
                                        You are initiating the conversation. Type your first message!
                                    </span>
                                </div>
                            )}
                            
                            {chatHistory.filter(m => m.role !== 'system').map((msg, i) => (
                                <div key={i} style={{ alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '80%', background: msg.role === 'user' ? 'var(--primary)' : 'var(--bg-color)', color: msg.role === 'user' ? '#fff' : 'var(--text-primary)', padding: '1rem', borderRadius: '16px', borderBottomRightRadius: msg.role === 'user' ? '4px' : '16px', borderBottomLeftRadius: msg.role === 'ai' ? '4px' : '16px', border: msg.role === 'ai' ? '1px solid var(--card-border)' : 'none', display: 'flex', gap: '10px', alignItems: 'center' }}>
                                    {msg.role === 'ai' && (
                                        <div style={{ marginRight: '10px', fontSize: '1.5rem' }}>
                                            {msg.emotion === 'cheerful' ? '😄' : msg.emotion === 'strict' ? '🧐' : msg.emotion === 'disappointed' ? '😞' : msg.emotion === 'surprised' ? '😲' : msg.emotion === 'angry' ? '😠' : msg.emotion === 'warm' ? '😊' : msg.emotion === 'sad' ? '😢' : '😐'}
                                        </div>
                                    )}
                                    <div>
                                        <div>{msg.text}</div>
                                        {msg.phonetic && (
                                            <div style={{ fontSize: '0.8rem', color: msg.role === 'ai' ? 'var(--text-secondary)' : 'rgba(255,255,255,0.7)', marginTop: '4px', fontStyle: 'italic' }}>
                                                {msg.phonetic}
                                            </div>
                                        )}
                                    </div>
                                    {msg.role === 'ai' && (
                                        <button onClick={() => msg.role === 'ai' ? playGeminiTTS(msg.text, aiCharacter, msg.emotion) : playTTS(msg.text)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1.2rem', padding: 0 }}>🔊</button>
                                    )}
                                </div>
                            ))}
                            {isReplying && (
                                <div style={{ alignSelf: 'flex-start', background: 'var(--bg-color)', padding: '1rem', borderRadius: '16px', border: '1px solid var(--card-border)', color: 'var(--text-secondary)' }}>
                                    <motion.span animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5 }}>●</motion.span>
                                    <motion.span animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }} style={{ margin: '0 4px' }}>●</motion.span>
                                    <motion.span animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }}>●</motion.span>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Feedback Banner */}
                        <AnimatePresence>
                            {roleplayFeedback && (
                                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ background: 'rgba(241, 196, 15, 0.1)', borderTop: '1px solid #f1c40f', padding: '1rem', color: '#f39c12', fontSize: '0.9rem', textAlign: 'center' }}>
                                    💡 {roleplayFeedback}
                                </motion.div>
                            )}
                            {showHint && currentHintJa && (
                                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ background: 'rgba(46, 204, 113, 0.1)', borderTop: '1px solid #2ecc71', padding: '1rem', color: '#27ae60', fontSize: '0.9rem', textAlign: 'center' }}>
                                    <strong>Hint:</strong> Try saying: "{currentHintJa}" <br/>
                                    <em>({currentHintEn})</em>
                                </motion.div>
                            )}
                            {grammarCorrection && (
                                <motion.div key={grammarCorrection.original} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1, x: [-8, 8, -8, 8, 0] }} transition={{ x: { duration: 0.4 } }} exit={{ height: 0, opacity: 0 }} style={{ background: 'rgba(231, 76, 60, 0.08)', borderTop: '1px solid #e74c3c', padding: '1rem', fontSize: '0.9rem' }}>
                                    <div style={{ marginBottom: '6px' }}>
                                        <span style={{ color: '#e74c3c', fontWeight: 'bold' }}>❌ </span>
                                        <span style={{ textDecoration: 'line-through', color: '#e74c3c' }}>{grammarCorrection.original}</span>
                                        <span style={{ margin: '0 8px', color: 'var(--text-secondary)' }}>→</span>
                                        <span style={{ color: '#27ae60', fontWeight: 'bold' }}>⭕ {grammarCorrection.corrected}</span>
                                    </div>
                                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{grammarCorrection.explanation}</div>
                                </motion.div>
                            )}
                            {nuanceFeedback && (
                                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ background: 'rgba(155, 89, 182, 0.1)', borderTop: '1px solid #9b59b6', padding: '1rem', color: '#8e44ad', fontSize: '0.9rem', textAlign: 'left' }}>
                                    <strong style={{ display: 'block', marginBottom: '4px' }}>🤝 Cultural Nuance</strong>
                                    {nuanceFeedback}
                                </motion.div>
                            )}
                        </AnimatePresence>
                        
                        {/* SOS Panel */}
                        <AnimatePresence>
                            {sosMode && (
                                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ background: 'var(--bg-color)', borderTop: '1px solid var(--card-border)', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <input 
                                            type="text" 
                                            value={sosText} 
                                            onChange={e => setSosText(e.target.value)} 
                                            placeholder="母語で入力（例: 領収書をくださいって何て言う？）" 
                                            style={{ flex: 1, padding: '0.8rem', borderRadius: '12px', border: '1px solid var(--card-border)', background: 'var(--card-bg)', color: 'var(--text-primary)', outline: 'none' }}
                                        />
                                        <button 
                                            onClick={async () => {
                                                if (!sosText.trim()) return;
                                                setIsSosLoading(true);
                                                const suggestions = await askSosTranslation(sosText, drillData.scenario_target_lang);
                                                setSosSuggestions(suggestions);
                                                setIsSosLoading(false);
                                            }}
                                            disabled={isSosLoading || !sosText.trim()}
                                            style={{ padding: '0.8rem 1.5rem', borderRadius: '12px', background: 'var(--primary)', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
                                        >
                                            {isSosLoading ? '⏳' : '翻訳'}
                                        </button>
                                        <button onClick={() => { setSosMode(false); setSosText(''); setSosSuggestions(null); }} style={{ padding: '0.8rem', borderRadius: '12px', background: 'transparent', color: 'var(--text-secondary)', border: '1px solid var(--card-border)', cursor: 'pointer' }}>
                                            ✕
                                        </button>
                                    </div>
                                    {sosSuggestions && (
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '10px' }}>
                                            {sosSuggestions.map((sug, i) => (
                                                <button key={i} onClick={() => { setUserMessage(sug); setSosMode(false); setSosText(''); setSosSuggestions(null); }} style={{ textAlign: 'left', padding: '0.8rem', background: 'var(--card-bg)', border: '1px solid var(--primary)', borderRadius: '8px', color: 'var(--primary)', cursor: 'pointer', transition: '0.2s' }}>
                                                    {sug}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Input Area */}
                        <div style={{ padding: '1rem', background: 'var(--bg-color)', borderTop: '1px solid var(--card-border)', display: 'flex', gap: '10px' }}>
                            {currentHintJa && (
                                <button 
                                    onClick={() => { setShowHint(true); setHintUsedCount(prev => prev + 1); }}
                                    style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '25px', padding: '0 1rem', cursor: 'pointer', fontSize: '1.2rem' }}
                                    title="Show Hint"
                                >
                                    💡
                                </button>
                            )}
                            <button 
                                onClick={() => setSosMode(!sosMode)}
                                style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '25px', padding: '0 1rem', cursor: 'pointer', fontSize: '1.2rem' }}
                                title="SOS: How to say?"
                            >
                                🆘
                            </button>
                            {/* Mic Button (Voice Input) */}
                            {('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) && (
                                <button
                                    onClick={() => {
                                        if (isListening) {
                                            recognitionRef.current?.stop();
                                            setIsListening(false);
                                            return;
                                        }
                                        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
                                        const recognition = new SR();
                                        recognition.lang = learningLang === 'en' ? 'en-US' : 'ja-JP';
                                        recognition.interimResults = true;
                                        recognition.continuous = false;
                                        recognitionRef.current = recognition;
                                        
                                        recognition.onresult = (e) => {
                                            const transcript = Array.from(e.results).map(r => r[0].transcript).join('');
                                            setUserMessage(transcript);
                                            if (e.results[0].isFinal) {
                                                setIsListening(false);
                                                handleSendMessage(transcript);
                                            }
                                        };
                                        recognition.onerror = () => setIsListening(false);
                                        recognition.onend = () => setIsListening(false);
                                        recognition.start();
                                        setIsListening(true);
                                        checkAndUnlockBadge('voice_actor');
                                    }}
                                    disabled={isReplying}
                                    style={{ width: '50px', height: '50px', borderRadius: '25px', background: isListening ? '#e74c3c' : 'var(--card-bg)', color: isListening ? '#fff' : 'var(--text-primary)', border: isListening ? 'none' : '1px solid var(--card-border)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', animation: isListening ? 'pulse 1.5s infinite' : 'none' }}
                                    title={isListening ? 'Stop' : (learningLang === 'en' ? 'Speak English' : 'Speak Japanese')}
                                >
                                    🎤
                                </button>
                            )}
                            <input 
                                type="text"
                                value={userMessage}
                                onChange={(e) => setUserMessage(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                placeholder={isListening ? '🎤 Listening...' : 'Type your Japanese response...'}
                                disabled={isReplying}
                                style={{ flex: 1, padding: '1rem', borderRadius: '24px', border: isListening ? '2px solid #e74c3c' : '1px solid var(--card-border)', background: 'var(--card-bg)', color: 'var(--text-primary)', fontSize: '1rem', outline: 'none' }}
                            />
                            <button 
                                onClick={handleSendMessage}
                                disabled={!userMessage.trim() || isReplying}
                                style={{ width: '50px', height: '50px', borderRadius: '25px', background: userMessage.trim() && !isReplying ? 'var(--primary)' : 'var(--card-border)', color: '#fff', border: 'none', cursor: userMessage.trim() && !isReplying ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                                ⇧
                            </button>
                        </div>
                        <style>{`@keyframes pulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(231,76,60,0.4); } 50% { box-shadow: 0 0 0 12px rgba(231,76,60,0); } }`}</style>
                    </motion.div>
                )}

                {phase === 'COMPLETE' && (() => {
                    const totalQuestions = drillData?.questions?.length || 1;
                    const drillAccuracy = Math.round((drillFirstTryCorrect / totalQuestions) * 100);
                    const elapsedMs = sessionStartTime.current ? Date.now() - sessionStartTime.current : 0;
                    const elapsedMin = Math.floor(elapsedMs / 60000);
                    const elapsedSec = Math.floor((elapsedMs % 60000) / 1000);
                    
                    // Rank Calculation
                    let rankScore = drillAccuracy;
                    if (hintUsedCount === 0) rankScore += 15;
                    else if (hintUsedCount <= 2) rankScore += 5;
                    if (roleplayTurns <= targetWords.length + 2) rankScore += 10;
                    
                    let rank, rankColor, rankEmoji;
                    if (rankScore >= 95) { rank = 'S'; rankColor = '#FFD700'; rankEmoji = '🌟'; }
                    else if (rankScore >= 80) { rank = 'A'; rankColor = '#2ecc71'; rankEmoji = '🎉'; }
                    else if (rankScore >= 60) { rank = 'B'; rankColor = 'var(--primary)'; rankEmoji = '👍'; }
                    else { rank = 'C'; rankColor = 'var(--text-secondary)'; rankEmoji = '💪'; }

                    return (
                    <motion.div 
                        key="complete"
                        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                        style={{ textAlign: 'center', padding: '2.5rem 2rem', background: 'var(--card-bg)', borderRadius: '16px', border: `2px solid ${rankColor}` }}
                    >
                        {/* Rank Badge */}
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2, bounce: 0.5 }}>
                            <div style={{ fontSize: '3.5rem', fontWeight: '900', color: rankColor, marginBottom: '0.5rem' }}>
                                {rankEmoji} Rank {rank}
                            </div>
                        </motion.div>
                        <h2 style={{ color: 'var(--text-primary)', margin: '0 0 0.5rem 0' }}>Mission Accomplished!</h2>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '2rem' }}>
                            Scenario: {drillData?.scenario_target_lang} · Level: {jlptLevel}
                        </p>

                        {/* Radar Chart */}
                        {(() => {
                            const vocabScore = Math.min(100, Math.round((targetWords.length / Math.max(1, roleplayTurns)) * 100 + 20));
                            const grammarMistakes = chatHistory.filter(m => m.grammar_correction).length;
                            const grammarScore = Math.max(0, 100 - (grammarMistakes * 15));
                            const speedScore = Math.max(0, 100 - Math.max(0, roleplayTurns - targetWords.length) * 10);
                            const accScore = drillAccuracy;
                            
                            const size = 180;
                            const cx = size / 2;
                            const cy = size / 2;
                            const maxR = size / 2 * 0.7; // leave room for labels
                            const getPt = (val, deg) => {
                                const r = maxR * (val / 100);
                                const a = (deg - 90) * Math.PI / 180;
                                return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
                            };
                            const dataPts = `${getPt(grammarScore, 0)} ${getPt(vocabScore, 90)} ${getPt(speedScore, 180)} ${getPt(accScore, 270)}`;
                            
                            const getGrid = (pct) => `${getPt(pct, 0)} ${getPt(pct, 90)} ${getPt(pct, 180)} ${getPt(pct, 270)}`;
                            
                            return (
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
                                    <h3 style={{ color: 'var(--text-primary)', margin: '0 0 1rem 0' }}>Performance Analysis</h3>
                                    <svg width={size} height={size} style={{ overflow: 'visible' }}>
                                        {/* Grids */}
                                        {[25, 50, 75, 100].map(pct => (
                                            <polygon key={pct} points={getGrid(pct)} fill="none" stroke="var(--card-border)" strokeWidth="1" />
                                        ))}
                                        {/* Axes */}
                                        <line x1={cx} y1={cy - maxR} x2={cx} y2={cy + maxR} stroke="var(--card-border)" />
                                        <line x1={cx - maxR} y1={cy} x2={cx + maxR} y2={cy} stroke="var(--card-border)" />
                                        
                                        {/* Data Polygon */}
                                        <polygon points={dataPts} fill={`${rankColor}44`} stroke={rankColor} strokeWidth="2" />
                                        
                                        {/* Points */}
                                        <circle cx={getPt(grammarScore, 0).split(',')[0]} cy={getPt(grammarScore, 0).split(',')[1]} r="4" fill={rankColor} />
                                        <circle cx={getPt(vocabScore, 90).split(',')[0]} cy={getPt(vocabScore, 90).split(',')[1]} r="4" fill={rankColor} />
                                        <circle cx={getPt(speedScore, 180).split(',')[0]} cy={getPt(speedScore, 180).split(',')[1]} r="4" fill={rankColor} />
                                        <circle cx={getPt(accScore, 270).split(',')[0]} cy={getPt(accScore, 270).split(',')[1]} r="4" fill={rankColor} />
                                        
                                        {/* Labels */}
                                        <text x={cx} y={cy - maxR - 10} textAnchor="middle" fill="var(--text-secondary)" fontSize="0.75rem" fontWeight="bold">Grammar</text>
                                        <text x={cx + maxR + 10} y={cy + 4} textAnchor="start" fill="var(--text-secondary)" fontSize="0.75rem" fontWeight="bold">Vocab</text>
                                        <text x={cx} y={cy + maxR + 15} textAnchor="middle" fill="var(--text-secondary)" fontSize="0.75rem" fontWeight="bold">Tempo</text>
                                        <text x={cx - maxR - 10} y={cy + 4} textAnchor="end" fill="var(--text-secondary)" fontSize="0.75rem" fontWeight="bold">Accuracy</text>
                                    </svg>
                                </div>
                            );
                        })()}

                        {/* Stats Grid */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '2rem', textAlign: 'center' }}>
                            <div style={{ background: 'var(--bg-color)', padding: '1rem', borderRadius: '12px' }}>
                                <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: drillAccuracy === 100 ? '#2ecc71' : 'var(--primary)' }}>{drillAccuracy}%</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>Drill Accuracy</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{drillFirstTryCorrect}/{totalQuestions} first try</div>
                            </div>
                            <div style={{ background: 'var(--bg-color)', padding: '1rem', borderRadius: '12px' }}>
                                <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: roleplayTurns <= targetWords.length + 2 ? '#2ecc71' : 'var(--primary)' }}>{roleplayTurns}</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>Chat Turns</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{targetWords.length} words used</div>
                            </div>
                            <div style={{ background: 'var(--bg-color)', padding: '1rem', borderRadius: '12px' }}>
                                <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: hintUsedCount === 0 ? '#2ecc71' : '#f39c12' }}>{hintUsedCount}</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>Hints Used</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{hintUsedCount === 0 ? 'Perfect! 🔥' : 'Try fewer next time'}</div>
                            </div>
                            <div style={{ background: 'var(--bg-color)', padding: '1rem', borderRadius: '12px' }}>
                                <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'var(--primary)' }}>{elapsedMin}:{String(elapsedSec).padStart(2, '0')}</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>Time</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Total session</div>
                            </div>
                        </div>

                        {/* Speaking Report */}
                        {speakingReport ? (
                            <div style={{ background: 'linear-gradient(135deg, var(--card-bg), var(--bg-color))', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--card-border)', marginBottom: '2rem', textAlign: 'left', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem' }}>
                                    <div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>Estimated Level</div>
                                        <div style={{ fontSize: '2.5rem', fontWeight: '900', color: 'var(--primary)', lineHeight: '1' }}>{speakingReport.estimated_cefr}</div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>{learningLang === 'en' ? 'TOEIC Speaking' : 'Speaking Score'}</div>
                                        <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#2ecc71', lineHeight: '1' }}>{speakingReport.score_out_of_200} <span style={{fontSize:'1rem', color:'var(--text-secondary)'}}>/ 200</span></div>
                                    </div>
                                </div>
                                <div style={{ fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '0.8rem', lineHeight: '1.5' }}>
                                    <span style={{color: '#2ecc71', fontWeight: 'bold'}}>⭐ 素晴らしい点:</span> {speakingReport.strong_point}
                                </div>
                                <div style={{ fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: '1.5' }}>
                                    <span style={{color: '#f39c12', fontWeight: 'bold'}}>📈 改善ポイント:</span> {speakingReport.area_for_improvement}
                                </div>
                            </div>
                        ) : (
                            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem' }}>
                                ⏳ Analyzing your speech performance...
                            </div>
                        )}
                        
                        {/* What If: Conversation Replay with Branch Points */}
                        <div style={{ marginBottom: '2rem', textAlign: 'left' }}>
                            <div style={{ fontWeight: 'bold', fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '0.8rem', textAlign: 'center' }}>🌿 Conversation — tap a message to try a different response</div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '300px', overflowY: 'auto', padding: '0.5rem', background: 'var(--bg-color)', borderRadius: '12px' }}>
                                {chatHistory.filter(m => m.role !== 'system').map((msg, i, arr) => (
                                    <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                                        <div style={{ maxWidth: '85%', padding: '0.6rem 1rem', borderRadius: '12px', fontSize: '0.85rem', background: msg.role === 'user' ? 'var(--primary)' : 'var(--card-bg)', color: msg.role === 'user' ? '#fff' : 'var(--text-primary)', border: msg.role === 'ai' ? '1px solid var(--card-border)' : 'none' }}>
                                            {msg.text}
                                        </div>
                                        {msg.role === 'user' && (
                                            <button 
                                                onClick={() => {
                                                    // Find the index in the FULL chatHistory (including system)
                                                    const fullHistory = chatHistory;
                                                    const nonSystemMessages = fullHistory.filter(m => m.role !== 'system');
                                                    const targetMsg = nonSystemMessages[i];
                                                    const fullIdx = fullHistory.indexOf(targetMsg);
                                                    
                                                    // Truncate chatHistory to just before this user message
                                                    const truncated = fullHistory.slice(0, fullIdx);
                                                    setChatHistory(truncated);
                                                    
                                                    // Recalculate usedWords from remaining history
                                                    const resetWords = {};
                                                    targetWords.forEach(w => resetWords[w] = false);
                                                    setUsedWords(resetWords);
                                                    
                                                    // Reset feedback states
                                                    setGrammarCorrection(null);
                                                    setNuanceFeedback(null);
                                                    setRoleplayFeedback(null);
                                                    setShowHint(false);
                                                    setIsReplying(false);
                                                    setDrillCompleted(true);
                                                    setPhase('ROLEPLAY');
                                                }}
                                                style={{ marginTop: '3px', padding: '2px 10px', borderRadius: '10px', background: 'transparent', color: 'var(--text-secondary)', border: '1px dashed var(--card-border)', fontSize: '0.7rem', cursor: 'pointer', transition: '0.2s' }}
                                            >
                                                ↩️ What if...?
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* XP Reward + Streak Bonus */}
                        <div style={{ display: 'inline-block', background: 'var(--bg-color)', padding: '1rem 2.5rem', borderRadius: '16px', border: '2px solid #f1c40f', marginBottom: '2rem' }}>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Reward</div>
                            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#f1c40f' }}>+{Math.round(targetWords.length * 20 * getStreakBonus(streakData.currentStreak))} XP</div>
                            {getStreakBonus(streakData.currentStreak) > 1 && (
                                <div style={{ fontSize: '0.8rem', color: '#e74c3c', fontWeight: 'bold', marginTop: '4px' }}>
                                    🔥 Streak Bonus: x{getStreakBonus(streakData.currentStreak)} ({streakData.currentStreak} days)
                                </div>
                            )}
                        </div>

                        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                            {/* Level Up Button */}
                            {(() => {
                                const levels = ['N5', 'N4', 'N3', 'N2', 'N1'];
                                const tones = ['casual', 'polite', 'business'];
                                const curLvlIdx = levels.indexOf(jlptLevel);
                                const curToneIdx = tones.indexOf(tone);
                                const canLevelUp = curLvlIdx < levels.length - 1 || curToneIdx < tones.length - 1;
                                
                                if (!canLevelUp) return null;
                                
                                const nextToneIdx = curToneIdx < tones.length - 1 ? curToneIdx + 1 : 0;
                                const nextLvlIdx = nextToneIdx === 0 ? Math.min(curLvlIdx + 1, levels.length - 1) : curLvlIdx;
                                const nextLevel = levels[nextLvlIdx];
                                const nextTone = tones[nextToneIdx];
                                const toneLabels = { casual: 'Casual', polite: 'Polite', business: 'Business' };
                                
                                return (
                                    <button 
                                        onClick={async () => {
                                            setJlptLevel(nextLevel);
                                            setTone(nextTone);
                                            setPhase('GENERATING');
                                            setDrillCompleted(false);
                                            setCurrentQuestionIdx(0);
                                            setSelectedOption(null);
                                            setIsCorrect(null);
                                            setChatHistory([]);
                                            setUsedWords({});
                                            setGrammarCorrection(null);
                                            const data = await generateVocabDrill(targetWords, learningLang, nextLevel, nextTone);
                                            if (data.error) { alert(data.error); setPhase('INPUT'); return; }
                                            setDrillData(data);
                                            setPhase('DRILL');
                                            sessionStartTime.current = Date.now();
                                            setDrillFirstTryCorrect(0);
                                            setHintUsedCount(0);
                                            setRoleplayTurns(0);
                                            const iuw = {}; targetWords.forEach(w => iuw[w] = false); setUsedWords(iuw);
                                        }}
                                        style={{ padding: '1rem 2rem', borderRadius: '8px', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: '#fff', border: 'none', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 15px rgba(245, 87, 108, 0.3)' }}
                                    >
                                        ⬆️ Level Up → {nextLevel} {toneLabels[nextTone]}
                                    </button>
                                );
                            })()}
                            <button 
                                onClick={() => { setPhase('INPUT'); setDrillData(null); setDrillCompleted(false); setCurrentQuestionIdx(0); setInputText(''); setSelectedOption(null); setIsCorrect(null); setChatHistory([]); setSpeakingReport(null); setSosMode(false); setSosSuggestions(null); setGrammarCorrection(null); setNuanceFeedback(null); setRoleplayFeedback(null); setShowHint(false); }}
                                style={{ padding: '1rem 2rem', borderRadius: '8px', background: 'var(--bg-color)', color: 'var(--text-primary)', border: '2px solid var(--card-border)', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer' }}
                            >
                                🔁 New Session
                            </button>
                            <button 
                                onClick={() => navigate('/app/dashboard')}
                                style={{ padding: '1rem 2rem', borderRadius: '8px', background: 'var(--primary)', color: '#fff', border: 'none', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 15px rgba(25, 146, 212, 0.3)' }}
                            >
                                Back to Dashboard
                            </button>
                            <button 
                                onClick={() => { setShadowingIdx(0); setShadowingState('idle'); setPhase('SHADOWING'); }}
                                style={{ padding: '1rem 2rem', borderRadius: '8px', background: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)', color: '#fff', border: 'none', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 15px rgba(161, 140, 209, 0.3)' }}
                            >
                                🔁 Shadowing Replay
                            </button>
                        </div>

                        {/* Reverse Challenge */}
                        <button
                            onClick={async () => {
                                const reversedWords = (drillData?.questions || []).map(q => q.correct_answer);
                                const newLang = learningLang === 'ja' ? 'en' : 'ja';
                                setLearningLang(newLang);
                                setInputText(reversedWords.join(', '));
                                setTargetWords(reversedWords);
                                setPhase('GENERATING');
                                setDrillCompleted(false);
                                setCurrentQuestionIdx(0);
                                setSelectedOption(null);
                                setIsCorrect(null);
                                setChatHistory([]);
                                setUsedWords({});
                                setGrammarCorrection(null);
                                const data = await generateVocabDrill(reversedWords, newLang, jlptLevel, tone, scenarioCategory);
                                if (data.error) { alert(data.error); setPhase('INPUT'); return; }
                                setDrillData(data);
                                setPhase('DRILL');
                                sessionStartTime.current = Date.now();
                                setDrillFirstTryCorrect(0);
                                setHintUsedCount(0);
                                setRoleplayTurns(0);
                                const iuw = {}; reversedWords.forEach(w => iuw[w] = false); setUsedWords(iuw);
                            }}
                            style={{ marginTop: '0.5rem', padding: '0.8rem 1.5rem', borderRadius: '8px', background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', color: '#000', border: 'none', fontSize: '0.9rem', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 12px rgba(67, 233, 123, 0.3)' }}
                        >
                            🔄 Reverse Challenge — {learningLang === 'ja' ? '🇯🇵→🇬🇧 Now Learn English' : '🇬🇧→🇯🇵 Now Learn Japanese'}
                        </button>

                        {/* Study Notes Export */}
                        <button
                            onClick={() => {
                                const toneLabels = { casual: 'Casual', polite: 'Polite', business: 'Business' };
                                let notes = `📝 AI Vocab Study Notes — ${new Date().toLocaleDateString('ja-JP')}\n`;
                                notes += `━━━━━━━━━━━━━━━━━━━\n`;
                                notes += `📊 Level: ${jlptLevel} | 🎭 Tone: ${toneLabels[tone] || tone} | 🏆 Rank: ${(() => { const tq = drillData?.questions?.length || 1; const da = Math.round((drillFirstTryCorrect / tq) * 100); let rs = da; if (hintUsedCount === 0) rs += 15; if (roleplayTurns <= targetWords.length + 2) rs += 10; return rs >= 95 ? 'S' : rs >= 80 ? 'A' : rs >= 60 ? 'B' : 'C'; })()}\n\n`;
                                notes += `📖 Scenario: ${drillData?.scenario_target_lang || ''}\n\n`;
                                notes += `🔤 Words Learned:\n`;
                                (drillData?.questions || []).forEach(q => {
                                    notes += `  • ${q.target_word} → ${q.correct_answer}\n`;
                                    notes += `    例: ${q.sentence_context.replace('___', q.correct_answer)}\n`;
                                });
                                navigator.clipboard.writeText(notes).then(() => { setNotesCopied(true); setTimeout(() => setNotesCopied(false), 2000); });
                            }}
                            style={{ marginTop: '1rem', padding: '0.7rem 1.5rem', borderRadius: '8px', background: notesCopied ? '#2ecc71' : 'var(--bg-color)', color: notesCopied ? '#fff' : 'var(--text-primary)', border: notesCopied ? 'none' : '1px solid var(--card-border)', fontSize: '0.9rem', fontWeight: 'bold', cursor: 'pointer', transition: '0.3s' }}
                        >
                            {notesCopied ? '✅ Copied!' : '📋 Copy Study Notes'}
                        </button>

                        {/* Share Actions */}
                        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                            {/* Challenge Link */}
                            <button
                                onClick={() => {
                                    const base = `${window.location.origin}/app/ai-vocab`;
                                    const params = new URLSearchParams();
                                    params.set('words', targetWords.join(','));
                                    params.set('level', jlptLevel);
                                    params.set('tone', tone);
                                    if (scenarioCategory) params.set('cat', scenarioCategory);
                                    params.set('lang', learningLang);
                                    const url = `${base}?${params.toString()}`;
                                    navigator.clipboard.writeText(url).then(() => {
                                        setChallengeCopied(true);
                                        setTimeout(() => setChallengeCopied(false), 2000);
                                        checkAndUnlockBadge('social');
                                    });
                                }}
                                style={{ padding: '0.7rem 1.2rem', borderRadius: '8px', background: challengeCopied ? '#2ecc71' : 'var(--bg-color)', color: challengeCopied ? '#fff' : 'var(--text-primary)', border: challengeCopied ? 'none' : '1px solid var(--card-border)', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer', transition: '0.3s' }}
                            >
                                {challengeCopied ? '✅ Link Copied!' : '🔗 Challenge a Friend'}
                            </button>

                            {/* Native Share */}
                            <button
                                onClick={() => {
                                    const toneLabels = { casual: 'Casual', polite: 'Polite', business: 'Business' };
                                    const totalQ = drillData?.questions?.length || 1;
                                    const acc = Math.round((drillFirstTryCorrect / totalQ) * 100);
                                    let rs = acc; if (hintUsedCount === 0) rs += 15; if (roleplayTurns <= targetWords.length + 2) rs += 10;
                                    const r = rs >= 95 ? 'S' : rs >= 80 ? 'A' : rs >= 60 ? 'B' : 'C';
                                    
                                    const params = new URLSearchParams();
                                    params.set('words', targetWords.join(','));
                                    params.set('level', jlptLevel);
                                    params.set('tone', tone);
                                    if (scenarioCategory) params.set('cat', scenarioCategory);
                                    params.set('lang', learningLang);
                                    const shareUrl = `${window.location.origin}/app/ai-vocab?${params.toString()}`;
                                    
                                    const text = `🧠 AI Vocab Roleplay\n\n🌟 Rank ${r}\n📊 ${jlptLevel} | 🎭 ${toneLabels[tone] || tone}\n✅ Accuracy: ${acc}% | 💬 ${roleplayTurns} turns\n🔤 ${targetWords.join(', ')}\n\n👉 挑戦してみて！`;
                                    
                                    if (navigator.share) {
                                        navigator.share({ title: `🧠 AI Vocab — Rank ${r}!`, text, url: shareUrl }).catch(() => {});
                                    } else {
                                        navigator.clipboard.writeText(text + '\n' + shareUrl);
                                        alert('コピーしました！');
                                    }
                                }}
                                style={{ padding: '0.7rem 1.2rem', borderRadius: '8px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff', border: 'none', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)' }}
                            >
                                📤 Share Result
                            </button>
                        </div>

                        {/* Book Recommendation Ad */}
                        <div style={{ marginTop: '2rem' }}>
                            <BookRecommendation equippedCompanion={equippedCompanion} course={course} category={'ai_vocab'} />
                        </div>
                    </motion.div>
                    );
                })()}

                {/* PHASE: SHADOWING REPLAY */}
                {phase === 'SHADOWING' && (() => {
                    const replayMessages = chatHistory.filter(m => m.role !== 'system');
                    const currentMsg = replayMessages[shadowingIdx];
                    const progress = replayMessages.length > 0 ? ((shadowingIdx + 1) / replayMessages.length) * 100 : 0;

                    return (
                    <motion.div
                        key="shadowing"
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        style={{ display: 'flex', flexDirection: 'column', flex: 1, background: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--card-border)', overflow: 'hidden' }}
                    >
                        {/* Header */}
                        <div style={{ padding: '1rem 1.5rem', background: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)', color: '#fff' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>🔁 Shadowing Replay</div>
                                <div style={{ fontSize: '0.9rem' }}>{shadowingIdx + 1} / {replayMessages.length}</div>
                            </div>
                            <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.3)', borderRadius: '2px', marginTop: '10px', overflow: 'hidden' }}>
                                <div style={{ width: `${progress}%`, height: '100%', background: '#fff', borderRadius: '2px', transition: 'width 0.5s ease' }} />
                            </div>
                        </div>

                        {/* Current Message */}
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', gap: '1.5rem' }}>
                            {currentMsg && (
                                <>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>
                                        {currentMsg.role === 'ai' ? `🤖 AI (${currentMsg.emotion || 'neutral'})` : '👤 You'}
                                    </div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', textAlign: 'center', lineHeight: '1.6', color: 'var(--text-primary)', maxWidth: '90%' }}>
                                        {shadowingState === 'idle' ? '…' : currentMsg.text}
                                    </div>
                                    {currentMsg.phonetic && shadowingState !== 'idle' && (
                                        <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontStyle: 'italic', textAlign: 'center' }}>
                                            {currentMsg.phonetic}
                                        </div>
                                    )}
                                    {currentMsg.translation && shadowingState !== 'idle' && (
                                        <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                                            {currentMsg.translation}
                                        </div>
                                    )}

                                    {/* State Indicator */}
                                    <div style={{ fontSize: '1rem', color: shadowingState === 'playing' ? '#3498db' : shadowingState === 'listening' ? '#e74c3c' : 'var(--text-secondary)', fontWeight: 'bold' }}>
                                        {shadowingState === 'idle' && '▶️ Press Play to start'}
                                        {shadowingState === 'playing' && '🔊 Listen carefully...'}
                                        {shadowingState === 'listening' && '🎤 Now repeat!'}
                                        {shadowingState === 'done' && '✅ Great! Move to next.'}
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Controls */}
                        <div style={{ padding: '1.5rem', borderTop: '1px solid var(--card-border)', display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                            {/* Play / Replay */}
                            <button
                                onClick={async () => {
                                    if (!currentMsg) return;
                                    setShadowingState('playing');
                                    if (currentMsg.role === 'ai') {
                                        await playGeminiTTS(currentMsg.text, aiCharacter, currentMsg.emotion || 'neutral');
                                    } else {
                                        await playGeminiTTS(currentMsg.text, aiCharacter, 'neutral');
                                    }
                                    setTimeout(() => setShadowingState('listening'), 1500);
                                }}
                                disabled={shadowingState === 'playing'}
                                style={{ padding: '0.8rem 1.5rem', borderRadius: '12px', background: shadowingState === 'playing' ? 'var(--card-border)' : 'var(--primary)', color: '#fff', border: 'none', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer' }}
                            >
                                {shadowingState === 'idle' ? '▶️ Play' : '🔄 Replay'}
                            </button>

                            {/* Skip / Next */}
                            <button
                                onClick={() => {
                                    if (shadowingIdx < replayMessages.length - 1) {
                                        setShadowingIdx(prev => prev + 1);
                                        setShadowingState('idle');
                                    } else {
                                        setShadowingState('done');
                                        setPhase('COMPLETE');
                                    }
                                }}
                                style={{ padding: '0.8rem 1.5rem', borderRadius: '12px', background: 'var(--card-bg)', color: 'var(--text-primary)', border: '1px solid var(--card-border)', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer' }}
                            >
                                {shadowingIdx < replayMessages.length - 1 ? 'Next ➡️' : '✅ Finish'}
                            </button>

                            {/* Exit */}
                            <button
                                onClick={() => setPhase('COMPLETE')}
                                style={{ padding: '0.8rem 1.5rem', borderRadius: '12px', background: 'transparent', color: 'var(--text-secondary)', border: '1px solid var(--card-border)', fontSize: '0.9rem', cursor: 'pointer' }}
                            >
                                ✕ Exit
                            </button>
                        </div>
                    </motion.div>
                    );
                })()}

            </AnimatePresence>

            {/* Badge Unlock Toast */}
            <AnimatePresence>
                {newBadge && (
                    <motion.div
                        initial={{ opacity: 0, y: 80, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 80, scale: 0.8 }}
                        style={{ position: 'fixed', bottom: '30px', left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg, #FFD700 0%, #f39c12 100%)', color: '#000', padding: '1rem 2rem', borderRadius: '16px', fontWeight: 'bold', fontSize: '1rem', zIndex: 9999, boxShadow: '0 8px 30px rgba(255, 215, 0, 0.5)', display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap' }}
                    >
                        <span style={{ fontSize: '1.8rem' }}>{newBadge.icon}</span>
                        <div>
                            <div style={{ fontSize: '0.7rem', opacity: 0.8 }}>🏅 BADGE UNLOCKED!</div>
                            <div>{newBadge.name}</div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Vocabulary Journal Modal (Tasks 153, 154, 156, 157, 159) */}
            {showJournal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(6, 9, 25, 0.85)', backdropFilter: 'blur(20px)', zIndex: 9998, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }} onClick={() => setShowJournal(false)}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
                        onClick={e => e.stopPropagation()}
                        style={{
                            background: 'rgba(16, 22, 48, 0.95)',
                            borderRadius: '24px',
                            padding: '24px',
                            maxWidth: '640px',
                            width: '100%',
                            maxHeight: '90vh',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            border: '2px solid rgba(255,255,255,0.08)',
                            boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
                            color: '#fff',
                            fontFamily: "'Outfit', 'Inter', sans-serif"
                        }}
                    >
                        <style>{`
                            .filter-btn {
                                background: rgba(255,255,255,0.02);
                                border: 1px solid rgba(255,255,255,0.08);
                                color: rgba(255,255,255,0.6);
                                padding: 6px 10px;
                                borderRadius: 8px;
                                fontSize: 0.72rem;
                                fontWeight: bold;
                                cursor: pointer;
                                transition: all 0.2s;
                            }
                            .filter-btn-active {
                                background: rgba(96, 239, 255, 0.15) !important;
                                border-color: #60efff !important;
                                color: #60efff !important;
                                box-shadow: 0 0 10px rgba(96,239,255,0.25);
                            }
                            .journal-item {
                                transition: all 0.2s;
                            }
                            .journal-item:hover {
                                background: rgba(255,255,255,0.02) !important;
                                transform: translateX(3px);
                            }
                        `}</style>

                        {/* Top Header */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span style={{ fontSize: '1.5rem' }}>📝</span>
                                <div>
                                    <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '900', background: 'linear-gradient(45deg, #00FF87, #60EFFF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                        Vocabulary Journal
                                    </h3>
                                    <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', fontWeight: 'bold' }}>
                                        {vocabJournal.length} Words Registered
                                    </span>
                                </div>
                            </div>
                            <button onClick={() => setShowJournal(false)} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer', fontWeight: 'bold' }}>×</button>
                        </div>

                        {/* Advanced Filters Panel (Task 159) */}
                        <div style={{
                            background: 'rgba(255,255,255,0.02)',
                            border: '1px solid rgba(255,255,255,0.05)',
                            borderRadius: '16px',
                            padding: '12px 16px',
                            marginBottom: '16px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '10px'
                        }}>
                            {/* Search Box */}
                            <input
                                type="text"
                                placeholder="🔍 Quick search words or definitions..."
                                value={journalSearch}
                                onChange={e => setJournalSearch(e.target.value)}
                                style={{ padding: '8px 12px', width: '100%', boxSizing: 'border-box', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.2)', color: '#fff', fontSize: '0.85rem', outline: 'none' }}
                            />

                            {/* Filters Row 1: Level & Lang */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                <div>
                                    <div style={{ fontSize: '0.62rem', fontWeight: 'bold', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '4px' }}>JLPT Level</div>
                                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                                        {['ALL', 'N5', 'N4', 'N3', 'N2', 'N1'].map(lvl => (
                                            <button key={lvl} onClick={() => setFilterLevel(lvl)} className={`filter-btn ${filterLevel === lvl ? 'filter-btn-active' : ''}`}>{lvl}</button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <div style={{ fontSize: '0.62rem', fontWeight: 'bold', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '4px' }}>Language</div>
                                    <div style={{ display: 'flex', gap: '4px' }}>
                                        {['ALL', 'ja', 'en'].map(lang => (
                                            <button key={lang} onClick={() => setFilterLang(lang)} className={`filter-btn ${filterLang === lang ? 'filter-btn-active' : ''}`}>
                                                {lang === 'ALL' ? 'ALL' : lang === 'ja' ? '🇯🇵 JP' : '🇬🇧 EN'}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Filters Row 2: Bookmarks & Kanji */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                <div>
                                    <div style={{ fontSize: '0.62rem', fontWeight: 'bold', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '4px' }}>Bookmark Folder</div>
                                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                                        {[
                                            { id: 'ALL', label: 'ALL' },
                                            { id: 'need_review', label: '要復習 🔴' },
                                            { id: 'perfect', label: '完璧 🟢' },
                                            { id: 'unbookmarked', label: '一般 ⚪' }
                                        ].map(item => (
                                            <button key={item.id} onClick={() => setFilterBookmark(item.id)} className={`filter-btn ${filterBookmark === item.id ? 'filter-btn-active' : ''}`}>{item.label}</button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <div style={{ fontSize: '0.62rem', fontWeight: 'bold', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '4px' }}>Orthography</div>
                                    <div style={{ display: 'flex', gap: '4px' }}>
                                        {[
                                            { id: 'ALL', label: 'ALL' },
                                            { id: 'has_kanji', label: '漢字あり' },
                                            { id: 'kana_only', label: 'かなのみ' }
                                        ].map(item => (
                                            <button key={item.id} onClick={() => setFilterKanji(item.id)} className={`filter-btn ${filterKanji === item.id ? 'filter-btn-active' : ''}`}>{item.label}</button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Journal Items List Container */}
                        <div className="zen-scrollbar" style={{ overflowY: 'auto', flex: 1, paddingRight: '4px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {vocabJournal
                                .filter(j => {
                                    const matchText = !journalSearch || j.word.toLowerCase().includes(journalSearch.toLowerCase()) || j.translation.toLowerCase().includes(journalSearch.toLowerCase());
                                    const matchLevel = filterLevel === 'ALL' || j.level === filterLevel;
                                    const hasKanji = /[\u4e00-\u9faf]/.test(j.word);
                                    const matchKanji = filterKanji === 'ALL' || (filterKanji === 'has_kanji' && hasKanji) || (filterKanji === 'kana_only' && !hasKanji);
                                    const bookmark = j.bookmark || 'none';
                                    const matchBookmark = filterBookmark === 'ALL' || (filterBookmark === 'need_review' && bookmark === 'need_review') || (filterBookmark === 'perfect' && bookmark === 'perfect') || (filterBookmark === 'unbookmarked' && (bookmark === 'none' || bookmark === ''));
                                    const matchLang = filterLang === 'ALL' || j.lang === filterLang;
                                    return matchText && matchLevel && matchKanji && matchBookmark && matchLang;
                                })
                                .map((j, idx) => {
                                    const isMnemonicExpanded = expandedMnemonicIdx === idx;
                                    const hasKanji = /[\u4e00-\u9faf]/.test(j.word);

                                    const getMnemonicStory = (word) => {
                                        const preFilled = {
                                            '交渉': { breakdown: '交 (mix/intersect) + 渉 (ford a river)', story: 'To mix (交) thoughts and ford (渉) a river of differences together. That is a negotiation!' },
                                            '予算': { breakdown: '予 (in advance) + 算 (calculate)', story: 'Calculating (算) in advance (予) before you go spend your coins!' },
                                            '会議': { breakdown: '会 (meet) + 議 (discuss)', story: 'People meeting (会) together to discuss (議) the project strategy.' },
                                            '約束': { breakdown: '約 (promise) + 束 (bundle)', story: 'A bundle (束) of words bound together as a tight promise (約).' }
                                        };
                                        return preFilled[word] || {
                                            breakdown: `${word.split('').join(' + ')} (components)`,
                                            story: 'Visualize each stroke as a beautiful path toward mastering N3 Japanese fluency!'
                                        };
                                    };

                                    const toggleBookmark = (wordText, cat) => {
                                        const list = vocabJournal.map(item => {
                                            if (item.word === wordText) {
                                                return { ...item, bookmark: cat };
                                            }
                                            return item;
                                        });
                                        setVocabJournal(list);
                                        localStorage.setItem('ai_vocab_journal', JSON.stringify(list));
                                    };

                                    const mnemonic = getMnemonicStory(j.word);

                                    return (
                                        <div key={idx} className="journal-item" style={{
                                            padding: '12px 16px',
                                            background: 'rgba(255,255,255,0.01)',
                                            border: '1px solid rgba(255,255,255,0.04)',
                                            borderRadius: '16px',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '8px'
                                        }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
                                                
                                                {/* Left Column: Word & Accent Bar (Task 157) */}
                                                <div style={{ flex: 1 }}>
                                                    {/* Accent Bar Overlay */}
                                                    {j.lang === 'ja' && (
                                                        <svg width="70" height="6" style={{ display: 'block', marginBottom: '2px', overflow: 'visible' }}>
                                                            <line x1="0" y1="3" x2="60" y2="3" stroke="rgba(255,255,255,0.15)" strokeWidth="2.5" strokeLinecap="round" />
                                                            <line x1="0" y1="1.5" x2="30" y2="1.5" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 3px #f43f5e)' }} />
                                                        </svg>
                                                    )}

                                                    <div style={{ fontWeight: '900', fontSize: '1.05rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                        {j.word} 
                                                        <span style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.2)' }}>→</span>
                                                        <span style={{ color: '#60efff' }}>{j.translation}</span>
                                                    </div>

                                                    {j.example && <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', marginTop: '4px', fontStyle: 'italic', lineHeight: '1.3' }}>"{j.example}"</div>}
                                                    
                                                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '6px', fontSize: '0.68rem', color: 'rgba(255,255,255,0.4)', fontWeight: 'bold' }}>
                                                        <span style={{ background: 'rgba(255,255,255,0.05)', padding: '2px 6px', borderRadius: '4px' }}>{j.level}</span>
                                                        <span>{j.lang === 'en' ? '🇬🇧 EN' : '🇯🇵 JP'}</span>
                                                        <span>•</span>
                                                        <span>{j.timesStudied}x Practiced</span>
                                                    </div>
                                                </div>

                                                {/* Right Column: Bookmark Folders Star (Task 153) */}
                                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                                                    <div style={{ display: 'flex', gap: '4px' }}>
                                                        {[
                                                            { id: 'need_review', label: '🔴', title: '要復習' },
                                                            { id: 'perfect', label: '🟢', title: '完璧' },
                                                            { id: 'none', label: '⚪', title: '一般' }
                                                        ].map(bOption => {
                                                            const isCurrent = (j.bookmark || 'none') === bOption.id;
                                                            return (
                                                                <button
                                                                    key={bOption.id}
                                                                    onClick={() => toggleBookmark(j.word, bOption.id)}
                                                                    style={{
                                                                        background: isCurrent ? 'rgba(255,255,255,0.08)' : 'transparent',
                                                                        border: `1.5px solid ${isCurrent ? '#60efff' : 'transparent'}`,
                                                                        borderRadius: '6px',
                                                                        width: '24px',
                                                                        height: '24px',
                                                                        cursor: 'pointer',
                                                                        fontSize: '0.75rem',
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        justifyContent: 'center',
                                                                        transition: 'all 0.2s'
                                                                    }}
                                                                    title={`Move to: ${bOption.title}`}
                                                                >
                                                                    {bOption.label}
                                                                </button>
                                                            );
                                                        })}
                                                    </div>

                                                    {/* Mnemonic Story Toggle (Task 154) */}
                                                    {hasKanji && (
                                                        <button
                                                            onClick={() => setExpandedMnemonicIdx(isMnemonicExpanded ? null : idx)}
                                                            style={{
                                                                background: 'none',
                                                                border: 'none',
                                                                color: '#ffd700',
                                                                fontSize: '0.7rem',
                                                                fontWeight: 'bold',
                                                                cursor: 'pointer',
                                                                textDecoration: 'underline'
                                                            }}
                                                        >
                                                            {isMnemonicExpanded ? 'Hide AI Story' : '💡 Show AI Story'}
                                                        </button>
                                                    )}
                                                </div>

                                            </div>

                                            {/* AI Mnemonic Story expanded card (Task 154) */}
                                            {isMnemonicExpanded && hasKanji && (
                                                <div style={{
                                                    background: 'rgba(255, 215, 0, 0.05)',
                                                    border: '1.5px dashed rgba(255, 215, 0, 0.3)',
                                                    borderRadius: '12px',
                                                    padding: '10px 14px',
                                                    fontSize: '0.78rem',
                                                    marginTop: '4px',
                                                    lineHeight: '1.4'
                                                }}>
                                                    <span style={{ color: '#ffd700', fontWeight: 'bold', display: 'block', marginBottom: '2px' }}>
                                                        ⛩️ AI 漢字覚え方分解 (Kanji Story):
                                                    </span>
                                                    <strong>Radicals:</strong> {mnemonic.breakdown}<br/>
                                                    <strong>Story:</strong> {mnemonic.story}
                                                </div>
                                            )}

                                        </div>
                                    );
                                })}

                            {vocabJournal.length === 0 && (
                                <div style={{ textAlign: 'center', padding: '2rem', color: 'rgba(255,255,255,0.4)', fontStyle: 'italic' }}>
                                    No words found in your journal database.
                                </div>
                            )}
                        </div>

                        {/* Export Panel (Task 156) */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '16px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                            <button
                                onClick={() => {
                                    // Premium Anki CSV Export
                                    const headers = "Word,Translation,Level,Example,Folder\n";
                                    const rows = vocabJournal.map(j => {
                                        const cleanWord = j.word.replace(/"/g, '""');
                                        const cleanTrans = j.translation.replace(/"/g, '""');
                                        const cleanExample = (j.example || '').replace(/"/g, '""');
                                        const folder = j.bookmark === 'need_review' ? '要復習' : j.bookmark === 'perfect' ? '完璧' : '一般';
                                        return `"${cleanWord}","${cleanTrans}","${j.level}","${cleanExample}","${folder}"`;
                                    }).join("\n");
                                    
                                    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
                                    const url = URL.createObjectURL(blob);
                                    const link = document.createElement("a");
                                    link.setAttribute("href", url);
                                    link.setAttribute("download", `project_eagle_anki_export_${Date.now()}.csv`);
                                    document.body.appendChild(link);
                                    link.click();
                                    document.body.removeChild(link);
                                }}
                                style={{
                                    background: 'linear-gradient(45deg, #fbbf24, #f97316)',
                                    border: 'none',
                                    color: '#0f172a',
                                    padding: '10px 0',
                                    borderRadius: '12px',
                                    fontWeight: '900',
                                    fontSize: '0.82rem',
                                    cursor: 'pointer',
                                    boxShadow: '0 4px 12px rgba(245,158,11,0.25)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '6px'
                                }}
                            >
                                📤 Export to Anki (CSV)
                            </button>
                            
                            <button
                                onClick={() => {
                                    const text = vocabJournal.map(j => `${j.word} → ${j.translation} (${j.level}, ${j.timesStudied}x)`).join('\n');
                                    navigator.clipboard.writeText(text);
                                    alert('Journal copied to clipboard!');
                                }}
                                style={{
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    color: '#fff',
                                    padding: '10px 0',
                                    borderRadius: '12px',
                                    fontWeight: 'bold',
                                    fontSize: '0.82rem',
                                    cursor: 'pointer'
                                }}
                            >
                                📋 Copy Text Format
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default AiVocabView;
