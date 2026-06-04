import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../contexts/AppContext';
import { doc, setDoc, getDoc, collection, query, orderBy, limit, getDocs, addDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { a1_vocab } from '../../data/typer/a1_vocab';
import { a2_vocab } from '../../data/typer/a2_vocab';
import { b1_vocab } from '../../data/typer/b1_vocab';
import { b2_vocab } from '../../data/typer/b2_vocab';
import { c1_vocab } from '../../data/typer/c1_vocab';
import { c2_vocab } from '../../data/typer/c2_vocab';
import { c2plus_vocab } from '../../data/typer/c2plus_vocab';
import { useTyperLogic } from './useTyperLogic';
import { flowEngine } from './FlowAudioEngine';
import VirtualKeyboard, { FINGER_MAP } from './VirtualKeyboard';
import HandsGuide from './HandsGuide';
import TyperStatsModal from './TyperStatsModal';
import { renderGrammarColoredText } from '../../utils/textUtils';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import './Typer.css';

const LEVELS = [
    { id: 'a1', name: 'A1', label: 'Beginner', emoji: '🥚', color: '#2ecc71', vocab: a1_vocab, xpMultiplier: 1, coinReward: 5 },
    { id: 'a2', name: 'A2', label: 'Elementary', emoji: '🐣', color: '#3498db', vocab: a2_vocab, xpMultiplier: 1.2, coinReward: 8 },
    { id: 'b1', name: 'B1', label: 'Intermediate', emoji: '🐥', color: '#9b59b6', vocab: b1_vocab, xpMultiplier: 1.5, coinReward: 12 },
    { id: 'b2', name: 'B2', label: 'Upper-Int', emoji: '🦉', color: '#e67e22', vocab: b2_vocab, xpMultiplier: 2, coinReward: 18 },
    { id: 'c1', name: 'C1', label: 'Advanced', emoji: '🦅', color: '#e74c3c', vocab: c1_vocab, xpMultiplier: 2.5, coinReward: 25 },
    { id: 'c2', name: 'C2', label: 'Mastery', emoji: '👑', color: '#f1c40f', vocab: c2_vocab, xpMultiplier: 3, coinReward: 35 },
    { id: 'c2plus', name: 'C2+', label: 'Native', emoji: '👽', color: '#8e44ad', vocab: c2plus_vocab, xpMultiplier: 4, coinReward: 50 },
];

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div style={{ background: '#161b22', border: '1px solid #30363d', padding: '10px', borderRadius: '8px' }}>
                <p style={{ margin: 0, color: '#fff', fontWeight: 'bold' }}>{label}s</p>
                <p style={{ margin: 0, color: '#4facfe' }}>Net WPM: {payload[0].value}</p>
                <p style={{ margin: 0, color: '#888' }}>Raw WPM: {payload[1].value}</p>
                {payload[0].payload.mistakes > 0 && (
                    <p style={{ margin: 0, color: '#ff6b81' }}>Mistakes: {payload[0].payload.mistakes}</p>
                )}
            </div>
        );
    }
    return null;
};

const WORDS_PER_SESSION = 10;
const DAILY_COIN_REWARD = 50;

// Streak multiplier tiers
const getStreakMultiplier = (streak) => {
    if (streak >= 14) return 3.0;
    if (streak >= 7) return 2.0;
    if (streak >= 3) return 1.5;
    return 1.0;
};

const getStreakEmoji = (streak) => {
    if (streak >= 14) return '🔥🔥🔥';
    if (streak >= 7) return '🔥🔥';
    if (streak >= 3) return '🔥';
    return '✨';
};

// Achievement Badge definitions
const BADGE_DEFS = [
    { id: 'first_steps', name: '🐣 First Steps', desc: 'Complete your first session', rarity: 'Common' },
    { id: 'speed_demon', name: '⚡ Speed Demon', desc: 'Reach 80 WPM', rarity: 'Rare' },
    { id: 'perfect_session', name: '🎯 Perfect Session', desc: 'Complete a session with 0 mistakes', rarity: 'Rare' },
    { id: 'streak_3', name: '🔥 Warming Up', desc: '3-day streak', rarity: 'Common' },
    { id: 'streak_7', name: '🔥 On Fire', desc: '7-day streak', rarity: 'Epic' },
    { id: 'streak_14', name: '🔥 Unstoppable', desc: '14-day streak', rarity: 'Legendary' },
    { id: 'century', name: '💯 Century', desc: 'Master 100+ words (SRS Lv3+)', rarity: 'Epic' },
    { id: 'c2_master', name: '👑 C2 Master', desc: 'Score 60+ WPM on C2', rarity: 'Legendary' },
    { id: 'blitz_king', name: '⏱️ Blitz King', desc: '30+ words in Time Attack', rarity: 'Rare' },
    { id: 'polyglot', name: '🌍 Polyglot', desc: 'Set PB in both JP & EN modes', rarity: 'Rare' },
    { id: 'audio_ace', name: '🎧 Audio Ace', desc: '50+ WPM in Audio-Only', rarity: 'Epic' },
    { id: 'daily_warrior', name: '🗓️ Daily Warrior', desc: 'Complete 10 daily challenges', rarity: 'Epic' },
];

const RARITY_COLORS = { 'Common': '#8b949e', 'Rare': '#4facfe', 'Epic': '#c175f5', 'Legendary': '#FFD700' };

const THEMES = [
    { id: 'default', name: '🟦 Classic Blue', condition: null, conditionLabel: 'Unlocked', previewBg: '#0d1117', previewColor: '#4facfe' },
    { id: 'sakura', name: '🌸 Zen Sakura', condition: 'first_steps', conditionLabel: 'First Steps Badge', previewBg: '#fdf6f9', previewColor: '#ff69b4' },
    { id: 'retro', name: '📟 Retro Terminal', condition: 'perfect_session', conditionLabel: 'Perfect Session Badge', previewBg: '#000000', previewColor: '#00ff00' },
    { id: 'cyberpunk', name: '🌃 Cyberpunk 2077', condition: 'speed_demon', conditionLabel: 'Speed Demon Badge', previewBg: '#0f0f1b', previewColor: '#ff003c' },
    { id: 'gold', name: '👑 Midnight Gold', condition: 'streak_7', conditionLabel: '7-Day Streak Badge', previewBg: '#050505', previewColor: '#ffd700' }
];

const shuffleArray = (array) => [...array].sort(() => Math.random() - 0.5);

const seededRandomForShuffle = (seed) => {
    let x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
};

const seededShuffleArray = (array, seedStr) => {
    let seed = parseInt(seedStr, 16) || 0;
    let newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        seed++;
        const j = Math.floor(seededRandomForShuffle(seed) * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
};

// Seeded PRNG for deterministic daily challenge word selection
const seededRandom = (seed) => {
    let s = seed;
    return () => {
        s = (s * 16807 + 0) % 2147483647;
        return (s - 1) / 2147483646;
    };
};

const getTodayString = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const getDailyVocab = (allLevels) => {
    const today = getTodayString();
    // Convert date string to a numeric seed
    let seed = 0;
    for (let i = 0; i < today.length; i++) seed = seed * 31 + today.charCodeAt(i);
    const rng = seededRandom(Math.abs(seed));

    // Pool all words from all levels
    const allWords = allLevels.flatMap(l => l.vocab);
    // Fisher-Yates shuffle with seeded RNG
    const shuffled = [...allWords];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, WORDS_PER_SESSION);
};

const SpeedVocabTyperView = () => {
    const navigate = useNavigate();
    const { user, coins, setCoins, dailyXp, setDailyXp, displayName, showFurigana } = useContext(AppContext);

    const [selectedLevel, setSelectedLevel] = useState(null);
    const [sessionVocab, setSessionVocab] = useState([]);
    const [mode, setMode] = useState('romaji');
    const [leaderboard, setLeaderboard] = useState([]);
    const [personalBest, setPersonalBest] = useState({});
    const [scoreSaved, setScoreSaved] = useState(false);
    const [rewardsGiven, setRewardsGiven] = useState(null);
    const [globalHeatmap, setGlobalHeatmap] = useState({});
    const [isStatsOpen, setIsStatsOpen] = useState(false);
    const [isAudioOnly, setIsAudioOnly] = useState(false);
    
    // BGM State
    const [isBgmEnabled, setIsBgmEnabled] = useState(() => {
        const saved = localStorage.getItem('eagle_typer_bgm_enabled');
        return saved === 'true'; // default false
    });

    useEffect(() => {
        flowEngine.setMuted(!isBgmEnabled);
        localStorage.setItem('eagle_typer_bgm_enabled', isBgmEnabled.toString());
    }, [isBgmEnabled]);

    const [srsData, setSrsData] = useState({});
    const [srsLevelCounts, setSrsLevelCounts] = useState({});
    const [isDailyChallenge, setIsDailyChallenge] = useState(false);
    const [dailyCompleted, setDailyCompleted] = useState(false);
    const [dailyLeaderboard, setDailyLeaderboard] = useState([]);
    const [dailyBestWpm, setDailyBestWpm] = useState(null);
    const [isTimeAttack, setIsTimeAttack] = useState(false);
    const [timeLeft, setTimeLeft] = useState(60);
    const [isWeaknessMode, setIsWeaknessMode] = useState(false);
    const [isSentenceMode, setIsSentenceMode] = useState(false);
    
    // Challenge State
    const [challengeData, setChallengeData] = useState(null);
    const [challengeSeed, setChallengeSeed] = useState(null);
    const [streak, setStreak] = useState(0);
    const [streakUpdatedToday, setStreakUpdatedToday] = useState(false);
    const [badges, setBadges] = useState({});
    const [newBadge, setNewBadge] = useState(null);
    const [currentTheme, setCurrentTheme] = useState('default');
    const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);

    // URL Challenge Parsing
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const c = params.get('c');
        if (c) {
            try {
                const decoded = atob(c);
                const [levelId, seed, targetWpm, name] = decoded.split('_');
                const levelObj = LEVELS.find(l => l.id === levelId);
                if (levelObj) {
                    setChallengeData({ levelObj, wpm: parseInt(targetWpm), name: decodeURIComponent(name) });
                    setChallengeSeed(seed);
                }
            } catch (e) {
                console.error("Invalid challenge URL", e);
            }
        }
    }, []);

    // Load personal best scores
    useEffect(() => {
        if (!user) return;
        const loadPersonalBest = async () => {
            try {
                const docRef = doc(db, 'users', user.uid, 'typer_scores', 'personal_best');
                const snap = await getDoc(docRef);
                if (snap.exists()) setPersonalBest(snap.data());
            } catch (e) { console.error('Load PB error:', e); }
        };
        loadPersonalBest();
    }, [user]);

    // Load Streak
    useEffect(() => {
        if (!user) return;
        const loadStreak = async () => {
            try {
                const ref = doc(db, 'users', user.uid, 'typerStats', 'streak');
                const snap = await getDoc(ref);
                if (snap.exists()) {
                    const data = snap.data();
                    const today = getTodayString();
                    const yesterday = new Date(Date.now() - 86400000);
                    const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth()+1).padStart(2,'0')}-${String(yesterday.getDate()).padStart(2,'0')}`;
                    
                    if (data.lastPlayedDate === today) {
                        setStreak(data.currentStreak || 0);
                        setStreakUpdatedToday(true);
                    } else if (data.lastPlayedDate === yesterdayStr) {
                        setStreak(data.currentStreak || 0);
                        setStreakUpdatedToday(false);
                    } else {
                        setStreak(0);
                        setStreakUpdatedToday(false);
                    }
                }
            } catch (e) { console.error('Load streak error:', e); }
        };
        loadStreak();
    }, [user]);

    // Load Badges
    useEffect(() => {
        if (!user) return;
        const loadBadges = async () => {
            try {
                const ref = doc(db, 'users', user.uid, 'typerStats', 'badges');
                const snap = await getDoc(ref);
                if (snap.exists()) setBadges(snap.data().unlocked || {});
            } catch (e) { console.error('Load badges error:', e); }
        };
        loadBadges();
    }, [user]);

    // Load Theme Settings
    useEffect(() => {
        if (!user) return;
        const loadSettings = async () => {
            try {
                const ref = doc(db, 'users', user.uid, 'typerStats', 'settings');
                const snap = await getDoc(ref);
                if (snap.exists() && snap.data().theme) setCurrentTheme(snap.data().theme);
            } catch (e) { console.error('Load settings error:', e); }
        };
        loadSettings();
    }, [user]);

    const handleThemeSelect = async (themeId) => {
        setCurrentTheme(themeId);
        setIsThemeModalOpen(false);
        if (user) {
            await setDoc(doc(db, 'users', user.uid, 'typerStats', 'settings'), { theme: themeId }, { merge: true });
        }
    };

    useEffect(() => {
        flowEngine.setTheme(currentTheme);
    }, [currentTheme]);

    // Load global heatmap
    useEffect(() => {
        if (!user) return;
        const loadHeatmap = async () => {
            try {
                const docRef = doc(db, 'users', user.uid, 'typer_scores', 'heatmap');
                const snap = await getDoc(docRef);
                if (snap.exists()) setGlobalHeatmap(snap.data());
            } catch (e) { console.error('Load Heatmap error:', e); }
        };
        loadHeatmap();
    }, [user]);

    // Load SRS Data
    useEffect(() => {
        if (!user) return;
        const loadSRS = async () => {
            try {
                const docRef = doc(db, 'users', user.uid, 'typerStats', 'vocabMastery');
                const snap = await getDoc(docRef);
                if (snap.exists()) {
                    setSrsData(snap.data().masteredWords || {});
                    setSrsLevelCounts(snap.data().levelCounts || {});
                }
            } catch (e) { console.error('Load SRS error:', e); }
        };
        loadSRS();
    }, [user]);

    // Load Daily Challenge status
    useEffect(() => {
        if (!user) return;
        const loadDailyStatus = async () => {
            try {
                const today = getTodayString();
                const dailyRef = doc(db, 'users', user.uid, 'typer_scores', `daily_${today}`);
                const snap = await getDoc(dailyRef);
                if (snap.exists()) {
                    setDailyCompleted(true);
                    setDailyBestWpm(snap.data().wpm || null);
                } else {
                    setDailyCompleted(false);
                    setDailyBestWpm(null);
                }

                // Load daily leaderboard
                const dlbRef = doc(db, 'typer_daily_leaderboard', today);
                const dlbSnap = await getDoc(dlbRef);
                if (dlbSnap.exists()) {
                    const entries = dlbSnap.data().entries || [];
                    setDailyLeaderboard(entries.sort((a, b) => b.wpm - a.wpm).slice(0, 10));
                } else {
                    setDailyLeaderboard([]);
                }
            } catch (e) { console.error('Daily status error:', e); }
        };
        loadDailyStatus();
    }, [user]);

    // Load leaderboard for selected level
    useEffect(() => {
        if (!selectedLevel) return;
        const loadLeaderboard = async () => {
            try {
                const q = query(
                    collection(db, 'typer_leaderboard'),
                    orderBy(`scores.${selectedLevel.id}.wpm`, 'desc'),
                    limit(10)
                );
                const snap = await getDocs(q);
                const entries = [];
                snap.forEach(d => {
                    const data = d.data();
                    const levelScore = data.scores?.[selectedLevel.id];
                    if (levelScore) {
                        entries.push({ uid: d.id, name: data.displayName || 'Eagle Learner', ...levelScore });
                    }
                });
                setLeaderboard(entries.sort((a, b) => b.wpm - a.wpm).slice(0, 10));
            } catch (e) { console.error('Leaderboard error:', e); }
        };
        loadLeaderboard();
    }, [selectedLevel]);

    const startDailyChallenge = () => {
        if (dailyCompleted) return;
        const dailyLevel = { id: 'daily', name: 'Daily', label: 'Challenge', emoji: '🔥', color: '#ff6b6b', vocab: getDailyVocab(LEVELS), xpMultiplier: 2, coinReward: DAILY_COIN_REWARD };
        setSelectedLevel(dailyLevel);
        setIsDailyChallenge(true);
        setSessionVocab(dailyLevel.vocab);
        setScoreSaved(false);
        setRewardsGiven(null);
    };

    const startWeaknessTrainer = () => {
        // Find top 5 weak keys from heatmap
        const sortedKeys = Object.entries(globalHeatmap)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 5)
            .map(([key]) => key);
        
        if (sortedKeys.length === 0) return;

        // Pool all words and score them by weakness overlap
        const allWords = LEVELS.flatMap(l => l.vocab);
        const scored = allWords.map(word => {
            const text = (word[mode] || '').toLowerCase();
            const weakScore = text.split('').reduce((sum, ch) => sum + (sortedKeys.includes(ch) ? 1 : 0), 0);
            return { word, weakScore };
        }).filter(s => s.weakScore > 0)
          .sort((a, b) => b.weakScore - a.weakScore);

        const selected = scored.slice(0, WORDS_PER_SESSION).map(s => s.word);
        if (selected.length === 0) return;

        const weakLevel = { id: 'weakness', name: '🎯', label: 'Weakness', emoji: '🎯', color: '#e74c3c', vocab: selected, xpMultiplier: 2, coinReward: 20 };
        setSelectedLevel(weakLevel);
        setIsWeaknessMode(true);
        setIsDailyChallenge(false);
        setIsTimeAttack(false);
        setSessionVocab(shuffleArray(selected));
        setScoreSaved(false);
        setRewardsGiven(null);
    };

    const startTimeAttack = (level) => {
        setSelectedLevel(level);
        setIsTimeAttack(true);
        setIsDailyChallenge(false);
        setIsWeaknessMode(false);
        setTimeLeft(60);
        // Give a large pool of shuffled words so we never run out
        const bigPool = shuffleArray([...level.vocab]).slice(0, 100);
        setSessionVocab(bigPool);
        setScoreSaved(false);
        setRewardsGiven(null);
    };

    const handleReportAudio = async (word) => {
        if (!user) {
            alert('ログインが必要です。');
            return;
        }
        try {
            await addDoc(collection(db, 'typer_audio_reports'), {
                wordId: word.id,
                japanese: word.japanese,
                level: selectedLevel?.id || 'unknown',
                reportedBy: user.uid,
                reportedAt: new Date(),
                status: 'pending' // pending, fixed
            });
            alert('発音の違和感を報告しました！次回のアップデートで自動修正されます。');
        } catch (e) {
            console.error('Report failed', e);
            alert('報告に失敗しました。');
        }
    };

    const startSession = (level) => {
        setSelectedLevel(level);
        setIsDailyChallenge(false);
        setIsTimeAttack(false);
        setIsWeaknessMode(false);
        
        const now = Date.now();
        let dueWords = [];
        let newWords = [];
        
        // Categorize words
        level.vocab.forEach(word => {
            const srs = srsData[word.id];
            if (srs === true) {
                // Legacy support (already learned) -> skip unless needed
            } else if (srs && srs.level > 0) {
                if (srs.nextReview <= now && srs.level < 4) {
                    dueWords.push(word);
                }
            } else {
                newWords.push(word);
            }
        });

        // Heatmap sorting for new words
        if (Object.keys(globalHeatmap).length > 0) {
            newWords.sort((a, b) => {
                const aWord = a[mode] || '';
                const bWord = b[mode] || '';
                const aHeat = aWord.split('').reduce((sum, char) => sum + (globalHeatmap[char.toLowerCase()] || 0), 0);
                const bHeat = bWord.split('').reduce((sum, char) => sum + (globalHeatmap[char.toLowerCase()] || 0), 0);
                return (bHeat - aHeat) + (Math.random() * 10 - 5);
            });
        } else {
            newWords = shuffleArray(newWords);
        }
        
        dueWords = shuffleArray(dueWords);

        // Mix: Up to 5 due words, the rest new words
        const numDue = Math.min(dueWords.length, Math.floor(WORDS_PER_SESSION / 2));
        let selected = [...dueWords.slice(0, numDue)];
        selected = [...selected, ...newWords.slice(0, WORDS_PER_SESSION - selected.length)];
        
        // If we still don't have enough (e.g. user learned everything), fill with random words
        if (selected.length < WORDS_PER_SESSION) {
            const remaining = shuffleArray([...level.vocab]).filter(w => !selected.includes(w));
            selected = [...selected, ...remaining.slice(0, WORDS_PER_SESSION - selected.length)];
        }
        
        setSessionVocab(shuffleArray(selected));
        setScoreSaved(false);
        setRewardsGiven(null);
    };

    const {
        currentWord, targetString, typed, wpm, combo, mistakes,
        isFinished, wordsCompleted, reset, forceFinish,
        expectedChar, handleKeyDown, errorMap, wordTimes,
        currentWordMistakes, startTime, currentIndex, vocabList,
        passedWords, wpmHistory
    } = useTyperLogic(sessionVocab, mode, isSentenceMode);

    const [shakeActive, setShakeActive] = useState(false);
    const [errorShake, setErrorShake] = useState(false);
    const [ghostProgress, setGhostProgress] = useState(0);

    // Shake Effects
    useEffect(() => {
        if (combo > 0 && combo % 5 === 0) {
            setShakeActive(true);
            setTimeout(() => setShakeActive(false), 200);
        }
    }, [combo]);

    useEffect(() => {
        if (mistakes > 0) {
            setErrorShake(true);
            setTimeout(() => setErrorShake(false), 300);
        }
    }, [mistakes]);

    // Time Attack Timer
    useEffect(() => {
        if (!isTimeAttack || !startTime || isFinished) return;
        const interval = setInterval(() => {
            const elapsed = Math.floor((Date.now() - startTime) / 1000);
            const remaining = Math.max(0, 60 - elapsed);
            setTimeLeft(remaining);
            if (remaining <= 0) {
                forceFinish();
            }
        }, 100);
        return () => clearInterval(interval);
    }, [isTimeAttack, startTime, isFinished, forceFinish]);

    // Ghost Racing
    useEffect(() => {
        const pbWPM = challengeData ? challengeData.wpm : (personalBest[selectedLevel?.id]?.wpm || 0);
        if (!startTime || isFinished || pbWPM === 0) return;
        
        const interval = setInterval(() => {
            const timeElapsedMin = (Date.now() - startTime) / 60000;
            const ghostChars = timeElapsedMin * (pbWPM * 5);
            const totalSessionChars = sessionVocab.reduce((acc, word) => acc + (word[mode] || '').length, 0);
            
            const progress = Math.min(1, ghostChars / totalSessionChars);
            setGhostProgress(progress);
        }, 100);
        
        return () => clearInterval(interval);
    }, [startTime, isFinished, personalBest, selectedLevel, sessionVocab, mode]);

    // Save score & give rewards when finished
    useEffect(() => {
        if (!isFinished || scoreSaved || !user || !selectedLevel) return;

        const totalKeystrokes = sessionVocab.reduce((acc, word) => acc + (word[mode] || '').length, 0) + mistakes;
        const accuracy = totalKeystrokes > 0 ? Math.round(((totalKeystrokes - mistakes) / totalKeystrokes) * 100) : 0;

        const saveScore = async () => {
            try {
                // Calculate rewards
                const dailyBonus = isDailyChallenge ? DAILY_COIN_REWARD : 0;
                const coinsEarned = isDailyChallenge ? 0 : (accuracy >= 80 ? selectedLevel.coinReward : Math.round(selectedLevel.coinReward * 0.5));
                const isNewPB = !isDailyChallenge && (!personalBest[selectedLevel.id] || wpm > (personalBest[selectedLevel.id]?.wpm || 0));
                const pbBonus = isNewPB ? 10 : 0;

                // Update streak
                let currentStreak = streak;
                if (!streakUpdatedToday) {
                    currentStreak = streak + 1;
                    setStreak(currentStreak);
                    setStreakUpdatedToday(true);
                    const streakRef = doc(db, 'users', user.uid, 'typerStats', 'streak');
                    await setDoc(streakRef, { currentStreak, lastPlayedDate: getTodayString() });
                }
                const streakMult = getStreakMultiplier(currentStreak);
                const totalCoins = Math.round((coinsEarned + pbBonus + dailyBonus) * streakMult);

                // Save daily challenge result
                if (isDailyChallenge) {
                    const today = getTodayString();
                    // Save personal daily result
                    const dailyRef = doc(db, 'users', user.uid, 'typer_scores', `daily_${today}`);
                    await setDoc(dailyRef, { wpm, accuracy, date: new Date().toISOString() });
                    setDailyCompleted(true);
                    setDailyBestWpm(wpm);

                    // Save to shared daily leaderboard
                    const dlbRef = doc(db, 'typer_daily_leaderboard', today);
                    const dlbSnap = await getDoc(dlbRef);
                    let entries = dlbSnap.exists() ? (dlbSnap.data().entries || []) : [];
                    // Remove existing entry for this user if any
                    entries = entries.filter(e => e.uid !== user.uid);
                    entries.push({ uid: user.uid, name: displayName || 'Eagle Learner', wpm, accuracy });
                    entries.sort((a, b) => b.wpm - a.wpm);
                    await setDoc(dlbRef, { entries: entries.slice(0, 50) });
                    setDailyLeaderboard(entries.slice(0, 10));
                }

                // Save to leaderboard
                const lbRef = doc(db, 'typer_leaderboard', user.uid);
                const lbSnap = await getDoc(lbRef);
                const existingScores = lbSnap.exists() ? lbSnap.data().scores || {} : {};
                const currentBest = existingScores[selectedLevel.id];

                if (!currentBest || wpm > currentBest.wpm) {
                    await setDoc(lbRef, {
                        displayName: displayName || 'Eagle Learner',
                        scores: {
                            ...existingScores,
                            [selectedLevel.id]: { wpm, accuracy, date: new Date().toISOString() }
                        }
                    }, { merge: true });
                }

                // Save personal best
                const pbRef = doc(db, 'users', user.uid, 'typer_scores', 'personal_best');
                if (isNewPB) {
                    await setDoc(pbRef, {
                        ...personalBest,
                        [selectedLevel.id]: { wpm, accuracy, date: new Date().toISOString() }
                    }, { merge: true });
                    setPersonalBest(prev => ({ ...prev, [selectedLevel.id]: { wpm, accuracy } }));
                }

                // Give coins
                const userRef = doc(db, 'users', user.uid);
                const newCoins = (coins || 0) + totalCoins;
                await setDoc(userRef, { coins: newCoins }, { merge: true });
                setCoins(newCoins);

                // Save Heatmap
                const newHeatmap = { ...globalHeatmap };
                for (const key in errorMap) {
                    newHeatmap[key] = (newHeatmap[key] || 0) + errorMap[key];
                }
                const heatmapRef = doc(db, 'users', user.uid, 'typer_scores', 'heatmap');
                await setDoc(heatmapRef, newHeatmap, { merge: true });
                setGlobalHeatmap(newHeatmap);

                // Save Vocab Mastery (Eagle SRS)
                try {
                    const statsRef = doc(db, 'users', user.uid, 'typerStats', 'vocabMastery');
                    let newMasteredCount = 0;
                    const updatedSrsData = { ...srsData };
                    const updatedLevelCounts = { ...srsLevelCounts };
                    
                    const getNextReviewInterval = (level) => {
                        switch(level) {
                            case 0: return 1000 * 60 * 60 * 24; // 1 day
                            case 1: return 1000 * 60 * 60 * 24 * 3; // 3 days
                            case 2: return 1000 * 60 * 60 * 24 * 7; // 7 days
                            case 3: return 1000 * 60 * 60 * 24 * 14; // 14 days
                            default: return 1000 * 60 * 60 * 24 * 30; // 30 days
                        }
                    };

                    passedWords.forEach(wordId => {
                        let currentRecord = updatedSrsData[wordId];
                        if (currentRecord === true) {
                            currentRecord = { level: 3, lastReviewed: Date.now() }; // Migrate old data
                        }
                        
                        const currentLevel = currentRecord?.level || 0;
                        const newLevel = isAudioOnly ? 4 : Math.min(currentLevel + 1, 3); // Max level 3 in normal mode, 4 in Audio-Only
                        
                        updatedSrsData[wordId] = {
                            level: newLevel,
                            lastReviewed: Date.now(),
                            nextReview: Date.now() + getNextReviewInterval(newLevel)
                        };

                        // If it just reached level 3, count it as a newly "Learned" word
                        if (currentLevel < 3 && newLevel >= 3) {
                            newMasteredCount++;
                        }
                    });

                    if (passedWords.length > 0) {
                        if (newMasteredCount > 0) {
                            updatedLevelCounts[selectedLevel.id] = (updatedLevelCounts[selectedLevel.id] || 0) + newMasteredCount;
                        }
                        await setDoc(statsRef, {
                            masteredWords: updatedSrsData,
                            levelCounts: updatedLevelCounts,
                            lastUpdated: new Date().toISOString()
                        }, { merge: true });
                        
                        setSrsData(updatedSrsData);
                        setSrsLevelCounts(updatedLevelCounts);
                    }
                } catch (err) {
                    console.error("Error saving SRS mastery:", err);
                }

                setRewardsGiven({ coins: totalCoins, isNewPB, pbBonus, isDailyChallenge, dailyBonus, isTimeAttack, isWeaknessMode, streakMult });

                // === BADGE CHECK ===
                const unlocked = { ...badges };
                let justUnlocked = null;
                const tryUnlock = (id) => { if (!unlocked[id]) { unlocked[id] = new Date().toISOString(); justUnlocked = id; } };

                // first_steps
                tryUnlock('first_steps');
                // speed_demon
                if (wpm >= 80) tryUnlock('speed_demon');
                // perfect_session
                if (mistakes === 0 && wordsCompleted >= 10) tryUnlock('perfect_session');
                // streak badges
                if (currentStreak >= 3) tryUnlock('streak_3');
                if (currentStreak >= 7) tryUnlock('streak_7');
                if (currentStreak >= 14) tryUnlock('streak_14');
                // century
                const totalMastered = Object.values(srsLevelCounts).reduce((a, b) => a + b, 0);
                if (totalMastered >= 100) tryUnlock('century');
                // c2_master
                if (selectedLevel.id === 'c2' && wpm >= 60) tryUnlock('c2_master');
                // blitz_king
                if (isTimeAttack && wordsCompleted >= 30) tryUnlock('blitz_king');
                // audio_ace
                if (isAudioOnly && wpm >= 50) tryUnlock('audio_ace');

                if (Object.keys(unlocked).length > Object.keys(badges).length) {
                    setBadges(unlocked);
                    if (justUnlocked) {
                        setNewBadge(BADGE_DEFS.find(b => b.id === justUnlocked));
                        setTimeout(() => setNewBadge(null), 4000);
                    }
                    const badgeRef = doc(db, 'users', user.uid, 'typerStats', 'badges');
                    await setDoc(badgeRef, { unlocked }, { merge: true });
                }

                // Save Session History (for proposal 4: Session History Graph)
                try {
                    const histRef = doc(db, 'users', user.uid, 'typerStats', 'sessionHistory');
                    const histSnap = await getDoc(histRef);
                    const existingSessions = histSnap.exists() ? (histSnap.data().sessions || []) : [];
                    existingSessions.push({
                        date: new Date().toISOString(),
                        level: selectedLevel.id,
                        wpm,
                        accuracy,
                        wordsCompleted,
                        mode: isDailyChallenge ? 'daily' : isTimeAttack ? 'timeattack' : isWeaknessMode ? 'weakness' : 'normal'
                    });
                    // Keep last 100 sessions
                    const trimmed = existingSessions.slice(-100);
                    await setDoc(histRef, { sessions: trimmed }, { merge: true });
                } catch (histErr) {
                    console.error('Session history save error:', histErr);
                }
                setScoreSaved(true);
            } catch (e) {
                console.error('Save score error:', e);
                setScoreSaved(true);
            }
        };
        saveScore();
    }, [isFinished]); // eslint-disable-line react-hooks/exhaustive-deps

    const handleRestart = () => {
        if (isDailyChallenge || isWeaknessMode || challengeData) {
            setSelectedLevel(null);
            setIsDailyChallenge(false);
            setIsWeaknessMode(false);
            setChallengeData(null);
            setIsTimeAttack(false);
            reset();
            return;
        }
        if (isTimeAttack) {
            setTimeLeft(60);
            const bigPool = shuffleArray([...selectedLevel.vocab]).slice(0, 100);
            setSessionVocab(bigPool);
        } else {
            setSessionVocab(shuffleArray(selectedLevel.vocab).slice(0, WORDS_PER_SESSION));
        }
        setScoreSaved(false);
        setRewardsGiven(null);
        reset();
    };

    // ======== LEVEL SELECT SCREEN ========
    if (!selectedLevel) {
        if (challengeData) {
            return (
                <div className="typer-level-select">
                    <div className="daily-challenge-banner" style={{ background: 'linear-gradient(135deg, #FF416C 0%, #FF4B2B 100%)', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
                        <h2>⚔️ Challenge Received!</h2>
                        <p style={{fontSize: '1.2rem', marginBottom: '20px'}}>{challengeData.name} challenged you to the <strong>{challengeData.levelObj.name}</strong> level!</p>
                        <p style={{fontSize: '1.1rem', marginBottom: '20px'}}>Target Ghost to beat: <strong style={{color: '#FFD700', fontSize: '1.4rem'}}>{challengeData.wpm} WPM</strong></p>
                        <div style={{display: 'flex', justifyContent: 'center', gap: '15px'}}>
                            <button className="btn-start" onClick={() => {
                                setSelectedLevel(challengeData.levelObj);
                                setSessionVocab(seededShuffleArray(challengeData.levelObj.vocab, challengeSeed).slice(0, WORDS_PER_SESSION));
                            }}>Accept Challenge</button>
                            <button className="btn-exit" onClick={() => {
                                setChallengeData(null);
                                window.history.replaceState({}, document.title, window.location.pathname);
                            }}>Decline</button>
                        </div>
                    </div>
                </div>
            );
        }

        return (
            <div className={`typer-container theme-${currentTheme}`}>
            <TyperStatsModal isOpen={isStatsOpen} onClose={() => setIsStatsOpen(false)} levels={LEVELS} mode={mode} />

                {/* Badge Unlock Popup */}
                {newBadge && (
                    <div style={{
                        position: 'fixed', top: '80px', left: '50%', transform: 'translateX(-50%)',
                        background: 'linear-gradient(135deg, #16213e 0%, #0f3460 100%)',
                        border: `2px solid ${RARITY_COLORS[newBadge.rarity]}`,
                        borderRadius: '20px', padding: '20px 35px', zIndex: 9999,
                        boxShadow: `0 10px 40px ${RARITY_COLORS[newBadge.rarity]}60`,
                        animation: 'badgeSlideIn 0.5s ease-out, badgeFadeOut 0.5s 3.5s ease-in forwards',
                        textAlign: 'center'
                    }}>
                        <div style={{ fontSize: '0.7rem', color: RARITY_COLORS[newBadge.rarity], textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '5px', fontWeight: 800 }}>
                            🌟 Badge Unlocked!
                        </div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#fff', marginBottom: '4px' }}>
                            {newBadge.name}
                        </div>
                        <div style={{ fontSize: '0.85rem', color: '#aaa' }}>{newBadge.desc}</div>
                    </div>
                )}
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                    <h2 className="typer-hero-title">🦅 Eagle Typer⌨️ <span style={{fontSize: '0.4em', WebkitTextFillColor: '#00f2fe', textShadow: 'none', verticalAlign: 'middle', fontWeight: 600, paddingLeft: '5px'}}>(Beta)</span></h2>
                    <p className="typer-hero-subtitle">Type faster. Learn faster.</p>
                </div>

                {/* Streak & Badge Summary */}
                <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '25px', flexWrap: 'wrap' }}>
                    {/* Streak Badge */}
                    <div style={{
                        background: streak >= 3 ? 'linear-gradient(135deg, rgba(255,107,107,0.15) 0%, rgba(255,154,0,0.1) 100%)' : 'rgba(255,255,255,0.03)',
                        border: streak >= 3 ? '1px solid rgba(255,107,107,0.4)' : '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '15px', padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '10px'
                    }}>
                        <span style={{ fontSize: '1.3rem' }}>{getStreakEmoji(streak)}</span>
                        <div>
                            <div style={{ fontWeight: 800, color: streak >= 3 ? '#ff6b6b' : '#888', fontSize: '1rem' }}>
                                {streak > 0 ? `${streak}-Day Streak` : 'Start a Streak!'}
                            </div>
                            <div style={{ fontSize: '0.75rem', color: '#8b949e' }}>
                                Coin Multiplier: <span style={{ color: '#FFD700', fontWeight: 800 }}>x{getStreakMultiplier(streak)}</span>
                            </div>
                        </div>
                    </div>
                    {/* Badges Count */}
                    <div style={{
                        background: 'rgba(193,117,245,0.08)', border: '1px solid rgba(193,117,245,0.3)',
                        borderRadius: '15px', padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '10px',
                        cursor: 'pointer'
                    }} onClick={() => setIsStatsOpen(true)}>
                        <span style={{ fontSize: '1.3rem' }}>🏅</span>
                        <div>
                            <div style={{ fontWeight: 800, color: '#c175f5', fontSize: '1rem' }}>
                                {Object.keys(badges).length} / {BADGE_DEFS.length} Badges
                            </div>
                            <div style={{ fontSize: '0.75rem', color: '#8b949e' }}>Tap to view all</div>
                        </div>
                    </div>
                </div>

                {/* Mode Toggle */}
                <div style={{ display: 'flex', gap: '15px', marginBottom: '40px', background: 'rgba(255,255,255,0.03)', padding: '8px', borderRadius: '40px', border: '1px solid rgba(255,255,255,0.1)', flexWrap: 'wrap', justifyContent: 'center' }}>
                    <button 
                        onClick={() => setMode('romaji')}
                        style={{ padding: '12px 30px', borderRadius: '30px', border: 'none', background: mode === 'romaji' ? 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' : 'transparent', color: mode === 'romaji' ? '#fff' : '#888', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.3s', fontSize: '1rem', boxShadow: mode === 'romaji' ? '0 4px 15px rgba(79, 172, 254, 0.4)' : 'none' }}
                    >
                        🇯🇵 Japanese
                    </button>
                    <button 
                        onClick={() => setMode('english')}
                        style={{ padding: '12px 30px', borderRadius: '30px', border: 'none', background: mode === 'english' ? 'linear-gradient(135deg, #ff0844 0%, #ffb199 100%)' : 'transparent', color: mode === 'english' ? '#fff' : '#888', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.3s', fontSize: '1rem', boxShadow: mode === 'english' ? '0 4px 15px rgba(255, 8, 68, 0.4)' : 'none' }}
                    >
                        🇺🇸 English
                    </button>
                    <button 
                        onClick={() => setIsBgmEnabled(!isBgmEnabled)}
                        style={{ padding: '12px 30px', borderRadius: '30px', border: '1px solid', borderColor: isBgmEnabled ? '#3498db' : 'rgba(255,255,255,0.2)', background: isBgmEnabled ? 'rgba(52, 152, 219, 0.15)' : 'transparent', color: isBgmEnabled ? '#3498db' : '#888', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.3s', fontSize: '1rem', marginLeft: '10px' }}
                    >
                        🎵 BGM: {isBgmEnabled ? 'ON' : 'OFF'}
                    </button>
                    <button 
                        onClick={() => setIsAudioOnly(!isAudioOnly)}
                        style={{ padding: '12px 30px', borderRadius: '30px', border: '1px solid', borderColor: isAudioOnly ? '#c175f5' : 'rgba(255,255,255,0.2)', background: isAudioOnly ? 'rgba(193, 117, 245, 0.15)' : 'transparent', color: isAudioOnly ? '#c175f5' : '#888', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.3s', fontSize: '1rem', marginLeft: '10px' }}
                    >
                        🎧 Audio-Only: {isAudioOnly ? 'ON' : 'OFF'}
                    </button>
                    <button 
                        onClick={() => setIsSentenceMode(!isSentenceMode)}
                        style={{ padding: '12px 30px', borderRadius: '30px', border: '1px solid', borderColor: isSentenceMode ? '#2ecc71' : 'rgba(255,255,255,0.2)', background: isSentenceMode ? 'rgba(46, 204, 113, 0.15)' : 'transparent', color: isSentenceMode ? '#2ecc71' : '#888', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.3s', fontSize: '1rem', marginLeft: '10px' }}
                    >
                        📝 Sentences: {isSentenceMode ? 'ON' : 'OFF'}
                    </button>
                    <button 
                        onClick={() => setIsThemeModalOpen(true)}
                        style={{ padding: '12px 30px', borderRadius: '30px', border: '1px solid rgba(255,255,255,0.2)', background: 'transparent', color: '#fff', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.3s', fontSize: '1rem', marginLeft: 'auto' }}
                        onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                        onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                        🎨 Themes
                    </button>
                    <button 
                        onClick={() => setIsStatsOpen(true)}
                        style={{ padding: '12px 30px', borderRadius: '30px', border: '1px solid rgba(255,255,255,0.2)', background: 'transparent', color: '#fff', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.3s', fontSize: '1rem' }}
                        onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                        onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                        📊 My Status
                    </button>
                </div>

                {/* ===== DAILY CHALLENGE CARD ===== */}
                <div onClick={dailyCompleted ? undefined : startDailyChallenge} style={{
                    width: '100%', maxWidth: '950px', marginBottom: '30px', cursor: dailyCompleted ? 'default' : 'pointer',
                    background: dailyCompleted
                        ? 'linear-gradient(135deg, rgba(46,204,113,0.1) 0%, rgba(39,174,96,0.05) 100%)'
                        : 'linear-gradient(135deg, rgba(255,107,107,0.15) 0%, rgba(255,154,0,0.1) 100%)',
                    border: dailyCompleted ? '2px solid rgba(46,204,113,0.4)' : '2px solid rgba(255,107,107,0.4)',
                    borderRadius: '20px', padding: '25px 30px',
                    transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
                    position: 'relative', overflow: 'hidden'
                }}
                onMouseOver={(e) => { if (!dailyCompleted) { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(255,107,107,0.3)'; } }}
                onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                    {/* Animated background shimmer */}
                    {!dailyCompleted && (
                        <div style={{
                            position: 'absolute', top: 0, left: '-100%', width: '200%', height: '100%',
                            background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.03) 50%, transparent 100%)',
                            animation: 'shimmer 3s infinite'
                        }} />
                    )}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px', position: 'relative', zIndex: 1, flexWrap: 'wrap' }}>
                        <div style={{ fontSize: '2.5rem' }}>{dailyCompleted ? '✅' : '🔥'}</div>
                        <div style={{ flex: 1, minWidth: '200px' }}>
                            <div style={{ fontWeight: 900, fontSize: '1.4rem', color: dailyCompleted ? '#2ecc71' : '#ff6b6b', marginBottom: '4px' }}>
                                {dailyCompleted ? 'Daily Challenge Complete!' : "Today's Daily Challenge"}
                            </div>
                            <div style={{ color: '#8b949e', fontSize: '0.9rem' }}>
                                {dailyCompleted
                                    ? `Your score: ${dailyBestWpm} WPM — Come back tomorrow!`
                                    : '10 mystery words from all levels • Everyone gets the same words • 1 attempt only!'}
                            </div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '0.75rem', color: '#aaa', textTransform: 'uppercase', letterSpacing: '1px' }}>Reward</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#FFD700' }}>+{DAILY_COIN_REWARD} G</div>
                        </div>
                        {!dailyCompleted && <div style={{ fontSize: '1.5rem', color: 'rgba(255,107,107,0.6)' }}>→</div>}
                    </div>
                    {/* Mini daily leaderboard preview */}
                    {dailyLeaderboard.length > 0 && (
                        <div style={{ marginTop: '15px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.08)', position: 'relative', zIndex: 1 }}>
                            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'center' }}>
                                {dailyLeaderboard.slice(0, 3).map((entry, i) => (
                                    <div key={i} style={{
                                        display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem',
                                        background: entry.uid === user?.uid ? 'rgba(79,172,254,0.15)' : 'rgba(255,255,255,0.03)',
                                        padding: '4px 12px', borderRadius: '20px',
                                        border: entry.uid === user?.uid ? '1px solid rgba(79,172,254,0.4)' : '1px solid rgba(255,255,255,0.05)'
                                    }}>
                                        <span>{i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}</span>
                                        <span style={{ color: '#ccc', fontWeight: 600 }}>{entry.name}</span>
                                        <span style={{ color: '#4facfe', fontWeight: 800 }}>{entry.wpm}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    {/* Audible ad — shown only when daily challenge is done */}
                    {dailyCompleted && (
                        <a href="https://amzn.to/4tqtQhV" target="_blank" rel="noopener noreferrer" style={{
                            display: 'flex', alignItems: 'center', gap: '12px', marginTop: '15px',
                            padding: '12px 18px', borderRadius: '14px',
                            background: 'linear-gradient(135deg, rgba(255,153,0,0.08) 0%, rgba(255,200,50,0.03) 100%)',
                            border: '1px solid rgba(255,153,0,0.2)', textDecoration: 'none',
                            position: 'relative', zIndex: 1
                        }}>
                            <span style={{ fontSize: '1.3rem' }}>🎧</span>
                            <span style={{ flex: 1, fontSize: '0.8rem', color: '#FF9900', fontWeight: 700 }}>{mode === 'romaji' ? 'Listen to Japanese audiobooks with Audible while you wait!' : '待ち時間にAudible — 英語リスニングも鍛えよう'}</span>
                            <span style={{ background: '#FF9900', color: '#fff', fontWeight: 800, padding: '5px 12px', borderRadius: '10px', fontSize: '0.75rem' }}>Free Trial</span>
                        </a>
                    )}
                </div>

                {/* ===== SPECIAL MODES ROW ===== */}
                <div style={{ display: 'flex', gap: '15px', maxWidth: '950px', width: '100%', marginBottom: '25px', flexWrap: 'wrap' }}>
                    {/* Weakness Trainer Button */}
                    <div onClick={Object.keys(globalHeatmap).length > 0 ? startWeaknessTrainer : undefined}
                        style={{
                            flex: '1 1 280px', cursor: Object.keys(globalHeatmap).length > 0 ? 'pointer' : 'not-allowed',
                            background: 'rgba(231,76,60,0.1)', border: '1px solid rgba(231,76,60,0.3)',
                            borderRadius: '16px', padding: '18px 22px', transition: 'all 0.3s',
                            opacity: Object.keys(globalHeatmap).length > 0 ? 1 : 0.4
                        }}
                        onMouseOver={(e) => { if (Object.keys(globalHeatmap).length > 0) { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(231,76,60,0.2)'; } }}
                        onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                    >
                        <div style={{ fontWeight: 800, fontSize: '1.1rem', color: '#e74c3c', marginBottom: '4px' }}>🎯 Weakness Trainer</div>
                        <div style={{ color: '#8b949e', fontSize: '0.8rem' }}>
                            {Object.keys(globalHeatmap).length > 0
                                ? `Focus on your ${Math.min(5, Object.keys(globalHeatmap).length)} weakest keys`
                                : 'Play a few sessions first to unlock'}
                        </div>
                    </div>
                    {/* Time Attack Button — shown as info, starts from level cards */}
                    <div style={{
                        flex: '1 1 280px',
                        background: 'rgba(243,156,18,0.1)', border: '1px solid rgba(243,156,18,0.3)',
                        borderRadius: '16px', padding: '18px 22px', display: 'flex', alignItems: 'center', gap: '15px'
                    }}>
                        <div>
                            <div style={{ fontWeight: 800, fontSize: '1.1rem', color: '#f39c12', marginBottom: '4px' }}>⏱️ Time Attack</div>
                            <div style={{ color: '#8b949e', fontSize: '0.8rem' }}>Long-press any level card to start a 60s blitz!</div>
                        </div>
                    </div>
                </div>

                <div className="typer-levels-grid">
                    {LEVELS.map(level => {
                        const pb = personalBest[level.id];
                        return (
                            <div 
                                key={level.id}
                                onClick={() => startSession(level)}
                                onContextMenu={(e) => { e.preventDefault(); startTimeAttack(level); }}
                                className="level-card"
                                style={{ '--card-color': level.color }}
                            >
                                <div className="level-card-color-strip"></div>
                                <div className="level-card-content">
                                    <div className="level-card-emoji-wrapper">
                                        {level.emoji}
                                    </div>
                                    <div className="level-card-info">
                                        <div className="level-card-title-row">
                                            <span className="level-card-name">{level.name}</span>
                                            <span className="level-card-badge">{level.label}</span>
                                        </div>
                                        <div className="level-card-stats">
                                            <span>{level.vocab.length} words</span>
                                            <span>•</span>
                                            <span style={{color: '#f1c40f', fontWeight: 'bold'}}>+{level.coinReward} G</span>
                                        </div>
                                        {pb && (
                                            <div className="level-card-pb">
                                                🏆 Best: {pb.wpm} WPM ({pb.accuracy}%)
                                            </div>
                                        )}
                                    </div>
                                    <div className="level-card-arrow">→</div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* ===== AUDIBLE AFFILIATE BANNER ===== */}
                <a
                    href="https://amzn.to/4tqtQhV"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        display: 'flex', alignItems: 'center', gap: '20px',
                        maxWidth: '950px', width: '100%', marginTop: '30px',
                        padding: '20px 28px', borderRadius: '18px',
                        background: 'linear-gradient(135deg, rgba(255,153,0,0.08) 0%, rgba(255,200,50,0.04) 100%)',
                        border: '1px solid rgba(255,153,0,0.25)',
                        textDecoration: 'none', cursor: 'pointer',
                        transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
                        position: 'relative', overflow: 'hidden'
                    }}
                    onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(255,153,0,0.15)'; e.currentTarget.style.borderColor = 'rgba(255,153,0,0.5)'; }}
                    onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'rgba(255,153,0,0.25)'; }}
                >
                    <div style={{ fontSize: '2.2rem', flexShrink: 0 }}>🎧</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#FF9900', marginBottom: '3px', letterSpacing: '0.5px' }}>
                            {mode === 'romaji' ? 'Audible — Train Your Japanese Ear' : 'Audible — リスニング力も鍛えよう'}
                        </div>
                        <div style={{ fontSize: '0.82rem', color: '#8b949e', lineHeight: 1.4 }}>
                            {mode === 'romaji' ? 'Take a break from typing — listen to Japanese audiobooks for free 📚' : 'タイピングの休憩にオーディオブックはいかが？英語・日本語の本が聴き放題 📚'}
                        </div>
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'rgba(255,153,0,0.6)', letterSpacing: '1px', textTransform: 'uppercase', fontWeight: 700, flexShrink: 0 }}>
                        AD →
                    </div>
                </a>

                <div style={{ marginTop: '40px' }}>
                    <button onClick={() => navigate('/app')} className="btn-typer-action">
                        ← Back to Study
                    </button>
                </div>

                {isThemeModalOpen && (
                    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10000, backdropFilter: 'blur(5px)' }}>
                        <div style={{ background: '#161b22', padding: '30px', borderRadius: '20px', width: '90%', maxWidth: '500px', border: '1px solid #30363d', textAlign: 'center' }}>
                            <h2 style={{ margin: '0 0 20px', color: '#fff' }}>🎨 Select Theme</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                {THEMES.map(theme => {
                                    const isUnlocked = !theme.condition || badges[theme.condition];
                                    return (
                                        <button 
                                            key={theme.id}
                                            onClick={() => isUnlocked && handleThemeSelect(theme.id)}
                                            style={{
                                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                                padding: '15px 20px', borderRadius: '15px', border: currentTheme === theme.id ? `2px solid ${theme.previewColor}` : '1px solid #30363d',
                                                background: theme.previewBg, color: theme.previewColor, cursor: isUnlocked ? 'pointer' : 'not-allowed',
                                                opacity: isUnlocked ? 1 : 0.5, fontWeight: 'bold', fontSize: '1.1rem', transition: 'all 0.2s'
                                            }}
                                        >
                                            <span>{theme.name}</span>
                                            {isUnlocked ? (
                                                currentTheme === theme.id ? <span style={{fontSize: '1.2rem'}}>✅</span> : null
                                            ) : (
                                                <span style={{ fontSize: '0.85rem', color: '#888', background: 'rgba(0,0,0,0.5)', padding: '4px 8px', borderRadius: '8px' }}>🔒 {theme.conditionLabel}</span>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                            <button onClick={() => setIsThemeModalOpen(false)} style={{ marginTop: '25px', padding: '10px 30px', borderRadius: '20px', background: 'rgba(255,255,255,0.1)', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>Close</button>
                        </div>
                    </div>
                )}
            </div>
        );
    }

    // ======== RESULTS SCREEN ========
    if (isFinished) {
        const totalKeystrokes = sessionVocab.reduce((acc, word) => acc + (word[mode] || '').length, 0) + mistakes;
        const accuracy = totalKeystrokes > 0 ? Math.round(((totalKeystrokes - mistakes) / totalKeystrokes) * 100) : 0;

        return (
            <div className={`typer-container theme-${currentTheme}`}>
                <div className="typer-end-screen">
                    <h2>Session Complete!</h2>
                    <div style={{ fontSize: '1.2em', color: selectedLevel.color, fontWeight: '800', marginBottom: '10px' }}>
                        {selectedLevel.emoji} {selectedLevel.name} — {selectedLevel.label}
                    </div>

                    <div className="final-stats">
                        <div className="stat-box">
                            <span className="stat-label">WPM</span>
                            <span className="stat-value">{wpm}</span>
                        </div>
                        <div className="stat-box">
                            <span className="stat-label">Accuracy</span>
                            <span className="stat-value">{accuracy}%</span>
                        </div>
                        <div className="stat-box">
                            <span className="stat-label">Words</span>
                            <span className="stat-value">{wordsCompleted}</span>
                        </div>
                    </div>
                    
                    {/* ===== ADSENSE: TYPER RESULT SCREEN ===== */}
                    <div style={{ minHeight: '90px', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '20px 0', width: '100%', overflow: 'hidden' }}>
                        <ins className="adsbygoogle"
                             style={{ display: 'block', width: '100%' }}
                             data-ad-client="ca-pub-3694808392279984"
                             data-ad-slot="5395228297"
                             data-ad-format="horizontal"
                             data-full-width-responsive="true"></ins>
                    </div>

                    {/* Rewards */}
                    {rewardsGiven && (
                        <div style={{
                            background: 'rgba(255,215,0,0.1)', border: '2px solid #FFD700',
                            borderRadius: '16px', padding: '15px 25px', margin: '20px 0',
                            display: 'flex', justifyContent: 'center', gap: '25px', flexWrap: 'wrap'
                        }}>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '0.8em', color: '#aaa', textTransform: 'uppercase', letterSpacing: '1px' }}>Earned</div>
                                <div style={{ fontSize: '1.5em', fontWeight: '900', color: '#FFD700' }}>+{rewardsGiven.coins} G</div>
                            </div>
                            {rewardsGiven.isNewPB && (
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '0.8em', color: '#aaa', textTransform: 'uppercase', letterSpacing: '1px' }}>Bonus</div>
                                    <div style={{ fontSize: '1.5em', fontWeight: '900', color: '#e74c3c' }}>🏆 NEW PB!</div>
                                </div>
                            )}
                            {rewardsGiven.isDailyChallenge && (
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '0.8em', color: '#aaa', textTransform: 'uppercase', letterSpacing: '1px' }}>Daily Bonus</div>
                                    <div style={{ fontSize: '1.5em', fontWeight: '900', color: '#ff6b6b' }}>🔥 +{rewardsGiven.dailyBonus} G</div>
                                </div>
                            )}
                            {rewardsGiven.streakMult > 1 && (
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '0.8em', color: '#aaa', textTransform: 'uppercase', letterSpacing: '1px' }}>Streak</div>
                                    <div style={{ fontSize: '1.5em', fontWeight: '900', color: '#ff6b6b' }}>{getStreakEmoji(streak)} x{rewardsGiven.streakMult}</div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* WPM Chart Analytics */}
                    {wpmHistory && wpmHistory.length > 0 && (
                        <div style={{ margin: '20px 0', background: 'rgba(255,255,255,0.02)', padding: '20px 10px 10px', borderRadius: '15px', height: '250px', width: '100%' }}>
                            <h3 style={{ color: '#aaa', fontSize: '0.9rem', textTransform: 'uppercase', marginBottom: '15px', paddingLeft: '10px' }}>WPM History</h3>
                            <ResponsiveContainer width="100%" height="80%">
                                <LineChart data={wpmHistory} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                                    <XAxis dataKey="time" stroke="#888" tick={{ fill: '#888', fontSize: 12 }} />
                                    <YAxis stroke="#888" tick={{ fill: '#888', fontSize: 12 }} />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Line type="monotone" dataKey="wpm" stroke="#4facfe" strokeWidth={3} dot={(props) => {
                                        const { cx, cy, payload } = props;
                                        if (payload.mistakes > 0) {
                                            return <circle cx={cx} cy={cy} r={4} fill="#ff6b81" stroke="none" key={`dot-${payload.time}`} />;
                                        }
                                        return <circle cx={cx} cy={cy} r={0} key={`dot-${payload.time}`} />;
                                    }} activeDot={{ r: 6 }} />
                                    <Line type="monotone" dataKey="rawWpm" stroke="#8b949e" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    )}

                    {/* Analytics */}
                    <div style={{ margin: '20px 0', background: 'rgba(255,255,255,0.05)', padding: '15px', borderRadius: '15px' }}>
                        <h3 style={{ color: '#aaa', fontSize: '0.9rem', textTransform: 'uppercase', marginBottom: '10px' }}>Top 3 Slowest Words</h3>
                        {wordTimes.sort((a, b) => b.time - a.time).slice(0, 3).map((w, i) => (
                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '5px 0' }}>
                                <span>{w.word.japanese} <span style={{color: '#888', fontSize: '0.8em'}}>({w.word[mode]})</span></span>
                                <span style={{ color: '#ff6b81' }}>{(w.time / 1000).toFixed(1)}s</span>
                            </div>
                        ))}
                    </div>

                    {/* All Session Words & Report Audio */}
                    <div style={{ margin: '20px 0', background: 'rgba(255,255,255,0.05)', padding: '15px', borderRadius: '15px', maxHeight: '200px', overflowY: 'auto' }}>
                        <h3 style={{ color: '#aaa', fontSize: '0.9rem', textTransform: 'uppercase', marginBottom: '10px' }}>Session Words & Audio Report</h3>
                        <p style={{ fontSize: '0.8rem', color: '#888', marginBottom: '10px' }}>発音（ピッチアクセントなど）がおかしい単語があれば 🚩 で報告してください。自動でひらがな読みにフォールバック修正されます。</p>
                        {sessionVocab && sessionVocab.map((w, i) => (
                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '5px 0' }}>
                                <span>{w.japanese} <span style={{color: '#888', fontSize: '0.8em'}}>({w[mode]})</span></span>
                                <button 
                                    onClick={() => handleReportAudio(w)}
                                    style={{
                                        background: 'transparent', border: '1px solid #ff6b81', color: '#ff6b81',
                                        borderRadius: '5px', padding: '2px 8px', fontSize: '0.8em', cursor: 'pointer',
                                        transition: 'all 0.2s'
                                    }}
                                    onMouseOver={(e) => { e.target.style.background = '#ff6b81'; e.target.style.color = '#fff'; }}
                                    onMouseOut={(e) => { e.target.style.background = 'transparent'; e.target.style.color = '#ff6b81'; }}
                                >
                                    🚩 報告
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* ===== AUDIBLE AD — SESSION COMPLETE ===== */}
                    <a href="https://amzn.to/4tqtQhV" target="_blank" rel="noopener noreferrer" style={{
                        display: 'flex', alignItems: 'center', gap: '15px', margin: '20px 0',
                        padding: '16px 20px', borderRadius: '16px',
                        background: 'linear-gradient(135deg, rgba(255,153,0,0.1) 0%, rgba(255,200,50,0.05) 100%)',
                        border: '1px solid rgba(255,153,0,0.3)', textDecoration: 'none',
                        transition: 'all 0.3s'
                    }}
                        onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(255,153,0,0.15)'; }}
                        onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                    >
                        <div style={{ fontSize: '1.8rem', flexShrink: 0 }}>🎧</div>
                        <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#FF9900', marginBottom: '2px' }}>{mode === 'romaji' ? 'Take a break with Audible — Train your listening!' : '休憩にAudible — リスニング力も鍛えよう'}</div>
                            <div style={{ fontSize: '0.75rem', color: '#8b949e' }}>{mode === 'romaji' ? 'Listen to Japanese & English audiobooks for free 📚' : '英語・日本語のオーディオブックが聴き放題 📚'}</div>
                        </div>
                        <div style={{ background: '#FF9900', color: '#fff', fontWeight: 800, padding: '8px 16px', borderRadius: '12px', fontSize: '0.85rem', flexShrink: 0 }}>Free Trial</div>
                    </a>

                    {/* Leaderboard */}
                    {/* Show daily leaderboard for daily challenge, otherwise normal leaderboard */}
                    {isDailyChallenge && dailyLeaderboard.length > 0 && (
                        <div style={{ margin: '20px 0', textAlign: 'left' }}>
                            <h3 style={{ textAlign: 'center', color: '#ff6b6b', marginBottom: '10px', fontSize: '1.1em' }}>
                                🔥 Today's Daily Leaderboard
                            </h3>
                            {dailyLeaderboard.slice(0, 10).map((entry, i) => (
                                <div key={i} style={{
                                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                    padding: '8px 15px', borderRadius: '10px', marginBottom: '5px',
                                    background: entry.uid === user?.uid ? 'rgba(255,107,107,0.15)' : 'rgba(255,255,255,0.03)',
                                    border: entry.uid === user?.uid ? '1px solid #ff6b6b' : '1px solid transparent'
                                }}>
                                    <span style={{ fontWeight: '800', color: i === 0 ? '#FFD700' : i === 1 ? '#C0C0C0' : i === 2 ? '#CD7F32' : '#888' }}>
                                        {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}.`} {entry.name}
                                    </span>
                                    <span style={{ fontWeight: '900', color: '#ff6b6b' }}>{entry.wpm} WPM</span>
                                </div>
                            ))}
                        </div>
                    )}
                    {!isDailyChallenge && leaderboard.length > 0 && (
                        <div style={{ margin: '20px 0', textAlign: 'left' }}>
                            <h3 style={{ textAlign: 'center', color: '#FFD700', marginBottom: '10px', fontSize: '1.1em' }}>
                                🏆 {selectedLevel.name} Leaderboard
                            </h3>
                            {leaderboard.slice(0, 5).map((entry, i) => (
                                <div key={i} style={{
                                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                    padding: '8px 15px', borderRadius: '10px', marginBottom: '5px',
                                    background: entry.uid === user?.uid ? 'rgba(79,172,254,0.15)' : 'rgba(255,255,255,0.03)',
                                    border: entry.uid === user?.uid ? '1px solid #4facfe' : '1px solid transparent'
                                }}>
                                    <span style={{ fontWeight: '800', color: i === 0 ? '#FFD700' : i === 1 ? '#C0C0C0' : i === 2 ? '#CD7F32' : '#888' }}>
                                        {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}.`} {entry.name}
                                    </span>
                                    <span style={{ fontWeight: '900', color: '#4facfe' }}>{entry.wpm} WPM</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {!isDailyChallenge && (
                        <div style={{ marginTop: '20px', marginBottom: '10px' }}>
                            <button 
                                className="btn-start" 
                                style={{ background: 'linear-gradient(135deg, #FF416C 0%, #FF4B2B 100%)', fontSize: '0.9em', padding: '8px 15px' }}
                                onClick={() => {
                                    const seed = Math.floor(Math.random() * 1000000).toString(16);
                                    const name = encodeURIComponent(user?.displayName || "Challenger");
                                    const code = btoa(`${selectedLevel.id}_${seed}_${wpm}_${name}`);
                                    const url = `${window.location.origin}/app/typer?c=${code}`;
                                    navigator.clipboard.writeText(url);
                                    alert('⚔️ Challenge link copied to clipboard! Send it to a friend!');
                                }}
                            >
                                ⚔️ Challenge a Friend
                            </button>
                        </div>
                    )}

                    <div style={{ marginTop: '15px' }}>
                        {isDailyChallenge ? (
                            <button className="btn-exit" onClick={() => { setSelectedLevel(null); setIsDailyChallenge(false); reset(); }}>Back to Levels</button>
                        ) : (
                            <>
                                <button className="btn-restart" onClick={handleRestart}>Play Again</button>
                                <button className="btn-exit" onClick={() => { setSelectedLevel(null); reset(); }}>Change Level</button>
                            </>
                        )}
                        <button className="btn-exit" onClick={() => navigate('/app')}>Exit</button>
                    </div>
                </div>
            </div>
        );
    }

    // ======== GAMEPLAY SCREEN ========
    return (
        <div className={`typer-container theme-${currentTheme}`}>
            {/* Level indicator */}
            <div style={{
                position: 'fixed', top: '10px', left: '50%', transform: 'translateX(-50%)',
                background: `${selectedLevel.color}20`, border: `2px solid ${selectedLevel.color}`,
                borderRadius: '30px', padding: '6px 20px', fontWeight: '900', fontSize: '0.9em',
                color: selectedLevel.color, zIndex: 100, letterSpacing: '1px'
            }}>
                {selectedLevel.emoji} {selectedLevel.name} — {isTimeAttack ? '⏱️ Time Attack' : selectedLevel.label}
            </div>

            {/* Time Attack Countdown */}
            {isTimeAttack && startTime && (
                <div className={`time-attack-timer ${timeLeft <= 10 ? 'warning' : ''}`}>
                    {timeLeft}s
                </div>
            )}

            {/* Header & Stats */}
            <div className="typer-header">
                <div className="stat-box">
                    <span className="stat-label">WPM</span>
                    <span className="stat-value">{wpm}</span>
                </div>
                <div className="stat-box">
                    <span className="stat-label">Combo</span>
                    <span className={`stat-value ${combo > 5 ? 'combo-active' : ''}`}>{combo}</span>
                </div>
                <div className="stat-box">
                    <span className="stat-label">{isTimeAttack ? 'Words' : 'Progress'}</span>
                    <span className="stat-value" style={{color: '#888', fontSize: '1.5rem'}}>{isTimeAttack ? wordsCompleted : `${currentIndex} / ${vocabList.length}`}</span>
                </div>
            </div>

            {/* Ghost Racing & Player Progress */}
            <div style={{ width: '100%', maxWidth: '800px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ width: '30px', fontSize: '1.2rem' }}>👻</span>
                    <div style={{ flex: 1, height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${ghostProgress * 100}%`, background: 'rgba(255,255,255,0.4)', transition: 'width 0.1s linear' }}></div>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <span style={{ width: '30px', fontSize: '1.2rem' }}>🦅</span>
                    <div style={{ flex: 1, height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden', boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.5)' }}>
                        <div style={{ height: '100%', width: `${(currentIndex / vocabList.length) * 100}%`, background: 'linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)', transition: 'width 0.3s ease' }}></div>
                    </div>
                </div>
            </div>

            {/* Main Typer Area */}
            <div className={`typer-word-container ${shakeActive ? 'shake-active' : ''} ${errorShake ? 'error-shake' : ''} ${combo >= 50 ? 'combo-god' : combo >= 20 ? 'combo-fire' : ''}`}>
                <div className="display-word">
                    {(() => {
                        const displayJp = isSentenceMode && currentWord.example ? currentWord.example : currentWord.japanese;
                        return isAudioOnly ? <span style={{ color: '#c175f5', fontSize: '1.2em' }}>🎧 Listen...</span> : renderGrammarColoredText(displayJp, false, true);
                    })()}
                </div>
                
                <div className="target-string">
                    <span className="typed-char">{typed}</span>
                    <span className="cursor"></span>
                    <span className="untyped-char">
                        {(() => {
                            const untyped = targetString.substring(typed.length);
                            if (!untyped) return null;
                            const nextChar = untyped[0];
                            const restChars = untyped.substring(1);
                            const finger = FINGER_MAP[nextChar.toLowerCase()];
                            const isLeft = finger && finger.endsWith('-l');
                            const isRight = finger && finger.endsWith('-r');
                            const nextClass = isLeft ? 'next-left' : isRight ? 'next-right' : '';
                            
                            return (
                                <>
                                    <span className={`next-char ${nextClass}`}>
                                        {isAudioOnly ? '•' : nextChar}
                                    </span>
                                    {isAudioOnly ? restChars.replace(/./g, '•') : restChars}
                                </>
                            );
                        })()}
                    </span>
                </div>
                
                {/* Hiragana reading hint with live highlighting (romaji mode only) */}
                {mode === 'romaji' && !isAudioOnly && (() => {
                    const romaji = targetString;
                    // Segment romaji into hiragana chunks
                    const ROMAJI_MAP = [
                        ['sha','しゃ'],['shi','し'],['shu','しゅ'],['sho','しょ'],
                        ['cha','ちゃ'],['chi','ち'],['chu','ちゅ'],['cho','ちょ'],
                        ['tsu','つ'],['dzu','づ'],
                        ['kya','きゃ'],['kyu','きゅ'],['kyo','きょ'],
                        ['gya','ぎゃ'],['gyu','ぎゅ'],['gyo','ぎょ'],
                        ['nya','にゃ'],['nyu','にゅ'],['nyo','にょ'],
                        ['hya','ひゃ'],['hyu','ひゅ'],['hyo','ひょ'],
                        ['bya','びゃ'],['byu','びゅ'],['byo','びょ'],
                        ['pya','ぴゃ'],['pyu','ぴゅ'],['pyo','ぴょ'],
                        ['mya','みゃ'],['myu','みゅ'],['myo','みょ'],
                        ['rya','りゃ'],['ryu','りゅ'],['ryo','りょ'],
                        ['jya','じゃ'],['jyu','じゅ'],['jyo','じょ'],
                        ['ka','か'],['ki','き'],['ku','く'],['ke','け'],['ko','こ'],
                        ['sa','さ'],['si','し'],['su','す'],['se','せ'],['so','そ'],
                        ['ta','た'],['ti','ち'],['tu','つ'],['te','て'],['to','と'],
                        ['na','な'],['ni','に'],['nu','ぬ'],['ne','ね'],['no','の'],
                        ['ha','は'],['hi','ひ'],['hu','ふ'],['he','へ'],['ho','ほ'],
                        ['ma','ま'],['mi','み'],['mu','む'],['me','め'],['mo','も'],
                        ['ya','や'],['yu','ゆ'],['yo','よ'],
                        ['ra','ら'],['ri','り'],['ru','る'],['re','れ'],['ro','ろ'],
                        ['wa','わ'],['wo','を'],
                        ['ga','が'],['gi','ぎ'],['gu','ぐ'],['ge','げ'],['go','ご'],
                        ['za','ざ'],['zi','じ'],['zu','ず'],['ze','ぜ'],['zo','ぞ'],
                        ['da','だ'],['di','ぢ'],['du','づ'],['de','で'],['do','ど'],
                        ['ba','ば'],['bi','び'],['bu','ぶ'],['be','べ'],['bo','ぼ'],
                        ['pa','ぱ'],['pi','ぴ'],['pu','ぷ'],['pe','ぺ'],['po','ぽ'],
                        ['fu','ふ'],['ja','じゃ'],['ji','じ'],['ju','じゅ'],['jo','じょ'],
                        ['a','あ'],['i','い'],['u','う'],['e','え'],['o','お'],['n','ん'],
                    ];
                    const segments = [];
                    let idx = 0;
                    const lower = romaji.toLowerCase();
                    while (idx < lower.length) {
                        // Handle spaces and punctuation as pass-through
                        if (' ,.!?、。'.includes(lower[idx])) {
                            segments.push({ hira: lower[idx], end: idx + 1 });
                            idx++; continue;
                        }
                        // Double consonants (っ) — exclude 'n' since 'nn' = ん, not っ
                        if (idx + 1 < lower.length && lower[idx] === lower[idx + 1] && lower[idx] !== 'n' && 'bcdfghjklmpqrstvwxyz'.includes(lower[idx])) {
                            segments.push({ hira: 'っ', end: idx + 1 });
                            idx++; continue;
                        }
                        let matched = false;
                        for (const [rom, hira] of ROMAJI_MAP) {
                            if (lower.startsWith(rom, idx)) {
                                if (rom === 'n' && idx + 1 < lower.length && 'aiueoy'.includes(lower[idx + 1])) continue;
                                segments.push({ hira, end: idx + rom.length });
                                idx += rom.length; matched = true; break;
                            }
                        }
                        if (!matched) { segments.push({ hira: lower[idx], end: idx + 1 }); idx++; }
                    }
                    const typedLen = typed.length;
                    return (
                        <div style={{ marginTop: '8px', fontSize: '1.1rem', letterSpacing: '3px' }}>
                            {segments.map((seg, i) => (
                                <span key={i} style={{ color: typedLen >= seg.end ? '#4facfe' : '#555', transition: 'color 0.15s ease' }}>
                                    {seg.hira}
                                </span>
                            ))}
                        </div>
                    );
                })()}

                <div style={{ marginTop: '15px', color: '#666', fontSize: '1.2rem', letterSpacing: '1px', opacity: isAudioOnly ? 0 : 1 }}>
                    {mode === 'romaji' ? currentWord.english : currentWord.romaji}
                </div>
            </div>

            <div className="focus-helper" style={{ position: 'relative', bottom: '0', marginTop: '20px' }}>
                Type the {mode} to clear the word. No clicking needed.
            </div>

            <HandsGuide expectedFinger={expectedChar ? FINGER_MAP[expectedChar.toLowerCase()] : null} />

            <VirtualKeyboard 
                expectedChar={expectedChar}
                errorMap={{
                    ...globalHeatmap,
                    ...Object.keys(errorMap).reduce((acc, key) => {
                        acc[key] = (globalHeatmap[key] || 0) + errorMap[key];
                        return acc;
                    }, {})
                }}
                onKeyPress={(key) => handleKeyDown({ key, preventDefault: () => {} })}
            />
        </div>
    );
};

export default SpeedVocabTyperView;
