import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { I18N, I18N_SEC, getUiLang } from '../utils/i18n';
import { playAudioForQuestion } from '../utils/audio';
import { checkAnswerCore, generateChoicesHelper } from '../utils/quizLogic';
import { formatWithFurigana, renderGrammarColoredText, getDisplayText } from '../utils/textUtils';
import MockExamCertificate from './MockExamCertificate';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import BookRecommendation from './BookRecommendation';
import { openUrl } from '../utils/openUrl';

import { db } from '../firebase';
import { doc, updateDoc } from 'firebase/firestore';

class ExamErrorBoundary extends React.Component {
    constructor(props) { super(props); this.state = { hasError: false, error: null }; }
    static getDerivedStateFromError(error) { return { hasError: true, error }; }
    render() {
        if (this.state.hasError) return <div style={{padding:'40px',color:'red',fontWeight:'bold',fontSize:'1.2em'}}><p>ExamView Error:</p><pre>{this.state.error?.message}</pre><pre>{this.state.error?.stack}</pre></div>;
        return this.props.children;
    }
}

export default function ExamViewWrapper({ courses }) {
    return <ExamErrorBoundary><ExamViewInner courses={courses} /></ExamErrorBoundary>;
}

const getQuestionInstruction = (q) => {
    if (!q) return '';
    if (q.type === 'kanji_reading') return 'Q. 次の言葉の読み方として最もよいものを、１・２・３・４から一つ選びなさい。';
    if (q.type === 'kanji') return 'Q. 次の言葉を漢字で書くとき、最もよいものを、１・２・３・４から一つ選びなさい。';
    if (q.type === 'syntax') return 'Q. 次の文の ★ に入る最もよいものを、１・２・３・４から一つ選びなさい。';
    if (q.type === 'paraphrase') return 'Q. 次の文と だいたい 同じ意味の文は どれですか。';
    if (q.type === 'grammar_passage') return 'Q. 次の文章を読んで、（　）に入る最もよいものを、１・２・３・４から一つ選びなさい。';
    if (q.type === 'grammar' || q.type === 'context_vocab') {
        const text = q.question || q.display || '';
        if (text.includes('正しい使い方を選びなさい')) return '';
        if (text.includes('【') && !text.includes('【文章の文法')) return 'Q. 【 】の言葉に意味が最も近いものを、１・２・３・４から一つ選びなさい。';
        return 'Q. （　　　）に入れるのに最もよいものを、１・２・３・４から一つ選びなさい。';
    }
    return '';
};

const getTaskLabel = (q) => {
    if (!q) return null;
    if (q.taskLabel) return q.taskLabel;
    if (q.id) {
        if (q.id.includes('listening_task')) return '課題理解';
        if (q.id.includes('listening_point')) return 'ポイント理解';
        if (q.id.includes('listening_summary')) return '概要理解';
        if (q.id.includes('listening_quick')) return '即時応答';
        if (q.id.includes('listening_integrated')) return '統合理解';
    }
    return null;
};

function ExamViewInner({ courses: COURSES }) {
    const { course, category, setCategory, user, isAdmin, isPremium, unlockedExams, setUnlockedExams, showFurigana: globalShowFurigana, showGrammarColor, savedExamState, setSavedExamState, mockExamHistory, setMockExamHistory, coins, setCoins, setIsExamActive } = useContext(AppContext);
    const showFurigana = (course === 'jlpt_n3' || course === 'jlpt_n2' || course === 'jlpt_n1') ? false : globalShowFurigana;
    const navigate = useNavigate();

    const [examState, setExamState] = useState('intro'); 
    const [examQuestions, setExamQuestions] = useState([]);
    const [examCurrentIndex, setExamCurrentIndex] = useState(0);
    const [examAnswers, setExamAnswers] = useState([]); 
    const [examTimeLeft, setExamTimeLeft] = useState(0);
    const [mockType, setMockType] = useState('full'); // 'full' or 'short'
    const [mockSection, setMockSectionRaw] = useState(() => localStorage.getItem('eagle_mockSection') || 'full');
    const setMockSection = (v) => { setMockSectionRaw(v); localStorage.setItem('eagle_mockSection', v); };
    const [mockVersion, setMockVersion] = useState('no1'); // 'no1', 'no2', 'no3'

    // Focus Mode (Exam Mode): Hide navigation header when actively taking an exam
    useEffect(() => {
        setIsExamActive(examState === 'playing');
        return () => {
            setIsExamActive(false);
        };
    }, [examState, setIsExamActive]);

    useEffect(() => {
        const cats = COURSES[course]?.categories;
        if (cats) {
            if (cats.mock_serious && category !== 'mock_serious') {
                setCategory('mock_serious');
            } else if (!cats.mock_serious && cats.mock && category !== 'mock') {
                setCategory('mock');
            }
        }
    }, [course, category, setCategory]);

    // Automatically correct invalid mockSection settings when switching courses (e.g. 'reading' in N5)
    useEffect(() => {
        if (category !== 'mock_serious') return;
        if (course === 'jlpt_n5') {
            const validN5Sections = ['full', 'vocab', 'grammar_reading', 'listening'];
            if (!validN5Sections.includes(mockSection)) {
                console.log(`DEBUG: Invalid mockSection "${mockSection}" for N5, resetting to "full"`);
                setMockSection('full');
            }
        } else {
            const validGeneralSections = ['full', 'vocab', 'grammar', 'reading', 'listening'];
            if (!validGeneralSections.includes(mockSection)) {
                console.log(`DEBUG: Invalid mockSection "${mockSection}" for ${course}, resetting to "full"`);
                setMockSection('full');
            }
        }
    }, [course, category, mockSection]);
    
    // Review Mode State
    const [reviewQuestions, setReviewQuestions] = useState([]);
    const [reviewCurrentIndex, setReviewCurrentIndex] = useState(0);
    const [hasSavedResult, setHasSavedResult] = useState(false);
    const [sectionTransition, setSectionTransition] = useState(null);
    const [flaggedQuestions, setFlaggedQuestions] = useState(new Set());
    const [showScript, setShowScript] = useState(false);
    const [timerWarning, setTimerWarning] = useState(null);
    const [showGrid, setShowGrid] = useState(false);
    const [sectionTimes, setSectionTimes] = useState({});
    const [autoAdvance, setAutoAdvance] = useState(() => localStorage.getItem('eagle_autoAdvance') !== 'false');
    const [passageFontSize, setPassageFontSize] = useState(() => parseFloat(localStorage.getItem('eagle_passageFS')) || 1.2);
    const [passageCollapsed, setPassageCollapsed] = useState(false);
    const retestData = React.useRef(null);
    const [zenMode, setZenMode] = useState(false);
    const [examDifficulty, setExamDifficulty] = useState(null);
    const [reviewPlaybackRate, setReviewPlaybackRate] = useState(1.0);
    const questionTimeAcc = React.useRef({});
    const currentIndexRef = React.useRef(examCurrentIndex);
    useEffect(() => { currentIndexRef.current = examCurrentIndex; }, [examCurrentIndex]);

    const getMockConfig = () => {
        if (course === 'jlpt_n5') {
            if (mockSection === 'vocab') return { time: 1200, count: 35, label: 'VOCAB' };
            if (mockSection === 'grammar_reading') return { time: 2400, count: 32, label: 'GRAMMAR_READING' };
            if (mockSection === 'listening') return { time: 1800, count: 24, label: 'LISTENING' };
            // Fallback for invalid N5 sections (like 'reading' or 'grammar' from other courses)
            return { time: 5400, count: 91, label: 'GENERAL' };
        }
        if (course === 'jlpt_n2') {
            if (mockSection === 'vocab') return { time: 1800, count: 32, label: 'VOCAB' };
            if (mockSection === 'grammar') return { time: 1500, count: 22, label: 'GRAMMAR' };
            if (mockSection === 'reading') return { time: 3000, count: 21, label: 'READING' };
            if (mockSection === 'listening') return { time: 3000, count: 32, label: 'LISTENING' };
            return { time: 9300, count: 107, label: 'GENERAL' };
        }
        if (course === 'jlpt_n1') {
            if (mockSection === 'vocab') return { time: 1500, count: 25, label: 'VOCAB' };
            if (mockSection === 'grammar') return { time: 1200, count: 20, label: 'GRAMMAR' };
            if (mockSection === 'reading') return { time: 3900, count: 26, label: 'READING' };
            if (mockSection === 'listening') return { time: 3600, count: 37, label: 'LISTENING' };
            return { time: 10200, count: 108, label: 'GENERAL' };
        }
        
        // Default (N3, N4, etc.)
        if (mockSection === 'vocab') return { time: 1800, count: 35, label: 'VOCAB' };
        if (mockSection === 'grammar') return { time: 1200, count: 23, label: 'GRAMMAR' };
        if (mockSection === 'reading') return { time: 2400, count: 16, label: 'READING' };
        if (mockSection === 'listening') return { time: 3000, count: 28, label: 'LISTENING' };
        return { time: 8400, count: 102, label: 'GENERAL' };
    };

    const isN3 = course === 'jlpt_n3';
    const isN5 = course === 'jlpt_n5';
    const isMockCourse = category === 'mock_serious';
    const isEikenMock = course.startsWith('eiken') && (category === 'mock' || category === 'eiken3_mock' || category === 'eiken5_mock' || category === 'all' || category.endsWith('_mock') || category.startsWith('eiken4_') || category.startsWith('eiken5_') || category.startsWith('eiken3_'));
    
    const mockConfig = isMockCourse ? getMockConfig() : null;
    const isN3Full = (isN3 && mockType === 'full') || (isMockCourse && mockSection === 'full');
    const getEikenDuration = () => {
        if (course === 'eiken_1') {
            if (category === 'eiken1_vocab_mock') return 1800; // 30 minutes
            if (category === 'eiken1_reading_mock') return 3600; // 60 minutes
            if (category === 'eiken1_listening_mock') return 2100; // 35 minutes
            return 9000; // 150 minutes for the full exam
        }
        if (course === 'eiken_pre1') {
            if (category === 'eikenpre1_vocab_mock') return 1500; // 25 minutes
            if (category === 'eikenpre1_reading_mock') return 3000; // 50 minutes
            if (category === 'eikenpre1_listening_mock') return 1800; // 30 minutes
            return 7200; // 120 minutes for the full exam
        }
        if (course === 'eiken_2') {
            if (category === 'eiken2_vocab_mock') return 1200; // 20 minutes
            if (category === 'eiken2_cloze_mock') return 900;  // 15 minutes
            if (category === 'eiken2_reading_mock') return 2400; // 40 minutes
            if (category === 'eiken2_listening_p1_mock') return 900; // 15 minutes
            if (category === 'eiken2_listening_p2_mock') return 900; // 15 minutes
            return 5100; // 85 minutes for the full exam
        }
        if (course === 'eiken_3') {
            if (category === 'eiken3_syntax') return 900; // 15 minutes
            if (category === 'eiken3_reading') return 1200; // 20 minutes
            if (category === 'eiken3_listening_p1') return 600; // 10 minutes
            if (category === 'eiken3_listening_p2') return 600; // 10 minutes
            if (category === 'eiken3_listening_p3') return 600; // 10 minutes
            return 3000; // 50 minutes for the full exam
        }
        if (course === 'eiken_4') {
            if (category === 'eiken4_conversation') return 900; // 15 minutes
            if (category === 'eiken4_syntax') return 900; // 15 minutes
            if (category === 'eiken4_listening') return 1500; // 25 minutes
            return 2400; // 40 minutes for the full mock (all)
        }
        if (course === 'eiken_5') {
            if (category === 'eiken5_vocab') return 900; // 15 minutes
            if (category === 'eiken5_conversation') return 600; // 10 minutes
            if (category === 'eiken5_syntax') return 900; // 15 minutes
            if (category === 'eiken5_listening_p1') return 600; // 10 minutes
            if (category === 'eiken5_listening_p2') return 600; // 10 minutes
            if (category === 'eiken5_listening_p3') return 600; // 10 minutes
            return 2400; // 40 minutes for the full exam
        }
        return 3000;
    };
    const EXAM_DURATION = isMockCourse ? mockConfig.time : (isEikenMock ? getEikenDuration() : (isN3Full ? 8400 : 900)); 
    const EXAM_Q_COUNT = isMockCourse ? mockConfig.count : (isEikenMock ? (COURSES[course]?.categories[category]?.pool?.length || 68) : (isN3Full ? 102 : 20));   

    const currentCourseConfig = COURSES[course];
    const currentCategoryConfig = currentCourseConfig?.categories[category] || currentCourseConfig?.categories['all'];
    const isPurchasable = isMockCourse && currentCategoryConfig?.price !== undefined;
    const isUnlocked = !isPurchasable || (unlockedExams || []).includes(category);

    const getVersionKey = (v) => `${course}_${category}_${v}`;
    const getVersionPrice = (v) => (v === 'no2' || v === 'no3' || v === 'no4') ? 1000 : 0;
    const isVersionUnlocked = !isMockCourse || mockVersion === 'no1' || (mockVersion === 'no4' ? isAdmin : ((unlockedExams || []).includes(getVersionKey(mockVersion)) || isAdmin || (isPremium && mockVersion !== 'no4')));

    const uiLang = getUiLang(course);
    const t = (key) => I18N[key] ? I18N[key][uiLang] : key;
    const secT = (key) => I18N_SEC[key] ? I18N_SEC[key][uiLang] : key;

    const handlePurchaseExam = async () => {
        if (!user) return;
        try {
            const newUnlocked = [...(unlockedExams || []), category];
            await updateDoc(doc(db, 'users', user.uid), { unlockedExams: newUnlocked });
            setUnlockedExams(newUnlocked);
            alert("購入が完了しました！(0G)");
        } catch (error) {
            console.error("Failed to purchase exam:", error);
            alert("購入に失敗しました。");
        }
    };

    const handlePurchaseVersion = async () => {
        if (!user) return;
        if (mockVersion === 'no4') {
            alert(uiLang === 'en' ? "This mock exam is currently restricted to Administrators only." : "🔒 この模擬試験は現在、管理者限定のテスト公開中であり、一般の方は購入できません。");
            return;
        }
        const price = getVersionPrice(mockVersion);
        if (coins < price) {
            alert(uiLang === 'en' ? `Not enough G! (Requires ${price}G, You have ${coins}G)` : `Gが足りません！ (必要: ${price}G, 所持: ${coins}G)`);
            return;
        }
        if (!window.confirm(uiLang === 'en' ? `Unlock ${mockVersion === 'no2' ? 'Mock Test No.2' : 'Mock Test No.3'} for ${price}G?` : `${mockVersion === 'no2' ? '模擬試験 No.2' : '模擬試験 No.3'}を ${price}G で購入しますか？`)) {
            return;
        }
        try {
            const newCoins = coins - price;
            const versionKey = getVersionKey(mockVersion);
            const newUnlocked = [...(unlockedExams || []), versionKey];
            
            await updateDoc(doc(db, 'users', user.uid), {
                coins: newCoins,
                unlockedExams: newUnlocked
            });
            
            setCoins(newCoins);
            setUnlockedExams(newUnlocked);
            alert(uiLang === 'en' ? "Unlocked successfully!" : "購入が完了しました！");
        } catch (error) {
            console.error("Failed to purchase version:", error);
            alert(uiLang === 'en' ? "Failed to purchase." : "購入に失敗しました。");
        }
    };

    const handleSaveAndQuit = async () => {
        if (!user) return;
        if (!window.confirm("試験を一時中断して保存しますか？")) return;
        try {
            const stateToSave = {
                course,
                category,
                mockType,
                mockSection,
                mockVersion,
                examQuestions,
                examCurrentIndex,
                examAnswers: examAnswers.map(a => a ? {
                    userAnswer: a.userAnswer,
                    isCorrect: a.isCorrect,
                    changed: a.changed,
                    previousAnswer: a.previousAnswer,
                    wasPreviouslyCorrect: a.wasPreviouslyCorrect
                } : null),
                examTimeLeft,
                flaggedQuestions: [...flaggedQuestions]
            };
            const cleanState = JSON.parse(JSON.stringify(stateToSave)); // remove undefined
            // Save as string to prevent exceeding Firestore 20,000 indexed fields limit
            await updateDoc(doc(db, 'users', user.uid), { savedExamState: JSON.stringify(cleanState) });
            setSavedExamState(cleanState);
            alert("試験状態を保存しました。");
            navigate('/app/dashboard');
        } catch (e) {
            console.error("Failed to save exam", e);
            alert("保存に失敗しました。");
        }
    };

    const resumeExam = () => {
        if (!savedExamState) return;
        setMockType(savedExamState.mockType || 'full');
        setMockSection(savedExamState.mockSection || 'full');
        setMockVersion(savedExamState.mockVersion || 'no1');
        // Sanitize restored questions: filter out corrupted entries
        const restoredQuestions = (savedExamState.examQuestions || []).filter(q => q != null && q.type != null);
        setExamQuestions(restoredQuestions);
        setExamCurrentIndex(Math.min(savedExamState.examCurrentIndex || 0, Math.max(0, restoredQuestions.length - 1)));
        // Sanitize restored answers: convert corrupted entries (missing question) to null
        const restoredAnswers = (savedExamState.examAnswers || []).map((a, i) => {
            if (a == null) return null;
            // Re-attach question if it was stripped to save space
            if (!a.question) {
                a.question = restoredQuestions[i];
            }
            if (a.question == null || a.question.examSection == null) return null;
            return a;
        });
        setExamAnswers(restoredAnswers);
        setExamTimeLeft(savedExamState.examTimeLeft || EXAM_DURATION);
        setFlaggedQuestions(new Set(savedExamState.flaggedQuestions || []));
        if (restoredQuestions.length === 0) {
            // Corrupted saved state - clear it and stay on intro
            if (user) updateDoc(doc(db, 'users', user.uid), { savedExamState: null }).catch(e => console.error(e));
            setSavedExamState(null);
            return;
        }
        setExamState('playing');
    };

    const hasSavedState = savedExamState && savedExamState.course === course && savedExamState.category === category;

    // Audio Prefetch: When on the intro screen, prefetch all listening audio via Service Worker
    const [audioPrefetchStatus, setAudioPrefetchStatus] = useState(null); // null | 'loading' | 'done'
    useEffect(() => {
        if (examState !== 'intro' || !isMockCourse || !currentCategoryConfig) return;
        const pool = currentCategoryConfig.pools ? currentCategoryConfig.pools[mockVersion] : (currentCategoryConfig.pool || []);
        const audioUrls = pool
            .filter(q => q.audioFile)
            .map(q => q.audioFile);
        if (audioUrls.length === 0) return;

        // Send prefetch request to Service Worker
        if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
            setAudioPrefetchStatus('loading');
            navigator.serviceWorker.controller.postMessage({
                type: 'PREFETCH_AUDIO',
                urls: audioUrls
            });
            // Listen for completion
            const handler = (event) => {
                if (event.data && event.data.type === 'PREFETCH_COMPLETE') {
                    setAudioPrefetchStatus('done');
                }
            };
            navigator.serviceWorker.addEventListener('message', handler);
            // Fallback timeout: mark as done after 15s even if no response
            const timeout = setTimeout(() => setAudioPrefetchStatus('done'), 15000);
            return () => {
                navigator.serviceWorker.removeEventListener('message', handler);
                clearTimeout(timeout);
            };
        } else {
            // SW not active yet, use direct fetch as fallback
            setAudioPrefetchStatus('loading');
            Promise.all(audioUrls.map(url => fetch(url).catch(() => null)))
                .then(() => setAudioPrefetchStatus('done'));
        }
    }, [examState, isMockCourse, mockVersion, currentCategoryConfig]);

    const startExam = () => {
        if (!currentCategoryConfig) return;
        if (isMockCourse && !isVersionUnlocked) {
            alert('この模擬試験はロックされています。購入してから開始してください。');
            return;
        }
        const rawPool = (currentCategoryConfig.pools && currentCategoryConfig.pools[mockVersion]) || currentCategoryConfig.pool || [];
        const pool = rawPool.map(q => q && q.examSection === 'VOCABULARY' ? { ...q, examSection: 'VOCAB' } : q);
        let selected = [];
        
        if (isMockCourse) {
            // For static mocks like mock_no1, we don't shuffle or slice randomly, 
            // we use the exact predefined pool.
            const basePool = pool;
            let targetPool = basePool;
            if (mockSection !== 'full') {
                targetPool = basePool.filter(q => q.examSection === mockConfig.label);
            }
            selected = targetPool.map(q => {
                const isListening = q.examSection === 'LISTENING' || q.type === 'listening' || (q.type && q.type.startsWith('listening_'));
                return { ...q, mode: q.mode || 'JP_TO_EN', examSection: q.examSection || 'GENERAL', examMode: q.examMode || (isListening ? 'LISTENING' : 'NORMAL') };
            });
        } else if (course === 'jlpt_n5') {
            const vocabPool = pool.filter(q => !['particle', 'reading', 'sentence', 'conjugation', 'conjugations', 'greeting', 'counter', 'syntax'].includes(q.type)).sort(()=>0.5-Math.random());
            const grammarPool = pool.filter(q => ['particle', 'conjugation', 'conjugations', 'sentence', 'greeting', 'counter', 'syntax'].includes(q.type)).sort(()=>0.5-Math.random());
            const readingPool = pool.filter(q => q.type === 'reading').sort(()=>0.5-Math.random());
            const listeningPool = pool.filter(q => !['reading', 'kanji', 'particle', 'counter', 'syntax'].includes(q.type)).sort(()=>0.5-Math.random()); 
    
            const vocabQs = vocabPool.slice(0, 6).map(q => ({ ...q, mode: q.type === 'kanji' ? 'SPECIAL' : (Math.random() > 0.5 ? 'EN_TO_JP' : 'JP_TO_EN'), examSection: 'VOCAB', examMode: 'NORMAL' }));
            const grammarQs = grammarPool.slice(0, 6).map(q => ({ ...q, mode: 'SPECIAL', examSection: 'GRAMMAR', examMode: 'NORMAL' }));
            const readingQs = readingPool.slice(0, 3).map(q => ({ ...q, mode: 'SPECIAL', examSection: 'READING', examMode: 'NORMAL' }));
            const listeningQs = listeningPool.slice(0, 5).map(q => ({ ...q, mode: 'JP_TO_EN', examSection: 'LISTENING', examMode: 'LISTENING' }));
    
            selected = [...vocabQs, ...grammarQs, ...readingQs, ...listeningQs];
        } else if (course === 'jlpt_n3' && mockType === 'full') {
            const vocabPool = pool.filter(q => ['kanji', 'kanji_reading', 'word', 'grammar_adaptive', 'grammar_recovery'].includes(q.type) && !q.id?.includes('grammar') && !q.id?.includes('bus_')).sort(()=>0.5-Math.random());
            const grammarPool = pool.filter(q => ['grammar', 'conjugation', 'syntax'].includes(q.type) || q.id?.includes('grammar') || q.id?.includes('bus_')).sort(()=>0.5-Math.random());
            const readingPool = pool.filter(q => q.type === 'reading').sort(()=>0.5-Math.random());
            const listeningPool = pool.filter(q => q.type === 'listening' || q.id?.includes('listen')).sort(()=>0.5-Math.random()); 

            const vocabQs = vocabPool.slice(0, 35).map(q => ({ ...q, mode: q.type === 'kanji_reading' ? 'EN_TO_JP' : 'JP_TO_EN', examSection: 'VOCAB', examMode: 'NORMAL' }));
            const grammarQs = grammarPool.slice(0, 23).map(q => ({ ...q, mode: 'SPECIAL', examSection: 'GRAMMAR', examMode: 'NORMAL' }));
            const readingQs = readingPool.slice(0, 16).map(q => ({ ...q, mode: 'SPECIAL', examSection: 'READING', examMode: 'NORMAL' }));
            const listeningQs = listeningPool.slice(0, 28).map(q => ({ ...q, mode: 'JP_TO_EN', examSection: 'LISTENING', examMode: 'LISTENING' }));
            selected = [...vocabQs, ...grammarQs, ...readingQs, ...listeningQs];
        } else if (isEikenMock) {
            selected = pool.map(q => {
                const isListening = q.examSection === 'LISTENING' || q.type === 'listening' || (q.type && q.type.startsWith('listening_'));
                return {
                    ...q,
                    mode: q.mode || 'JP_TO_EN',
                    examSection: q.examSection || 'GENERAL',
                    examMode: q.examMode || (isListening ? 'LISTENING' : 'NORMAL')
                };
            });
        } else {
            const shuffled = [...pool].sort(()=>0.5-Math.random());
            selected = shuffled.slice(0, EXAM_Q_COUNT).map(q => {
                 let mode = Math.random() > 0.5 ? 'EN_TO_JP' : 'JP_TO_EN';
                 return { ...q, mode, examSection: 'GENERAL', examMode: 'NORMAL' };
            });
        }
    
        selected = selected.filter(q => q != null && q.type != null);
        selected = selected.map(q => ({ ...q, examChoices: generateChoicesHelper(q, q.mode, pool) }));
    
        if (selected.length === 0) {
            alert('問題データの読み込みに失敗しました。模擬試験のセクション設定に問題がある可能性があります。');
            return;
        }
        setExamQuestions(selected); setExamCurrentIndex(0); setExamAnswers(new Array(selected.length).fill(null)); setExamTimeLeft(EXAM_DURATION); setExamState('playing');
        setHasSavedResult(false);
        
        // Clear saved state if starting a new exam
        if (hasSavedState && user) {
            updateDoc(doc(db, 'users', user.uid), { savedExamState: null }).catch(e => console.error(e));
            setSavedExamState(null);
        }
    };

    const submitExamAnswer = (choice) => {
        try {
            const q = examQuestions[examCurrentIndex];
            const { isCorrect } = checkAnswerCore(choice, q, null);
            
            setExamAnswers(prev => {
                const newAnswers = [...prev];
                const existing = prev[examCurrentIndex];
                newAnswers[examCurrentIndex] = { 
                    question: q, userAnswer: choice, isCorrect,
                    changed: existing != null && existing.userAnswer !== choice,
                    previousAnswer: existing?.userAnswer || null,
                    wasPreviouslyCorrect: existing?.isCorrect || false
                };
                return newAnswers;
            });
            
            if (autoAdvance && examCurrentIndex < examQuestions.length - 1) {
                const nextIdx = examCurrentIndex + 1;
                const currentSection = q?.examSection;
                const nextSection = examQuestions[nextIdx]?.examSection;
                if (isMockCourse && mockSection === 'full' && currentSection && nextSection && currentSection !== nextSection) {
                    setSectionTimes(prev => ({ ...prev, [currentSection + '_end']: examTimeLeft, [nextSection + '_start']: examTimeLeft }));
                    setTimeout(() => {
                        setSectionTransition(nextSection);
                        setTimeout(() => {
                            setSectionTransition(null);
                            setExamCurrentIndex(nextIdx);
                        }, 1500);
                    }, 300);
                } else {
                    setTimeout(() => setExamCurrentIndex(idx => idx + 1), 300);
                }
            }
        } catch (e) {
            console.error("submitExamAnswer CRAHSED:", e);
            alert("Crash Detected in submitExamAnswer!\n" + e.message + "\n" + e.stack);
            const q = examQuestions[examCurrentIndex];
            setExamAnswers(prev => {
                const newAnswers = [...prev];
                newAnswers[examCurrentIndex] = { question: q, userAnswer: choice, isCorrect: true, changed: true };
                return newAnswers;
            });
            if (autoAdvance && examCurrentIndex < examQuestions.length - 1) {
                setTimeout(() => setExamCurrentIndex(idx => idx + 1), 300);
            }
        }
    };

    const startReview = (mistakesOnly, sectionFilter, typeFilter) => {
        const validAnswers = examAnswers.filter(a => a != null && a.question != null);
        const typeLabels = { kanji_reading: '漢字読み', kanji: '漢字表記', syntax: '文の組み立て', reading: '読解', listening: '聴解' };
        const getTypeLabel = (a) => typeLabels[a.question?.type] || (a.question?.type === 'grammar' && a.question?.examSection === 'VOCAB' ? '文脈規定' : a.question?.type === 'grammar' ? '文法' : null);
        let questionsToReview = mistakesOnly 
            ? validAnswers.filter(a => !a.isCorrect) 
            : validAnswers;
        if (sectionFilter) questionsToReview = questionsToReview.filter(a => a.question?.examSection === sectionFilter);
        if (typeFilter) questionsToReview = questionsToReview.filter(a => getTypeLabel(a) === typeFilter);
        if (questionsToReview.length === 0) return;
        setReviewQuestions(questionsToReview);
        setReviewCurrentIndex(0);
        setExamState('review');
    };

    useEffect(() => {
        let timer;
        if (examState === 'playing' && !retestData.current) {
            if (examTimeLeft > 0) timer = setInterval(() => {
                setExamTimeLeft(t => t - 1);
                questionTimeAcc.current[currentIndexRef.current] = (questionTimeAcc.current[currentIndexRef.current] || 0) + 1;
            }, 1000);
            else setExamState('result');
        }
        return () => clearInterval(timer);
    }, [examState, examTimeLeft]);

    useEffect(() => {
        if (examState === 'playing') {
            const handler = (e) => { e.preventDefault(); };
            window.addEventListener('beforeunload', handler);
            return () => window.removeEventListener('beforeunload', handler);
        }
    }, [examState]);

    useEffect(() => {
        if (examState === 'playing' && !sectionTransition) {
            const handler = (e) => {
                const q = examQuestions[examCurrentIndex];
                if (!q) return;
                if (e.key >= '1' && e.key <= '4' && q.examChoices) {
                    const idx = parseInt(e.key) - 1;
                    if (idx < q.examChoices.length) submitExamAnswer(q.examChoices[idx]);
                } else if (e.key === 'ArrowRight' && examCurrentIndex < examQuestions.length - 1) {
                    setExamCurrentIndex(i => i + 1);
                } else if (e.key === 'ArrowLeft' && examCurrentIndex > 0) {
                    setExamCurrentIndex(i => i - 1);
                }
            };
            window.addEventListener('keydown', handler);
            return () => window.removeEventListener('keydown', handler);
        }
    }, [examState, examCurrentIndex, sectionTransition, examQuestions]);

    useEffect(() => {
        if (examState === 'review' && reviewQuestions.length > 0) {
            const handler = (e) => {
                if (e.key === 'ArrowRight') setReviewCurrentIndex(i => Math.min(i + 1, reviewQuestions.length - 1));
                else if (e.key === 'ArrowLeft') setReviewCurrentIndex(i => Math.max(i - 1, 0));
            };
            window.addEventListener('keydown', handler);
            return () => window.removeEventListener('keydown', handler);
        }
    }, [examState, reviewQuestions.length]);

    useEffect(() => {
        if (examState !== 'playing' && examState !== 'review') return;
        let startX = 0;
        let startY = 0;
        const onStart = (e) => { startX = e.touches[0].clientX; startY = e.touches[0].clientY; };
        const onEnd = (e) => {
            const dx = e.changedTouches[0].clientX - startX;
            const dy = e.changedTouches[0].clientY - startY;
            if (Math.abs(dx) < 60 || Math.abs(dy) > Math.abs(dx)) return;
            if (examState === 'playing' && !sectionTransition) {
                if (dx < 0 && examCurrentIndex < examQuestions.length - 1) setExamCurrentIndex(i => i + 1);
                else if (dx > 0 && examCurrentIndex > 0) setExamCurrentIndex(i => i - 1);
            } else if (examState === 'review') {
                if (dx < 0) setReviewCurrentIndex(i => Math.min(i + 1, reviewQuestions.length - 1));
                else if (dx > 0) setReviewCurrentIndex(i => Math.max(i - 1, 0));
            }
        };
        window.addEventListener('touchstart', onStart, { passive: true });
        window.addEventListener('touchend', onEnd, { passive: true });
        return () => { window.removeEventListener('touchstart', onStart); window.removeEventListener('touchend', onEnd); };
    }, [examState, examCurrentIndex, sectionTransition, examQuestions.length, reviewQuestions.length]);

    useEffect(() => {
        if (examState === 'playing') {
            if (examTimeLeft === 300) {
                setTimerWarning('⏰ 残り5分です！');
                setTimeout(() => setTimerWarning(null), 3000);
            } else if (examTimeLeft === 60) {
                setTimerWarning('⚡ 残り1分！ 急いでください！');
                setTimeout(() => setTimerWarning(null), 3000);
            }
        }
    }, [examState, examTimeLeft]);

    useEffect(() => {
        if (examState === 'result' && category === 'mock_serious' && user && !hasSavedResult && !retestData.current) {
            setHasSavedResult(true);
            const saveResult = async () => {
                const validAns = examAnswers.filter(a => a != null && a.question != null);
                if (validAns.length === 0) return;
                
                const correctCount = validAns.filter(a => a.isCorrect).length;
                
                const historyEntry = {
                    date: new Date().toISOString(),
                    score: correctCount,
                    total: validAns.length > 0 ? examQuestions.length : 0,
                    section: mockSection
                };
                
                const currentHistory = mockExamHistory || {};
                const versionHistory = currentHistory[mockVersion] || [];
                const updatedHistory = {
                    ...currentHistory,
                    [mockVersion]: [...versionHistory, historyEntry]
                };
                
                setMockExamHistory(updatedHistory);
                try {
                    await updateDoc(doc(db, 'users', user.uid), {
                        mockExamHistory: updatedHistory
                    });
                } catch (e) {
                    console.error("Failed to save mock exam history", e);
                }
            };
            saveResult();
        }
    }, [examState, category, user, examAnswers, mockExamHistory, setMockExamHistory, mockSection, mockVersion, hasSavedResult, examQuestions.length]);

    useEffect(() => { setShowScript(false); }, [reviewCurrentIndex]);
    useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [examCurrentIndex, reviewCurrentIndex]);

    useEffect(() => {
        if (examState === 'playing') {
            const currentQ = examQuestions[examCurrentIndex];
            window.speechSynthesis.cancel();
            if (currentQ && currentQ.examMode === 'LISTENING') {
                const timeoutId = setTimeout(() => playAudioForQuestion(currentQ, currentQ.type === 'listening' ? 1.0 : 0.85), 500);
                return () => clearTimeout(timeoutId);
            }
        } else if (examState === 'review') {
            const reviewAns = reviewQuestions[reviewCurrentIndex];
            if (reviewAns && reviewAns.question.examMode === 'LISTENING') {
                window.speechSynthesis.cancel();
                const timeoutId = setTimeout(() => playAudioForQuestion(reviewAns.question, reviewAns.question.type === 'listening' ? 1.0 : 0.85), 500);
                return () => clearTimeout(timeoutId);
            }
        }
    }, [examState, examCurrentIndex, examQuestions, reviewCurrentIndex, reviewQuestions]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (examState === 'playing') {
                if (['1', '2', '3', '4'].includes(e.key)) {
                    const idx = parseInt(e.key) - 1;
                    const choices = examQuestions[examCurrentIndex]?.examChoices;
                    if (choices && choices[idx]) submitExamAnswer(choices[idx]);
                }
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    });

    return (
        <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-20}} style={{ width: '100%', maxWidth: '650px', margin: '0 auto' }}>
            {examState === 'intro' && (
                <div style={{ background: 'var(--card-bg)', padding: 'clamp(15px, 4vw, 50px)', borderRadius: 'clamp(18px, 3vw, 40px)', boxShadow: 'var(--shadow-lg)', textAlign: 'center', borderTop: '12px solid var(--danger)' }}>
                    <h2 style={{ fontSize: '4em', margin: '0 0 10px 0' }}>📝</h2>
                    <h2 style={{ fontSize: '2em', color: 'var(--text-primary)', fontWeight: '900' }}>{(isMockCourse || isEikenMock) ? currentCategoryConfig?.name?.[uiLang] || 'Mock Test' : (course === 'jlpt_n5' ? t('exam_title_n5') : t('exam_title_gen'))}</h2>
                    
                    {course === 'jlpt_n3' && category === 'mock' && (
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '20px' }}>
                            <button className={`btn-base ${mockType === 'short' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setMockType('short')}>Mini Mock (15m)</button>
                            <button className={`btn-base ${mockType === 'full' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setMockType('full')}>Full Exam (140m)</button>
                        </div>
                    )}

                    {isMockCourse && currentCategoryConfig?.pools && (() => {
                        const poolKeys = Object.keys(currentCategoryConfig.pools).sort();
                        return (
                            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '15px', marginTop: '20px' }}>
                                {poolKeys.map(v => {
                                    const isUnlocked = v === 'no1' || (v === 'no4' ? isAdmin : ((unlockedExams || []).includes(getVersionKey(v)) || isAdmin || (isPremium && v !== 'no4')));
                                    const displayLabel = v === 'no1' ? 'Mock Test No.1' : (v === 'no4' ? (uiLang === 'en' ? 'Mock Test No.4 (Admin Only)' : '模擬試験 No.4 (管理者限定)') : `Mock Test No.${v.slice(2)}`);
                                    return (
                                        <button 
                                            key={v}
                                            className={`btn-base ${mockVersion === v ? 'btn-danger' : 'btn-outline'}`} 
                                            onClick={() => setMockVersion(v)} 
                                            style={{ fontSize: '1em', padding: '12px 24px' }}
                                        >
                                            {!isUnlocked && '🔒 '}{displayLabel}
                                        </button>
                                    );
                                })}
                            </div>
                        );
                    })()}
                    
                    {isMockCourse && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
                            <button className={`btn-base ${mockSection === 'full' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setMockSection('full')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>👑 Full ({course === 'jlpt_n1' ? '170' : (course === 'jlpt_n2' ? '155' : (isN5 ? '90' : '140'))}m)</button>
                            <button className={`btn-base ${mockSection === 'vocab' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setMockSection('vocab')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>📝 Vocab ({isN5 ? '20' : '30'}m)</button>
                            {course === 'jlpt_n5' ? (
                                <button className={`btn-base ${mockSection === 'grammar_reading' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setMockSection('grammar_reading')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>📖 Grammar & Reading (40m)</button>
                            ) : (
                                <>
                                    <button className={`btn-base ${mockSection === 'grammar' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setMockSection('grammar')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>📖 Grammar ({course === 'jlpt_n2' ? '25' : '20'}m)</button>
                                    <button className={`btn-base ${mockSection === 'reading' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setMockSection('reading')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>📚 Reading ({course === 'jlpt_n1' ? '65' : (course === 'jlpt_n2' ? '50' : '40')}m)</button>
                                </>
                            )}
                            <button className={`btn-base ${mockSection === 'listening' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setMockSection('listening')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>🎧 Listening ({course === 'jlpt_n1' ? '60' : (course === 'jlpt_n2' ? '50' : (isN5 ? '30' : '50'))}m)</button>                        </div>
                    )}

                    {isEikenMock && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
                            {course === 'eiken_1' && (
                                <>
                                    <button className={`btn-base ${category === 'mock' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('mock')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>👑 フル模試 (150分)</button>
                                    <button className={`btn-base ${category === 'eiken1_vocab_mock' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken1_vocab_mock')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>📝 大問1 語彙のみ (30分)</button>
                                    <button className={`btn-base ${category === 'eiken1_reading_mock' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken1_reading_mock')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>📚 大問2&3 長文のみ (60分)</button>
                                    <button className={`btn-base ${category === 'eiken1_listening_mock' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken1_listening_mock')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>🎧 リスニングのみ (35分)</button>
                                </>
                            )}
                            {course === 'eiken_pre1' && (
                                <>
                                    <button className={`btn-base ${category === 'mock' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('mock')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>👑 フル模試 (120分)</button>
                                    <button className={`btn-base ${category === 'eikenpre1_vocab_mock' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eikenpre1_vocab_mock')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>📝 大問1 語彙のみ (25分)</button>
                                    <button className={`btn-base ${category === 'eikenpre1_reading_mock' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eikenpre1_reading_mock')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>📚 大問2&3 長文のみ (50分)</button>
                                    <button className={`btn-base ${category === 'eikenpre1_listening_mock' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eikenpre1_listening_mock')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>🎧 リスニングのみ (30分)</button>
                                </>
                            )}
                            {course === 'eiken_2' && (
                                <>
                                    <button className={`btn-base ${category === 'mock' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('mock')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>👑 フル模試 (85分)</button>
                                    <button className={`btn-base ${category === 'eiken2_vocab_mock' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken2_vocab_mock')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>📝 語彙のみ (20分)</button>
                                    <button className={`btn-base ${category === 'eiken2_cloze_mock' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken2_cloze_mock')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>📖 長文空所 (15分)</button>
                                    <button className={`btn-base ${category === 'eiken2_reading_mock' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken2_reading_mock')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>📚 長文内容 (40分)</button>
                                    <button className={`btn-base ${category === 'eiken2_listening_p1_mock' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken2_listening_p1_mock')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>🎧 聴解 第1部 (15分)</button>
                                    <button className={`btn-base ${category === 'eiken2_listening_p2_mock' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken2_listening_p2_mock')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>🎧 聴解 第2部 (15分)</button>
                                </>
                            )}
                            {course === 'eiken_3' && (
                                <>
                                    <button className={`btn-base ${category === 'eiken3_mock' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken3_mock')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>👑 フル模試 (50分)</button>
                                    <button className={`btn-base ${category === 'eiken3_syntax' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken3_syntax')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>📝 語句整序 (15分)</button>
                                    <button className={`btn-base ${category === 'eiken3_reading' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken3_reading')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>📚 長文読解 (20分)</button>
                                    <button className={`btn-base ${category === 'eiken3_listening_p1' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken3_listening_p1')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>🎧 聴解 第1部 (10分)</button>
                                    <button className={`btn-base ${category === 'eiken3_listening_p2' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken3_listening_p2')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>🎧 聴解 第2部 (10分)</button>
                                    <button className={`btn-base ${category === 'eiken3_listening_p3' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken3_listening_p3')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>🎧 聴解 第3部 (10分)</button>
                                </>
                            )}
                            {course === 'eiken_4' && (
                                <>
                                    <button className={`btn-base ${category === 'all' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('all')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>👑 総合テスト (40分)</button>
                                    <button className={`btn-base ${category === 'eiken4_conversation' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken4_conversation')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>📝 会話文穴埋め (15分)</button>
                                    <button className={`btn-base ${category === 'eiken4_syntax' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken4_syntax')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>📖 語句整序 (15分)</button>
                                    <button className={`btn-base ${category === 'eiken4_listening' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken4_listening')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>🎧 リスニング (25分)</button>
                                </>
                            )}
                            {course === 'eiken_5' && (
                                <>
                                    <button className={`btn-base ${category === 'eiken5_mock' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken5_mock')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>👑 フル模試 (40分)</button>
                                    <button className={`btn-base ${category === 'eiken5_vocab' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken5_vocab')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>📝 大問1 語句空所 (15分)</button>
                                    <button className={`btn-base ${category === 'eiken5_conversation' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken5_conversation')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>📖 大問2 会話空所 (10分)</button>
                                    <button className={`btn-base ${category === 'eiken5_syntax' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken5_syntax')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>📚 大問3 語句整序 (15分)</button>
                                    <button className={`btn-base ${category === 'eiken5_listening_p1' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken5_listening_p1')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>🎧 聴解 第1部 (10分)</button>
                                    <button className={`btn-base ${category === 'eiken5_listening_p2' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken5_listening_p2')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>🎧 聴解 第2部 (10分)</button>
                                    <button className={`btn-base ${category === 'eiken5_listening_p3' ? 'btn-danger' : 'btn-outline'}`} onClick={() => setCategory('eiken5_listening_p3')} style={{ fontSize: '0.95em', padding: '12px 18px' }}>🎧 聴解 第3部 (10分)</button>
                                </>
                            )}
                        </div>
                    )}

                    <p style={{ color: 'var(--text-muted)', fontWeight: '700', fontSize: '1.1em', lineHeight: '1.8', margin: '20px 0 40px 0' }}>
                        {t('time_limit')} <strong>{(isMockCourse || isEikenMock) ? Math.floor(EXAM_DURATION / 60) : (isN3Full ? '140' : '15')} mins</strong><br/>
                        {t('questions')} <strong>{EXAM_Q_COUNT}</strong><br/>
                        {course === 'jlpt_n5' ? t('exam_desc_n5') : t('exam_desc_gen')}<br/>
                        <span style={{ fontSize: '0.85em', color: 'var(--danger)' }}>{t('pass_marks')}</span>
                    </p>

                    {category === 'mock_serious' && mockExamHistory && mockExamHistory[mockVersion] && mockExamHistory[mockVersion].filter(h => h.section === mockSection).length > 0 && (() => {
                        const history = mockExamHistory[mockVersion].filter(h => h.section === mockSection);
                        const best = Math.max(...history.map(h => h.score));
                        const bestTotal = history.find(h => h.score === best)?.total || EXAM_Q_COUNT;
                        const avg = Math.round(history.reduce((sum, h) => sum + h.score, 0) / history.length * 10) / 10;
                        return (
                        <div style={{ background: 'var(--panel-bg)', padding: '20px', borderRadius: '20px', margin: '20px 0 40px 0', textAlign: 'left' }}>
                            <h3 style={{ margin: '0 0 15px 0', fontSize: '1.2em', color: 'var(--text-primary)' }}>📊 過去の成績 ({mockSection === 'full' ? 'Full Exam' : mockSection.toUpperCase()})</h3>
                            <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
                                <div style={{ flex: 1, background: 'var(--card-bg)', padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
                                    <p style={{ margin: 0, fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: '700' }}>🏆 最高</p>
                                    <p style={{ margin: '5px 0 0 0', fontSize: '1.4em', fontWeight: '900', color: 'var(--success)' }}>{best}<span style={{ fontSize: '0.5em', color: 'var(--gray)' }}> / {bestTotal}</span></p>
                                </div>
                                <div style={{ flex: 1, background: 'var(--card-bg)', padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
                                    <p style={{ margin: 0, fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: '700' }}>📊 平均</p>
                                    <p style={{ margin: '5px 0 0 0', fontSize: '1.4em', fontWeight: '900', color: 'var(--text-primary)' }}>{avg}<span style={{ fontSize: '0.5em', color: 'var(--gray)' }}> / {bestTotal}</span></p>
                                </div>
                                <div style={{ flex: 1, background: 'var(--card-bg)', padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
                                    <p style={{ margin: 0, fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: '700' }}>📝 受験回数</p>
                                    <p style={{ margin: '5px 0 0 0', fontSize: '1.4em', fontWeight: '900', color: 'var(--text-primary)' }}>{history.length}<span style={{ fontSize: '0.5em', color: 'var(--gray)' }}> 回</span></p>
                                </div>
                            </div>
                            {history.length >= 2 && (() => {
                                const W = 280, H = 100, padX = 30, padY = 15;
                                const rates = history.map(h => Math.round(h.score / h.total * 100));
                                const maxR = Math.max(100, ...rates);
                                const points = rates.map((r, i) => ({
                                    x: padX + (i / (rates.length - 1)) * (W - padX * 2),
                                    y: padY + (1 - r / maxR) * (H - padY * 2)
                                }));
                                const polyline = points.map(p => `${p.x},${p.y}`).join(' ');
                                const passY = padY + (1 - 60 / maxR) * (H - padY * 2);
                                return (
                                    <div style={{ margin: '10px 0 15px 0', background: 'var(--card-bg)', borderRadius: '12px', padding: '10px', textAlign: 'center' }}>
                                        <p style={{ margin: '0 0 5px 0', fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: '700' }}>📈 正答率の推移</p>
                                        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: '300px', height: 'auto' }}>
                                            <line x1={padX} y1={passY} x2={W - padX} y2={passY} stroke="var(--danger)" strokeWidth="0.8" strokeDasharray="4,3" opacity="0.5" />
                                            <text x={W - padX + 3} y={passY + 3} fontSize="7" fill="var(--danger)" opacity="0.7">60%</text>
                                            <polyline points={polyline} fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
                                            {points.map((p, i) => (
                                                <g key={i}>
                                                    <circle cx={p.x} cy={p.y} r="4" fill={rates[i] >= 60 ? 'var(--success)' : 'var(--danger)'} stroke="var(--card-bg)" strokeWidth="1.5" />
                                                    <text x={p.x} y={p.y - 8} textAnchor="middle" fontSize="7" fill="var(--text-muted)" fontWeight="bold">{rates[i]}%</text>
                                                </g>
                                            ))}
                                        </svg>
                                    </div>
                                );
                            })()}
                            <div style={{ maxHeight: '150px', overflowY: 'auto', paddingRight: '10px' }}>
                                {[...history].reverse().map((h, i) => {
                                    const origIdx = history.length - 1 - i;
                                    return (
                                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border-color)', opacity: i === 0 ? 1 : 0.7 }}>
                                        <span style={{ color: 'var(--text-muted)', fontWeight: 'bold' }}>{new Date(h.date).toLocaleDateString()}</span>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <span style={{ fontWeight: '900', color: h.score / h.total >= 0.6 ? 'var(--success)' : 'var(--text-primary)' }}>{h.score} <span style={{fontSize:'0.7em', color:'var(--gray)', fontWeight:'normal'}}>/ {h.total}</span> <span style={{fontSize:'0.8em', marginLeft:'5px'}}>({Math.round(h.score / h.total * 100)}%)</span></span>
                                            <button onClick={async () => {
                                                if (!window.confirm('この記録を削除しますか？')) return;
                                                const allHistory = [...mockExamHistory[mockVersion]];
                                                const globalIdx = allHistory.indexOf(h);
                                                if (globalIdx === -1) return;
                                                allHistory.splice(globalIdx, 1);
                                                const updated = { ...mockExamHistory, [mockVersion]: allHistory };
                                                setMockExamHistory(updated);
                                                if (user) await updateDoc(doc(db, 'users', user.uid), { mockExamHistory: updated }).catch(e => console.error(e));
                                            }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '0.9em', padding: '2px 6px', opacity: 0.5 }}>✕</button>
                                        </div>
                                    </div>
                                    );
                                })}
                            </div>
                        </div>
                        );
                    })()}
                    
                    {!isUnlocked ? (
                        <button className="btn-base btn-warning" onClick={handlePurchaseExam} style={{ padding: '20px 40px', fontSize: '1.3em', width: '100%' }}>
                            🔓 {uiLang === 'en' ? `Purchase (${currentCategoryConfig.price}G)` : `${currentCategoryConfig.price}G で購入する`}
                        </button>
                    ) : !isVersionUnlocked ? (
                        mockVersion === 'no4' && !isAdmin ? (
                            <button className="btn-base" disabled style={{ padding: '20px 40px', fontSize: '1.3em', width: '100%', cursor: 'not-allowed', backgroundColor: 'var(--border-color)', color: 'var(--text-muted)' }}>
                                🔒 模擬試験 No.4 は管理者限定で公開中です
                            </button>
                        ) : (
                            <button className="btn-base btn-warning" onClick={handlePurchaseVersion} style={{ padding: '20px 40px', fontSize: '1.3em', width: '100%' }}>
                                🔓 {uiLang === 'en' ? `Unlock Mock Test No.${mockVersion.replace('no', '')} (${getVersionPrice(mockVersion)}G)` : `模擬試験 No.${mockVersion.replace('no', '')}を ${getVersionPrice(mockVersion)}G で購入する`}
                            </button>
                        )
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {isMockCourse && mockExamHistory && mockExamHistory[mockVersion] && (() => {
                                const history = mockExamHistory[mockVersion].filter(h => h.section === mockSection);
                                if (history.length === 0) return null;
                                const best = Math.max(...history.map(h => Math.round(h.score / h.total * 100)));
                                const last = history[history.length - 1];
                                const lastDate = last.date ? new Date(last.date).toLocaleDateString('ja-JP') : '—';
                                return (
                                    <div style={{ background: 'var(--panel-bg)', borderRadius: '15px', padding: '15px 20px', textAlign: 'left' }}>
                                        <p style={{ margin: '0 0 8px 0', fontWeight: '900', fontSize: '0.85em', color: 'var(--text-muted)' }}>📊 過去の実績</p>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
                                            <div style={{ textAlign: 'center', flex: 1 }}>
                                                <p style={{ margin: 0, fontSize: '0.7em', color: 'var(--text-muted)', fontWeight: '700' }}>受験回数</p>
                                                <p style={{ margin: 0, fontSize: '1.3em', fontWeight: '900', color: 'var(--text-primary)' }}>{history.length}回</p>
                                            </div>
                                            <div style={{ textAlign: 'center', flex: 1 }}>
                                                <p style={{ margin: 0, fontSize: '0.7em', color: 'var(--text-muted)', fontWeight: '700' }}>ベスト</p>
                                                <p style={{ margin: 0, fontSize: '1.3em', fontWeight: '900', color: best >= 60 ? 'var(--success)' : 'var(--danger)' }}>{best}%</p>
                                            </div>
                                            <div style={{ textAlign: 'center', flex: 1 }}>
                                                <p style={{ margin: 0, fontSize: '0.7em', color: 'var(--text-muted)', fontWeight: '700' }}>前回</p>
                                                <p style={{ margin: 0, fontSize: '1.3em', fontWeight: '900', color: 'var(--text-primary)' }}>{Math.round(last.score / last.total * 100)}%</p>
                                                <p style={{ margin: 0, fontSize: '0.6em', color: 'var(--text-muted)' }}>{lastDate}</p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })()}
                            {hasSavedState && (
                                <button className="btn-base" onClick={resumeExam} style={{ padding: '20px 40px', fontSize: '1.3em', width: '100%', background: 'var(--success)', color: '#fff' }}>
                                    ▶️ 続きから再開する (Resume)
                                </button>
                            )}
                            <button className="btn-base btn-danger" onClick={startExam} style={{ padding: '20px 40px', fontSize: '1.3em', width: '100%' }}>
                                {hasSavedState ? '⚠️ 最初からやり直す (Restart)' : t('start_exam')}
                            </button>
                        </div>
                    )}
                    {audioPrefetchStatus && (
                        <p style={{ marginTop: '15px', fontSize: '0.8em', color: audioPrefetchStatus === 'done' ? 'var(--success)' : 'var(--text-muted)', fontWeight: '700', textAlign: 'center' }}>
                            {audioPrefetchStatus === 'loading' ? '🔄 音声データを事前ダウンロード中...' : '✅ 音声データの準備完了'}
                        </p>
                    )}
                </div>
            )}

            {examState === 'playing' && timerWarning && (
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    style={{ background: 'var(--danger)', color: '#fff', padding: '15px 25px', borderRadius: '15px', textAlign: 'center', fontWeight: '900', fontSize: '1.2em', marginBottom: '15px', boxShadow: 'var(--shadow-lg)' }}
                >
                    {timerWarning}
                </motion.div>
            )}

            {examState === 'playing' && sectionTransition && (
                <motion.div
                    key={`transition-${sectionTransition}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    style={{ background: 'var(--card-bg)', padding: '60px 40px', borderRadius: '40px', boxShadow: 'var(--shadow-lg)', textAlign: 'center' }}
                >
                    <p style={{ fontSize: '4em', margin: '0 0 15px 0' }}>
                        {sectionTransition === 'GRAMMAR' ? '📖' : sectionTransition === 'READING' ? '📚' : sectionTransition === 'LISTENING' ? '🎧' : '📝'}
                    </p>
                    <h2 style={{ fontSize: '2em', fontWeight: '900', color: 'var(--text-primary)', margin: 0 }}>
                        {secT(sectionTransition)} Section
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontWeight: '700', marginTop: '10px' }}>セクションが変わります</p>
                </motion.div>
            )}

            {examState === 'playing' && !sectionTransition && examQuestions.length > 0 && (() => {
                const safeIndex = Math.min(examCurrentIndex, examQuestions.length - 1);
                const q = examQuestions[safeIndex];
                if (!q) return <div style={{ textAlign: 'center', padding: '40px' }}><p>問題データの読み込みに失敗しました。</p><button className="btn-base btn-dark" onClick={() => setExamState('intro')}>戻る</button></div>;
                return (
                <div style={{ background: 'var(--card-bg)', padding: zenMode ? '20px' : '40px', borderRadius: '40px', boxShadow: 'var(--shadow-lg)', textAlign: 'center', position: 'relative', transition: 'padding 0.3s' }}>
                    <div style={{ position: 'absolute', top: '-15px', right: '20px', display: 'flex', gap: '8px', zIndex: 10 }}>
                        {(isMockCourse || isEikenMock) && (q?.type === 'reading' || q?.type === 'listening' || q?.examMode === 'LISTENING') && (
                            <button className="btn-base" onClick={() => setZenMode(z => !z)} style={{ padding: '10px 15px', fontSize: '0.9em', boxShadow: 'var(--shadow-md)', background: zenMode ? 'var(--primary)' : 'var(--input-bg)', color: zenMode ? '#fff' : 'var(--text-muted)', border: 'none' }}>
                                👁️ {zenMode ? '集中解除' : '集中モード'}
                            </button>
                        )}
                        {!zenMode && (
                            <>
                                <button 
                                    className="btn-base" 
                                    onClick={() => setFlaggedQuestions(prev => {
                                        const next = new Set(prev);
                                        if (next.has(examCurrentIndex)) next.delete(examCurrentIndex);
                                        else next.add(examCurrentIndex);
                                        return next;
                                    })}
                                    style={{ padding: '10px 15px', fontSize: '0.9em', boxShadow: 'var(--shadow-md)', background: flaggedQuestions.has(examCurrentIndex) ? 'var(--warning)' : 'var(--input-bg)', color: flaggedQuestions.has(examCurrentIndex) ? '#fff' : 'var(--text-muted)', border: 'none' }}
                                >
                                    🚩
                                </button>
                                <button className="btn-base btn-dark" onClick={handleSaveAndQuit} style={{ padding: '10px 20px', fontSize: '0.9em', boxShadow: 'var(--shadow-md)' }}>
                                    ⏸ 中断
                                </button>
                            </>
                        )}
                    </div>
                    {!zenMode && (
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: isMockCourse && mockSection === 'full' ? '10px' : '30px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div style={{ background: 'var(--text-secondary)', color: 'var(--bg-color)', padding: '8px 15px', borderRadius: '10px', fontWeight: 'bold', fontSize: '0.9em' }}>
                                    {secT(q?.examSection || 'GENERAL')}
                                </div>
                                {isMockCourse && (() => {
                                const typeLabels = {
                                    kanji_reading: '漢字読み',
                                    kanji: '漢字表記',
                                    syntax: '文の組み立て',
                                    reading: '読解',
                                    listening: '聴解',
                                    listening_task: '課題理解',
                                    listening_point: 'ポイント理解',
                                    listening_expression: '発話表現',
                                    listening_quick: '即時応答',
                                    grammar_passage: '文章の文法',
                                    paraphrase: '言い換え',
                                };
                                const label = typeLabels[q.type] || (q.type === 'grammar' && q.examSection === 'VOCAB' ? '文脈規定' : q.type === 'grammar' ? '文法' : null);
                                return label ? <span style={{ fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: '700' }}>{label}</span> : null;
                            })()}
                        </div>
                        <div className={`exam-timer ${examTimeLeft < 60 ? 'urgent' : ''}`} style={{ color: (() => { const r = examTimeLeft / EXAM_DURATION; if (r > 0.5) return undefined; if (r > 0.25) return '#f39c12'; if (r > 0.1) return '#e67e22'; return 'var(--danger)'; })() }}>
                            ⏱️ {Math.floor(examTimeLeft / 60)}:{(examTimeLeft % 60).toString().padStart(2, '0')}
                        </div>
                    </div>
                    )}
                    {(isMockCourse || isEikenMock) && !zenMode && (() => {
                        const answered = examAnswers.filter(a => a != null).length;
                        const elapsed = EXAM_DURATION - examTimeLeft;
                        if (answered < 3 || elapsed < 30) return null;
                        const secPerQ = elapsed / answered;
                        const remaining = EXAM_Q_COUNT - answered;
                        const estimatedRemaining = Math.round(remaining * secPerQ);
                        const surplus = Math.round((examTimeLeft - estimatedRemaining) / 60);
                        return (
                            <p style={{ fontSize: '0.75em', color: surplus >= 0 ? 'var(--success)' : 'var(--danger)', fontWeight: '700', margin: '-10px 0 10px 0', textAlign: 'right' }}>
                                {surplus >= 0 ? `📊 約${surplus}分 余裕あり` : `📊 約${Math.abs(surplus)}分 不足 ⚠️`}
                            </p>
                        );
                    })()}
                    {isMockCourse && mockSection === 'full' && (() => {
                        const section = q?.examSection;
                        const paceMap = isN5
                            ? { VOCAB: 4200, GRAMMAR_READING: 1800, LISTENING: 0 }
                            : (course === 'jlpt_n2' 
                                ? { VOCAB: 7500, GRAMMAR: 6000, READING: 3000, LISTENING: 0 }
                                : { VOCAB: 6600, GRAMMAR: 5400, READING: 2400, LISTENING: 2400 });
                        const labelMap = isN5
                            ? { VOCAB: '~20分', GRAMMAR_READING: '~60分', LISTENING: '~90分' }
                            : (course === 'jlpt_n2'
                                ? { VOCAB: '~125分', GRAMMAR: '~100分', READING: '~50分', LISTENING: '~0分' }
                                : { VOCAB: '~110分', GRAMMAR: '~90分', READING: '~40分', LISTENING: '~40分' });
                        const target = paceMap[section];
                        if (target === undefined || target === null) return null;
                        const isBehind = examTimeLeft < target;
                        return (
                            <p style={{ textAlign: 'right', margin: '0 0 15px 0', fontSize: '0.8em', fontWeight: '700', color: isBehind ? 'var(--warning)' : 'var(--text-muted)' }}>
                                {isBehind ? '⚠️' : '💡'} 推奨ペース: {labelMap[section]} までに完了
                            </p>
                        );
                    })()}

                    {!zenMode && (
                        <>
                            <p style={{ fontWeight: '900', color: 'var(--text-muted)', fontSize: '1.1em', marginBottom: '10px' }}>
                                {t('exam_q_label')} {examCurrentIndex + 1} / {EXAM_Q_COUNT}
                            </p>
                            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '20px' }}>
                                <div style={{ display: 'flex', gap: '2px', flex: 1 }}>
                                    {examAnswers.map((a, i) => (
                                        <div key={i} onClick={() => setExamCurrentIndex(i)} style={{
                                            flex: 1,
                                            height: 'ontouchstart' in window ? '14px' : '5px',
                                            borderRadius: '3px',
                                            background: i === examCurrentIndex ? 'var(--primary)' : flaggedQuestions.has(i) ? 'var(--warning)' : a != null ? 'var(--success)' : 'var(--input-bg)',
                                            transition: 'background 0.3s',
                                            cursor: 'pointer'
                                        }} />
                                    ))}
                                </div>
                                <div style={{ position: 'relative' }}>
                                    <button onClick={() => setShowGrid(true)} style={{ background: 'var(--panel-bg)', border: 'none', borderRadius: '8px', padding: '6px 10px', cursor: 'pointer', fontSize: '1.1em', lineHeight: 1 }}>📋</button>
                                    {flaggedQuestions.size > 0 && <span style={{ position: 'absolute', top: '-4px', right: '-4px', background: 'var(--danger)', color: '#fff', fontSize: '0.6em', fontWeight: '900', borderRadius: '50%', width: '16px', height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{flaggedQuestions.size}</span>}
                                </div>
                                {isMockCourse && <button onClick={() => { const v = !autoAdvance; setAutoAdvance(v); localStorage.setItem('eagle_autoAdvance', v); }} style={{ background: autoAdvance ? 'var(--success)' : 'var(--input-bg)', border: 'none', borderRadius: '8px', padding: '6px 8px', cursor: 'pointer', fontSize: '0.65em', fontWeight: '800', color: autoAdvance ? '#fff' : 'var(--text-muted)', lineHeight: 1 }}>{autoAdvance ? 'AUTO' : 'MANUAL'}</button>}
                            </div>
                        </>
                    )}

                    {showGrid === 'confirm' && (() => {
                        const unanswered = examAnswers.filter(a => a == null).length;
                        const answered = examAnswers.filter(a => a != null).length;
                        const flagged = flaggedQuestions.size;
                        return (
                            <div onClick={() => setShowGrid(false)} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
                                <div onClick={e => e.stopPropagation()} style={{ background: 'var(--card-bg)', borderRadius: '20px', padding: '30px', maxWidth: '360px', width: '100%', textAlign: 'center' }}>
                                    <h3 style={{ margin: '0 0 20px 0', fontSize: '1.2em', color: 'var(--text-primary)' }}>📋 提出確認</h3>
                                    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                                        <div style={{ flex: 1, background: 'var(--panel-bg)', padding: '12px', borderRadius: '12px' }}>
                                            <p style={{ margin: 0, fontSize: '0.75em', color: 'var(--text-muted)', fontWeight: '700' }}>✅ 回答済</p>
                                            <p style={{ margin: '4px 0 0 0', fontSize: '1.4em', fontWeight: '900', color: 'var(--success)' }}>{answered}</p>
                                        </div>
                                        <div style={{ flex: 1, background: 'var(--panel-bg)', padding: '12px', borderRadius: '12px' }}>
                                            <p style={{ margin: 0, fontSize: '0.75em', color: 'var(--text-muted)', fontWeight: '700' }}>⬜ 未回答</p>
                                            <p style={{ margin: '4px 0 0 0', fontSize: '1.4em', fontWeight: '900', color: unanswered > 0 ? 'var(--danger)' : 'var(--text-primary)' }}>{unanswered}</p>
                                        </div>
                                        <div style={{ flex: 1, background: 'var(--panel-bg)', padding: '12px', borderRadius: '12px' }}>
                                            <p style={{ margin: 0, fontSize: '0.75em', color: 'var(--text-muted)', fontWeight: '700' }}>🚩 フラグ</p>
                                            <p style={{ margin: '4px 0 0 0', fontSize: '1.4em', fontWeight: '900', color: flagged > 0 ? 'var(--warning)' : 'var(--text-primary)' }}>{flagged}</p>
                                        </div>
                                    </div>
                                    {unanswered > 0 && <p style={{ fontSize: '0.85em', color: 'var(--danger)', fontWeight: '700', margin: '0 0 15px 0' }}>⚠️ 未回答は不正解扱いになります</p>}
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <button className="btn-base btn-outline" onClick={() => setShowGrid(false)} style={{ flex: 1, padding: '14px' }}>戻って確認</button>
                                        <button className="btn-base" onClick={() => { setShowGrid(false); setExamState('result'); }} style={{ flex: 1, padding: '14px', background: 'var(--success)', color: '#fff' }}>📝 採点する</button>
                                    </div>
                                </div>
                            </div>
                        );
                    })()}

                    {showGrid === true && (
                        <div onClick={() => setShowGrid(false)} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
                            <div onClick={e => e.stopPropagation()} style={{ background: 'var(--card-bg)', borderRadius: '20px', padding: '25px', maxWidth: '400px', width: '100%', maxHeight: '70vh', overflowY: 'auto' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                                    <h3 style={{ margin: 0, fontSize: '1.1em', color: 'var(--text-primary)' }}>📋 問題一覧</h3>
                                    <button onClick={() => setShowGrid(false)} style={{ background: 'none', border: 'none', fontSize: '1.3em', cursor: 'pointer', color: 'var(--text-muted)' }}>✕</button>
                                </div>
                                <div style={{ display: 'flex', gap: '6px', marginBottom: '15px', fontSize: '0.75em', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                                    <span>🔵 現在</span><span>🟩 回答済</span><span>🟧 フラグ</span><span>⬜ 未回答</span>
                                </div>
                                {isMockCourse && mockSection === 'full' ? (() => {
                                    const emojiMap = { VOCAB: '📝', GRAMMAR: '📖', READING: '📚', LISTENING: '🎧' };
                                    const sections = [];
                                    let currentSec = null;
                                    examAnswers.forEach((a, i) => {
                                        const sec = examQuestions[i]?.examSection;
                                        if (sec !== currentSec) { sections.push({ label: sec, start: i, items: [] }); currentSec = sec; }
                                        sections[sections.length - 1].items.push({ a, i });
                                    });
                                    return sections.map((sec, si) => (
                                        <div key={si} style={{ marginBottom: '12px' }}>
                                            <p style={{ margin: '0 0 5px 0', fontSize: '0.75em', fontWeight: '800', color: 'var(--text-muted)' }}>
                                                {emojiMap[sec.label] || ''} {secT(sec.label)} (Q.{sec.start + 1}〜{sec.start + sec.items.length})
                                            </p>
                                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: '4px' }}>
                                                {sec.items.map(({ a, i }) => (
                                                    <button key={i} onClick={() => { setExamCurrentIndex(i); setShowGrid(false); }} style={{
                                                        width: '100%', aspectRatio: '1', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '800', fontSize: '0.75em',
                                                        color: i === examCurrentIndex ? '#fff' : 'var(--text-primary)',
                                                        background: i === examCurrentIndex ? 'var(--primary)' : flaggedQuestions.has(i) ? 'var(--warning)' : a != null ? 'var(--success)' : 'var(--input-bg)',
                                                        opacity: i === examCurrentIndex ? 1 : 0.85
                                                    }}>{i + 1}</button>
                                                ))}
                                            </div>
                                        </div>
                                    ));
                                })() : (
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: '5px' }}>
                                        {examAnswers.map((a, i) => (
                                            <button key={i} onClick={() => { setExamCurrentIndex(i); setShowGrid(false); }} style={{
                                                width: '100%', aspectRatio: '1', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '800', fontSize: '0.75em',
                                                color: i === examCurrentIndex ? '#fff' : 'var(--text-primary)',
                                                background: i === examCurrentIndex ? 'var(--primary)' : flaggedQuestions.has(i) ? 'var(--warning)' : a != null ? 'var(--success)' : 'var(--input-bg)',
                                                opacity: i === examCurrentIndex ? 1 : 0.85
                                            }}>{i + 1}</button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    <AnimatePresence mode="wait">
                    <motion.div key={examCurrentIndex} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.15 }}>

                    {q.type === 'counter' ? (
                        <div style={{ textAlign: 'center', padding: '20px 0' }}>
                            <h2 style={{ fontSize: '5em', margin: '0 0 10px 0' }}>{q.emoji}</h2>
                            <p style={{ fontSize: '1.1em', color: 'var(--text-muted)', fontWeight: '800' }}>
                                {Array.isArray(q.english) ? q.english[0] : q.english}
                            </p>
                        </div>
                    ) : q.examMode === 'LISTENING' ? (
                        <div style={{ textAlign: 'center', padding: '30px 0' }}>
                            {getTaskLabel(q) && (
                                <div style={{ display: 'inline-block', backgroundColor: 'var(--primary)', color: '#fff', padding: '4px 12px', borderRadius: '12px', fontSize: '0.85em', fontWeight: 'bold', marginBottom: '15px' }}>
                                    {getTaskLabel(q)}
                                </div>
                            )}
                            <h2 className="pulse" style={{ fontSize: '5em', margin: '0 0 20px 0' }}>🎧</h2>
                            <p style={{ color: 'var(--text-muted)', fontWeight: 'bold', marginBottom: '20px' }}>{t('listen_desc')}</p>
                            {(q.imageUrl || q.image) && <img src={q.imageUrl || q.image} alt="Listening Context" style={{ maxWidth: '100%', borderRadius: '15px', marginBottom: '20px' }} />}
                            <button className="btn-base btn-outline" onClick={() => playAudioForQuestion(q, q.type === 'listening' ? 1.0 : 0.85)}>
                                {isN3Full ? '▶️ 音声を再生' : t('listen_again')}
                            </button>
                        </div>
                    ) : (q.type === 'reading' || q.type === 'grammar_passage') ? (
                        <div>
                            {isMockCourse && (() => {
                                const groupIndices = examQuestions.reduce((acc, eq, i) => {
                                    if ((eq.type === 'reading' || eq.type === 'grammar_passage') && eq.passage === q.passage) acc.push(i);
                                    return acc;
                                }, []);
                                if (groupIndices.length > 1) {
                                    const posInGroup = groupIndices.indexOf(examCurrentIndex) + 1;
                                    return (
                                        <p style={{ fontSize: '0.85em', color: 'var(--primary)', fontWeight: '700', marginBottom: '10px', textAlign: 'left' }}>
                                            📄 この文章: Q.{groupIndices[0] + 1}〜{groupIndices[groupIndices.length - 1] + 1}（{posInGroup}/{groupIndices.length}問目）
                                        </p>
                                    );
                                }
                                return null;
                            })()}
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '6px', marginBottom: '8px' }}>
                                <button onClick={() => setPassageCollapsed(c => !c)} style={{ background: passageCollapsed ? 'var(--primary)' : 'var(--input-bg)', border: 'none', borderRadius: '6px', padding: '4px 10px', cursor: 'pointer', fontWeight: '800', fontSize: '0.75em', color: passageCollapsed ? '#fff' : 'var(--text-muted)' }}>{passageCollapsed ? '📖 表示' : '📖 隠す'}</button>
                                <button onClick={() => { const v = Math.max(0.9, passageFontSize - 0.15); setPassageFontSize(v); localStorage.setItem('eagle_passageFS', v); }} style={{ background: 'var(--input-bg)', border: 'none', borderRadius: '6px', padding: '4px 10px', cursor: 'pointer', fontWeight: '900', fontSize: '0.8em', color: 'var(--text-muted)' }}>A-</button>
                                <button onClick={() => { const v = Math.min(1.65, passageFontSize + 0.15); setPassageFontSize(v); localStorage.setItem('eagle_passageFS', v); }} style={{ background: 'var(--input-bg)', border: 'none', borderRadius: '6px', padding: '4px 10px', cursor: 'pointer', fontWeight: '900', fontSize: '0.8em', color: 'var(--text-muted)' }}>A+</button>
                            </div>
                            {!passageCollapsed && <div style={{ background: 'var(--panel-bg)', padding: '25px', borderRadius: '20px', lineHeight: '2.5', fontSize: `${passageFontSize}em`, fontWeight: '700', color: 'var(--text-secondary)', whiteSpace: 'pre-wrap', textAlign: 'left' }}>
                                {renderGrammarColoredText(formatWithFurigana(q.passage, q.pronunciation || (Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana), showFurigana), showGrammarColor, showFurigana)}
                            </div>}
                            <div style={{ background: 'var(--card-bg)', borderLeft: '6px solid var(--primary)', padding: '20px', marginTop: '20px', textAlign: 'left', borderRadius: '15px', boxShadow: 'var(--shadow-sm)' }}>
                                <p style={{ fontWeight: '900', fontSize: '1.3em', color: 'var(--text-primary)', margin: 0 }}>Q: {renderGrammarColoredText(formatWithFurigana(q.question, q.q_pronunciation || q.question, showFurigana), showGrammarColor, showFurigana)}</p>
                            </div>
                        </div>
                    ) : q.type === 'syntax' ? (
                        <div style={{ textAlign: 'center', padding: '20px 0' }}>
                            {getQuestionInstruction(q) && (
                                <p style={{ fontSize: '1.2em', color: 'var(--text-muted)', marginBottom: '15px', fontWeight: 'bold' }}>
                                    {getQuestionInstruction(q)}
                                </p>
                            )}
                            <h2 style={{ fontSize: '2.2em', color: 'var(--text-primary)', fontWeight: '800', margin: '30px 0', letterSpacing: '2px' }}>
                                {q.question || q.display}
                            </h2>
                        </div>
                    ) : (
                        <div style={{ textAlign: 'center' }}>
                            {getQuestionInstruction(q) && (
                                <p style={{ fontSize: '1.2em', color: 'var(--text-muted)', marginBottom: '15px', fontWeight: 'bold' }}>
                                    {getQuestionInstruction(q)}
                                </p>
                            )}
                            <h2 style={{ fontSize: q.question ? '2em' : '3em', color: 'var(--text-primary)', fontWeight: '800', margin: '30px 0', lineHeight: q.question ? '1.8' : undefined }}>
                                {q.type === 'kanji' 
                                    ? renderGrammarColoredText(getDisplayText(q), showGrammarColor, false) 
                                    : isMockCourse
                                        ? renderGrammarColoredText(getDisplayText(q), showGrammarColor, false)
                                        : renderGrammarColoredText(formatWithFurigana(getDisplayText(q), q.pronunciation || (Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana), showFurigana), showGrammarColor, showFurigana)
                                }
                            </h2>
                        </div>
                    )}

                    <div className="choice-grid" style={{ marginTop: '30px' }}>
                        <AnimatePresence>
                            {q.examChoices.map((choiceText, index) => {
                                const isSelected = examAnswers[examCurrentIndex]?.userAnswer === choiceText;
                                return (
                                <motion.button key={`btn-${index}-${choiceText}`} initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} className="btn-choice" onClick={() => submitExamAnswer(choiceText)} style={{ padding: '25px', borderColor: isSelected ? 'var(--primary)' : '', background: isSelected ? 'rgba(52, 152, 219, 0.1)' : '' }}>
                                    <span className="key-hint" style={{ fontSize: '0.7em' }}>{index + 1}</span>
                                    {renderGrammarColoredText(choiceText, showGrammarColor, showFurigana)}
                                </motion.button>
                                );
                            })}
                        </AnimatePresence>
                    </div>

                    </motion.div>
                    </AnimatePresence>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
                        <button 
                            className="btn-base btn-dark" 
                            disabled={examCurrentIndex === 0} 
                            onClick={() => setExamCurrentIndex(idx => Math.max(0, idx - 1))}
                            style={{ padding: '15px 30px', fontSize: '1.2em', opacity: examCurrentIndex === 0 ? 0.3 : 1 }}
                        >
                            ⬅️ 前へ
                        </button>
                        
                        {examCurrentIndex === examQuestions.length - 1 ? (
                            <button 
                                className="btn-base btn-primary" 
                                onClick={() => setShowGrid('confirm')}
                                style={{ padding: '15px 30px', fontSize: '1.2em', background: 'var(--success)' }}
                            >
                                📝 採点する
                            </button>
                        ) : (
                            <button 
                                className="btn-base btn-dark" 
                                onClick={() => {
                                    const nextIdx = Math.min(examQuestions.length - 1, examCurrentIndex + 1);
                                    const currentSection = examQuestions[examCurrentIndex]?.examSection;
                                    const nextSection = examQuestions[nextIdx]?.examSection;
                                    if (isMockCourse && mockSection === 'full' && currentSection && nextSection && currentSection !== nextSection) {
                                        setSectionTransition(nextSection);
                                        setTimeout(() => {
                                            setSectionTransition(null);
                                            setExamCurrentIndex(nextIdx);
                                        }, 1500);
                                    } else {
                                        setExamCurrentIndex(nextIdx);
                                    }
                                }}
                                style={{ padding: '15px 30px', fontSize: '1.2em' }}
                            >
                                次へ ➡️
                            </button>
                        )}
                    </div>
                    {isMockCourse && (() => {
                        const unansweredCount = examAnswers.filter(a => a == null).length;
                        if (unansweredCount === 0) return null;
                        return (
                            <button className="btn-base btn-outline" onClick={() => {
                                for (let offset = 1; offset <= examAnswers.length; offset++) {
                                    const idx = (examCurrentIndex + offset) % examAnswers.length;
                                    if (examAnswers[idx] == null) { setExamCurrentIndex(idx); return; }
                                }
                            }} style={{ width: '100%', padding: '10px', fontSize: '0.85em', marginTop: '8px' }}>
                                ⏭️ 次の未回答へ（残り{unansweredCount}問）
                            </button>
                        );
                    })()}
                </div>
                );
            })()}

            {examState === 'result' && (() => {
                const validAns = examAnswers.filter(a => a != null && a.question != null);
                const getSectionStats = (sectionName) => {
                    const secAnswers = validAns.filter(a => a.question?.examSection === sectionName);
                    if (secAnswers.length === 0) return { correct: 0, total: 0, rate: 0 };
                    const correct = secAnswers.filter(a => a.isCorrect).length;
                    return { correct, total: secAnswers.length, rate: Math.round((correct / secAnswers.length) * 100) };
                };

                const vocab = getSectionStats('VOCAB');
                const grammar = getSectionStats('GRAMMAR');
                const reading = getSectionStats('READING');
                const listening = getSectionStats('LISTENING');
                const general = getSectionStats('GENERAL');

                const correctCount = validAns.filter(a => a.isCorrect).length;
                const passRate = Math.round((correctCount / EXAM_Q_COUNT) * 100);
                
                const isSectionFail = (course === 'jlpt_n5' || isN3Full) && [vocab, grammar, reading, listening].some(s => s.total > 0 && s.rate < 30);
                const isPassed = passRate >= 60 && !isSectionFail;

                let sectionsToDisplay = [];
                if (course === 'jlpt_n5' || isN3Full) {
                    sectionsToDisplay = [ { label: 'VOCAB', stats: vocab }, { label: 'GRAMMAR', stats: grammar }, { label: 'READING', stats: reading }, { label: 'LISTENING', stats: listening } ];
                } else if (isMockCourse && mockSection !== 'full') {
                    const specificStat = getSectionStats(mockConfig.label);
                    sectionsToDisplay = [ { label: mockConfig.label, stats: specificStat } ];
                } else {
                    sectionsToDisplay = [ { label: 'GENERAL', stats: general } ];
                }

                let deltaElement = null;
                if (category === 'mock_serious' && mockExamHistory && mockExamHistory[mockVersion]) {
                    const historyForSection = mockExamHistory[mockVersion].filter(h => h.section === mockSection);
                    if (historyForSection.length > 1) {
                        const previous = historyForSection[historyForSection.length - 2];
                        const current = historyForSection[historyForSection.length - 1];
                        const diff = current.score - previous.score;
                        if (diff > 0) {
                            deltaElement = <p style={{ color: 'var(--success)', fontWeight: '900', margin: '10px 0 0 0', fontSize: '1.2em' }}>⬆️ 前回より +{diff} 問正解！</p>;
                        } else if (diff < 0) {
                            deltaElement = <p style={{ color: 'var(--danger)', fontWeight: '900', margin: '10px 0 0 0', fontSize: '1.2em' }}>⬇️ 前回より {diff} 問…</p>;
                        } else {
                            deltaElement = <p style={{ color: 'var(--text-muted)', fontWeight: '900', margin: '10px 0 0 0', fontSize: '1.2em' }}>前回と同じ正答数です</p>;
                        }
                    }
                }
                const isPerfect = passRate === 100;

                return (
                    <motion.div initial={{scale:0.95, opacity:0}} animate={{scale:1, opacity:1}} style={{ background: 'var(--card-bg)', padding: 'clamp(15px, 4vw, 50px)', borderRadius: 'clamp(18px, 3vw, 40px)', boxShadow: isPerfect ? '0 0 40px rgba(255, 215, 0, 0.4)' : 'var(--shadow-lg)', textAlign: 'center', borderTop: `12px solid ${isPerfect ? '#FFD700' : isPassed ? 'var(--success)' : 'var(--danger)'}`, position: 'relative', overflow: 'hidden' }}>
                        {isPerfect && (
                            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none', overflow: 'hidden' }}>
                                {[...Array(20)].map((_, i) => (
                                    <div key={i} style={{
                                        position: 'absolute',
                                        top: '-10px',
                                        left: `${Math.random() * 100}%`,
                                        width: '8px',
                                        height: '8px',
                                        borderRadius: i % 3 === 0 ? '50%' : '0',
                                        background: ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'][i % 6],
                                        animation: `confetti-fall ${2 + Math.random() * 3}s linear ${Math.random() * 2}s infinite`,
                                    }} />
                                ))}
                                <style>{`
                                    @keyframes confetti-fall {
                                        0% { transform: translateY(-10px) rotate(0deg); opacity: 1; }
                                        100% { transform: translateY(700px) rotate(720deg); opacity: 0; }
                                    }
                                `}</style>
                            </div>
                        )}
                        <h2 style={{ fontSize: '4em', margin: '0 0 10px 0' }}>{isPerfect ? '👑' : isPassed ? '🎉' : '💦'}</h2>
                        <h2 style={{ fontSize: '2em', color: isPerfect ? '#FFD700' : isPassed ? 'var(--success)' : 'var(--danger)', fontWeight: '900' }}>
                            {isPerfect ? '✨ Perfect Score! ✨' : isPassed ? t('pass_level') : t('almost_there')}
                        </h2>
                        {isSectionFail && passRate >= 60 && <p style={{ color: 'var(--danger)', fontWeight: 'bold' }}>{t('failed_sec')}</p>}
                        {isMockCourse && mockExamHistory && mockExamHistory[mockVersion] && (() => {
                            const historyForSection = mockExamHistory[mockVersion].filter(h => h.section === mockSection);
                            if (historyForSection.length < 2) return null;
                            const pastBest = Math.max(...historyForSection.slice(0, -1).map(h => Math.round(h.score / h.total * 100)));
                            if (passRate <= pastBest) return null;
                            return (
                                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.3 }} style={{ background: 'linear-gradient(135deg, #FFD700, #FFA500)', padding: '12px 20px', borderRadius: '15px', margin: '10px 0' }}>
                                    <p style={{ margin: 0, fontWeight: '900', color: '#fff', fontSize: '1.1em' }}>🏆 自己ベスト更新！</p>
                                    <p style={{ margin: '4px 0 0 0', fontWeight: '700', color: 'rgba(255,255,255,0.9)', fontSize: '0.85em' }}>前回ベスト: {pastBest}% → 今回: {passRate}% (+{passRate - pastBest}%)</p>
                                </motion.div>
                            );
                        })()}
                        
                        {isMockCourse && !retestData.current && (() => {
                            const levels = [
                                { emoji: '😰', label: '激ムズ' },
                                { emoji: '😓', label: '難' },
                                { emoji: '😐', label: '普通' },
                                { emoji: '🙂', label: '易' },
                                { emoji: '😎', label: '余裕' }
                            ];
                            return (
                                <div style={{ margin: '15px 0', padding: '12px', background: 'var(--panel-bg)', borderRadius: '15px' }}>
                                    <p style={{ margin: '0 0 8px 0', fontSize: '0.8em', fontWeight: '800', color: 'var(--text-muted)' }}>今回の難易度は？</p>
                                    <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                                        {levels.map((l, i) => (
                                            <button key={i} onClick={async () => {
                                                setExamDifficulty(i);
                                                if (user && mockExamHistory && mockExamHistory[mockVersion]) {
                                                    const hist = [...mockExamHistory[mockVersion]];
                                                    const lastIdx = hist.length - 1;
                                                    if (lastIdx >= 0) {
                                                        hist[lastIdx] = { ...hist[lastIdx], difficulty: i };
                                                        const updated = { ...mockExamHistory, [mockVersion]: hist };
                                                        setMockExamHistory(updated);
                                                        await updateDoc(doc(db, 'users', user.uid), { mockExamHistory: updated }).catch(() => {});
                                                    }
                                                }
                                            }} style={{ flex: 1, padding: '8px 4px', border: examDifficulty === i ? '2px solid var(--primary)' : '1px solid var(--border-color)', borderRadius: '10px', background: examDifficulty === i ? 'rgba(52,152,219,0.1)' : 'transparent', cursor: 'pointer', textAlign: 'center' }}>
                                                <div style={{ fontSize: '1.3em' }}>{l.emoji}</div>
                                                <div style={{ fontSize: '0.6em', fontWeight: '700', color: 'var(--text-muted)', marginTop: '2px' }}>{l.label}</div>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            );
                        })()}
                        {isMockCourse && (() => {
                            let rank = { title: '研修生', sub: 'Keep Going!', emoji: '🍂', color: 'var(--text-muted)', bg: 'var(--input-bg)', border: '2px solid var(--border-color)' };
                            if (passRate >= 90) rank = { title: 'S級', sub: 'JLPT Master', emoji: '🌸', color: '#fff', bg: 'linear-gradient(135deg, #f1c40f, #f39c12)', border: 'none' };
                            else if (passRate >= 80) rank = { title: 'A級', sub: 'Expert', emoji: '🌺', color: '#fff', bg: 'linear-gradient(135deg, #e74c3c, #c0392b)', border: 'none' };
                            else if (passRate >= 70) rank = { title: 'B級', sub: 'Proficient', emoji: '🌼', color: '#fff', bg: 'linear-gradient(135deg, #3498db, #2980b9)', border: 'none' };
                            else if (passRate >= 60) rank = { title: 'C級', sub: 'Passable', emoji: '🌻', color: '#fff', bg: 'linear-gradient(135deg, #2ecc71, #27ae60)', border: 'none' };

                            return (
                                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', bounce: 0.5, delay: 0.5 }} style={{ margin: '10px auto 20px auto', display: 'inline-block', background: rank.bg, border: rank.border, padding: '15px 30px', borderRadius: '30px', boxShadow: passRate >= 60 ? '0 10px 20px rgba(0,0,0,0.15)' : 'none' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        <span style={{ fontSize: '3em', filter: passRate >= 60 ? 'drop-shadow(0 4px 6px rgba(0,0,0,0.2))' : 'none' }}>{rank.emoji}</span>
                                        <div style={{ textAlign: 'left', color: rank.color }}>
                                            <div style={{ fontSize: '0.8em', fontWeight: '900', opacity: 0.9, letterSpacing: '2px' }}>RANK</div>
                                            <div style={{ fontSize: '1.8em', fontWeight: '900', lineHeight: '1' }}>{rank.title}</div>
                                            <div style={{ fontSize: '0.9em', fontWeight: '700', opacity: 0.9, marginTop: '4px' }}>{rank.sub}</div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })()}

                        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', margin: '10px 0 30px 0', background: 'var(--panel-bg)', padding: '20px', borderRadius: '25px' }}>
                            <div>
                                <p style={{ color: 'var(--text-muted)', fontWeight: '800', margin: 0, fontSize: '0.9em' }}>{t('score')}</p>
                                <p style={{ fontSize: '2.5em', fontWeight: '900', color: 'var(--text-primary)', margin: 0 }}>{correctCount} <span style={{fontSize:'0.5em', color:'var(--gray)'}}>/ {EXAM_Q_COUNT}</span></p>
                                {deltaElement}
                            </div>
                            <div>
                                <p style={{ color: 'var(--text-muted)', fontWeight: '800', margin: 0, fontSize: '0.9em' }}>{t('overall_rate')}</p>
                                <p style={{ fontSize: '2.5em', fontWeight: '900', color: isPassed ? 'var(--success)' : 'var(--danger)', margin: 0 }}>{passRate}%</p>
                            </div>
                            <div>
                                <p style={{ color: 'var(--text-muted)', fontWeight: '800', margin: 0, fontSize: '0.9em' }}>⏱️ 所要時間</p>
                                <p style={{ fontSize: '2.5em', fontWeight: '900', color: 'var(--text-primary)', margin: 0 }}>{Math.floor((EXAM_DURATION - examTimeLeft) / 60)}<span style={{fontSize:'0.5em', color:'var(--gray)'}}> / {Math.floor(EXAM_DURATION / 60)}分</span></p>
                            </div>
                        </div>

                        <div style={{ textAlign: 'left', marginBottom: '40px' }}>
                            <h4 style={{ color: 'var(--text-primary)', fontWeight: '900', borderBottom: '2px solid var(--card-border)', paddingBottom: '10px' }}>{t('sec_scores')}</h4>
                            {sectionsToDisplay.map((sec, i) => (
                                <div key={i} style={{ marginBottom: '15px', opacity: sec.stats.total === 0 ? 0.4 : 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontWeight: 'bold', color: 'var(--text-secondary)', fontSize: '0.9em' }}>
                                        <span>{secT(sec.label)} {(() => {
                                            const s = sectionTimes[sec.label + '_start'] ?? EXAM_DURATION;
                                            const e = sectionTimes[sec.label + '_end'] ?? examTimeLeft;
                                            const mins = Math.round((s - e) / 60);
                                            return sec.stats.total > 0 && mins > 0 ? <span style={{ fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: 'normal' }}>({mins}分)</span> : null;
                                        })()}</span>
                                        {sec.stats.total === 0 ? (
                                            <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>— (N/A)</span>
                                        ) : (
                                            <span>
                                                <span style={{ color: sec.stats.rate < 30 ? 'var(--danger)' : 'var(--success)' }}>{sec.stats.correct} / {sec.stats.total} ({sec.stats.rate}%)</span>
                                                {sec.stats.rate < 30 && <span style={{ fontSize: '0.8em', color: 'var(--danger)', fontWeight: '900', marginLeft: '6px' }}>❌ 基準点未達</span>}
                                            </span>
                                        )}
                                    </div>
                                    <div style={{ width: '100%', height: '10px', background: 'var(--input-bg)', borderRadius: '5px', overflow: 'hidden' }}>
                                        <div style={{ width: `${sec.stats.rate}%`, height: '100%', background: sec.stats.total === 0 ? 'var(--text-muted)' : (sec.stats.rate < 30 ? 'var(--danger)' : 'var(--primary)') }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {isMockCourse && (isN3Full || mockSection === 'full') && (() => {
                            const sections = course === 'jlpt_n5' ? ['VOCAB', 'GRAMMAR_READING', 'LISTENING'] : ['VOCAB', 'GRAMMAR', 'READING', 'LISTENING'];
                            const times = sections.map(s => {
                                const start = sectionTimes[s + '_start'] ?? EXAM_DURATION;
                                const end = sectionTimes[s + '_end'] ?? examTimeLeft;
                                return { label: s, mins: Math.round((start - end) / 60) };
                            });
                            const totalMins = times.reduce((sum, t) => sum + t.mins, 0);
                            if (totalMins === 0) return null;
                            const maxMins = Math.max(...times.map(t => t.mins));
                            const emojiMap = { VOCAB: '📝', GRAMMAR: '📖', READING: '📚', GRAMMAR_READING: '📖📚', LISTENING: '🎧' };
                            return (
                                <div style={{ textAlign: 'left', marginBottom: '40px' }}>
                                    <h4 style={{ color: 'var(--text-primary)', fontWeight: '900', borderBottom: '2px solid var(--card-border)', paddingBottom: '10px' }}>⏱️ 時間配分</h4>
                                    {times.map((t, i) => (
                                        <div key={i} style={{ marginBottom: '8px' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8em', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '3px' }}>
                                                <span>{emojiMap[t.label]} {t.label}</span>
                                                <span>{t.mins}分 ({totalMins > 0 ? Math.round(t.mins / totalMins * 100) : 0}%)</span>
                                            </div>
                                            <div style={{ width: '100%', height: '8px', background: 'var(--input-bg)', borderRadius: '4px', overflow: 'hidden' }}>
                                                <div style={{ width: `${maxMins > 0 ? (t.mins / maxMins * 100) : 0}%`, height: '100%', background: ['#3498db', '#2ecc71', '#e67e22', '#9b59b6'][i], borderRadius: '4px', transition: 'width 0.5s' }}></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            );
                        })()}

                        {isMockCourse && (() => {
                            const typeLabels = { kanji_reading: '漢字読み', kanji: '漢字表記', syntax: '文の組み立て', reading: '読解', listening: '聴解', listening_task: '課題理解', listening_point: 'ポイント理解', listening_expression: '発話表現', listening_quick: '即時応答', grammar_passage: '文章の文法', paraphrase: '言い換え', paraphrase_vocab: '言い換え', context_vocab: '文脈規定', grammar_distinction: '文法形式' };
                            const getTypeLabel = (a) => typeLabels[a.question?.type] || (a.question?.type === 'grammar' && a.question?.examSection === 'VOCAB' ? '文脈規定' : a.question?.type === 'grammar' ? '文法' : null);
                            const typeMap = {};
                            validAns.forEach(a => {
                                const label = getTypeLabel(a);
                                if (!label) return;
                                if (!typeMap[label]) typeMap[label] = { correct: 0, total: 0 };
                                typeMap[label].total++;
                                if (a.isCorrect) typeMap[label].correct++;
                            });
                            const entries = Object.entries(typeMap).map(([label, s]) => ({ label, ...s, rate: Math.round(s.correct / s.total * 100) }));
                            if (entries.length <= 1) return null;
                            const weakEntries = entries.filter(e => e.rate < 50);
                            return (
                                <div style={{ textAlign: 'left', marginBottom: '40px' }}>
                                    <h4 style={{ color: 'var(--text-primary)', fontWeight: '900', borderBottom: '2px solid var(--card-border)', paddingBottom: '10px' }}>{t('type_analysis')}</h4>
                                    {entries.map((e, i) => (
                                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
                                            <span style={{ fontWeight: '700', color: 'var(--text-secondary)', fontSize: '0.9em' }}>{e.label}</span>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <span style={{ fontWeight: '900', color: e.rate < 50 ? 'var(--danger)' : 'var(--success)', fontSize: '0.9em' }}>
                                                    {e.correct}/{e.total} ({e.rate}%) {e.rate < 50 ? '⚠️' : ''}
                                                </span>
                                                {e.total - e.correct > 0 && <button onClick={() => startReview(true, null, e.label)} style={{ background: 'none', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '2px 8px', cursor: 'pointer', fontSize: '0.7em', fontWeight: '700', color: 'var(--primary)' }}>{t('review_btn')}</button>}
                                            </div>
                                        </div>
                                    ))}
                                    {weakEntries.length > 0 && (
                                        <p style={{ color: 'var(--danger)', fontWeight: '700', fontSize: '0.85em', marginTop: '10px' }}>
                                            💡 弱点: {weakEntries.map(e => e.label).join('、')} を重点的に復習しましょう！
                                        </p>
                                    )}
                                </div>
                            );
                        })()}

                        {isMockCourse && !retestData.current && (() => {
                            const times = Object.entries(questionTimeAcc.current).map(([idx, sec]) => ({ idx: parseInt(idx), sec }));
                            if (times.length === 0) return null;
                            times.sort((a, b) => b.sec - a.sec);
                            const top3 = times.slice(0, 3).filter(t => t.sec > 0);
                            if (top3.length === 0) return null;
                            return (
                                <div style={{ textAlign: 'left', marginBottom: '40px' }}>
                                    <h4 style={{ color: 'var(--text-primary)', fontWeight: '900', borderBottom: '2px solid var(--card-border)', paddingBottom: '10px' }}>{t('time_taken_top3')}</h4>
                                    {top3.map((tItem, i) => {
                                        const q = examQuestions[tItem.idx];
                                        const isListening = q?.type === 'listening' || q?.examMode === 'LISTENING';
                                        return (
                                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border-color)' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                    <span style={{ fontSize: '1.2em' }}>{['🥇', '🥈', '🥉'][i]}</span>
                                                    <div>
                                                        <div style={{ fontWeight: '800', color: 'var(--text-primary)', fontSize: '0.9em' }}>Q.{tItem.idx + 1} {q?.examSection ? `(${q.examSection})` : ''}</div>
                                                        <div style={{ color: 'var(--danger)', fontWeight: '900', fontSize: '0.85em' }}>{Math.floor(tItem.sec / 60)}{t('minutes')} {tItem.sec % 60}{t('seconds')}</div>
                                                    </div>
                                                </div>
                                                <button onClick={() => {
                                                    setReviewQuestions([examAnswers[tItem.idx]]);
                                                    setReviewCurrentIndex(0);
                                                    setExamState('review');
                                                }} style={{ background: 'var(--primary)', border: 'none', borderRadius: '8px', padding: '6px 12px', color: '#fff', fontWeight: 'bold', fontSize: '0.8em', cursor: 'pointer' }}>
                                                    {isListening ? t('review_play') : t('review_do')}
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>
                            );
                        })()}

                        {isMockCourse && (() => {
                            const changedAns = validAns.filter(a => a.changed);
                            if (changedAns.length === 0) return null;
                            const helpedCount = changedAns.filter(a => a.isCorrect && !a.wasPreviouslyCorrect).length;
                            const hurtCount = changedAns.filter(a => !a.isCorrect && a.wasPreviouslyCorrect).length;
                            return (
                                <div style={{ textAlign: 'left', marginBottom: '40px' }}>
                                    <h4 style={{ color: 'var(--text-primary)', fontWeight: '900', borderBottom: '2px solid var(--card-border)', paddingBottom: '10px' }}>{t('change_analysis')}</h4>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
                                        <span style={{ fontWeight: '700', color: 'var(--text-secondary)', fontSize: '0.9em' }}>{t('changed_questions')}</span>
                                        <span style={{ fontWeight: '900', fontSize: '0.9em' }}>{changedAns.length}{t('questions_count')}</span>
                                    </div>
                                    {helpedCount > 0 && <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
                                        <span style={{ fontWeight: '700', color: 'var(--text-secondary)', fontSize: '0.9em' }}>{t('changed_to_correct')}</span>
                                        <span style={{ fontWeight: '900', color: 'var(--success)', fontSize: '0.9em' }}>{helpedCount}{t('questions_count')}</span>
                                    </div>}
                                    {hurtCount > 0 && <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
                                        <span style={{ fontWeight: '700', color: 'var(--text-secondary)', fontSize: '0.9em' }}>{t('changed_to_wrong')}</span>
                                        <span style={{ fontWeight: '900', color: 'var(--danger)', fontSize: '0.9em' }}>{hurtCount}{t('questions_count')}</span>
                                    </div>}
                                    {hurtCount > helpedCount && <p style={{ color: 'var(--danger)', fontWeight: '700', fontSize: '0.85em', marginTop: '10px' }}>{t('trust_instincts')}</p>}
                                </div>
                            );
                        })()}

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '30px' }}>
                            <button className="btn-base" onClick={() => startReview(false)} style={{ width: '100%', padding: '20px', fontSize: '1.2em', background: 'var(--primary)', color: '#fff' }}>
                                {t('review_all')} ({validAns.length}{t('questions_count')})
                            </button>
                            {validAns.filter(a => !a.isCorrect).length > 0 && (
                                <button className="btn-base btn-danger" onClick={() => startReview(true)} style={{ width: '100%', padding: '20px', fontSize: '1.2em' }}>
                                    {t('review_wrong')} ({validAns.filter(a => !a.isCorrect).length}{t('questions_count')})
                                </button>
                            )}
                            {flaggedQuestions.size > 0 && (() => {
                                const flaggedLucky = examAnswers.filter((a, i) => a != null && flaggedQuestions.has(i) && a.isCorrect);
                                const flaggedWrong = examAnswers.filter((a, i) => a != null && flaggedQuestions.has(i) && !a.isCorrect);
                                return (
                                    <>
                                        {flaggedLucky.length > 0 && (
                                            <button className="btn-base" onClick={() => {
                                                setReviewQuestions(flaggedLucky);
                                                setReviewCurrentIndex(0);
                                                setExamState('review');
                                            }} style={{ width: '100%', padding: '20px', fontSize: '1.2em', background: 'var(--warning)', color: '#fff' }}>
                                                {t('review_fluke')} ({flaggedLucky.length}{t('questions_count')})
                                            </button>
                                        )}
                                        {flaggedWrong.length > 0 && (
                                            <button className="btn-base" onClick={() => {
                                                setReviewQuestions(flaggedWrong);
                                                setReviewCurrentIndex(0);
                                                setExamState('review');
                                            }} style={{ width: '100%', padding: '20px', fontSize: '1.2em', background: '#e67e22', color: '#fff' }}>
                                                {t('review_flagged_wrong')} ({flaggedWrong.length}{t('questions_count')})
                                            </button>
                                        )}
                                    </>
                                );
                            })()}
                            {isMockCourse && validAns.filter(a => !a.isCorrect).length > 0 && !retestData.current && (
                                <button className="btn-base" onClick={() => {
                                    const wrongQs = validAns.filter(a => !a.isCorrect).map(a => a.question);
                                    retestData.current = { questions: examQuestions, answers: examAnswers, timeLeft: examTimeLeft, sectionTimes: { ...sectionTimes }, flagged: new Set(flaggedQuestions) };
                                    setExamQuestions(wrongQs);
                                    setExamAnswers(new Array(wrongQs.length).fill(null));
                                    setExamCurrentIndex(0);
                                    setFlaggedQuestions(new Set());
                                    setExamState('playing');
                                }} style={{ width: '100%', padding: '20px', fontSize: '1.2em', background: 'linear-gradient(135deg, #e74c3c, #c0392b)', color: '#fff' }}>
                                    {t('retest_wrong')} ({validAns.filter(a => !a.isCorrect).length}{t('questions_count')})
                                </button>
                            )}
                            {retestData.current && (
                                <button className="btn-base btn-outline" onClick={() => {
                                    const d = retestData.current;
                                    retestData.current = null;
                                    setExamQuestions(d.questions);
                                    setExamAnswers(d.answers);
                                    setExamTimeLeft(d.timeLeft);
                                    setSectionTimes(d.sectionTimes);
                                    setFlaggedQuestions(d.flagged);
                                    setExamState('result');
                                }} style={{ width: '100%', padding: '20px', fontSize: '1.2em' }}>
                                    {t('return_results')}
                                </button>
                            )}
                            {(isN3Full || (isMockCourse && mockSection === 'full')) && (() => {
                                const sectionMistakes = ['VOCAB', 'GRAMMAR', 'READING', 'LISTENING']
                                    .map(s => ({ section: s, count: validAns.filter(a => !a.isCorrect && a.question?.examSection === s).length }))
                                    .filter(s => s.count > 0);
                                if (sectionMistakes.length <= 1) return null;
                                const emojiMap = { VOCAB: '📝', GRAMMAR: '📖', READING: '📚', LISTENING: '🎧' };
                                return (
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                                        {sectionMistakes.map(s => (
                                            <button key={s.section} className="btn-base btn-outline" onClick={() => startReview(true, s.section)} style={{ flex: '1 1 45%', padding: '15px', fontSize: '0.95em' }}>
                                                {emojiMap[s.section]} {secT(s.section)} の間違い ({s.count}問)
                                            </button>
                                        ))}
                                    </div>
                                );
                            })()}
                        </div>

                        {isMockCourse && (
                            <MockExamCertificate 
                                passRate={passRate} 
                                correctCount={correctCount} 
                                totalCount={EXAM_Q_COUNT} 
                                course={course} 
                                uiLang={uiLang} 
                            />
                        )}

                        <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                            <button className="btn-base" onClick={() => {
                                const tweet = `🦅 Soya Project Eagleの【JLPT ${course === 'jlpt_n1' ? 'N1' : course === 'jlpt_n2' ? 'N2' : course === 'jlpt_n3' ? 'N3' : course === 'jlpt_n4' ? 'N4' : 'N5'} 本気模擬試験】を受験しました！\n\n📊 スコア: ${correctCount}/${EXAM_Q_COUNT} (${passRate}%)\n⏱️ タイム: ${Math.floor((EXAM_DURATION - examTimeLeft) / 60)}分${(EXAM_DURATION - examTimeLeft) % 60}秒\n🏅 ランク: ${passRate >= 90 ? 'S級' : passRate >= 80 ? 'A級' : passRate >= 70 ? 'B級' : passRate >= 60 ? 'C級' : '研修生'}\n\n無料で本格的な模試が受けられる神アプリ！✨\n#SoyaProjectEagle #日本語学習 #JLPT\nhttps://soya-eagle-online.com/?ref=${user?.uid || ''}`;
                                openUrl(`https://twitter.com/intent/tweet?text=${encodeURIComponent(tweet)}`);
                            }} style={{ width: '100%', padding: '20px', fontSize: '1.2em', background: '#000', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                                𝕏 結果をシェアして記録を残す
                            </button>
                        </div>

                        {course && course.startsWith('jlpt') && (
                            <div style={{ borderTop: '2px dashed var(--card-border)', marginTop: '10px', paddingTop: '15px', marginBottom: '15px' }}>
                                <BookRecommendation equippedCompanion={null} course={course} category={category} scoreRate={passRate} />
                            </div>
                        )}

                        <button className="btn-base btn-dark" onClick={() => { navigate('/app/dashboard'); }} style={{ width: '100%', padding: '20px', fontSize: '1.2em' }}>
                            {t('ret_profile')}
                        </button>
                    </motion.div>
                );
            })()}

            {examState === 'review' && reviewQuestions.length > 0 && (() => {
                const reviewAns = reviewQuestions[reviewCurrentIndex];
                const q = reviewAns.question;
                return (
                <div style={{ background: 'var(--card-bg)', padding: '40px', borderRadius: '40px', boxShadow: 'var(--shadow-lg)', textAlign: 'center', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: '-15px', right: '20px' }}>
                        <button className="btn-base btn-dark" onClick={() => setExamState('result')} style={{ padding: '10px 20px', fontSize: '0.9em', boxShadow: 'var(--shadow-md)' }}>
                            ↩️ 結果に戻る
                        </button>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{ background: 'var(--text-secondary)', color: 'var(--bg-color)', padding: '8px 15px', borderRadius: '10px', fontWeight: 'bold', fontSize: '0.9em' }}>
                                {secT(q?.examSection || 'GENERAL')} - Review
                            </div>
                            {isMockCourse && (() => {
                                const typeLabels = { kanji_reading: '漢字読み', kanji: '漢字表記', syntax: '文の組み立て', reading: '読解', listening: '聴解', listening_task: '課題理解', listening_point: 'ポイント理解', listening_expression: '発話表現', listening_quick: '即時応答', grammar_passage: '文章の文法', paraphrase: '言い換え', paraphrase_vocab: '言い換え', context_vocab: '文脈規定', grammar_distinction: '文法形式' };
                                const label = typeLabels[q.type] || (q.type === 'grammar' && q.examSection === 'VOCAB' ? '文脈規定' : q.type === 'grammar' ? '文法' : null);
                                return label ? <span style={{ fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: '700' }}>{label}</span> : null;
                            })()}
                        </div>
                        <div style={{ fontWeight: 'bold', color: reviewAns.isCorrect ? 'var(--success)' : 'var(--danger)' }}>
                            {reviewAns.isCorrect ? '⭕️ 正解' : '❌ 不正解'}
                        </div>
                    </div>

                    <p style={{ fontWeight: '900', color: 'var(--text-muted)', fontSize: '1.1em', marginBottom: '20px' }}>
                        Review: {reviewCurrentIndex + 1} / {reviewQuestions.length}
                        <span style={{ fontSize: '0.8em', marginLeft: '10px', color: 'var(--gray)' }}>
                            (Q.{examAnswers.indexOf(reviewAns) + 1})
                        </span>
                    </p>

                    <div style={{ display: 'flex', gap: '2px', marginBottom: '20px' }}>
                        {reviewQuestions.map((rq, i) => (
                            <div key={i} onClick={() => setReviewCurrentIndex(i)} style={{
                                flex: 1,
                                height: 'ontouchstart' in window ? '14px' : '8px',
                                borderRadius: '3px',
                                background: i === reviewCurrentIndex ? 'var(--primary)' : rq.isCorrect ? 'var(--success)' : 'var(--danger)',
                                opacity: i === reviewCurrentIndex ? 1 : 0.5,
                                transition: 'all 0.3s',
                                cursor: 'pointer'
                            }} />
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                    <motion.div key={reviewCurrentIndex} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.15 }}>

                    {q.type === 'counter' ? (
                        <div style={{ textAlign: 'center', padding: '20px 0' }}>
                            <h2 style={{ fontSize: '5em', margin: '0 0 10px 0' }}>{q.emoji}</h2>
                            <p style={{ fontSize: '1.1em', color: 'var(--text-muted)', fontWeight: '800' }}>
                                {Array.isArray(q.english) ? q.english[0] : q.english}
                            </p>
                        </div>
                    ) : q.examMode === 'LISTENING' ? (
                        <div style={{ textAlign: 'center', padding: '30px 0' }}>
                            {getTaskLabel(q) && (
                                <div style={{ display: 'inline-block', backgroundColor: 'var(--primary)', color: '#fff', padding: '4px 12px', borderRadius: '12px', fontSize: '0.85em', fontWeight: 'bold', marginBottom: '15px' }}>
                                    {getTaskLabel(q)}
                                </div>
                            )}
                            <h2 className="pulse" style={{ fontSize: '5em', margin: '0 0 20px 0' }}>🎧</h2>
                            <p style={{ color: 'var(--text-muted)', fontWeight: 'bold', marginBottom: '20px' }}>{t('listen_desc')}</p>
                            {(q.imageUrl || q.image) && <img src={q.imageUrl || q.image} alt="Listening Context" style={{ maxWidth: '100%', borderRadius: '15px', marginBottom: '20px' }} />}
                            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
                                <button className="btn-base btn-outline" onClick={() => playAudioForQuestion(q, reviewPlaybackRate)}>{t('listen_again')}</button>
                                {[0.7, 1.0, 1.2].map(rate => (
                                    <button key={rate} onClick={() => { setReviewPlaybackRate(rate); playAudioForQuestion(q, rate); }} style={{ background: reviewPlaybackRate === rate ? 'var(--primary)' : 'var(--input-bg)', color: reviewPlaybackRate === rate ? '#fff' : 'var(--text-muted)', border: 'none', borderRadius: '8px', padding: '8px 12px', cursor: 'pointer', fontWeight: '900', fontSize: '0.8em' }}>{rate}x</button>
                                ))}
                            </div>
                        </div>
                    ) : (q.type === 'reading' || q.type === 'grammar_passage') ? (
                        <div>
                            {isMockCourse && (() => {
                                const groupAnswers = examAnswers.reduce((acc, a, i) => {
                                    if ((a?.question?.type === 'reading' || a?.question?.type === 'grammar_passage') && a?.question?.passage === q.passage) acc.push(i);
                                    return acc;
                                }, []);
                                if (groupAnswers.length > 1) {
                                    const origIdx = examAnswers.indexOf(reviewAns);
                                    const posInGroup = groupAnswers.indexOf(origIdx) + 1;
                                    return (
                                        <p style={{ fontSize: '0.85em', color: 'var(--primary)', fontWeight: '700', marginBottom: '10px', textAlign: 'left' }}>
                                            📄 この文章: Q.{groupAnswers[0] + 1}〜{groupAnswers[groupAnswers.length - 1] + 1}（{posInGroup}/{groupAnswers.length}問目）
                                        </p>
                                    );
                                }
                                return null;
                            })()}
                            <div style={{ background: 'var(--panel-bg)', padding: '25px', borderRadius: '20px', lineHeight: '2.5', fontSize: '1.2em', fontWeight: '700', color: 'var(--text-secondary)', whiteSpace: 'pre-wrap', textAlign: 'left' }}>
                                {renderGrammarColoredText(formatWithFurigana(q.passage, q.pronunciation || (Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana), showFurigana), showGrammarColor, showFurigana)}
                            </div>
                            <div style={{ background: 'var(--card-bg)', borderLeft: '6px solid var(--primary)', padding: '20px', marginTop: '20px', textAlign: 'left', borderRadius: '15px', boxShadow: 'var(--shadow-sm)' }}>
                                <p style={{ fontWeight: '900', fontSize: '1.3em', color: 'var(--text-primary)', margin: 0 }}>Q: {renderGrammarColoredText(formatWithFurigana(q.question, q.q_pronunciation || q.question, showFurigana), showGrammarColor, showFurigana)}</p>
                            </div>
                        </div>
                    ) : q.type === 'syntax' ? (
                        <div style={{ textAlign: 'center', padding: '20px 0' }}>
                            <h2 style={{ fontSize: '2.2em', color: 'var(--text-primary)', fontWeight: '800', margin: '30px 0', letterSpacing: '2px' }}>
                                {q.question || q.display}
                            </h2>
                        </div>
                    ) : (
                        <h2 style={{ fontSize: '3em', color: 'var(--text-primary)', fontWeight: '800', margin: '30px 0' }}>
                            {q.type === 'kanji' 
                                ? renderGrammarColoredText(getDisplayText(q), showGrammarColor, showFurigana) 
                                : renderGrammarColoredText(formatWithFurigana(getDisplayText(q), q.pronunciation || (Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana), showFurigana), showGrammarColor, showFurigana)
                            }
                        </h2>
                    )}

                    {isMockCourse && (() => {
                        const correctAns = q.answer || q.answers?.[0] || q.correct || (q.type === 'kanji_reading' ? (Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana) : (q.type === 'kanji' ? (Array.isArray(q.kanji) ? q.kanji[0] : q.kanji) : null));
                        const userAnsStr = reviewAns.userAnswer || '無回答';
                        const isCorrect = reviewAns.isCorrect;
                        return (
                            <div style={{ background: 'var(--panel-bg)', padding: '15px 20px', borderRadius: '15px', marginBottom: '20px', textAlign: 'left', border: '1px solid var(--border-color)' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <span style={{ fontWeight: '900', color: 'var(--text-secondary)', minWidth: '80px' }}>あなたの回答:</span>
                                        <span style={{ color: isCorrect ? 'var(--success)' : 'var(--danger)', fontWeight: 'bold' }}>
                                            {isCorrect ? '⭕️' : '❌'} {userAnsStr}
                                        </span>
                                    </div>
                                    {!isCorrect && (
                                        <div style={{ display: 'flex', gap: '10px' }}>
                                            <span style={{ fontWeight: '900', color: 'var(--text-secondary)', minWidth: '80px' }}>正しい正解　:</span>
                                            <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>⭕️ {correctAns}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })()}

                    <div className="choice-grid" style={{ marginTop: '30px' }}>
                        {q.examChoices.map((choiceText, index) => {
                            let bgClass = "btn-choice";
                            let style = { padding: '25px' };
                            const correctAns = q.answer || q.answers?.[0] || q.correct || (q.type === 'kanji_reading' ? (Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana) : (q.type === 'kanji' ? (Array.isArray(q.kanji) ? q.kanji[0] : q.kanji) : null));
                            if (choiceText === correctAns) {
                                style.background = 'var(--success)';
                                style.color = '#fff';
                                style.borderColor = 'var(--success)';
                            } else if (choiceText === reviewAns.userAnswer && !reviewAns.isCorrect) {
                                style.background = 'var(--danger)';
                                style.color = '#fff';
                                style.borderColor = 'var(--danger)';
                            } else {
                                style.opacity = 0.5;
                            }
                            return (
                                <div key={choiceText} className={bgClass} style={style}>
                                    <span className="key-hint" style={{ fontSize: '0.7em', color: style.color === '#fff' ? 'rgba(255,255,255,0.5)' : '' }}>{index + 1}</span>
                                    {renderGrammarColoredText(choiceText, showGrammarColor, showFurigana)}
                                </div>
                            );
                        })}
                    </div>
                    
                    <div style={{ marginTop: '30px', padding: '25px', background: 'var(--panel-bg)', borderRadius: '15px', textAlign: 'left', borderLeft: '5px solid var(--primary)' }}>
                        <p style={{ margin: '0 0 10px 0', fontWeight: '900', color: 'var(--text-primary)' }}>💡 解説 (Explanation)</p>
                        {q.explanation && <p style={{ margin: '0 0 15px 0', color: 'var(--text-secondary)', lineHeight: '1.8', whiteSpace: 'pre-wrap' }}>{typeof q.explanation === 'object' ? (q.explanation.ja || q.explanation.en || JSON.stringify(q.explanation)) : q.explanation}</p>}
                        {q.english && (
                            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.95em', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
                                {Array.isArray(q.english) ? q.english.join(' / ') : (typeof q.english === 'string' ? q.english : (q.english.script ? q.english.script.map(s => s.text).join(' ') : JSON.stringify(q.english)))}
                            </p>
                        )}
                    </div>

                    {q.script && q.script.length > 0 && (
                        <div style={{ marginTop: '15px' }}>
                            <button 
                                className="btn-base btn-outline" 
                                onClick={() => setShowScript(p => !p)} 
                                style={{ width: '100%', padding: '12px', fontSize: '0.95em' }}
                            >
                                {showScript ? '📄 スクリプトを閉じる' : '📜 スクリプトを見る'}
                            </button>
                            {showScript && (
                                <div style={{ marginTop: '10px', padding: '20px', background: 'var(--panel-bg)', borderRadius: '15px', textAlign: 'left' }}>
                                    {q.script.map((line, i) => {
                                        const speakerEmoji = line.speaker === 'ナレーター' ? '🎤' : line.speaker.includes('女') || line.speaker.includes('母') ? '👩' : '👨';
                                        return (
                                            <div key={i} style={{ marginBottom: '10px', paddingLeft: line.speaker === 'ナレーター' ? '0' : '15px' }}>
                                                <span style={{ fontWeight: '900', fontSize: '0.85em', color: line.speaker === 'ナレーター' ? 'var(--primary)' : 'var(--text-primary)' }}>
                                                    {speakerEmoji} {line.speaker}
                                                </span>
                                                <p style={{ margin: '3px 0 0 0', color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '0.95em' }}>{line.text}</p>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    )}

                    </motion.div>
                    </AnimatePresence>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px' }}>
                        <button className="btn-base btn-outline" onClick={() => setReviewCurrentIndex(i => Math.max(0, i - 1))} disabled={reviewCurrentIndex === 0} style={{ padding: '15px 30px' }}>
                            ⬅️ 前へ
                        </button>
                        <button className="btn-base btn-primary" onClick={() => {
                            if (reviewCurrentIndex < reviewQuestions.length - 1) setReviewCurrentIndex(i => i + 1);
                            else setExamState('result');
                        }} style={{ padding: '15px 30px' }}>
                            {reviewCurrentIndex < reviewQuestions.length - 1 ? '次へ ➡️' : '終了'}
                        </button>
                    </div>
                </div>
                );
            })()}
        </motion.div>
    );
}
