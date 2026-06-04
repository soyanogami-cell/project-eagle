import React, { createContext, useState, useEffect, useMemo } from 'react';
import { auth, db } from '../firebase';
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc, collection, getDocs, query, where, onSnapshot } from "firebase/firestore";
import { ALL_ACCESSORIES, THEMES, AUDIO_PACKS, PREMIUM_COMPANIONS, ACCESSORIES } from "../constants/shopItems";

const DELETED_ACCESSORIES = {
    ninja: 2000,
    headphones: 500,
    'pomade-hair': 500,
    monocle: 2000,
    'round-glasses': 500,
    mustache: 500,
    'franklin-key': 500,
    kite: 500,
    'philosopher-book': 2000,
    'puzzle-pendant': 500,
    'destiny-amulet': 5000,
    'pocket-watch': 2000
};

export const EVOLUTION_THRESHOLDS = { teen: 10000, eagle: 30000 };

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [isApproved, setIsApproved] = useState(false);
    const [isPremium, setIsPremium] = useState(false);
    const [isPremiumForever, setIsPremiumForever] = useState(false);
    
    // User Stats
    const [score, setScore] = useState(0);
    const [xp, setXp] = useState(0); // Usable Wallet G
    const [totalXp, setTotalXp] = useState(0); // Lifetime Rank EXP
    const [dailyXp, setDailyXp] = useState(0);
    
    // User Profile & Shop
    const [displayName, setDisplayName] = useState('');
    const [avatarId, setAvatarId] = useState('default_shiba');
    const [coins, setCoins] = useState(0);
    const [unlockedAvatars, setUnlockedAvatars] = useState(['default_shiba']);
    const [unlockedExams, setUnlockedExams] = useState([]);
    const [savedExamState, setSavedExamState] = useState(null); // Used to store paused exams
    const [streak, setStreak] = useState(0); // This is strictly QUIZ COMBO
    const [totalStudyDays, setTotalStudyDays] = useState(0);
    const [studyDates, setStudyDates] = useState([]);
    
    // Calculate True Daily Login Streak based on studyDates (Moved below for context init)

    const [sessionProgress, setSessionProgress] = useState(0);
    const [masteredWords, setMasteredWords] = useState([]);
    const [completedBinders, setCompletedBinders] = useState([]);
    const [errorStats, setErrorStats] = useState({});
    
    // Inventory System
    const [inventory, setInventory] = useState({ snacks: 0, premiumJerky: 0, freezeCrystals: 0 });
    const [claimedReferralMilestones, setClaimedReferralMilestones] = useState([]);
    const [referralCount, setReferralCount] = useState(0);
    const [vipPromoShown, setVipPromoShown] = useState(false);
    
    // Weekly Quests System
    const [weeklyQuests, setWeeklyQuests] = useState({ weekStart: '', bronze: false, silver: false, gold: false });
    // Daily Bonus UI
    const [dailyBonusInfo, setDailyBonusInfo] = useState(null);
    const [lastSharedDate, setLastSharedDate] = useState(null);

    // New Feature: Timezone and Study Days
    const [userTimeZone, setUserTimeZone] = useState(() => {
        try {
            return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Tokyo';
        } catch (e) {
            return 'Asia/Tokyo';
        }
    });

    // Helper to get YYYY-MM-DD strictly
    const getLocalYMD = (tz) => {
        try {
            return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
        } catch (e) {
            return new Date().toISOString().split('T')[0];
        }
    };

    const getWeekStartStr = (tz) => {
        try {
            const now = new Date();
            const localYMD = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
            const [y, m, dStr] = localYMD.split('-');
            
            const dayFormatter = new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'long' });
            const weekday = dayFormatter.format(now);
            const daysMap = { 'Monday': 0, 'Tuesday': 1, 'Wednesday': 2, 'Thursday': 3, 'Friday': 4, 'Saturday': 5, 'Sunday': 6 };
            const offset = daysMap[weekday] || 0;
            
            const baseDate = new Date(`${y}-${m}-${dStr}T12:00:00Z`);
            baseDate.setUTCDate(baseDate.getUTCDate() - offset);
            return `${baseDate.getUTCFullYear()}-${String(baseDate.getUTCMonth() + 1).padStart(2, '0')}-${String(baseDate.getUTCDate()).padStart(2, '0')}`;
        } catch(e) {
            const d = new Date();
            const day = d.getDay();
            const diff = d.getDate() - day + (day === 0 ? -6 : 1);
            const monday = new Date(d.setDate(diff));
            return monday.toISOString().split('T')[0];
        }
    };

    const weeklyStudyDays = useMemo(() => {
        if (!studyDates || studyDates.length === 0) return 0;
        const weekStart = getWeekStartStr(userTimeZone);
        const todayStr = getLocalYMD(userTimeZone);
        return [...new Set(studyDates.filter(d => d >= weekStart && d <= todayStr))].length;
    }, [studyDates, userTimeZone]);
    const [aiReportText, setAiReportText] = useState('');
    const [unlockedAccessories, setUnlockedAccessories] = useState([]);
    const [equippedAccessories, setEquippedAccessories] = useState({ head: null, eyes: null, face: null, body: null });
    const [intimacyXP, setIntimacyXP] = useState(0);

    // ✨ ハルカ部長のツンデレ親密度 ＆ 出世クラスチェンジ ＆ アニメーター演出 統合パッケージ
    const addIntimacyXP = async (amount = 10) => {
        if (!user) return;
        const newXP = intimacyXP + amount;
        setIntimacyXP(newXP);
        try {
            await setDoc(doc(db, "users", user.uid), { intimacyXP: newXP }, { merge: true });
        } catch (e) {
            console.error("Error saving intimacyXP:", e);
        }
    };

    const harukaAffectionLevel = useMemo(() => {
        if (intimacyXP < 300) return 1;
        if (intimacyXP < 700) return 2;
        return 3;
    }, [intimacyXP]);

    const harukaRole = useMemo(() => {
        const count = masteredWords?.length || 0;
        if (count < 30) return 'Intern';
        if (count < 100) return 'Chief';
        if (count < 300) return 'Director';
        if (count < 600) return 'Executive';
        return 'President';
    }, [masteredWords]);

    // 🌟 SEOから流入したユーザー用のウェルカムアラート表示状態
    const [harukaWelcomeAlert, setHarukaWelcomeAlert] = useState({
        show: false,
        word: '',
        level: '',
        type: ''
    });

    // 🎁 ハルカからの差し入れ（ポップアップ表示）状態
    const [harukaPresent, setHarukaPresent] = useState({
        show: false,
        type: 'levelup', // 'levelup' | 'promotion'
        rewardCoins: 0,
        roleName: ''
    });

    // 🚀 ハルカ部長のカットイン演出状態
    const [harukaCutIn, setHarukaCutIn] = useState({
        show: false,
        type: 'combo', // 'combo' | 'mastery'
        text: ''
    });

    // 安全にコインを加算する関数
    const addRewardCoins = async (amount) => {
        if (!user) return;
        const newCoins = coins + amount;
        setCoins(newCoins);
        try {
            await setDoc(doc(db, "users", user.uid), { coins: newCoins }, { merge: true });
        } catch (e) {
            console.error("Error saving coins from reward:", e);
        }
    };

    // 差し入れトリガー関数
    const triggerHarukaPresent = async (type, rewardCoins = 300, roleName = '') => {
        if (!user) return;
        await addRewardCoins(rewardCoins);
        setHarukaPresent({
            show: true,
            type,
            rewardCoins,
            roleName
        });
    };

    // カットイントリガー関数
    const triggerHarukaCutIn = (type, text) => {
        setHarukaCutIn({
            show: true,
            type,
            text
        });
    };

    const [dailyStats, setDailyStats] = useState({ date: new Date().toLocaleDateString('ja-JP'), correctCount: 0, maxCombo: 0, masterCount: 0 });
    const [dailyRewards, setDailyRewards] = useState({ bronze: false, silver: false, gold: false });
    const [speakingStats, setSpeakingStats] = useState({ totalSessions: 0, maxCombo: 0, avgScore: 0, weakWordsOvercome: 0 });
    // Calculate True Daily Login Streak based on studyDates
    const currentStudyStreak = useMemo(() => {
        if (!studyDates || studyDates.length === 0) return 0;
        
        const sorted = [...studyDates].sort((a, b) => new Date(b) - new Date(a));
        const todayStr = getLocalYMD(userTimeZone);
        
        let streakCount = 0;
        
        // Setup date iterator anchored to Noon UTC to avoid DST jumps
        const [y, m, d] = todayStr.split('-');
        let checkDate = new Date(`${y}-${m}-${d}T12:00:00Z`);
        
        // The first day to check can be either Today or Yesterday
        // If they haven't studied today yet, the streak is kept alive if they studied yesterday.
        let isFirstCheck = true;
        
        for (let i = 0; i <= sorted.length + 1; i++) {
            const checkStr = `${checkDate.getUTCFullYear()}-${String(checkDate.getUTCMonth() + 1).padStart(2, '0')}-${String(checkDate.getUTCDate()).padStart(2, '0')}`;
            
            if (sorted.includes(checkStr)) {
                streakCount++;
            } else {
                if (isFirstCheck && checkStr === todayStr) {
                    // It's Today and they haven't studied yet, but wait, check yesterday!
                } else {
                    // Streak broken
                    break;
                }
            }
            isFirstCheck = false;
            // Move back 1 day
            checkDate = new Date(checkDate.getTime() - 24 * 60 * 60 * 1000);
        }
        return streakCount;
    }, [studyDates, userTimeZone]);

    
    // Premium Shop Items
    const [unlockedThemes, setUnlockedThemes] = useState(['default']);
    const [equippedTheme, setEquippedTheme] = useState('default');
    const [unlockedAudio, setUnlockedAudio] = useState(['default']);
    const [equippedAudio, setEquippedAudio] = useState('default');

    // Companions (Evolutions)
    const [unlockedCompanions, setUnlockedCompanions] = useState(['baby']);
    const [equippedCompanion, setEquippedCompanion] = useState('baby');
    const [pendingEvolution, setPendingEvolution] = useState(null);

    // Mock Exam History
    const [mockExamHistory, setMockExamHistory] = useState({});

    // Settings & State
    const [course, setCourse] = useState('jlpt_n5');
    const [category, setCategory] = useState('all');
    const [selectedSubCategory, setSelectedSubCategory] = useState(null);
    const [isListeningMode, setIsListeningMode] = useState(false);
    const [showFurigana, setShowFurigana] = useState(true);
    const [showGrammarColor, setShowGrammarColor] = useState(false);
    const [isExamActive, setIsExamActive] = useState(false);
    
    // Affiliate Configuration
    const [affiliateConfig, setAffiliateConfig] = useState(null);
    
    useEffect(() => {
        const fetchAffiliate = async () => {
            try {
                const snap = await getDoc(doc(db, "global_learned_answers", "_system_affiliate_config"));
                if (snap.exists()) {
                    setAffiliateConfig(snap.data());
                } else {
                    setAffiliateConfig({
                        disclaimerText: "Project Eagleは、Amazon.co.jpを宣伝しリンクすることによってサイトが紹介料を獲得できる手段を提供することを目的に設定されたアフィリエイトプログラムである、Amazonアソシエイト・プログラムの参加者です。",
                        books: {
                            toeic_500: { url: "https://amzn.to/4c7hupm", title: "銀のフレーズ", message: "本番のスコアアップを目指すなら、『銀のフレーズ』で基礎単語を完璧にするのが最短ルート！" },
                            toeic_700: { url: "https://amzn.to/4bOq8HY", title: "金のフレーズ", message: "中級から上級へステップアップ！TOEIC必須単語を網羅した『金のフレーズ』で確実な得点力！" },
                            toeic_900: { url: "https://amzn.to/40VzjBu", title: "黒のフレーズ", message: "900点の壁を突破する究極の武器。『黒のフレーズ』で難単語を制圧しよう！" },
                            default:   { url: "https://amzn.to/4nadng7", title: "Audible", message: "Great job today! 🎉 To improve your listening skills, Try US Audible 30 Days Free for unlimited audiobooks in English and Japanese 🎧\n\n今日の学習お疲れ様でした！リスニング力をさらに鍛えるなら、英語・日本語のオーディオブックが聴き放題のUS版Audible『30日間無料体験』がおすすめです🎧" }
                        }
                    });
                }
            } catch (e) {
                console.error("Error fetching affiliate config:", e);
                // Fallback to default if there is a permission error, preventing infinite load
                setAffiliateConfig({
                    disclaimerText: "Project Eagleは、Amazon.co.jpを宣伝しリンクすることによってサイトが紹介料を獲得できる手段を提供することを目的に設定されたアフィリエイトプログラムである、Amazonアソシエイト・プログラムの参加者です。",
                    books: {
                        toeic_500: { url: "https://amzn.to/4c7hupm", title: "銀のフレーズ", message: "本番のスコアアップを目指すなら、『銀のフレーズ』で基礎単語を完璧にするのが最短ルート！" },
                        toeic_700: { url: "https://amzn.to/4bOq8HY", title: "金のフレーズ", message: "中級から上級へステップアップ！TOEIC必須単語を網羅した『金のフレーズ』で確実な得点力！" },
                        toeic_900: { url: "https://amzn.to/40VzjBu", title: "黒のフレーズ", message: "900点の壁を突破する究極の武器。『黒のフレーズ』で難単語を制圧しよう！" },
                        default:   { url: "https://amzn.to/4nadng7", title: "Audible", message: "Great job today! 🎉 To improve your listening skills, Try US Audible 30 Days Free for unlimited audiobooks in English and Japanese 🎧\n\n今日の学習お疲れ様でした！リスニング力をさらに鍛えるなら、英語・日本語のオーディオブックが聴き放題のUS版Audible『30日間無料体験』がおすすめです🎧" }
                    }
                });
            }
        };
        fetchAffiliate();
    }, []);
    
    // Protect demo courses from regular users
    useEffect(() => {
        if (course && course.startsWith('demo') && user && !isAdmin) {
            setCourse('jlpt_n5');
            setCategory('all');
        }
    }, [course, isAdmin, user]);

    const [isDarkMode, setIsDarkModeState] = useState(() => {
        const savedTheme = localStorage.getItem('theme');
        return savedTheme === 'dark';
    });

    const setIsDarkMode = async (val) => {
        setIsDarkModeState(val);
        const newTheme = val ? 'dark' : 'default';
        setEquippedTheme(newTheme);
        if (user) {
            try {
                await setDoc(doc(db, "users", user.uid), { equippedTheme: newTheme }, { merge: true });
            } catch (e) {
                console.error("Error syncing theme to Firestore: ", e);
            }
        }
    };

    const [isAutoKanaEnabled, setIsAutoKanaEnabled] = useState(() => {
        const saved = localStorage.getItem('autoKanaEnabled');
        return saved !== 'false';
    });

    useEffect(() => {
        localStorage.setItem('autoKanaEnabled', isAutoKanaEnabled);
    }, [isAutoKanaEnabled]);

    const [isRealExamMode, setIsRealExamMode] = useState(() => {
        const saved = localStorage.getItem('realExamMode');
        return saved === null ? true : saved === 'true';
    });

    useEffect(() => {
        localStorage.setItem('realExamMode', isRealExamMode);
    }, [isRealExamMode]);

    const [isXrMode, setIsXrMode] = useState(() => {
        const saved = localStorage.getItem('xrMode');
        return saved === 'true';
    });

    useEffect(() => {
        localStorage.setItem('xrMode', isXrMode);
        if (isXrMode) {
            document.documentElement.classList.add('xr-mode-active');
        } else {
            document.documentElement.classList.remove('xr-mode-active');
        }
    }, [isXrMode]);

    const ADMIN_UID = process.env.REACT_APP_ADMIN_UID;
    const DAILY_GOAL = 100;

    // Apply Premium themes and Dark Mode class in real-time
    useEffect(() => {
        if (!equippedTheme) return;

        // Reset all theme classes first
        const themeClasses = ['theme-gameboy', 'theme-sunset', 'theme-sakura', 'theme-dark', 'dark'];
        themeClasses.forEach(cls => document.documentElement.classList.remove(cls));

        if (equippedTheme === 'dark') {
            setIsDarkModeState(true);
            document.documentElement.classList.add('dark');
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else if (equippedTheme && equippedTheme !== 'default') {
            setIsDarkModeState(false);
            document.documentElement.classList.add(`theme-${equippedTheme}`);
            document.documentElement.setAttribute('data-theme', equippedTheme);
            localStorage.setItem('theme', equippedTheme);
        } else {
            setIsDarkModeState(false);
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        }
    }, [equippedTheme]);

    // Watch XP for Evolutions
    useEffect(() => {
        if (!user || xp === 0 || isAdmin) return; // Prevent Admins from triggering random evolution events
        
        let newUnlocked = [...unlockedCompanions];
        let newlyUnlocked = null;
        
        Object.keys(EVOLUTION_THRESHOLDS).forEach(formId => {
            if (xp >= EVOLUTION_THRESHOLDS[formId] && !newUnlocked.includes(formId)) {
                newUnlocked.push(formId);
                newlyUnlocked = formId; 
            }
        });

        if (newlyUnlocked) {
            setUnlockedCompanions(newUnlocked);
            setPendingEvolution(newlyUnlocked);
            setDoc(doc(db, "users", user.uid), { 
                unlockedCompanions: newUnlocked,
                pendingEvolution: newlyUnlocked
            }, { merge: true });
        }
    }, [xp, user, unlockedCompanions, isAdmin]);

    const [verifiedSynonyms, setVerifiedSynonyms] = useState({});
    const [rejectedSynonyms, setRejectedSynonyms] = useState({});
    const [globalAccessoryOffsets, setGlobalAccessoryOffsets] = useState({});

    useEffect(() => {
        const fetchOffsets = async () => {
            try {
                // Read from an existing highly-privileged collection using a specific document ID to bypass missing 'config' Security Rules
                const snap = await getDoc(doc(db, "global_learned_answers", "_system_accessory_offsets"));
                if (snap.exists()) {
                    setGlobalAccessoryOffsets(snap.data().offsets || {});
                }
            } catch (e) {
                console.error("Error fetching accessory offsets: ", e);
            }
        };
        fetchOffsets();
    }, []);

    useEffect(() => {
        const q = query(collection(db, "global_learned_answers"), where("status", "==", "verified"));
        const unsubVerified = onSnapshot(q, (querySnapshot) => {
            const synMap = {};
            querySnapshot.forEach((docSnap) => {
                const data = docSnap.data();
                if (data.answers && Array.isArray(data.answers)) {
                    if (data.baseQuestionId) {
                        if (!synMap[data.baseQuestionId]) synMap[data.baseQuestionId] = {};
                        synMap[data.baseQuestionId][data.direction || 'en-to-ja'] = data.answers;
                    } else {
                        synMap[docSnap.id] = data.answers;
                    }
                }
            });
            setVerifiedSynonyms(synMap);
        }, (e) => {
            console.error("Error fetching verified synonyms: ", e);
        });
        
        const overrideRef = doc(db, "global_learned_answers", "_system_admin_overrides");
        const unsubOverride = onSnapshot(overrideRef, (overrideSnap) => {
            if (overrideSnap.exists()) {
                const overrideData = overrideSnap.data();
                if (overrideData.overrides) {
                    const rejectedMap = {};
                    Object.keys(overrideData.overrides).forEach(qId => {
                        let mapDir = {};
                        Object.keys(overrideData.overrides[qId]).forEach(dir => {
                            let mapItems = {};
                            if (Array.isArray(overrideData.overrides[qId][dir])) {
                                overrideData.overrides[qId][dir].forEach(item => {
                                    if (item && item.answer) mapItems[item.answer] = item.reason;
                                });
                            }
                            mapDir[dir] = mapItems;
                        });
                        rejectedMap[qId] = mapDir;
                    });
                    setRejectedSynonyms(rejectedMap);
                } else {
                    setRejectedSynonyms({});
                }
            } else {
                setRejectedSynonyms({});
            }
        }, (e) => {
            console.error("Error fetching admin overrides: ", e);
        });

        return () => {
            unsubVerified();
            unsubOverride();
        };
    }, []);

    // Watch Premium Subscription Status
    useEffect(() => {
        if (!user) {
            setIsPremium(false);
            setIsPremiumForever(false);
            return;
        }

        // 1. Listen to user doc for isPremium / isPremiumForever / premiumExpiresAt flags
        const userDocRef = doc(db, "users", user.uid);
        const unsubUser = onSnapshot(userDocRef, (snap) => {
            if (snap.exists()) {
                const d = snap.data();
                const now = new Date();
                const expires = d.premiumExpiresAt ? d.premiumExpiresAt.toDate() : null;

                if (d.isPremiumForever || d.isPremium || (expires && expires > now)) {
                    setIsPremium(true);
                } else {
                    setIsPremium(false);
                }

                if (d.isPremiumForever) {
                    setIsPremiumForever(true);
                } else {
                    setIsPremiumForever(false);
                }

                // 👑 [サマーセール限定特典] 5,000ゴールド即時付与ロジック
                if (d.isPremiumForever && !d.vipBonusClaimed) {
                    const currentCoins = d.coins || 0;
                    const newCoins = currentCoins + 5000;
                    
                    setDoc(userDocRef, {
                        coins: newCoins,
                        vipBonusClaimed: true
                    }, { merge: true }).then(() => {
                        setCoins(newCoins);
                        console.log(`[VIP BONUS] Successfully auto-granted 5,000G Bonus to user: ${user.uid}`);
                    }).catch(err => {
                        console.error("[VIP BONUS] Error auto-granting bonus:", err);
                    });
                }
            }
        });




        // 2. Listen to active subscriptions in customers collection
        const subsRef = collection(db, "customers", user.uid, "subscriptions");
        const qSubs = query(subsRef, where("status", "in", ["trialing", "active"]));
        const unsubSubs = onSnapshot(qSubs, (snap) => {
            if (!snap.empty) {
                setIsPremium(true);
            }
            // Note: Don't set false here — the user doc listener handles revocation
        }, (error) => {
            console.error("Subscription fetch error:", error);
            // Silently fail — the user doc listener is the primary source of truth
        });

        return () => { unsubUser(); unsubSubs(); };
    }, [user]);

    useEffect(() => {
        const unsub = onAuthStateChanged(auth, async u => {
            setUser(u);
            if(u) {
                const adminCheck = u.uid === ADMIN_UID; setIsAdmin(adminCheck);
                const snap = await getDoc(doc(db, "users", u.uid));
                if (snap.exists()) { 
                    const d = snap.data(); 
                    setIsApproved(adminCheck || d.status === 'approved');
                    setScore(d.score || 0); 
                    
                    // Fallback to user document's isPremium / premiumExpiresAt if subscription query fails or takes too long
                    const loginNow = new Date();
                    const loginExpires = d.premiumExpiresAt ? d.premiumExpiresAt.toDate() : null;
                    if (d.isPremiumForever || d.isPremium || (loginExpires && loginExpires > loginNow)) {
                        setIsPremium(true);
                    } else {
                        setIsPremium(false);
                    }
                    if (d.isPremiumForever) {
                        setIsPremiumForever(true);
                    } else {
                        setIsPremiumForever(false);
                    }
                    setMasteredWords(d.masteredWords || []); 
                    setCompletedBinders(d.completedBinders || []);
                    setErrorStats(d.errorStats || {}); 
                    
                    setDisplayName(d.displayName || 'Eagle Learner');
                    setAvatarId(d.avatarId || 'default_shiba');
                    setUnlockedAvatars(d.unlockedAvatars || ['default_shiba']);
                    setUnlockedExams(d.unlockedExams || []);
                    setMockExamHistory(d.mockExamHistory || {});
                    setClaimedReferralMilestones(d.claimedReferralMilestones || []);
                    setReferralCount(d.referralCount || 0);
                    setVipPromoShown(d.vipPromoShown || false);
                    // Validate saved exam state - discard if corrupted
                    let rawSavedExam = d.savedExamState || null;
                    if (typeof rawSavedExam === 'string') {
                        try {
                            rawSavedExam = JSON.parse(rawSavedExam);
                        } catch(e) {
                            rawSavedExam = null;
                        }
                    }
                    if (rawSavedExam && Array.isArray(rawSavedExam.examQuestions) && rawSavedExam.examQuestions.filter(q => q && q.type).length > 0) {
                        setSavedExamState(rawSavedExam);
                    } else {
                        setSavedExamState(null);
                        // Clear corrupted state from Firestore
                        if (rawSavedExam) updateDoc(doc(db, 'users', u.uid), { savedExamState: null }).catch(() => {});
                    }
                    
                    const defaultTimeZone = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Tokyo'; } catch (e) { return 'Asia/Tokyo'; } })();
                    const savedTimeZone = d.timeZone || defaultTimeZone;
                    setUserTimeZone(savedTimeZone);
                    setTotalStudyDays(d.totalStudyDays || 0);
                    setStudyDates(d.studyDates || []);
                    
                    let currentXp = d.xp || 0;
                    let currentCoins = d.coins || 0;

                    // MIGRATION: Idea 2 (Copy XP to Coins for existing users)
                    if (currentXp > 0 && currentCoins === 0 && !d.migratedCoins) {
                        currentCoins = currentXp;
                        setDoc(doc(db, "users", u.uid), { 
                            coins: currentCoins,
                            migratedCoins: true
                        }, { merge: true });
                    }
                    setCoins(currentCoins);
                    let currentUnlocked = d.unlockedAccessories || [];
                    let currentEquipped = d.equippedAccessories || { head: null, eyes: null, face: null, body: null };
                    let refundAmount = 0;
                    let needsRefundUpdate = false;

                    const newUnlocked = currentUnlocked.filter(accId => {
                        if (DELETED_ACCESSORIES[accId]) {
                            refundAmount += DELETED_ACCESSORIES[accId];
                            needsRefundUpdate = true;
                            return false;
                        }
                        return true;
                    });

                    if (needsRefundUpdate) {
                        currentXp += refundAmount;
                        currentUnlocked = newUnlocked;
                        let equippedUpdated = false;
                        Object.keys(currentEquipped).forEach(key => {
                            if (DELETED_ACCESSORIES[currentEquipped[key]]) {
                                currentEquipped[key] = null;
                                equippedUpdated = true;
                            }
                        });

                        setDoc(doc(db, "users", u.uid), { 
                            xp: currentXp, 
                            unlockedAccessories: currentUnlocked,
                            ...(equippedUpdated ? { equippedAccessories: currentEquipped } : {})
                        }, { merge: true });
                    }

                    // ✨ MIGRATION: Calculate historical totalXp if not present
                    let currentTotalXp = d.totalXp;
                    if (currentTotalXp === undefined) {
                        let spent = 0;
                        const accIds = currentUnlocked || [];
                        accIds.forEach(id => {
                            const item = ACCESSORIES.find(a => a.id === id);
                            if (item && item.price) spent += item.price;
                        });
                        const themeIds = d.unlockedThemes || [];
                        themeIds.forEach(id => {
                            const item = THEMES.find(t => t.id === id);
                            if (item && item.price) spent += item.price;
                        });
                        const audioIds = d.unlockedAudio || [];
                        audioIds.forEach(id => {
                            const item = AUDIO_PACKS.find(a => a.id === id);
                            if (item && item.price) spent += item.price;
                        });
                        const compIds = d.unlockedCompanions || [];
                        compIds.forEach(id => {
                            const item = PREMIUM_COMPANIONS.find(c => c.id === id);
                            if (item && item.price) spent += item.price;
                        });
                        
                        currentTotalXp = currentXp + spent;
                        setDoc(doc(db, "users", u.uid), { totalXp: currentTotalXp }, { merge: true });
                        console.log(`[Migration] Refunded ${spent} G strictly for Rank EXP mapping.`);
                    }

                    setXp(currentXp);
                    setTotalXp(currentTotalXp);
                    setIntimacyXP(d.intimacyXP || 0);
                    
                    if (adminCheck) {
                        setUnlockedAccessories(ALL_ACCESSORIES);
                    } else {
                        setUnlockedAccessories(currentUnlocked);
                    }
                    
                    setEquippedAccessories(currentEquipped);
                    
                    setUnlockedThemes(d.unlockedThemes || ['default']);
                    setEquippedTheme(d.equippedTheme || 'default');
                    setUnlockedAudio(d.unlockedAudio || ['default']);
                    setEquippedAudio(d.equippedAudio || 'default');
                    
                    setUnlockedCompanions(adminCheck ? ['baby', 'teen', 'eagle', 'shiba'] : (d.unlockedCompanions || ['baby']));
                    setEquippedCompanion(d.equippedCompanion || 'baby');
                    setPendingEvolution(d.pendingEvolution || null);
                    setSpeakingStats(d.speakingStats || { totalSessions: 0, maxCombo: 0, avgScore: 0, weakWordsOvercome: 0 });
                    
                    setInventory(d.inventory || { snacks: 0, premiumJerky: 0, freezeCrystals: 0 });

                    const currentWeekStart = getWeekStartStr(savedTimeZone);
                    let wq = d.weeklyQuests || { weekStart: currentWeekStart, bronze: false, silver: false, gold: false };
                    if (wq.weekStart !== currentWeekStart) {
                        wq = { weekStart: currentWeekStart, bronze: false, silver: false, gold: false };
                        setDoc(doc(db, "users", u.uid), { weeklyQuests: wq }, { merge: true });
                    }
                    setWeeklyQuests(wq);

                    
                    if(d.aiReportText) setAiReportText(d.aiReportText);
                    
                    const today = getLocalYMD(savedTimeZone);
                    let finalInventory = d.inventory || { snacks: 0, premiumJerky: 0, freezeCrystals: 0 };
                    let finalStudyDates = [...(d.studyDates || [])];
                    let freezeUsed = 0;

                    if (d.lastActiveDate && d.lastActiveDate !== today) {
                        
                        // Streak Freeze Patch Engine
                        const lastDate = new Date(`${d.lastActiveDate}T12:00:00Z`);
                        const currDate = new Date(`${today}T12:00:00Z`);
                        const diffDays = Math.floor((currDate - lastDate) / (1000 * 60 * 60 * 24));
                        
                        if (diffDays > 1 && finalInventory.freezeCrystals > 0) {
                            const daysToPatch = Math.min(diffDays - 1, finalInventory.freezeCrystals);
                            for (let i = 1; i <= daysToPatch; i++) {
                                const patchDate = new Date(lastDate.getTime() + (i * 24 * 60 * 60 * 1000));
                                const patchStr = `${patchDate.getUTCFullYear()}-${String(patchDate.getUTCMonth() + 1).padStart(2, '0')}-${String(patchDate.getUTCDate()).padStart(2, '0')}`;
                                if (!finalStudyDates.includes(patchStr)) finalStudyDates.push(patchStr);
                            }
                            freezeUsed = daysToPatch;
                            finalInventory = { ...finalInventory, freezeCrystals: finalInventory.freezeCrystals - freezeUsed };
                            setInventory(finalInventory);
                            setStudyDates(finalStudyDates);
                            console.log(`[Streak Freeze] 🧊 Consumed ${freezeUsed} crystals to protect your streak! Patched ${freezeUsed} days.`);
                            // Optional: Alert UI
                            alert(`🧊 ストリーク・フリーズを発動しました！\nあなたが休んでいた ${freezeUsed} 日分の連続記録を保護しました。`);
                        }

                        const newStats = { date: today, correctCount: 0, maxCombo: 0, masterCount: 0 };
                        const newRewards = { bronze: false, silver: false, gold: false };
                        setDailyXp(0); 
                        setDailyStats(newStats);
                        setDailyRewards(newRewards);
                        
                        // === DAILY LOGIN BONUS ===
                        let dailyBonus = 10; // Base daily bonus
                        // Calculate streak from studyDates for bonus milestone
                        const sortedDates = [...finalStudyDates].sort((a, b) => new Date(b) - new Date(a));
                        let tempStreak = 0;
                        const [cy, cm, cd] = today.split('-');
                        let tempCheck = new Date(`${cy}-${cm}-${cd}T12:00:00Z`);
                        // Count backwards from yesterday (today hasn't been recorded yet)
                        tempCheck = new Date(tempCheck.getTime() - 24 * 60 * 60 * 1000);
                        for (let si = 0; si < sortedDates.length + 1; si++) {
                            const cs = `${tempCheck.getUTCFullYear()}-${String(tempCheck.getUTCMonth() + 1).padStart(2, '0')}-${String(tempCheck.getUTCDate()).padStart(2, '0')}`;
                            if (sortedDates.includes(cs)) { tempStreak++; }
                            else { break; }
                            tempCheck = new Date(tempCheck.getTime() - 24 * 60 * 60 * 1000);
                        }
                        const streakForBonus = tempStreak + 1; // +1 for today
                        let bonusLabel = '';
                        if (streakForBonus % 30 === 0) { dailyBonus += 300; bonusLabel = `🔥 30日連続ボーナス +300G！`; }
                        else if (streakForBonus % 14 === 0) { dailyBonus += 150; bonusLabel = `🔥 14日連続ボーナス +150G！`; }
                        else if (streakForBonus % 7 === 0) { dailyBonus += 100; bonusLabel = `🔥 7日連続ボーナス +100G！`; }
                        
                        const newCoins = (d.coins || 0) + dailyBonus;
                        setCoins(newCoins);
                        
                        setDoc(doc(db, "users", u.uid), { 
                            dailyXp: 0, 
                            lastActiveDate: today, 
                            timeZone: savedTimeZone,
                            intimacyXP: (d.intimacyXP || 0) + 10,
                            dailyStats: newStats,
                            dailyRewards: newRewards,
                            coins: newCoins,
                            lastDailyBonusDate: today,
                            ...(freezeUsed > 0 ? { inventory: finalInventory, studyDates: finalStudyDates } : {}),
                            previousStreak: tempStreak
                        }, { merge: true });
                        setIntimacyXP((d.intimacyXP || 0) + 10);
                        
                        // Show bonus notification after a short delay
                        setTimeout(() => {
                            setDailyBonusInfo({ amount: dailyBonus, bonusLabel, streak: streakForBonus });
                        }, 1500);
                    } else if (!d.lastActiveDate) {
                        // First time ever logging in (or missing lastActiveDate)
                        setDoc(doc(db, "users", u.uid), { lastActiveDate: today }, { merge: true });
                    } else { 
                        setDailyXp(d.dailyXp || 0); 
                        setDailyStats(d.dailyStats || { date: today, correctCount: 0, maxCombo: 0, masterCount: 0 });
                        setDailyRewards(d.dailyRewards || { bronze: false, silver: false, gold: false });
                    }
                    setLastSharedDate(d.lastSharedDate || null);
                } else if (adminCheck) setIsApproved(true);

                // === REFERRAL SYSTEM ===
                const refCode = localStorage.getItem('eagle_ref');
                if (u && refCode && refCode !== u.uid) {
                    const snap2 = await getDoc(doc(db, "users", u.uid));
                    const userData = snap2.exists() ? snap2.data() : {};
                    if (!userData.referredBy) {
                        try {
                            const response = await fetch('https://processreferral-xhyt6hvs7q-uc.a.run.app', {
                                method: 'POST',
                                headers: {
                                    'Content-Type': 'application/json'
                                },
                                body: JSON.stringify({
                                    refereeUid: u.uid,
                                    referrerUid: refCode
                                })
                            });
                            const resData = await response.json();
                            if (response.ok && resData.success) {
                                console.log('[Referral] ✅ Referral bonus awarded! Referee +50G, Referrer +100G');
                                // Fetch updated coins for current user (referee)
                                const updatedSnap = await getDoc(doc(db, "users", u.uid));
                                if (updatedSnap.exists()) {
                                    setCoins(updatedSnap.data().coins || 0);
                                }
                                alert("👥 紹介コードが正常に適用されました！\n【特典】無料コイン +50G ＆ 3日間のEagle PRO無料体験 を獲得しました！🎉");
                                localStorage.removeItem('eagle_ref');
                            } else {
                                console.error('[Referral] Function error:', resData.reason || 'Unknown error');
                                localStorage.removeItem('eagle_ref');
                            }
                        } catch (e) {
                            console.error('[Referral] Error calling processReferral:', e);
                        }
                    } else {
                        localStorage.removeItem('eagle_ref');
                    }
                }
            } else setIsApproved(false);
        });
        return () => unsub();
    }, [ADMIN_UID]);

    // 🌟 SEOから流入したユーザー用の自動インポート ＆ ウェルカムアラート制御
    useEffect(() => {
        const performSeoImport = async () => {
            if (!user) return;
            
            const vocabRef = localStorage.getItem('eagle_vocab_ref');
            if (!vocabRef) return;
            
            const refLevel = localStorage.getItem('eagle_ref_level') || '';
            const refType = localStorage.getItem('eagle_ref_type') || '';
            
            try {
                const userDocRef = doc(db, "users", user.uid);
                const snap = await getDoc(userDocRef);
                if (!snap.exists()) return;
                
                const d = snap.data();
                const currentMastered = d.masteredWords || [];
                
                // 重複ガード：すでに登録されているかチェック
                let docId = vocabRef;
                if (refType === 'jlpt' || refType === 'kanji') {
                    docId = encodeURIComponent(vocabRef).replace(/\./g, '%2E');
                }
                
                const exists = currentMastered.some(w => w.id === docId || w.text === vocabRef);
                
                if (!exists) {
                    const newWord = {
                        id: docId,
                        text: vocabRef,
                        interval: 0,
                        nextReview: new Date().getTime() + 86400000,
                        lastCorrect: 0,
                        type: refType === 'grammar' ? 'syntax' : (refType === 'kanji' ? 'kanji' : 'word'),
                        category: refLevel ? `${refType}_${refLevel.toLowerCase()}` : 'unknown',
                        course: refType === 'eiken' ? 'eiken' : (refType === 'toeic' ? 'toeic' : `jlpt_${refLevel.toLowerCase()}`)
                    };
                    
                    // Firestore用に型チェックしたシンプルな配列を作成
                    const safeMasteredWords = [...currentMastered, newWord].map(w => ({
                        id: w.id, text: w.text || w.correct || w.japanese || w.kanji || w.english || 'Unspecified',
                        interval: w.interval || 0, nextReview: w.nextReview || 0, lastCorrect: w.lastCorrect || 0,
                        type: w.type || 'word', category: w.category || 'unknown', course: w.course || 'unknown',
                        ...(w.last_weaknesses ? { last_weaknesses: w.last_weaknesses } : {})
                    }));
                    
                    // Firestoreへセーブ
                    await setDoc(userDocRef, {
                        masteredWords: safeMasteredWords
                    }, { merge: true });
                    
                    // ローカルステート同期
                    setMasteredWords(safeMasteredWords);
                    console.log(`[SEO Auto Import] Successfully imported: ${vocabRef}`);
                } else {
                    console.log(`[SEO Auto Import] Word already exists: ${vocabRef}`);
                }
                
                // 成功・重複問わず、ハルカ部長のウェルカムアラートを表示する
                setHarukaWelcomeAlert({
                    show: true,
                    word: vocabRef,
                    level: refLevel,
                    type: refType
                });
                
                // キャッシュをクリア
                localStorage.removeItem('eagle_vocab_ref');
                localStorage.removeItem('eagle_ref_level');
                localStorage.removeItem('eagle_ref_type');
                
            } catch (e) {
                console.error("[SEO Auto Import] Failed to import vocab:", e);
            }
        };
        
        if (user) {
            const timer = setTimeout(() => {
                performSeoImport();
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [user]);

    const claimReferralMilestoneReward = async (milestoneId) => {
        if (!user) return { success: false, error: 'ログインしていません' };
        
        const thresholds = {
            'milestone_1': 1,
            'milestone_3': 3,
            'milestone_5': 5,
            'milestone_10': 10
        };
        
        const threshold = thresholds[milestoneId];
        if (!threshold) return { success: false, error: '無効なマイルストーンです' };
        
        if (referralCount < threshold) {
            return { success: false, error: '紹介人数が不足しています' };
        }
        
        if (claimedReferralMilestones.includes(milestoneId)) {
            return { success: false, error: 'すでに受け取り済みです' };
        }
        
        try {
            const userDocRef = doc(db, "users", user.uid);
            let updatedData = {};
            let rewardMsg = '';
            
            if (milestoneId === 'milestone_1') {
                const newCoins = coins + 100;
                const newInventory = { ...inventory, freezeCrystals: (inventory.freezeCrystals || 0) + 1 };
                setCoins(newCoins);
                setInventory(newInventory);
                updatedData = {
                    coins: newCoins,
                    inventory: newInventory
                };
                rewardMsg = '100G と ストリークフリーズ を獲得しました！';
            } else if (milestoneId === 'milestone_3') {
                const newCompanions = [...unlockedCompanions];
                if (!newCompanions.includes('kaomoji')) {
                    newCompanions.push('kaomoji');
                }
                setUnlockedCompanions(newCompanions);
                updatedData = {
                    unlockedCompanions: newCompanions
                };
                rewardMsg = 'プレミアム相棒「顔文字 (Kaomoji)」を獲得しました！';
            } else if (milestoneId === 'milestone_5') {
                const newCompanions = [...unlockedCompanions];
                if (!newCompanions.includes('smiley')) {
                    newCompanions.push('smiley');
                }
                setUnlockedCompanions(newCompanions);
                updatedData = {
                    unlockedCompanions: newCompanions
                };
                rewardMsg = 'レジェンダリー相棒「スマイリー :)」を獲得しました！';
            } else if (milestoneId === 'milestone_10') {
                const newAccessories = [...unlockedAccessories];
                if (!newAccessories.includes('aura-gold')) {
                    newAccessories.push('aura-gold');
                }
                setUnlockedAccessories(newAccessories);
                updatedData = {
                    unlockedAccessories: newAccessories
                };
                rewardMsg = 'レジェンダリーアクセサリ「黄金のオーラ」を獲得しました！';
            }
            
            const newClaimed = [...claimedReferralMilestones, milestoneId];
            setClaimedReferralMilestones(newClaimed);
            updatedData.claimedReferralMilestones = newClaimed;
            
            await setDoc(userDocRef, updatedData, { merge: true });
            return { success: true, message: rewardMsg };
        } catch (e) {
            console.error('Error claiming milestone reward:', e);
            return { success: false, error: 'エラーが発生しました: ' + e.message };
        }
    };

    const markVipPromoAsShown = async () => {
        if (!user) return;
        setVipPromoShown(true);
        try {
            await setDoc(doc(db, "users", user.uid), { vipPromoShown: true }, { merge: true });
        } catch (e) {
            console.error("Error updating vipPromoShown status:", e);
        }
    };

    const value = {
        user, setUser, isAdmin, isApproved, isPremium, setIsPremium, isPremiumForever, setIsPremiumForever,
        score, setScore, 
        xp, setXp, 
        totalXp, setTotalXp,
        dailyXp, setDailyXp, streak, setStreak, 
        displayName, setDisplayName,
        avatarId, setAvatarId,
        coins, setCoins,
        unlockedAvatars, setUnlockedAvatars,
        unlockedExams, setUnlockedExams,
        savedExamState, setSavedExamState,
        mockExamHistory, setMockExamHistory,
        currentStudyStreak, totalStudyDays, setTotalStudyDays, studyDates, setStudyDates,
        sessionProgress, setSessionProgress,
        masteredWords, setMasteredWords, completedBinders, setCompletedBinders, errorStats, setErrorStats, 
        aiReportText, setAiReportText,
        unlockedAccessories, setUnlockedAccessories, equippedAccessories, setEquippedAccessories,
        unlockedThemes, setUnlockedThemes, equippedTheme, setEquippedTheme,
        unlockedAudio, setUnlockedAudio, equippedAudio, setEquippedAudio,
        unlockedCompanions, setUnlockedCompanions, equippedCompanion, setEquippedCompanion,
        pendingEvolution, setPendingEvolution,
        intimacyXP, setIntimacyXP,
        addIntimacyXP, harukaAffectionLevel, harukaRole,
        harukaPresent, setHarukaPresent,
        harukaCutIn, setHarukaCutIn,
        triggerHarukaPresent, triggerHarukaCutIn,
        dailyStats, setDailyStats, dailyRewards, setDailyRewards,
        speakingStats, setSpeakingStats,
        course, setCourse, category, setCategory, selectedSubCategory, setSelectedSubCategory,
        isListeningMode, setIsListeningMode, showFurigana, setShowFurigana, 
        showGrammarColor, setShowGrammarColor,
        isExamActive, setIsExamActive,
        isDarkMode, setIsDarkMode, DAILY_GOAL,
        isAutoKanaEnabled, setIsAutoKanaEnabled,
        isRealExamMode, setIsRealExamMode,
        isXrMode, setIsXrMode,
        verifiedSynonyms, setVerifiedSynonyms,
        rejectedSynonyms, setRejectedSynonyms,
        globalAccessoryOffsets,
        setGlobalAccessoryOffsets,
        affiliateConfig, setAffiliateConfig,
        userTimeZone, setUserTimeZone,

        inventory, setInventory,
        weeklyQuests, setWeeklyQuests,
        weeklyStudyDays, getWeekStartStr,
        getLocalYMD,
        dailyBonusInfo, setDailyBonusInfo,
        lastSharedDate, setLastSharedDate,
        claimedReferralMilestones, setClaimedReferralMilestones,
        referralCount, setReferralCount,
        claimReferralMilestoneReward,
        vipPromoShown, setVipPromoShown,
        markVipPromoAsShown,
        harukaWelcomeAlert, setHarukaWelcomeAlert
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};
