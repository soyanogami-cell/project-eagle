import React, { useState, useEffect, useRef, useCallback, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { useGemini } from '../hooks/useGemini';
import { useSmiley } from '../contexts/SmileyContext';
import { I18N, getUiLang } from '../utils/i18n';
import { playClearSound, playAudioForQuestion, playEquippedSound, stopAllAudio, trackAudio, playHarukaVoice } from '../utils/audio';
import { checkAnswerCore, generateChoicesHelper } from '../utils/quizLogic';
import { convertToHiragana, formatWithFurigana, renderGrammarColoredText, getTargetText, getDisplayText, stripTags, renderSyntaxExplanation, getSyntaxCorrectSentence } from '../utils/textUtils';
import { getMemoryHP, calculateSRS } from '../utils/srs';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import KanaStrokeView from './KanaStrokeView';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import { COURSES } from '../coursesData';
import ShareAction from './ShareAction';
import HarukaShareAction from './HarukaShareAction';
import { getRankBadge } from '../utils/rankUtils';
import BabyEagle from './BabyEagle';
import CoinIcon from './CoinIcon';
import ProgressBar from './ProgressBar';
import JLPTImageChoice from './JLPTImageChoice';
import BookRecommendation from './BookRecommendation';
import MilestoneModal from './MilestoneModal';
import ErrorBoundary from './ErrorBoundary';
import GoogleAd from './GoogleAd';
import EzoicAd from './EzoicAd';
import { estimateToeicScore, getScoreMessage, getScoreGrade } from '../utils/toeicScoreEstimator';
import { openUrl } from '../utils/openUrl';
import HarukaMascot from './HarukaMascot';
import { GRADED_READERS_METADATA } from '../data/graded_readers_metadata';

import { ACCESSORIES, ALL_ACCESSORIES } from '../constants/shopItems';
import shibaBarkSound from '../assets/dog_bark_8bit.wav';
import barkWan from '../assets/bark_wan.wav';
import barkWawawan from '../assets/bark_wawawan.wav';
import barkWaoooon from '../assets/bark_waoooon.wav';

const MagicUpgradeAnimation = ({ finalMult, onComplete }) => {
    const [step, setStep] = useState(1);
    const [displayMult, setDisplayMult] = useState(3);
    const [text, setText] = useState('✨ LUCKY BONUS x3!');
    const [isShaking, setIsShaking] = useState(false);

    useEffect(() => {
        let t1, t2, t3, t4;

        if (finalMult > 3) {
            t1 = setTimeout(() => {
                setIsShaking(true);
                const sfx = new Audio('/assets/audio/correct.mp3');
                sfx.play().catch(e => console.log(e));
                setTimeout(() => setIsShaking(false), 200);

                setStep(2);
                setDisplayMult(5);
                setText('🔥 SUPER BONUS x5!!');

                if (finalMult > 5) {
                    t3 = setTimeout(() => {
                        setIsShaking(true);
                        const sfx2 = new Audio('/assets/audio/correct.mp3');
                        if (sfx2) sfx2.play().catch(e => console.log(e));
                        setTimeout(() => setIsShaking(false), 300);

                        setStep(3);
                        setDisplayMult(10);
                        setText('🌈 MEGA BONUS!! 10x GOLD!!!');

                        t4 = setTimeout(() => onComplete(), 2500);
                    }, 1200);
                } else {
                    t4 = setTimeout(() => onComplete(), 2000);
                }
            }, 1000);
        } else {
            t4 = setTimeout(() => onComplete(), 2000);
        }

        return () => {
            clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4);
        };
    }, [finalMult, onComplete]);

    const getColors = () => {
        if (step === 1) return { bg: '#FEF08A', border: '#EAB308', text: '#854D0E', shadow: 'rgba(234,179,8,0.5)' };
        if (step === 2) return { bg: '#FED7AA', border: '#F97316', text: '#9A3412', shadow: 'rgba(249,115,22,0.6)' };
        return { bg: '#FFEDD5', border: '#EF4444', text: '#B91C1C', shadow: 'rgba(239,68,68,0.8)' };
    };

    const colors = getColors();

    return (
        <motion.div
            initial={{ scale: 0.5, opacity: 0, y: 30 }}
            animate={{ scale: isShaking ? 1.1 : 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.5, opacity: 0, y: -30 }}
            transition={{ type: 'spring', bounce: 0.5 }}
            style={{
                position: 'fixed',
                top: '40%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 9999,
                backgroundColor: colors.bg,
                border: `4px solid ${colors.border}`,
                boxShadow: `0 0 30px ${colors.shadow}`,
                padding: '20px 40px',
                borderRadius: '30px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center'
            }}
        >
            <motion.div animate={{ rotate: isShaking ? [-3, 3, -3, 3, 0] : 0 }} transition={{ duration: 0.3 }}>
                <span style={{ fontSize: step === 3 ? '32px' : '24px', fontWeight: '900', color: colors.text }}>
                    {text}
                </span>
            </motion.div>
            {(step === 2 || step === 3) && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ position: 'absolute', top: '-15px', right: '-15px' }}>
                    <span style={{ fontSize: '24px' }}>✨</span>
                </motion.div>
            )}
            {step === 3 && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1.5 }} style={{ position: 'absolute', bottom: '-15px', left: '-15px' }}>
                    <span style={{ fontSize: '24px' }}>💎</span>
                </motion.div>
            )}
        </motion.div>
    );
};

export default function QuizView() {
    const {
        user, isAdmin, score, setScore, xp, setXp, totalXp, setTotalXp, dailyXp, setDailyXp, streak, setStreak,
        coins, setCoins,
        unlockedAvatars, setUnlockedAvatars,
        masteredWords, setMasteredWords, errorStats, setErrorStats,
        course, category, setCategory, selectedSubCategory, setSelectedSubCategory, isListeningMode, showFurigana: globalShowFurigana, showGrammarColor,
        unlockedAccessories, setUnlockedAccessories, equippedAccessories,
        unlockedThemes, setUnlockedThemes, equippedTheme,
        unlockedAudio, setUnlockedAudio, equippedAudio,
        equippedCompanion,
        装备Companion,
        intimacyXP, setIntimacyXP, verifiedSynonyms, rejectedSynonyms, dailyStats, setDailyStats,
        triggerHarukaCutIn,
        isAutoKanaEnabled, setIsAutoKanaEnabled,
        isRealExamMode, setIsRealExamMode,
        userTimeZone, totalStudyDays, setTotalStudyDays, studyDates, setStudyDates, getLocalYMD,
        isPremium, isPremiumForever, currentStudyStreak, lastSharedDate, setLastSharedDate, displayName, harukaRole, harukaAffectionLevel
    } = useContext(AppContext);

    const { callGemini, callGeminiDictionary, aiReplying, isFetchingDict } = useGemini();
    const { triggerEmotion } = useSmiley();

    const getExplanationText = (exp, forceLang) => {
        if (!exp) return '';
        if (typeof exp === 'string') return exp;
        if (typeof exp === 'object' && !Array.isArray(exp)) {
            const lang = forceLang || explanationLang;
            return (lang === 'ja' ? (exp.ja || exp.en || '') : (exp.en || exp.ja || ''));
        }
        return String(exp);
    };

    const hasMultiLangExplanation = (exp) => {
        return exp && typeof exp === 'object' && !Array.isArray(exp) && exp.en && exp.ja;
    };

    const ExplanationLangToggle = ({ explanation }) => {
        if (!hasMultiLangExplanation(explanation)) return null;
        const currentLang = explanationLang;
        return (
            <div style={{ display: 'inline-flex', gap: '4px', marginLeft: '10px', verticalAlign: 'middle' }}>
                <button
                    onClick={(e) => { e.stopPropagation(); setExplanationLang(currentLang === 'en' ? 'ja' : 'en'); }}
                    style={{
                        background: 'rgba(255,255,255,0.15)',
                        border: '1px solid rgba(255,255,255,0.2)',
                        borderRadius: '6px',
                        padding: '2px 8px',
                        cursor: 'pointer',
                        fontSize: '0.8em',
                        color: 'var(--text-secondary)',
                        transition: 'all 0.2s',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                    }}
                    title={currentLang === 'en' ? '日本語に切替' : 'Switch to English'}
                >
                    <span>{currentLang === 'en' ? '🇬🇧' : '🇯🇵'}</span>
                    <span style={{ fontSize: '0.9em' }}>→</span>
                    <span>{currentLang === 'en' ? '🇯🇵' : '🇬🇧'}</span>
                </button>
            </div>
        );
    };

    const renderEnglishAnswers = (engStrOrArr, maxAlternatives = 3) => {
        if (!engStrOrArr) return '';
        if (Array.isArray(engStrOrArr)) {
            // Deduplicate slightly by lowercasing to avoid visual clutter like "variety / Variety"
            const seen = new Set();
            const cleanList = engStrOrArr.map(e => String(e).replace(' [Syntax]', ''));
            const result = [];
            for (const item of cleanList) {
                if (!seen.has(item.toLowerCase())) {
                    seen.add(item.toLowerCase());
                    result.push(item);
                    if (result.length >= maxAlternatives) break;
                }
            }
            return result.join(' / ');
        }
        return String(engStrOrArr).replace(' [Syntax]', '');
    };

    const streakRef = useRef(streak);
    useEffect(() => { streakRef.current = streak; }, [streak]);

    const part6SessionRef = useRef(null);
    useEffect(() => {
        part6SessionRef.current = null;
    }, [course, category]);

    const hasAnalyzedRef = useRef(false);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const [question, setQuestion] = useState(null);
    const [answer, setAnswer] = useState('');

    // Graded Readers - Story Reading Mode
    const [activeReadStoryId, setActiveReadStoryId] = useState('');
    const [isReadingFinished, setIsReadingFinished] = useState(false);
    const [showReaderTranslations, setShowReaderTranslations] = useState(false);
    const [selectedStoryId, setSelectedStoryId] = useState(null);
    const [activeAudioUrl, setActiveAudioUrl] = useState(null);
    const [isAudioPlaying, setIsAudioPlaying] = useState(false);
    const readerAudioRef = useRef(null);

    const getStoryInfo = (qId) => {
        if (!qId || !qId.startsWith('gr_')) return null;
        const level = qId.substring(3, 5);
        const num = parseInt(qId.substring(6));
        const storyIndex = Math.ceil(num / 5);
        let storyTitle = '';
        const startNum = (storyIndex - 1) * 5 + 1;
        const endNum = storyIndex * 5;
        
        if (level === 'n5') {
            if (storyIndex === 1) storyTitle = '桃太郎 (Momotaro)';
            else if (storyIndex === 2) storyTitle = '花咲か爺さん (Hanasaka Jiisan)';
            else if (storyIndex === 3) storyTitle = '浦島太郎 (Urashima Taro)';
            else if (storyIndex === 4) storyTitle = '金太郎 (Kintaro)';
            else if (storyIndex === 5) storyTitle = 'かちかち山 (Kachi-Kachi Yama)';
            else if (storyIndex === 6) storyTitle = 'ねずみの嫁入り (Nezumi no Yomeiri)';
            else if (storyIndex === 7) storyTitle = 'こぶとり爺さん (Kobutatori Jiisan)';
            else if (storyIndex === 8) storyTitle = '舌切り雀 (Shitakiri Suzume)';
            else if (storyIndex === 9) storyTitle = '分福茶釜 (Bunbuku Chagama)';
            else if (storyIndex === 10) storyTitle = '一休さん (Ikkyu-san)';
        } else if (level === 'n4') {
            if (storyIndex === 1) storyTitle = 'かぐや姫 (Kaguya-hime)';
            else if (storyIndex === 2) storyTitle = '一寸法師 (Issun-boshi)';
            else if (storyIndex === 3) storyTitle = '鶴の恩返し (Tsuru no Ongaeshi)';
            else if (storyIndex === 4) storyTitle = 'さるかに合戦 (Sarukani Gassen)';
            else if (storyIndex === 5) storyTitle = '傘地蔵 (Kasa Jizo)';
            else if (storyIndex === 6) storyTitle = 'おむすびころりん (Omusubi Kororin)';
            else if (storyIndex === 7) storyTitle = '金の斧 銀の斧 (Kin no Ono Gin no Ono)';
            else if (storyIndex === 8) storyTitle = '泣いた赤鬼 (Naita Akaoni)';
            else if (storyIndex === 9) storyTitle = 'さる地蔵 (Saru Jizo)';
            else if (storyIndex === 10) storyTitle = '天狗 of 羽うちわ (Tengu no Uchiwa)';
        } else if (level === 'n3') {
            if (storyIndex === 1) storyTitle = '走れメロス (Hashire Melos)';
            else if (storyIndex === 2) storyTitle = 'ごん狐 (Gongitsune)';
            else if (storyIndex === 3) storyTitle = '雪女 (Yuki Onna)';
            else if (storyIndex === 4) storyTitle = '竹取物語 (Taketori Monogatari)';
            else if (storyIndex === 5) storyTitle = '注文の多い料理店 (Chumon no Ooi Ryoriten)';
            else if (storyIndex === 6) storyTitle = '手袋を買いに (Tebukuro o Kani ni)';
            else if (storyIndex === 7) storyTitle = '杜子春 (Toshishun)';
            else if (storyIndex === 8) storyTitle = 'よだかの星 (Yodaka no Hoshi)';
            else if (storyIndex === 9) storyTitle = 'トロッコ (Torokko)';
            else if (storyIndex === 10) storyTitle = '耳なし芳一 (Miminashi Hoichi)';
        } else if (level === 'n2') {
            if (storyIndex === 1) storyTitle = '坊っちゃん (Botchan)';
            else if (storyIndex === 2) storyTitle = '吾輩は猫である (Wagahai wa Neko de Aru)';
            else if (storyIndex === 3) storyTitle = '山月記 (Sangetsuki)';
            else if (storyIndex === 4) storyTitle = '銀河鉄道の夜 (Ginga Tetsudo no Yoru)';
            else if (storyIndex === 5) storyTitle = '人間失格 (Ningen Shikkaku)';
            else if (storyIndex === 6) storyTitle = 'セロ弾きのゴーシュ (Serohiki no Goushu)';
            else if (storyIndex === 7) storyTitle = '鼻 (Hana)';
            else if (storyIndex === 8) storyTitle = '三四郎 (Sanshiro)';
            else if (storyIndex === 9) storyTitle = '芋粥 (Imogayu)';
            else if (storyIndex === 10) storyTitle = '恩讐の彼方に (Onshu no Kanata ni)';
        } else if (level === 'n1') {
            if (storyIndex === 1) storyTitle = '羅生門 (Rashomon)';
            else if (storyIndex === 2) storyTitle = '蜘蛛の糸 (Kumo no Ito)';
            else if (storyIndex === 3) storyTitle = 'こころ (Kokoro)';
            else if (storyIndex === 4) storyTitle = '舞姫 (Maihime)';
            else if (storyIndex === 5) storyTitle = '学問のすすめ (Gakumon no Susume)';
            else if (storyIndex === 6) storyTitle = '地獄変 (Jigokuhen)';
            else if (storyIndex === 7) storyTitle = '斜陽 (Shayo)';
            else if (storyIndex === 8) storyTitle = 'それから (Sorekara)';
            else if (storyIndex === 9) storyTitle = 'たけくらべ (Takekurabe)';
            else if (storyIndex === 10) storyTitle = '藪の中 (Yabu no Naka)';
        }
        
        const ids = [];
        for (let i = startNum; i <= endNum; i++) {
            const padded = String(i).padStart(2, '0');
            ids.push(`gr_${level}_${padded}`);
        }
        return { storyTitle, ids, level, storyId: `${level}_${storyIndex}` };
    };

    const handleStorySelect = (lvl, storyIdx) => {
        const startNum = (storyIdx - 1) * 5 + 1;
        const endNum = storyIdx * 5;
        const storyQuestions = [];
        const allPool = COURSES.jlpt_graded_readers?.categories?.all?.pool || [];
        
        for (let i = startNum; i <= endNum; i++) {
            const padded = String(i).padStart(2, '0');
            const qId = `gr_${lvl}_${padded}`;
            const found = allPool.find(q => q.id === qId);
            if (found) {
                storyQuestions.push(found);
            }
        }
        
        if (storyQuestions.length > 0) {
            const firstQ = { ...storyQuestions[0], mode: 'SPECIAL' };
            const choices = generateChoicesHelper(firstQ, firstQ.mode, allPool);
            setCurrentChoices(choices);

            setQuestion(firstQ);
            activeQuestionIdRef.current = firstQ.id;
            adaptiveQueueRef.current = storyQuestions.slice(1).map(q => ({ ...q, mode: 'SPECIAL' }));
            
            setSelectedStoryId(`${lvl}_${storyIdx}`);
            setIsReadingFinished(false);
            setActiveReadStoryId('');
            setSessionProgress(0);
        }
    };

    const storyInfo = question ? getStoryInfo(question.id) : null;

    const handleReaderAudioToggle = (chap) => {
        const level = chap.id.substring(3, 5);
        const num = chap.id.substring(6);
        const url = `/audio/graded_readers/${level}/gr_${level}_${num}.mp3`;

        stopAllAudio();

        if (readerAudioRef.current && activeAudioUrl === url) {
            if (isAudioPlaying) {
                readerAudioRef.current.pause();
                setIsAudioPlaying(false);
            } else {
                readerAudioRef.current.play().catch(e => console.log(e));
                setIsAudioPlaying(true);
            }
        } else {
            if (readerAudioRef.current) {
                readerAudioRef.current.pause();
            }
            const audio = new Audio(url);
            audio.playbackRate = playbackRate;
            audio.play().catch(e => {
                console.log("Audio file not found or load failed:", e);
                alert(uiLang === 'en' ? "Audio for this chapter is currently unavailable." : "このチャプターの音声は現在準備中です。");
            });
            readerAudioRef.current = audio;
            setActiveAudioUrl(url);
            setIsAudioPlaying(true);

            audio.onended = () => {
                setIsAudioPlaying(false);
                setActiveAudioUrl(null);
            };
        }
    };

    useEffect(() => {
        if (readerAudioRef.current) {
            readerAudioRef.current.pause();
            setIsAudioPlaying(false);
            setActiveAudioUrl(null);
        }

        if (question && question.category === 'graded_reader') {
            const info = getStoryInfo(question.id);
            if (info && activeReadStoryId !== info.storyId) {
                setIsReadingFinished(false);
            }
        } else {
            setIsReadingFinished(false);
            setSelectedStoryId(null);
        }
    }, [question]);

    useEffect(() => {
        return () => {
            if (readerAudioRef.current) {
                readerAudioRef.current.pause();
                readerAudioRef.current = null;
            }
        };
    }, []);
    const [result, setResult] = useState(null);
    const [isConfidenceHigh, setIsConfidenceHigh] = useState(true); // Task 188
    const [isShaking, setIsShaking] = useState(false);
    const [showXpAnim, setShowXpAnim] = useState(null);
    const [timeLeft, setTimeLeft] = useState(null);
    const [isTimeUp, setIsTimeUp] = useState(false);
    const [showScript, setShowScript] = useState(false);

    const [globalAudioMuted, setGlobalAudioMutedState] = useState(localStorage.getItem('globalAudioMuted') === 'true');

    // ⭐️ 特例: 漢字の読み判定問題ではカンニング対策として解答前はルビ表示を強制オフにする
    const showFurigana = (question?.type === 'kanji_reading' && !result) ? false : globalShowFurigana;
    const setGlobalAudioMuted = (val) => {
        setGlobalAudioMutedState(val);
        localStorage.setItem('globalAudioMuted', val ? 'true' : 'false');
        if (val) stopAllAudio();
    };

    const [n3AutoPlayCorrect, setN3AutoPlayCorrectState] = useState(localStorage.getItem('n3AutoPlayCorrect') !== 'false');
    const setN3AutoPlayCorrect = (val) => {
        setN3AutoPlayCorrectState(val);
        localStorage.setItem('n3AutoPlayCorrect', val ? 'true' : 'false');
    };

    const [sessionProgress, setSessionProgress] = useState(0);
    const [sessionHistory, setSessionHistory] = useState([]);
    const [sessionMilestone, setSessionMilestone] = useState(null); // Milestone achieved this session
    const retryQueue = useRef([]); // JLPT: auto-requeue wrong answers
    const [isRetryQuestion, setIsRetryQuestion] = useState(false);
    const [bookmarkedQuestions, setBookmarkedQuestions] = useState(() => {
        try { return JSON.parse(localStorage.getItem('jlpt_bookmarks') || '[]'); } catch { return []; }
    });
    const sessionStartTime = useRef(null); // JLPT: session timer
    const location = useLocation();
    const navigate = useNavigate();
    const [isReviewMode, setIsReviewMode] = useState(location.state?.forceReview || false);
    const [challengeCopied, setChallengeCopied] = useState(false);
    const [checkoutLoading, setCheckoutLoading] = useState(false);
    const reviewType = location.state?.reviewType || 'needsReview';
    const [mockEmptyMessage, setMockEmptyMessage] = useState('');

    const [currentBlankIndex, setCurrentBlankIndex] = useState(0);
    const [activeDocTab, setActiveDocTab] = useState(0);
    const [filledBlanks, setFilledBlanks] = useState({});

    // TOEIC Distractor & Adaptive Learning State
    const [distractorFeedback, setDistractorFeedback] = useState(null);
    const adaptiveQueueRef = useRef([]);

    // Idea 3: Encyclopedia Animation State
    const [newlyMasteredWords, setNewlyMasteredWords] = useState([]);
    const [showMasteryAnimation, setShowMasteryAnimation] = useState(false);

    // Idea 3b: Golden Ticket State
    const [isGoldenTicket, setIsGoldenTicket] = useState(false);
    const [goldenMultiplierAnim, setGoldenMultiplierAnim] = useState(null);

    // Idea 1: Section Cleared / 100% Memory UI
    const [isSectionCleared, setIsSectionCleared] = useState(false);

    // 🚀 ハルカ部長のセクションクリアお祝いカットイントリガー
    useEffect(() => {
        if (isSectionCleared && equippedCompanion === 'haruka') {
            const catObj = course && COURSES[course] && COURSES[course].categories[category] ? COURSES[course].categories[category] : null;
            const activePool = catObj ? (catObj.masterPool || catObj.pool || []) : [];
            const totalItems = activePool.length;
            let masteredCount = 0;

            activePool.forEach(q => {
                const mw = masteredWords.find(w => w.id === q.id);
                if (mw && (mw.nextReview || 0) > Date.now() && (mw.interval || 0) >= 30) {
                    masteredCount++;
                }
            });

            const isFullyMastered = totalItems > 0 && masteredCount === totalItems;

            if (isFullyMastered) {
                triggerHarukaCutIn('mastery', 'カテゴリ全問制覇達成！完璧よ！');
            } else {
                triggerHarukaCutIn('combo', 'セクションクリアよ！よくやったわね！');
            }
        }
    }, [isSectionCleared, equippedCompanion, course, category, masteredWords, triggerHarukaCutIn]);

    // Idea: Extra Practice (Overlearning)
    const [isExtraPractice, setIsExtraPractice] = useState(false);

    const [inputMode, setInputMode] = useState('typing');
    const [hasUsedHint, setHasUsedHint] = useState(false);
    const hasUsedHintRef = useRef(false);
    const [hintLevel, setHintLevel] = useState(0);
    const hintLevelRef = useRef(0);
    const hasSeenChoices = useRef(false);
    const accumulatedOptionsTime = useRef(0);
    const [stealthTriggered, setStealthTriggered] = useState(false);
    const [currentChoices, setCurrentChoices] = useState([]);
    const [customAiResponse, setCustomAiResponse] = useState('');
    const [hintText, setHintText] = useState('');
    const [isExplanationAccordionOpen, setIsExplanationAccordionOpen] = useState(false);
    const initialExpLang = localStorage.getItem('explanationLang');
    const defaultExpLang = course?.startsWith('jlpt') ? 'en' : 'ja';
    const [explanationLang, setExplanationLangState] = useState(!initialExpLang || initialExpLang === 'auto' ? defaultExpLang : initialExpLang);
    const setExplanationLang = (v) => { setExplanationLangState(v); localStorage.setItem('explanationLang', v); };
    const getExpLang = () => explanationLang;

    // --- Syntax Puzzle States ---
    const [syntaxSlots, setSyntaxSlots] = useState([null, null, null, null]);
    const [syntaxAvailableChoices, setSyntaxAvailableChoices] = useState([]);
    const [syntaxDockOrder, setSyntaxDockOrder] = useState([]); // Idea 1: Smart Shuffle dock order
    const [syntaxShakeEffect, setSyntaxShakeEffect] = useState(false);
    const [syntaxKaraokeIndex, setSyntaxKaraokeIndex] = useState(-1);

    const [history, setHistory] = useState([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const stateStash = useRef(null);
    const currentMistakes = useRef(0);

    useEffect(() => {
        const initAudio = () => {
            try {
                if (!window.sharedClickCtx) {
                    window.sharedClickCtx = new (window.AudioContext || window.webkitAudioContext)();
                }
                if (window.sharedClickCtx.state === 'suspended') {
                    window.sharedClickCtx.resume();
                }
            } catch (e) { }
        };
        const events = ['touchstart', 'mousedown', 'keydown'];
        events.forEach(ev => document.addEventListener(ev, initAudio, { once: true, passive: true }));
        return () => {
            events.forEach(ev => document.removeEventListener(ev, initAudio));
        };
    }, []);

    const [playbackRate, setPlaybackRate] = useState(location.state?.reviewType === 'speedrun' ? 1.25 : 1.0);
    const audioRef = useRef(null);
    const [isAutoplayBlocked, setIsAutoplayBlocked] = useState(false);
    const activeQuestionIdRef = useRef(null);
    const [selectionBox, setSelectionBox] = useState(null);
    const [selectedText, setSelectedText] = useState('');
    const [dictionaryPopup, setDictionaryPopup] = useState(null);
    const [isObservationLocked, setIsObservationLocked] = useState(false);

    const inputRef = useRef(null);
    const isPart7 = course === 'level_600_p7' || course?.includes('_p7') || question?.type === 'toeic_part7';
    const isListening = (category && typeof category === 'string' && category.includes('listening')) || question?.type === 'listening';
    const SESSION_LENGTH_BASE = (category === 'graded_reader' || question?.category === 'graded_reader') ? 5 : (isPart7 ? 1 : (isListening ? 5 : 10));
    const [sessionExtended, setSessionExtended] = useState(false);
    const [customSessionLength, setCustomSessionLength] = useState(null);
    const SESSION_LENGTH_RAW = location.state?.mode === 'five_minute' ? (location.state?.customPool?.length || 6) : (customSessionLength || SESSION_LENGTH_BASE);
    const SESSION_LENGTH = sessionExtended ? SESSION_LENGTH_RAW + 5 : SESSION_LENGTH_RAW;

    // LIMIT BREAK: ハルカの成績連動型ボイス自動再生
    const hasPlayedResultVoice = useRef(false);
    useEffect(() => {
        if (sessionProgress >= SESSION_LENGTH && !result && !showMasteryAnimation) {
            if (!hasPlayedResultVoice.current && course && (course.startsWith('jlpt') || course.startsWith('n') || String(course).includes('jlpt'))) {
                hasPlayedResultVoice.current = true;
                
                // 正解率の算出
                const correctCount = sessionHistory.filter(h => h.isCorrect).length;
                const rate = sessionHistory.length > 0 ? Math.round((correctCount / sessionHistory.length) * 100) : 0;

                // 状況に応じたハルカボイス再生
                if (rate >= 95) {
                    playHarukaVoice('levelup', harukaAffectionLevel); // 大勝利ボイス
                } else if (rate >= 80) {
                    playHarukaVoice('correct', harukaAffectionLevel, 1); // 優秀賞賛ボイス
                } else if (rate >= 60) {
                    playHarukaVoice('correct', harukaAffectionLevel, 2); // 合格賞賛ボイス
                } else if (rate >= 40) {
                    playHarukaVoice('incorrect', harukaAffectionLevel, 1); // 警告ボイス
                } else {
                    playHarukaVoice('incorrect', harukaAffectionLevel, 2); // 怒り/特訓ボイス
                }
            }
        } else {
            // リセット用
            hasPlayedResultVoice.current = false;
        }
    }, [sessionProgress, SESSION_LENGTH, result, showMasteryAnimation, course, sessionHistory, harukaAffectionLevel]);

    const uiLang = getUiLang(course);
    const t = (key) => I18N[key] ? I18N[key][uiLang] : key;

    const prof = (() => {
        const catObj = COURSES[course]?.categories?.[category];
        if (!catObj) return { color: '#bdc3c7' };
        const activePool = catObj.masterPool || catObj.pool || [];
        if (activePool.length === 0) return { color: '#bdc3c7' };
        const masteredInActive = masteredWords.filter(w => activePool.find(q => q.id === w.id));
        const rate = Math.round((masteredInActive.length / activePool.length) * 100) || 0;
        let color = "#bdc3c7";
        if (rate > 80) color = "#f1c40f";
        else if (rate > 60) color = "#9b59b6";
        else if (rate > 40) color = "#3498db";
        else if (rate > 20) color = "#2ecc71";
        return { color };
    })();

    const rankInfo = getRankBadge(xp);

    const needsJapaneseInput = (q) => {
        if (!q) return false;
        if (['kanji', 'word', 'vocabulary'].includes(q.type)) return q.mode !== 'JP_TO_EN';
        if (q.direction === 'ja-to-en') return false;
        return category === 'conjugations' || ['kana', 'kana_word', 'particle', 'reading', 'sentence', 'greeting', 'counter', 'syntax', 'conjugation', 'conjugations', 'context_vocab', 'grammar_distinction', 'listening'].includes(q.type) || q.mode === 'EN_TO_JP';
    };

    const getInputPlaceholder = (q) => {
        if (!q) return "";
        if (q.type === 'kana') {
            return uiLang === 'en' ? "Type in Romaji..." : "ローマ字で入力...";
        }
        const needsJP = needsJapaneseInput(q);
        if (uiLang === 'en') {
            return needsJP ? "Type in Japanese (Romaji)..." : "Type in English...";
        } else {
            return needsJP ? "ひらがなで入力..." : "English（英語）で入力...";
        }
    };

    const saveLearnedToGlobal = async (questionId, newAnswer, qCategory, aiReason = "") => {
        try {
            const qDirection = question?.direction || (question?.mode === 'JP_TO_EN' ? 'ja-to-en' : 'en-to-ja');
            const safeDocId = `${questionId}_${qDirection}`;
            const docRef = doc(db, "global_learned_answers", safeDocId);
            const docSnap = await getDoc(docRef);
            let updated = [newAnswer];
            let isVerifiedOverwrite = false;
            if (docSnap.exists()) {
                const existing = docSnap.data().answers || [];
                if (!existing.includes(newAnswer)) updated = [...existing, newAnswer];
                else return;

                if (docSnap.data().status === 'verified') {
                    isVerifiedOverwrite = true;
                }
            }

            const payload = {
                baseQuestionId: questionId,
                questionId: questionId,
                direction: qDirection,
                category: qCategory,
                answers: isVerifiedOverwrite ? [newAnswer] : updated,
                status: 'pending',
                aiReason,
                course: course || 'unknown',
                userId: user?.uid || 'anonymous',
                createdAt: serverTimestamp()
            };

            if (isVerifiedOverwrite) {
                const newDocId = `${safeDocId}_${Date.now()}`;
                await setDoc(doc(db, "global_learned_answers", newDocId), payload);
            } else {
                await setDoc(docRef, payload, { merge: true });
            }
            console.log("[saveLearnedToGlobal] Successfully submitted to Pending Queue:", payload);
        } catch (error) {
            console.error("[saveLearnedToGlobal] Failed to save AI submission to Community QA:", error);
        }
    };

    const reportBadQuestion = async () => {
        if (!question) return;
        const confirmReport = window.confirm(uiLang === 'en' ? "Flag this question as ambiguous or incorrect?" : "この問題を「悪問（グレーゾーン/不適切/エラー）」として報告しますか？");
        if (!confirmReport) return;

        try {
            const docRef = doc(db, "reported_questions", `${question.id}_${Date.now()}`);
            await setDoc(docRef, {
                questionId: question.id,
                course: course,
                category: category,
                questionText: question.question || question.text || question.japanese || question.passage || "N/A",
                reportedBy: user?.uid || "anonymous",
                timestamp: serverTimestamp(),
                status: "open"
            });
            alert(uiLang === 'en' ? "Thank you for your report. Our content team will review this question." : "報告ありがとうございます。コンテンツチームが確認・修正を行います。");
        } catch (e) {
            console.error("Failed to report question:", e);
            alert("Error reporting question.");
        }
    };

    const fetchQuestion = useCallback(async (forceReview = null, forceExtra = false) => {
        try {
            if (category === 'mock' && !selectedSubCategory) {
                setQuestion(null);
                return;
            }

            const reviewActive = forceReview !== null ? forceReview : (isReviewMode || course === 'demo_cpm' || course === 'demo_cpm_golden');
            const extraMode = forceExtra || isExtraPractice;

            setResult(null); setAnswer(''); setCustomAiResponse(''); setHintText(''); setShowXpAnim(null); setGoldenMultiplierAnim(null);
            setIsTimeUp(false); setTimeLeft(null);
            setCurrentBlankIndex(0); setFilledBlanks({}); setIsExplanationAccordionOpen(false); setActiveDocTab(0);
            setDistractorFeedback(null);
            hasSeenChoices.current = false;
            accumulatedOptionsTime.current = 0;
            setStealthTriggered(false);
            setSelectionBox(null); setSelectedText(''); setDictionaryPopup(null);
            setIsSectionCleared(false);

            let activePool = [];

            if (location.state?.mode === 'five_minute' && location.state?.customPool) {
                activePool = location.state.customPool;
            } else if (reviewType === 'toeic_mix_drill' && course === 'toeic_reading') {
                const nowTime = new Date().getTime();
                const weakPrefixes = new Set();
                masteredWords.forEach(w => {
                    if (w.id.startsWith('toeic_') && ((w.last_weaknesses && w.last_weaknesses.length > 0) || w.interval < 30 || (w.nextReview && w.nextReview <= nowTime))) {
                        const parts = w.id.split('_');
                        if (parts.length >= 3) weakPrefixes.add(`${parts[0]}_${parts[1]}_${parts[2]}`);
                    }
                });

                const loadingPromises = [];
                Object.keys(COURSES[course].categories).forEach(catKey => {
                    const cat = COURSES[course].categories[catKey];
                    if (cat.idPrefix && Array.from(weakPrefixes).some(prefix => cat.idPrefix.startsWith(prefix))) {
                        if (cat.loadPool && (!cat.pool || cat.pool.length === 0)) {
                            loadingPromises.push(cat.loadPool().then(data => { cat.pool = data; return data; }));
                        } else if (cat.pool) {
                            activePool = activePool.concat(cat.pool);
                        }
                    }
                });

                if (loadingPromises.length > 0) {
                    try {
                        const loadedPools = await Promise.all(loadingPromises);
                        loadedPools.forEach(p => { activePool = activePool.concat(p); });
                    } catch (e) {
                        console.error("Failed to load mix drill pools:", e);
                        return;
                    }
                }
            } else {
                const currentCategoryInfo = COURSES[course].categories[category];

                // Idea 2: Type Defense - Fallback for missing/legacy categories
                if (!currentCategoryInfo) {
                    console.warn(`Category '${category}' not found in course '${course}'.`, 'Available:', Object.keys(COURSES[course]?.categories || {}));
                    // Find first available category instead of defaulting to 'all' (which may also not exist)
                    const availableCats = Object.keys(COURSES[course]?.categories || {});
                    const fallbackCat = availableCats.find(c => c !== 'all' && c !== 'mock') || availableCats[0];
                    if (fallbackCat && fallbackCat !== category) {
                        setCategory(fallbackCat);
                    } else {
                        navigate('/app/dashboard');
                    }
                    return;
                }

                if (currentCategoryInfo.adminOnly && !isAdmin) {
                    console.warn("Unauthorized access blocked by Admin Guard. Auto-redirecting to first available category.");
                    // Instead of redirecting to dashboard, auto-select the first non-admin category
                    const firstPublicCat = Object.entries(COURSES[course].categories).find(([k, v]) => !v.adminOnly);
                    if (firstPublicCat) {
                        setCategory(firstPublicCat[0]);
                    } else {
                        navigate('/app');
                        setCategory('all');
                    }
                    return;
                }

                if (currentCategoryInfo.generatePool) {
                    if (category === 'master' && course === 'jlpt_n3' && !hasAnalyzedRef.current) {
                        setIsAnalyzing(true);
                        await new Promise(res => setTimeout(res, 2500));
                        hasAnalyzedRef.current = true;
                        setIsAnalyzing(false);
                    }
                    // Dynamically generate a fresh pool instantly every time this course is loaded
                    currentCategoryInfo.pool = currentCategoryInfo.generatePool(masteredWords);
                } else if (currentCategoryInfo.loadPool && (!currentCategoryInfo.pool || currentCategoryInfo.pool.length === 0)) {
                    try {
                        const loadedData = await currentCategoryInfo.loadPool();
                        currentCategoryInfo.pool = loadedData;
                    } catch (error) {
                        console.error("Failed to lazy load course pool:", error);
                        return;
                    }
                }
                activePool = currentCategoryInfo.pool || [];
            }

            setIsGoldenTicket(false);

            if (category === 'mock' && selectedSubCategory) {
                setMockEmptyMessage(''); // Reset before filtering
                if (selectedSubCategory === 'vocab') {
                    activePool = activePool.filter(q => ['word', 'kanji', 'context_vocab'].includes(q.type));
                } else if (selectedSubCategory === 'grammar') {
                    activePool = activePool.filter(q => ['particle', 'syntax', 'grammar_distinction', 'conjugation', 'conjugations'].includes(q.type));
                } else if (selectedSubCategory === 'reading') {
                    activePool = activePool.filter(q => q.type === 'reading');
                } else if (selectedSubCategory === 'listening') {
                    activePool = activePool.filter(q => q.type === 'listening');
                }

                if (activePool.length === 0) {
                    setMockEmptyMessage(uiLang === 'en' ? '⚠️ This section is currently under preparation (Coming Soon)' : '⚠️ 現在この科目の問題を準備中です（Coming Soon）');
                    setQuestion(null);
                    return;
                }
            }

            const now = new Date().getTime();
            let targetPool = [];

            if (extraMode || location.state?.mode === 'five_minute') {
                targetPool = activePool.filter(q => !sessionHistory.includes(q.id));
                if (targetPool.length === 0) {
                    setIsSectionCleared(true);
                    setQuestion(null);
                    return;
                }
            } else if (reviewActive) {
                if (reviewType === 'speedrun') {
                    targetPool = activePool; // Endless loop on mastered items
                } else if (reviewType === 'listeningChallenge') {
                    targetPool = activePool.filter(q => {
                        const mw = masteredWords.find(w => w.id === q.id);
                        return mw && mw.interval >= 14 && mw.interval < 30; // Pending items waiting for final exam
                    });
                } else if (reviewType === 'unlearned') {
                    targetPool = activePool.filter(q => !masteredWords.find(w => w.id === q.id));
                } else if (reviewType === 'learning') {
                    targetPool = activePool.filter(q => {
                        const mw = masteredWords.find(w => w.id === q.id);
                        return mw && (mw.nextReview || 0) > now && mw.interval < 30;
                    });
                } else if (reviewType === 'mix_drill') {
                    targetPool = activePool; // Endless Drill: ignore nextReview timers, practice everything!
                } else {
                    targetPool = activePool.filter(q => {
                        const mw = masteredWords.find(w => w.id === q.id);
                        return mw && (mw.nextReview || 0) <= now;
                    });
                }

                if (targetPool.length === 0) {
                    setIsSectionCleared(true);
                    setQuestion(null);
                    return;
                }
            } else {
                const reviews = activePool.filter(q => {
                    const mw = masteredWords.find(w => w.id === q.id);
                    return mw && (mw.nextReview || 0) <= now;
                });
                const learningPoolFallback = activePool.filter(q => {
                    const mw = masteredWords.find(w => w.id === q.id);
                    return !mw || ((mw.nextReview || 0) <= now);
                });

                if (learningPoolFallback.length === 0) {
                    setIsSectionCleared(true);
                    setQuestion(null);
                    return;
                }

                targetPool = (reviews.length > 0 && Math.random() > 0.3) ? reviews : learningPoolFallback;
            }

            if (course === 'toeic_reading' && category && category.includes('_p6')) {
                if (!part6SessionRef.current) {
                    // Initialize session pool with 1 random unmastered question from targetPool (Micro-learning)
                    const shuffled = [...targetPool].sort(() => 0.5 - Math.random());
                    part6SessionRef.current = shuffled.slice(0, 1).map(q => q.id);
                }
                targetPool = targetPool.filter(q => part6SessionRef.current.includes(q.id));

                if (targetPool.length === 0) {
                    setIsSectionCleared(true);
                    setQuestion(null);
                    return;
                }
            }

            let selected;
            if (adaptiveQueueRef.current.length > 0) {
                const nextItem = adaptiveQueueRef.current[0];
                if (typeof nextItem === 'object' && nextItem !== null) {
                    selected = nextItem;
                    adaptiveQueueRef.current.shift();
                } else {
                    let followupQ = activePool.find(q => q.id === nextItem);
                    if (!followupQ && course && COURSES[course]) {
                        // Followup might be in a separated category (like Lv 5.5 business_followup)
                        for (const catKey of Object.keys(COURSES[course].categories)) {
                            const searchPool = COURSES[course].categories[catKey].pool;
                            if (searchPool && Array.isArray(searchPool)) {
                                followupQ = searchPool.find(q => q.id === nextItem);
                                if (followupQ) break;
                            }
                        }
                    }

                    if (followupQ) {
                        selected = followupQ;
                        adaptiveQueueRef.current.shift();
                    } else {
                        selected = targetPool[Math.floor(Math.random() * targetPool.length)];
                        adaptiveQueueRef.current.shift();
                    }
                }
            } else {
                selected = targetPool[Math.floor(Math.random() * targetPool.length)];
            }

            // === Passage Group Sequential Logic ===
            // For reading passages with multiple questions (中文/長文/情報検索),
            // ensure questions are presented in order (1/3 → 2/3 → 3/3) by
            // queuing remaining passage questions into the adaptiveQueue.
            if (selected.passage_id) {
                const passageGroup = targetPool
                    .filter(q => q.passage_id === selected.passage_id)
                    .sort((a, b) => (a.passage_order || 0) - (b.passage_order || 0));

                selected = passageGroup[0]; // Always start from question 1
                const remaining = passageGroup.slice(1);
                if (remaining.length > 0) {
                    adaptiveQueueRef.current = [...remaining, ...adaptiveQueueRef.current];
                }
            }

            // If App.js already assigned a forced mode (e.g. Kanji Meaning vs Reading split), respect it, else randomize
            let mode = selected.mode || (Math.random() > 0.5 ? 'EN_TO_JP' : 'JP_TO_EN');

            if (course !== 'english_conversation' && (category === 'conjugations' || ['particle', 'reading', 'ad', 'sentence', 'greeting', 'counter', 'syntax', 'conjugation', 'conjugations', 'context_vocab', 'grammar_distinction', 'listening', 'listening_task', 'listening_quick', 'listening_image_parent', 'word'].includes(selected.type))) {
                mode = 'SPECIAL';
            }

            if (isListeningMode && mode === 'EN_TO_JP') mode = 'JP_TO_EN';

            const newQuestion = { ...selected, mode };
            if (verifiedSynonyms) {
                const match = verifiedSynonyms[newQuestion.id];
                if (match) {
                    if (Array.isArray(match)) {
                        const existingSynonyms = newQuestion.synonyms || [];
                        newQuestion.synonyms = [...new Set([...existingSynonyms, ...match])];
                    } else {
                        const existingJaToEn = newQuestion.synonyms_ja_to_en || [];
                        newQuestion.synonyms_ja_to_en = [...new Set([...existingJaToEn, ...(match['ja-to-en'] || [])])];
                        const existingEnToJa = newQuestion.synonyms_en_to_ja || [];
                        newQuestion.synonyms_en_to_ja = [...new Set([...existingEnToJa, ...(match['en-to-ja'] || [])])];
                    }
                }
            }

            // --- Dynamic Sub-question Extraction for Part 6/7 ---
            if (reviewActive && (newQuestion.type === 'toeic_part6' || newQuestion.type === 'toeic_part7')) {
                const mw = masteredWords.find(w => w.id === newQuestion.id);
                if (mw && mw.failedIndices && mw.failedIndices.length > 0) {
                    const origArray = newQuestion.type === 'toeic_part6' ? newQuestion.blanks : newQuestion.questions;
                    if (origArray) {
                        const filteredArray = mw.failedIndices.sort().map(idx => origArray[idx]).filter(Boolean);
                        if (filteredArray.length > 0) {
                            if (newQuestion.type === 'toeic_part6') {
                                newQuestion.originalBlanks = [...newQuestion.blanks];
                                newQuestion.blanks = filteredArray;
                            } else {
                                newQuestion.originalQuestions = [...newQuestion.questions];
                                newQuestion.questions = filteredArray;
                            }
                            newQuestion.isReviewExtraction = true;
                        }
                    }
                }
            }

            setQuestion(newQuestion);
            activeQuestionIdRef.current = newQuestion.id;

            if (newQuestion.type === 'toeic_part6' || newQuestion.type === 'toeic_part7') {
                const tArr = newQuestion.type === 'toeic_part6' ? newQuestion.blanks : newQuestion.questions;
                if (tArr) {
                    tArr.forEach((b, idx) => {
                        if (!b.correct) {
                            console.warn(`[DATA INTEGRITY WARNING] ${newQuestion.id}: ${newQuestion.type} index ${idx} is missing 'correct' property!`);
                        }
                    });
                }
            }

            if (newQuestion.timeLimit) {
                setTimeLeft(newQuestion.timeLimit);
            }

            const isFillInTheBlank = ['particle', 'sentence', 'counter', 'syntax', 'reading', 'context_vocab', 'grammar_distinction', 'listening', 'listening_task', 'listening_point', 'listening_expression', 'listening_quick', 'listening_image_parent', 'phonics', 'minimal_pairs', 'toeic_part5', 'toeic_part6', 'toeic_part7', 'grammar_adaptive', 'grammar_recovery', 'grammar_passage', 'paraphrase'].includes(newQuestion.type);

            let initialInputMode = isFillInTheBlank ? 'choice' : 'typing';
            if (newQuestion.type === 'listening_image_parent') initialInputMode = 'choice';

            // Kana, Words, and Kanji should ALWAYS default to typing
            if (['kana', 'kana_word', 'word', 'kanji', 'kanji_reading'].includes(newQuestion.type) || course === 'english_conversation') {
                initialInputMode = 'typing';
            }
            if (course === 'english_conversation' && ['phonics', 'minimal_pairs'].includes(newQuestion.type)) {
                initialInputMode = 'choice';
            }

            const isTypingDefault = initialInputMode === 'typing';

            let questionHint = '';
            let tierMultiplier = 1; // 1 = 100% XP (Typing), 0.85 = 85% XP (Hinted), 0.75 = 75% XP (Choice)
            let memoryHP = 100;

            if (!isFillInTheBlank && initialInputMode === 'typing') {
                const mw = masteredWords.find(w => w.id === newQuestion.id);
                if (mw) {
                    const isKanjiCourse = (category && category.includes('kanji_')) || (newQuestion && newQuestion.type && newQuestion.type.includes('kanji'));
                    const isGrammarCourse = newQuestion && (newQuestion.type === 'grammar_adaptive' || newQuestion.type === 'grammar_recovery' || (newQuestion.id && newQuestion.id.startsWith('n3_g')));
                    memoryHP = getMemoryHP(mw.interval || 0, (isKanjiCourse || isGrammarCourse) ? 14 : 30, isGrammarCourse);
                    if (memoryHP < 60) {
                        // Tier 3: Choice
                        initialInputMode = 'choice';
                        tierMultiplier = 0.75; // 75% XP
                        questionHint = '💡 Memory HP is low. Let\'s practice with options!';
                    } else if (memoryHP < 80) {
                        // Tier 2: Hinted Typing
                        tierMultiplier = 0.85; // 85% XP
                        const correctText = newQuestion.type === 'syntax' ? getSyntaxCorrectSentence(newQuestion) : getTargetText(newQuestion, mode);
                        const strippedText = stripTags(correctText);
                        if (strippedText && strippedText.length > 0) {
                            const firstChar = strippedText.charAt(0);
                            const underscores = Array(Math.max(1, strippedText.length - 1)).fill('_').join(' ');
                            questionHint = `💡 Hint: ${firstChar} ${underscores} (Memory HP: ${memoryHP}%)`;
                        }
                    } else {
                        // Tier 1: Full Typing
                        tierMultiplier = 1;
                    }
                } else {
                    // New word -> First encounter is always FULL TYPING (Chance for Fast-Track)
                    // If they get it wrong, interval becomes 0, and next time it will be Choice (HP < 60).
                    initialInputMode = 'typing';
                    tierMultiplier = 1;
                    memoryHP = 0;
                    questionHint = '💡 First encounter! Type the answer to trigger Fast-Track Mastery!';
                    if (newQuestion.type === 'kanji' || newQuestion.type === 'kanji_reading') {
                        newQuestion.fastTrackEnabled = true;
                    }
                }
            }

            // Golden Target Trigger
            const currentStreak = streakRef.current;
            const isNextQuestionCombo10 = ((currentStreak + 1) >= 10 && (currentStreak + 1) % 10 === 0);
            const isJlpt = course && course.startsWith('jlpt');

            if (course === 'demo_golden' || course === 'demo_cpm_golden') {
                setIsGoldenTicket(true);
                initialInputMode = 'typing';
                tierMultiplier = 1;
                questionHint = course === 'demo_cpm_golden' ? '📢 スポンサー広告問題！正解して広告主からの特別報酬をゲット！' : (isJlpt ? '🌟 GOLDEN TARGET! 🌟 Get 3x to 10x Gold on correct answer!' : '🌟 GOLDEN TARGET! 🌟 正解でG（ゴールド）が3〜10倍！運試しボーナス！');
            } else if (!reviewActive && (isNextQuestionCombo10 || Math.random() < 0.025) && newQuestion.type !== 'breathing') {
                setIsGoldenTicket(true);
                if (!isFillInTheBlank) initialInputMode = 'typing';  // Force full typing for max reward only when applicable
                tierMultiplier = 1;
                questionHint = isJlpt ? '🌟 GOLDEN TARGET! 🌟 Get 3x to 10x Gold on correct answer! 💰' : '🌟 GOLDEN TARGET! 🌟 正解でG（ゴールド）が3〜10倍！運試しボーナス！';
            }

            // Save the multiplier in the question object for later XP calculation
            newQuestion.tierMultiplier = tierMultiplier;

            // The 'Smart Typing Restriction for JLPT' logic was moved up to the global masteredWords memory block so it properly respects Firebase cross-device.

            setInputMode(initialInputMode);
            setShowScript(false);
            setHasUsedHint(false);
            hasUsedHintRef.current = false;
            setHintLevel(0);
            hintLevelRef.current = 0;
            setHintText(questionHint);
            if (newQuestion.type === 'listening_image_parent') {
                setCurrentChoices([...newQuestion.options]);
                if (newQuestion.observationTimeMs) {
                    setIsObservationLocked(true);
                    setTimeout(() => setIsObservationLocked(false), newQuestion.observationTimeMs);
                } else {
                    setIsObservationLocked(false);
                }
            } else if (newQuestion.type === 'toeic_part6') {
                setCurrentChoices([...newQuestion.blanks[0].options].sort(() => Math.random() - 0.5));
                setIsObservationLocked(false);
            } else if (newQuestion.type === 'toeic_part7') {
                setCurrentChoices([...newQuestion.questions[0].options]);
                setIsObservationLocked(false);
            } else if (newQuestion.type === 'toeic_part5' || newQuestion.type === 'grammar_adaptive' || newQuestion.type === 'grammar_recovery') {
                setCurrentChoices([...newQuestion.options]);
                setIsObservationLocked(false);
            } else if (newQuestion.type === 'syntax') {
                const mistakesCount = memoryHP?.[newQuestion.id]?.mistakes || 0;
                let initialSlots = [null, null, null, null];
                let availableChoices = [...newQuestion.choices];

                // Idea 4: Adaptive Scaffold Hint
                if (mistakesCount > 0 && newQuestion.answers && newQuestion.answers.length > 0) {
                    const hintChoice = newQuestion.answers[0];
                    let starIndex = 2;
                    try {
                        const match = newQuestion.display.match(/^(.*?)(＿＿|★)[\s　]*(＿＿|★)[\s　]*(＿＿|★)[\s　]*(＿＿|★)(.*)$/);
                        if (match) {
                            const slotsMarker = [match[2], match[3], match[4], match[5]];
                            starIndex = slotsMarker.findIndex(s => s.includes('★'));
                        }
                    } catch (e) { }
                    // Lock the correct answer into the star slot
                    initialSlots[starIndex] = hintChoice;
                    availableChoices = availableChoices.filter(c => c !== hintChoice);
                }

                setSyntaxSlots(initialSlots);

                // Idea 1: Smart Dynamic Shuffle (Ensure order is mathematically never exactly the correct order)
                let shuffledForDock = [...newQuestion.choices];
                let attempts = 0;
                while (attempts < 10) {
                    // Fisher-Yates shuffle
                    for (let i = shuffledForDock.length - 1; i > 0; i--) {
                        const j = Math.floor(Math.random() * (i + 1));
                        [shuffledForDock[i], shuffledForDock[j]] = [shuffledForDock[j], shuffledForDock[i]];
                    }
                    if (JSON.stringify(shuffledForDock) !== JSON.stringify(newQuestion.choices)) break;
                    attempts++;
                }
                setSyntaxDockOrder(shuffledForDock);

                // Available choices might be fewer if adaptive scaffold removed one
                setSyntaxAvailableChoices([...availableChoices]);
                setSyntaxShakeEffect(false);
                setSyntaxKaraokeIndex(-1);
                setCurrentChoices([]); // We don't use currentChoices for syntax puzzle
                setIsObservationLocked(false);
            } else {
                setCurrentChoices(generateChoicesHelper(newQuestion, mode, (COURSES[course].categories['all']?.pool || COURSES[course].categories[category]?.pool || activePool), memoryHP));
                setIsObservationLocked(false);
            }
            currentMistakes.current = 0;

            // If golden, play a special alert sound snippet
            if (!reviewActive && initialInputMode === 'typing' && questionHint.includes('GOLDEN')) {
                try {
                    const ctx = new (window.AudioContext || window.webkitAudioContext)();
                    const osc = ctx.createOscillator();
                    const gainNode = ctx.createGain();
                    osc.connect(gainNode);
                    gainNode.connect(ctx.destination);
                    osc.type = 'triangle';
                    osc.frequency.setValueAtTime(400, ctx.currentTime);
                    osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.3);
                    gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
                    osc.start();
                    osc.stop(ctx.currentTime + 0.5);
                } catch (e) { }
            }

            window.speechSynthesis.cancel();

            if (newQuestion.isReviewExtraction) {
                let initialFilled = {};
                const originalArray = newQuestion.originalBlanks || newQuestion.originalQuestions || [];
                const targetArray = newQuestion.type === 'toeic_part6' ? newQuestion.blanks : newQuestion.questions;
                originalArray.forEach(subQ => {
                    const objId = subQ.id || subQ.q_id;
                    if (!targetArray.find(active => (active.id || active.q_id) === objId)) {
                        initialFilled[objId] = subQ.correct;
                    }
                });
                setFilledBlanks(initialFilled);
            }

            setIsAutoplayBlocked(false);
            if (!newQuestion.disableAudio && !['kanji', 'counter', 'syntax', 'toeic_part6', 'toeic_part7', 'reading', 'listening_task', 'listening_quick'].includes(newQuestion.type)) {
                setTimeout(() => {
                    if (activeQuestionIdRef.current === newQuestion.id) {
                        if (newQuestion.type === 'listening_image_parent') {
                            if (audioRef.current) {
                                audioRef.current.load();
                                audioRef.current.play().catch(e => {
                                    console.warn("Autoplay blocked:", e);
                                    setIsAutoplayBlocked(true);
                                });
                            }
                        } else {
                            // --- Quiet JLPT (Audio Mute) ---
                            const isJlpt = course && course.startsWith('jlpt');
                            const isN3Course = course && (course === 'jlpt_n3' || course.startsWith('jlpt_n3'));

                            // Check the global App.js AutoPlay flag
                            const courseCategoryConfig = course && category && COURSES[course] && COURSES[course].categories[category];
                            const autoPlayExplicitlyDisabled = courseCategoryConfig?.autoPlay === false;

                            // 🚨 N3特例 (Idea 1)：N3コースの場合はリスニング問題以外は絶対に自動再生しない（オーディオキーがあってもミュートする）。
                            // ⭐️ 新規特例: N3 Grammar Vol.2 (n3_g2_) の場合は _q.mp3 をオートプレイする！
                            if (!autoPlayExplicitlyDisabled) {
                                const isListeningCondition = newQuestion.category === 'listening' || String(newQuestion.id).includes('_listen_') || newQuestion.type === 'listening';
                                if (course === 'positive_japanese') {
                                    // Skip — positive_japanese has its own dedicated audio useEffect
                                } else if (!isJlpt || (!isN3Course && newQuestion.audioKey) || (newQuestion.id && String(newQuestion.id).startsWith('n3_g')) || isListeningCondition) {
                                    // Prevent background fallback TTS/404 for N3 Custom Listening by skipping playAudioForQuestion.
                                    // N3 Custom Listening auto-plays natively via the UI `audioRef` in a dedicated useEffect.
                                    const isNativeListeningId = newQuestion.id && (String(newQuestion.id).includes('_listen_') || String(newQuestion.id).startsWith('n_3_exp_') || newQuestion.type === 'listening');
                                    if (!isNativeListeningId) {
                                        playAudioForQuestion(newQuestion, playbackRate, '_q');
                                    }
                                }
                            }
                        }
                    }
                }, 100);
            }
        } catch (err) {
            console.error('[fetchQuestion CRASH]', err, 'course:', course, 'category:', category);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [course, category, selectedSubCategory, masteredWords, isListeningMode, isReviewMode, isExtraPractice]);

    // 🏫 Eiken: Auto-redirect from 'all' to first real category on load
    useEffect(() => {
        if (course === 'eiken' && category === 'all') {
            const cats = Object.keys(COURSES[course]?.categories || {});
            const firstReal = cats.find(c => c !== 'all' && c !== 'mock' && !c.endsWith('_mock'));
            if (firstReal) {
                setCategory(firstReal);
                return;
            }
        }
    }, [course, category, setCategory]);

    useEffect(() => {
        if (user && !question && !(category === 'mock' && !selectedSubCategory)) fetchQuestion();
    }, [user, question, category, selectedSubCategory, fetchQuestion]);

    // === Image Prefetch: Pre-download illustrations for upcoming questions ===
    useEffect(() => {
        if (!course || !category || !COURSES[course]?.categories?.[category]) return;
        const pool = COURSES[course].categories[category]?.pool;
        if (!pool || !Array.isArray(pool)) return;
        const imageUrls = pool
            .map(q => q.image || q.imageUrl)
            .filter(Boolean);
        if (imageUrls.length === 0) return;
        const prefetched = [];
        imageUrls.forEach(url => {
            const img = new Image();
            img.src = url;
            prefetched.push(img);
        });
        // Hold references to prevent garbage collection during session
        return () => { prefetched.length = 0; };
    }, [course, category]);

    // === Native UI Autoplay for Listening Questions ===
    useEffect(() => {
        const isNativeListening = question && question.id && (
            String(question.id).includes('_listen_') || String(question.id).startsWith('n_3_exp_') || question.type === 'listening'
        );
        if (isNativeListening && audioRef.current && !result) {
            // Force autoplay the DOM player so UI controls sync perfectly
            // We use setTimeout to ensure the browser has fully rendered the audio element src before playing.
            // !result check prevents replay after answering.
            const playTimer = setTimeout(() => {
                const globalAudioSetting = course && category && COURSES[course]?.categories[category]?.autoPlay;
                if (globalAudioSetting !== false && audioRef.current) {
                    audioRef.current.playbackRate = playbackRate || 1;
                    audioRef.current.play().catch(e => console.warn("[Autoplay Blocked by Browser]", e));
                }
            }, 300);
            return () => clearTimeout(playTimer);
        }
    }, [question, playbackRate, course, category, result]);

    useEffect(() => {
        if (timeLeft === null || result || isTimeUp || question?.type === 'breathing') return;
        if (question?.type?.startsWith('toeic') && (aiReplying || hintText)) return;
        if (timeLeft <= 0) {
            setIsTimeUp(true);

            // Audio: Play buzzer sound for Time Up
            const buzzerAudio = new Audio('/assets/audio/wrong.mp3');
            buzzerAudio.playbackRate = 0.8;
            buzzerAudio.volume = 0.6;
            buzzerAudio.play().catch(e => console.log(e));

            // Extract accurate correct text
            let ct = question.type === 'syntax' ? getSyntaxCorrectSentence(question) : getTargetText(question, question.mode);
            if (question && question.type.startsWith('toeic')) {
                if (question.type === 'toeic_part5') {
                    ct = question.correct;
                } else {
                    const isPart6 = question.type === 'toeic_part6';
                    const targetArray = isPart6 ? question.blanks : question.questions;
                    const currentObj = targetArray[currentBlankIndex];
                    if (currentObj) ct = currentObj.correct;
                }
            }

            handleWrongAction("⏰ TIME UP !! (スピードが足りませんでした。もう一度ダッシュしますか？)", question, ct || '');
            return;
        }
        const timerId = setInterval(() => {
            setTimeLeft(t => t - 1);
        }, 1000);
        return () => clearInterval(timerId);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [timeLeft, result, isTimeUp, question, aiReplying, hintText]);

    const prevCategory = useRef(category);
    const prevCourse = useRef(course);
    const prevSubCat = useRef(selectedSubCategory);
    useEffect(() => {
        if (category !== prevCategory.current || course !== prevCourse.current || selectedSubCategory !== prevSubCat.current) {
            prevCategory.current = category;
            prevCourse.current = course;
            prevSubCat.current = selectedSubCategory;
            if (user) {
                setHistory([]);
                setHistoryIndex(-1);
                stateStash.current = null;
                setIsExtraPractice(false);
                fetchQuestion();
            }
        }
    }, [category, course, selectedSubCategory, user, fetchQuestion]);

    useEffect(() => {
        if (!result && inputMode === 'typing' && inputRef.current) {
            setTimeout(() => { if (inputRef.current) inputRef.current.focus(); }, 50);
        }
    }, [question, result, inputMode]);

    useEffect(() => {
        let timerId;
        if (inputMode === 'choice' || inputMode === 'options') {
            if (!hasSeenChoices.current && !result) {
                timerId = setInterval(() => {
                    const isTTSPlaying = window.speechSynthesis && window.speechSynthesis.speaking;
                    const isAudioPlaying = audioRef.current && !audioRef.current.paused && !audioRef.current.ended && audioRef.current.readyState > 2;

                    if (!isTTSPlaying && !isAudioPlaying) {
                        accumulatedOptionsTime.current += 100;
                        if (accumulatedOptionsTime.current >= 2000) {
                            hasSeenChoices.current = true;
                            setStealthTriggered(true);
                            clearInterval(timerId);
                        }
                    }
                }, 100);
            }
        }
        return () => {
            if (timerId) clearInterval(timerId);
        };
    }, [inputMode, question, result]);

    useEffect(() => {
        if (course === 'positive_japanese' && question && question.type !== 'breathing') {
            const audio = new Audio(`/audio/positive/${question.id}.mp3`);
            audio.playbackRate = 0.85;
            audio.play().catch(() => { });
        }
        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
            }
        };
    }, [question, course]);

    const getQuestionContext = (t) => {
        if (t.audioText) return t.audioText;
        if (t.question) return t.question;
        if (t.passage) return t.passage;
        if (t.japanese) return t.japanese;
        if (t.type === 'syntax') return Array.isArray(t.english) ? t.english[0].replace(' [Syntax]', '') : (t.english || '').replace(' [Syntax]', '');
        if (t.type === 'kanji') return t.mode === 'JP_TO_EN' ? getDisplayText(t) : (Array.isArray(t.english) ? t.english[0] : t.english);
        if (t.english) return Array.isArray(t.english) ? t.english[0] : t.english;
        return null;
    };

    const handleCorrectAction = (msg, target = question, explicitCorrectText = null) => {
        let baseEarnedXp = streak >= 2 ? 15 : 10;

        // Scale XP based on the tier multiplier (e.g., choice = 0.5x, hinted = 0.7x, full typing = 1x)
        let multiplier = target.tierMultiplier || 1;

        // Dynamically apply choice penalty if they submit in choice mode, preserving grace period logic
        if (target.tierMultiplier === 1 && inputMode === 'choice') {
            if (['phonics', 'minimal_pairs', 'listening_image_parent'].includes(target.type)) {
                multiplier = 1.0;
            } else {
                multiplier = 0.5;
            }
        }

        const isTargetQuickReply = target?.id?.includes('Quick_Reply');

        const historyEntry = sessionHistory.find(h => h.id === target.id);
        const mw = masteredWords.find(w => w.id === target.id);
        let oldInterval = (historyEntry && !historyEntry.isCorrect) ? historyEntry.oldInterval : (mw ? (mw.interval || 0) : 0);

        if (course === 'demo_cpm' || course === 'demo_cpm_golden') {
            oldInterval = 1;
        }

        const catConfig = course && COURSES[course] && COURSES[course].categories[category];
        const isCategoryFastTrackEnabled = catConfig?.fastTrackEnabled || target?.fastTrackEnabled;

        let isFastTrack = false;
        let isSoftFastTrack = false;
        let isContextFastTrack = false;
        let isReadingFastTrack = false;
        let isListeningFastTrack = false;
        let isListeningArchive = false;

        const timeSinceLastFail = mw?.lastFailed ? (new Date().getTime() - mw.lastFailed) : Infinity;
        const hasFailedRecently = timeSinceLastFail < 24 * 60 * 60 * 1000; // 24 hours
        const hasFailedThisSession = sessionHistory.some(h => h.id === target.id && !h.isCorrect);
        const isNotEligibleForFastTrack = hasFailedThisSession || hasFailedRecently;

        const isListeningCourse = target.type === 'listening' || (category && typeof category === 'string' && category.includes('listening'));

        if (!isNotEligibleForFastTrack) {
            if (isListeningCourse && currentMistakes.current === 0 && !hasUsedHintRef.current) {
                if (oldInterval === 0) {
                    isSoftFastTrack = true;
                    isListeningFastTrack = true;
                    baseEarnedXp = 50;
                    multiplier = 1.0;
                    msg = "🎧 PERFECT COMPREHENSION! (完全聴解)";
                } else if (oldInterval >= 14) {
                    isListeningArchive = true;
                    baseEarnedXp = 30; // Solid reward for final mastery
                    multiplier = 1.0;
                    msg = "👑 LISTENING MASTERED (殿堂入り)";
                }
            } else if (multiplier === 1 && inputMode === 'typing' && currentMistakes.current === 0 && !hasUsedHintRef.current) {
                if (hasSeenChoices.current) {
                    isSoftFastTrack = true;
                    baseEarnedXp = 20;
                    msg = "⚡ Fast-Track! Memory 80%";
                } else {
                    isFastTrack = true;
                    baseEarnedXp = 30; // Massive XP boost
                    msg = "🌟 Perfect Recall! Memory 100%!";
                }
            } else if (multiplier === 1 && currentMistakes.current === 0 && !hasUsedHintRef.current && oldInterval === 0 && ['phonics', 'minimal_pairs', 'listening_image_parent'].includes(target.type)) {
                // Forced-choice exemptions trigger Soft Fast-Track on first correct try
                isSoftFastTrack = true;
                baseEarnedXp = 20;
                msg = "⚡ Fast-Track! Memory 80%";
            } else if (isCategoryFastTrackEnabled && currentMistakes.current === 0 && !hasUsedHintRef.current && oldInterval === 0 && !hasSeenChoices.current) {
                isSoftFastTrack = true;
                baseEarnedXp = 20;
                msg = "⚡ Fast-Track! Memory 80%";
            } else if (target.type.startsWith('toeic') && oldInterval === 0 && currentMistakes.current === 0) {
                if (target.type === 'toeic_part5' && hintLevelRef.current > 0) {
                    baseEarnedXp = 30;
                    multiplier = hintLevelRef.current === 1 ? 0.5 : 0.25;
                    msg = hintLevelRef.current === 1 ? "💡 着眼点ヒント使用 (XP 50%)" : "📚 文法ルール表示 (XP 25%)";
                } else if (!hasUsedHintRef.current) {
                    isFastTrack = true;
                    baseEarnedXp = 30; // Override choice penalty by forcing massive base XP
                    multiplier = 1.0;  // Remove the choice mode 0.5x penalty to give full 30 XP
                    msg = "⚡ FAST-TRACK! (一撃マスター)";
                }
            } else if (target.type === 'grammar_adaptive' && oldInterval === 0 && currentMistakes.current === 0) {
                isFastTrack = true;
                isContextFastTrack = true;
                baseEarnedXp = 30;
                multiplier = 1.0; // Remove choice penalty
                const contextTitles = [
                    "⚡ NATIVE INTUITION! (ネイティブの直感) 100%マスター！",
                    "🎯 CONTEXT PERFECT! 100%突破！",
                    "🧠 VOCAB UNLEASHED! (語彙力解放) 完全到達！"
                ];
                msg = contextTitles[Math.floor(Math.random() * contextTitles.length)];
            } else if (course === 'jlpt_n3' && category?.startsWith('reading_') && oldInterval === 0 && currentMistakes.current === 0 && !hasUsedHintRef.current) {
                isFastTrack = true;
                isReadingFastTrack = true;
                baseEarnedXp = 40; // Override choice penalty and give bonus XP
                multiplier = 1.0;
                msg = "📖 READING MASTER! First-Try Mastery! (Memory 100%)";
            }
        } else {
            if (target.type === 'toeic_part5' && hintLevelRef.current > 0 && currentMistakes.current === 0) {
                baseEarnedXp = 30;
                multiplier = hintLevelRef.current === 1 ? 0.5 : 0.25;
                msg = hintLevelRef.current === 1 ? "💡 着眼点ヒント使用 (XP 50%)" : "📚 文法ルール表示 (XP 25%)";
            } else if (!msg || msg.trim() === '') {
                msg = "♻️ リトライ成功！（定着度アップ）";
            }
        }

        if (isTargetQuickReply && isRealExamMode) {
            multiplier *= 1.5;
            msg = `🎉 ${uiLang === 'en' ? 'Correct!' : '正解！'} (+1.5x Exam Mode Bonus)`;
        }

        let goldenCoinsMultiplier = 1;
        if (isGoldenTicket) {
            const r = Math.random();
            let finalMult = 3;
            let displayMsg = '✨ LUCKY BONUS x3!';

            if (r < 0.05) { finalMult = 10; displayMsg = '🌈 MEGA BONUS!! 10x GOLD!!! 💎💎💎'; }
            else if (r < 0.35) { finalMult = 5; displayMsg = '🔥 SUPER BONUS x5!!'; }

            goldenCoinsMultiplier = finalMult;
            setGoldenMultiplierAnim({ finalMult });

            if (course === 'demo_cpm_golden') {
                msg = "🎁 広告主からの特別報酬！Coin x" + finalMult + " & 特大ドロップ！";
            } else {
                msg = "🌟 GOLDEN CLEAR! " + displayMsg;
            }
        } else if (course === 'toeic_reading' && streak >= 2) {
            baseEarnedXp = baseEarnedXp * 2;
            if (!msg || msg.includes('正解') || msg.includes('Correct')) {
                msg = `🎯 COMBO BONUS! 獲得XP 2倍! 🎯`;
            }
        }

        // --- Context Mastery Bonus for Part 6 ---
        if (target.type === 'toeic_part6' && target.blanks && currentBlankIndex === target.blanks.length - 1 && currentMistakes.current === 0) {
            baseEarnedXp += 50;
            // Overwrite earlier messages to prioritize the massive bonus animation
            msg = "🎯 CONTEXT MASTER! 全問一発正解 ＋50XP! 🎯";
        }

        let finalEarnedXp = Math.max(1, Math.round(baseEarnedXp * multiplier)); // Ensure at least 1 XP
        let finalEarnedCoins = finalEarnedXp * goldenCoinsMultiplier;

        if (reviewType === 'speedrun') {
            finalEarnedXp = 0; // Prevent XP farming
            finalEarnedCoins = Math.max(1, Math.round(baseEarnedXp * multiplier)) * 2; // 2x Gold Rush
            msg = `🔥 LIMIT BREAK CLEAR! (Gold Rush x2)`;
        }

        const earnedXp = finalEarnedXp;
        const earnedCoins = finalEarnedCoins;

        const newXp = xp + earnedXp;
        const newTotalXp = (totalXp || 0) + earnedXp;
        const newDailyXp = dailyXp + earnedXp;
        const newCoins = (coins || 0) + earnedCoins;
        const todayStr = getLocalYMD(userTimeZone);
        const today = new Date().toLocaleDateString('ja-JP'); // fallback format for legacy

        let newTotalStudyDays = totalStudyDays;
        let newStudyDates = [...studyDates];

        if (dailyXp === 0 && !studyDates.includes(todayStr)) {
            newTotalStudyDays += 1;
            newStudyDates.push(todayStr);
            setTotalStudyDays(newTotalStudyDays);
            setStudyDates(newStudyDates);

            if ([3, 10, 30, 50, 100].includes(newTotalStudyDays)) {
                setSessionMilestone(newTotalStudyDays);
            }
        }

        setStreak(s => s + 1); setSessionProgress(p => p + 1); setXp(newXp); setTotalXp(newTotalXp); setDailyXp(newDailyXp); setCoins(newCoins);
        if (target && target.type === 'syntax') console.log("[CHECKPOINT C: PROGRESS] Session Progress updated! New Progress will be accessible next render.");
        setShowXpAnim({ amount: goldenCoinsMultiplier > 1 ? earnedCoins : earnedXp, combo: streak + 1 });

        // Play Sound Effect
        playEquippedSound(equippedAudio, streak);

        // ⭐️ 新規追加: N3 Grammar Vol.1 & Vol.2 の正解用フルセンテンス音声(_a.mp3)を自動再生
        if (target && target.id && (target.id.startsWith('n3_g1_') || target.id.startsWith('n3_g2_') || target.id.startsWith('n3_hono_') || target.id.startsWith('k_d') || target.id.startsWith('k_b')) && n3AutoPlayCorrect && !globalAudioMuted) {
            setTimeout(() => {
                playAudioForQuestion(target, playbackRate, '_a');
            }, 200); // Dissonance avoidance with the clear sound
        }

        // 🎧 リスニング特訓: 初見一発正解時は脳への負荷（勝利のウイニングラン）として1.25倍速で背景再生
        // ⚠️ N3カスタムリスニング (n3_listen_*) はネイティブMP3を持つためTTSフォールバックをスキップ
        if (isListeningFastTrack && !globalAudioMuted && target.type !== 'listening' && !(target.id && (String(target.id).startsWith('n3_listen_') || String(target.id).startsWith('n_3_exp_')))) {
            setTimeout(() => {
                const finalRate = playbackRate > 1.25 ? playbackRate : 1.25;
                playAudioForQuestion(target, finalRate, '');
            }, 500);
        }

        if (equippedCompanion === 'shiba' && !globalAudioMuted) {
            try {
                // Determine combo depth
                let currentCombo = streak + 1; // streak has not fully updated in state yet

                // 1. Play structural bark based on combo!
                let selectedBark = barkWan;
                if (currentCombo >= 5) {
                    selectedBark = barkWaoooon; // Howl for 5+ combo
                } else if (currentCombo >= 3) {
                    selectedBark = barkWawawan; // Triple bark for 3-4 combo
                }

                const barkAudio = new Audio(selectedBark);
                barkAudio.volume = 0.5;
                barkAudio.play().catch(e => console.log('Bark blocked:', e));

                // 2. Synthesize retro 8-bit musical progression (Chime)
                const AudioContext = window.AudioContext || window.webkitAudioContext;
                const audioCtx = new AudioContext();

                // C Major Pentatonic Scale frequencies (starting around C5)
                const scale = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50, 1174.66, 1318.51, 1567.98, 1760.00];
                const noteIndex = Math.min(currentCombo - 1, scale.length - 1);

                // Primary Oscillator (Square Wave - retro style)
                const osc = audioCtx.createOscillator();
                const gainConf = audioCtx.createGain();
                osc.type = 'square';
                osc.frequency.setValueAtTime(scale[noteIndex], audioCtx.currentTime);

                gainConf.gain.setValueAtTime(0, audioCtx.currentTime);
                gainConf.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 0.05);
                gainConf.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);

                osc.connect(gainConf);
                gainConf.connect(audioCtx.destination);
                osc.start(audioCtx.currentTime);
                osc.stop(audioCtx.currentTime + 0.4);

                // Secondary Oscillator (Sine wave for sparkle / harmony on higher combos)
                if (currentCombo >= 3 || isContextFastTrack) {
                    const osc2 = audioCtx.createOscillator();
                    const gain2 = audioCtx.createGain();
                    osc2.type = 'sine';
                    let freq2 = scale[Math.min(noteIndex + 2, scale.length - 1)]; // A Third/Fourth up
                    if (isContextFastTrack) freq2 *= 2; // Sparkle an octave higher for Native Intuition
                    osc2.frequency.setValueAtTime(freq2, audioCtx.currentTime);

                    gain2.gain.setValueAtTime(0, audioCtx.currentTime);
                    gain2.gain.linearRampToValueAtTime(0.05, audioCtx.currentTime + 0.05);
                    gain2.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.45);

                    osc2.connect(gain2);
                    gain2.connect(audioCtx.destination);
                    osc2.start(audioCtx.currentTime);
                    osc2.stop(audioCtx.currentTime + 0.5);
                }
            } catch (e) {
                console.warn('Shiba combo audio synthesis blocked or unsupported:', e);
            }
        }

        try {
            if (isFastTrack || isSoftFastTrack || isListeningArchive) {
                if (isListeningFastTrack || isListeningArchive) {
                    confetti({ particleCount: 600, spread: 180, origin: { y: 0.5 }, colors: ['#0033A0', '#FFD700', '#000080', '#FFFFFF', '#4169E1'], shapes: ['star', 'circle'] });
                } else if (isReadingFastTrack) {
                    confetti({ particleCount: 500, spread: 160, origin: { y: 0.5 }, colors: ['#FF4500', '#FFD700', '#FFFFFF', '#32CD32'], shapes: ['star', 'circle'] });
                } else if (isContextFastTrack) {
                    confetti({ particleCount: 400, spread: 140, origin: { y: 0.6 }, colors: ['#4169E1', '#0000CD', '#E6C200', '#DAA520'], shapes: ['star', 'circle'] });
                } else if (isGoldenTicket) {
                    confetti({ particleCount: 500, spread: 160, origin: { y: 0.5 }, colors: ['#ffd700', '#ffffff', '#ff0000'], shapes: ['star'] });
                } else {
                    confetti({ particleCount: 300, spread: 120, colors: ['#ffd700', '#ffffff'], shapes: ['star', 'circle'] });
                }
            } else if (target.type === 'syntax' && currentMistakes.current === 0) {
                if (typeof navigator !== 'undefined' && navigator.vibrate) try { navigator.vibrate([100, 50, 150, 50, 250, 50, 400]); } catch (e) { }
                confetti({
                    particleCount: 250,
                    spread: 120,
                    origin: { x: 0.5, y: 0.5 },
                    colors: ['#00FFFF', '#1E90FF', '#FFFFFF', '#FFD700'],
                    shapes: ['star']
                });
            } else {
                confetti({ particleCount: 150, spread: 80, colors: [prof.color, '#fff', '#ffd700'] });
            }
        } catch (e) {
            console.warn('Confetti/Haptic error handled:', e);
        }

        // --- Hidden Avatar Unlock Logic ---
        let newUnlockedAvatars = [...(unlockedAvatars || ['default_shiba'])];
        const currentHour = new Date().getHours();

        // Condition 1: Combo Master (10 Combo)
        if (streak + 1 >= 10 && !newUnlockedAvatars.includes('combo_master')) {
            newUnlockedAvatars.push('combo_master');
            setUnlockedAvatars(newUnlockedAvatars);
            msg = "🔥 隠しアバター『Combo Master』を解放しました！";
        }
        // Condition 2: Night Owl (Midnight to 4 AM)
        if (currentHour >= 0 && currentHour < 4 && !newUnlockedAvatars.includes('night_owl')) {
            newUnlockedAvatars.push('night_owl');
            setUnlockedAvatars(newUnlockedAvatars);
            msg = "🌙 隠しアバター『Night Owl』を深夜の学習で解放しました！";
        }

        // Accessory Drop Logic (10% chance normally, 100% for Golden Ticket)
        let droppedAccessory = null;
        let newUnlockedAccessories = [...unlockedAccessories];
        const dropChance = (isGoldenTicket && (isFastTrack || isSoftFastTrack)) ? 1.0 : 0.10;

        if (Math.random() < dropChance) {
            const availableAccessories = ACCESSORIES.filter(a => !unlockedAccessories.includes(a.id) && !a.g_exclusive);
            if (availableAccessories.length > 0) {
                const randomAcc = availableAccessories[Math.floor(Math.random() * availableAccessories.length)];
                droppedAccessory = randomAcc;
                newUnlockedAccessories.push(randomAcc.id);
                setUnlockedAccessories(newUnlockedAccessories);
            }
        }

        let newInterval;
        let nextReview;

        if (isListeningArchive) {
            // [殿堂入り (Permanent Archive)]
            // まぐれ防止の再テスト(14日)にも正解した場合、永久に葬る。事実上の999日。
            newInterval = 999;
            const d = new Date(); d.setDate(d.getDate() + 999);
            nextReview = d.getTime();
        } else if (isFastTrack) {
            // [一撃マスター (Fast-Track) の強制オーバーライド]
            // スキップして直ちに 100% (interval 30) へ
            newInterval = 30;
            const d = new Date(); d.setDate(d.getDate() + 30);
            nextReview = d.getTime();
        } else if (isSoftFastTrack) {
            // [ソフトマスター (Soft Fast-Track) の強制オーバーライド ~80% memory]
            newInterval = 14;
            const d = new Date(); d.setDate(d.getDate() + 14);
            nextReview = d.getTime();
        } else {
            // 通常のSRS計算（Multiplierによる微増や減衰を含む）

            let { nextReview: rawNextReview, interval: rawNewInterval } = calculateSRS(oldInterval);



            // Idea 1 & 2: Syntax Spaced Repetition Buff (Multiplier & Flawless Bonus)

            if (target.type === 'syntax') {

                let syntaxMultiplier = 1.5;

                if (currentMistakes.current === 0) {

                    syntaxMultiplier = 2.5; // Flawless Deep Processing Bonus

                }

                rawNewInterval = Math.max(oldInterval + 1, Math.round((rawNewInterval || 1) * syntaxMultiplier));

                const d = new Date(); d.setDate(d.getDate() + rawNewInterval);

                rawNextReview = d.getTime();

                console.log(`[DEBUG] Syntax Multiplier Applied! Interval: ${oldInterval} -> ${rawNewInterval}`);

            }

            // Scenario C: Boosted Gains for Subsequent Answers
            if (isCategoryFastTrackEnabled && oldInterval > 0 && currentMistakes.current === 0) {
                rawNewInterval = Math.round(rawNewInterval * 1.5);
                const d = new Date(); d.setDate(d.getDate() + rawNewInterval);
                rawNextReview = d.getTime();
            }

            const isKanjiCourse = (category && category.includes('kanji_')) || (target && target.type && target.type.includes('kanji'));
            if (isKanjiCourse) {
                if (rawNewInterval < 3) rawNewInterval = 3;
                else if (rawNewInterval < 14) rawNewInterval = 14;
                const d = new Date(); d.setDate(d.getDate() + rawNewInterval);
                rawNextReview = d.getTime();
                console.log(`[DEBUG] Kanji Boost Triggered! rawNewInterval forced to ${rawNewInterval}`);
            }

            if (course === 'demo_cpm' || course === 'demo_cpm_golden') {
                rawNewInterval = 14;
            }

            newInterval = isConfidenceHigh ? rawNewInterval : 1; // Task 188
            const confidenceDate = new Date(); confidenceDate.setDate(confidenceDate.getDate() + (isConfidenceHigh ? 0 : 1));
            nextReview = isConfidenceHigh ? rawNextReview : confidenceDate.getTime();

            if (multiplier < 1) {
                // RECOVERY BUFF: Guarantee at least 60% of the normal interval jump is recovered
                // regardless of how many mistakes were made, to ensure a satisfying visual progression.
                const recoveryMultiplier = Math.max(0.6, multiplier);
                newInterval = Math.max(oldInterval + 1, Math.round(oldInterval + (rawNewInterval - oldInterval) * recoveryMultiplier));
                const daysOffset = newInterval === 0 ? 1 : newInterval;
                const d = new Date(); d.setDate(d.getDate() + daysOffset);
                nextReview = d.getTime();
            }
        }

        setSessionHistory(prev => {
            const idx = prev.findIndex(p => p.id === target.id);
            let text = target.word || target.text || target.content || (target.type === 'syntax' ? getSyntaxCorrectSentence(target) : getDisplayText(target));
            let subText = getQuestionContext(target);
            if (target.type === 'kanji' || target.type === 'kanji_reading') {
                text = target.japanese || target.kanji;
                subText = target.mode === 'JP_TO_EN' ? (Array.isArray(target.english) ? target.english[0] : target.english) : (Array.isArray(target.hiragana) ? target.hiragana[0] : (target.hiragana || target.correct));
            } else if (target.type === 'kana') {
                subText = Array.isArray(target.english) ? target.english[0] : target.english;
            }
            if (idx !== -1) {
                const newPrev = [...prev];
                newPrev[idx] = { ...newPrev[idx], oldInterval, newInterval, isCorrect: true, isFastTrack: isFastTrack || isSoftFastTrack || isListeningArchive, text, subText, type: target.type };
                return newPrev;
            }
            return [...prev, { id: target.id, text, subText, oldInterval, newInterval, isCorrect: true, isFastTrack: isFastTrack || isSoftFastTrack || isListeningArchive, type: target.type }];
        });

        // Track newly mastered words for the end-of-session animation
        // SKIP animation for reading and listening courses as they measure comprehension, not vocabulary mastery
        const isReadingCourse = target.type === 'reading' || (category && typeof category === 'string' && category.includes('reading'));

        const isToeicPassage = target.type === 'toeic_part6' || target.type === 'toeic_part7';

        const targetInterval = course === 'japanese_kana' ? 1 : 30;

        if (newInterval >= targetInterval && oldInterval < targetInterval && !isReadingCourse && !isListeningCourse && !isToeicPassage) {
            setNewlyMasteredWords(prev => {
                if (prev.find(p => p.id === target.id)) return prev;
                let masteredText = target.baseGrammar || target.correct || target.word || target.text || target.content;
                if (!masteredText) {
                    if (target.type === 'kanji' || target.type === 'kanji_reading') masteredText = target.japanese || target.kanji;
                    else if (target.type === 'syntax') masteredText = getSyntaxCorrectSentence(target);
                    else masteredText = getDisplayText(target);
                }
                return [...prev, { id: target.id, text: masteredText }];
            });
        }

        let newWords = [...masteredWords]; const idx = newWords.findIndex(w => w.id === target.id);

        const updated = { ...target, nextReview, interval: newInterval, lastCorrect: new Date().getTime() };
        // Sanitize nested arrays to prevent Firestore Uncaught FirebaseError crashes
        if (updated.answers && Array.isArray(updated.answers)) {
            updated.answers = updated.answers.map(ans => Array.isArray(ans) ? ans.join(' ') : ans);
        }

        if ((target.type === 'toeic_part6' || target.type === 'toeic_part7') && updated.failedIndices) {
            delete updated.failedIndices;
        }

        if (idx === -1) newWords.push(updated); else newWords[idx] = updated;





        // Idea 4: Cross-Pollination (構文からの波及回復)


        let crossPollinated = [];


        if (target.type === 'syntax' && target.choices && Array.isArray(target.choices)) {


            newWords = newWords.map(w => {


                if (w.id === target.id || w.type === 'syntax' || !w.interval || w.interval >= 30) return w;


                const wordContent = w.baseGrammar || w.word || w.kanji || w.japanese || w.content;


                if (wordContent && wordContent.length > 1) { // 誤爆を防ぐため2文字以上


                    if (target.choices.some(choice => choice.includes(wordContent))) {


                        const boostedInterval = w.interval + 1;


                        const d = new Date(); d.setDate(d.getDate() + boostedInterval);


                        crossPollinated.push(wordContent);


                        return { ...w, interval: boostedInterval, nextReview: d.getTime() };


                    }


                }


                return w;


            });


            if (crossPollinated.length > 0) {


                // UI上で波及が見えるようにログやメッセージを付与


                msg = msg + `\n⚡ Synapse Link: ${crossPollinated.slice(0, 3).join(', ')}${crossPollinated.length > 3 ? '...' : ''} も強化！`;


            }


        }





        // Idea 3: Grammar Recovery Bonus
        // If the user correctly answered a follow-up, salvage the parent's memory HP from 0 to 1
        if (target.type === 'grammar_recovery' && target.id && target.id.includes('_followup_')) {
            const parentId = target.id.split('_followup_')[0];
            const pIdx = newWords.findIndex(w => w.id === parentId);
            if (pIdx !== -1 && newWords[pIdx].interval === 0) {
                newWords[pIdx] = { ...newWords[pIdx], interval: 1, lastCorrect: new Date().getTime(), nextReview: new Date().getTime() + 86400000 };
                console.log(`[Grammar Recovery] Parent ${parentId} recovered from 0 -> 1 thanks to follow-up success!`);
            }
        }

        setMasteredWords(newWords); setScore(score + 1);

        const isToeicRelated = course === 'toeic' || course === 'toeic_reading' || category?.includes('toeic') || (target && (target.id?.startsWith('toeic_') || target.type?.startsWith('toeic_')));
        const intimacyGainAmount = isToeicRelated ? 10 : 1;
        const newIntimacy = (intimacyXP || 0) + intimacyGainAmount;
        setIntimacyXP(newIntimacy);

        const isNewMastery = (newInterval >= targetInterval && oldInterval < targetInterval) || (isFastTrack && oldInterval < targetInterval);
        const newDailyStats = {
            ...dailyStats,
            correctCount: (dailyStats?.correctCount || 0) + 1,
            maxCombo: Math.max((dailyStats?.maxCombo || 0), streak + 1),
            masterCount: (dailyStats?.masterCount || 0) + (isNewMastery ? 1 : 0)
        };
        setDailyStats(newDailyStats);

        if (target && target.type === 'syntax') console.log("[CHECKPOINT A: SUCCESS] DB Save Triggered for:", target.id, "New Interval:", newInterval);

        // BULLETPROOF: Map out any massive/toxic nested arrays (answers, choices) preventing Firestore saves
        const safeMasteredWords = newWords.map(w => ({
            id: w.id, text: w.text || w.correct || w.japanese || w.kanji || w.english || 'Unspecified',
            interval: w.interval || 0, nextReview: w.nextReview || 0, lastCorrect: w.lastCorrect || 0,
            type: w.type || 'word', category: w.category || 'unknown', course: w.course || 'unknown',
            ...(w.last_weaknesses ? { last_weaknesses: w.last_weaknesses } : {})
        }));

        setDoc(doc(db, "users", user.uid), {
            score: score + 1, masteredWords: safeMasteredWords, errorStats, xp: newXp, totalXp: newTotalXp, dailyXp: newDailyXp, coins: newCoins, lastActiveDate: todayStr,
            totalStudyDays: newTotalStudyDays, studyDates: newStudyDates,
            unlockedAccessories: newUnlockedAccessories,
            unlockedAvatars: newUnlockedAvatars,
            intimacyXP: newIntimacy,
            dailyStats: newDailyStats
        }, { merge: true });

        const displayCorrect = explicitCorrectText || (target.type === 'syntax' ? getSyntaxCorrectSentence(target) : (getTargetText(target) || '[エラー: 正解データがありません]'));
        console.log("[DEBUG] Target Data (Correct):", target);
        console.log("[DEBUG] Display Correct:", displayCorrect);
        setResult({ is_correct: true, isCorrect: true, message: msg, correct: displayCorrect, earnedXp, droppedAccessory, intimacyGained: intimacyGainAmount, isFastTrack: isFastTrack || isSoftFastTrack, isContextFastTrack });
        const comboCount = streak + 1;

        // 🚀 ハルカ部長の5連答お祝いカットイン
        if (equippedCompanion === 'haruka' && comboCount === 5) {
            triggerHarukaCutIn('combo', '5連続正答達成よ！さすがね！');
        }

        if (comboCount >= 20) triggerEmotion('COMBO_20', 3000);
        else if (comboCount >= 15) triggerEmotion('COMBO_15', 3000);
        else if (comboCount >= 10) triggerEmotion('COMBO_10', 3000);
        else if (comboCount >= 5) triggerEmotion('COMBO_5', 2500);
        else if (isFastTrack || isSoftFastTrack || isContextFastTrack) triggerEmotion('EXCITED');
        else triggerEmotion('HAPPY');
    };

    const handleWrongAction = (customMessage = null, target = question, explicitCorrectText = null, isAdminRejected = false, adminReason = null) => {
        currentMistakes.current += 1;
        setIsShaking(true); setTimeout(() => setIsShaking(false), 500);

        const cat = question.type || 'word';
        const mw = masteredWords.find(w => w.id === question.id);
        const oldInterval = mw ? (mw.interval || 0) : 0;

        let newErrors = { ...errorStats };
        let newWords = [...masteredWords];
        let newInterval = 0;

        if (isGoldenTicket) {
            // No Penalties for Golden Tickets!
            newInterval = oldInterval; // Keep old interval
        } else {
            // Normal Penalty Logic
            setStreak(0);
            newErrors[cat] = (errorStats[cat] || 0) + 1;
            setErrorStats(newErrors);
            const idx = newWords.findIndex(w => w.id === question.id);

            let newFailedIndices = [];
            if (target.type === 'toeic_part6' || target.type === 'toeic_part7') {
                if (idx !== -1) newFailedIndices = newWords[idx].failedIndices || [];
                const activeIndex = currentBlankIndex || 0;
                if (!newFailedIndices.includes(activeIndex)) newFailedIndices.push(activeIndex);
            }

            if (idx !== -1) {
                newWords[idx] = { ...newWords[idx], interval: 0, nextReview: new Date().getTime() + 86400000, lastFailed: new Date().getTime() };
                if (newFailedIndices.length > 0) newWords[idx].failedIndices = newFailedIndices;
            } else {
                newWords.push({ id: question.id, interval: 0, nextReview: new Date().getTime() + 86400000, lastFailed: new Date().getTime(), ...(newFailedIndices.length > 0 ? { failedIndices: newFailedIndices } : {}) });
            }
            setMasteredWords(newWords);

            const safeMasteredWordsWrong = newWords.map(w => ({
                id: w.id, text: w.text || w.correct || w.japanese || w.kanji || w.english || 'Unspecified',
                interval: w.interval || 0, nextReview: w.nextReview || 0, lastCorrect: w.lastCorrect || 0,
                type: w.type || w.questionData?.type || 'word', category: w.category || w.questionData?.category || 'unknown', course: w.course || w.questionData?.course || 'unknown',
                ...(w.last_weaknesses ? { last_weaknesses: w.last_weaknesses } : {}),
                ...(w.failedIndices ? { failedIndices: w.failedIndices } : {}),
                ...(w.lastFailed ? { lastFailed: w.lastFailed } : {})
            }));
            setDoc(doc(db, "users", user.uid), { errorStats: newErrors, masteredWords: safeMasteredWordsWrong }, { merge: true });
        }

        let text = question.word || question.text || question.content || (question.type === 'syntax' ? getSyntaxCorrectSentence(question) : getDisplayText(question));
        let subText = getQuestionContext(question);
        if (question.type === 'kanji' || question.type === 'kanji_reading') {
            text = question.japanese || question.kanji;
            subText = question.mode === 'JP_TO_EN' ? renderEnglishAnswers(question.english, 1) : (Array.isArray(question.hiragana) ? question.hiragana[0] : (question.hiragana || question.correct));
        }
        setSessionHistory(prev => {
            if (prev.find(p => p.id === question.id)) return prev;
            return [...prev, { id: question.id, text, subText, oldInterval, newInterval, isCorrect: false, type: question.type }];
        });

        // JLPT: Auto-requeue wrong answer for retry within this session
        if (course?.startsWith('jlpt') && !retryQueue.current.find(q => q.id === question.id)) {
            retryQueue.current.push({ ...question, _isRetry: true });
        }

        const defaultErrMsg = isGoldenTicket ? "💡 あーあ、逃げられちゃった...！ (No Penalty!)" : (uiLang === 'en' ? "💡 Good guess!" : "💡 良い着眼点ですね！");
        const errMsg = customMessage ? (customMessage.startsWith('💡') || customMessage.startsWith('⏰') ? customMessage : `💡 ${customMessage.replace(/^❌\s*/, '')}`) : defaultErrMsg;
        console.log("[DEBUG] handleWrongAction explicitCorrectText:", explicitCorrectText, "target.type:", target.type);
        const displayCorrect = explicitCorrectText || (target.type === 'syntax' ? getSyntaxCorrectSentence(target) : (getTargetText(target) || '[エラー: 正解データがありません]'));
        console.log("[DEBUG] Target Data (Wrong):", target);
        console.log("[DEBUG] Display Correct:", displayCorrect);
        setResult({ is_correct: false, isCorrect: false, message: errMsg, correct: displayCorrect, isAdminRejected, adminReason });
        triggerEmotion(streak >= 10 ? 'COMBO_BREAK' : 'SAD');
        if (target.type === 'toeic_part6' || target.type === 'toeic_part7') {
            setIsExplanationAccordionOpen(true);
        }

        // N3 Kanji: 不正解時にも音声を自動再生（正しい読みを覚えさせる）
        if (target && target.id && (target.id.startsWith('k_d') || target.id.startsWith('k_b')) && !globalAudioMuted) {
            setTimeout(() => {
                playAudioForQuestion(target, playbackRate, '_a');
            }, 600); // 不正解SE後に再生
        }
    };

    const handleShareChallenge = () => {
        if (!sessionHistory || sessionHistory.length === 0) return;
        const correctCount = sessionHistory.filter(h => h.isCorrect).length;
        const qids = sessionHistory.map(h => h.id).join(',');
        const challengerName = encodeURIComponent(displayName || user?.displayName || 'Friend');
        const challengerUid = user?.uid || '';
        
        const link = `${window.location.origin}/?challenge=true&course=${course}&score=${correctCount}&total=${sessionHistory.length}&challenger=${challengerName}&qids=${qids}&ref=${challengerUid}`;
        
        navigator.clipboard.writeText(link)
            .then(() => {
                setChallengeCopied(true);
                setTimeout(() => setChallengeCopied(false), 2500);
            })
            .catch(err => {
                console.error('Failed to copy challenge link:', err);
            });
    };

    const handleNext = () => {
        if (question?.type === 'syntax') console.log("[CHECKPOINT B: TRIGGER] handleNext executed. Current Result:", result, "| Progress:", sessionProgress);
        // Idea 2: 強制的に直前の音声（_a.mp3 や TTS 等）を止めてオーバーラップを防ぐ
        stopAllAudio();

        if (historyIndex !== -1) {
            const nextIdx = historyIndex + 1;
            if (nextIdx < history.length) {
                restoreState(history[nextIdx]);
                setHistoryIndex(nextIdx);
            } else {
                restoreState(stateStash.current);
                setHistoryIndex(-1);
            }
            return;
        }

        // --- Part 6/7 Manual Sub-question progression logic ---
        if (question && (question.type === 'toeic_part6' || question.type === 'toeic_part7')) {
            const isPart6 = question.type === 'toeic_part6';
            const targetArray = isPart6 ? question.blanks : question.questions;
            if (currentBlankIndex + 1 < targetArray.length) {
                // Manually move to next sub-question instead of fetching a completely new question
                setCurrentBlankIndex(c => c + 1);
                setCurrentChoices([...targetArray[currentBlankIndex + 1].options].sort(() => Math.random() - 0.5));
                setAnswer('');
                setResult(null); // Clear result box to continue

                // Scroll to next blank for Part 6
                if (isPart6) {
                    setTimeout(() => {
                        const nextBlankEl = document.getElementById(`blank_${currentBlankIndex + 1}`);
                        if (nextBlankEl) nextBlankEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }, 100);
                }

                // Reset timer for the next part
                if (question.timeLimit) setTimeLeft(question.timeLimit);
                setIsTimeUp(false);
                return;
            }
        }

        if (sessionProgress >= SESSION_LENGTH) {
            setResult(null); // Clear the explanation screen
            if (newlyMasteredWords.length > 0) {
                setShowMasteryAnimation(true);
            } else {
                playClearSound(); confetti({ particleCount: 400, spread: 100, origin: { y: 0.3 } });
            }
        } else {
            setHistory(prev => [...prev, {
                question, answer, result, hintText, customAiResponse, inputMode, currentChoices, timeLeft, isTimeUp
            }]);
            // JLPT: Check retry queue before fetching new question
            if (course?.startsWith('jlpt') && retryQueue.current.length > 0) {
                const retryQ = retryQueue.current.shift();
                setIsRetryQuestion(true);
                setResult(null); setAnswer(''); setCustomAiResponse(''); setHintText('');
                setIsTimeUp(false); setTimeLeft(null); setCurrentBlankIndex(0);
                setIsExplanationAccordionOpen(false); setDistractorFeedback(null);
                hasSeenChoices.current = false;
                const pool = COURSES[course]?.categories[category]?.pool || [];
                const choices = generateChoicesHelper(retryQ, pool);
                setCurrentChoices(choices);
                setQuestion(retryQ);
                setSessionProgress(prev => prev + 1);
            } else {
                setIsRetryQuestion(false);
                fetchQuestion();
            }
        }
    };

    const handlePrev = () => {
        if (historyIndex === -1) {
            if (history.length === 0) return;
            stateStash.current = { question, answer, result, hintText, customAiResponse, inputMode, currentChoices, timeLeft, isTimeUp };
            const targetIdx = history.length - 1;
            restoreState(history[targetIdx]);
            setHistoryIndex(targetIdx);
        } else {
            if (historyIndex > 0) {
                const targetIdx = historyIndex - 1;
                restoreState(history[targetIdx]);
                setHistoryIndex(targetIdx);
            }
        }
    };

    const restoreState = (st) => {
        if (!st) return;
        setQuestion(st.question);
        setAnswer(st.answer);
        setResult(st.result);
        setHintText(st.hintText);
        setCustomAiResponse(st.customAiResponse);
        setInputMode(st.inputMode);
        setCurrentChoices(st.currentChoices);
        setTimeLeft(st.timeLeft);
        setIsTimeUp(st.isTimeUp);
    };

    const submitAnswer = useCallback((selectedChoice = null, aiOverrideMsg = null) => {
        const rawInput = typeof selectedChoice === 'string' ? selectedChoice : (selectedChoice ? String(selectedChoice) : answer);
        const input = rawInput ? rawInput.trim() : '';
        if (!input || !question) return;

        // JLPT: Start session timer on first answer
        if (course?.startsWith('jlpt') && sessionProgress === 0 && !sessionStartTime.current) {
            sessionStartTime.current = Date.now();
        }

        setAnswer(input);

        if (course === 'demo_cpm_golden') {
            const sanitizeJP = (str) => {
                if (!str) return '';
                return str.replace(/[ 　。、！？.!?,]/g, '');
            };
            const correctJa = question.japanese;
            const isCorrect = sanitizeJP(input) === sanitizeJP(correctJa);

            if (isCorrect || aiOverrideMsg) {
                handleCorrectAction(aiOverrideMsg || "🎁 広告主からの特別報酬！XP x5 & 特大ドロップ！", question, correctJa);
            } else {
                handleWrongAction(null, question, correctJa);
            }
            return;
        }

        if (question.type.startsWith('toeic') || question.type === 'grammar_adaptive' || question.type === 'grammar_recovery') {
            if (question.type === 'toeic_part5' || question.type === 'grammar_adaptive' || question.type === 'grammar_recovery') {
                // Resolve distractor: keys may be labels (A/B/C/D) or actual option text
                let distInfo = null;
                if (input !== question.correct && question.distractors) {
                    distInfo = question.distractors[input]; // direct match (text key)
                    if (!distInfo && Array.isArray(question.options)) {
                        // Convert input text → label (A/B/C/D) and try label-based lookup
                        const labels = ['A', 'B', 'C', 'D'];
                        const idx = question.options.indexOf(input);
                        if (idx >= 0 && idx < labels.length) {
                            distInfo = question.distractors[labels[idx]];
                        }
                    }
                }
                if (distInfo) {
                    setDistractorFeedback(distInfo);
                    if (distInfo.followUpQuestion) {
                        if (!adaptiveQueueRef.current.find(item => (typeof item === 'object' ? item.id : item) === distInfo.followUpQuestion.id)) {
                            adaptiveQueueRef.current.push(distInfo.followUpQuestion);
                        }
                    } else if (distInfo.followUpQuestionId) {
                        if (!adaptiveQueueRef.current.find(item => (typeof item === 'object' ? item.id : item) === distInfo.followUpQuestionId)) {
                            adaptiveQueueRef.current.push(distInfo.followUpQuestionId);
                        }
                    }
                    handleWrongAction(distInfo.customMessage, question, question.correct);
                    return;
                }
                if (input === question.correct) {
                    handleCorrectAction("🌟 CORRECT!", question, question.correct);
                } else {
                    handleWrongAction("💡 Good guess!", question, question.correct);
                }
                return;
            } else {
                const isPart6 = question.type === 'toeic_part6';
                const targetArray = isPart6 ? question.blanks : question.questions;
                const currentObj = targetArray[currentBlankIndex];

                // Idea 1 & Idea 3: Explicit safe evaluation and robust fallback
                const fallbackCorrect = (currentObj && currentObj.correct)
                    ? currentObj.correct
                    : (targetArray.find(b => b.id === (currentObj?.id || currentObj?.q_id))?.correct || '[正解が見つかりません]');

                if (input === fallbackCorrect) {
                    setFilledBlanks(prev => ({ ...prev, [currentObj?.id || currentObj?.q_id]: input }));
                    if (currentBlankIndex + 1 < targetArray.length) {
                        setCurrentBlankIndex(c => c + 1);
                        setCurrentChoices([...targetArray[currentBlankIndex + 1].options]);
                        setAnswer('');
                        const audio = new Audio('/assets/audio/correct.mp3');
                        audio.playbackRate = 1.5;
                        audio.volume = 0.5;
                        audio.play().catch(e => console.log(e));

                        if (isPart6) {
                            setTimeout(() => {
                                const nextBlankEl = document.getElementById(`blank_${currentBlankIndex + 1}`);
                                if (nextBlankEl) nextBlankEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            }, 100);
                        }
                        return; // Idea 4: Terminal blockade
                    } else {
                        // Idea 2: Prefer aiOverrideMsg
                        handleCorrectAction(aiOverrideMsg || "🌟 PERFECT!", question, "All completed!");
                        if (currentObj && currentObj.explanation && question.type !== 'toeic_part6' && question.type !== 'toeic_part7') {
                            setTimeout(() => setCustomAiResponse("💡 " + getExplanationText(currentObj.explanation)), 50);
                        }
                        return; // Idea 4: Terminal blockade
                    }
                } else {
                    if (currentObj && currentObj.distractors && currentObj.distractors[input]) {
                        const distInfo = currentObj.distractors[input];
                        setDistractorFeedback(distInfo);
                        if (distInfo.followUpQuestion) {
                            if (!adaptiveQueueRef.current.find(item => (typeof item === 'object' ? item.id : item) === distInfo.followUpQuestion.id)) {
                                adaptiveQueueRef.current.push(distInfo.followUpQuestion);
                            }
                        } else if (distInfo.followUpQuestionId) {
                            if (!adaptiveQueueRef.current.find(item => (typeof item === 'object' ? item.id : item) === distInfo.followUpQuestionId)) {
                                adaptiveQueueRef.current.push(distInfo.followUpQuestionId);
                            }
                        }
                        // Idea 2 & Idea 3: Priority passing of aiOverrideMsg over defaults
                        handleWrongAction(aiOverrideMsg || distInfo.customMessage, question, fallbackCorrect);
                        if (currentObj.explanation && question.type !== 'toeic_part6' && question.type !== 'toeic_part7') {
                            setTimeout(() => setCustomAiResponse("💡 " + getExplanationText(currentObj.explanation)), 50);
                        }
                        return; // Idea 4: Terminal blockade
                    }
                    // Idea 2 & Idea 3 & Idea 4: Final catch-all for explicit block
                    handleWrongAction(aiOverrideMsg || "💡 Good guess!", question, fallbackCorrect);
                    if (currentObj && currentObj.explanation && question.type !== 'toeic_part6' && question.type !== 'toeic_part7') {
                        setTimeout(() => setCustomAiResponse("💡 " + getExplanationText(currentObj.explanation)), 50);
                    }
                    return; // Idea 4: Terminal blockade
                }
            }
        }

        const { isCorrect, correctText, sim, customMessage, isAdminRejected, adminReason } = checkAnswerCore(input, question, category, rejectedSynonyms);

        if (isCorrect || aiOverrideMsg) {
            let msg = aiOverrideMsg || "🌟 PERFECT!";
            if (!aiOverrideMsg && sim) msg = `🌟 ${uiLang === 'en' ? 'GOOD!' : 'いいね!'} (${Math.round(sim * 100)}%)`;
            handleCorrectAction(msg, question, correctText);
        } else {
            handleWrongAction(customMessage, question, correctText, isAdminRejected, adminReason);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [answer, question, xp, dailyXp, streak, masteredWords, score, uiLang, category, currentBlankIndex]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (result && e.key === 'Enter') { handleNext(); return; }
            if (!result && inputMode === 'choice' && ['1', '2', '3', '4'].includes(e.key)) {
                const idx = parseInt(e.key) - 1;
                if (currentChoices[idx]) submitAnswer(currentChoices[idx]);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [result, inputMode, currentChoices, submitAnswer]);

    // ⭐️ Enter key on LESSON CLEAR screen → Next Lesson
    useEffect(() => {
        if (sessionProgress >= SESSION_LENGTH && !result && !showMasteryAnimation) {
            const handleLessonClearEnter = (e) => {
                if (e.key === 'Enter') {
                    setSessionProgress(0); setSessionHistory([]); setHistory([]); setHistoryIndex(-1); stateStash.current = null; setQuestion(null); setSelectedStoryId(null); fetchQuestion();
                }
            };
            window.addEventListener('keydown', handleLessonClearEnter);
            return () => window.removeEventListener('keydown', handleLessonClearEnter);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [sessionProgress, result, showMasteryAnimation]);

    // ⭐️ Enter key on MASTERY ANIMATION screen → Dismiss
    useEffect(() => {
        if (showMasteryAnimation && newlyMasteredWords.length > 0) {
            const handleMasteryEnter = (e) => {
                if (e.key === 'Enter') {
                    setShowMasteryAnimation(false);
                    setNewlyMasteredWords([]);
                    playClearSound();
                    confetti({ particleCount: 400, spread: 100, origin: { y: 0.3 } });
                }
            };
            window.addEventListener('keydown', handleMasteryEnter);
            return () => window.removeEventListener('keydown', handleMasteryEnter);
        }
    }, [showMasteryAnimation, newlyMasteredWords]);

    // Removed Auto-Advance Timer for Syntax Questions to allow users to read grammar explanations.

    // 🕵️‍♂️ CHECKPOINT D: Render Status Monitor for Sentence Builder
    useEffect(() => {
        if (question?.type === 'syntax' && result?.isCorrect) {
            console.log("[CHECKPOINT D: RENDER] Result state is 'true'. Bubble should be rendering now.");
        }

        // ⭐️ Kanji Reading & Meaning Instant Autoplay (Idea 1)
        if (result && (question?.type === 'kanji_reading' || question?.type === 'kanji') && !globalAudioMuted) {
            // Suffix generation logic matches the audio building script (e.g., _reading.mp3, _meaning.mp3)
            const suffix = question.type === 'kanji_reading' ? '_reading' : '_meaning';
            const audioPath = (question.id.startsWith('k_') || question.id.startsWith('n2_k_'))
                ? `/assets/audio/voice_${question.id}${suffix}.mp3`
                : `/assets/audio/voice_${question.id}.mp3`;

            const audio = new Audio(audioPath);
            audio.playbackRate = playbackRate;
            trackAudio(audio);
            audio.play().catch(e => console.log("Kanji audio autoplay blocked:", e));
        }
    }, [result, question, globalAudioMuted, playbackRate]);

    useEffect(() => {
        const handleSelection = () => {
            if (question?.type !== 'reading') return;
            const selection = window.getSelection();
            const text = selection.toString().trim();

            if (text && text.length > 0 && text.length < 30) {
                const range = selection.getRangeAt(0);
                const rect = range.getBoundingClientRect();
                setSelectionBox({
                    top: rect.top + window.scrollY - 50,
                    left: rect.left + window.scrollX + (rect.width / 2),
                    show: true
                });
                setSelectedText(text);
                setDictionaryPopup(null);
            } else {
                if (!dictionaryPopup) {
                    setSelectionBox(null);
                    setSelectedText('');
                }
            }
        };

        document.addEventListener('mouseup', handleSelection);
        document.addEventListener('touchend', handleSelection);
        return () => {
            document.removeEventListener('mouseup', handleSelection);
            document.removeEventListener('touchend', handleSelection);
        };
    }, [question, dictionaryPopup]);


    if (isSectionCleared) {
        const catObj = course && COURSES[course] && COURSES[course].categories[category] ? COURSES[course].categories[category] : null;
        const activePool = catObj ? (catObj.masterPool || catObj.pool || []) : [];
        const totalItems = activePool.length;

        let learningCount = 0;
        let needsReviewCount = 0;
        let masteredCount = 0;

        const targetInterval = course === 'japanese_kana' ? 1 : 30;

        activePool.forEach(q => {
            const mw = masteredWords.find(w => w.id === q.id);
            if (mw) {
                const nextReview = mw.nextReview || 0;
                const interval = mw.interval || 0;
                if (course === 'japanese_kana') {
                    if (interval >= 1) masteredCount++;
                    else learningCount++;
                } else {
                    if (nextReview > Date.now()) {
                        if (interval >= targetInterval) masteredCount++;
                        else learningCount++;
                    } else {
                        needsReviewCount++;
                    }
                }
            }
        });
        const unlearnedCount = totalItems - masteredCount - learningCount - needsReviewCount;
        const progressPercentage = totalItems > 0 ? Math.round((masteredCount / totalItems) * 100) : 0;
        const isFullyMastered = totalItems > 0 && masteredCount === totalItems;

        let nextCatKey = null;
        let nextCatName = null;
        if (isFullyMastered && course && COURSES[course]) {
            const allCats = Object.keys(COURSES[course].categories).filter(k => k !== 'all' && k !== 'mock');
            const currentIndex = allCats.indexOf(category);
            if (currentIndex !== -1 && currentIndex + 1 < allCats.length) {
                nextCatKey = allCats[currentIndex + 1];
                const catObj = COURSES[course].categories[nextCatKey];
                nextCatName = catObj.name[uiLang] || catObj.name.en;
            }
        }

        return (
            <>
                {sessionMilestone && (
                    <MilestoneModal
                        milestone={sessionMilestone}
                        onClose={() => setSessionMilestone(null)}
                        uiLang={uiLang}
                    />
                )}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} style={{ width: '100%', maxWidth: '650px', margin: '0 auto', background: 'var(--card-bg)', padding: 'clamp(15px, 4vw, 50px)', borderRadius: 'clamp(18px, 3vw, 40px)', boxShadow: 'var(--shadow-lg)', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '4em', margin: '0 0 10px 0' }}>{isFullyMastered ? '👑' : '🎉'}</h2>
                    <h2 style={{ fontSize: '2.5em', fontWeight: '900', color: 'var(--text-primary)', marginBottom: '10px' }}>
                        {isFullyMastered
                            ? (uiLang === 'en' ? 'Section Mastered!' : 'セクションマスター！')
                            : (uiLang === 'en' ? 'All caught up!' : '今日の学習完了！')}
                    </h2>
                    <p style={{ fontSize: '1.2em', color: 'var(--text-muted)', fontWeight: '800', marginBottom: '30px', lineHeight: '1.5' }}>
                        {isFullyMastered
                            ? (uiLang === 'en' ? (course === 'japanese_kana' ? "You've completely mastered all characters in this section. Amazing work!" : "You've completely mastered this section. Amazing work!") : (course === 'japanese_kana' ? "このセクションの全文字を完全にマスターしました。素晴らしい！" : "このセクションの全単語を完全にマスターしました。素晴らしい！"))
                            : (uiLang === 'en' ? "You're all caught up for today. Awesome work!" : 'このセクションの今日の課題はすべて完了しました。お疲れ様でした！')}
                    </p>
                    {totalItems > 0 && <ProgressBar progress={progressPercentage} mastered={masteredCount} total={totalItems} />}

                    {sessionHistory.length > 0 && (
                        <div style={{ marginTop: '30px', marginBottom: '20px', background: 'var(--panel-bg)', padding: '25px', borderRadius: '25px', boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.03)' }}>
                            <h3 style={{ color: 'var(--text-primary)', fontWeight: '900', margin: '0 0 15px 0', fontSize: '1.2em' }}>
                                ✨ {uiLang === 'en' ? 'Memory Added Today' : '今日獲得した記憶'}
                            </h3>
                            <div className="memory-scroll" style={{ maxHeight: '200px', overflowY: 'auto', paddingRight: '10px' }}>
                                {Array.from(new Map(sessionHistory.map(item => [item.id, item])).values()).map((item, i) => {
                                    const isKanjiCourse = (category && category.includes('kanji_'));
                                    const isGrammarCourse = item.id && item.id.startsWith('n3_g');
                                    const targetDays = (isKanjiCourse || isGrammarCourse) ? 14 : 30;
                                    const hpOld = getMemoryHP(item.oldInterval, targetDays, isGrammarCourse);
                                    const hpNew = getMemoryHP(item.newInterval, targetDays, isGrammarCourse);
                                    return (
                                        <div key={i} style={{ marginBottom: '15px', textAlign: 'left' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                                                <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', paddingRight: '10px', flex: 1 }}>
                                                    <span style={{ fontSize: '0.9em', fontWeight: '800', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        {item.text}
                                                    </span>
                                                    {item.subText && (
                                                        <span style={{ fontSize: '0.75em', fontWeight: '600', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: '2px' }}>
                                                            Q: {item.subText}
                                                        </span>
                                                    )}
                                                </div>
                                                <div style={{ whiteSpace: 'nowrap', fontSize: '0.9em', fontWeight: '800' }}>
                                                    {item.isCorrect ? <span style={{ color: hpNew >= 100 ? '#d4af37' : 'var(--success)', textShadow: hpNew >= 100 ? '0 0 10px rgba(212, 175, 55, 0.3)' : 'none' }}>{hpNew >= 100 ? '👑 MAX' : `+${hpNew - hpOld}%`}</span> : <span style={{ color: 'var(--danger)' }}>{t('forgot')}</span>}
                                                </div>
                                            </div>
                                            <div style={{ width: '100%', height: '8px', background: 'var(--input-bg)', borderRadius: '4px', overflow: 'hidden' }}>
                                                <div style={{ width: `${item.isCorrect ? hpNew : 0}%`, height: '100%', background: hpNew >= 100 ? 'linear-gradient(90deg, #FFDF00, #D4AF37)' : (item.isCorrect ? 'var(--success)' : 'var(--danger)'), transition: 'width 1s cubic-bezier(0.25, 0.8, 0.25, 1)', boxShadow: hpNew >= 100 ? '0 0 10px rgba(255, 223, 0, 0.5)' : 'none' }} />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '30px' }}>
                        {/* Quick Revenge Drawer Button (Task 183) */}
                        {history.filter(h => h.result && !h.result.isCorrect).length > 0 && (() => {
                            const failed = history.filter(h => h.result && !h.result.isCorrect).map(h => h.question);
                            const isJlpt = course?.startsWith('jlpt') || course?.startsWith('n') || String(course).includes('jlpt');

                            return (
                                <button
                                    onClick={() => {
                                        if (isJlpt) {
                                            playHarukaVoice('tap', harukaAffectionLevel);
                                        }
                                        retryQueue.current = [...failed];
                                        const nextQ = retryQueue.current.shift();
                                        setIsRetryQuestion(true);
                                        setQuestion(nextQ);
                                        setSessionProgress(0);
                                        setResult(null);
                                        setAnswer('');
                                        setSessionHistory([]);
                                        setHistory([]);
                                    }}
                                    style={{
                                        padding: '20px', fontSize: '1.2em', borderRadius: '20px', width: '100%',
                                        fontWeight: '950', 
                                        background: isJlpt 
                                            ? 'linear-gradient(135deg, #ff007f, #ff4fac, #c0392b)' 
                                            : 'linear-gradient(135deg, #e74c3c, #c0392b)',
                                        color: '#fff', 
                                        boxShadow: isJlpt 
                                            ? '0 8px 35px rgba(255,0,127,0.4)' 
                                            : '0 8px 35px rgba(231,76,60,0.4)',
                                        border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                                        transition: 'all 0.2s',
                                        letterSpacing: '0.5px'
                                    }}
                                    onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
                                >
                                    {isJlpt 
                                        ? `🔥 ハルカ部長の特別特訓追試を受ける (間違えた ${failed.length} 問に再挑戦)`
                                        : `🔥 クイックリベンジ！間違えた問題 (${failed.length}問) にその場で再挑戦`}
                                </button>
                            );
                        })()}

                        {isFullyMastered && nextCatKey ? (
                            <button className="btn-base btn-success pulse" onClick={() => { setCategory(nextCatKey); navigate('/app', { state: {} }); }} style={{ padding: '20px', fontSize: '1.2em', borderRadius: '20px', width: '100%', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                                ⏩ {uiLang === 'en' ? `Next Level: ${nextCatName}` : `次のレベル: ${nextCatName}`}
                            </button>
                        ) : unlearnedCount > 0 ? (
                            <button className="btn-base btn-primary" onClick={() => { navigate('/app', { state: { forceReview: true, reviewType: 'unlearned' } }); }} style={{ padding: '20px', fontSize: '1.2em', borderRadius: '20px', width: '100%', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                                ✨ {uiLang === 'en' ? 'Learn New Words' : '新しい単語を学ぶ'}
                            </button>
                        ) : learningCount > 0 ? (
                            <button className="btn-base btn-success" onClick={() => { navigate('/app', { state: { forceReview: true, reviewType: 'learning' } }); }} style={{ padding: '20px', fontSize: '1.2em', borderRadius: '20px', width: '100%', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                                🧠 {uiLang === 'en' ? 'Train Learning Items' : '定着トレーニング'}
                            </button>
                        ) : null}

                        {/* Idea 5: Endless Free Drill */}
                        {masteredCount > 0 && (
                            <button className="btn-base btn-danger pulse" onClick={() => { navigate('/app', { state: { forceReview: true, reviewType: 'mix_drill' } }); }} style={{ padding: '20px', fontSize: '1.2em', borderRadius: '20px', width: '100%', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', boxShadow: '0 8px 30px rgba(231, 76, 60, 0.4)' }}>
                                🔥 {uiLang === 'en' ? 'Endless Drill' : '限界突破ドリル（シャッフル）'}
                            </button>
                        )}

                        {course === 'english_conversation' && ['lv1_u1', 'lv1_u2'].includes(category) && (
                            <BookRecommendation equippedCompanion={equippedCompanion} />
                        )}

                        {!isPremium && (
                            <>
                                <div
                                    onClick={() => openUrl('https://amzn.to/4tqtQhV')}
                                    style={{
                                        marginTop: '10px',
                                        display: 'flex', alignItems: 'center', gap: '20px', padding: '24px',
                                        borderRadius: '24px', cursor: 'pointer', flexWrap: 'wrap', justifyContent: 'center',
                                        background: 'linear-gradient(135deg, rgba(255,153,0,0.12) 0%, rgba(255,200,50,0.06) 100%)',
                                        border: '1px solid rgba(255,153,0,0.3)', transition: 'all 0.3s',
                                        boxShadow: '0 8px 30px rgba(255,153,0,0.15)'
                                    }}
                                >
                                    <span style={{ fontSize: '3.5rem', flexShrink: 0 }}>🎧</span>
                                    <div style={{ flex: 1, minWidth: '200px', textAlign: 'left' }}>
                                        <p style={{ margin: 0, fontWeight: '900', fontSize: '1.2rem', color: 'var(--text-primary)' }}>
                                            {course && course.startsWith('jlpt') ? 'Level Up Your Listening Skills' : '通勤中もリスニング力UP'}
                                        </p>
                                        <p style={{ margin: '6px 0 0', fontSize: '0.95rem', color: '#FF9900', fontWeight: '700' }}>
                                            {course && course.startsWith('jlpt') ? 'Try Audible free for 30 days!' : 'Audible 30日間無料体験 — 語学学習に最適！'}
                                        </p>
                                    </div>
                                    <span style={{ background: '#FF9900', color: '#fff', fontWeight: '900', padding: '14px 28px', borderRadius: '16px', fontSize: '1rem', flexShrink: 0, boxShadow: '0 6px 20px rgba(255,153,0,0.35)' }}>
                                        {course && course.startsWith('jlpt') ? 'Free Trial →' : '無料体験 →'}
                                    </span>
                                </div>
                                <div style={{ fontSize: '0.65em', color: 'var(--text-muted)', textAlign: 'center', marginTop: '8px', marginBottom: '15px', letterSpacing: '0.3px', opacity: 0.8 }}>
                                    PR — As an Amazon Associate, Project Eagle earns from qualifying purchases.
                                </div>
                            </>
                        )}

                        <button className="btn-base" onClick={() => setCategory('all')} style={{ padding: '20px', fontSize: '1.2em', borderRadius: '20px', width: '100%', background: 'var(--input-bg)', color: 'var(--text-primary)', border: '2px solid var(--card-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontWeight: '900' }}>
                            ⬅️ {uiLang === 'en' ? 'Return to Courses' : 'コース一覧に戻る'}
                        </button>
                    </div>
                </motion.div>
            </>
        );
    }

    if (isAnalyzing) {
        return (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ width: '100%', maxWidth: '650px', margin: '0 auto', background: 'var(--card-bg)', padding: 'clamp(15px, 4vw, 60px)', borderRadius: 'clamp(18px, 3vw, 40px)', boxShadow: 'var(--shadow-lg)', textAlign: 'center' }}>
                <h2 style={{ fontSize: '3em', marginBottom: '20px' }}>🤖</h2>
                <h3 className="pulse" style={{ fontSize: '1.5em', color: 'var(--primary)', fontWeight: '900', marginBottom: '10px' }}>{uiLang === 'en' ? 'AI is scanning your brain...' : 'AIが脳内データ（学習履歴）をスキャン中...'}</h3>
                <p style={{ fontSize: '1.1em', color: 'var(--text-muted)' }}>{uiLang === 'en' ? 'Extracting your weak points to build the ultimate test...' : '最も苦手な弱点を抽出し、専用のパーソナルテストを構築しています'}</p>
                <div style={{ marginTop: '30px', width: '40px', height: '40px', border: '5px solid var(--border-color)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '30px auto 0 auto' }}></div>
            </motion.div>
        );
    }

    if (!question) {
        if (category === 'mock' && !selectedSubCategory) {
            return (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} style={{ width: '100%', maxWidth: '650px', margin: '0 auto', background: 'var(--card-bg)', padding: 'clamp(15px, 4vw, 50px)', borderRadius: 'clamp(18px, 3vw, 40px)', boxShadow: 'var(--shadow-lg)', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2.5em', fontWeight: '900', color: 'var(--text-primary)', marginBottom: '10px' }}>🔥 {uiLang === 'en' ? 'Mock Exam Setup' : '模擬試験設定'}</h2>
                    <p style={{ fontSize: '1.2em', color: 'var(--text-muted)', fontWeight: '800', marginBottom: '30px' }}>{uiLang === 'en' ? 'Select an exam section to begin.' : '受験する科目を選んでください。'}</p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <button className="btn-base btn-primary" onClick={() => setSelectedSubCategory('vocab')} style={{ padding: '20px', fontSize: '1.2em', borderRadius: '20px' }}>📝 {uiLang === 'en' ? 'Kanji & Vocabulary' : '文字・語彙'}</button>
                        <button className="btn-base btn-success" onClick={() => setSelectedSubCategory('grammar')} style={{ padding: '20px', fontSize: '1.2em', borderRadius: '20px' }}>📖 {uiLang === 'en' ? 'Grammar' : '文法'}</button>
                        <button className="btn-base btn-warning" onClick={() => setSelectedSubCategory('reading')} style={{ padding: '20px', fontSize: '1.2em', borderRadius: '20px', color: '#fff' }}>📄 {uiLang === 'en' ? 'Reading' : '読解'}</button>
                        <button className="btn-base btn-info" onClick={() => setSelectedSubCategory('listening')} style={{ padding: '20px', fontSize: '1.2em', borderRadius: '20px', backgroundColor: '#3498db', color: '#fff', border: 'none' }}>🎧 {uiLang === 'en' ? 'Listening' : '聴解'}</button>
                        <button className="btn-base btn-danger" onClick={() => setSelectedSubCategory('all')} style={{ padding: '20px', fontSize: '1.2em', borderRadius: '20px' }}>🔥 {uiLang === 'en' ? 'Full Exam (Random Mix)' : '総合テスト (ランダムミックス)'}</button>
                        <button className="btn-base btn-outline" onClick={() => setCategory('all')} style={{ padding: '20px', fontSize: '1.2em', borderRadius: '20px', marginTop: '10px' }}>⬅️ {uiLang === 'en' ? 'Back' : '戻る'}</button>
                    </div>
                </motion.div>
            );
        } else if (category === 'mock' && mockEmptyMessage) {
            return (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} style={{ width: '100%', maxWidth: '650px', margin: '0 auto', background: 'var(--card-bg)', padding: 'clamp(15px, 4vw, 50px)', borderRadius: 'clamp(18px, 3vw, 40px)', boxShadow: 'var(--shadow-lg)', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '3em', marginBottom: '20px' }}>🚧</h2>
                    <h3 style={{ fontSize: '1.5em', color: 'var(--warning)', fontWeight: '900', marginBottom: '20px' }}>{mockEmptyMessage}</h3>
                    <button className="btn-base btn-outline" onClick={() => { setSelectedSubCategory(null); setMockEmptyMessage(''); }} style={{ padding: '20px', fontSize: '1.2em', borderRadius: '20px', marginTop: '10px', width: '100%' }}>⬅️ {uiLang === 'en' ? 'Back to Menu' : 'メニューに戻る'}</button>
                </motion.div>
            );
        }
        return (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ width: '100%', maxWidth: '650px', margin: '0 auto', background: 'var(--card-bg)', padding: 'clamp(15px, 4vw, 50px)', borderRadius: 'clamp(18px, 3vw, 40px)', boxShadow: 'var(--shadow-lg)', textAlign: 'center' }}>
                <div style={{ fontSize: '3em', marginBottom: '20px' }}>⏳</div>
                <h3 style={{ color: 'var(--text-primary)', fontWeight: '900', marginBottom: '15px' }}>読み込み中...</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '20px', fontSize: '0.85em' }}>Course: {course} / Category: {category}</p>
                <button className="btn-base btn-primary" onClick={() => fetchQuestion()} style={{ padding: '15px 30px', fontSize: '1.1em', borderRadius: '20px' }}>🔄 再読み込み</button>
            </motion.div>
        );
    }

    if (showMasteryAnimation && sessionProgress >= SESSION_LENGTH && newlyMasteredWords.length > 0) {
        return (
            <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    background: 'rgba(0, 0, 0, 0.9)', zIndex: 9999, display: 'flex', flexDirection: 'column',
                    justifyContent: 'center', alignItems: 'center', color: 'white',
                    overflowY: 'auto', padding: '40px'
                }}
                onClick={() => {
                    setShowMasteryAnimation(false);
                    setNewlyMasteredWords([]);
                    playClearSound();
                    confetti({ particleCount: 400, spread: 100, origin: { y: 0.3 } });
                }}
            >
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle, rgba(212,175,55,0.15) 0%, rgba(0,0,0,0) 70%)', pointerEvents: 'none' }} />

                <motion.h2
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                    style={{ fontSize: '3.5em', color: '#ffd700', textShadow: '0 5px 25px rgba(255, 215, 0, 0.8)', marginBottom: '10px', textAlign: 'center', fontWeight: '900', zIndex: 1 }}
                >
                    {course === 'japanese_kana' ? 'NEW MASTERED KANA!' : 'NEW MASTERED WORDS!'}
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, repeat: Infinity, repeatType: 'reverse', duration: 1 }}
                    style={{ marginBottom: '60px', fontSize: '1.2em', color: '#aaa', fontWeight: 'bold', zIndex: 1 }}
                >
                    タップしてスキップ (Tap to continue)
                </motion.p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px', justifyContent: 'center', maxWidth: '900px', zIndex: 1 }}>
                    {newlyMasteredWords.map((word, i) => (
                        <motion.div
                            key={i}
                            initial={{ scale: 4, opacity: 0, y: -300, rotateX: 60 }}
                            animate={{ scale: 1, opacity: 1, y: 0, rotateX: 0 }}
                            transition={{ delay: 0.5 + (i * 0.4), type: 'spring', stiffness: 200, damping: 12 }}
                            onAnimationComplete={() => {
                                const audio = new Audio('/assets/audio/correct.mp3');
                                audio.playbackRate = 1.3;
                                audio.volume = 0.5;
                                audio.play().catch(e => console.log(e));
                                confetti({ particleCount: 80, spread: 80, origin: { y: 0.5 }, colors: ['#ffd700', '#ffffff', '#e6c200'] });
                            }}
                            style={{
                                background: 'linear-gradient(135deg, #FFDF70 0%, #D4AF37 50%, #B8860B 100%)',
                                padding: '30px 50px',
                                borderRadius: '15px',
                                color: '#3E2723',
                                fontWeight: '900',
                                fontSize: '2.2em',
                                boxShadow: '0px 20px 40px rgba(212, 175, 55, 0.5), inset 0px 5px 15px rgba(255, 255, 255, 0.8), inset 0px -5px 15px rgba(0, 0, 0, 0.3)',
                                border: '4px solid #FFF59D',
                                textShadow: '0 1px 2px rgba(255,255,255,0.4)',
                                transformStyle: 'preserve-3d',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                minWidth: '220px',
                                textAlign: 'center'
                            }}
                        >
                            <span style={{ transform: 'translateZ(20px)' }}>{word.text}</span>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        );
    }

    if (sessionProgress >= SESSION_LENGTH && !result) {
        return (
            <>
                {sessionMilestone && (
                    <MilestoneModal
                        milestone={sessionMilestone}
                        onClose={() => setSessionMilestone(null)}
                        uiLang={uiLang}
                    />
                )}
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="shake" style={{ width: '100%', maxWidth: '650px', background: 'var(--card-bg)', padding: 'clamp(15px, 4vw, 60px) clamp(12px, 3vw, 40px)', borderRadius: 'clamp(18px, 3vw, 40px)', boxShadow: 'var(--shadow-lg)', textAlign: 'center', margin: '0 auto' }}>
                    <h2 style={{ fontSize: '4em', margin: '0 0 10px 0' }}>🌟</h2>
                    <h2 style={{ fontSize: '2.5em', color: 'var(--warning)', fontWeight: '900', marginBottom: '20px' }}>
                        {course === 'toeic_reading' ? (uiLang === 'en' ? 'Mini Result' : '小休止 (Mini Result)') : t('lesson_clear')}
                    </h2>
                    <p style={{ fontSize: '1.2em', color: 'var(--text-muted)', fontWeight: '800', marginBottom: '15px', lineHeight: '1.6' }}>
                        {course === 'toeic_reading'
                            ? (uiLang === 'en' ? `Great job! You've completed ${sessionProgress} questions.` : `お疲れ様です！ ${sessionProgress}問完了しました。`)
                            : I18N.clear_desc[uiLang](sessionProgress)}
                    </p>

                    {/* JLPT: Daily Study Streak */}
                    {course?.startsWith('jlpt') && currentStudyStreak > 0 && (
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: currentStudyStreak >= 7 ? 'linear-gradient(135deg, rgba(255,107,107,0.12), rgba(255,154,0,0.08))' : 'var(--panel-bg)', border: currentStudyStreak >= 7 ? '1px solid rgba(255,107,107,0.3)' : '1px solid var(--card-border)', borderRadius: '30px', padding: '8px 18px', marginBottom: '15px' }}>
                            <span style={{ fontSize: '1.2em' }}>{currentStudyStreak >= 30 ? '🔥🔥🔥' : currentStudyStreak >= 7 ? '🔥🔥' : '🔥'}</span>
                            <span style={{ fontWeight: '900', fontSize: '0.9em', color: currentStudyStreak >= 7 ? '#ff6b6b' : 'var(--text-secondary)' }}>
                                {currentStudyStreak}-Day Streak!{currentStudyStreak >= 30 ? ' Legendary!' : currentStudyStreak >= 7 ? ' Amazing!' : ' Keep it up!'}
                            </span>
                        </div>
                    )}

                    {/* Category Milestone Celebration (JLPT only) */}
                    {course?.startsWith('jlpt') && category !== 'mock' && (() => {
                        const catObj = COURSES[course]?.categories[category];
                        if (!catObj) return null;
                        const pool = catObj.masterPool || catObj.pool;
                        const total = pool.length;
                        if (total === 0) return null;
                        const mastered = masteredWords.filter(mw =>
                            pool.some(q => q.id === mw.id) && mw.nextReview && mw.nextReview > Date.now() && mw.interval >= 30
                        ).length;
                        const pct = Math.round((mastered / total) * 100);
                        const milestoneKey = `jlpt_milestone_${course}_${category}`;
                        const prevMilestone = parseInt(localStorage.getItem(milestoneKey) || '0');
                        let currentMilestone = 0;
                        if (pct >= 100) currentMilestone = 100;
                        else if (pct >= 75) currentMilestone = 75;
                        else if (pct >= 50) currentMilestone = 50;
                        else if (pct >= 25) currentMilestone = 25;

                        if (currentMilestone > prevMilestone && currentMilestone > 0) {
                            localStorage.setItem(milestoneKey, String(currentMilestone));
                            const msgs = {
                                25: { emoji: '🌱', text: 'Getting Started!' },
                                50: { emoji: '🌿', text: 'Halfway There!' },
                                75: { emoji: '🌳', text: 'Almost There!' },
                                100: { emoji: '🏆', text: 'Category Complete!' }
                            };
                            const m = msgs[currentMilestone];
                            return (
                                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ background: 'linear-gradient(135deg, rgba(241,196,15,0.15), rgba(241,196,15,0.05))', border: '2px solid rgba(241,196,15,0.4)', borderRadius: '20px', padding: '18px', marginBottom: '20px', textAlign: 'center' }}>
                                    <p style={{ margin: 0, fontSize: '2em' }}>{m.emoji}</p>
                                    <p style={{ margin: '5px 0 0', fontWeight: '900', fontSize: '1.1em', color: 'var(--warning)' }}>{m.text}</p>
                                    <p style={{ margin: '3px 0 0', fontSize: '0.85em', color: 'var(--text-muted)', fontWeight: '700' }}>{currentMilestone}% of this category mastered ({mastered}/{total})</p>
                                </motion.div>
                            );
                        }
                        return null;
                    })()}

                    {/* Session Score Summary */}
                    {sessionHistory.length > 0 && (() => {
                        const correctCount = sessionHistory.filter(h => h.isCorrect).length;
                        const rate = Math.round((correctCount / sessionHistory.length) * 100);
                        // Calculate best streak
                        let bestStreak = 0, currentStreak = 0;
                        sessionHistory.forEach(h => { if (h.isCorrect) { currentStreak++; bestStreak = Math.max(bestStreak, currentStreak); } else { currentStreak = 0; } });

                        return (
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '20px', background: 'var(--panel-bg)', padding: '18px', borderRadius: '20px' }}>
                                <div style={{ textAlign: 'center' }}>
                                    <p style={{ margin: 0, fontSize: '0.75em', color: 'var(--text-muted)', fontWeight: '700' }}>{course?.startsWith('jlpt') ? 'Correct' : '正答率'}</p>
                                    <p style={{ margin: '4px 0 0 0', fontSize: '1.6em', fontWeight: '900', color: rate >= 80 ? 'var(--success)' : rate >= 50 ? 'var(--warning)' : 'var(--danger)' }}>{rate}%</p>
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <p style={{ margin: 0, fontSize: '0.75em', color: 'var(--text-muted)', fontWeight: '700' }}>{course?.startsWith('jlpt') ? 'Score' : 'スコア'}</p>
                                    <p style={{ margin: '4px 0 0 0', fontSize: '1.6em', fontWeight: '900', color: 'var(--text-primary)' }}>{correctCount}<span style={{ fontSize: '0.5em', color: 'var(--gray)' }}>/{sessionHistory.length}</span></p>
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <p style={{ margin: 0, fontSize: '0.75em', color: 'var(--text-muted)', fontWeight: '700' }}>🔥 {course?.startsWith('jlpt') ? 'Streak' : '連続'}</p>
                                    <p style={{ margin: '4px 0 0 0', fontSize: '1.6em', fontWeight: '900', color: bestStreak >= 5 ? 'var(--warning)' : 'var(--text-primary)' }}>{bestStreak}</p>
                                </div>
                            </div>
                        );
                    })()}

                    {/* TOEIC: Score Estimator Card */}
                    {course === 'toeic_reading' && sessionHistory.length > 0 && (() => {
                        const scoreData = estimateToeicScore(category, sessionHistory);
                        if (!scoreData) return null;
                        const { estimatedScore, accuracy, trend, breakdown, sessions } = scoreData;
                        const grade = getScoreGrade(estimatedScore);
                        const msg = getScoreMessage(estimatedScore);
                        const trendIcon = trend === 'up' ? '📈' : trend === 'down' ? '📉' : '➡️';
                        const gradeColors = { S: '#FFD700', A: '#4ECDC4', B: '#45B7D1', C: '#96CEB4', D: '#A8E6CF', E: '#B8B8B8' };
                        const gradeColor = gradeColors[grade] || '#B8B8B8';
                        return (
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                                style={{
                                    background: 'linear-gradient(135deg, rgba(52,73,94,0.6), rgba(44,62,80,0.8))',
                                    border: `2px solid ${gradeColor}40`,
                                    borderRadius: '24px',
                                    padding: '24px',
                                    marginBottom: '20px',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    boxShadow: `0 8px 32px ${gradeColor}20`
                                }}
                            >
                                {/* Shimmer overlay */}
                                <div style={{
                                    position: 'absolute', top: 0, left: '-100%', width: '200%', height: '100%',
                                    background: `linear-gradient(90deg, transparent, ${gradeColor}08, transparent)`,
                                    animation: 'toeicShimmer 3s ease-in-out infinite'
                                }} />
                                <style>{`@keyframes toeicShimmer { 0% { transform: translateX(-50%); } 100% { transform: translateX(50%); } }`}</style>

                                {/* Header */}
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', position: 'relative' }}>
                                    <div>
                                        <p style={{ margin: 0, fontSize: '0.75em', color: 'var(--text-muted)', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase' }}>📊 推定TOEICスコア</p>
                                        <p style={{ margin: '2px 0 0', fontSize: '0.65em', color: 'var(--text-muted)', fontWeight: '600' }}>{sessions > 1 ? `${sessions}セッションの累積データ` : '初回セッション'}</p>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <span style={{ fontSize: '1.2em' }}>{trendIcon}</span>
                                    </div>
                                </div>

                                {/* Score Display */}
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '16px' }}>
                                    <div style={{
                                        width: '56px', height: '56px',
                                        borderRadius: '50%',
                                        background: `linear-gradient(135deg, ${gradeColor}, ${gradeColor}99)`,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        boxShadow: `0 0 20px ${gradeColor}40`,
                                        fontSize: '1.6em', fontWeight: '900', color: '#1a1a2e'
                                    }}>
                                        {grade}
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <p style={{
                                            margin: 0,
                                            fontSize: '2.8em',
                                            fontWeight: '900',
                                            color: gradeColor,
                                            lineHeight: 1,
                                            textShadow: `0 0 20px ${gradeColor}40`
                                        }}>
                                            {estimatedScore}
                                        </p>
                                        <p style={{ margin: '2px 0 0', fontSize: '0.7em', color: 'var(--text-muted)', fontWeight: '700' }}>/ 495点 (Reading)</p>
                                    </div>
                                    <div style={{ fontSize: '2.2em' }}>{msg.emoji}</div>
                                </div>

                                {/* Message */}
                                <p style={{
                                    margin: '0 0 14px',
                                    textAlign: 'center',
                                    fontSize: '0.9em',
                                    fontWeight: '800',
                                    color: gradeColor
                                }}>
                                    {msg.message}
                                </p>

                                {/* Level Breakdown */}
                                {Object.keys(breakdown).length > 0 && (
                                    <div style={{
                                        background: 'rgba(0,0,0,0.2)',
                                        borderRadius: '14px',
                                        padding: '12px',
                                        display: 'flex',
                                        gap: '8px',
                                        justifyContent: 'center',
                                        flexWrap: 'wrap'
                                    }}>
                                        {Object.entries(breakdown).sort(([a], [b]) => a - b).map(([lvl, data]) => (
                                            <div key={lvl} style={{
                                                textAlign: 'center',
                                                padding: '6px 12px',
                                                background: parseInt(lvl) === scoreData.level ? `${gradeColor}20` : 'transparent',
                                                borderRadius: '10px',
                                                border: parseInt(lvl) === scoreData.level ? `1px solid ${gradeColor}40` : '1px solid transparent',
                                                minWidth: '60px'
                                            }}>
                                                <p style={{ margin: 0, fontSize: '0.65em', color: 'var(--text-muted)', fontWeight: '700' }}>{lvl}点</p>
                                                <p style={{
                                                    margin: '2px 0 0',
                                                    fontSize: '1.1em',
                                                    fontWeight: '900',
                                                    color: data.accuracy >= 80 ? 'var(--success)' : data.accuracy >= 50 ? 'var(--warning)' : 'var(--danger)'
                                                }}>{data.accuracy}%</p>
                                                <p style={{ margin: 0, fontSize: '0.55em', color: 'var(--text-muted)', fontWeight: '600' }}>{data.sessions}回</p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </motion.div>
                        );
                    })()}

                    {/* JLPT: Session Timer & Export */}
                    {course?.startsWith('jlpt') && sessionHistory.length > 0 && (
                        <>
                            {(() => {
                        const elapsed = sessionStartTime.current ? Math.round((Date.now() - sessionStartTime.current) / 1000) : 0;
                        const mins = Math.floor(elapsed / 60);
                        const secs = elapsed % 60;
                        const correctCount = sessionHistory.filter(h => h.isCorrect).length;
                        const rate = Math.round((correctCount / sessionHistory.length) * 100);
                        return (
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '15px', flexWrap: 'wrap' }}>
                                {elapsed > 0 && (
                                    <div style={{ background: 'var(--panel-bg)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '6px 14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <span style={{ fontSize: '0.9em' }}>⏱️</span>
                                        <span style={{ fontWeight: '800', fontSize: '0.85em', color: 'var(--text-secondary)' }}>{mins}m {secs < 10 ? '0' : ''}{secs}s</span>
                                    </div>
                                )}
                                <button onClick={() => {
                                    const date = new Date().toLocaleDateString('en-CA');
                                    const wrong = sessionHistory.filter(h => !h.isCorrect);
                                    const bkCount = bookmarkedQuestions.length;
                                    let report = `📊 ${course.toUpperCase()} Session Report\nDate: ${date}\nScore: ${correctCount}/${sessionHistory.length} (${rate}%)\nTime: ${mins}m ${secs}s\n`;
                                    if (wrong.length > 0) { report += `\n❌ Mistakes:\n`; wrong.forEach(w => { report += `- ${w.text || w.id}\n`; }); }
                                    if (bkCount > 0) report += `\n⭐ Bookmarked: ${bkCount} questions\n`;
                                    navigator.clipboard.writeText(report);
                                    const btn = document.getElementById('jlpt-export-btn');
                                    if (btn) { btn.textContent = '✅ Copied!'; setTimeout(() => { btn.textContent = '📋 Copy Report'; }, 2000); }
                                }} id="jlpt-export-btn" style={{ background: 'var(--panel-bg)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '6px 14px', cursor: 'pointer', fontWeight: '800', fontSize: '0.85em', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    📋 Copy Report
                                </button>
                                <button onClick={() => {
                                    const courseName = COURSES[course]?.name?.[uiLang] || course;
                                    const tweet = `🦅 Project Eagleで学習！\n\n📊 スコア: ${correctCount}/${sessionHistory.length} (${rate}%)\n⏱️ 時間: ${mins}m ${secs}s\n📚 コース: ${courseName}\n${currentStudyStreak > 0 ? `🔥 ${currentStudyStreak}日連続学習中！\n` : ''}\n#ProjectEagle #日本語学習 #JLPT\nhttps://soya-eagle-online.web.app`;
                                    openUrl(`https://twitter.com/intent/tweet?text=${encodeURIComponent(tweet)}`);
                                }} style={{ background: 'var(--panel-bg)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '6px 14px', cursor: 'pointer', fontWeight: '800', fontSize: '0.85em', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    𝕏 シェア
                                </button>
                                <button onClick={() => {
                                    const courseName = COURSES[course]?.name?.[uiLang] || course;
                                    const text = `🦅 Project Eagleで学習中！ スコア: ${correctCount}/${sessionHistory.length} (${rate}%) ${currentStudyStreak > 0 ? `| 🔥${currentStudyStreak}日連続` : ''}`;
                                    if (navigator.share) {
                                        navigator.share({ title: 'Project Eagle 学習結果', text, url: 'https://soya-eagle-online.web.app' }).catch(() => { });
                                    } else {
                                        navigator.clipboard.writeText(`${text}\nhttps://soya-eagle-online.web.app`);
                                        const btn = document.getElementById('share-native-btn');
                                        if (btn) { btn.textContent = '✅ Copied!'; setTimeout(() => { btn.textContent = '📤 共有'; }, 2000); }
                                    }
                                }} id="share-native-btn" style={{ background: 'var(--panel-bg)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '6px 14px', cursor: 'pointer', fontWeight: '800', fontSize: '0.85em', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    📤 共有
                                </button>
                            </div>
                        );
                            })()}
                            <button
                                onClick={handleShareChallenge}
                                id="jlpt-challenge-friend-btn"
                                className="btn-base"
                                style={{
                                    background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                                    color: '#fff',
                                    fontWeight: '900',
                                    fontSize: '1.05em',
                                    padding: '14px 24px',
                                    borderRadius: '16px',
                                    border: 'none',
                                    boxShadow: '0 6px 20px rgba(245, 158, 11, 0.3)',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '8px',
                                    width: '100%',
                                    marginTop: '10px',
                                    marginBottom: '20px',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                {challengeCopied ? '✅ Copied!' : '⚔️ 友だちに挑戦状を送る (Challenge a Friend)'}
                            </button>
                        </>
                    )}

                    {/* Weak Category Suggestion (JLPT only) */}
                    {course?.startsWith('jlpt') && sessionHistory.length >= 3 && (() => {
                        // Group by question type to find weakest area
                        const typeMap = {};
                        sessionHistory.forEach(h => {
                            const type = h.type || 'other';
                            if (!typeMap[type]) typeMap[type] = { correct: 0, total: 0 };
                            typeMap[type].total++;
                            if (h.isCorrect) typeMap[type].correct++;
                        });
                        const weakest = Object.entries(typeMap)
                            .filter(([, s]) => s.total >= 2)
                            .map(([type, s]) => ({ type, rate: Math.round((s.correct / s.total) * 100), ...s }))
                            .sort((a, b) => a.rate - b.rate)[0];

                        if (!weakest || weakest.rate >= 80) return null;

                        const typeLabels = {
                            grammar: 'Grammar', kanji: 'Kanji', kanji_reading: 'Kanji Reading',
                            grammar_distinction: 'Grammar Distinction', particle: 'Particles',
                            vocabulary: 'Vocabulary', reading: 'Reading', listening: 'Listening',
                            syntax: 'Sentence Structure', counter: 'Counters', other: 'General'
                        };
                        const label = typeLabels[weakest.type] || weakest.type;

                        return (
                            <div style={{ background: 'linear-gradient(135deg, rgba(231,76,60,0.08), rgba(231,76,60,0.02))', border: '1px solid rgba(231,76,60,0.2)', borderRadius: '15px', padding: '14px 18px', marginBottom: '20px', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <span style={{ fontSize: '1.8em' }}>💡</span>
                                <div>
                                    <p style={{ margin: 0, fontWeight: '900', fontSize: '0.9em', color: 'var(--text-primary)' }}>
                                        Weak spot: {label} ({weakest.rate}%)
                                    </p>
                                    <p style={{ margin: '3px 0 0 0', fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: '600' }}>
                                        {weakest.correct}/{weakest.total} correct — keep practicing this area!
                                    </p>
                                </div>
                            </div>
                        );
                    })()}

                    {sessionHistory.length > 0 && (
                        <div style={{ marginTop: '30px', marginBottom: '40px', background: 'var(--panel-bg)', padding: '25px', borderRadius: '25px', boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.03)' }}>
                            <h3 style={{ color: 'var(--text-primary)', fontWeight: '900', margin: '0 0 15px 0', fontSize: '1.2em' }}>{t('memory_recovery')}</h3>
                            <div className="memory-scroll" style={{ maxHeight: '200px', overflowY: 'auto', paddingRight: '10px' }}>
                                {sessionHistory.map((item, i) => {
                                    const isKanjiCourse = (category && category.includes('kanji_'));
                                    const isGrammarCourse = item.id && item.id.startsWith('n3_g');
                                    const targetDays = (isKanjiCourse || isGrammarCourse) ? 14 : 30;
                                    const hpOld = getMemoryHP(item.oldInterval, targetDays, isGrammarCourse);
                                    const hpNew = getMemoryHP(item.newInterval, targetDays, isGrammarCourse);
                                    return (
                                        <div key={i} style={{ marginBottom: '15px', textAlign: 'left' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                                                <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', paddingRight: '10px', flex: 1 }}>
                                                    <span style={{ fontSize: '0.9em', fontWeight: '800', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        {item.text}
                                                    </span>
                                                    {item.subText && (
                                                        <span style={{ fontSize: '0.75em', fontWeight: '600', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: '2px' }}>
                                                            Q: {item.subText}
                                                        </span>
                                                    )}
                                                </div>
                                                <div style={{ whiteSpace: 'nowrap', fontSize: '0.9em', fontWeight: '800' }}>
                                                    {item.isFastTrack && hpNew < 100 && <span style={{ marginRight: '5px', fontSize: '1.2em' }} title="Fast-Track Master!">👑</span>}
                                                    {item.isCorrect ? <span style={{ color: hpNew >= 100 ? '#d4af37' : 'var(--success)', textShadow: hpNew >= 100 ? '0 0 10px rgba(212, 175, 55, 0.3)' : 'none' }}>{hpNew >= 100 ? '👑 MAX' : `+${hpNew - hpOld}%`}</span> : <span style={{ color: 'var(--danger)' }}>{t('forgot')}</span>}
                                                </div>
                                            </div>
                                            <div style={{ width: '100%', height: '10px', background: 'var(--card-border)', borderRadius: '5px', position: 'relative' }}>
                                                {item.isCorrect ? (
                                                    hpNew >= 100 ? (
                                                        <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `100%`, background: 'linear-gradient(90deg, #FFDF00, #D4AF37)', borderRadius: '5px', boxShadow: '0 0 10px rgba(255, 223, 0, 0.5)' }}></div>
                                                    ) : (
                                                        <>
                                                            <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${hpOld}%`, background: 'rgba(46, 204, 113, 0.25)', borderRadius: '5px' }}></div>
                                                            <div style={{ position: 'absolute', left: `${hpOld}%`, top: 0, height: '100%', width: `${hpNew - hpOld}%`, background: 'var(--success)', borderRadius: '0 5px 5px 0' }}></div>
                                                        </>
                                                    )
                                                ) : (
                                                    <>
                                                        <style>{`@keyframes shrink_${item.id} { 0% { width: ${hpOld}%; background: rgba(46, 204, 113, 0.25);} 100% { width: 10%; background: var(--danger);} }`}</style>
                                                        <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', borderRadius: '5px', animation: `shrink_${item.id} 1s cubic-bezier(0.22, 1, 0.36, 1) forwards 0.5s`, width: `${hpOld}%` }}></div>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexDirection: 'column' }}>
                        {course === 'english_conversation' && ['lv1_u1', 'lv1_u2'].includes(category) && (
                            <BookRecommendation equippedCompanion={equippedCompanion} />
                        )}
                        {course === 'toeic_reading' && (
                            <BookRecommendation equippedCompanion={equippedCompanion} course={course} category={category} />
                        )}
                        {!isPremium && (
                            <>
                                <div style={{ background: 'var(--panel-bg)', border: '2px solid #FF9900', borderRadius: '20px', padding: '20px', marginTop: '10px', boxShadow: '0 4px 15px rgba(255,153,0,0.2)' }}>
                                    <p style={{ fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: 'bold', margin: '0 0 10px 0', textAlign: 'left' }}>Sponsored [PR]</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
                                        <div style={{ fontSize: '3em' }}>🎧</div>
                                        <div style={{ flex: 1, textAlign: 'left', minWidth: '150px' }}>
                                            <h4 style={{ margin: 0, fontSize: '1.2em', color: 'var(--text-primary)', fontWeight: '900' }}>{(course.startsWith('jlpt') || course === 'kana' || course === 'kanji') ? 'Train Your Japanese Ear' : (course.startsWith('eiken') ? '英検リスニング対策に！' : 'リスニング力も鍛えよう')}</h4>
                                            <p style={{ margin: '5px 0 0 0', fontSize: '0.9em', color: 'var(--text-secondary)', fontWeight: 'bold' }}>{(course.startsWith('jlpt') || course === 'kana' || course === 'kanji') ? 'Master spoken Japanese with Audible during your commute!' : (course.startsWith('eiken') ? 'Audibleの英語音声で耳を慣らして合格を掴もう！' : '通勤中にAudibleでオーディオブックを聴こう！')}</p>
                                        </div>
                                        <a
                                            href={(course.startsWith('jlpt') || course === 'kana' || course === 'kanji') ? "https://amzn.to/4tqtQhV" : (course.startsWith('eiken') ? "https://www.amazon.co.jp/hz/audible/mlp?ie=UTF8&_encoding=UTF8&ASIN=B077S36G2Z&linkCode=ll2&tag=soyanogami-22&linkId=a60517895ce72c5e63c654a559318bcc&ref_=as_li_ss_tl" : "https://www.amazon.co.jp/hz/audible/mlp?ie=UTF8&_encoding=UTF8&ASIN=B077S36G2Z&linkCode=ll2&tag=soyanogami-22&linkId=a60517895ce72c5e63c654a559318bcc&ref_=as_li_ss_tl")}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-base pulse"
                                            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', background: '#FF9900', color: '#fff', fontWeight: '900', padding: '12px 20px', borderRadius: '15px', border: 'none', boxShadow: '0 4px 10px rgba(255,153,0,0.4)', minWidth: '120px' }}
                                        >
                                            Free Trial
                                        </a>
                                    </div>
                                </div>
                                <div style={{ fontSize: '0.65em', color: 'var(--text-muted)', textAlign: 'center', marginTop: '8px', marginBottom: '15px', letterSpacing: '0.3px', opacity: 0.8 }}>
                                    As an Amazon Associate, Soya Project Eagle earns from qualifying purchases.
                                </div>
                            </>
                        )}
                        {/* JLPT: Review Mistakes Button */}
                        {course?.startsWith('jlpt') && sessionHistory.filter(h => !h.isCorrect).length > 0 && (
                            <button className="btn-base" onClick={() => {
                                const wrongIds = sessionHistory.filter(h => !h.isCorrect).map(h => h.id);
                                const pool = COURSES[course]?.categories[category]?.pool || [];
                                const wrongQs = pool.filter(q => wrongIds.includes(q.id));
                                if (wrongQs.length > 0) {
                                    retryQueue.current = wrongQs.map(q => ({ ...q, _isRetry: true }));
                                    setSessionProgress(0); setSessionHistory([]); setHistory([]); setHistoryIndex(-1);
                                    stateStash.current = null; setIsRetryQuestion(true);
                                    const firstQ = retryQueue.current.shift();
                                    const choices = generateChoicesHelper(firstQ, pool);
                                    setCurrentChoices(choices);
                                    setQuestion(firstQ);
                                    setSessionProgress(1);
                                }
                            }} style={{ padding: '20px', fontSize: '1.2em', background: 'var(--danger)', color: '#fff', width: '100%' }}>
                                ❌ {`Review Mistakes (${sessionHistory.filter(h => !h.isCorrect).length})`}
                            </button>
                        )}
                        {/* JLPT: Bookmark Review Button */}
                        {course?.startsWith('jlpt') && (() => {
                            const pool = COURSES[course]?.categories[category]?.pool || [];
                            const bmQs = pool.filter(q => bookmarkedQuestions.includes(q.id));
                            if (bmQs.length === 0) return null;
                            return (
                                <button className="btn-base" onClick={() => {
                                    retryQueue.current = bmQs.slice(1).map(q => ({ ...q, _isRetry: true }));
                                    setSessionProgress(0); setSessionHistory([]); setHistory([]); setHistoryIndex(-1);
                                    stateStash.current = null; setIsRetryQuestion(true);
                                    const firstQ = bmQs[0];
                                    const choices = generateChoicesHelper(firstQ, pool);
                                    setCurrentChoices(choices);
                                    setQuestion(firstQ);
                                    setSessionProgress(1);
                                }} style={{ padding: '20px', fontSize: '1.2em', background: 'linear-gradient(135deg, #f1c40f, #f39c12)', color: '#fff', width: '100%', fontWeight: '900' }}>
                                    ⭐ Review Bookmarked ({bmQs.length})
                                </button>
                            );
                        })()}
                        {/* JLPT: Session Extension Prompt */}
                        {course?.startsWith('jlpt') && !sessionExtended && sessionHistory.length > 0 && Math.round((sessionHistory.filter(h => h.isCorrect).length / sessionHistory.length) * 100) >= 80 && (
                            <button className="btn-base" onClick={() => { setSessionExtended(true); setHistory(prev => [...prev, { question, answer, result, hintText, customAiResponse, inputMode, currentChoices, timeLeft, isTimeUp }]); fetchQuestion(); }} style={{ padding: '20px', fontSize: '1.2em', background: 'linear-gradient(135deg, #f39c12, #e67e22)', color: '#fff', width: '100%', fontWeight: '900' }}>
                                🔥 You're on fire! Keep going? (+5 more)
                            </button>
                        )}

                        {/* TOEIC: Level-Up Recommendation */}
                        {course === 'toeic_reading' && sessionHistory.length > 0 && (() => {
                            const correctCount = sessionHistory.filter(h => h.isCorrect).length;
                            const rate = Math.round((correctCount / sessionHistory.length) * 100);
                            const storageKey = `toeic_levelup_${category}`;

                            // Update consecutive streak
                            let streak = 0;
                            try {
                                const prev = parseInt(localStorage.getItem(storageKey) || '0');
                                streak = rate >= 80 ? prev + 1 : 0;
                                localStorage.setItem(storageKey, String(streak));
                            } catch { }

                            // Determine next level category
                            const levelMatch = category?.match(/level_(\d+)_(p\d)/);
                            if (!levelMatch) return null;
                            const currentLevel = parseInt(levelMatch[1]);
                            const part = levelMatch[2];
                            const levelOrder = [500, 600, 700, 800, 900];
                            const currentIdx = levelOrder.indexOf(currentLevel);
                            const nextLevel = currentIdx >= 0 && currentIdx < levelOrder.length - 1 ? levelOrder[currentIdx + 1] : null;
                            const nextCategoryKey = nextLevel ? `level_${nextLevel}_${part}` : null;
                            const nextCategoryExists = nextCategoryKey && COURSES.toeic_reading?.categories?.[nextCategoryKey];

                            const levelEmojis = { 500: '🥚', 600: '🐣', 700: '🐥', 800: '🦉', 900: '🦅' };
                            const nextEmoji = nextLevel ? (levelEmojis[nextLevel] || '🦅') : '';

                            // Show level-up if 3+ consecutive 80%+ sessions AND next level exists
                            if (streak >= 3 && nextCategoryExists) {
                                // Fire confetti on first render
                                try {
                                    confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 }, colors: ['#FFD700', '#4ECDC4', '#FF6B6B'] });
                                } catch { }

                                return (
                                    <motion.div
                                        initial={{ scale: 0.8, opacity: 0, y: 20 }}
                                        animate={{ scale: 1, opacity: 1, y: 0 }}
                                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                                        style={{
                                            background: 'linear-gradient(135deg, rgba(78,205,196,0.15), rgba(255,215,0,0.1))',
                                            border: '2px solid rgba(78,205,196,0.4)',
                                            borderRadius: '24px',
                                            padding: '24px',
                                            textAlign: 'center',
                                            position: 'relative',
                                            overflow: 'hidden'
                                        }}
                                    >
                                        {/* Animated border glow */}
                                        <style>{`@keyframes toeicLevelGlow { 0%,100% { box-shadow: 0 0 20px rgba(78,205,196,0.3); } 50% { box-shadow: 0 0 40px rgba(255,215,0,0.4); } }`}</style>
                                        <div style={{ animation: 'toeicLevelGlow 2s ease-in-out infinite', borderRadius: '24px', position: 'absolute', inset: 0, pointerEvents: 'none' }} />

                                        <p style={{ margin: 0, fontSize: '2.5em' }}>{nextEmoji}</p>
                                        <h3 style={{ margin: '8px 0 4px', fontSize: '1.3em', fontWeight: '900', color: '#4ECDC4' }}>
                                            🎉 レベルアップの準備完了！
                                        </h3>
                                        <p style={{ margin: '0 0 6px', fontSize: '0.85em', color: 'var(--text-secondary)', fontWeight: '700' }}>
                                            {currentLevel}点レベルで<strong style={{ color: 'var(--success)' }}>正答率80%以上を{streak}回連続</strong>達成！
                                        </p>
                                        <p style={{ margin: '0 0 16px', fontSize: '0.9em', color: 'var(--text-primary)', fontWeight: '800' }}>
                                            {nextLevel}点レベルに挑戦しませんか？
                                        </p>

                                        <div style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
                                            <button
                                                className="btn-base"
                                                onClick={() => {
                                                    localStorage.setItem(storageKey, '0'); // Reset streak
                                                    setCategory(nextCategoryKey);
                                                    setSessionProgress(0); setSessionHistory([]); setHistory([]); setHistoryIndex(-1);
                                                    stateStash.current = null; setQuestion(null); retryQueue.current = [];
                                                    setIsRetryQuestion(false); setSessionExtended(false); sessionStartTime.current = null;
                                                }}
                                                style={{
                                                    padding: '16px',
                                                    fontSize: '1.15em',
                                                    background: 'linear-gradient(135deg, #4ECDC4, #44B8A8)',
                                                    color: '#fff',
                                                    width: '100%',
                                                    fontWeight: '900',
                                                    borderRadius: '16px',
                                                    border: 'none',
                                                    boxShadow: '0 4px 15px rgba(78,205,196,0.4)',
                                                    cursor: 'pointer'
                                                }}
                                            >
                                                {nextEmoji} {nextLevel}点レベルへGO！
                                            </button>
                                            <button
                                                className="btn-base"
                                                onClick={() => { localStorage.setItem(storageKey, '0'); }}
                                                style={{
                                                    padding: '10px',
                                                    fontSize: '0.85em',
                                                    background: 'transparent',
                                                    color: 'var(--text-muted)',
                                                    width: '100%',
                                                    fontWeight: '700',
                                                    border: '1px solid var(--card-border)',
                                                    borderRadius: '12px',
                                                    cursor: 'pointer'
                                                }}
                                            >
                                                もう少し{currentLevel}点レベルを続ける
                                            </button>
                                        </div>
                                    </motion.div>
                                );
                            }

                            // Show progress toward level-up (1-2 consecutive)
                            if (rate >= 80 && streak > 0 && streak < 3 && nextCategoryExists) {
                                return (
                                    <div style={{
                                        background: 'var(--panel-bg)',
                                        border: '1px solid var(--card-border)',
                                        borderRadius: '16px',
                                        padding: '14px 18px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px'
                                    }}>
                                        <div style={{ fontSize: '1.6em' }}>🔥</div>
                                        <div style={{ flex: 1 }}>
                                            <p style={{ margin: 0, fontSize: '0.85em', fontWeight: '800', color: 'var(--text-primary)' }}>
                                                レベルアップまであと{3 - streak}回！
                                            </p>
                                            <p style={{ margin: '2px 0 0', fontSize: '0.7em', color: 'var(--text-muted)', fontWeight: '600' }}>
                                                80%以上を{3 - streak}回連続で達成すると{nextLevel}点レベルが解放されます
                                            </p>
                                        </div>
                                        <div style={{ display: 'flex', gap: '4px' }}>
                                            {[1, 2, 3].map(i => (
                                                <div key={i} style={{
                                                    width: '12px', height: '12px',
                                                    borderRadius: '50%',
                                                    background: i <= streak ? 'var(--success)' : 'var(--card-border)',
                                                    transition: 'background 0.3s'
                                                }} />
                                            ))}
                                        </div>
                                    </div>
                                );
                            }

                            return null;
                        })()}

                        {/* Share Session Result (Visual Roast Card) */}
                        {sessionHistory.length > 0 && (() => {
                            const elapsedSec = sessionStartTime.current ? Math.round((Date.now() - sessionStartTime.current) / 1000) : 0;
                            const correctCount = sessionHistory.filter(h => h.isCorrect).length;
                            const rate = Math.round((correctCount / sessionHistory.length) * 100);
                            const courseNameStr = COURSES[course]?.name?.[uiLang] || course;
                            const shareStats = { accuracy: rate, speed: elapsedSec, streak: currentStudyStreak || 0 };

                            const isJlpt = course?.startsWith('jlpt') || course?.startsWith('n') || String(course).includes('jlpt');

                            if (isJlpt) {
                                return (
                                    <HarukaShareAction
                                        stats={shareStats}
                                        courseName={courseNameStr}
                                        displayName={displayName}
                                        harukaRole={harukaRole}
                                        harukaAffectionLevel={harukaAffectionLevel}
                                        uiLang={uiLang}
                                        user={user}
                                    />
                                );
                            }

                            return (
                                <ShareAction
                                    stats={shareStats}
                                    courseName={courseNameStr}
                                    displayName={displayName}
                                    uiLang={uiLang}
                                    user={user}
                                />
                            );
                        })()}
                        {/* Session Goal Selector for Next Round */}
                        {!isPart7 && !isListening && (
                            <div style={{ marginBottom: '15px' }}>
                                <p style={{ textAlign: 'center', fontSize: '0.85em', fontWeight: '800', color: 'var(--text-muted)', margin: '0 0 10px' }}>
                                    {uiLang === 'en' ? 'Next session length:' : '次のセッション:'}
                                </p>
                                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                                    {[5, 10, 20].map(n => (
                                        <button
                                            key={n}
                                            className="btn-base"
                                            onClick={() => {
                                                setCustomSessionLength(n);
                                                setSessionProgress(0); setSessionHistory([]); setHistory([]); setHistoryIndex(-1);
                                                stateStash.current = null; setQuestion(null); retryQueue.current = [];
                                                setIsRetryQuestion(false); setSessionExtended(false); sessionStartTime.current = null;
                                                fetchQuestion();
                                            }}
                                            style={{
                                                padding: '16px 0', fontSize: '1.1em', fontWeight: '900', flex: 1,
                                                background: n === 5
                                                    ? 'linear-gradient(135deg, #2ecc71, #27ae60)'
                                                    : n === 10
                                                        ? 'linear-gradient(135deg, #3498db, #2980b9)'
                                                        : 'linear-gradient(135deg, #9b59b6, #8e44ad)',
                                                color: '#fff', border: 'none', borderRadius: '16px',
                                                boxShadow: n === 5 ? '0 4px 12px rgba(46,204,113,0.3)' : n === 10 ? '0 4px 12px rgba(52,152,219,0.3)' : '0 4px 12px rgba(155,89,182,0.3)',
                                            }}
                                        >
                                            {n === 5 ? '⚡' : n === 10 ? '📚' : '🔥'} {n}{uiLang === 'en' ? 'Q' : '問'}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                        {sessionHistory.length > 0 && (
                            <button
                                onClick={handleShareChallenge}
                                id="general-challenge-friend-btn"
                                className="btn-base"
                                style={{
                                    background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                                    color: '#fff',
                                    fontWeight: '900',
                                    fontSize: '1.1em',
                                    padding: '16px 24px',
                                    borderRadius: '16px',
                                    border: 'none',
                                    boxShadow: '0 6px 20px rgba(245, 158, 11, 0.3)',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '8px',
                                    width: '100%',
                                    transition: 'all 0.3s ease',
                                    marginBottom: '5px'
                                }}
                            >
                                {challengeCopied ? '✅ Copied!' : '⚔️ 友だちに挑戦状を送る (Challenge a Friend)'}
                            </button>
                        )}
                        <button className="btn-base btn-success" onClick={() => { setCustomSessionLength(null); setSessionProgress(0); setSessionHistory([]); setHistory([]); setHistoryIndex(-1); stateStash.current = null; setQuestion(null); setSelectedStoryId(null); retryQueue.current = []; setIsRetryQuestion(false); setSessionExtended(false); sessionStartTime.current = null; fetchQuestion(); }} style={{ padding: '20px', fontSize: '1.2em' }}>{t('next_lesson')}</button>
                    </div>
                </motion.div>
            </>
        );
    }

    const isQuickReply = question?.id?.includes('Quick_Reply');

    // 🎧 【Heuristic Audio Hijack】: スクリプト（台本）が「（音声）」で始まっている場合、ネイティブオーディオUIへと強制ルーティングするフラグ
    const rawJapaneseText = question?.japanese || question?.hiragana || question?.kanji || question?.passage || "";
    const isNativeAudioForceMode = typeof rawJapaneseText === 'string' && (rawJapaneseText.startsWith('（音声）') || rawJapaneseText.startsWith('(音声)'));

    let totalItems = 0;
    let masteredCount = 0;
    let progressPercentage = 0;
    if (course && COURSES[course] && COURSES[course].categories?.[category] && category !== 'mock') {
        const catObj = COURSES[course].categories[category];
        const activePool = catObj.masterPool || catObj.pool || [];
        totalItems = activePool.length;
        masteredCount = masteredWords.filter(mw => {
            const isMatch = activePool.some(q => q.id === mw.id);
            if (!isMatch) return false;
            if (course === 'japanese_kana') {
                return (mw.interval || 0) >= 1;
            } else {
                return mw.nextReview && mw.nextReview > Date.now() && (mw.interval || 0) >= 30;
            }
        }).length;
        progressPercentage = totalItems > 0 ? Math.round((masteredCount / totalItems) * 100) : 0;
    }

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} style={{ width: '100%', maxWidth: '650px', margin: '0 auto' }}>
            <ErrorBoundary onBypass={() => fetchQuestion()}>

                {/* Founding Member Campaign Banner */}
                {!(isPremium || isPremiumForever) && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                        style={{ 
                            marginBottom: '20px', 
                            padding: '18px 24px', 
                            borderRadius: '24px', 
                            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', 
                            border: '2px solid #e67e22', 
                            color: '#ffffff', 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '15px', 
                            boxShadow: '0 12px 35px rgba(0,0,0,0.25), inset 0 0 15px rgba(230,126,34,0.05)', 
                            flexWrap: 'wrap', 
                            position: 'relative', 
                            overflow: 'hidden',
                            textAlign: 'left'
                        }}
                    >
                        <div style={{ position: 'absolute', right: '-15px', top: '-15px', opacity: 0.08, fontSize: '6rem', pointerEvents: 'none', color: '#e67e22', userSelect: 'none' }}>🌻</div>
                        <span style={{ fontSize: '2rem', zIndex: 1 }}>🌻</span>
                        <div style={{ flex: 1, minWidth: '150px', zIndex: 1 }}>
                            <p style={{ margin: 0, fontWeight: '950', fontSize: '1.1rem', color: '#ffffff', letterSpacing: '-0.3px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                {uiLang === 'en' ? 'Lifetime VIP Summer Sale (100 Limited)' : 'サマーセール永久VIPライフタイム会員権（限定100名）'} 
                            </p>
                            <p style={{ margin: '4px 0 0', fontSize: '0.85rem', color: '#abb2c4', lineHeight: 1.4, fontWeight: '700' }}>
                                {uiLang === 'en' 
                                    ? "Pay once, learn forever! Get Lifetime Access for $99.99 before we switch to monthly subscriptions." 
                                    : "一度きりの支払いで追加費用なし！サマーセール限定で永久使い放題のライフタイムVIP権を $99.99 で特別販売中！"}
                            </p>
                        </div>
                        <button disabled={checkoutLoading} onClick={() => {
                            if (!user) {
                                alert('Please login first');
                                return;
                            }
                            setCheckoutLoading(true);
                            const targetPriceId = process.env.REACT_APP_STRIPE_PRICE_VIP_SUMMER || 'price_1TdAofGr9dTblI83ndvUPEie';
                            fetch('https://createstripecheckoutsession-xhyt6hvs7q-uc.a.run.app', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ uid: user.uid, priceId: targetPriceId })
                            })
                            .then(r => r.json())
                            .then(data => {
                                if (data.url) {
                                    window.location.href = data.url;
                                } else {
                                    alert('Error: ' + (data.error || 'Failed to create checkout session'));
                                }
                            })
                            .catch(error => {
                                console.error('Checkout error:', error);
                                alert('Connection Error: ' + error.message);
                            })
                            .finally(() => setCheckoutLoading(false));
                        }} 
                            style={{ 
                                padding: '10px 20px', 
                                borderRadius: '12px', 
                                border: 'none', 
                                background: 'linear-gradient(135deg, #e67e22 0%, #f1c40f 100%)', 
                                color: '#0e111d', 
                                fontWeight: '950', 
                                fontSize: '0.9rem', 
                                cursor: checkoutLoading ? 'wait' : 'pointer', 
                                whiteSpace: 'nowrap', 
                                boxShadow: '0 4px 15px rgba(230,126,34,0.25)', 
                                zIndex: 1, 
                                opacity: checkoutLoading ? 0.7 : 1,
                                transition: 'all 0.2s ease',
                                display: 'flex',
                                alignItems: 'center'
                            }}>
                            {checkoutLoading ? 'Loading...' : (uiLang === 'en' ? 'Get VIP 👉' : '獲得する 👉')}
                        </button>
                    </motion.div>
                )}

                {category !== 'mock' && totalItems > 0 && (
                    <div style={{ marginBottom: '20px' }}>
                        <ProgressBar progress={progressPercentage} mastered={masteredCount} total={totalItems} />
                    </div>
                )}

                {/* JLPT: Review items due notification */}
                {course?.startsWith('jlpt') && sessionProgress === 0 && category !== 'mock' && (() => {
                    const catObj = COURSES[course]?.categories[category];
                    if (!catObj) return null;
                    const pool = catObj.masterPool || catObj.pool;
                    const now = Date.now();
                    const dueCount = masteredWords.filter(mw =>
                        pool.some(q => q.id === mw.id) && mw.nextReview && mw.nextReview <= now && mw.interval > 0 && mw.interval < 30
                    ).length;
                    if (dueCount === 0) return null;
                    return (
                        <div style={{ background: 'linear-gradient(135deg, rgba(52,152,219,0.1), rgba(52,152,219,0.03))', border: '1px solid rgba(52,152,219,0.25)', borderRadius: '12px', padding: '10px 15px', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ fontSize: '1.3em' }}>📢</span>
                            <p style={{ margin: 0, fontSize: '0.85em', fontWeight: '700', color: 'var(--text-secondary)' }}>
                                You have <span style={{ color: 'var(--primary)', fontWeight: '900' }}>{dueCount}</span> item{dueCount > 1 ? 's' : ''} due for review!
                            </p>
                        </div>
                    );
                })()}

                {course === 'toeic_reading' && (
                    <div style={{ textAlign: 'center', fontWeight: '900', color: 'var(--primary)', marginBottom: '-10px', fontSize: '1.1em' }}>
                        🏃‍♂️ TOEIC Marathon: Unit Progress {Math.min(masteredCount + sessionProgress, totalItems)} / {totalItems} (Mini-Sprint: {sessionProgress}/{SESSION_LENGTH})
                    </div>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px', marginTop: course === 'toeic_reading' ? '20px' : '0' }}>
                    {isReviewMode && <span style={{ fontSize: '1.5em' }} title="Weakness Training Mode">⚔️</span>}
                    <div style={{ width: '100%', flexGrow: 1, height: '20px', backgroundColor: 'var(--card-border, #e0e0e0)', borderRadius: '10px', overflow: 'hidden', boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.1)' }}><div style={{ width: `${Math.min((sessionProgress / SESSION_LENGTH) * 100, 100)}%`, height: '100%', background: 'linear-gradient(90deg, var(--primary, #3498db), #9b59b6)', borderRadius: '10px', transition: 'width 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)' }}></div></div>
                </div>

                {(historyIndex > 0 || (historyIndex === -1 && history.length > 0)) && (
                    <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginBottom: '10px' }}>
                        <button onClick={handlePrev} className="btn-base btn-outline" style={{ padding: '6px 12px', borderRadius: '12px', fontWeight: '800', fontSize: '0.85em' }}>
                            {uiLang === 'en' ? 'Previous Question' : '前の問題'}
                        </button>
                    </div>
                )}

                <div className={`${isShaking ? 'shake' : ''} ${isGoldenTicket ? 'bg-yellow-50 border-4 border-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.5)]' : ''} ${course === 'positive_japanese' ? 'zen-mode-container' : 'organic-backdrop'}`} style={{ position: 'relative', background: question?.type === 'breathing' ? 'linear-gradient(180deg, var(--card-bg) 0%, #f0fdf4 100%)' : (isGoldenTicket ? '#fefce8' : 'rgba(255,255,255,0.03)'), padding: 'clamp(15px, 4vw, 50px)', borderRadius: 'clamp(18px, 3vw, 40px)', boxShadow: question?.type === 'breathing' ? '0 10px 40px rgba(167, 243, 208, 0.4)' : (isGoldenTicket ? '0 0 15px rgba(250,204,21,0.5)' : 'var(--shadow-lg)'), borderTop: isGoldenTicket || question?.type === 'breathing' || course === 'positive_japanese' ? 'none' : `12px solid ${isReviewMode ? 'var(--danger)' : prof.color}`, textAlign: 'left', transition: 'all 0.3s' }}>

                    {isGoldenTicket && !result && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
                            className="pulse"
                            style={{ position: 'absolute', top: -30, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '10px', alignItems: 'center', zIndex: 10, whiteSpace: 'nowrap' }}
                        >
                            {(course === 'demo_cpm_golden' || course === 'demo_cpm') && (
                                <div style={{ background: '#2c3e50', color: '#FFF', padding: '10px 20px', borderRadius: '30px', fontWeight: '900', fontSize: '1.1em', border: '2px solid #FFF', boxShadow: '0 5px 15px rgba(0, 0, 0, 0.3)' }}>
                                    📢 Sponsored
                                </div>
                            )}
                            <div style={{ background: '#FFD700', color: '#B8860B', padding: '10px 30px', borderRadius: '30px', fontWeight: '900', fontSize: '1.5em', border: '3px solid #FFF', boxShadow: '0 5px 15px rgba(212, 175, 55, 0.5)' }}>
                                🌟 GOLDEN TARGET! 🌟
                            </div>
                        </motion.div>
                    )}

                    <AnimatePresence>
                        {goldenMultiplierAnim && (
                            <MagicUpgradeAnimation finalMult={goldenMultiplierAnim.finalMult} onComplete={() => setGoldenMultiplierAnim(null)} />
                        )}
                    </AnimatePresence>

                    <AnimatePresence>
                        {showXpAnim && (
                            <motion.div initial={{ opacity: 0, y: 20, scale: 0.5 }} animate={{ opacity: 1, y: -20, scale: showXpAnim.combo >= 5 ? 1.5 : (showXpAnim.combo >= 3 ? 1.2 : 1) }} exit={{ opacity: 0, y: -50 }} transition={{ type: 'spring', bounce: 0.5, duration: 1 }} className="coin-float" style={{ position: 'absolute', left: '40px', top: '40px', zIndex: 100, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <div style={{ display: 'flex', justifyContent: 'center', filter: 'drop-shadow(0 0 10px rgba(255,215,0,0.8))' }}>
                                    <CoinIcon size={showXpAnim.combo >= 5 ? 64 : 48} spin={true} />
                                </div>
                                <div style={{ fontWeight: '900', color: '#FFD700', fontSize: '1.2em', textShadow: '0 2px 4px rgba(0,0,0,0.5)', marginTop: '5px', WebkitTextStroke: '1px #b8860b' }}>
                                    +{showXpAnim.amount} G
                                </div>
                                {showXpAnim.combo > 1 && (
                                    <div style={{ fontSize: '0.6em', color: '#ff9800', fontWeight: '900', background: '#fff', padding: '2px 8px', borderRadius: '10px', marginTop: '5px', boxShadow: '0 2px 5px rgba(0,0,0,0.2)' }}>
                                        {showXpAnim.combo} COMBO!
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {question?.category === 'graded_reader' && selectedStoryId === null ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                            {/* Dashboard Header */}
                            <div style={{ textAlign: 'center', borderBottom: '2px dashed var(--card-border)', paddingBottom: '20px' }}>
                                <span style={{ fontSize: '3.5em' }}>📚</span>
                                <h2 style={{ margin: '12px 0 6px 0', fontSize: '1.8em', fontWeight: '950', color: 'var(--primary)' }}>
                                    {uiLang === 'en' ? 'Japanese Graded Readers' : '日本語多読・名作読書'}
                                </h2>
                                <p style={{ margin: 0, fontSize: '0.95em', color: 'var(--text-muted)', fontWeight: 'bold' }}>
                                    {uiLang === 'en' ? 'Select a masterpiece to read and test your comprehension!' : '読みたい作品を選択して、読書とおまけクイズを始めましょう！'}
                                </p>
                            </div>

                            {(() => {
                                const allLevels = [
                                    { key: 'n5', nameJa: 'JLPT N5 (入門・Level 1)', nameEn: 'JLPT N5 Graded Readers', color: '#2ecc71' },
                                    { key: 'n4', nameJa: 'JLPT N4 (初級・Level 2)', nameEn: 'JLPT N4 Graded Readers', color: '#3498db' },
                                    { key: 'n3', nameJa: 'JLPT N3 (中級・Level 3)', nameEn: 'JLPT N3 Graded Readers', color: '#f1c40f' },
                                    { key: 'n2', nameJa: 'JLPT N2 (上級・Level 4)', nameEn: 'JLPT N2 Graded Readers', color: '#e67e22' },
                                    { key: 'n1', nameJa: 'JLPT N1 (超上級・Level 5)', nameEn: 'JLPT N1 Graded Readers', color: '#e74c3c' }
                                ];

                                const activeLevelKey = category && category !== 'all'
                                    ? (category.startsWith('n5') ? 'n5'
                                       : category.startsWith('n4') ? 'n4'
                                       : category.startsWith('n3') ? 'n3'
                                       : category.startsWith('n2') ? 'n2'
                                       : category.startsWith('n1') ? 'n1' : null)
                                    : null;

                                const filteredLevels = activeLevelKey
                                    ? allLevels.filter(lvl => lvl.key === activeLevelKey)
                                    : allLevels;

                                return filteredLevels.map((lvl) => {
                                    const levelMetadata = GRADED_READERS_METADATA[lvl.key] || {};
                                    const storyIndices = Object.keys(levelMetadata).map(Number).sort((a, b) => a - b);

                                    return (
                                        <div key={lvl.key} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                            {/* Level Section Header */}
                                            <div style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '12px',
                                                marginTop: '10px',
                                                paddingBottom: '8px',
                                                borderBottom: `3px solid ${lvl.color}`,
                                                width: 'fit-content'
                                            }}>
                                                <span style={{
                                                    background: lvl.color,
                                                    color: '#fff',
                                                    fontWeight: '900',
                                                    padding: '4px 12px',
                                                    borderRadius: '12px',
                                                    fontSize: '0.8em',
                                                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                                                }}>
                                                    {lvl.key.toUpperCase()}
                                                </span>
                                                <h3 style={{ margin: 0, fontSize: '1.25em', fontWeight: '900', color: 'var(--text-primary)' }}>
                                                    {uiLang === 'en' ? lvl.nameEn : lvl.nameJa}
                                                </h3>
                                            </div>

                                            {/* Bookshelf Grid for this level */}
                                            <div style={{
                                                display: 'grid',
                                                gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                                                gap: '20px',
                                                marginTop: '5px',
                                                marginBottom: '20px'
                                            }}>
                                                {storyIndices.map((index) => {
                                                    const story = levelMetadata[index];
                                                    const startNum = (index - 1) * 5 + 1;
                                                    const endNum = index * 5;
                                                    const storyIds = [];
                                                    for (let i = startNum; i <= endNum; i++) {
                                                        storyIds.push(`gr_${lvl.key}_${String(i).padStart(2, '0')}`);
                                                    }
                                                    const answeredCount = masteredWords.filter(mw => storyIds.includes(mw.id)).length;
                                                    const isCompleted = answeredCount >= 5;
                                                    const isStarted = answeredCount > 0 && answeredCount < 5;

                                                    return (
                                                        <motion.div
                                                            key={index}
                                                            whileHover={{ scale: 1.02, translateY: -4 }}
                                                            onClick={() => handleStorySelect(lvl.key, index)}
                                                            style={{
                                                                background: 'var(--card-bg)',
                                                                border: '2px solid var(--card-border)',
                                                                borderLeft: `6px solid ${lvl.color}`,
                                                                borderRadius: '20px',
                                                                padding: '20px',
                                                                cursor: 'pointer',
                                                                display: 'flex',
                                                                flexDirection: 'column',
                                                                justifyContent: 'space-between',
                                                                boxShadow: 'var(--shadow-sm)',
                                                                position: 'relative',
                                                                minHeight: '140px',
                                                                overflow: 'hidden'
                                                            }}
                                                        >
                                                            <div style={{
                                                                position: 'absolute',
                                                                top: 0, right: 0,
                                                                width: '80px', height: '80px',
                                                                background: `radial-gradient(circle, ${lvl.color}15 0%, transparent 70%)`,
                                                                zIndex: 0
                                                            }} />

                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', zIndex: 1 }}>
                                                                <span style={{ fontSize: '2.5em' }}>{story.emoji}</span>
                                                                <div style={{ textAlign: 'left' }}>
                                                                    <span style={{ fontSize: '0.75em', fontWeight: '800', color: lvl.color, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                                                        {uiLang === 'en' ? `Story ${index}` : `第 ${index} 作`}
                                                                    </span>
                                                                    <h4 style={{ margin: '2px 0 0 0', fontSize: '1.15em', fontWeight: '900', color: 'var(--text-primary)' }}>
                                                                        {story.ja}
                                                                    </h4>
                                                                    <span style={{ fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: 'bold' }}>
                                                                        {story.en}
                                                                    </span>
                                                                </div>
                                                            </div>

                                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '15px', zIndex: 1, alignItems: 'center' }}>
                                                                {isCompleted ? (
                                                                    <span style={{ background: 'rgba(26,188,156,0.15)', color: '#16a085', fontSize: '0.7em', fontWeight: '900', padding: '3px 8px', borderRadius: '10px' }}>
                                                                        👑 {uiLang === 'en' ? 'Completed' : '読了'}
                                                                    </span>
                                                                ) : isStarted ? (
                                                                    <span style={{ background: 'rgba(241,196,15,0.15)', color: '#d35400', fontSize: '0.7em', fontWeight: '900', padding: '3px 8px', borderRadius: '10px' }}>
                                                                        📖 {uiLang === 'en' ? 'Reading' : '読書中'}
                                                                    </span>
                                                                ) : (
                                                                    <span style={{ background: 'rgba(127,140,141,0.1)', color: '#7f8c8d', fontSize: '0.7em', fontWeight: '900', padding: '3px 8px', borderRadius: '10px' }}>
                                                                        ✨ {uiLang === 'en' ? 'Unread' : '未読'}
                                                                    </span>
                                                                )}
                                                                <span style={{ fontSize: '1.2em', color: lvl.color, fontWeight: 'bold' }}>➔</span>
                                                            </div>
                                                        </motion.div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    );
                                });
                            })()}
                        </div>
                    ) : question?.category === 'graded_reader' && !isReadingFinished && activeReadStoryId !== (storyInfo ? storyInfo.storyId : '') ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            {/* Reader Header */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px dashed var(--card-border)', paddingBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <span style={{ fontSize: '2em' }}>📚</span>
                                    <div>
                                        <h3 style={{ margin: 0, fontSize: '1.4em', fontWeight: '950', color: 'var(--primary)' }}>
                                            {storyInfo?.storyTitle}
                                        </h3>
                                        <span style={{ fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                            {uiLang === 'en' ? `Japanese Graded Reader (${storyInfo?.level.toUpperCase()})` : `日本語多読・名作読書 (${storyInfo?.level.toUpperCase()}レベル)`}
                                        </span>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                                    {/* Playback Speed Controller */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'var(--card-bg)', padding: '4px 8px', borderRadius: '12px', border: '1.5px solid var(--card-border)', marginRight: '4px' }}>
                                        <span style={{ fontSize: '0.7em', fontWeight: '900', color: 'var(--text-muted)', marginRight: '2px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                            {uiLang === 'en' ? 'Speed' : '速度'}
                                        </span>
                                        {[{ label: '🐢', rate: 0.8 }, { label: '🚶', rate: 1.0 }, { label: '🐇', rate: 1.25 }].map(speed => (
                                            <button
                                                key={speed.rate}
                                                onClick={() => {
                                                    setPlaybackRate(speed.rate);
                                                    if (readerAudioRef.current) {
                                                        readerAudioRef.current.playbackRate = speed.rate;
                                                    }
                                                }}
                                                className={`btn-base`}
                                                style={{
                                                    padding: '2px 8px',
                                                    borderRadius: '8px',
                                                    fontSize: '0.75em',
                                                    minWidth: '32px',
                                                    height: '24px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    border: 'none',
                                                    background: playbackRate === speed.rate ? 'var(--primary)' : 'transparent',
                                                    color: playbackRate === speed.rate ? '#fff' : 'var(--text-primary)',
                                                    fontWeight: '800',
                                                    cursor: 'pointer',
                                                    transition: 'all 0.2s ease'
                                                }}
                                                title={`${speed.rate}x`}
                                            >
                                                {speed.label}
                                            </button>
                                        ))}
                                    </div>

                                    <button
                                        onClick={() => setSelectedStoryId(null)}
                                        className="btn-base btn-outline"
                                        style={{ padding: '8px 14px', fontSize: '0.85em', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '5px' }}
                                    >
                                        <span>📚</span> {uiLang === 'en' ? 'Change Story' : '作品選択に戻る'}
                                    </button>
                                    <button
                                        onClick={() => setShowReaderTranslations(!showReaderTranslations)}
                                        className="btn-base btn-outline"
                                        style={{ padding: '8px 14px', fontSize: '0.85em', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '5px' }}
                                    >
                                        <span>🇺🇸</span> {showReaderTranslations ? (uiLang === 'en' ? 'Hide Translation' : '訳を隠す') : (uiLang === 'en' ? 'Show Translation' : '英訳を表示')}
                                    </button>
                                </div>
                            </div>

                            {/* Book Reading Container */}
                            <div style={{ 
                                background: 'rgba(253, 251, 247, 0.05)', 
                                border: '2px solid var(--card-border)', 
                                borderRadius: '24px', 
                                padding: 'clamp(15px, 4vw, 35px)', 
                                maxHeight: '55vh', 
                                overflowY: 'auto', 
                                display: 'flex', 
                                flexDirection: 'column', 
                                gap: '30px', 
                                boxShadow: 'inset 0 4px 20px rgba(0,0,0,0.08)' 
                            }} className="graded-book-scroll">
                                <style>{`
                                    .graded-book-scroll::-webkit-scrollbar { width: 8px; }
                                    .graded-book-scroll::-webkit-scrollbar-track { background: transparent; }
                                    .graded-book-scroll::-webkit-scrollbar-thumb { background: var(--card-border); border-radius: 4px; }
                                `}</style>
                                {(() => {
                                    const allGradedReaders = COURSES?.jlpt_graded_readers?.categories?.all?.pool || [];
                                    const storyChapters = storyInfo ? storyInfo.ids.map(id => allGradedReaders.find(q => q.id === id)).filter(Boolean) : [];
                                    const themeColor = {
                                        n5: '#2ecc71',
                                        n4: '#3498db',
                                        n3: '#f1c40f',
                                        n2: '#e67e22',
                                        n1: '#e74c3c'
                                    }[storyInfo?.level?.toLowerCase()] || 'var(--primary)';

                                    return storyChapters.map((chap, idx) => (
                                        <div key={chap.id} style={{ borderBottom: idx < storyChapters.length - 1 ? '1px dashed var(--card-border)' : 'none', paddingBottom: idx < storyChapters.length - 1 ? '25px' : '0' }}>
                                            {/* Chapter Tag & Audio Control */}
                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '10px' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    <span style={{ background: themeColor, color: '#fff', fontSize: '0.7em', fontWeight: '900', padding: '2px 8px', borderRadius: '20px', textTransform: 'uppercase' }}>
                                                        {uiLang === 'en' ? `Chapter ${idx + 1}` : `第 ${idx + 1} 章`}
                                                    </span>
                                                    <span style={{ fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: 'bold' }}>
                                                        {chap.id === question.id && (uiLang === 'en' ? '◀ CURRENT PARAGRAPH' : '◀ 現在の段落')}
                                                    </span>
                                                </div>

                                                {/* Audio Speaker Button */}
                                                {(() => {
                                                    const chapLevel = chap.id.substring(3, 5);
                                                    const chapNum = chap.id.substring(6);
                                                    const chapUrl = `/audio/graded_readers/${chapLevel}/gr_${chapLevel}_${chapNum}.mp3`;
                                                    const isPlaying = activeAudioUrl === chapUrl && isAudioPlaying;

                                                    return (
                                                        <motion.button
                                                            whileHover={{ scale: 1.1 }}
                                                            whileTap={{ scale: 0.9 }}
                                                            onClick={() => handleReaderAudioToggle(chap)}
                                                            style={{
                                                                background: isPlaying ? themeColor : 'rgba(255, 255, 255, 0.05)',
                                                                border: `2px solid ${themeColor}`,
                                                                color: isPlaying ? '#fff' : themeColor,
                                                                borderRadius: '50%',
                                                                width: '32px',
                                                                height: '32px',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                cursor: 'pointer',
                                                                boxShadow: isPlaying ? `0 0 10px ${themeColor}60` : 'none',
                                                                transition: 'background-color 0.2s, color 0.2s',
                                                                padding: 0
                                                            }}
                                                            title={uiLang === 'en' ? (isPlaying ? 'Pause Audio' : 'Play Audio') : (isPlaying ? '音声を一時停止' : '音声を再生')}
                                                        >
                                                            {isPlaying ? (
                                                                <span style={{ fontSize: '0.9em', display: 'flex', alignItems: 'center' }}>⏸️</span>
                                                            ) : (
                                                                <span style={{ fontSize: '0.9em', display: 'flex', alignItems: 'center' }}>🔊</span>
                                                            )}
                                                        </motion.button>
                                                    );
                                                })()}
                                            </div>

                                            {/* Passage text */}
                                            <p style={{ 
                                                fontSize: '1.25em', 
                                                lineHeight: '2.3', 
                                                fontWeight: '700', 
                                                color: chap.id === question.id ? 'var(--text-primary)' : 'var(--text-secondary)', 
                                                margin: 0,
                                                whiteSpace: 'pre-wrap',
                                                textShadow: chap.id === question.id ? '0 0 1px rgba(0,0,0,0.1)' : 'none'
                                            }}>
                                                {renderGrammarColoredText(chap.passage, showGrammarColor, showFurigana)}
                                            </p>

                                            {/* English Translation */}
                                            {showReaderTranslations && (
                                                <motion.div 
                                                    initial={{ opacity: 0, y: 5 }} 
                                                    animate={{ opacity: 1, y: 0 }}
                                                    style={{ 
                                                        marginTop: '12px', 
                                                        padding: '12px 18px', 
                                                        background: 'rgba(52, 152, 219, 0.05)', 
                                                        borderLeft: '4px solid var(--primary)', 
                                                        borderRadius: '0 12px 12px 0',
                                                        fontSize: '0.9em',
                                                        color: 'var(--text-muted)',
                                                        lineHeight: '1.6',
                                                        fontStyle: 'italic',
                                                        fontWeight: '600'
                                                    }}
                                                >
                                                    {chap.english || (typeof chap.explanation === 'object' && chap.explanation?.en)}
                                                </motion.div>
                                            )}
                                        </div>
                                    ));
                                })()}
                            </div>

                            {/* Done Button */}
                            <motion.button
                                whileHover={{ scale: 1.03, boxShadow: '0 8px 25px rgba(26, 188, 156, 0.35)' }}
                                whileTap={{ scale: 0.97 }}
                                onClick={() => {
                                    if (storyInfo) {
                                        setActiveReadStoryId(storyInfo.storyId);
                                        setIsReadingFinished(true);
                                    }
                                }}
                                style={{
                                    padding: '18px 30px',
                                    borderRadius: '25px',
                                    background: 'linear-gradient(135deg, #1abc9c, #2ecc71)',
                                    color: '#fff',
                                    border: 'none',
                                    fontWeight: '900',
                                    fontSize: '1.2em',
                                    cursor: 'pointer',
                                    boxShadow: '0 5px 15px rgba(26, 188, 156, 0.25)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '12px',
                                    fontFamily: 'var(--font-display)',
                                    letterSpacing: '0.5px'
                                }}
                            >
                                <span>📖</span>
                                <span>{uiLang === 'en' ? 'Finished Reading! Let\'s Try the Quiz' : 'ストーリーを読み終えた！おまけクイズへ進む'}</span>
                                <span style={{ fontSize: '1.2em' }}>➔</span>
                            </motion.button>
                        </div>
                    ) : (
                        <>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', alignItems: 'center' }}>
                        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '10px' }}>
                            {isReviewMode && <span style={{ background: reviewType === 'unlearned' ? 'var(--primary)' : reviewType === 'learning' ? 'var(--success)' : 'var(--danger)', color: '#fff', padding: '4px 10px', borderRadius: '10px', fontSize: '0.8em', fontWeight: '900' }}>
                                {reviewType === 'unlearned' ? '✨ New Words' : reviewType === 'learning' ? '🧠 Training' : `🔥 ${t('weakness_mode') || 'Review'}`}
                            </span>}
                            {timeLeft !== null && question?.type !== 'breathing' && course !== 'positive_japanese' && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                    <span style={{ color: timeLeft <= 10 ? 'var(--danger)' : 'var(--primary)', fontWeight: '800' }}>
                                        ⏱️ {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                                    </span>
                                    {question.type === 'toeic_part5' && (
                                        <div style={{ width: '80px', height: '6px', backgroundColor: 'var(--card-border)', borderRadius: '3px', overflow: 'hidden' }}>
                                            <div style={{ width: `${(timeLeft / question.timeLimit) * 100}%`, height: '100%', backgroundColor: timeLeft <= 10 ? 'var(--danger)' : 'var(--primary)', transition: 'width 1s linear' }} />
                                        </div>
                                    )}
                                </div>
                            )}
                            {((['all', 'mock'].includes(category)) || isReviewMode) && question && (
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.86em', fontWeight: '700', opacity: 0.6, marginLeft: '5px' }}>
                                    {(() => {
                                        const cats = COURSES[course]?.categories;
                                        if (!cats) return '';
                                        for (const [k, v] of Object.entries(cats)) {
                                            if (k === 'all' || k === 'mock') continue;
                                            if (v.pool && v.pool.some(q => q.id === question.id)) {
                                                return v.name[uiLang];
                                            }
                                        }
                                        return '';
                                    })()}
                                </span>
                            )}
                        </div>

                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button
                                className={`btn-base ${globalAudioMuted ? 'btn-danger' : 'btn-outline'}`}
                                onClick={() => setGlobalAudioMuted(!globalAudioMuted)}
                                style={{ padding: '8px 16px', color: globalAudioMuted ? '#fff' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: '800' }}
                                title={uiLang === 'en' ? (globalAudioMuted ? "Global Audio: Muted" : "Global Audio: ON") : (globalAudioMuted ? "システム音声：ミュート" : "システム音声：ON")}
                            >
                                {globalAudioMuted ? '🔕' : '🔔'}
                            </button>
                            {!result && isQuickReply && (
                                <button
                                    className={`btn-base ${isRealExamMode ? 'btn-danger' : 'btn-outline'}`}
                                    onClick={() => setIsRealExamMode(!isRealExamMode)}
                                    style={{ padding: '8px 16px', color: isRealExamMode ? '#fff' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: '800' }}
                                    title={uiLang === 'en' ? "JLPT Exam Mode: Hide text for a 1.5x XP Bonus!" : "JLPT本番モード（テキスト非表示でXP 1.5倍！）"}
                                >
                                    {isRealExamMode ? '👂 ON' : '👁️ OFF'}
                                </button>
                            )}
                            {!result && !question.type.startsWith('toeic') && (
                                <button
                                    className={`btn-base ${isAutoKanaEnabled ? 'btn-primary' : 'btn-outline'}`}
                                    onClick={() => setIsAutoKanaEnabled(!isAutoKanaEnabled)}
                                    style={{ padding: '8px 16px', color: isAutoKanaEnabled ? '#fff' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: '800' }}
                                    title={uiLang === 'en' ? (isAutoKanaEnabled ? "Auto-Kana: ON" : "Auto-Kana: OFF") : (isAutoKanaEnabled ? "自動かな変換：ON" : "自動かな変換：OFF")}
                                >
                                    A→あ
                                </button>
                            )}
                            {question.type !== 'kanji' && question.type !== 'kanji_reading' && !question.type.startsWith('toeic') && !question.disableAudio && (
                                <button
                                    className="btn-base btn-outline"
                                    onClick={() => {
                                        if (question.type === 'syntax' && !result && syntaxAvailableChoices && syntaxAvailableChoices.length > 0) {
                                            // Ensure we read the available choices in the exact left-to-right visual order of the dock
                                            // Apply ruby cleaning regex to ensure TTS only speaks the phonetic content
                                            const orderedHintChoices = syntaxDockOrder ? syntaxDockOrder.filter(c => syntaxAvailableChoices.includes(c)) : syntaxAvailableChoices;
                                            const hintText = orderedHintChoices.map(c => c.replace(/([^\s(（]+)[(（]([^)）]+)[)）]/g, '$2')).join('、、、');
                                            playAudioForQuestion({ ...question, explicitAudioText: hintText, type: 'syntax_hint' }, playbackRate, '_q');
                                        } else {
                                            playAudioForQuestion(question, playbackRate, result ? '_a' : '_q');
                                        }
                                    }}
                                    style={{
                                        padding: '0',
                                        width: '42px',
                                        height: '42px',
                                        borderRadius: '50%',
                                        color: 'var(--success)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0,
                                        fontSize: '1.2rem'
                                    }}
                                >
                                    🔊
                                </button>
                            )}
                            {!result && (
                                <div style={{ position: 'relative', display: (question.type === 'toeic_part5' && typeof question.hint === 'object' && hintLevel === 2) ? 'none' : 'block' }}>
                                    <button
                                        className="btn-base btn-outline"
                                        onClick={() => {
                                            if (!aiReplying) {
                                                let hasStaticHint = false;
                                                if (question.type === 'kana' && question.mnemonic) {
                                                    hasStaticHint = true;
                                                    const m = question.mnemonic;
                                                    setHintText(`【${question.japanese}】\n\n🇺🇸 ${m.en}\n🇯🇵 ${m.ja}`);
                                                } else if (question.type === 'toeic_part6' && question.blanks && question.blanks[currentBlankIndex] && question.blanks[currentBlankIndex].hint) {
                                                    hasStaticHint = true;
                                                    setHintText(question.blanks[currentBlankIndex].hint);
                                                } else if (question.type === 'toeic_part7' && question.questions && question.questions[currentBlankIndex] && question.questions[currentBlankIndex].hint) {
                                                    hasStaticHint = true;
                                                    setHintText(question.questions[currentBlankIndex].hint);
                                                } else if (question.hint) {
                                                    hasStaticHint = true;
                                                    if (typeof question.hint === 'object') {
                                                        if (hintLevel === 0) {
                                                            setHintLevel(1);
                                                            hintLevelRef.current = 1;
                                                            setHintText(question.hint.focus);
                                                        } else if (hintLevel === 1) {
                                                            setHintLevel(2);
                                                            hintLevelRef.current = 2;
                                                            setHintText(`${question.hint.focus}\n\n${question.hint.rule}`);
                                                        }
                                                    } else {
                                                        setHintText(question.hint);
                                                    }
                                                } else if (question.explanation) {
                                                    const isMock = question.id?.includes('mock') || (category && (category === 'mock' || category.endsWith('_mock')));
                                                    if (isMock) {
                                                        hasStaticHint = false;
                                                    } else {
                                                        hasStaticHint = true;
                                                        const cleanExpText = (text) => {
                                                             if (!text) return '';
                                                             let clean = text;
                                                             clean = clean.replace(/正しい(選択肢|オプション|答え)は[^「『]*?[「『].+?[」』]です。?\s*/g, '');
                                                             clean = clean.replace(/正しい(選択肢|オプション|答え)は\s*\d+\s*です。?\s*/g, '');
                                                             clean = clean.replace(/正しい(選択肢|オプション|答え)は\s*\d+、\s*[「『].+?[」』]\s*/g, '');
                                                             clean = clean.replace(/正解は[^「『]*?[「『].+?[」』]です。?\s*/g, '');
                                                             clean = clean.replace(/正解は\s*\d+\s*です。?\s*/g, '');
                                                             clean = clean.replace(/正解は\s*\d+\s*番の[^「『]*?[「『].+?[」』](である理由)?。?\s*/g, '');
                                                             clean = clean.replace(/正解は\s*\d+\s*番\s*(です|)?。?\s*/g, '');
                                                             clean = clean.replace(/The correct (option|choice|answer) is\s*(\*\*|['"])(.+?)\2\.?\s*/gi, '');
                                                             clean = clean.replace(/The correct (option|choice|answer) is\s+[\d\w]+\s+of\s*(\*\*|['"])(.+?)\2\.?\s*/gi, '');
                                                             clean = clean.replace(/The correct (option|choice|answer) is\s+[\d\w]+\.?\s*/gi, '');
                                                             clean = clean.replace(/(###\s*)?Why the Correct Answer is\s+[^\n]+/gi, '');
                                                             clean = clean.replace(/(###\s*)?Correct Answer:\s*[^\n]+/gi, '');
                                                             clean = clean.replace(/^,\s*(which|that)?\s*(means|is|refers to)\s*/gi, '');
                                                             clean = clean.replace(/^[、，,。．.\s\-\:#]+/g, '');
                                                             clean = clean.replace(/^[a-z]/, (m) => m.toUpperCase());

                                                             // Dynamic Correct Answer Masking
                                                             try {
                                                                 const maskWords = new Set();
                                                                 const targetText = getTargetText(question);
                                                                 if (typeof targetText === 'string') maskWords.add(targetText);
                                                                 
                                                                 if (typeof question.correct === 'string') maskWords.add(question.correct);
                                                                 if (typeof question.answer === 'string') maskWords.add(question.answer);
                                                                 if (typeof question.correctAnswer === 'string') maskWords.add(question.correctAnswer);

                                                                 const addArrOrStr = (val) => {
                                                                     if (Array.isArray(val)) {
                                                                         val.forEach(v => { if (typeof v === 'string') maskWords.add(v); });
                                                                     } else if (typeof val === 'string') {
                                                                         maskWords.add(val);
                                                                     }
                                                                 };
                                                                 addArrOrStr(question.english);
                                                                 addArrOrStr(question.hiragana);
                                                                 addArrOrStr(question.kanji);

                                                                 if (Array.isArray(question.options)) {
                                                                     const idx = parseInt(question.correct || question.correctAnswerIndex || question.answer);
                                                                     if (!isNaN(idx)) {
                                                                         if (idx >= 0 && idx < question.options.length) maskWords.add(question.options[idx]);
                                                                         if (idx - 1 >= 0 && idx - 1 < question.options.length) maskWords.add(question.options[idx - 1]);
                                                                     }
                                                                 }

                                                                 const correctAnswers = Array.from(maskWords)
                                                                     .filter(w => typeof w === 'string' && w.trim().length > 1)
                                                                     .map(w => w.trim());
                                                                 
                                                                 correctAnswers.sort((a, b) => b.length - a.length);
                                                                 correctAnswers.forEach(word => {
                                                                     const escaped = word.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
                                                                     const regex = new RegExp(escaped, 'gi');
                                                                     clean = clean.replace(regex, '[???]');
                                                                 });
                                                             } catch (e) {}

                                                             return clean.trim();
                                                         };

                                                        if (typeof question.explanation === 'object') {
                                                            const enExp = cleanExpText(question.explanation.en || '');
                                                            const jaExp = cleanExpText(question.explanation.ja || '');
                                                            if (enExp && jaExp) {
                                                                setHintText(`💡 Hint / ヒント:\n\n🇺🇸 ${enExp}\n\n🇯🇵 ${jaExp}`);
                                                            } else {
                                                                setHintText(jaExp || enExp);
                                                            }
                                                        } else {
                                                            setHintText(cleanExpText(question.explanation));
                                                        }
                                                    }
                                                }

                                                if (!hasStaticHint) {
                                                    const payloadQuestion = question.type?.startsWith('toeic') ? { ...question, _targetIndex: currentBlankIndex } : question;
                                                    callGemini('hint', payloadQuestion, answer, uiLang, null, setHintText, setCustomAiResponse, hasUsedHint);
                                                }
                                                setHasUsedHint(true);
                                                hasUsedHintRef.current = true;
                                            }
                                        }}
                                        disabled={aiReplying}
                                        style={{ padding: '8px 16px', color: 'var(--primary)', opacity: aiReplying ? 0.6 : 1, cursor: aiReplying ? 'wait' : 'pointer' }}
                                    >
                                        {aiReplying ? '...' : (question.type === 'toeic_part5' && typeof question.hint === 'object' && hintLevel === 1) ? '📚 文法ヒント' : t('hint')}
                                    </button>
                                    {question.type?.startsWith('toeic') && (!hasUsedHint || (question.type === 'toeic_part5' && typeof question.hint === 'object' && hintLevel === 1)) && (
                                        <span style={{ position: 'absolute', top: '-18px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.65em', color: 'var(--danger)', fontWeight: 'bold', whiteSpace: 'nowrap', opacity: 0.8 }}>
                                            使用時XP半減⚠️
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {question.type === 'counter' ? (
                        <div style={{ textAlign: 'center', padding: '20px 0' }}>
                            <p style={{ color: 'var(--text-muted)', fontWeight: 'bold', marginBottom: '20px' }}>{I18N.counter_desc[uiLang]}</p>
                            <h2 className="pulse" style={{ fontSize: '5em', margin: '0 0 10px 0' }}>{question.emoji}</h2>
                            <p style={{ fontSize: '1.1em', color: 'var(--text-muted)', fontWeight: '800' }}>{renderEnglishAnswers(question.english, 1)}</p>
                        </div>
                    ) : (question.type === 'listening' || question.type === 'listening_task' || question.type === 'listening_quick') ? (
                        <div style={{ textAlign: 'center', padding: '40px 0' }}>
                            {!(question.id && (question.id.includes('_listen_') || question.id.startsWith('n_3_exp_'))) && (
                                <p style={{ color: 'var(--text-muted)', fontWeight: 'bold', marginBottom: '30px' }}>{question.audioFile ? (uiLang === 'en' ? 'Listen to the audio and answer' : '音声を聞いて答えましょう') : (uiLang === 'en' ? 'Read the conversation and answer' : '会話文を読んで答えましょう')}</p>
                            )}

                            {(question.imageUrl || question.image) && (
                                <div style={{ marginBottom: '25px', display: 'flex', justifyContent: 'center' }}>
                                    <img src={question.imageUrl || question.image} alt="Situation" style={{ maxWidth: '100%', borderRadius: '15px', backgroundColor: '#fff', maxHeight: '300px', objectFit: 'contain', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }} />
                                </div>
                            )}

                            {/* Eiken / Text-based Listening: Display dialogue lines directly */}
                            {question.lines && (
                                <div style={{ background: 'var(--card-bg)', borderRadius: '15px', padding: '20px', marginBottom: '20px', textAlign: 'left', boxShadow: 'var(--shadow-sm)', maxWidth: '90%', margin: '0 auto 20px auto', borderLeft: '6px solid var(--primary)' }}>
                                    {question.taskLabel && <p style={{ fontSize: '0.85em', color: 'var(--text-muted)', fontWeight: '700', marginTop: 0, marginBottom: '12px' }}>{question.taskLabel}</p>}
                                    {question.lines
                                        .filter(line => !line.speaker.startsWith('Option'))
                                        .map((line, idx) => (
                                            <div key={idx} style={{ marginBottom: '10px', lineHeight: '1.6' }}>
                                                <span style={{ fontWeight: '900', color: 'var(--primary)', marginRight: '8px', fontSize: '0.95em' }}>🗣️ {line.speaker}:</span>
                                                <span style={{ fontWeight: '600', fontSize: '1.1em' }}>{line.text}</span>
                                            </div>
                                        ))}
                                </div>
                            )}

                            {/* Quick Response: JLPT-authentic instruction (大問5 does NOT show dialogue text) */}
                            {question.subCategory === 'quick_response' && (
                                <div style={{ background: 'var(--card-bg)', borderLeft: '6px solid var(--primary)', padding: '20px', textAlign: 'left', borderRadius: '15px', boxShadow: 'var(--shadow-sm)', maxWidth: '90%', margin: '0 auto 25px auto' }}>
                                    <p style={{ fontWeight: '900', fontSize: '1.3em', color: 'var(--text-primary)', margin: 0 }}>
                                        Q: {renderGrammarColoredText('[音声](おんせい)を[聞](き)いて[最](もっと)もよい[返事](へんじ)を1つえらんでください', false, showFurigana)}
                                    </p>
                                </div>
                            )}

                            {question.id && !(question.id.includes('_listen_') || question.id.startsWith('n_3_exp_')) ? (
                                <div style={{ marginBottom: '25px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    {reviewType === 'speedrun' ? (
                                        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                                            <audio
                                                ref={audioRef}
                                                src={question.id?.includes('n3_listen_task_custom') ? `/assets/audio/n3_custom/${question.id}.mp3` : `/assets/audio/${question.id}.mp3`}
                                                preload="auto"
                                            />
                                            <button
                                                className="btn-base pulse"
                                                onClick={(e) => {
                                                    const audio = audioRef.current;
                                                    if (audio) {
                                                        if (audio.paused) {
                                                            audio.playbackRate = 1.25;
                                                            audio.play();
                                                            e.currentTarget.innerHTML = '⏸️ STOP';
                                                        } else {
                                                            audio.pause();
                                                            e.currentTarget.innerHTML = '▶️ PLAY (1.25x)';
                                                        }
                                                    }
                                                }}
                                                style={{ width: '100%', maxWidth: '300px', padding: '25px', fontSize: '1.6em', borderRadius: '30px', background: 'linear-gradient(135deg, #FF416C, #FF4B2B)', color: '#fff', border: 'none', boxShadow: '0 10px 25px rgba(255, 65, 108, 0.5)', fontWeight: '900', letterSpacing: '2px', transition: 'all 0.2s ease-in-out' }}
                                            >
                                                ▶️ PLAY (1.25x)
                                            </button>
                                        </div>
                                    ) : (
                                        <div style={{ marginBottom: '25px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                            <audio
                                                ref={audioRef}
                                                src={question.audioFile || (question.id?.includes('n3_listen_task_custom') ? `/assets/audio/n3_custom/${question.id}.mp3` : `/assets/audio/${question.id}.mp3`)}
                                                controls
                                                controlsList="nodownload"
                                                preload="auto"
                                                style={{ width: '100%', maxWidth: '350px', outline: 'none', borderRadius: '30px', boxShadow: 'var(--shadow-sm)', backgroundColor: 'var(--panel-bg)', marginBottom: '15px' }}
                                            />
                                            <div style={{ display: 'flex', justifyContent: 'center', gap: '5px', marginBottom: '15px' }}>
                                                {[{ label: '🐢', rate: 0.8 }, { label: '🚶', rate: 1.0 }, { label: '🐇', rate: 1.25 }].map(speed => (
                                                    <button
                                                        key={speed.rate}
                                                        className={`btn-base ${playbackRate === speed.rate ? 'btn-primary' : 'btn-outline'}`}
                                                        onClick={() => {
                                                            setPlaybackRate(speed.rate);
                                                            if (audioRef.current) audioRef.current.playbackRate = speed.rate;
                                                        }}
                                                        style={{ padding: '8px 15px', borderRadius: '15px', fontSize: '0.9em' }}
                                                        title={`Speed: ${speed.rate}x`}
                                                    >
                                                        {speed.label}
                                                    </button>
                                                ))}
                                            </div>
                                            <div style={{ display: 'flex', gap: '15px', marginBottom: '5px' }}>
                                                <button
                                                    className="btn-base btn-outline"
                                                    onClick={() => { if (audioRef.current) audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 5); }}
                                                    style={{ padding: '8px 20px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '5px' }}
                                                >
                                                    ⏪ 5秒戻る
                                                </button>
                                                <button
                                                    className="btn-base btn-outline"
                                                    onClick={() => { if (audioRef.current) audioRef.current.currentTime = Math.min(audioRef.current.duration ? audioRef.current.duration : 999, audioRef.current.currentTime + 5); }}
                                                    style={{ padding: '8px 20px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '5px' }}
                                                >
                                                    5秒進む ⏩
                                                </button>
                                            </div>
                                        </div>
                                    )}

                                    {result && (
                                        <div style={{ marginTop: '20px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                            <button
                                                onClick={() => setShowScript(!showScript)}
                                                className="btn-base"
                                                style={{ padding: '8px 16px', borderRadius: '20px', fontSize: '0.9em', fontWeight: 'bold', background: 'var(--panel-bg)', color: 'var(--text-secondary)', border: '2px solid var(--card-border)' }}
                                            >
                                                {showScript ? '🙈 Hide Script' : '👁️ Show Script'}
                                            </button>
                                            <AnimatePresence>
                                                {showScript && (
                                                    <motion.div
                                                        initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                                                        style={{ overflow: 'hidden', width: '100%', maxWidth: '90%' }}
                                                    >
                                                        <div style={{ marginTop: '15px', padding: '20px', backgroundColor: '#fdfdfd', borderRadius: '15px', color: 'var(--text-primary)', fontSize: '1.2em', fontWeight: 'bold', border: '1px solid var(--card-border)', boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.03)' }}>
                                                            {renderGrammarColoredText(question.audioText, false, isAutoKanaEnabled)}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div style={{ marginBottom: '25px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    <audio
                                        ref={audioRef}
                                        controls
                                        src={question.audioUrl || `/assets/audio/n3_custom/${question.id}.mp3`}
                                        controlsList="nodownload"
                                        preload="auto"
                                        style={{ width: '100%', maxWidth: '350px', outline: 'none', borderRadius: '30px', boxShadow: 'var(--shadow-sm)', backgroundColor: 'var(--panel-bg)', marginBottom: '15px' }}
                                    />

                                    <div style={{ display: 'flex', justifyContent: 'center', gap: '5px', marginBottom: '15px' }}>
                                        {[{ label: '🐢', rate: 0.8 }, { label: '🚶', rate: 1.0 }, { label: '🐇', rate: 1.25 }].map(speed => (
                                            <button
                                                key={speed.rate}
                                                className={`btn-base ${playbackRate === speed.rate ? 'btn-primary' : 'btn-outline'}`}
                                                onClick={() => {
                                                    setPlaybackRate(speed.rate);
                                                    if (audioRef.current) audioRef.current.playbackRate = speed.rate;
                                                }}
                                                style={{ padding: '8px 15px', borderRadius: '15px', fontSize: '0.9em' }}
                                                title={`Speed: ${speed.rate}x`}
                                            >
                                                {speed.label}
                                            </button>
                                        ))}
                                    </div>

                                    <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
                                        <button
                                            className="btn-base btn-outline"
                                            onClick={() => { if (audioRef.current) audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 5); }}
                                            style={{ padding: '8px 20px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '5px' }}
                                        >
                                            ⏪ 5秒戻る
                                        </button>
                                        <button
                                            className="btn-base btn-outline"
                                            onClick={() => { if (audioRef.current) audioRef.current.currentTime = Math.min(audioRef.current.duration ? audioRef.current.duration : 999, audioRef.current.currentTime + 5); }}
                                            style={{ padding: '8px 20px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '5px' }}
                                        >
                                            5秒進む ⏩
                                        </button>
                                    </div>

                                    {result && question.script && (
                                        <div style={{ marginTop: '20px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                            <button
                                                onClick={() => setShowScript(!showScript)}
                                                className="btn-base"
                                                style={{ padding: '8px 16px', borderRadius: '20px', fontSize: '0.9em', fontWeight: 'bold', background: 'var(--panel-bg)', color: 'var(--text-secondary)', border: '2px solid var(--card-border)' }}
                                            >
                                                {showScript ? '🙈 Hide Script' : '👁️ Show Script'}
                                            </button>
                                            <AnimatePresence>
                                                {showScript && (
                                                    <motion.div
                                                        initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                                                        style={{ overflow: 'hidden', width: '100%', maxWidth: '90%' }}
                                                    >
                                                        <div style={{ marginTop: '15px', padding: '20px', backgroundColor: '#fdfdfd', borderRadius: '15px', color: 'var(--text-primary)', fontSize: '1.1em', border: '1px solid var(--card-border)', boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.03)', textAlign: 'left' }}>
                                                            {question.script.map((line, idx) => (
                                                                <div key={idx} style={{ marginBottom: '8px' }}>
                                                                    <span style={{ fontWeight: '900', color: 'var(--primary)', marginRight: '5px' }}>{line.speaker}:</span>
                                                                    <span style={{ fontWeight: '600' }}>{renderGrammarColoredText(line.text, false, isAutoKanaEnabled)}</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Universal Audio Injection - Completely identical to legacy N5 UI */}
                            {/* Modified: Allow N3 explicit listening (_listen_) to display replay controls based on user request. */}
                            {(question.audioKey || question.audioUrl || isNativeAudioForceMode || isListeningMode || category === 'listening') && question.type !== 'listening' && question.type !== 'listening_image_parent' && question.type !== 'counter' && (
                                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                                    {!result && (
                                        <p style={{ color: 'var(--text-muted)', fontWeight: 'bold', marginBottom: '30px' }}>
                                            {uiLang === 'en' ? 'Listen to the audio and answer' : '音声を聞いて答えましょう'}
                                        </p>
                                    )}
                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                        <audio
                                            ref={audioRef}
                                            controls
                                            src={(() => {
                                                if (question.audioFile) return question.audioFile;
                                                const qid = String(question.id || '');
                                                if (qid.startsWith('n3_g1_')) return `/assets/audio/n3_grammar_v1/${qid}_q.mp3`;
                                                if (qid.startsWith('n3_g2_')) return `/assets/audio/n3_grammar_v2/${qid}_q.mp3`;
                                                if (qid.startsWith('n3_listen_') || qid.startsWith('n3_r_')) return `/assets/audio/${qid}.mp3`;
                                                return question.audioUrl || (question.audioKey ? `/assets/audio/${question.audioKey}.mp3` : `/assets/audio/voice_${question.id}${(qid.startsWith('k_') || qid.startsWith('n2_k_')) ? (question.type === 'kanji' ? '_meaning' : '_reading') : ''}.mp3`);
                                            })()}
                                            controlsList="nodownload"
                                            preload="auto"
                                            style={{ width: '100%', maxWidth: '350px', outline: 'none', borderRadius: '30px', boxShadow: 'var(--shadow-sm)', backgroundColor: 'var(--panel-bg)', marginBottom: '15px' }}
                                        />

                                        <div style={{ display: 'flex', justifyContent: 'center', gap: '5px', marginBottom: '15px' }}>
                                            {[{ label: '🐢', rate: 0.8 }, { label: '🚶', rate: 1.0 }, { label: '🐇', rate: 1.25 }].map(speed => (
                                                <button
                                                    key={speed.rate}
                                                    className={`btn-base ${playbackRate === speed.rate ? 'btn-primary' : 'btn-outline'}`}
                                                    onClick={() => {
                                                        setPlaybackRate(speed.rate);
                                                        if (audioRef.current) audioRef.current.playbackRate = speed.rate;
                                                    }}
                                                    style={{ padding: '8px 15px', borderRadius: '15px', fontSize: '0.9em' }}
                                                    title={`Speed: ${speed.rate}x`}
                                                >
                                                    {speed.label}
                                                </button>
                                            ))}
                                        </div>

                                        <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
                                            <button
                                                className="btn-base btn-outline"
                                                onClick={() => { if (audioRef.current) audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 5); }}
                                                style={{ padding: '8px 20px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '5px' }}
                                            >
                                                ⏪ 5秒戻る
                                            </button>
                                            <button
                                                className="btn-base btn-outline"
                                                onClick={() => { if (audioRef.current) audioRef.current.currentTime = Math.min(audioRef.current.duration ? audioRef.current.duration : 999, audioRef.current.currentTime + 5); }}
                                                style={{ padding: '8px 20px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '5px' }}
                                            >
                                                5秒進む ⏩
                                            </button>
                                        </div>
                                        {result && (
                                            <div style={{ marginTop: '20px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                <button
                                                    onClick={() => setShowScript(!showScript)}
                                                    className="btn-base"
                                                    style={{ padding: '8px 16px', borderRadius: '20px', fontSize: '0.9em', fontWeight: 'bold', background: 'var(--panel-bg)', color: 'var(--text-secondary)', border: '2px solid var(--card-border)' }}
                                                >
                                                    {showScript ? '🙈 Hide Script' : '👁️ Show Script'}
                                                </button>
                                                <AnimatePresence>
                                                    {showScript && (
                                                        <motion.div
                                                            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                                                            style={{ overflow: 'hidden', width: '100%', maxWidth: '90%' }}
                                                        >
                                                            <div style={{ marginTop: '15px', padding: '20px', backgroundColor: '#fdfdfd', borderRadius: '15px', color: 'var(--text-primary)', fontSize: '1.1em', border: '1px solid var(--card-border)', boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.03)', textAlign: 'left' }}>
                                                                {question.script && Array.isArray(question.script) ? (
                                                                    question.script.map((line, idx) => (
                                                                        <div key={idx} style={{ marginBottom: '8px' }}>
                                                                            <span style={{ fontWeight: '900', color: 'var(--primary)', marginRight: '5px' }}>{line.speaker}:</span>
                                                                            <span style={{ fontWeight: '600' }}>{renderGrammarColoredText(line.text, false, isAutoKanaEnabled)}</span>
                                                                        </div>
                                                                    ))
                                                                ) : renderGrammarColoredText((question.script || getQuestionContext(question)), false, isAutoKanaEnabled)}
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}


                            {question.question && (() => {
                                const cleanRegex = (question.id?.includes('n3_listen') || question.id?.startsWith('n_3_exp_') || question.subCategory === 'expression' || question.subCategory === 'quick_response' || question.ruby_options) ? /\s*\[.*?\](?!\()/g : /\s*\[.*?\]/g;
                                const cleanedQuestion = question.question.replace(cleanRegex, '');
                                const defaultPronunciation = (question.q_pronunciation || cleanedQuestion).replace(/[^\S\n]+/g, '');
                                return (
                                    <div style={{ background: 'var(--card-bg)', borderLeft: '6px solid var(--primary)', padding: '20px', marginTop: '10px', marginBottom: '25px', textAlign: 'left', borderRadius: '15px', boxShadow: 'var(--shadow-sm)' }}>
                                        <p style={{ fontWeight: '900', fontSize: '1.3em', color: 'var(--text-primary)', margin: 0 }}>Q: {renderGrammarColoredText(formatWithFurigana(cleanedQuestion, defaultPronunciation, showFurigana), showGrammarColor, showFurigana)}</p>
                                    </div>
                                );
                            })()}



                            {/* Synthetic Audio button is intentionally hidden for listening questions since they provide native audio */}
                            {/* <button className="btn-base btn-primary pulse" onClick={() => playAudioForQuestion(question, playbackRate, result ? '_a' : '_q')} style={{ padding: '20px 40px', fontSize: '1.5em', borderRadius: '50px', display: 'flex', alignItems: 'center', gap: '15px', margin: '0 auto' }}>
                           <span style={{ fontSize: '1.5em' }}>🎧</span> {uiLang === 'en' ? 'Play Synthetic Audio' : '合成音声を再生'}
                        </button> */}

                            {result && question.passage && (
                                <div style={{ marginTop: '30px', background: 'var(--panel-bg)', padding: '20px', borderRadius: '15px' }}>
                                    <p style={{ fontSize: '1.2em', margin: 0, fontWeight: '700' }}>{renderGrammarColoredText((category === 'graded_reader' || question?.category === 'graded_reader') ? question.passage : formatWithFurigana((question.passage || '').replace(/[()]/g, ''), (question.pronunciation || '').replace(/[^\S\n]+/g, '') || (question.hiragana ? question.hiragana[0] : ''), showFurigana), showGrammarColor, showFurigana)}</p>
                                </div>
                            )}
                        </div>
                    ) : question.type === 'toeic_part5' ? (
                        <div style={{ padding: '25px', background: 'var(--card-bg)', borderRadius: '15px', boxShadow: 'var(--shadow-sm)', marginBottom: '30px', borderLeft: '8px solid var(--primary)', textAlign: 'left' }}>
                            <p style={{ fontSize: '1.4em', fontWeight: '800', lineHeight: '1.6', color: 'var(--text-primary)', margin: 0, wordBreak: 'break-word' }}>
                                {distractorFeedback?.highlightClue ? (
                                    <span>
                                        {question.question.split(distractorFeedback.highlightClue).map((part, i, arr) => (
                                            <React.Fragment key={i}>
                                                {renderGrammarColoredText(part, showGrammarColor, result ? true : showFurigana)}
                                                {i < arr.length - 1 && (
                                                    <span className="pulse bg-warning" style={{ color: '#000', padding: '0 5px', borderRadius: '5px' }}>
                                                        {distractorFeedback.highlightClue}
                                                    </span>
                                                )}
                                            </React.Fragment>
                                        ))}
                                    </span>
                                ) : renderGrammarColoredText(question.question, showGrammarColor, result ? true : showFurigana)}
                            </p>
                        </div>
                    ) : question.type === 'reading' ? (
                        <div style={{ position: 'relative' }}>

                            <AnimatePresence>
                                {selectionBox && selectionBox.show && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.8, y: 10 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        style={{
                                            position: 'absolute',
                                            top: selectionBox.top - 20, // Adjust relative to parent
                                            left: 0,
                                            right: 0,
                                            margin: '0 auto',
                                            width: 'max-content',
                                            zIndex: 100,
                                            pointerEvents: 'auto'
                                        }}
                                    >
                                        <button
                                            className="floating-dict-btn"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                callGeminiDictionary(selectedText, question.passage, uiLang, setDictionaryPopup);
                                            }}
                                            disabled={isFetchingDict}
                                        >
                                            🔍 AI Lookup
                                        </button>
                                    </motion.div>
                                )}

                                {dictionaryPopup && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="dict-popup-modal"
                                        style={{
                                            background: 'var(--card-bg)',
                                            border: '2px solid var(--primary)',
                                            borderRadius: '15px',
                                            padding: '15px 20px',
                                            boxShadow: 'var(--shadow-lg)',
                                            marginBottom: '20px',
                                            position: 'relative'
                                        }}
                                    >
                                        <button
                                            onClick={() => { setDictionaryPopup(null); setSelectionBox(null); window.getSelection().removeAllRanges(); }}
                                            style={{ position: 'absolute', top: '10px', right: '15px', background: 'none', border: 'none', fontSize: '1.2em', cursor: 'pointer', color: 'var(--text-muted)' }}
                                        >
                                            ✕
                                        </button>
                                        <h4 style={{ color: 'var(--primary)', margin: '0 0 10px 0', fontSize: '1.1em' }}>🔍 『{selectedText}』</h4>
                                        <p style={{ margin: 0, color: 'var(--text-primary)', fontWeight: '700', lineHeight: '1.5', fontSize: '1.1em' }}>{dictionaryPopup}</p>

                                        {/* Dictionary Ad Placement */}
                                        {!isPremium && (
                                            <div style={{ marginTop: '20px', paddingTop: '15px', borderTop: '2px dashed var(--card-border)', textAlign: 'center', minHeight: '120px' }}>
                                                <p style={{ fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: 'bold', margin: '0 0 10px 0' }}>Advertisement / 広告</p>
                                                {/* GoogleAd replaced with EzoicAd Placeholder 102 (Dictionary Context) */}
                                                <EzoicAd placementId={102} />
                                            </div>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div key={`passage-container-${question ? question.id : 'default'}`} style={{ background: 'var(--panel-bg)', padding: '30px', borderRadius: '25px', lineHeight: '2.2', fontSize: '1.25em', fontWeight: '700', color: 'var(--text-secondary)', whiteSpace: 'pre-wrap', maxHeight: '350px', overflowY: 'auto' }}>
                                <div>{renderGrammarColoredText((category === 'graded_reader' || question?.category === 'graded_reader') ? question.passage : formatWithFurigana((question.passage || '').replace(/[()]/g, ''), (question.pronunciation || '').replace(/[^\S\n]+/g, ' ').trim() || (Array.isArray(question.hiragana) ? question.hiragana[0] : question.hiragana), showFurigana), showGrammarColor, showFurigana)}</div>
                            </div>
                            <div key={`question-container-${question ? question.id : 'default'}`} style={{ background: 'var(--card-bg)', borderLeft: '6px solid var(--primary)', padding: '20px', marginTop: '20px', textAlign: 'left', borderRadius: '15px', boxShadow: 'var(--shadow-sm)' }}>
                                <p style={{ fontWeight: '900', fontSize: '1.3em', color: 'var(--text-primary)', margin: 0 }}>Q: {renderGrammarColoredText(formatWithFurigana(question.question, (question.q_pronunciation || question.question).replace(/[^\S\n]+/g, ' ').trim(), showFurigana), showGrammarColor, showFurigana)}</p>
                            </div>
                        </div>
                    ) : question.type === 'toeic_part6' ? (
                        <div style={{ display: 'flex', flexDirection: 'column', height: '40vh', gap: '15px', marginBottom: '20px' }}>
                            <style>{`
                            @keyframes pulseBlank {
                                0% { box-shadow: 0 0 0 0 rgba(52, 152, 219, 0.4); }
                                70% { box-shadow: 0 0 0 10px rgba(52, 152, 219, 0); }
                                100% { box-shadow: 0 0 0 0 rgba(52, 152, 219, 0); }
                            }
                            .pulse-blank { animation: pulseBlank 2s infinite; border-radius: 4px; }
                        `}</style>
                            <div style={{ flex: '1 1 auto', background: 'var(--panel-bg)', padding: '20px', borderRadius: '20px', overflowY: 'auto', fontSize: '1.15em', lineHeight: '1.8', color: 'var(--text-secondary)', boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.05)', textAlign: 'left', whiteSpace: 'pre-wrap' }}>
                                {question.passage.split(/(\[blank_\d+\])/g).map((part, index) => {
                                    const match = part.match(/\[(blank_\d+)\]/);
                                    if (match) {
                                        const bId = match[1];
                                        const bIndex = question.blanks.findIndex(b => b.id === bId);
                                        const isFilled = filledBlanks[bId];
                                        const isCurrent = bIndex === currentBlankIndex;

                                        if (isFilled) {
                                            return <span key={index} style={{ color: 'var(--primary)', fontWeight: '900', borderBottom: '2px solid var(--primary)', padding: '0 5px', backgroundColor: 'rgba(52, 152, 219, 0.1)' }}>{isFilled}</span>;
                                        } else {
                                            return (
                                                <span key={index} id={bId} className={isCurrent ? "pulse-blank" : ""} style={{ display: 'inline-block', minWidth: '80px', height: '1.2em', borderBottom: '2px dashed ' + (isCurrent ? 'var(--primary)' : 'var(--text-muted)'), margin: '0 5px', verticalAlign: 'bottom', backgroundColor: isCurrent ? 'rgba(52, 152, 219, 0.15)' : 'transparent', transition: 'all 0.3s', position: 'relative' }}>
                                                    {isCurrent && <span style={{ fontSize: '0.6em', color: 'var(--primary)', position: 'absolute', top: '-18px', left: '50%', transform: 'translateX(-50%)', fontWeight: 'bold' }}>Target</span>}
                                                </span>
                                            );
                                        }
                                    }
                                    let renderedPart = part;
                                    const currentBlankObj = question.blanks[currentBlankIndex];
                                    const ev = currentBlankObj?.evidence_highlight;
                                    if (ev && (result || hasUsedHint)) {
                                        let cleanEv = ev;
                                        if (typeof cleanEv === 'string') { cleanEv = cleanEv.replace(/\\n/g, '\n'); }

                                        if (part.includes(cleanEv)) {
                                            const parts = part.split(cleanEv);
                                            renderedPart = (
                                                <span>
                                                    {parts.map((p, i) => (
                                                        <React.Fragment key={i}>
                                                            {i > 0 && <span className={result ? "evidence-highlight" : "evidence-flash"} style={{ borderBottom: result ? '3px solid #f1c40f' : 'none', background: 'rgba(241, 196, 15, 0.4)', padding: '0 4px', borderRadius: '4px', fontWeight: 'bold', position: 'relative', display: 'inline-block' }}>
                                                                {cleanEv}
                                                            </span>}
                                                            {p}
                                                        </React.Fragment>
                                                    ))}
                                                </span>
                                            );
                                        }
                                    }
                                    return <span key={index}>{renderedPart}</span>;
                                })}
                            </div>
                        </div>
                    ) : question.type === 'toeic_part7' ? (
                        <div style={{ display: 'flex', flexDirection: 'column', height: '45vh', gap: '15px', marginBottom: '20px' }}>
                            <style>{`
                            @keyframes evidenceFlash {
                                0% { background-color: transparent; }
                                20% { background-color: rgba(241, 196, 15, 0.6); }
                                100% { background-color: rgba(241, 196, 15, 0.2); }
                            }
                            .evidence-highlight { animation: evidenceFlash 1.5s ease-out forwards; }
                        `}</style>
                            {(() => {
                                // Split passage into documents for multi-passage view
                                const docs = (question.passage || '').split(/\n={3,}\n/).map(d => d.trim()).filter(d => d.length > 0);
                                const isMultiDoc = docs.length > 1;
                                const currentQ = question.questions[currentBlankIndex] || question.questions[question.questions.length - 1];
                                const rawEv = currentQ?.evidenceText || currentQ?.evidence_highlight;

                                // Render passage text with optional evidence highlighting
                                const renderDocContent = (docText) => {
                                    if (rawEv && (result || hasUsedHint)) {
                                        let ev = rawEv;
                                        if (typeof ev === 'string') { ev = ev.replace(/\\n/g, '\n'); }
                                        const parts = docText.split(ev);
                                        if (parts.length > 1) {
                                            return (
                                                <span>
                                                    {parts.map((p, i) => (
                                                        <React.Fragment key={i}>
                                                            {i > 0 && <span className={result ? "evidence-highlight" : "evidence-flash"} style={{ borderBottom: result ? '3px solid #f1c40f' : 'none', background: 'rgba(241, 196, 15, 0.4)', padding: '0 4px', borderRadius: '4px', fontWeight: 'bold', position: 'relative', display: 'inline-block' }}>
                                                                {ev}
                                                            </span>}
                                                            {p}
                                                        </React.Fragment>
                                                    ))}
                                                </span>
                                            );
                                        }
                                    }
                                    return <span>{docText}</span>;
                                };

                                const docLabels = ['📄 Document 1', '📋 Document 2', '📑 Document 3'];
                                const safeTab = Math.min(activeDocTab, docs.length - 1);

                                return (
                                    <div style={{ flex: '1 1 60%', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
                                        {/* Tab bar for multi-doc */}
                                        {isMultiDoc && (
                                            <div style={{
                                                display: 'flex',
                                                gap: '4px',
                                                marginBottom: '0',
                                                background: 'var(--card-bg)',
                                                padding: '4px',
                                                borderRadius: '16px 16px 0 0',
                                                border: '1px solid var(--card-border)',
                                                borderBottom: 'none'
                                            }}>
                                                {docs.map((_, i) => {
                                                    // Check if evidence is in this doc
                                                    const hasEvidence = rawEv && (result || hasUsedHint) && docs[i].includes(rawEv);
                                                    return (
                                                        <button
                                                            key={i}
                                                            onClick={() => setActiveDocTab(i)}
                                                            style={{
                                                                flex: 1,
                                                                padding: '10px 8px',
                                                                fontSize: '0.8em',
                                                                fontWeight: safeTab === i ? '900' : '700',
                                                                border: 'none',
                                                                borderRadius: '12px',
                                                                cursor: 'pointer',
                                                                background: safeTab === i
                                                                    ? 'linear-gradient(135deg, var(--primary), rgba(52,152,219,0.8))'
                                                                    : 'transparent',
                                                                color: safeTab === i ? '#fff' : 'var(--text-muted)',
                                                                transition: 'all 0.2s ease',
                                                                position: 'relative'
                                                            }}
                                                        >
                                                            {docLabels[i] || `Doc ${i + 1}`}
                                                            {hasEvidence && safeTab !== i && (
                                                                <span style={{
                                                                    position: 'absolute',
                                                                    top: '4px',
                                                                    right: '8px',
                                                                    width: '8px',
                                                                    height: '8px',
                                                                    borderRadius: '50%',
                                                                    background: '#f1c40f',
                                                                    boxShadow: '0 0 6px rgba(241,196,15,0.6)'
                                                                }} />
                                                            )}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        )}
                                        {/* Passage content */}
                                        <div style={{
                                            flex: '1 1 auto',
                                            background: 'var(--panel-bg)',
                                            padding: '20px',
                                            borderRadius: isMultiDoc ? '0 0 20px 20px' : '20px',
                                            overflowY: 'auto',
                                            fontSize: '1.1em',
                                            lineHeight: '1.7',
                                            color: 'var(--text-secondary)',
                                            boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.05)',
                                            textAlign: 'left',
                                            whiteSpace: 'pre-wrap',
                                            border: isMultiDoc ? '1px solid var(--card-border)' : 'none',
                                            borderTop: isMultiDoc ? 'none' : undefined
                                        }}>
                                            {renderDocContent(isMultiDoc ? docs[safeTab] : docs[0])}
                                        </div>
                                        {/* Multi-doc indicator */}
                                        {isMultiDoc && (
                                            <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', marginTop: '8px' }}>
                                                {docs.map((_, i) => (
                                                    <div key={i} style={{
                                                        width: safeTab === i ? '20px' : '8px',
                                                        height: '8px',
                                                        borderRadius: '4px',
                                                        background: safeTab === i ? 'var(--primary)' : 'var(--card-border)',
                                                        transition: 'all 0.3s ease'
                                                    }} />
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                );
                            })()}
                            <div style={{ background: 'var(--card-bg)', borderLeft: '6px solid var(--primary)', padding: '15px', borderRadius: '15px', boxShadow: 'var(--shadow-sm)', flexShrink: 0, textAlign: 'left' }}>
                                <div style={{ fontSize: '0.85em', color: 'var(--text-muted)', fontWeight: 'bold', marginBottom: '5px' }}>Question {Math.min(currentBlankIndex + 1, question.questions.length)} of {question.questions.length}</div>
                                <p style={{ fontWeight: '900', fontSize: '1.15em', color: 'var(--text-primary)', margin: 0 }}>{question.questions[Math.min(currentBlankIndex, question.questions.length - 1)].question}</p>
                            </div>
                        </div>
                    ) : question.type === 'listening_image_parent' ? (
                        <div style={{ textAlign: 'center', padding: '10px 0' }}>
                            <div style={{ textAlign: 'center', padding: '20px 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                {!result && (
                                    <p style={{ color: 'var(--text-muted)', fontWeight: 'bold', marginBottom: '30px' }}>
                                        {uiLang === 'en' ? 'Listen to the audio and answer' : '音声を聞いて答えましょう'}
                                    </p>
                                )}
                                <audio
                                    ref={audioRef}
                                    src={question.audio}
                                    controls
                                    controlsList="nodownload"
                                    preload="auto"
                                    onEnded={() => { setIsAutoplayBlocked(false); }}
                                    style={{ width: '100%', maxWidth: '350px', outline: 'none', borderRadius: '30px', boxShadow: 'var(--shadow-sm)', backgroundColor: 'var(--panel-bg)', marginBottom: '15px' }}
                                />

                                <div style={{ display: 'flex', justifyContent: 'center', gap: '5px', marginBottom: '15px' }}>
                                    {[{ label: '🐢', rate: 0.8 }, { label: '🚶', rate: 1.0 }, { label: '🐇', rate: 1.25 }].map(speed => (
                                        <button
                                            key={speed.rate}
                                            className={`btn-base ${playbackRate === speed.rate ? 'btn-primary' : 'btn-outline'}`}
                                            onClick={() => {
                                                setPlaybackRate(speed.rate);
                                                if (audioRef.current) audioRef.current.playbackRate = speed.rate;
                                            }}
                                            style={{ padding: '8px 15px', borderRadius: '15px', fontSize: '0.9em' }}
                                            title={`Speed: ${speed.rate}x`}
                                        >
                                            {speed.label}
                                        </button>
                                    ))}
                                </div>

                                <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
                                    <button
                                        className="btn-base btn-outline"
                                        onClick={() => { if (audioRef.current) audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 5); }}
                                        style={{ padding: '8px 20px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '5px' }}
                                    >
                                        ⏪ 5秒戻る
                                    </button>
                                    <button
                                        className="btn-base btn-outline"
                                        onClick={() => { if (audioRef.current) audioRef.current.currentTime = Math.min(audioRef.current.duration ? audioRef.current.duration : 999, audioRef.current.currentTime + 5); }}
                                        style={{ padding: '8px 20px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '5px' }}
                                    >
                                        5秒進む ⏩
                                    </button>
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: window.innerWidth < 768 ? 'column' : 'row', gap: '20px', alignItems: 'center', justifyContent: 'center' }}>
                                <div style={{ flex: '1 1 auto', width: '100%', maxWidth: '400px', position: 'relative', margin: '0 auto', backgroundColor: 'var(--panel-bg)', borderRadius: '15px', display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: '2px', border: '4px solid var(--text-primary)', overflow: 'hidden' }}>
                                    {[0, 1, 2, 3].map((index) => (
                                        <div key={index} style={{ border: '2px solid var(--text-primary)', position: 'relative', padding: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'white' }}>
                                            <span style={{ position: 'absolute', top: '10px', left: '10px', fontWeight: '900', fontSize: '1.5em', color: 'var(--text-primary)' }}>{index + 1}</span>
                                            {question.choice_svg_data && <JLPTImageChoice choice_svg_data={question.choice_svg_data} optionIndex={index} />}
                                        </div>
                                    ))}
                                    {result && (
                                        <div style={{
                                            position: 'absolute',
                                            top: ['1', '2'].includes(question.correctAnswer) ? '0%' : '50%',
                                            bottom: ['1', '2'].includes(question.correctAnswer) ? '50%' : '0%',
                                            left: ['1', '3'].includes(question.correctAnswer) ? '0%' : '50%',
                                            right: ['1', '3'].includes(question.correctAnswer) ? '50%' : '0%',
                                            backgroundColor: result.isCorrect ? 'rgba(46, 204, 113, 0.4)' : 'rgba(231, 76, 60, 0.4)',
                                            border: `5px solid ${result.isCorrect ? 'var(--success)' : 'var(--danger)'}`,
                                            zIndex: 10,
                                            pointerEvents: 'none',
                                        }} />
                                    )}
                                </div>
                            </div>

                            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '15px' }}>
                                <button className="btn-base btn-outline" onClick={() => { if (audioRef.current) audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 5); }} style={{ padding: '8px 20px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                    ⏪ 5秒戻る
                                </button>
                                <button className="btn-base btn-outline" onClick={() => { if (audioRef.current) audioRef.current.currentTime += 5; }} style={{ padding: '8px 20px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                    5秒進む ⏩
                                </button>
                            </div>

                            {result && (
                                <div style={{ marginTop: '20px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    <button onClick={() => setShowScript(!showScript)} className="btn-base" style={{ padding: '8px 16px', borderRadius: '20px', fontSize: '0.9em', fontWeight: 'bold', background: 'var(--panel-bg)', color: 'var(--text-secondary)', border: '2px solid var(--card-border)' }}>
                                        {showScript ? '🙈 Hide Script' : '👁️ Show Script'}
                                    </button>
                                    <AnimatePresence>
                                        {showScript && (
                                            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} style={{ overflow: 'hidden', width: '100%', maxWidth: '90%' }}>
                                                <div style={{ marginTop: '15px', padding: '20px', backgroundColor: '#fdfdfd', borderRadius: '15px', color: 'var(--text-primary)', fontSize: '1.2em', fontWeight: 'bold', border: '1px solid var(--card-border)', boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.03)', textAlign: 'left', whiteSpace: 'pre-wrap' }}>
                                                    {renderGrammarColoredText(question.audioText, false, isAutoKanaEnabled)}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            )}
                        </div>
                    ) : question.type === 'syntax' ? (
                        (() => {
                            let prefix = '';
                            let suffix = '';
                            let starIndex = 2;
                            try {
                                const match = question.display.match(/^(.*?)(＿＿|★)[\s　]*(＿＿|★)[\s　]*(＿＿|★)[\s　]*(＿＿|★)(.*)$/);
                                if (match) {
                                    prefix = match[1];
                                    const slotsMarker = [match[2], match[3], match[4], match[5]];
                                    starIndex = slotsMarker.findIndex(s => s.includes('★'));
                                    suffix = match[6];
                                }
                            } catch (e) { }

                            const handleSlotTap = (index) => {
                                if (result) return;
                                const item = syntaxSlots[index];
                                if (!item) return;
                                playHapticTick();
                                const newSlots = [...syntaxSlots];
                                newSlots[index] = null;
                                setSyntaxSlots(newSlots);
                                setSyntaxAvailableChoices([...syntaxAvailableChoices, item]);
                            };

                            const playHapticTick = () => {
                                if (globalAudioMuted) return;
                                try {
                                    const audioCtx = window.sharedClickCtx || (window.sharedClickCtx = new (window.AudioContext || window.webkitAudioContext)());
                                    if (audioCtx.state === 'suspended') audioCtx.resume();

                                    const t = audioCtx.currentTime;

                                    // Idea 1: The 'Click' (High Frequency Transient for plastic interlocking friction)
                                    const clickOsc = audioCtx.createOscillator();
                                    const clickGain = audioCtx.createGain();
                                    clickOsc.connect(clickGain);
                                    clickGain.connect(audioCtx.destination);

                                    clickOsc.type = 'square';
                                    clickOsc.frequency.setValueAtTime(1500, t);
                                    clickOsc.frequency.exponentialRampToValueAtTime(300, t + 0.015);

                                    clickGain.gain.setValueAtTime(0.1, t);
                                    clickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.015);

                                    clickOsc.start(t);
                                    clickOsc.stop(t + 0.015);

                                    // Idea 5 & 1: The 'Thud' (Deep Sub-bass Resonance) with Taptic Braking Curve
                                    const thudOsc = audioCtx.createOscillator();
                                    const thudGain = audioCtx.createGain();
                                    thudOsc.connect(thudGain);
                                    thudGain.connect(audioCtx.destination);

                                    thudOsc.type = 'triangle';
                                    thudOsc.frequency.setValueAtTime(150, t);
                                    thudOsc.frequency.exponentialRampToValueAtTime(20, t + 0.04);

                                    // Idea 5: Custom Taptic Braking Curve (replaces generic exponential decay)
                                    // Simulates the initial magnetic jolt and immediate counter-phase braking
                                    const curve = new Float32Array([0.0, 1.0, 0.4, 0.6, 0.1, 0.05, 0.01, 0.0]);
                                    thudGain.gain.setValueCurveAtTime(curve, t, 0.04);

                                    thudOsc.start(t);
                                    thudOsc.stop(t + 0.04);

                                } catch (e) { }
                            };

                            const handleChoiceTap = (choice) => {
                                if (result) return;
                                const emptyIndex = syntaxSlots.findIndex(s => s === null);
                                if (emptyIndex === -1) return; // Full

                                // Haptic Feedback (Vibration + Pseudo-Audio Tick)
                                playHapticTick();

                                const newSlots = [...syntaxSlots];
                                newSlots[emptyIndex] = choice;
                                setSyntaxSlots(newSlots);

                                const newChoices = [...syntaxAvailableChoices];
                                const choiceIdx = newChoices.findIndex(c => c === choice);
                                if (choiceIdx > -1) newChoices.splice(choiceIdx, 1);
                                setSyntaxAvailableChoices(newChoices);

                                // If this tap filled the last slot, auto-submit!
                                if (newSlots.every(s => s !== null)) {
                                    const userAnswer = starIndex > -1 ? newSlots[starIndex] : newSlots.find(s => s !== null);
                                    const normalizeFurigana = (str) => typeof str === 'string' ? str.replace(/\(.*?\)/g, '').replace(/（.*?）/g, '').replace(/[^\S\n]+/g, '') : str;

                                    // Primary: Enforce array strictness, parsing cleanly without furigana traps.
                                    const hasValidAnswersArray = Array.isArray(question.answers) && question.answers.length > 0 && Array.isArray(question.answers[0]);

                                    const isAlternateCorrect = hasValidAnswersArray && question.answers.some(ans => Array.isArray(ans) && newSlots.length === ans.length && newSlots.every((slot, idx) => normalizeFurigana(slot) === normalizeFurigana(ans[idx])));

                                    // Fallback: If legacy data only has the right sequence stored in choices (and no valid answers array), accept it.
                                    const isCanonicalCorrect = !hasValidAnswersArray && newSlots.every((slot, idx) => slot === question.choices[idx]);

                                    const isCorrect = isAlternateCorrect || isCanonicalCorrect;

                                    if (isCorrect) {
                                        // Idea 3: Haptic success
                                        if (navigator.vibrate) try { navigator.vibrate([15, 30, 15]); } catch (e) { }

                                        // Idea 1 & 2: Native Audio Auto-Sync & Karaoke Shadowing (Decoupled)
                                        try {
                                            stopAllAudio();
                                            const successAudio = new Audio(`/sounds/n3/${question.id}_q.mp3`);
                                            successAudio.play().catch(() => { });
                                        } catch (e) { }

                                        // Detached visual cadence ensures animation runs even if audio fails
                                        setSyntaxKaraokeIndex(0);
                                        setTimeout(() => setSyntaxKaraokeIndex(1), 450);
                                        setTimeout(() => setSyntaxKaraokeIndex(2), 900);
                                        setTimeout(() => setSyntaxKaraokeIndex(3), 1350);
                                        setTimeout(() => {
                                            setSyntaxKaraokeIndex(4);
                                            // Universal Smart-Scroll ensuring the Result Bubble is centered properly under the active syntax area.
                                            const bubble = document.getElementById("syntax-result-bubble") || document.getElementById("syntax-next-btn");
                                            if (bubble) bubble.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                        }, 1800);

                                        submitAnswer(userAnswer);
                                    } else {
                                        // Idea 3: Haptic heavy error
                                        if (navigator.vibrate) try { navigator.vibrate([50, 50, 50]); } catch (e) { }

                                        setSyntaxShakeEffect(true);
                                        // Play a generic error sound if available or use beep
                                        try {
                                            const audio = new Audio('/sounds/error.mp3');
                                            audio.play().catch(() => { });
                                        } catch (e) { }

                                        setTimeout(() => {
                                            setSyntaxShakeEffect(false);
                                            // DO NOT invoke submitAnswer. Reset slots and reshuffle docks instantly!
                                            setSyntaxSlots(new Array(4).fill(null));

                                            // Quick reshuffle without complex deadlocking checks
                                            const reshuffled = [...question.choices].sort(() => Math.random() - 0.5);
                                            setSyntaxDockOrder(reshuffled);
                                            setSyntaxAvailableChoices([...reshuffled]); // Restore all words to available
                                        }, 500);
                                    }
                                }
                            };

                            return (
                                <motion.div
                                    animate={syntaxShakeEffect ? { x: [-10, 10, -10, 10, 0] } : {}}
                                    transition={{ duration: 0.4 }}
                                    style={{ textAlign: 'center', padding: '20px 0' }}
                                >
                                    {/* <p style={{ color: 'var(--text-muted)', fontWeight: 'bold', marginBottom: '20px' }}>{I18N.syntax_desc[uiLang]}</p> */}
                                    {/* <p style={{ fontSize: '1.3em', color: 'var(--text-primary)', fontWeight: '800', marginBottom: '30px' }}>
                                        {renderEnglishAnswers(question.english)}
                                    </p> */}

                                    {/* The Builder Area */}
                                    <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '10px', margin: '30px 0', fontSize: '1.4em', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                                        {prefix && <span>{renderGrammarColoredText(prefix, false, typeof result !== 'undefined' && result !== null ? true : showFurigana)}</span>}
                                        {syntaxSlots.map((slotContent, idx) => {
                                            const isStar = idx === starIndex;
                                            const ST_COLORS = ['#FF5A5A', '#3296FF', '#FFAA00', '#32C864'];
                                            const isKaraokeActive = (syntaxKaraokeIndex === 4 || syntaxKaraokeIndex >= idx) && slotContent;
                                            const isCurrentKaraoke = syntaxKaraokeIndex === idx && slotContent;
                                            return (
                                                <motion.div
                                                    key={`slot-${idx}`}
                                                    whileTap={!result && slotContent ? { scale: 0.92 } : {}}
                                                    onTouchStart={(e) => {
                                                        if (!result && slotContent && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
                                                            try { navigator.vibrate([15, 30, 15]); } catch (err) { }
                                                        }
                                                    }}
                                                    onMouseDown={(e) => {
                                                        // Fallback for desktop testing visual haptics if needed, though whileTap covers it
                                                    }}
                                                    onClick={() => handleSlotTap(idx)}
                                                    animate={
                                                        isStar && !slotContent
                                                            ? { boxShadow: ['0 0 0px rgba(241, 196, 15, 0)', '0 0 20px rgba(241, 196, 15, 0.6)', '0 0 0px rgba(241, 196, 15, 0)'] }
                                                            : {}
                                                    }
                                                    transition={
                                                        isStar && !slotContent
                                                            ? { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
                                                            : { duration: 0.2 }
                                                    }
                                                    style={{
                                                        minWidth: '60px',
                                                        height: '50px',
                                                        padding: '0 15px',
                                                        border: isStar ? '2px solid var(--star-color, #f1c40f)' : '2px dashed var(--card-border)',
                                                        borderRadius: '10px',
                                                        display: 'grid', // Idea 3: Grid overlap trick
                                                        placeItems: 'center', // Centers text vertically and horizontally
                                                        backgroundColor: isKaraokeActive ? ST_COLORS[idx % 4] : (slotContent ? 'var(--btn-bg)' : 'transparent'),
                                                        cursor: (!result && slotContent) ? 'pointer' : 'default',
                                                        boxShadow: isKaraokeActive ? `0 0 15px ${ST_COLORS[idx % 4]}80` : (slotContent ? '0 4px 6px rgba(0,0,0,0.1)' : 'none'),
                                                        color: isKaraokeActive ? '#FFF' : (slotContent ? 'var(--text-primary)' : 'transparent'),
                                                        fontWeight: 'bold',
                                                        transform: isCurrentKaraoke ? 'scale(1.15) translateY(-5px)' : 'scale(1)',
                                                        zIndex: isCurrentKaraoke ? 10 : 1,
                                                    }}
                                                >
                                                    {/* Idea 3: Invisible Correct Answer (Max Size) Skeleton */}
                                                    {/* This natively reserves the maximum width any choice could take, perfectly preventing layout shifts without hardcoded pixels */}
                                                    {(question.choices || []).map((c, i) => (
                                                        <span key={`skeleton-${i}`} style={{ gridArea: '1 / 1', visibility: 'hidden', pointerEvents: 'none', whiteSpace: 'nowrap' }}>
                                                            {renderGrammarColoredText(c, false, typeof result !== 'undefined' && result !== null ? true : showFurigana, [], isKaraokeActive)}
                                                        </span>
                                                    ))}

                                                    {/* The Actual Visible Content */}
                                                    <span style={{ gridArea: '1 / 1', whiteSpace: 'nowrap' }}>
                                                        {slotContent ? renderGrammarColoredText(slotContent, false, typeof result !== 'undefined' && result !== null ? true : showFurigana, [], isKaraokeActive) : (isStar ? '★' : ' ')}
                                                    </span>
                                                </motion.div>
                                            );
                                        })}
                                        {suffix && <span>{renderGrammarColoredText(suffix, false, typeof result !== 'undefined' && result !== null ? true : showFurigana)}</span>}
                                    </div>

                                    {/* The Choices Area (Premium Hybrid: Docks + Ghosts) */}
                                    {!result && (() => {
                                        const choiceCounts = {};
                                        syntaxAvailableChoices.forEach(c => { choiceCounts[c] = (choiceCounts[c] || 0) + 1; });

                                        const mappedChoices = (syntaxDockOrder && syntaxDockOrder.length > 0 ? syntaxDockOrder : question.choices || []).map((choice, i) => {
                                            if (choiceCounts[choice] > 0) {
                                                choiceCounts[choice]--;
                                                return { choice, isUsed: false, key: `dock-${i}` };
                                            } else {
                                                return { choice, isUsed: true, key: `dock-${i}` };
                                            }
                                        });

                                        return (
                                            <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: '15px', marginTop: '40px', minHeight: '60px' }}>
                                                {mappedChoices.map((item) => (
                                                    <div
                                                        key={item.key}
                                                        style={{
                                                            position: 'relative',
                                                            borderRadius: '12px',
                                                            border: '2px dashed var(--card-border)',
                                                            backgroundColor: 'rgba(0,0,0,0.02)',
                                                            display: 'flex',
                                                            justifyContent: 'center',
                                                            alignItems: 'center',
                                                            padding: '10px 20px',
                                                            fontSize: '1.2em'
                                                        }}
                                                    >
                                                        {/* Ghost Dimension Placeholder */}
                                                        <span style={{
                                                            color: 'var(--text-muted)',
                                                            opacity: item.isUsed ? 0.35 : 0,
                                                            fontWeight: 'bold',
                                                            visibility: item.isUsed ? 'visible' : 'hidden',
                                                            transition: 'opacity 0.3s ease'
                                                        }}>
                                                            {renderGrammarColoredText(item.choice, false, typeof result !== 'undefined' && result !== null ? true : showFurigana)}
                                                        </span>

                                                        <motion.button
                                                            className="btn-base"
                                                            whileTap={!item.isUsed ? { scale: 0.92 } : {}}
                                                            onTouchStart={(e) => {
                                                                if (!item.isUsed && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
                                                                    try { navigator.vibrate([15, 30, 15]); } catch (err) { }
                                                                }
                                                            }}
                                                            onClick={() => !item.isUsed && handleChoiceTap(item.choice)}
                                                            initial={false}
                                                            animate={{ opacity: item.isUsed ? 0 : 1, scale: item.isUsed ? 0.8 : 1 }}
                                                            transition={{ duration: 0.15 }}
                                                            style={{
                                                                position: 'absolute',
                                                                top: '-2px', left: '-2px', right: '-2px', bottom: '-2px',
                                                                width: 'calc(100% + 4px)',
                                                                height: 'calc(100% + 4px)',
                                                                padding: '10px 20px',
                                                                fontSize: '1em',
                                                                backgroundColor: 'var(--card-bg)',
                                                                color: 'var(--text-primary)',
                                                                border: '2px solid var(--btn-bg)',
                                                                borderRadius: '12px',
                                                                boxShadow: 'var(--shadow-sm)',
                                                                cursor: item.isUsed ? 'default' : 'pointer',
                                                                pointerEvents: item.isUsed ? 'none' : 'auto',
                                                                display: 'flex',
                                                                justifyContent: 'center',
                                                                alignItems: 'center',
                                                                margin: 0
                                                            }}
                                                        >
                                                            {renderGrammarColoredText(item.choice, false, typeof result !== 'undefined' && result !== null ? true : showFurigana)}
                                                        </motion.button>
                                                    </div>
                                                ))}
                                            </div>
                                        );
                                    })()}


                                </motion.div>
                            );
                        })()
                    ) : (question.type === 'kanji' || question.type === 'kanji_reading') ? (
                        <div style={{ margin: '40px 0', textAlign: 'center' }}>
                            <p style={{ color: 'var(--text-muted)', fontWeight: 'bold', marginBottom: '20px' }}>
                                {(question.mode === 'JP_TO_EN')
                                    ? (uiLang === 'en'
                                        ? (inputMode === 'typing' ? 'Type the English translation for:' : 'Choose the English translation for:')
                                        : '英語の意味を選んでください：')
                                    : (uiLang === 'en'
                                        ? 'How do you read this Kanji?'
                                        : 'この漢字の読み方は？')}
                            </p>
                            <div style={{ position: 'relative', display: 'inline-block' }}>
                                {result !== null && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 15, x: "-50%", scale: 0.8 }}
                                        animate={{ opacity: 1, y: 0, x: "-50%", scale: 1 }}
                                        whileHover={{ scale: 1.05, x: "-50%" }}
                                        whileTap={{ scale: 0.95, x: "-50%" }}
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                        onClick={() => {
                                            if (!globalAudioMuted) {
                                                if (question.type === 'kanji' || question.type === 'kanji_reading') {
                                                    playAudioForQuestion(question, playbackRate || 1, '_a');
                                                } else {
                                                    const audio = new Audio(`/assets/audio/voice_${question?.id}.mp3`);
                                                    audio.playbackRate = playbackRate || 1;
                                                    trackAudio(audio);
                                                    audio.play().catch(e => console.log("Reading block:", e));
                                                }
                                            }
                                        }}
                                        style={{
                                            position: 'absolute',
                                            top: '100%',
                                            marginTop: '15px',
                                            left: '50%',
                                            textAlign: 'center',
                                            fontSize: '1.2em',
                                            color: 'var(--primary)',
                                            fontWeight: '900',
                                            letterSpacing: '2px',
                                            textShadow: 'none',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '6px',
                                            whiteSpace: 'nowrap',
                                            zIndex: 10
                                        }}
                                    >
                                        <span style={{ fontSize: '1em', opacity: 0.9 }}>🔊</span>
                                        <span>{Array.isArray(question?.hiragana) ? question?.hiragana?.[0] : question?.hiragana}</span>
                                    </motion.div>
                                )}
                                <h2 style={{ fontSize: '3.5em', margin: 0, color: 'var(--text-primary)', fontWeight: '700', letterSpacing: '-1px' }}>
                                    {(question.mode === 'JP_TO_EN' && !question.correct && question.english)
                                        ? renderGrammarColoredText(formatWithFurigana(getDisplayText(question), question?.pronunciation || (question.type === 'syntax' ? getSyntaxCorrectSentence(question) : (Array.isArray(question?.hiragana) ? question?.hiragana?.[0] : question?.hiragana)) || "", true), showGrammarColor, true)
                                        : getDisplayText(question)
                                    }
                                </h2>
                            </div>
                        </div>
                    ) : (question.type === 'kana' || question.type === 'kana_word') ? (
                        <div style={{ margin: '30px 0', textAlign: 'center' }}>
                            <p style={{ color: 'var(--text-muted)', fontWeight: 'bold', marginBottom: '10px', fontSize: '1.1rem' }}>
                                {question.type === 'kana_word'
                                    ? (uiLang === 'en' ? 'What does this Katakana word mean?' : 'このカタカナ語の意味は？')
                                    : (uiLang === 'en' ? 'What is this character?' : 'この文字のローマ字は？')}
                            </p>
                            {/* Row indicator */}
                            {question.row && question.row !== 'combo' && (
                                <div style={{ marginBottom: '15px' }}>
                                    <span style={{
                                        display: 'inline-block',
                                        padding: '4px 14px',
                                        borderRadius: '20px',
                                        fontSize: '0.85rem',
                                        fontWeight: '700',
                                        background: {
                                            a: 'rgba(255,107,107,0.15)', ka: 'rgba(255,160,122,0.15)', sa: 'rgba(255,217,61,0.15)',
                                            ta: 'rgba(107,203,119,0.15)', na: 'rgba(77,150,255,0.15)', ha: 'rgba(155,89,182,0.15)',
                                            ma: 'rgba(231,76,60,0.15)', ya: 'rgba(26,188,156,0.15)', ra: 'rgba(52,152,219,0.15)',
                                            wa: 'rgba(149,165,166,0.15)'
                                        }[question.row] || 'rgba(255,255,255,0.1)',
                                        color: {
                                            a: '#FF6B6B', ka: '#FFA07A', sa: '#FFD93D', ta: '#6BCB77', na: '#4D96FF',
                                            ha: '#9B59B6', ma: '#E74C3C', ya: '#1ABC9C', ra: '#3498DB', wa: '#95A5A6'
                                        }[question.row] || 'var(--text-muted)',
                                        border: `1px solid ${{
                                                a: '#FF6B6B', ka: '#FFA07A', sa: '#FFD93D', ta: '#6BCB77', na: '#4D96FF',
                                                ha: '#9B59B6', ma: '#E74C3C', ya: '#1ABC9C', ra: '#3498DB', wa: '#95A5A6'
                                            }[question.row] || 'var(--card-border)'}30`
                                    }}>
                                        {question.row.toUpperCase()} 行 {question.kanaType === 'hiragana' ? '(ひらがな)' : '(カタカナ)'}
                                    </span>
                                </div>
                            )}
                            {/* Giant character display */}
                            <div style={{
                                position: 'relative',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: 'clamp(180px, 40vw, 280px)',
                                height: 'clamp(180px, 40vw, 280px)',
                                borderRadius: '30px',
                                background: `radial-gradient(circle at 30% 30%, ${{
                                        a: 'rgba(255,107,107,0.08)', ka: 'rgba(255,160,122,0.08)', sa: 'rgba(255,217,61,0.08)',
                                        ta: 'rgba(107,203,119,0.08)', na: 'rgba(77,150,255,0.08)', ha: 'rgba(155,89,182,0.08)',
                                        ma: 'rgba(231,76,60,0.08)', ya: 'rgba(26,188,156,0.08)', ra: 'rgba(52,152,219,0.08)',
                                        wa: 'rgba(149,165,166,0.08)'
                                    }[question.row] || 'rgba(255,255,255,0.05)'}, transparent)`,
                                border: '2px solid var(--card-border)',
                                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                                margin: '0 auto 20px',
                            }}>
                                <span style={{
                                    fontSize: question.type === 'kana_word' ? 'clamp(2.5rem, 8vw, 4rem)' : 'clamp(6rem, 18vw, 10rem)',
                                    fontWeight: '300',
                                    lineHeight: 1,
                                    color: 'var(--text-primary)',
                                    fontFamily: '"Noto Sans JP", "Hiragino Kaku Gothic Pro", sans-serif',
                                }}>
                                    {question.japanese}
                                </span>
                                {question.hint && (
                                    <span style={{ fontSize: '1rem', color: 'var(--text-muted)', marginTop: '8px', fontStyle: 'italic' }}>
                                        {question.hint}
                                    </span>
                                )}
                            </div>
                            {/* TTS Pronunciation Button */}
                            <div style={{ marginBottom: '10px' }}>
                                <button
                                    onClick={() => {
                                        const u = new SpeechSynthesisUtterance(question.pronunciation || question.japanese);
                                        u.lang = 'ja-JP';
                                        u.rate = 0.8;
                                        window.speechSynthesis.cancel();
                                        window.speechSynthesis.speak(u);
                                    }}
                                    style={{
                                        display: 'inline-flex', alignItems: 'center', gap: '6px',
                                        padding: '8px 20px', borderRadius: '20px', border: '1px solid var(--card-border)',
                                        background: 'var(--card-bg)', color: 'var(--text-secondary)',
                                        cursor: 'pointer', fontSize: '1rem', fontWeight: '600',
                                        transition: 'all 0.2s ease',
                                    }}
                                    onMouseOver={e => { e.currentTarget.style.background = 'var(--primary)'; e.currentTarget.style.color = '#fff'; }}
                                    onMouseOut={e => { e.currentTarget.style.background = 'var(--card-bg)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                                    className="btn-scale"
                                >
                                    🔊 発音を聞く
                                </button>
                            </div>
                            {/* Mnemonic hint (after answer) */}
                            {result && question.mnemonic && (
                                <div style={{
                                    marginTop: '10px',
                                    padding: '12px 20px',
                                    background: 'var(--card-bg)',
                                    borderRadius: '14px',
                                    border: '1px solid var(--card-border)',
                                    maxWidth: '400px',
                                    margin: '10px auto',
                                }}>
                                    <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                                        <span style={{ fontWeight: '800' }}>💡 </span>
                                        🇺🇸 {question.mnemonic.en}<br />
                                        🇯🇵 {question.mnemonic.ja}
                                    </p>
                                    {/* Show pair character */}
                                    {(question.katakana || question.hiragana) && (
                                        <p style={{ margin: '6px 0 0', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                            {question.kanaType === 'hiragana' ? `カタカナ: ${question.katakana}` : `ひらがな: ${question.hiragana}`}
                                        </p>
                                    )}
                                </div>
                            )}
                            {/* Stroke Order Animation (after answer, all kana) */}
                            {result !== null && question.type === 'kana' && (
                                <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'center' }}>
                                    <KanaStrokeView character={question.japanese} size={140} autoPlay={true} />
                                </div>
                            )}
                        </div>
                    ) : question.type === 'demo_cpm' ? (
                        <div style={{ margin: '40px 0', textAlign: 'center' }}>
                            <p style={{ color: 'var(--text-muted)', fontWeight: 'bold', marginBottom: '20px' }}>
                                {uiLang === 'en' ? 'Type the Japanese translation for:' : '日本語に翻訳してください：'}
                            </p>
                            <h2 style={{ fontSize: '3.5em', margin: 0, color: 'var(--text-primary)', fontWeight: '700', letterSpacing: '-1px' }}>
                                {renderEnglishAnswers(question.english, 2)}
                            </h2>
                        </div>
                    ) : question.type === 'breathing' ? (
                        <div style={{ margin: '60px 0', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <style>{`
                            @keyframes breatheShiba {
                                0%, 100% { transform: scale(1); }
                                50% { transform: scale(1.15); }
                            }
                            @keyframes breatheAura {
                                0%, 100% { opacity: 0.1; transform: scale(1); }
                                50% { opacity: 0.6; transform: scale(1.6); }
                            }
                            .breathing-container { position: relative; width: 150px; height: 150px; display: flex; align-items: center; justify-content: center; margin-bottom: 70px; margin-top: 50px; }
                            .breathing-aura { position: absolute; width: 100%; height: 100%; border-radius: 50%; background: radial-gradient(circle, var(--primary) 0%, transparent 60%); animation: breatheAura 8s cubic-bezier(0.4, 0, 0.2, 1) infinite; pointer-events: none; }
                            .breathing-shiba { animation: breatheShiba 8s cubic-bezier(0.4, 0, 0.2, 1) infinite; z-index: 10; transform-origin: center bottom; }
                            
                            .btn-zen { background: rgba(255, 255, 255, 0.2); border: 2px solid rgba(255, 255, 255, 0.5); padding: 20px 40px; font-size: 1.2em; border-radius: 30px; font-weight: 800; color: var(--text-primary); backdrop-filter: blur(10px); cursor: pointer; transition: all 0.3s ease; box-shadow: 0 4px 15px rgba(0,0,0,0.05); }
                            .btn-zen:hover { background: rgba(255, 255, 255, 0.4); transform: translateY(-2px); box-shadow: 0 8px 25px rgba(0,0,0,0.1); }
                        `}</style>
                            <h2 style={{ fontSize: '2.5em', margin: '0 0 20px 0', color: 'var(--text-primary)', fontWeight: '900', letterSpacing: '-1px' }}>
                                {renderGrammarColoredText(formatWithFurigana(question.kanji[0], question.hiragana[0], showFurigana), showGrammarColor, showFurigana)}
                            </h2>
                            <p style={{ fontSize: '1.2em', color: 'var(--text-muted)', fontWeight: '700', marginBottom: '10px', opacity: 0.7 }}>
                                {renderEnglishAnswers(question.english, 3)}
                            </p>
                            <div className="breathing-container">
                                <div className="breathing-aura"></div>
                                <div className="breathing-shiba">
                                    <BabyEagle
                                        companion={equippedCompanion}
                                        partnerClass={rankInfo.className}
                                        equippedAccessories={equippedAccessories}
                                        mood={result ? 'happy' : 'idle'}
                                        size="large"
                                    />
                                </div>
                            </div>
                            {!result && (
                                <button className="btn-zen" onClick={() => handleCorrectAction("🌸 " + (uiLang === 'en' ? "Relaxed" : "深呼吸できた"), question, question.kanji[0])} style={{ width: '100%', maxWidth: '300px' }}>
                                    {uiLang === 'en' ? 'Next Breath' : '次の呼吸へ'}
                                </button>
                            )}
                        </div>
                    ) : (
                        <div style={{ margin: '40px 0', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            {question.type === 'greeting' && (
                                <p style={{ color: 'var(--text-muted)', fontWeight: 'bold', marginBottom: '20px' }}>
                                    {question.direction === 'ja-to-en'
                                        ? (uiLang === 'en' ? 'Translate to English:' : '英語に翻訳してください：')
                                        : (uiLang === 'en' ? 'Translate to Japanese:' : '日本語に翻訳してください：')}
                                </p>
                            )}
                            {(() => {
                                const isJlpt = course && course.startsWith('jlpt');

                                // 【Idea 4: Default Reversal (Whitelist)】 JLPTコースにおいて、巨大日本語レイアウトを許可する種別（文法、長文、リスニング等の「本番試験」形式）
                                // ※それ以外の単語、フレーズ、挨拶などのドリル形式は安全に旧レイアウト(A⇄あ)へ流す
                                const isExamFormat = question.type === 'grammar_adaptive' || question.type === 'grammar_recovery' ||
                                    (question.type && question.type.includes('grammar')) ||
                                    question.type === 'reading_adaptive' || question.type === 'reading_recovery' ||
                                    (question.type && question.type.includes('reading')) ||
                                    (question.type && question.type.includes('listening')) ||
                                    question.type === 'context_vocab' || question.type === 'particle' ||
                                    question.type === 'syntax' || question.type === 'conjugation' ||
                                    question.type === 'greeting';

                                // 上級JLPTコースの判定（N3以上はレガシー仕様により内部モードがEN_TO_JPに暴走しているため特例措置を取る）
                                const isAdvancedJlptCourse = course && (course.startsWith('jlpt_n3') || course.startsWith('jlpt_n2') || course.startsWith('jlpt_n1'));

                                // 【Idea 2: Anti-Paradox Net】 画面が「日本語に翻訳しろ」と言っている（＝答えが日本語）のに問題文を日本語にしてしまう矛盾を殺す
                                // 🚨 N3特例：N3以上の時はシステムが勝手に「翻訳だ！」と勘違いする幻覚が起きているため、N3以上の場合はこの矛盾ブロック（過剰防衛）を免除する
                                const isTranslatingToJapanese = !isAdvancedJlptCourse && (question.direction === 'en-to-ja' || question.mode === 'EN_TO_JP');

                                // 【Final Render Decision】 JLPTコースで、本番試験形式（ホワイトリスト）であり、かつ翻訳方向矛盾を起こしていない場合に限って巨大日本語化を発動！
                                // 🚨 なお、isNativeAudioForceMode の場合は、テキストを巨大化させずに美しいオーディオプレーヤーUIへと流し込むので false になる！
                                const shouldForceJapanese = isJlpt && isExamFormat && !isTranslatingToJapanese && !isNativeAudioForceMode;

                                return shouldForceJapanese ? (
                                    <>
                                        {question.id?.startsWith('n3_hono_') && getDisplayText(question, true).match(/^【(.*?)】\n?/) && (() => {
                                            const rawMatch = getDisplayText(question, true).match(/^【(.*?)】\n?/)[1];
                                            const stripped = rawMatch.replace(/\([^)]+\)/g, ''); // Idea 2: Remove all furigana parentheses
                                            const parts = stripped.split(/[:：]/); // Handle full-width or half-width colon
                                            const hasSecondary = parts.length > 1;
                                            return (
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '15px', flexWrap: 'wrap' }}>
                                                    <div style={{ display: 'inline-block', background: 'var(--primary)', color: 'white', padding: '6px 15px', borderRadius: '20px', fontSize: '1.2rem', fontWeight: '800', boxShadow: '0 4px 10px rgba(52, 152, 219, 0.3)' }}>
                                                        🏢 {parts[0]}
                                                    </div>
                                                    {hasSecondary && (
                                                        <div style={{ display: 'inline-block', background: 'rgba(128, 128, 128, 0.15)', color: 'var(--text-primary)', padding: '6px 12px', borderRadius: '20px', fontSize: '1rem', fontWeight: '700' }}>
                                                            🤝 {parts.slice(1).join('：')}
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })()}
                                        <h2 style={{ fontSize: '3.5em', margin: 0, color: isListeningMode && !result ? 'var(--bg-color)' : 'var(--text-primary)', fontWeight: '900', letterSpacing: '-1px', lineHeight: '1.4' }}>
                                            {isListeningMode && !result ? "🎧" : (
                                                renderGrammarColoredText(formatWithFurigana(question.id?.startsWith('n3_hono_') ? getDisplayText(question, true).replace(/^【.*?】\n?/, '') : getDisplayText(question, true), question.pronunciation || (Array.isArray(question.hiragana) ? question.hiragana[0] : question.hiragana), showFurigana), showGrammarColor, showFurigana)
                                            )}
                                        </h2>
                                        {!isListeningMode && question.english && (
                                            <div
                                                className="jlpt-english-blur"
                                                onClick={(e) => {
                                                    if (!result) { // 結果画面でない場合のみインタラブルにする
                                                        e.currentTarget.style.filter = 'none';
                                                        e.currentTarget.style.opacity = '1';
                                                    }
                                                }}
                                                style={{
                                                    marginTop: '25px',
                                                    fontSize: '1.25em',
                                                    color: 'var(--text-muted)',
                                                    fontWeight: '700',
                                                    filter: result ? 'none' : 'blur(6px)',
                                                    opacity: result ? 1 : 0.6,
                                                    transition: 'all 0.4s ease',
                                                    cursor: result ? 'default' : 'pointer',
                                                    userSelect: result ? 'text' : 'none',
                                                    maxWidth: '85%',
                                                    lineHeight: '1.6'
                                                }}
                                                title={result ? "" : (uiLang === 'en' ? "Tap to reveal translation" : "タップして翻訳を表示")}
                                            >
                                                {renderEnglishAnswers(question.english, 3)}
                                            </div>
                                        )}
                                    </>
                                ) : !isNativeAudioForceMode ? (
                                    <>
                                        {course === 'positive_japanese' && !result ? (
                                            <div style={{ textAlign: 'center', margin: '20px 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                <button
                                                    onClick={() => {
                                                        const audio = new Audio(`/audio/positive/${question.id}.mp3`);
                                                        audio.playbackRate = 0.85;
                                                        audio.play().catch(() => { });
                                                    }}
                                                    className="pulse"
                                                    style={{
                                                        background: 'linear-gradient(135deg, #1abc9c, #16a085)',
                                                        color: 'white', border: 'none', borderRadius: '50%',
                                                        width: '100px', height: '100px', fontSize: '3em',
                                                        cursor: 'pointer', boxShadow: '0 10px 25px rgba(26, 188, 156, 0.4)',
                                                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                                                    }}
                                                >
                                                    🎧
                                                </button>
                                                <p style={{ marginTop: '20px', color: '#7f8c8d', fontWeight: 'bold', fontSize: '1.2em' }}>
                                                    音声を聴いてタイピングしてください
                                                </p>
                                            </div>
                                        ) : (
                                            <h2 style={{ fontSize: '3.5em', margin: 0, color: isListeningMode && !result ? 'var(--bg-color)' : 'var(--text-primary)', fontWeight: '700', letterSpacing: '-1px' }}>
                                                {isListeningMode && !result ? "🎧" : (
                                                    renderGrammarColoredText(formatWithFurigana(getDisplayText(question), question.pronunciation || (Array.isArray(question.hiragana) ? question.hiragana[0] : question.hiragana), showFurigana), showGrammarColor, showFurigana)
                                                )}
                                            </h2>
                                        )}
                                    </>
                                ) : null;
                            })()}
                        </div>
                    )}

                    {hintText && question?.type !== 'breathing' && (
                        <div style={{ background: 'var(--panel-bg)', padding: '20px', borderRadius: '18px', marginBottom: '30px', color: 'var(--text-primary)', borderLeft: '6px solid var(--primary)', fontWeight: '700', whiteSpace: 'pre-wrap' }}>
                            {question?.type === 'kana' && question?.japanese && result === null && (
                                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
                                    <KanaStrokeView character={question.japanese} size={160} autoPlay={true} />
                                </div>
                            )}
                            {hintText}
                        </div>
                    )}

                    {!result && course !== 'demo_cpm_golden' && !['breathing', 'syntax', 'conjugation', 'conjugations', 'listening'].includes(question.type) && category !== 'conjugations' && !question.type.startsWith('toeic') && !question.type.startsWith('grammar_') && (
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '15px' }}>
                            <button className="btn-base btn-outline" style={{ fontSize: '0.85em', padding: '8px 16px', color: 'var(--text-muted)' }} onClick={() => {
                                if (inputMode === 'typing') {
                                    hasSeenChoices.current = true;
                                    currentMistakes.current += 1;
                                }
                                setInputMode(inputMode === 'choice' ? 'typing' : 'choice');
                            }}>
                                {inputMode === 'choice' ? t('switch_kb') : t('switch_mc')}
                            </button>
                        </div>
                    )}

                    {/* ===== Idea 6 + Idea 3: N3 Listening Surgical Rescue Injection ===== */}
                    {/* Rendered forcefully above options EXACTLY for N3 listening questions, avoiding any layout culling */}
                    {(question && typeof question.id === 'string' && question.id.includes('_listen_') && question.type !== 'listening') && (
                        <div style={{ textAlign: 'center', padding: '15px 0', marginBottom: '10px', marginTop: '10px', paddingTop: '10px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            {!result && (
                                <p style={{ color: 'var(--text-muted)', fontWeight: 'bold', marginBottom: '15px', fontSize: '1.1em' }}>
                                    {uiLang === 'en' ? 'Listen to the audio and answer' : '音声を聞いて答えましょう'}
                                </p>
                            )}
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
                                <audio
                                    ref={audioRef}
                                    controls
                                    src={(question.audioFile ? `${question.audioFile}?v=3` : null) || question.audioUrl || (question.audioKey ? `/assets/audio/${question.audioKey}.mp3?v=3` : `/assets/audio/voice_${question.id}${(question.id?.startsWith('k_') || question.id?.startsWith('n2_k_')) ? (question.type === 'kanji' ? '_meaning' : '_reading') : ''}.mp3?v=3`)}
                                    controlsList="nodownload"
                                    preload="auto"
                                    style={{ width: '100%', maxWidth: '350px', outline: 'none', borderRadius: '30px', boxShadow: 'var(--shadow-sm)', backgroundColor: 'var(--panel-bg)', marginBottom: '15px' }}
                                />

                                <div style={{ display: 'flex', justifyContent: 'center', gap: '5px', marginBottom: '15px' }}>
                                    {[{ label: '🐢', rate: 0.8 }, { label: '🚶', rate: 1.0 }, { label: '🐇', rate: 1.25 }].map(speed => (
                                        <button
                                            key={speed.rate}
                                            className={`btn-base ${playbackRate === speed.rate ? 'btn-primary' : 'btn-outline'}`}
                                            onClick={() => {
                                                setPlaybackRate(speed.rate);
                                                if (audioRef.current) audioRef.current.playbackRate = speed.rate;
                                            }}
                                            style={{ padding: '8px 15px', borderRadius: '15px', fontSize: '0.9em' }}
                                            title={`Speed: ${speed.rate}x`}
                                        >
                                            {speed.label}
                                        </button>
                                    ))}
                                </div>

                                <div style={{ display: 'flex', gap: '15px', marginBottom: '5px' }}>
                                    <button
                                        className="btn-base btn-outline"
                                        onClick={() => { if (audioRef.current) audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 5); }}
                                        style={{ padding: '8px 20px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '5px' }}
                                    >
                                        ⏪ 5秒戻る
                                    </button>
                                    <button
                                        className="btn-base btn-outline"
                                        onClick={() => { if (audioRef.current) audioRef.current.currentTime = Math.min(audioRef.current.duration ? audioRef.current.duration : 999, audioRef.current.currentTime + 5); }}
                                        style={{ padding: '8px 20px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '5px' }}
                                    >
                                        5秒進む ⏩
                                    </button>
                                </div>
                                {result && question.script && (
                                    <div style={{ marginTop: '20px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                        <button
                                            onClick={() => setShowScript(!showScript)}
                                            className="btn-base"
                                            style={{ padding: '8px 16px', borderRadius: '20px', fontSize: '0.9em', fontWeight: 'bold', background: 'var(--panel-bg)', color: 'var(--text-secondary)', border: '2px solid var(--card-border)' }}
                                        >
                                            {showScript ? '🙈 Hide Script' : '👁️ Show Script'}
                                        </button>
                                        <AnimatePresence>
                                            {showScript && (
                                                <motion.div
                                                    initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                                                    style={{ overflow: 'hidden', width: '100%', maxWidth: '90%' }}
                                                >
                                                    <div style={{ marginTop: '15px', padding: '20px', backgroundColor: '#fdfdfd', borderRadius: '15px', color: 'var(--text-primary)', fontSize: '1.1em', border: '1px solid var(--card-border)', boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.03)', textAlign: 'left' }}>
                                                        {Array.isArray(question.script) ? question.script.map((line, idx) => (
                                                            <div key={idx} style={{ marginBottom: '8px' }}>
                                                                <span style={{ fontWeight: '900', color: 'var(--primary)', marginRight: '10px' }}>{line.speaker}:</span>
                                                                {renderGrammarColoredText(formatWithFurigana(stripTags(line.text)), showGrammarColor, showFurigana)}
                                                                <div style={{ fontSize: '0.85em', color: 'var(--text-muted)' }}>{line.translation}</div>
                                                            </div>
                                                        )) : (
                                                            <div>{renderGrammarColoredText(formatWithFurigana(stripTags(question.script)), showGrammarColor, showFurigana)}</div>
                                                        )}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {question.type !== 'breathing' && (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', marginBottom: '25px', marginTop: '10px' }}>
                            <div style={{ position: 'relative' }}>
                                {streak >= 3 && <div className="pixel-fire-aura"></div>}
                                {equippedCompanion === 'haruka' ? (
                                    <HarukaMascot 
                                        mode="quiz" 
                                        correctStatus={result ? (result.isCorrect || result.is_correct) : null} 
                                        course={course}
                                    />
                                ) : (
                                    <BabyEagle
                                        companion={equippedCompanion}
                                        partnerClass={rankInfo.className}
                                        equippedAccessories={equippedAccessories}
                                        mood={showXpAnim ? 'happy' : (isShaking ? 'sad' : 'idle')}
                                        size="standard"
                                    />
                                )}
                            </div>
                            <div style={{ background: 'var(--panel-bg)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.9em', fontWeight: '800', color: 'var(--text-secondary)', border: '2px solid var(--card-border)', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: 'var(--shadow-sm)' }}>
                                <span style={{ fontSize: '1.2em' }}>{rankInfo.emoji}</span> {rankInfo.title}
                            </div>
                        </div>
                    )}

                    {/* Confidence toggle UI (Task 188) */}
                    {!result && question && question.type !== 'breathing' && (
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '20px' }}>
                            <button
                                onClick={() => setIsConfidenceHigh(true)}
                                style={{
                                    padding: '8px 16px', borderRadius: '20px', border: 'none',
                                    background: isConfidenceHigh ? 'linear-gradient(135deg, #2ecc71, #27ae60)' : 'var(--input-bg)',
                                    color: isConfidenceHigh ? '#fff' : 'var(--text-secondary)',
                                    fontWeight: 'bold', fontSize: '0.85rem', cursor: 'pointer',
                                    boxShadow: isConfidenceHigh ? '0 4px 12px rgba(46,204,113,0.3)' : 'none',
                                    transition: 'all 0.2s'
                                }}
                            >
                                🤔 自信あり
                            </button>
                            <button
                                onClick={() => setIsConfidenceHigh(false)}
                                style={{
                                    padding: '8px 16px', borderRadius: '20px', border: 'none',
                                    background: !isConfidenceHigh ? 'linear-gradient(135deg, #f39c12, #d35400)' : 'var(--input-bg)',
                                    color: !isConfidenceHigh ? '#fff' : 'var(--text-secondary)',
                                    fontWeight: 'bold', fontSize: '0.85rem', cursor: 'pointer',
                                    boxShadow: !isConfidenceHigh ? '0 4px 12px rgba(243,156,18,0.3)' : 'none',
                                    transition: 'all 0.2s'
                                }}
                            >
                                🎲 当てずっぽう
                            </button>
                        </div>
                    )}

                    {(inputMode === 'choice' && currentChoices.length > 0 && (!result || (isQuickReply && isRealExamMode)) && question.type !== 'breathing') ? (
                        <>
                            {question.subCategory === 'overview' && !result && (
                                <textarea
                                    key={`memo-${question.id}`}
                                    placeholder={uiLang === 'en' ? "You can take notes here..." : "ここにメモを入力できます..."}
                                    style={{
                                        width: '100%',
                                        minHeight: '100px',
                                        padding: '12px',
                                        borderRadius: '12px',
                                        border: '2px dashed var(--primary)',
                                        marginBottom: '15px',
                                        fontSize: '1.1em',
                                        fontFamily: 'inherit',
                                        resize: 'none',
                                        background: 'var(--panel-bg)',
                                        color: 'var(--text-main)',
                                        outline: 'none',
                                        boxShadow: 'var(--shadow-sm)',
                                        transition: 'border-color 0.2s',
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = 'var(--primary-dark)'}
                                    onBlur={(e) => e.target.style.borderColor = 'var(--primary)'}
                                />
                            )}
                            <div key={`choices-container-${question ? question.id : 'default'}`} className={currentChoices.some(c => c.length > 8) ? "" : "choice-grid"} style={currentChoices.some(c => c.length > 8) ? { display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', maxWidth: '600px', margin: '0 auto' } : {}}>
                                {currentChoices.map((choiceText, index) => {
                                    const showBlind = isQuickReply && isRealExamMode && !result;
                                    const isSelected = answer === stripTags(choiceText);
                                    const isCorrectChoice = result && stripTags(result.correct || '') === stripTags(choiceText);
                                    const isSequentialNumbers = question.options && question.options.length === 4 && question.options.every((opt, i) => opt === String(i + 1));

                                    // Only use giant numbers if the choice is actually short (e.g. "1" or "2")
                                    let isGiantLabel = showBlind || (question.type === 'listening_image_parent' && choiceText.length <= 4) || (question.imageUrl && isSequentialNumbers) || question.subCategory === 'quick_response';

                                    if (question.subCategory === 'overview' && !result) {
                                        isGiantLabel = true;
                                    }

                                    // ===== Idea 3: Force Normal Layout for Listening Text Tasks =====
                                    if (!showBlind && !(question.subCategory === 'overview' && !result) && (question.type === 'listening' || question.type === 'listening_task' || question.type === 'listening_quick' || category === 'listening') && choiceText.length > 4) {
                                        isGiantLabel = false; // Disable any blind/giant CSS for actual sentences
                                    }

                                    let btnStyle = isGiantLabel ? { padding: '30px', background: 'var(--panel-bg)', backdropFilter: 'blur(10px)', border: '2px solid var(--card-border)', display: 'flex', justifyContent: 'center', alignItems: 'center' } : { minHeight: '60px', padding: '15px' };

                                    if (isObservationLocked) {
                                        btnStyle.opacity = 0.5;
                                        btnStyle.cursor = 'not-allowed';
                                        btnStyle.filter = 'grayscale(100%)';
                                    }

                                    if (result) {
                                        btnStyle.opacity = (isSelected || isCorrectChoice) ? 1 : 0.5;
                                        if (isCorrectChoice) btnStyle.border = '2px solid var(--success)';
                                        else if (isSelected && !result.isCorrect) btnStyle.border = '2px solid var(--danger)';
                                    }

                                    // Auto-scaling font size for normal text
                                    let textFontSize = '1.3em';
                                    if (!isGiantLabel) {
                                        if (choiceText.length > 25) textFontSize = '1em';
                                        else if (choiceText.length > 15) textFontSize = '1.15em';
                                        else if ((question.type === 'listening' || question.type === 'listening_task' || question.type === 'listening_quick' || category === 'listening') && choiceText.length > 4) {
                                            textFontSize = '1.1em'; // Idea 3: Beautiful, slightly smaller standard layout for listening text choices
                                        }
                                    }

                                    let displayChoiceText = choiceText;
                                    if (question.subCategory === 'overview' && !result) {
                                        displayChoiceText = String(index + 1);
                                    } else if (question.ruby_options && question.options) {
                                        const originalIndex = question.options.indexOf(choiceText);
                                        if (originalIndex !== -1 && question.ruby_options[originalIndex]) {
                                            displayChoiceText = question.ruby_options[originalIndex];
                                        }
                                    }

                                    return (
                                        <button key={`choice-${question ? question.id : 'default'}-${index}`} disabled={!!result || isObservationLocked} className="btn-choice" onClick={() => !result && !isObservationLocked && submitAnswer(stripTags(choiceText))} style={btnStyle}>
                                            {isGiantLabel ? (
                                                <span style={{ fontSize: '3.5em', fontWeight: '900', color: 'var(--primary)', textShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>{displayChoiceText}</span>
                                            ) : (
                                                <div style={{ display: 'flex', alignItems: 'center', width: '100%', textAlign: 'left', gap: '15px' }}>
                                                    <span className="key-hint" style={{ position: 'relative', top: 'auto', left: 'auto', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '28px', height: '28px', flexShrink: 0, padding: 0, borderRadius: '50%' }}>{index + 1}</span>
                                                    <span style={{ fontSize: textFontSize, lineHeight: '1.5', wordBreak: 'normal', overflowWrap: 'anywhere', flexGrow: 1 }}>
                                                        {(() => {
                                                            // Build pronunciation lookup for reading choices
                                                            if (question.answer_pronunciations && question.wrong_answer_pronunciations) {
                                                                const pronMap = {};
                                                                (question.answers || []).forEach((a, i) => { if (question.answer_pronunciations[i]) pronMap[a] = question.answer_pronunciations[i]; });
                                                                (question.wrong_answers || []).forEach((a, i) => { if (question.wrong_answer_pronunciations[i]) pronMap[a] = question.wrong_answer_pronunciations[i]; });
                                                                const pron = pronMap[choiceText];
                                                                if (pron) return renderGrammarColoredText(formatWithFurigana(displayChoiceText, pron.replace(/[^\S\n]+/g, ''), showFurigana), showGrammarColor, showFurigana);
                                                            }
                                                            // Auto-furigana: lookup hiragana from pool for kanji-containing choices
                                                            const poolData = COURSES[course]?.categories?.['all']?.pool;
                                                            if (poolData && /[\u4e00-\u9faf\u3005]/.test(displayChoiceText)) {
                                                                const matchItem = poolData.find(p => {
                                                                    const k = Array.isArray(p.kanji) ? p.kanji[0] : p.kanji;
                                                                    return k === displayChoiceText || k === choiceText;
                                                                });
                                                                if (matchItem) {
                                                                    const hira = Array.isArray(matchItem.hiragana) ? matchItem.hiragana[0] : matchItem.hiragana;
                                                                    if (hira) return renderGrammarColoredText(formatWithFurigana(displayChoiceText, hira, showFurigana), showGrammarColor, showFurigana);
                                                                }
                                                            }
                                                            return renderGrammarColoredText(displayChoiceText, showGrammarColor, result ? true : showFurigana);
                                                        })()}
                                                    </span>
                                                </div>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </>
                    ) : !result && question.type !== 'syntax' && question.type !== 'breathing' ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', position: 'relative' }}>
                            {question && question.tierMultiplier === 1 && currentMistakes.current === 0 && !hasUsedHint && inputMode === 'typing' && (
                                <div style={{
                                    position: 'absolute', top: '-18px', right: '15px',
                                    fontSize: '1.1em', fontWeight: '900', color: '#B8860B',
                                    background: 'rgba(255, 255, 255, 0.8)', padding: '2px 8px', borderRadius: '10px',
                                    filter: stealthTriggered ? 'grayscale(100%) opacity(0.5)' : 'none',
                                    transition: 'all 0.5s ease', pointerEvents: 'none', zIndex: 10,
                                    boxShadow: stealthTriggered ? 'none' : '0 2px 5px rgba(212, 175, 55, 0.3)'
                                }}>
                                    {question.fastTrackEnabled ? '👑 Fast-Track (Bonus)' : '⚡️ Mega Boost'}
                                </div>
                            )}
                            <input ref={inputRef} className="input-3d" value={answer}
                                onChange={e => { let val = e.target.value; if (needsJapaneseInput(question) && isAutoKanaEnabled) { val = convertToHiragana(val); } setAnswer(val); }}
                                placeholder={getInputPlaceholder(question)}
                                style={{
                                    width: '100%', padding: '24px', fontSize: '1.4em', borderRadius: '20px', textAlign: 'center',
                                    display: result ? 'none' : 'block',
                                    boxShadow: (question && question.tierMultiplier === 1 && currentMistakes.current === 0 && !hasUsedHint && inputMode === 'typing' && !stealthTriggered)
                                        ? 'inset 0 2px 5px rgba(0,0,0,0.05), 0 0 15px rgba(255, 215, 0, 0.7)'
                                        : 'inset 0 2px 5px rgba(0,0,0,0.05)',
                                    border: (question && question.tierMultiplier === 1 && currentMistakes.current === 0 && !hasUsedHint && inputMode === 'typing' && !stealthTriggered)
                                        ? '2px solid rgba(255, 215, 0, 0.8)'
                                        : '2px solid var(--card-border)',
                                    transition: 'all 0.5s ease'
                                }}
                                onKeyPress={e => e.key === 'Enter' && (!result && submitAnswer())} />
                            {course === 'demo_cpm_golden' && (
                                <button className="btn-base btn-primary pulse" onClick={() => submitAnswer()} style={{ padding: '20px', fontSize: '1.3em', borderRadius: '20px', width: '100%', fontWeight: '900', border: '2px solid #FFF' }}>Submit</button>
                            )}
                        </div>
                    ) : null}

                    {result && (
                        <motion.div key={`result-bubble-${question ? question.id : 'fallback'}`} id="syntax-result-bubble" initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ marginTop: '20px', padding: '35px', borderRadius: '25px', backgroundColor: (result.isCorrect || result.is_correct) ? (result.isContextFastTrack ? 'rgba(65, 105, 225, 0.15)' : (result.isFastTrack ? 'rgba(255, 215, 0, 0.1)' : 'rgba(46, 204, 113, 0.1)')) : 'rgba(231, 76, 60, 0.1)', border: `3px solid ${(result.isCorrect || result.is_correct) ? (result.isContextFastTrack ? '#E6C200' : (result.isFastTrack ? '#ffd700' : 'var(--success)')) : 'var(--danger)'}`, boxShadow: result.isContextFastTrack ? '0 0 30px rgba(230, 194, 0, 0.6)' : (result.isFastTrack ? '0 0 20px rgba(255, 215, 0, 0.4)' : 'none') }}>
                            <h3 style={{ color: (result.isCorrect || result.is_correct) ? (result.isContextFastTrack ? '#E6C200' : (result.isFastTrack ? '#e6c200' : 'var(--success)')) : 'var(--danger)', fontSize: '2.1em', margin: 0, fontWeight: '800', textShadow: result.isContextFastTrack ? '0 2px 4px rgba(0,0,0,0.3)' : 'none' }}>
                                {result.message} {result.isFastTrack && <span style={{ fontSize: '1em', color: '#ffd700', textShadow: '0 0 10px rgba(255,215,0,0.5)' }}>👑</span>} {(result.isCorrect || result.is_correct) && <span style={{ fontSize: '0.6em', color: 'var(--warning)' }}> (+{result.earnedXp} XP)</span>}
                            </h3>


                            <p style={{ fontSize: '1.3em', color: 'var(--text-primary)', marginTop: '10px', fontWeight: '700' }}>{question.type === 'syntax' ? 'Model Answer: ' : t('correct_ans')}<strong style={{ fontSize: '1.2em' }}>{renderGrammarColoredText(result.correct, showGrammarColor, showFurigana)}</strong></p>
                            {question.type === 'syntax' && question.syntaxPattern && (
                                <div style={{ marginTop: '15px', display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
                                    {question.syntaxPattern.map((p, i) => {
                                        const roleColors = { 'S': '#FF6B6B', 'V': '#4D96FF', 'O': '#FFD93D', 'C': '#6BCB77', 'M': '#9B59B6', 'Conj': '#1ABC9C' };
                                        const roleNames = { 'S': '主語(S)', 'V': '動詞(V)', 'O': '目的語(O)', 'C': '補語(C)', 'M': '修飾語(M)', 'Conj': '接続詞' };
                                        const color = roleColors[p.role] || '#95A5A6';
                                        return (
                                            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'var(--card-bg)', border: `2px solid ${color}50`, borderRadius: '10px', padding: '8px 14px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                                                <span style={{ fontSize: '0.8em', fontWeight: '900', color: color, marginBottom: '4px', backgroundColor: `${color}20`, padding: '2px 8px', borderRadius: '6px' }}>{roleNames[p.role] || p.role}</span>
                                                <span style={{ fontSize: '1.15em', fontWeight: '800', color: 'var(--text-primary)' }}>{p.text}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            {/* Positive Japanese: Audio playback button */}
                            {question.id && question.id.startsWith('pos_') && (
                                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '12px' }}>
                                    <button
                                        onClick={() => {
                                            const audio = new Audio(`/audio/positive/${question.id}.mp3`);
                                            audio.playbackRate = 0.9;
                                            audio.play().catch(() => { });
                                        }}
                                        style={{
                                            display: 'inline-flex', alignItems: 'center', gap: '8px',
                                            padding: '10px 20px', borderRadius: '14px',
                                            background: 'linear-gradient(135deg, #1abc9c, #16a085)',
                                            color: '#fff', fontWeight: '800', fontSize: '1em',
                                            border: 'none', cursor: 'pointer',
                                            boxShadow: '0 3px 10px rgba(26, 188, 156, 0.3)',
                                            transition: 'all 0.2s'
                                        }}
                                        onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
                                        onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
                                    >
                                        🔊 発音を聞く
                                    </button>
                                    {(result.isCorrect || result.is_correct) && (
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
                                            {lastSharedDate !== getLocalYMD(userTimeZone) && (
                                                <div style={{ position: 'absolute', top: '-15px', background: '#ff4081', color: 'white', padding: '4px 10px', borderRadius: '12px', fontSize: '0.8em', fontWeight: 'bold', zIndex: 2, whiteSpace: 'nowrap', boxShadow: '0 2px 5px rgba(255,64,129,0.4)' }}>
                                                    🎁 今日の初シェアで +100G!
                                                </div>
                                            )}
                                            <button
                                                onClick={async () => {
                                                    const canvas = document.createElement('canvas');
                                                    canvas.width = 1080; canvas.height = 1080;
                                                    const ctx = canvas.getContext('2d');
                                                    // Background gradient
                                                    const bg = ctx.createLinearGradient(0, 0, 1080, 1080);
                                                    bg.addColorStop(0, '#e8f5e9'); bg.addColorStop(0.5, '#f1f8e9'); bg.addColorStop(1, '#fffde7');
                                                    ctx.fillStyle = bg; ctx.fillRect(0, 0, 1080, 1080);
                                                    // Decorative cherry blossom
                                                    ctx.font = '200px serif'; ctx.globalAlpha = 0.06;
                                                    ctx.fillText('🌸', 750, 250); ctx.fillText('🌸', 50, 900);
                                                    ctx.globalAlpha = 1;
                                                    // Header
                                                    ctx.font = 'bold 32px "Hiragino Sans", "Noto Sans JP", sans-serif';
                                                    ctx.fillStyle = '#66bb6a'; ctx.textAlign = 'center';
                                                    ctx.fillText('🌸 POSITIVE JAPANESE 🌸', 540, 180);
                                                    // Main phrase (kanji)
                                                    ctx.font = 'bold 72px "Hiragino Sans", "Noto Sans JP", sans-serif';
                                                    ctx.fillStyle = '#2e7d32';
                                                    const phraseText = question.kanji ? question.kanji[0] : result.correct;
                                                    // Word wrap for long phrases
                                                    const maxW = 900;
                                                    if (ctx.measureText(phraseText).width > maxW) {
                                                        ctx.font = 'bold 56px "Hiragino Sans", "Noto Sans JP", sans-serif';
                                                    }
                                                    ctx.fillText(phraseText, 540, 440);
                                                    // Hiragana
                                                    ctx.font = 'bold 36px "Hiragino Sans", "Noto Sans JP", sans-serif';
                                                    ctx.fillStyle = '#558b2f';
                                                    const hira = question.hiragana ? (Array.isArray(question.hiragana) ? question.hiragana[0] : question.hiragana) : '';
                                                    ctx.fillText(hira, 540, 520);
                                                    // English
                                                    ctx.font = 'italic 34px "Inter", sans-serif';
                                                    ctx.fillStyle = '#7cb342';
                                                    const eng = Array.isArray(question.english) ? question.english[0] : (question.english || '');
                                                    ctx.fillText(eng, 540, 620);
                                                    // Divider line
                                                    ctx.strokeStyle = 'rgba(102, 187, 106, 0.3)'; ctx.lineWidth = 2;
                                                    ctx.beginPath(); ctx.moveTo(240, 700); ctx.lineTo(840, 700); ctx.stroke();
                                                    // App branding
                                                    ctx.font = 'bold 28px "Inter", sans-serif';
                                                    ctx.fillStyle = '#aaa';
                                                    ctx.fillText('Soya Project Eagle', 540, 780);
                                                    ctx.font = '24px "Inter", sans-serif';
                                                    ctx.fillText('soya-eagle-online.web.app', 540, 820);
                                                    // Convert to blob & share
                                                    canvas.toBlob(async (blob) => {
                                                        const todayStr = getLocalYMD(userTimeZone);
                                                        const executeReward = async () => {
                                                            if (lastSharedDate !== todayStr && user) {
                                                                try {
                                                                    const newCoins = (coins || 0) + 100;
                                                                    await setDoc(doc(db, "users", user.uid), { coins: newCoins, lastSharedDate: todayStr }, { merge: true });
                                                                    setCoins(newCoins);
                                                                    setLastSharedDate(todayStr);
                                                                    confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
                                                                    setTimeout(() => alert('✨ 100G 獲得しました！シェアありがとうございます！'), 600);
                                                                } catch (e) { console.error("Reward error:", e); }
                                                            }
                                                        };

                                                        const file = new File([blob], 'positive_phrase.png', { type: 'image/png' });
                                                        if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
                                                            try {
                                                                await navigator.share({ text: `🌸 ${phraseText}\n${eng}\n#PositiveJapanese #SoyaEagle`, files: [file] });
                                                                await executeReward();
                                                            } catch (e) { /* user cancelled */ }
                                                        } else {
                                                            const url = URL.createObjectURL(blob);
                                                            const a = document.createElement('a');
                                                            a.href = url; a.download = 'positive_phrase.png';
                                                            a.click(); URL.revokeObjectURL(url);
                                                            await executeReward();
                                                        }
                                                    }, 'image/png');
                                                }}
                                                style={{
                                                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                                                    padding: '10px 20px', borderRadius: '14px',
                                                    background: 'linear-gradient(135deg, #7c4dff, #651fff)',
                                                    color: '#fff', fontWeight: '800', fontSize: '1em',
                                                    border: 'none', cursor: 'pointer',
                                                    boxShadow: '0 3px 10px rgba(124, 77, 255, 0.3)',
                                                    transition: 'all 0.2s',
                                                    marginTop: lastSharedDate !== getLocalYMD(userTimeZone) ? '8px' : '0px'
                                                }}
                                                onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
                                                onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
                                            >
                                                📤 シェアする
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}

                            {!(result.isCorrect || result.is_correct) && question.distractors && question.distractors[answer] && question.distractors[answer].nuanceExplanation && (
                                <div style={{ marginTop: '15px', background: 'var(--card-bg)', borderLeft: '5px solid var(--warning)', padding: '15px', borderRadius: '8px', color: 'var(--text-primary)', fontSize: '1.1em', fontWeight: 'bold', whiteSpace: 'pre-wrap' }}>
                                    {course?.startsWith('jlpt') && (
                                        <div style={{ marginBottom: '10px', padding: '8px 12px', background: 'rgba(231,76,60,0.08)', borderRadius: '8px', border: '1px solid rgba(231,76,60,0.15)' }}>
                                            <span style={{ fontSize: '0.85em', color: 'var(--danger)', fontWeight: '900' }}>❌ Your choice: 「{answer}」</span>
                                        </div>
                                    )}
                                    {question.distractors[answer].nuanceExplanation.startsWith('💡') ? question.distractors[answer].nuanceExplanation : `💡 ${question.distractors[answer].nuanceExplanation}`}
                                </div>
                            )}

                            {!(result.isCorrect || result.is_correct) && question.explanation && !question.passage && (!question.distractors || !question.distractors[answer] || !question.distractors[answer].nuanceExplanation) && (
                                <div style={{ marginTop: '15px', background: 'var(--card-bg)', borderLeft: '5px solid var(--warning)', padding: '15px', borderRadius: '8px', color: 'var(--text-primary)', fontSize: '1.1em', fontWeight: 'bold', whiteSpace: 'pre-wrap' }}>
                                    {course?.startsWith('jlpt') && answer && (
                                        <div style={{ marginBottom: '10px', padding: '8px 12px', background: 'rgba(231,76,60,0.08)', borderRadius: '8px', border: '1px solid rgba(231,76,60,0.15)' }}>
                                            <span style={{ fontSize: '0.85em', color: 'var(--danger)', fontWeight: '900' }}>❌ Your choice: 「{answer}」</span>
                                        </div>
                                    )}
                                    <span style={{ marginRight: '8px' }}>💡</span>{question.type === 'syntax' ? renderSyntaxExplanation(getExplanationText(question.explanation), question.choices, result ? true : showFurigana) : renderGrammarColoredText(getExplanationText(question.explanation), showGrammarColor, result ? true : showFurigana)}
                                    <ExplanationLangToggle explanation={question.explanation} />
                                    {course?.startsWith('jlpt') && <button onClick={() => { navigator.clipboard.writeText(getExplanationText(question.explanation)); const btn = document.getElementById('copy-exp-btn-w'); if (btn) { btn.textContent = '✅'; setTimeout(() => { btn.textContent = '📋' }, 2000); } }} id="copy-exp-btn-w" style={{ background: 'none', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '2px 8px', cursor: 'pointer', fontSize: '0.8em', marginLeft: '8px', color: 'var(--text-muted)' }}>📋</button>}
                                    {course?.startsWith('jlpt') && (
                                        <button onClick={() => { const bm = bookmarkedQuestions.includes(question.id) ? bookmarkedQuestions.filter(id => id !== question.id) : [...bookmarkedQuestions, question.id]; setBookmarkedQuestions(bm); localStorage.setItem('jlpt_bookmarks', JSON.stringify(bm)); }} style={{ background: 'none', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '2px 8px', cursor: 'pointer', fontSize: '0.8em', marginLeft: '6px', color: bookmarkedQuestions.includes(question.id) ? '#f1c40f' : 'var(--text-muted)' }}>{bookmarkedQuestions.includes(question.id) ? '⭐' : '☆'}</button>
                                    )}
                                </div>
                            )}

                            {/* Amazon affiliate ad after incorrect explanation */}
                            {!(result.isCorrect || result.is_correct) && question.explanation && sessionProgress % 3 === 0 && (
                                <div style={{ marginTop: '15px' }}>
                                    <BookRecommendation
                                        equippedCompanion={equippedCompanion}
                                        course={course}
                                        category={category}
                                        scoreRate={sessionHistory.length > 0 ? Math.round((sessionHistory.filter(h => h.isCorrect).length / sessionHistory.length) * 100) : undefined}
                                    />
                                </div>
                            )}



                            {question.script && (() => {
                                // Track which speakers have already appeared for first-occurrence-only name display
                                const seenSpeakers = new Set();

                                // Speaker emoji mapping for intuitive visual identification
                                const getSpeakerEmoji = (spk) => {
                                    if (!spk) return '🧑';
                                    const emojiMap = {
                                        '男の学生': '👨‍🎓', '女の学生': '👩‍🎓', '男の先生': '👨‍🏫', '女の先生': '👩‍🏫',
                                        '男の教授': '👨‍🏫', '男の先輩': '👨‍🎓', '女の先輩': '👩‍🎓',
                                        '男の人': '👨', '女の人': '👩', '男の子': '👦', '女の子': '👧',
                                        '男': '👨', '女': '👩', '男性': '👨', '女性': '👩',
                                        '男の店員': '🧑‍💼', '女の店員': '👩‍💼', '店員': '🧑‍💼', '店員（若い女性）': '👩‍💼',
                                        '男の店長': '👨‍💼', '女の店長': '👩‍💼', '店長': '👨‍💼',
                                        '男の課長': '👨‍💼', '男の上司': '👨‍💼', '女の上司': '👩‍💼',
                                        '男の部下': '👨‍💻', '女の部下': '👩‍💻',
                                        '男の社員': '👨‍💼', '女の社員': '👩‍💼',
                                        '男の同僚': '👨‍💼', '女の同僚': '👩‍💼',
                                        '男の後輩': '👨‍🎓', '女の後輩': '👩‍🎓',
                                        '男の客': '👨', '女の客': '👩', '男のお客様': '👨',
                                        '男の患者': '🙍‍♂️', '女の薬剤師': '👩‍⚕️',
                                        '男の駅員': '👨‍✈️', '女の駅員': '👩‍✈️',
                                        '男の選手': '🏃‍♂️', '男の案内': '👨‍💼',
                                        '女のガイド': '👩‍💼', '女の友人': '👩',
                                        '社長': '👨‍💼', '部長': '👨‍💼', '女の部長': '👩‍💼', '課長': '👨‍💼',
                                        '先生': '👨‍🏫', '学生': '👨‍🎓', '医者': '👨‍⚕️',
                                        '学生課の職員（男性）': '👨‍💼', '市役所の職員（男性）': '👨‍💼',
                                        '図書館員（男性）': '🧑‍💼', '管理人（男性）': '👷‍♂️', '管理所の人（男性）': '👷‍♂️',
                                        '寮の学生（女性）': '👩‍🎓', 'オペレーター（女性）': '👩‍💼',
                                        '小林さん（女性）': '👩', '病院の受付（女性）': '👩‍⚕️',
                                        '美容師（女性）': '💇‍♀️', '警察官（男性）': '👮‍♂️',
                                        '郵便局員（男性）': '👨‍💼', '不動産屋(男)': '👨‍💼',
                                        '近所の女': '👩', '近所の女性': '👩',
                                        '健太': '👦', '明里': '👧', '美咲': '👧',
                                        '夫': '👨', '妻': '👩', '父': '👨', '母': '👩',
                                        'ナレーター': '🎙️',
                                        '1番': '🗣️', '2番': '🗣️', '3番': '🗣️'
                                    };
                                    return emojiMap[spk] || '🧑';
                                };

                                // Helper to add ruby to speaker names for first-appearance display
                                const addRubyToSpeaker = (spk) => {
                                    if (!spk) return '';
                                    if (spk.includes('[')) return spk;
                                    const map = {
                                        '男の人': '[男](おとこ)の[人](ひと)', '女の人': '[女](おんな)の[人](ひと)',
                                        '男の学生': '[男](おとこ)の[学生](がくせい)', '女の学生': '[女](おんな)の[学生](がくせい)',
                                        '男の先生': '[男](おとこ)の[先生](せんせい)', '女の先生': '[女](おんな)の[先生](せんせい)',
                                        '男の先輩': '[男](おとこ)の[先輩](せんぱい)', '女の先輩': '[女](おんな)の[先輩](せんぱい)',
                                        '男の患者': '[男](おとこ)の[患者](かんじゃ)', '男の教授': '[男](おとこ)の[教授](きょうじゅ)',
                                        '男の子': '[男](おとこ)の[子](こ)', '女の子': '[女](おんな)の[子](こ)',
                                        '店員': '[店員](てんいん)', '店長': '[店長](てんちょう)', '社長': '[社長](しゃちょう)', '部長': '[部長](ぶちょう)', '課長': '[課長](かちょう)',
                                        '男性': '[男性](だんせい)', '女性': '[女性](じょせい)', '先生': '[先生](せんせい)', '学生': '[学生](がくせい)',
                                        'オペレーター（女性）': 'オペレーター（[女性](じょせい)）', '図書館員（男性）': '[図書館員](としょかんいん)（[男性](だんせい)）',
                                        '学生課の職員（男性）': '[学生課](がくせいか)の[職員](しょくいん)（[男性](だんせい)）', '寮の学生（女性）': '[寮](りょう)の[学生](がくせい)（[女性](じょせい)）',
                                        '小林さん（女性）': '[小林](こばやし)さん（[女性](じょせい)）', '市役所の職員（男性）': '[市役所](しやくしょ)の[職員](しょくいん)（[男性](だんせい)）',
                                        '店員（若い女性）': '[店員](てんいん)（[若](わか)い[女性](じょせい)）', '病院の受付（女性）': '[病院](びょういん)の[受付](うけつけ)（[女性](じょせい)）',
                                        '管理人（男性）': '[管理人](かんりにん)（[男性](だんせい)）', '管理所の人（男性）': '[管理所](かんりしょ)の[人](ひと)（[男性](だんせい)）',
                                        '美容師（女性）': '[美容師](びようし)（[女性](じょせい)）', '警察官（男性）': '[警察官](けいさつかん)（[男性](だんせい)）',
                                        '近所の女': '[近所](きんじょ)の[女](おんな)', '近所の女性': '[近所](きんじょ)の[女性](じょせい)',
                                        '郵便局員（男性）': '[郵便局員](ゆうびんきょくいん)（[男性](だんせい)）', '健太': '[健太](けんた)', '明里': '[明里](あかり)', '美咲': '[美咲](みさき)',
                                        '不動産屋(男)': '[不動産屋](ふどうさんや)([男](おとこ))', '医者': '[医者](いしゃ)', '夫': '[夫](おっと)', '妻': '[妻](つま)', '母': '[母](はは)', '父': '[父](ちち)',
                                        '女': '[女](おんな)', '女のガイド': '[女](おんな)のガイド', '女の上司': '[女](おんな)の[上司](じょうし)', '女の友人': '[女](おんな)の[友人](ゆうじん)',
                                        '女の同僚': '[女](おんな)の[同僚](どうりょう)', '女の客': '[女](おんな)の[客](きゃく)', '女の店員': '[女](おんな)の[店員](てんいん)', '女の店長': '[女](おんな)の[店長](てんちょう)',
                                        '女の後輩': '[女](おんな)の[後輩](こうはい)', '女の社員': '[女](おんな)の[社員](しゃいん)', '女の部長': '[女](おんな)の[部長](ぶちょう)', '男': '[男](おとこ)',
                                        '男のお客様': '[男](おとこ)のお[客](きゃく)[様](さま)', '男の上司': '[男](おとこ)の[上司](じょうし)', '男の同僚': '[男](おとこ)の[同僚](どうりょう)',
                                        '男の客': '[男](おとこ)の[客](きゃく)', '男の店員': '[男](おとこ)の[店員](てんいん)', '男の店長': '[男](おとこ)の[店長](てんちょう)',
                                        '男の後輩': '[男](おとこ)の[後輩](こうはい)', '男の案内': '[男](おとこ)の[案内](あんない)', '男の社員': '[男](おとこ)の[社員](しゃいん)',
                                        '男の課長': '[男](おとこ)の[課長](かちょう)', '男の選手': '[男](おとこ)の[選手](せんしゅ)',
                                        '1番': '1[番](ばん)', '2番': '2[番](ばん)', '3番': '3[番](ばん)'
                                    };
                                    return map[spk] || spk;
                                };

                                return (
                                    <div style={{ marginTop: '20px', background: 'var(--card-bg)', padding: '20px', borderRadius: '15px', border: '1px solid var(--card-border)', textAlign: 'left' }}>
                                        <h4 style={{ margin: '0 0 15px 0', color: 'var(--text-secondary)', fontSize: '1.1em' }}><span style={{ marginRight: '8px' }}>💬</span>{uiLang === 'en' ? 'Conversation Script' : '会話スクリプト'}</h4>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                            {question.script.map((line, idx) => {
                                                const emoji = getSpeakerEmoji(line.speaker);
                                                const isFirstAppearance = !seenSpeakers.has(line.speaker);
                                                if (line.speaker) seenSpeakers.add(line.speaker);

                                                const keywordToMatch = question.hint_keyword ? stripTags(question.hint_keyword).replace(/\s/g, '') : null;
                                                const strippedFullText = stripTags(line.text).replace(/\s/g, '');
                                                const fullLineHasKeyword = keywordToMatch && strippedFullText.includes(keywordToMatch);

                                                // For long texts, split into sentence segments for granular highlighting
                                                // Split on 。 (keeping 。 attached) and \n\n, then group into small segments
                                                const isLongText = strippedFullText.length > 80;
                                                let segments = null;
                                                if (isLongText && fullLineHasKeyword) {
                                                    // Split by \n\n first, then by 。 within each paragraph
                                                    const rawParagraphs = line.text.split('\n\n');
                                                    segments = [];
                                                    rawParagraphs.forEach((para, pIdx) => {
                                                        // Split paragraph into sentences at 。, keeping 。 with each sentence
                                                        const sentences = para.split(/(?<=。)/);
                                                        // Group sentences into pairs for natural reading flow
                                                        for (let i = 0; i < sentences.length; i += 2) {
                                                            const chunk = sentences.slice(i, i + 2).join('');
                                                            if (chunk.trim()) {
                                                                segments.push({ text: chunk, paragraphBreakBefore: (pIdx > 0 && i === 0) });
                                                            }
                                                        }
                                                    });
                                                }

                                                return (
                                                    <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                                        {/* Speaker label: emoji + name with ruby on every line */}
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', paddingLeft: '2px' }}>
                                                            <span style={{ fontSize: '1.3em', lineHeight: 1 }}>{emoji}</span>
                                                            {line.speaker && (
                                                                <span style={{ fontSize: '0.8em', fontWeight: 'bold', color: 'var(--text-muted)' }}>{renderGrammarColoredText(addRubyToSpeaker(line.speaker), false, showFurigana)}</span>
                                                            )}
                                                        </div>
                                                        {/* Dialogue bubble */}
                                                        <div style={{
                                                            background: (!isLongText && fullLineHasKeyword) ? 'rgba(241, 196, 15, 0.15)' : 'var(--panel-bg)',
                                                            padding: '10px 15px',
                                                            borderRadius: '15px',
                                                            borderTopLeftRadius: '0',
                                                            fontSize: '1.1em',
                                                            color: 'var(--text-primary)',
                                                            lineHeight: '1.5',
                                                            marginLeft: '20px',
                                                            border: (!isLongText && fullLineHasKeyword) ? '2px solid rgba(241, 196, 15, 0.8)' : 'none',
                                                            boxShadow: (!isLongText && fullLineHasKeyword) ? '0 4px 15px rgba(241, 196, 15, 0.2)' : 'none',
                                                            position: 'relative'
                                                        }}>
                                                            {(!isLongText && fullLineHasKeyword) && (
                                                                <div style={{ position: 'absolute', top: '-10px', right: '-10px', background: '#f1c40f', borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', boxShadow: '0 2px 5px rgba(0,0,0,0.2)' }}>
                                                                    💡
                                                                </div>
                                                            )}
                                                            {segments ? segments.map((seg, sIdx) => {
                                                                const strippedSeg = stripTags(seg.text).replace(/\s/g, '');
                                                                const segHasKeyword = keywordToMatch && strippedSeg.includes(keywordToMatch);
                                                                return (
                                                                    <div key={sIdx} style={{
                                                                        display: 'inline',
                                                                    }}>
                                                                        {seg.paragraphBreakBefore && <div style={{ height: '10px' }} />}
                                                                        <span style={{
                                                                            background: segHasKeyword ? 'rgba(241, 196, 15, 0.2)' : 'transparent',
                                                                            borderBottom: segHasKeyword ? '2px solid rgba(241, 196, 15, 0.8)' : 'none',
                                                                            borderRadius: segHasKeyword ? '4px' : '0',
                                                                            padding: segHasKeyword ? '2px 0' : '0',
                                                                            position: 'relative',
                                                                        }}>
                                                                            {segHasKeyword && sIdx === segments.findIndex(s => {
                                                                                const st = stripTags(s.text).replace(/\s/g, '');
                                                                                return keywordToMatch && st.includes(keywordToMatch);
                                                                            }) && (
                                                                                    <span style={{ position: 'absolute', top: '-14px', right: '-4px', background: '#f1c40f', borderRadius: '50%', width: '20px', height: '20px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', boxShadow: '0 2px 5px rgba(0,0,0,0.2)', zIndex: 1 }}>
                                                                                        💡
                                                                                    </span>
                                                                                )}
                                                                            {renderGrammarColoredText(seg.text, showGrammarColor, showFurigana)}
                                                                        </span>
                                                                    </div>
                                                                );
                                                            }) : renderGrammarColoredText(line.text, showGrammarColor, showFurigana)}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                );
                            })()}

                            {question.type === 'syntax' && typeof result !== 'undefined' && result !== null && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, height: 'auto', scale: 1 }}
                                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                                    style={{ marginTop: '25px', background: 'var(--bg-card-alt)', padding: '20px', borderRadius: '15px', borderLeft: '4px solid #f39c12', textAlign: 'center', boxShadow: '0px 8px 20px rgba(0,0,0,0.1)' }}
                                >
                                    <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9em', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '2px' }}>Meaning</p>
                                    <p style={{ margin: '15px 0 0 0', color: 'var(--text-primary)', fontSize: '1.3em', fontWeight: '800', lineHeight: '1.4' }}>
                                        {renderEnglishAnswers(question.english, 3)}
                                    </p>
                                </motion.div>
                            )}

                            {question.explanation && ((result.isCorrect || result.is_correct) || question.passage || (question.distractors && question.distractors[answer] && question.distractors[answer].nuanceExplanation)) && (
                                <div style={{ marginTop: '15px', background: 'rgba(52, 152, 219, 0.1)', padding: '20px', borderRadius: '15px', borderLeft: '4px solid #3498db', textAlign: 'left' }}>
                                    <h4 style={{ margin: '0 0 10px 0', color: '#3498db', fontSize: '1.1em', display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}><span style={{ marginRight: '8px' }}>💡</span>{getExpLang() === 'en' ? 'Explanation' : '解説'}<ExplanationLangToggle explanation={question.explanation} />{course?.startsWith('jlpt') && <button onClick={() => { navigator.clipboard.writeText(getExplanationText(question.explanation)); const btn = document.getElementById('copy-exp-btn-c'); if (btn) { btn.textContent = '✅'; setTimeout(() => { btn.textContent = '📋' }, 2000); } }} id="copy-exp-btn-c" style={{ background: 'none', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '2px 8px', cursor: 'pointer', fontSize: '0.8em', marginLeft: '8px', color: 'var(--text-muted)' }}>📋</button>}{course?.startsWith('jlpt') && <button onClick={() => { const bm = bookmarkedQuestions.includes(question.id) ? bookmarkedQuestions.filter(id => id !== question.id) : [...bookmarkedQuestions, question.id]; setBookmarkedQuestions(bm); localStorage.setItem('jlpt_bookmarks', JSON.stringify(bm)); }} style={{ background: 'none', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '2px 8px', cursor: 'pointer', fontSize: '0.8em', marginLeft: '6px', color: bookmarkedQuestions.includes(question.id) ? '#f1c40f' : 'var(--text-muted)' }}>{bookmarkedQuestions.includes(question.id) ? '⭐' : '☆'}</button>}</h4>
                                    <p style={{ margin: 0, color: 'var(--text-primary)', lineHeight: '1.6', fontSize: '1.05em' }}>{question.type === 'syntax' ? renderSyntaxExplanation(getExplanationText(question.explanation), question.choices, result ? true : showFurigana) : renderGrammarColoredText(getExplanationText(question.explanation), showGrammarColor, result ? true : showFurigana)}</p>
                                </div>
                            )}

                            {/* Amazon affiliate ad after correct explanation */}
                            {(result.isCorrect || result.is_correct) && question.explanation && sessionProgress % 3 === 1 && (
                                <div style={{ marginTop: '15px' }}>
                                    <BookRecommendation
                                        equippedCompanion={equippedCompanion}
                                        course={course}
                                        category={category}
                                        scoreRate={sessionHistory.length > 0 ? Math.round((sessionHistory.filter(h => h.isCorrect).length / sessionHistory.length) * 100) : undefined}
                                    />
                                </div>
                            )}

                            {!(result.isCorrect || result.is_correct) && (distractorFeedback?.followUpQuestion || distractorFeedback?.followUpQuestionId) && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ duration: 0.5, type: 'spring', bounce: 0.5 }}
                                    style={{ marginTop: '20px', background: 'linear-gradient(135deg, #e74c3c, #c0392b)', padding: '20px', borderRadius: '15px', border: '2px solid #ff7979', textAlign: 'center', boxShadow: '0px 10px 25px rgba(231, 76, 60, 0.4)', color: 'white' }}
                                >
                                    <h4 className="pulse" style={{ margin: '0 0 10px 0', fontSize: '1.4em', fontWeight: '900', letterSpacing: '2px', textShadow: '0 2px 5px rgba(0,0,0,0.3)' }}>🔥 EXTRA CHALLENGE 発生！</h4>
                                    <p style={{ margin: 0, fontSize: '1.1em', fontWeight: 'bold' }}>次の問題で「弱点特訓ドリル（類似問題）」が乱入します！</p>
                                </motion.div>
                            )}

                            {(() => {
                                const isPart6Or7 = question.type === 'toeic_part6' || question.type === 'toeic_part7';
                                const tgtArr = question.type === 'toeic_part6' ? question.blanks : question.questions;
                                const isFinished = result && (result.isCorrect || result.is_correct || result.finishedPart67 || !tgtArr?.[currentBlankIndex]);

                                let evidence = null;
                                let evidenceData = null;
                                if (isPart6Or7 && isFinished && tgtArr) {
                                    evidenceData = tgtArr.map((q, idx) => ({
                                        text: q.evidence_highlight || q.evidenceText,
                                        blankId: `[blank_${idx + 1}]`
                                    })).filter(e => e.text);
                                    if (evidenceData.length === 0) evidenceData = null;
                                    evidence = evidenceData ? evidenceData.map(e => e.text) : null;
                                } else {
                                    const currentObjForHighlight = isPart6Or7 ? tgtArr?.[currentBlankIndex] : question;
                                    const text = currentObjForHighlight?.evidence_highlight || currentObjForHighlight?.evidenceText || question.evidence_highlight;
                                    if (text) {
                                        evidenceData = [{
                                            text: text,
                                            blankId: isPart6Or7 ? `[blank_${currentBlankIndex + 1}]` : null
                                        }];
                                        evidence = text;
                                    }
                                }

                                if (result && question.passage && evidence) {
                                    return (
                                        <div style={{ marginTop: '15px', background: 'rgba(241, 196, 15, 0.08)', padding: '20px', borderRadius: '15px', borderLeft: '4px solid #f1c40f', textAlign: 'left' }}>
                                            <h4 style={{ margin: '0 0 12px 0', color: '#d4a017', fontSize: '1.1em', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <span>🔍</span>{uiLang === 'en' ? 'Evidence in Passage' : '根拠箇所'}
                                            </h4>
                                            <p style={{ margin: 0, color: 'var(--text-primary)', lineHeight: '1.8', fontSize: '0.95em' }}>
                                                {(() => {
                                                    const passage = question.passage;

                                                    const renderPassageChunk = (text) => {
                                                        if (!text) return null;
                                                        if (!isPart6Or7 || !tgtArr) return text;
                                                        const parts = text.split(/(\[blank_\d+\])/g);
                                                        return parts.map((part, i) => {
                                                            const match = part.match(/\[blank_(\d+)\]/);
                                                            if (match) {
                                                                const bIdx = parseInt(match[1]) - 1;
                                                                const correctAns = tgtArr[bIdx]?.correct || '';
                                                                if (bIdx > currentBlankIndex) {
                                                                    return (
                                                                        <strong key={i} style={{ color: '#aaa', borderBottom: '2px dotted #ccc', padding: '0 6px', background: 'rgba(255,255,255,0.4)', borderRadius: '4px', fontSize: '0.95em', margin: '0 4px', display: 'inline-flex', alignItems: 'center' }}>
                                                                            <span style={{ color: '#999', marginRight: '4px' }}>{`【${bIdx + 1}】`}</span>
                                                                            <span style={{ fontStyle: 'italic', letterSpacing: '2px' }}>-------</span>
                                                                        </strong>
                                                                    );
                                                                } else if (bIdx < currentBlankIndex) {
                                                                    return (
                                                                        <strong key={i} style={{ color: 'var(--text-primary)', borderBottom: '2px solid rgba(241, 196, 15, 0.4)', padding: '0 6px', background: 'rgba(255,255,255,0.6)', borderRadius: '4px', fontSize: '0.95em', margin: '0 4px', display: 'inline-flex', alignItems: 'center', opacity: 0.85 }}>
                                                                            <span style={{ color: '#d4a017', marginRight: '4px' }}>{`【${bIdx + 1}】`}</span>
                                                                            {correctAns}
                                                                        </strong>
                                                                    );
                                                                } else {
                                                                    return (
                                                                        <strong key={i} style={{ color: 'var(--text-primary)', borderBottom: '2px solid var(--primary)', padding: '0 6px', background: 'rgba(255,255,255,0.9)', borderRadius: '4px', fontSize: '0.95em', margin: '0 4px', display: 'inline-flex', alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                                                                            <span style={{ color: 'var(--primary)', marginRight: '4px', fontWeight: 'bold' }}>{`【${bIdx + 1}】`}</span>
                                                                            {correctAns}
                                                                        </strong>
                                                                    );
                                                                }
                                                            }
                                                            return part;
                                                        });
                                                    };

                                                    let matchedPieces = [];
                                                    if (evidenceData) {
                                                        evidenceData.forEach(ev => {
                                                            let pieceStrings = Array.isArray(ev.text) ? ev.text : [ev.text];
                                                            pieceStrings.forEach(rawPiece => {
                                                                let piece = rawPiece.replace(/\\n/g, '\n');
                                                                let bestIdx = -1;

                                                                let blankPos = -1;
                                                                if (ev.blankId) {
                                                                    blankPos = passage.indexOf(ev.blankId);
                                                                }

                                                                if (blankPos !== -1) {
                                                                    let occurrences = [];
                                                                    let tmpIdx = 0;
                                                                    // Find all occurrences of the word in the passage
                                                                    while ((tmpIdx = passage.indexOf(piece, tmpIdx)) > -1) {
                                                                        occurrences.push(tmpIdx);
                                                                        tmpIdx += piece.length;
                                                                    }
                                                                    if (occurrences.length > 0) {
                                                                        // Proximity calc: Which instance is closest to the blank?
                                                                        let minDist = Infinity;
                                                                        occurrences.forEach(idx => {
                                                                            let dist = Math.abs(idx - blankPos);
                                                                            if (dist < minDist) {
                                                                                minDist = dist;
                                                                                bestIdx = idx;
                                                                            }
                                                                        });
                                                                    }
                                                                } else {
                                                                    bestIdx = passage.indexOf(piece);
                                                                }

                                                                if (bestIdx !== -1) {
                                                                    matchedPieces.push({ piece, idx: bestIdx });
                                                                }
                                                            });
                                                        });
                                                    }

                                                    if (matchedPieces.length > 0) {
                                                        // Sort by appearance in passage
                                                        matchedPieces.sort((a, b) => a.idx - b.idx);

                                                        let elements = [];
                                                        let currentIdx = 0;

                                                        for (let i = 0; i < matchedPieces.length; i++) {
                                                            const { piece, idx } = matchedPieces[i];
                                                            if (idx >= currentIdx) {
                                                                elements.push(<span key={`text-${i}`} style={{ opacity: 0.5 }}>{renderPassageChunk(passage.substring(currentIdx, idx))}</span>);
                                                                elements.push(<mark key={`mark-${i}`} style={{ background: 'linear-gradient(180deg, transparent 55%, rgba(241, 196, 15, 0.4) 45%)', padding: '2px 0', fontWeight: '700', color: 'var(--text-primary)' }}>{renderPassageChunk(piece)}</mark>);
                                                                currentIdx = idx + piece.length;
                                                            }
                                                        }

                                                        if (currentIdx < passage.length) {
                                                            elements.push(<span key={`text-end`} style={{ opacity: 0.5 }}>{renderPassageChunk(passage.substring(currentIdx))}</span>);
                                                        }

                                                        return <>{elements.length > 0 ? elements : renderPassageChunk(passage)}</>;
                                                    }

                                                    return <span style={{ opacity: 0.5 }}>{renderPassageChunk(passage)}</span>;
                                                })()}
                                            </p>

                                            {/* Idea 2: Accordion for all explanations */}
                                            {isPart6Or7 && isFinished && tgtArr && tgtArr.some(q => q.explanation) && (
                                                <div style={{ marginTop: '20px', borderTop: '1px dashed rgba(241, 196, 15, 0.4)', paddingTop: '15px' }}>
                                                    <div
                                                        onClick={() => setIsExplanationAccordionOpen(!isExplanationAccordionOpen)}
                                                        style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.5)', padding: '10px 15px', borderRadius: '8px', fontWeight: 'bold', color: '#b8860b' }}
                                                    >
                                                        <span>👉 {uiLang === 'en' ? 'View all explanations' : '各設問の全解説を見る'}</span>
                                                        <span style={{ transform: isExplanationAccordionOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}>▼</span>
                                                    </div>

                                                    <AnimatePresence>
                                                        {isExplanationAccordionOpen && (
                                                            <motion.div
                                                                initial={{ height: 0, opacity: 0 }}
                                                                animate={{ height: 'auto', opacity: 1 }}
                                                                exit={{ height: 0, opacity: 0 }}
                                                                style={{ overflow: 'hidden' }}
                                                            >
                                                                <div style={{ padding: '15px 5px 0 5px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                                                    {tgtArr.map((subQ, idx) => {
                                                                        if (!subQ.explanation) return null;
                                                                        return (
                                                                            <div key={idx} style={{ background: 'var(--card-bg)', padding: '15px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)', borderLeft: '3px solid var(--primary)' }}>
                                                                                <div style={{ fontWeight: '900', color: 'var(--primary)', marginBottom: '5px', fontSize: '0.9em' }}>
                                                                                    {question.type === 'toeic_part6' ? `【空欄 ${idx + 1}】` : `【設問 ${idx + 1}】`}
                                                                                </div>
                                                                                <div style={{ color: 'var(--text-primary)', fontSize: '0.95em', lineHeight: '1.5' }}>
                                                                                    {getExplanationText(subQ.explanation)}
                                                                                </div>
                                                                            </div>
                                                                        );
                                                                    })}
                                                                </div>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                            )}
                                        </div>
                                    );
                                }
                                return null;
                            })()}

                            {question.exampleSentence && (
                                <div style={{ marginTop: '15px', background: 'rgba(46, 204, 113, 0.05)', padding: '20px', borderRadius: '15px', borderLeft: '4px solid #2ecc71', textAlign: 'left' }}>
                                    <h4 style={{ margin: '0 0 10px 0', color: '#27ae60', fontSize: '1.1em' }}><span style={{ marginRight: '8px' }}>📖</span>{uiLang === 'en' ? 'Example Sentence' : '例文'}</h4>
                                    <p style={{ margin: '0 0 8px 0', color: 'var(--text-primary)', fontWeight: '800', fontSize: '1.1em' }}>{renderGrammarColoredText(question.exampleSentence, showGrammarColor, showFurigana)}</p>
                                    {question.exampleTranslation && <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.95em' }}>{question.exampleTranslation}</p>}
                                </div>
                            )}

                            {result.droppedAccessory && (
                                <div className="chest-container">
                                    <div style={{ fontSize: '4em', margin: '0', display: 'inline-block' }}>🎁</div>
                                    <br />
                                    <div className="drop-popup" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                                        ✨ 新しいアイテム
                                        <div className="dot-icon-container" style={{ transform: 'scale(1.2)' }}>
                                            <div className={`dot-icon ${result.droppedAccessory.id}`}></div>
                                        </div>
                                        『{result.droppedAccessory.name}』をゲットした！ ✨
                                    </div>
                                </div>
                            )}

                            {!(result.isCorrect || result.is_correct) && answer && <p style={{ fontSize: '1em', color: 'var(--text-muted)', marginTop: '5px' }}>{t('your_ans')}<span style={{ textDecoration: 'line-through' }}>{renderGrammarColoredText(answer, showGrammarColor, showFurigana)}</span></p>}

                            {result.isAdminRejected && result.adminReason && (
                                <div style={{ marginTop: '20px', background: '#FFFDF0', padding: '20px', borderRadius: '15px', border: '2px solid #F1C40F', boxShadow: '0 4px 15px rgba(241, 196, 15, 0.2)', textAlign: 'left' }}>
                                    <h4 style={{ margin: '0 0 10px 0', color: '#B8860B', fontSize: '1.2em' }}><span style={{ marginRight: '8px' }}>📜</span>{uiLang === 'en' ? 'Review Note' : '運営からの解説'}</h4>
                                    <div style={{ margin: 0, color: '#5C4033', lineHeight: '1.6', fontSize: '1.1em', fontWeight: 'bold' }}>
                                        {result.adminReason.split('\n').map((line, i) => (
                                            <React.Fragment key={i}>
                                                {line.split(/(\*\*.*?\*\*)/).map((part, j) => {
                                                    if (part.startsWith('**') && part.endsWith('**')) {
                                                        return <strong key={j} style={{ color: '#d35400', fontSize: '1.1em', background: 'rgba(211, 84, 0, 0.1)', padding: '2px 6px', borderRadius: '6px' }}>{part.slice(2, -2)}</strong>;
                                                    }
                                                    return part;
                                                })}
                                                {i !== result.adminReason.split('\n').length - 1 && <br />}
                                            </React.Fragment>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {!(result.isCorrect || result.is_correct) && !result.isAdminRejected && inputMode !== 'options' && question.type !== 'listening_image_parent' && !['minimal_pairs', 'phonics'].includes(question.type) && !(question.imageUrl && question.options && question.options.length === 4 && question.options[0] === "1") && (
                                <button className="btn-base btn-warning" onClick={() => callGemini('review', question, answer, uiLang, (msg, reason) => {
                                    if (!question.synonyms) question.synonyms = [];
                                    if (!question.synonyms.includes(answer.trim())) question.synonyms.push(answer.trim());
                                    if (currentMistakes.current > 0) currentMistakes.current -= 1;
                                    submitAnswer(null, msg);
                                    saveLearnedToGlobal(question.id, answer.trim(), question.type, reason);
                                }, setHintText, setCustomAiResponse)} style={{ width: '100%', marginTop: '20px', padding: '16px' }}>{aiReplying ? t('ai_thinking') : t('ask_ai')}</button>
                            )}
                            {customAiResponse && <p style={{ marginTop: '25px', fontSize: '1em', borderTop: '2px dashed var(--card-border)', paddingTop: '20px', fontWeight: '700', color: 'var(--text-muted)' }}>{customAiResponse}</p>}
                            {(question.id?.startsWith('n3_g1_') || question.id?.startsWith('n3_g2_') || question.id?.startsWith('n3_hono_')) && (
                                <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', width: '100%' }}>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9em', fontWeight: '800', color: 'var(--text-muted)', cursor: 'pointer' }}>
                                        <input
                                            type="checkbox"
                                            checked={n3AutoPlayCorrect}
                                            onChange={(e) => setN3AutoPlayCorrect(e.target.checked)}
                                            style={{ width: '20px', height: '20px', cursor: 'pointer', accentColor: 'var(--success)' }}
                                        />
                                        {uiLang === 'en' ? 'Play audio with Correct Answer' : '正解時に音声を自動再生'}
                                    </label>
                                </div>
                            )}
                            {sessionProgress < SESSION_LENGTH && !isPremium && sessionProgress > 0 && sessionProgress % 3 === 0 && (
                                <div style={{ borderTop: '2px dashed var(--card-border)', marginTop: '25px', paddingTop: '15px', paddingBottom: '10px', pointerEvents: 'auto' }}>
                                    <p style={{ fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: 'bold', margin: '0 0 10px 0', textAlign: 'center', textTransform: 'uppercase' }}>{uiLang === 'en' ? 'Advertisement' : '広告'}</p>
                                    <div style={{ width: '100%', overflow: 'hidden', display: 'flex', justifyContent: 'center' }}>
                                        <GoogleAd />
                                    </div>
                                </div>
                            )}
                            {sessionProgress >= SESSION_LENGTH && !isPremium && (
                                <div style={{ borderTop: '2px dashed var(--card-border)', marginTop: '25px', paddingTop: '15px', paddingBottom: '10px', pointerEvents: 'auto' }}>
                                    <p style={{ fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: 'bold', margin: '0 0 10px 0', textAlign: 'center' }}>{uiLang === 'en' ? 'Advertisement' : '広告'}</p>
                                    {/* GoogleAd replaced with EzoicAd Placeholder 101 (End of Lesson Context) */}
                                    <EzoicAd placementId={101} />
                                </div>
                            )}
                            <button id={question.type === 'syntax' ? "syntax-next-btn" : ""} className={`btn-base ${sessionProgress >= SESSION_LENGTH ? 'btn-success' : 'btn-dark'}`} onClick={handleNext} style={{ marginTop: (question.id?.startsWith('n3_g1_') || question.id?.startsWith('n3_g2_') || question.id?.startsWith('n3_hono_')) ? '15px' : '30px', width: '100%', padding: '20px', fontSize: '1.2em' }} autoFocus>
                                {sessionProgress >= SESSION_LENGTH
                                    ? (uiLang === 'en' ? '🎉 Finish & View Results' : '🎉 完了して次へ進む')
                                    : t('btn_next')}
                            </button>
                            <p style={{ textAlign: 'center', margin: '15px 0 0 0', fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: 'bold' }}>{t('press_enter')}</p>

                            <button onClick={reportBadQuestion} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', textDecoration: 'underline', marginTop: '20px', cursor: 'pointer', fontSize: '0.9em' }}>
                                {uiLang === 'en' ? '🚩 Report issue with this question' : '🚩 この問題を報告する（悪問・エラー等）'}
                            </button>
                        </motion.div>
                    )}
                        </>
                    )}
                </div>
            </ErrorBoundary>
        </motion.div>
    );
}
