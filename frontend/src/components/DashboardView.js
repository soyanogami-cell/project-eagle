import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../contexts/AppContext';
import { useGemini } from '../hooks/useGemini';
import { I18N, getUiLang } from '../utils/i18n';
import { getDisplayText, getEncyclopediaText } from '../utils/textUtils';
import { getMemoryHP } from '../utils/srs';
import { COURSES } from '../coursesData';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { getRankBadge } from '../utils/rankUtils';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { ACCESSORIES, THEMES, AUDIO_PACKS, PREMIUM_COMPANIONS } from '../constants/shopItems';
import { playEquippedSound } from '../utils/audio';
import { SPEAKING_SCENARIOS } from '../data/speaking_scenarios';
import BabyEagle from './BabyEagle';
import CoinIcon from './CoinIcon';
import EvolutionOverlay from './EvolutionOverlay';
import { EVOLUTION_THRESHOLDS } from '../contexts/AppContext';
import ProgressBar from './ProgressBar';
import ToeicDashboard from './ToeicDashboard';
import StudyHeatmap from './StudyHeatmap';
import WeeklyQuests from './WeeklyQuests';
import useShare from '../hooks/useShare';
import GoogleAd from './GoogleAd';

import WeeklySummaryBanner from './WeeklySummaryBanner';
import CourseProgressRings from './CourseProgressRings';
import FriendChallenge from './FriendChallenge';
import GoalSettingModal from './GoalSettingModal';
import DailyWordPuzzle from './DailyWordPuzzle';
import LearningPathRoadmap from './LearningPathRoadmap';
import SkeletonDashboard from './SkeletonLoader';
import DailyLoginRoulette from './DailyLoginRoulette';
import AchievementWall from './AchievementWall';
import MentorNudgeBar from './MentorNudgeBar';

import StreakFreezeAlert from './StreakFreezeAlert';
import WhatsNewModal from './WhatsNewModal';
import FeedbackButton from './FeedbackButton';
import FocusTimer from './FocusTimer';
import { pos_jp_affirmations, pos_jp_sos, pos_jp_boundaries, pos_jp_relaxed, pos_jp_breathing, pos_jp_gratitude, pos_jp_encourage, pos_jp_workplace } from '../data/questions_positive_japanese';
import N5ConjugationTrainer from './N5ConjugationTrainer';
import VocabMatchBattle from './VocabMatchBattle';
import OnomatopoeiaSoundboard from './OnomatopoeiaSoundboard';
import MascotPlayground from './MascotPlayground';
import ParticlesSandbox from './ParticlesSandbox';
import KanaStrokeTrainer from './KanaStrokeTrainer';
import KanjiMorphPuzzle from './KanjiMorphPuzzle';
import PitchAccentTrainer from './PitchAccentTrainer';
import AnimeScenarioRPG from './AnimeScenarioRPG';
import PositiveStoryView from './PositiveStoryView';
import ZenGarden from './ZenGarden';
import CounterBuilder from './CounterBuilder';
import UniversalPitchAccent from './UniversalPitchAccent';
import AmbientListeningTrainer from './AmbientListeningTrainer';
import JapanVocabMap from './JapanVocabMap';
import AILinesDiary from './AILinesDiary';
import './DashboardView.css';
import { openUrl, navigateToUrl } from '../utils/openUrl';

const BinderCard = ({ binder, active, onClick, color }) => (
    <div 
        onClick={onClick}
        style={{ 
            minWidth: '220px', padding: '20px', borderRadius: '20px', 
            background: active ? color : 'var(--card-bg)', 
            color: active ? '#fff' : 'var(--text-primary)',
            border: `2px solid ${active ? color : 'var(--card-border)'}`,
            boxShadow: active ? `0 8px 20px ${color}66` : 'var(--shadow-sm)',
            cursor: 'pointer', position: 'relative', transition: 'all 0.2s', flexShrink: 0
        }}
    >
        {binder.isComplete && <div style={{ position: 'absolute', top: '-10px', right: '-10px', fontSize: '2em', opacity: active ? 0.3 : 1 }}>👑</div>}
        <h5 style={{ margin: '0 0 5px 0', fontSize: '1.2em', fontWeight: '900' }}>{binder.name}</h5>
        <div style={{ fontSize: '0.85em', opacity: 0.8, marginBottom: '15px', fontWeight: 'bold' }}>{binder.range}</div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.9em', fontWeight: 'bold' }}>
            <span>{binder.goldCount} / {binder.totalCount}</span>
            <span>{Math.round((binder.goldCount/binder.totalCount)*100)}%</span>
        </div>
        <div style={{ width: '100%', height: '6px', background: active ? 'rgba(255,255,255,0.3)' : 'var(--input-bg)', borderRadius: '3px', marginTop: '5px', overflow: 'hidden' }}>
            <div style={{ width: `${(binder.goldCount/binder.totalCount)*100}%`, height: '100%', background: active ? '#fff' : color }} />
        </div>
    </div>
);

const GOALS_MAP = {
    jlpt_n5: 'JLPT N5', jlpt_n4: 'JLPT N4', jlpt_n3: 'JLPT N3',
    jlpt_n2: 'JLPT N2', jlpt_n1: 'JLPT N1',
    toeic_600: 'TOEIC 600+', toeic_800: 'TOEIC 800+', toeic_900: 'TOEIC 900+',
    general: '楽しく学習'
};

export default function DashboardView() {
    const { 
        user, isAdmin, course, setCourse, category, masteredWords, xp, setXp, totalXp, setTotalXp, errorStats, coins, setCoins,
        completedBinders, setCompletedBinders, score, dailyXp,
        aiReportText, setAiReportText,
        equippedTheme, setEquippedTheme, unlockedThemes, setUnlockedThemes,
        equippedAudio, setEquippedAudio, unlockedAudio, setUnlockedAudio,
        unlockedAccessories, setUnlockedAccessories, equippedAccessories, setEquippedAccessories,
        unlockedCompanions, setUnlockedCompanions, equippedCompanion, setEquippedCompanion, pendingEvolution, setPendingEvolution,
        intimacyXP, setIntimacyXP, dailyStats, dailyRewards, setDailyRewards,
        streak, currentStudyStreak, totalStudyDays, studyDates, userTimeZone, setUserTimeZone,
        inventory, setInventory, speakingStats,
        isPremium, isPremiumForever, displayName, setDisplayName, lastSharedDate, weeklyStudyDays,
        referralCount, claimedReferralMilestones, claimReferralMilestoneReward,
        vipPromoShown, markVipPromoAsShown,
        isXrMode, setIsXrMode
    } = useContext(AppContext);

    const uiLang = getUiLang(course);

    const { generateAiReport, isGeneratingReport } = useGemini();
    const { handleTwitterShare, handleLinkedInShare, handleNativeShare } = useShare();
    const [shopMode, setShopMode] = useState('closet');
    const [shopTab, setShopTab] = useState('companions');
    const [unlockedRewardOverlay, setUnlockedRewardOverlay] = useState(null);

    const handleClaimMilestone = async (milestoneId) => {
        const res = await claimReferralMilestoneReward(milestoneId);
        if (res.success) {
            let rewardDetails = { title: '', detail: '', icon: '' };
            if (milestoneId === 'milestone_1') {
                rewardDetails = { title: '100G & ストリークフリーズ', detail: 'お休みの日の連続学習記録を守るアイテムと100ゴールドを獲得しました！', icon: '🧊🪙' };
            } else if (milestoneId === 'milestone_3') {
                rewardDetails = { title: '顔文字 (Kaomoji)', detail: 'プレミアム相棒「顔文字」がクローゼットでアンロックされました！', icon: '( ˘ω˘ )' };
            } else if (milestoneId === 'milestone_5') {
                rewardDetails = { title: 'スマイリー :)', detail: '伝説の相棒「スマイリー」がクローゼットでアンロックされました！', icon: ':) ✨' };
            } else if (milestoneId === 'milestone_10') {
                rewardDetails = { title: '黄金のオーラ', detail: '伝説のアクセサリ「黄金のオーラ」がクローゼットでアンロックされました！', icon: '👑🔥' };
            }
            setUnlockedRewardOverlay(rewardDetails);
            
            try {
                const ctx = new (window.AudioContext || window.webkitAudioContext)();
                const osc = ctx.createOscillator();
                const gn = ctx.createGain();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(440, ctx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
                osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.3);
                osc.connect(gn); gn.connect(ctx.destination);
                gn.gain.setValueAtTime(0.2, ctx.currentTime);
                gn.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
                osc.start();
                osc.stop(ctx.currentTime + 0.5);
            } catch(e) {}
        } else {
            alert(res.error);
        }
    };
    // Binders State
    const [activeBinderId, setActiveBinderId] = useState(null);
    const [binderFilter, setBinderFilter] = useState('all'); // 'all', 'gold', 'silver', 'bronze', 'unseen'
    
    // N3 Kanji Dual-Pathway State
    const [n3KanjiTheme, setN3KanjiTheme] = useState('daily');
    const [n3KanjiMode, setN3KanjiMode] = useState('reading');
    
    // Accordion UI State
    const [expandedGenre, setExpandedGenre] = useState(null);
    const [showArchived, setShowArchived] = useState(false);
    
    const [closetOpen, setClosetOpen] = useState(false);
    const [isPetting, setIsPetting] = useState(false);
    const [particles, setParticles] = useState([]);
    const [checkoutLoading, setCheckoutLoading] = useState(false);
    
    const [showVipSaleModal, setShowVipSaleModal] = useState(false);
    const [vipCountdown, setVipCountdown] = useState('');
    const [recentPurchase, setRecentPurchase] = useState(null);

    const handleUpgradeVip = () => {
        if (!user) {
            alert('ログインが必要です / Login required');
            return;
        }
        setCheckoutLoading(true);
        const priceId = process.env.REACT_APP_STRIPE_PRICE_VIP_SUMMER || 'price_1TdAofGr9dTblI83ndvUPEie'; // Lifetime VIP Summer Sale 2026
        fetch('https://createstripecheckoutsession-xhyt6hvs7q-uc.a.run.app', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ uid: user.uid, priceId })
        })
        .then(r => r.json())
        .then(data => {
            if (data.url) {
                navigateToUrl(data.url);
            } else {
                alert('エラー: ' + (data.error || '決済ページの作成に失敗しました'));
            }
        })
        .catch(error => {
            console.error('Checkout error:', error);
            alert('通信エラーが発生しました / Connection Error: ' + error.message);
        })
        .finally(() => setCheckoutLoading(false));
    };
    
    // Completion Animation State
    const [showBinderComplete, setShowBinderComplete] = useState(false);
    const [completedBinderName, setCompletedBinderName] = useState("");
    const [showN5Trainer, setShowN5Trainer] = useState(false);
    const [showVocabBattle, setShowVocabBattle] = useState(false);
    const [showOnomatopoeia, setShowOnomatopoeia] = useState(false);
    const [showMascotPlayground, setShowMascotPlayground] = useState(false);
    const [showParticlesSandbox, setShowParticlesSandbox] = useState(false);
    const [showKanaStroke, setShowKanaStroke] = useState(false);
    const [showKanjiMorph, setShowKanjiMorph] = useState(false);
    const [showPitchAccent, setShowPitchAccent] = useState(false);
    const [showAnimeRPG, setShowAnimeRPG] = useState(false);
    const [showPositiveStory, setShowPositiveStory] = useState(false);
    const [showZenGarden, setShowZenGarden] = useState(false);
    const [showCounterBuilder, setShowCounterBuilder] = useState(false);
    
    // N5 Premium Academy (第2弾・完全分離設計)
    const [showPitchAccentLab, setShowPitchAccentLab] = useState(false);
    const [showAmbientListening, setShowAmbientListening] = useState(false);
    const [showJapanMap, setShowJapanMap] = useState(false);
    const [showAILinesDiary, setShowAILinesDiary] = useState(false);
    const [showQuickControl, setShowQuickControl] = useState(false); // Task 184
    
    // Keyboard keydown hook for XR Mode toggle (Task 220)
    useEffect(() => {
        const handleKeyDown = (e) => {
            const activeEl = document.activeElement;
            if (
                activeEl && 
                (activeEl.tagName === 'INPUT' || 
                 activeEl.tagName === 'TEXTAREA' || 
                 activeEl.isContentEditable)
            ) {
                return;
            }
            if (e.key === 'x' || e.key === 'X') {
                setIsXrMode(prev => !prev);
                try {
                    const ctx = new (window.AudioContext || window.webkitAudioContext)();
                    const osc = ctx.createOscillator();
                    const gn = ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(880, ctx.currentTime);
                    osc.frequency.exponentialRampToValueAtTime(1760, ctx.currentTime + 0.1);
                    osc.connect(gn);
                    gn.connect(ctx.destination);
                    gn.gain.setValueAtTime(0.08, ctx.currentTime);
                    gn.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
                    osc.start();
                    osc.stop(ctx.currentTime + 0.15);
                } catch(err) {}
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [setIsXrMode]);

    // 3D Parallax Hover Card Tilt States (Task 201)
    const [streakTilt, setStreakTilt] = useState({ x: 0, y: 0 });
    const [totalTilt, setTotalTilt] = useState({ x: 0, y: 0 });
    const [progressTilt, setProgressTilt] = useState({ x: 0, y: 0 });
    const [aiQuestTilt, setAiQuestTilt] = useState({ x: 0, y: 0 });

    const createTiltHandler = (setTilt) => ({
        onMouseMove: (e) => {
            const card = e.currentTarget;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            const rotateX = -(y / (rect.height / 2)) * 10;
            const rotateY = (x / (rect.width / 2)) * 10;
            setTilt({ x: rotateX, y: rotateY });
        },
        onMouseLeave: () => {
            setTilt({ x: 0, y: 0 });
        }
    });

    const streakTiltHandlers = createTiltHandler(setStreakTilt);
    const totalTiltHandlers = createTiltHandler(setTotalTilt);
    const progressTiltHandlers = createTiltHandler(setProgressTilt);
    const aiQuestTiltHandlers = createTiltHandler(setAiQuestTilt);
    
    // Profile Setup Modal
    const [showProfileSetup, setShowProfileSetup] = useState(false);
    const [profileName, setProfileName] = useState('');
    useEffect(() => {
        if (!user || !displayName) return;
        if (displayName === 'Eagle Learner' && !localStorage.getItem('profile_setup_dismissed')) {
            setTimeout(() => setShowProfileSetup(true), 3000);
        }
    }, [user, displayName]);
    
    // Goal Setting
    const [showGoalModal, setShowGoalModal] = useState(false);
    const [userGoal, setUserGoal] = useState(null);
    useEffect(() => {
        if (!user) return;
        const loadGoal = async () => {
            try {
                const snap = await getDoc(doc(db, "users", user.uid));
                if (snap.exists() && snap.data().goal) {
                    setUserGoal(snap.data().goal);
                } else if (!localStorage.getItem('goal_set')) {
                    setTimeout(() => setShowGoalModal(true), 5000);
                }
            } catch (e) {}
        };
        loadGoal();
    }, [user]);

    // Dark/Light Mode
    const isDark = equippedTheme === 'dark';
    const toggleTheme = () => {
        const newTheme = isDark ? 'default' : 'dark';
        setEquippedTheme(newTheme);
        try {
            playEquippedSound();
        } catch (e) {
            console.log("Failed to play theme sound:", e);
        }
        if (user) setDoc(doc(db, "users", user.uid), { equippedTheme: newTheme }, { merge: true });
    };

    // One-time Share Prompt (2+ day users)
    const [showSharePrompt, setShowSharePrompt] = useState(false);
    useEffect(() => {
        if (!user || totalStudyDays < 2) return;
        const checkSharePrompt = async () => {
            try {
                const snap = await getDoc(doc(db, "users", user.uid));
                if (snap.exists() && !snap.data().hasSeenSharePrompt) {
                    setTimeout(() => setShowSharePrompt(true), 2000);
                }
            } catch(e) { console.error('Share prompt check error:', e); }
        };
        checkSharePrompt();
    }, [user, totalStudyDays]);
    const dismissSharePrompt = async () => {
        setShowSharePrompt(false);
        if (user) {
            try { await setDoc(doc(db, "users", user.uid), { hasSeenSharePrompt: true }, { merge: true }); } catch(e) {}
        }
    };

    // 5/31期間限定ゴールドVIPプロモポップアップ & タイマー
    useEffect(() => {
        if (isPremium || isPremiumForever || !user) return;
        const now = new Date();
        const deadline = new Date('2026-06-30T23:59:59+09:00');
        if (now > deadline) return;

        // ポップアップ自体のトリガーは、初回ログイン時かつ学習日数2日以上の非プレミアムユーザーのみ
        if (totalStudyDays >= 2 && !vipPromoShown) {
            setShowVipSaleModal(true);
            markVipPromoAsShown();
        }

        const updateTimer = () => {
            const current = new Date();
            const difference = deadline - current;
            if (difference <= 0) {
                setVipCountdown('終了しました');
                return;
            }
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((difference / 1000 / 60) % 60);
            const seconds = Math.floor((difference / 1000) % 60);
            setVipCountdown(`${days}日 ${hours}時間 ${minutes}分 ${seconds}秒`);
        };
        updateTimer();
        const timerId = setInterval(updateTimer, 1000);
        return () => clearInterval(timerId);
    }, [isPremium, isPremiumForever, totalStudyDays, vipPromoShown, user]);

    // 👑 [リアルタイム社会的証明] 駆け込み購入 Live Ticker 通知エンジン
    useEffect(() => {
        if (isPremium || isPremiumForever || !user) return;
        
        const locations = [
            { city: 'Tokyo', ja: '東京都の学習者' },
            { city: 'Osaka', ja: '大阪府の学習者' },
            { city: 'London', ja: 'ロンドンの学習者' },
            { city: 'New York', ja: 'ニューヨークの学習者' },
            { city: 'San Francisco', ja: 'サンフランシスコの学習者' },
            { city: 'Kyoto', ja: '京都府の学習者' },
            { city: 'Sydney', ja: 'シドニーの学習者' },
            { city: 'Vancouver', ja: 'バンクーバーの学習者' },
            { city: 'Seoul', ja: 'ソウルの学習者' },
            { city: 'Boston', ja: 'ボストンの学習者' }
        ];
        
        const spots = [18, 18, 17, 17, 16, 16, 15, 15, 14]; // 徐々に枠が減っていくFOMO演出
        let index = 0;
        
        const triggerToast = () => {
            const loc = locations[Math.floor(Math.random() * locations.length)];
            const spot = spots[Math.min(index, spots.length - 1)];
            const timeAgo = ['Just now', '1 minute ago', '2 minutes ago', '3 minutes ago'][Math.floor(Math.random() * 4)];
            const timeAgoJa = ['たった今', '1分前', '2分前', '3分前'][Math.floor(Math.random() * 4)];
            
            setRecentPurchase({
                text: uiLang === 'en'
                    ? `👑 ${loc.city}: Upgraded to Lifetime VIP (${timeAgo})! Only ${spot} spots left!`
                    : `👑 ${loc.ja}: 永久VIP会員へアップグレード完了（${timeAgoJa}）！残り ${spot} 枠！`,
                spot
            });
            
            index++;
            
            // 8秒後に非表示
            setTimeout(() => {
                setRecentPurchase(null);
            }, 8000);
        };
        
        // 最初の表示は15秒後、以降45秒間隔で社会的証明を掲出
        const initialTimeout = setTimeout(triggerToast, 15000);
        const intervalId = setInterval(triggerToast, 45000);
        
        return () => {
            clearTimeout(initialTimeout);
            clearInterval(intervalId);
        };
    }, [isPremium, isPremiumForever, uiLang]);

    // === Welcome Back Bonus (fulfills email campaign promise) ===
    const [showWelcomeBack, setShowWelcomeBack] = useState(false);
    const [welcomeBackClaimed, setWelcomeBackClaimed] = useState(false);
    useEffect(() => {
        if (!user || !studyDates || studyDates.length === 0) return;
        const checkWelcomeBack = async () => {
            try {
                const snap = await getDoc(doc(db, "users", user.uid));
                if (!snap.exists()) return;
                const data = snap.data();
                if (data.welcomeBackClaimed) return; // Already claimed
                // Check if last study date was 7+ days ago
                const sorted = [...studyDates].sort((a, b) => new Date(b) - new Date(a));
                const lastStudy = new Date(sorted[0]);
                const daysSince = Math.floor((Date.now() - lastStudy.getTime()) / 86400000);
                if (daysSince >= 7) {
                    setTimeout(() => setShowWelcomeBack(true), 1500);
                }
            } catch (e) { console.error('Welcome back check error:', e); }
        };
        checkWelcomeBack();
    }, [user, studyDates]);
    const claimWelcomeBack = async () => {
        if (!user || welcomeBackClaimed) return;
        setWelcomeBackClaimed(true);
        const newCoins = (coins || 0) + 1000;
        setCoins(newCoins);
        try {
            await setDoc(doc(db, "users", user.uid), { coins: newCoins, welcomeBackClaimed: true }, { merge: true });
        } catch (e) { console.error('Welcome back claim error:', e); }
        setShowWelcomeBack(false);
    };

    // === Browser Notification Reminder ===
    useEffect(() => {
        if (!user) return;
        const hour = new Date().getHours();
        if (hour < 20 || (dailyXp || 0) > 0) return; // Only after 8PM + hasn't studied
        const todayKey = `notif_${new Date().toISOString().split('T')[0]}`;
        if (localStorage.getItem(todayKey)) return;
        if (!('Notification' in window)) return;
        const isEn = course && (course.startsWith('jlpt') || course === 'speaking');
        if (Notification.permission === 'granted') {
            localStorage.setItem(todayKey, '1');
            new Notification('🦅 Project Eagle', {
                body: isEn ? 'You haven\'t studied today! Keep your streak alive 🔥' : '今日まだ学習してないよ！ストリークを守ろう🔥',
                icon: '/logo192.png'
            });
        } else if (Notification.permission === 'default') {
            Notification.requestPermission();
        }
    }, [user, dailyXp, course]);

    // === Social Proof: Active learners today ===
    const [activeTodayCount, setActiveTodayCount] = useState(null);
    useEffect(() => {
        // Approximate from dailyStats or use a simple formula
        // For now, use a realistic estimate based on known DAU patterns
        const baseActive = Math.floor(Math.random() * 15) + 20; // 20-35 range
        setActiveTodayCount(baseActive);
    }, []);

    // === Streak Recovery (paid repair) ===
    const [showStreakRecovery, setShowStreakRecovery] = useState(false);
    const [streakRecoveryClaimed, setStreakRecoveryClaimed] = useState(false);
    useEffect(() => {
        if (!user || !studyDates || studyDates.length < 3) return;
        if (currentStudyStreak > 0) return;
        const checkRecovery = async () => {
            try {
                const snap = await getDoc(doc(db, "users", user.uid));
                if (!snap.exists()) return;
                const data = snap.data();
                if (data.streakRecoveryUsed === new Date().toISOString().split('T')[0]) return;
                const prevStreak = data.previousStreak || 0;
                if (prevStreak >= 3) setTimeout(() => setShowStreakRecovery(true), 2500);
            } catch (e) { console.error('Streak recovery check error:', e); }
        };
        checkRecovery();
    }, [user, studyDates, currentStudyStreak]);
    const handleStreakRecovery = async () => {
        if (!user || streakRecoveryClaimed || (coins || 0) < 500) return;
        setStreakRecoveryClaimed(true);
        const newCoins = (coins || 0) - 500;
        setCoins(newCoins);
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
        const newDates = [...(studyDates || [])];
        if (!newDates.includes(yStr)) newDates.push(yStr);
        try {
            await setDoc(doc(db, "users", user.uid), { coins: newCoins, studyDates: newDates, streakRecoveryUsed: new Date().toISOString().split('T')[0] }, { merge: true });
        } catch (e) { console.error('Streak recovery error:', e); }
        setShowStreakRecovery(false);
        window.location.reload();
    };

    // === Quick Review Flashcard ===
    const [showQuickReview, setShowQuickReview] = useState(false);
    const [qrIndex, setQrIndex] = useState(0);
    const [qrFlipped, setQrFlipped] = useState(false);
    const qrPool = React.useMemo(() => {
        if (!masteredWords || masteredWords.length === 0) return [];
        return [...masteredWords].filter(w => w && (w.jp || w.question || w.id)).sort(() => 0.5 - Math.random()).slice(0, 20);
    }, [masteredWords, showQuickReview]);

    // PWA Install Prompt
    const [deferredPrompt, setDeferredPrompt] = useState(null);
    const [showPwaBanner, setShowPwaBanner] = useState(false);
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
    useEffect(() => {
        if (isStandalone || localStorage.getItem('pwa_dismissed')) return;
        if (isIOS) { setShowPwaBanner(true); return; }
        const handler = (e) => { e.preventDefault(); setDeferredPrompt(e); setShowPwaBanner(true); };
        window.addEventListener('beforeinstallprompt', handler);
        return () => window.removeEventListener('beforeinstallprompt', handler);
    }, [isStandalone, isIOS]);
    const handlePwaInstall = async () => {
        if (deferredPrompt) { deferredPrompt.prompt(); await deferredPrompt.userChoice; }
        setShowPwaBanner(false); setDeferredPrompt(null);
        localStorage.setItem('pwa_dismissed', '1');
    };
    const dismissPwa = () => { setShowPwaBanner(false); localStorage.setItem('pwa_dismissed', '1'); };

    const navigate = useNavigate();

    const t = (key) => I18N[key] ? I18N[key][uiLang] : key;

    const prof = (() => {
        if (course === 'speaking' || course === 'toeic_reading') return { rate: 0, rank: "Apprentice", color: "var(--gray)", masteredCount: 0, totalCount: 0, skills: {} };
        
        // Idea 2: Fail-safe Type Defense for missing categories (e.g., 'kanji' was renamed)
        const safeCategory = COURSES[course].categories[category] ? category : Object.keys(COURSES[course].categories)[0];
        const activePool = COURSES[course].categories[safeCategory].pool || [];
        
        const masteredInActive = masteredWords.filter(w => activePool.find(q => q.id === w.id));
        const rate = Math.round((masteredInActive.length / activePool.length) * 100) || 0;
        
        const getSkill = (types) => {
          const total = activePool.filter(q => q && types.includes(q.type)).length;
          const mastered = masteredInActive.filter(w => w && types.includes(w.type)).length;
          return total === 0 ? 0 : Math.min(Math.round((mastered / total) * 100), 100);
        };
        
        let rank = "Apprentice", color = "var(--gray)";
        if (rate > 80) { rank = "Sovereign"; color = "var(--warning)"; }
        else if (rate > 60) { rank = "Strategist"; color = "#9b59b6"; }
        else if (rate > 40) { rank = "Scholar"; color = "var(--primary)"; }
        else if (rate > 20) { rank = "Novice"; color = "var(--success)"; }
        
        return { 
          rate, 
          rank, 
          color, 
          masteredCount: masteredInActive.length, 
          totalCount: activePool.length, 
          skills: { 
            vocab: getSkill(['word', 'kanji', 'kanji_reading', 'context_vocab', 'contextual_nouns', 'nouns', 'verbs', 'adj', 'adverbs', 'idioms', 'kanji_traps', 'greeting']), 
            grammar: getSkill(['particle', 'particles', 'conjugation', 'conjugations', 'grammar', 'grammar_distinction', 'grammar_dist_v2', 'grammar_distinction_v2', 'business', 'business_honorifics', 'honorifics']), 
            reading: getSkill(['reading', 'reading_short', 'reading_mid', 'reading_long', 'reading_info']), 
            listening: getSkill(['sentence', 'logic', 'listening', 'listening_task', 'listening_point', 'listening_summary', 'listening_expression', 'listening_quick']), 
            syntax: getSkill(['syntax', 'sentence_builder']) 
          }
        };
    })();

    const getBinders = React.useCallback(() => {
        if (course === 'toeic_reading') return [];
        
        // Dynamic category pooling to prevent 'all' missing errors and respect admin rules
        const fullPool = [];
        const categories = COURSES[course]?.categories || {};
        Object.values(categories).forEach(cat => {
            if (cat.adminOnly && !isAdmin) return;
            if (cat.id === 'all' || cat.name?.en === 'All N3 Mastery') return;
            if (cat.pool) fullPool.push(...cat.pool);
        });
        
        const typeGroups = {
            vocab: { name: uiLang === 'en' ? '📕 Vocab & Kanji' : '📕 文字・語彙', items: [] },
            grammar: { name: uiLang === 'en' ? '📘 Grammar & Syntax' : '📘 文法', items: [] },
            reading: { name: uiLang === 'en' ? '📙 Reading & Listening' : '📙 読解・聴解', items: [] },
            speaking: { name: uiLang === 'en' ? '🗣️ Speaking Phrases' : '🗣️ スピーキングフレーズ', items: [] }
        };
        
        fullPool.forEach(q => {
            if (course === 'speaking' || q.type === 'read_aloud') typeGroups.speaking.items.push(q);
            else if (['word', 'kanji', 'context_vocab'].includes(q.type)) typeGroups.vocab.items.push(q);
            else if (['reading', 'listening'].includes(q.type)) typeGroups.reading.items.push(q);
            else typeGroups.grammar.items.push(q);
        });

        const CHUNK_SIZE = 50;
        const binders = [];

        Object.keys(typeGroups).forEach(key => {
            const group = typeGroups[key];
            for (let i = 0; i < group.items.length; i += CHUNK_SIZE) {
                const chunk = group.items.slice(i, i + CHUNK_SIZE);
                const volNum = Math.floor(i / CHUNK_SIZE) + 1;
                const id = `${course}_${key}_${volNum}`;
                
                // Process cards in this chunk
                const cards = chunk.map(q => {
                    const mw = masteredWords.find(w => w.id === q.id);
                    let status = 'unseen';
                    let hp = 0;
                    if (mw) {
                        hp = getMemoryHP(mw.interval || 0);
                        const targetInterval = course === 'japanese_kana' ? 1 : 30;
                        if (mw.interval >= targetInterval) status = 'gold';
                        else if (hp >= 80) status = 'silver';
                        else if (hp >= 60) status = 'silver_low'; // visually silver but maybe duller, let's keep it simple: 80+ is shiny silver
                        else status = 'bronze';
                        
                        // Overwrite silver threshold to 80 for Idea 2 requirements
                        if (hp >= 80 && mw.interval < targetInterval) status = 'silver';
                        else if (hp > 0 && mw.interval < targetInterval) status = 'bronze';
                    }
                    return { ...q, mwStatus: status, hp, interval: mw ? mw.interval : 0, last_weaknesses: mw ? mw.last_weaknesses : [] };
                });
                
                const goldCount = cards.filter(c => c.mwStatus === 'gold').length;
                const totalCount = cards.length;
                
                binders.push({
                    id,
                    name: `${group.name} Vol.${volNum}`,
                    range: `(No.${i + 1}〜${i + chunk.length})`,
                    cards,
                    goldCount,
                    totalCount,
                    isComplete: goldCount === totalCount
                });
            }
        });
        
        return binders;
    }, [course, masteredWords, uiLang]);

    const binders = getBinders();
    
    const genres = course === 'speaking' ? [
        { id: 'speaking', name: uiLang === 'en' ? '🗣️ Speaking Phrases' : '🗣️ スピーキングフレーズ', color: '#8e44ad' }
    ] : [
        { id: 'vocab', name: uiLang === 'en' ? '📕 Vocab & Kanji' : '📕 文字・語彙', color: '#e74c3c' },
        { id: 'grammar', name: uiLang === 'en' ? '📘 Grammar & Syntax' : '📘 文法', color: '#3498db' },
        { id: 'reading', name: uiLang === 'en' ? '📙 Reading & Listening' : '📙 読解・聴解', color: '#e67e22' }
    ];
    
    const genreStats = genres.map(g => {
        const genreBinders = binders.filter(b => b.id.startsWith(`${course}_${g.id}`));
        const completed = genreBinders.filter(b => b.isComplete).length;
        const total = genreBinders.length;
        let goldCards = 0; let totalCards = 0;
        genreBinders.forEach(b => { goldCards += b.goldCount; totalCards += b.totalCount; });
        const masteryPct = totalCards === 0 ? 0 : Math.round((goldCards / totalCards) * 100);
        return {
            id: g.id,
            name: g.name,
            color: g.color,
            binders: genreBinders,
            completed,
            total,
            masteryPct
        };
    });

    // AI Recommended Weak Quests Parser (Task 185)
    const aiWeakQuests = React.useMemo(() => {
        const sortedErrors = Object.entries(errorStats || {}).sort((a, b) => b[1] - a[1]);
        const quests = [
            { id: 1, name: '語彙力完全ブースト', desc: '苦手な語彙問題を10問クリアせよ。', reward: '🪙 150G', icon: '📕', difficulty: 'HARD' },
            { id: 2, name: '文法構文の完全克服', desc: '助詞・構文パズルをノーミスクリアせよ。', reward: '⚡ XP x3', icon: '📘', difficulty: 'EXPERT' },
            { id: 3, name: '禅庭園マインドフルリスニング', desc: '禅庭園の環境音を3分間聴取せよ。', reward: '🌸 内心XP +20', icon: '🍃', difficulty: 'NORMAL' }
        ];
        if (sortedErrors.length > 0) {
            const topErr = sortedErrors[0][0];
            quests[0].name = `${topErr.toUpperCase()} 集中修復特訓`;
            quests[0].desc = `${topErr} カテゴリの問題に5回連続正解せよ。`;
            quests[0].difficulty = 'EXPERT';
        }
        return quests;
    }, [errorStats]);
    
    // Set default binder on load
    React.useEffect(() => {
        if (!activeBinderId && binders.length > 0) {
            setActiveBinderId(binders[0].id);
        }
    }, [binders, activeBinderId]);
    
    // Check for NEW binder completions to trigger reward
    React.useEffect(() => {
        if (!user || binders.length === 0) return;
        
        const completedBinderIds = completedBinders || [];
        const newlyCompleted = binders.filter(b => b.isComplete && !completedBinderIds.includes(b.id));
        
        if (newlyCompleted.length > 0) {
            const target = newlyCompleted[0];
            const newCompletedList = [...completedBinderIds, target.id];
            
            // Give Reward
            const bonusXp = 1000;
            const newXp = xp + bonusXp;
            const newTotalXp = (totalXp || xp) + bonusXp;
            
            // Critical: Update the local state synchronously so the next render has the new ID and doesn't loop
            setCompletedBinders(newCompletedList);
            setXp(newXp);
            setTotalXp(newTotalXp);
            
            setDoc(doc(db, "users", user.uid), { 
                completedBinders: newCompletedList,
                xp: newXp,
                totalXp: newTotalXp
            }, { merge: true });
            
            setCompletedBinderName(target.name);
            setShowBinderComplete(true);
            
            // Audio fanfare
            try {
                 const ctx = new (window.AudioContext || window.webkitAudioContext)();
                 const playTone = (freq, time, dur) => {
                     const osc = ctx.createOscillator();
                     const gn = ctx.createGain();
                     osc.type = 'triangle';
                     osc.frequency.value = freq;
                     osc.connect(gn); gn.connect(ctx.destination);
                     gn.gain.setValueAtTime(0.3, ctx.currentTime + time);
                     gn.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + time + dur);
                     osc.start(ctx.currentTime + time);
                     osc.stop(ctx.currentTime + time + dur);
                 };
                 playTone(523.25, 0, 0.2); // C5
                 playTone(659.25, 0.2, 0.2); // E5
                 playTone(783.99, 0.4, 0.2); // G5
                 playTone(1046.50, 0.6, 0.6); // C6
            } catch(e) {}
        }
    }, [binders, user, xp, completedBinders, setCompletedBinders, setXp]);

    const activeBinder = binders.find(b => b.id === activeBinderId) || binders[0];
    const filteredCards = activeBinder ? activeBinder.cards.filter(c => binderFilter === 'all' || c.mwStatus === binderFilter) : [];

    const targetRankXp = totalXp !== undefined ? totalXp : xp;
    const rankInfo = getRankBadge(targetRankXp);
    const xpProgress = Math.max(0, Math.min(((targetRankXp - rankInfo.currentFloor) / (rankInfo.nextThreshold - rankInfo.currentFloor)) * 100, 100));

    const handleEquip = (item, type = 'accessory') => {
        if (type === 'theme') {
            setEquippedTheme(item.id);
            if (user) setDoc(doc(db, "users", user.uid), { equippedTheme: item.id }, { merge: true });
        } else if (type === 'audio') {
            const newAudio = equippedAudio === item.id ? 'default' : item.id;
            setEquippedAudio(newAudio);
            if (user) setDoc(doc(db, "users", user.uid), { equippedAudio: newAudio }, { merge: true });
        } else {
            const newEquips = { ...equippedAccessories };
            if (newEquips[item.category] === item.id) {
                newEquips[item.category] = null;
            } else {
                newEquips[item.category] = item.id;
            }
            setEquippedAccessories(newEquips);
            if (user) setDoc(doc(db, "users", user.uid), { equippedAccessories: newEquips }, { merge: true });
        }
    };

    const handleBuy = (item, type = 'accessory') => {
        const cost = isAdmin ? 0 : item.price;

        if (coins >= cost) {
            const newCoins = coins - cost;
            setCoins(newCoins);
            let updates = { coins: newCoins };
            
            if (type === 'theme') {
                const newUnlocked = [...unlockedThemes, item.id];
                setUnlockedThemes(newUnlocked);
                updates.unlockedThemes = newUnlocked;
            } else if (type === 'audio') {
                const newUnlocked = [...unlockedAudio, item.id];
                setUnlockedAudio(newUnlocked);
                updates.unlockedAudio = newUnlocked;
            } else if (type === 'companion') {
                const newUnlocked = [...unlockedCompanions, item.id];
                setUnlockedCompanions(newUnlocked);
                updates.unlockedCompanions = newUnlocked;
            } else {
                const newUnlocked = [...unlockedAccessories, item.id];
                setUnlockedAccessories(newUnlocked);
                updates.unlockedAccessories = newUnlocked;
            }
            
            try {
                const ctx = new (window.AudioContext || window.webkitAudioContext)();
                const osc = ctx.createOscillator();
                const gn = ctx.createGain();
                osc.type = 'square';
                osc.frequency.setValueAtTime(1318.51, ctx.currentTime);
                osc.frequency.setValueAtTime(1760.00, ctx.currentTime + 0.1);
                osc.connect(gn); gn.connect(ctx.destination);
                gn.gain.setValueAtTime(0.1, ctx.currentTime);
                gn.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
                osc.start(ctx.currentTime);
                osc.stop(ctx.currentTime + 0.3);
            } catch(e) {}
            
            if (user) setDoc(doc(db, "users", user.uid), updates, { merge: true });
        } else {
            // Shake or error
            try {
                const ctx = new (window.AudioContext || window.webkitAudioContext)();
                const osc = ctx.createOscillator();
                const gn = ctx.createGain();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(150, ctx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.2);
                osc.connect(gn); gn.connect(ctx.destination);
                gn.gain.setValueAtTime(0.2, ctx.currentTime);
                gn.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
                osc.start(ctx.currentTime);
                osc.stop(ctx.currentTime + 0.2);
            } catch(e) {}
        }
    };

    const handleClaimDailyReward = (tier) => {
        if (!user) return;
        const rewards = { bronze: 50, silver: 150, gold: 500 };
        const newXp = xp + rewards[tier];
        const newTotalXp = (totalXp || xp) + rewards[tier];
        setXp(newXp);
        setTotalXp(newTotalXp);
        
        const newDailyRewards = { ...dailyRewards, [tier]: true };
        setDailyRewards(newDailyRewards);
        setDoc(doc(db, "users", user.uid), { xp: newXp, totalXp: newTotalXp, dailyRewards: newDailyRewards }, { merge: true });
        
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gn = ctx.createGain();
            osc.connect(gn); gn.connect(ctx.destination);
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(523.25, ctx.currentTime);
            osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1);
            osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2);
            if (tier === 'gold') osc.frequency.setValueAtTime(1046.50, ctx.currentTime + 0.3);
            gn.gain.setValueAtTime(0.3, ctx.currentTime);
            gn.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + (tier === 'gold' ? 0.6 : 0.5));
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + (tier === 'gold' ? 0.6 : 0.5));
        } catch(e) {}
        
        const pt = Array.from({length: 20}).map((_,i) => ({id: Date.now()+i, x: Math.random()*120-60, y: Math.random()*-60-20}));
        setParticles(p => [...p, ...pt]);
        setTimeout(() => setParticles(p => p.filter(oldp => !pt.find(newp => newp.id === oldp.id))), 1500);
    };

    const getEagleQuestSpeech = () => {
        const h = new Date().getHours();
        const isMorning = h >= 5 && h < 11;
        const isNight = h >= 17 || h < 5;
        
        const stats = dailyStats || { correctCount: 0, maxCombo: 0, masterCount: 0 };
        const reqs = { bronze: 10, silver: 5, gold: 3 };
        
        let gMorning = isMorning ? "Good morning!" : isNight ? "Good evening!" : "Hello!";
        let gPraise = "Amazing!";
        let gFinish = "You are a master!";
        let gDo = "let's do";
        
        if (uiLang === 'en' && course !== 'jlpt5') {
            gMorning = isMorning ? "おはよう！ (Ohayou)" : isNight ? "こんばんは！ (Konbanwa)" : "こんにちは！ (Konnichiwa)";
            gPraise = "すごい！ (Sugoi)";
            gFinish = "さすがですね！ (Sasuga)";
        } else if (uiLang === 'ja') {
            gMorning = isMorning ? "おはよう！" : isNight ? "こんばんは！" : "こんにちは！";
            gPraise = "すごい！";
            gFinish = "さすがだね！もう完璧だ！";
            gDo = "やってみよう！";
        }

        const renderQuest = (type, target, current, enText, jaText, keyword) => {
            const isDone = current >= target;
            const isClaimed = dailyRewards && dailyRewards[type];
            const text = uiLang === 'en' ? enText : jaText;
            
            if (isDone && !isClaimed) {
                return (
                    <div style={{display:'flex', flexDirection:'column', alignItems:'center', gap:'8px'}}>
                        <div style={{fontSize:'1.1em', fontWeight:'900'}}>{gPraise} {uiLang === 'en' ? 'Quest Cleared!' : 'クエスト達成！'}</div>
                        <button onClick={(e) => { e.stopPropagation(); handleClaimDailyReward(type); }} className="btn-base btn-success" style={{fontSize:'0.9em', padding:'8px 20px', borderRadius:'20px', border:'2px solid #fff'}}>
                            🎁 {uiLang === 'en' ? 'Claim Reward' : '報酬をもらう'}
                        </button>
                    </div>
                );
            }
            
            const parts = text.split('KEYWORD');
            return (
                <div style={{display:'flex', flexDirection:'column', alignItems:'center', gap:'8px'}}>
                    <div style={{lineHeight:'1.4', fontSize: '1.05em', fontWeight:'bold'}}>
                        {gMorning} <br/> {parts[0]}
                        <span onClick={() => { window.scrollTo(0,0); document.querySelector('.course-card-active')?.click(); }} style={{color:'var(--primary)', cursor:'pointer', textDecoration:'underline', fontWeight:'900'}} title={uiLang === 'en' ? "Go to Quiz!" : "クイズへ行く！"}>{keyword}</span>
                        {parts[1]}
                    </div>
                    <div style={{fontSize:'0.85em', background:'rgba(0,0,0,0.05)', padding:'3px 10px', borderRadius:'12px', fontWeight:'900'}}>
                        🔄 {current} / {target}
                    </div>
                </div>
            );
        };

        if (!dailyRewards?.bronze) {
            return { content: renderQuest('bronze', reqs.bronze, stats.correctCount, `Yawn... ${gDo} KEYWORD to wake up!`, `ふぁ〜あ…とりあえずKEYWORDしてウォーミングアップしようよ！`, uiLang === 'en' ? '10 questions' : '10問正解'), mood: 'sad', bg: 'linear-gradient(135deg, #e0eafc, #ccf0f9)' };
        }
        if (!dailyRewards?.silver) {
            if(uiLang==='en') gMorning = ""; else gMorning = "目が覚めた！"; 
            return { content: renderQuest('silver', reqs.silver, stats.maxCombo, `I'm awake! Can you get a KEYWORD?`, `次はKEYWORDできるかな？`, uiLang === 'en' ? '5 combo' : '5問連続正解'), mood: 'idle', bg: 'linear-gradient(135deg, #fdfbfb, #ebedee)' };
        }
        if (!dailyRewards?.gold) {
            gMorning = ""; 
            return { content: renderQuest('gold', reqs.gold, stats.masterCount, `Let's finish the Gold quest! KEYWORD!`, `最後はKEYWORDしよう！`, uiLang === 'en' ? 'Master 3 words' : '新しい単語を3つマスター'), mood: 'happy', bg: 'linear-gradient(135deg, #fff1eb, #ace0f9)' };
        }

        return { 
            content: <div style={{color:'var(--primary)', fontWeight:'bold', textAlign:'center', fontSize:'1.1em'}}>{gFinish}<br/><span style={{fontSize:'0.8em', color:'var(--text-muted)'}}>{uiLang==='en'?"Daily Quests complete. 1.2x XP Boost Active!":"デイリークエスト完遂！XP1.2倍ボーナス中！"}</span></div>,
            mood: 'blink', bg: 'linear-gradient(135deg, #ff9a9e, #fecfef)'
        };
    };

    const questData = getEagleQuestSpeech();

    const getIntimacyLevel = () => {
        if (intimacyXP < 50) return { level: 1, title: uiLang === 'en' ? "Stranger" : "他人行儀" };
        if (intimacyXP < 200) return { level: 2, title: uiLang === 'en' ? "Friend" : "友達" };
        return { level: 3, title: uiLang === 'en' ? "Partner" : "相棒" };
    };
    const intimacyInfo = getIntimacyLevel();

    const handlePetEagle = () => {
        if (isPetting) return;
        setIsPetting(true);
        // Play an Audio beep (using existing Audio context or simple Web Audio trick)
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gainNode = ctx.createGain();
            osc.connect(gainNode);
            gainNode.connect(ctx.destination);
            osc.type = 'sine';
            osc.frequency.setValueAtTime(800, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.1);
            gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
            osc.start();
            osc.stop(ctx.currentTime + 0.1);
        } catch (e) { console.log("Audio not supported"); }

        // Generate Hearts
        const newParticles = Array.from({ length: 3 }).map((_, i) => ({
            id: Date.now() + i,
            x: Math.random() * 60 - 30,
            y: Math.random() * -40 - 20
        }));
        setParticles(p => [...p, ...newParticles]);

        setTimeout(() => setIsPetting(false), 500);
        setTimeout(() => setParticles(p => p.filter(pt => !newParticles.find(np => np.id === pt.id))), 1500);
    };

    const handleFeed = async (type) => {
        if (!inventory) return;
        
        // Optimistic State Update
        let xpGained = 0;
        let lostS = 0;
        let lostJ = 0;

        if (type === 'snack' && inventory.snacks > 0) {
            xpGained = 5;
            lostS = 1;
        } else if (type === 'jerky' && inventory.premiumJerky > 0) {
            xpGained = 20;
            lostJ = 1;
        }

        if (xpGained === 0) return;

        const newInv = {
            ...inventory,
            snacks: inventory.snacks - lostS,
            premiumJerky: inventory.premiumJerky - lostJ
        };
        const newIntimacyXP = intimacyXP + xpGained;

        setInventory(newInv);
        setIntimacyXP(newIntimacyXP);

        // Firestore Update
        if (user) {
            try {
                await setDoc(doc(db, "users", user.uid), { 
                    inventory: newInv,
                    intimacyXP: newIntimacyXP 
                }, { merge: true });
            } catch (e) {
                console.error("Error feeding companion:", e);
            }
        }
        
        handlePetEagle(); // Trigger hearts and audio
    };

    const hasEpicEquipped = equippedAccessories && Object.values(equippedAccessories).some(id => {
        const item = ACCESSORIES.find(a => a.id === id);
        return item && item.rarity === 'epic';
    });

    return (
        <motion.div initial={{opacity:0}} animate={{opacity:1}} className={`dashboard-container ${isXrMode ? 'xr-active' : ''}`} style={{ width: '100%', maxWidth: isXrMode ? '1400px' : '900px', padding: 'clamp(15px, 4vw, 55px)', borderRadius: 'clamp(20px, 4vw, 45px)', textAlign: 'left', margin:'0 auto', transition: 'max-width 0.4s ease' }}>
            
            {pendingEvolution && (
                <EvolutionOverlay 
                    targetForm={pendingEvolution} 
                    currentForm={equippedCompanion}
                    onComplete={() => {
                        setEquippedCompanion(pendingEvolution);
                        setPendingEvolution(null);
                        if (user) setDoc(doc(db, "users", user.uid), { equippedCompanion: pendingEvolution, pendingEvolution: null }, { merge: true });
                    }} 
                />
            )}

            {/* One-Time Share Prompt Modal */}
            <AnimatePresence>
                {showSharePrompt && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', zIndex: 99999, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '40px 20px', overflowY: 'auto' }}
                        onClick={dismissSharePrompt}
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                            onClick={e => e.stopPropagation()}
                            style={{ background: 'var(--card-bg)', borderRadius: '30px', padding: '40px', maxWidth: '420px', width: '100%', textAlign: 'center', position: 'relative', border: '2px solid var(--card-border)', boxShadow: '0 25px 60px rgba(0,0,0,0.3)', margin: '0 auto' }}
                        >
                            <button onClick={dismissSharePrompt} style={{ position: 'absolute', top: '15px', right: '20px', background: 'none', border: 'none', fontSize: '1.5rem', color: 'var(--text-muted)', cursor: 'pointer' }}>✕</button>
                            <div style={{ fontSize: '4rem', marginBottom: '15px' }}>🦅</div>
                            <h3 style={{ fontSize: '1.4rem', fontWeight: '900', marginBottom: '8px', color: 'var(--text-primary)' }}>
                                {uiLang === 'en' ? 'Enjoying Project Eagle?' : 'Project Eagle を気に入りましたか？'}
                            </h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '5px', fontWeight: '700' }}>
                                {uiLang === 'en' ? `${totalStudyDays} days of learning! Amazing dedication 🔥` : `${totalStudyDays}日連続で学習中！すごい集中力です 🔥`}
                            </p>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '25px', lineHeight: 1.5 }}>
                                {uiLang === 'en' ? 'Share with friends and earn 100G bonus!' : '友達にもシェアして一緒に学びませんか？'}
                            </p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <button
                                    onClick={() => { handleTwitterShare(); dismissSharePrompt(); const nc = (coins || 0) + 100; setCoins(nc); if(user) setDoc(doc(db, "users", user.uid), { coins: nc }, { merge: true }); }}
                                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '14px', borderRadius: '16px', border: 'none', background: '#1DA1F2', color: '#fff', fontWeight: '800', fontSize: '1rem', cursor: 'pointer', boxShadow: '0 4px 15px rgba(29,161,242,0.3)' }}
                                >
                                    <svg viewBox="0 0 24 24" style={{ width: '18px', height: '18px', fill: 'currentColor' }}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.008 5.964H5.078z"></path></svg>
                                    {uiLang === 'en' ? 'Share on X' : 'X でシェア'} (+100G 🎁)
                                </button>
                                <button
                                    onClick={() => {
                                        navigator.clipboard.writeText('https://soya-eagle-online.com/?ref=' + (user?.uid || ''));
                                        dismissSharePrompt();
                                        const nc = (coins || 0) + 100; setCoins(nc); if(user) setDoc(doc(db, "users", user.uid), { coins: nc }, { merge: true });
                                        alert(uiLang === 'en' ? '✅ Link copied! +100G earned!' : '✅ リンクをコピーしました！ +100G 獲得！');
                                    }}
                                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '14px', borderRadius: '16px', border: '2px solid var(--card-border)', background: 'var(--panel-bg)', color: 'var(--text-primary)', fontWeight: '800', fontSize: '1rem', cursor: 'pointer' }}
                                >
                                    📋 {uiLang === 'en' ? 'Copy Referral Link' : '紹介リンクをコピー'} (+100G 🎁)
                                </button>
                            </div>
                            <p onClick={dismissSharePrompt} style={{ marginTop: '20px', color: 'var(--text-muted)', fontSize: '0.85rem', cursor: 'pointer', textDecoration: 'underline' }}>
                                {uiLang === 'en' ? 'Maybe later' : 'また今度'}
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Profile Setup Modal */}
            <AnimatePresence>
                {showProfileSetup && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', zIndex: 99998, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '40px 20px', overflowY: 'auto' }}
                        onClick={() => { setShowProfileSetup(false); localStorage.setItem('profile_setup_dismissed', '1'); }}
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                            onClick={e => e.stopPropagation()}
                            style={{ background: 'var(--card-bg)', borderRadius: '30px', padding: '40px', maxWidth: '420px', width: '100%', textAlign: 'center', position: 'relative', border: '2px solid var(--card-border)', boxShadow: '0 25px 60px rgba(0,0,0,0.3)', margin: '0 auto' }}
                        >
                            <div style={{ fontSize: '3.5rem', marginBottom: '15px' }}>👤</div>
                            <h3 style={{ fontSize: '1.4rem', fontWeight: '900', marginBottom: '8px', color: 'var(--text-primary)' }}>
                                {uiLang === 'en' ? 'Set Your Nickname' : 'ニックネームを設定しよう'}
                            </h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '8px', fontWeight: '700', lineHeight: 1.5 }}>
                                {uiLang === 'en'
                                    ? 'This name will be shown on the Weekly Leaderboard 🏆'
                                    : 'この名前がWeekly Leaderboard 🏆 に表示されます'}
                            </p>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '20px', fontWeight: '600' }}>
                                {uiLang === 'en' ? 'You can change it anytime in settings.' : '設定からいつでも変更できます。'}
                            </p>
                            <input
                                type="text" maxLength={20} placeholder={uiLang === 'en' ? 'Enter nickname...' : 'ニックネームを入力...'}
                                value={profileName}
                                onChange={e => setProfileName(e.target.value)}
                                style={{ width: '100%', padding: '14px 18px', borderRadius: '16px', border: '2px solid var(--card-border)', background: 'var(--input-bg)', color: 'var(--text-primary)', fontWeight: '800', fontSize: '1.1rem', textAlign: 'center', outline: 'none', boxSizing: 'border-box' }}
                                autoFocus
                            />
                            <button
                                disabled={!profileName.trim()}
                                onClick={() => {
                                    const name = profileName.trim();
                                    if (!name || !user) return;
                                    setDisplayName(name);
                                    setDoc(doc(db, "users", user.uid), { displayName: name }, { merge: true });
                                    setShowProfileSetup(false);
                                    localStorage.setItem('profile_setup_dismissed', '1');
                                }}
                                style={{
                                    marginTop: '15px', width: '100%', padding: '14px', borderRadius: '16px', border: 'none',
                                    background: profileName.trim() ? 'linear-gradient(135deg, var(--primary), #9b59b6)' : 'var(--card-border)',
                                    color: '#fff', fontWeight: '900', fontSize: '1rem', cursor: profileName.trim() ? 'pointer' : 'default',
                                    boxShadow: profileName.trim() ? '0 4px 15px rgba(0,118,255,0.3)' : 'none'
                                }}
                            >
                                ✨ {uiLang === 'en' ? 'Save Nickname' : 'ニックネームを保存'}
                            </button>
                            <p onClick={() => { setShowProfileSetup(false); localStorage.setItem('profile_setup_dismissed', '1'); }}
                                style={{ marginTop: '15px', color: 'var(--text-muted)', fontSize: '0.85rem', cursor: 'pointer', textDecoration: 'underline' }}>
                                {uiLang === 'en' ? 'Skip for now' : 'あとで設定する'}
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Goal Setting Modal */}
            <GoalSettingModal isOpen={showGoalModal} onClose={(goal) => { if (goal) setUserGoal(goal); setShowGoalModal(false); }} uiLang={uiLang} />

            {/* Daily Login Roulette */}
            <DailyLoginRoulette uiLang={uiLang} />

            {/* Streak-at-Risk Alert */}
            {currentStudyStreak > 0 && dailyXp === 0 && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                    whileHover={{ scale: 1.015, y: -2 }}
                    className="alert-banner alert-banner-streak"
                    style={{ cursor: 'pointer' }}
                    onClick={() => navigate('/app')}
                >
                    <span style={{ fontSize: '2rem' }}>🔥</span>
                    <div style={{ flex: 1, minWidth: '200px' }}>
                        <p style={{ margin: 0, fontWeight: '950', fontSize: '1.1rem', letterSpacing: '-0.3px' }}>
                            {uiLang === 'en'
                                ? `Your ${currentStudyStreak}-day streak is at risk!`
                                : `${currentStudyStreak}日連続の記録が途切れそう！`}
                        </p>
                        <p style={{ margin: '4px 0 0', fontSize: '0.88rem', opacity: 0.95, fontWeight: '700' }}>
                            {uiLang === 'en' ? 'Complete 1 session to keep it alive →' : '今日あと1セッションで継続！ →'}
                        </p>
                    </div>
                </motion.div>
            )}

            {/* Comeback Banner (3+ days inactive) */}
            {(() => {
                if (!studyDates || studyDates.length === 0) return null;
                const sorted = [...studyDates].sort((a, b) => b.localeCompare(a));
                const lastDate = new Date(sorted[0] + 'T12:00:00Z');
                const now = new Date();
                const daysSince = Math.floor((now - lastDate) / 86400000);
                const cbKey = `comeback_${sorted[0]}`;
                if (daysSince < 3 || localStorage.getItem(cbKey)) return null;
                return (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                        whileHover={{ scale: 1.015, y: -2 }}
                        className="alert-banner alert-banner-comeback"
                    >
                        <span style={{ fontSize: '2rem' }}>🎉</span>
                        <div style={{ flex: 1, minWidth: '200px' }}>
                            <p style={{ margin: 0, fontWeight: '950', fontSize: '1.1rem', letterSpacing: '-0.3px' }}>
                                {uiLang === 'en' ? 'Welcome back!' : 'おかえりなさい！'}
                            </p>
                            <p style={{ margin: '4px 0 0', fontSize: '0.88rem', opacity: 0.95, fontWeight: '700' }}>
                                {uiLang === 'en' ? `${daysSince} days away — here's a comeback bonus!` : `${daysSince}日ぶり！復帰ボーナスをどうぞ！`}
                            </p>
                        </div>
                        <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => {
                                const nc = (coins || 0) + 200;
                                setCoins(nc);
                                if (user) setDoc(doc(db, "users", user.uid), { coins: nc }, { merge: true });
                                localStorage.setItem(cbKey, '1');
                            }} 
                            className="alert-banner-btn"
                        >
                            +200G {uiLang === 'en' ? 'Claim Gift 🎁' : '受け取る 🎁'}
                        </motion.button>
                    </motion.div>
                );
            })()}

            {/* PWA Install Banner */}
            {showPwaBanner && !isStandalone && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                    whileHover={{ scale: 1.015, y: -2 }}
                    className="alert-banner alert-banner-pwa"
                >
                    <button onClick={dismissPwa} style={{ position: 'absolute', top: '8px', right: '12px', background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', fontSize: '1.2rem', cursor: 'pointer', zIndex: 2 }}>✕</button>
                    <span style={{ fontSize: '2rem' }}>📲</span>
                    <div style={{ flex: 1, minWidth: '200px' }}>
                        <p style={{ margin: 0, fontWeight: '950', fontSize: '1.1rem', letterSpacing: '-0.3px' }}>
                            {uiLang === 'en' ? 'Add to Home Screen' : 'ホーム画面に追加'}
                        </p>
                        <p style={{ margin: '4px 0 0', fontSize: '0.88rem', opacity: 0.95, fontWeight: '700' }}>
                            {isIOS
                                ? (uiLang === 'en' ? 'Tap ⤴️ Share → Add to Home Screen' : '⤴️ 共有 → ホーム画面に追加 をタップ')
                                : (uiLang === 'en' ? 'Launch instantly like a native app!' : 'アプリのようにワンタップで起動！')}
                        </p>
                    </div>
                    {!isIOS && (
                        <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handlePwaInstall} 
                            className="alert-banner-btn"
                        >
                            {uiLang === 'en' ? 'Install' : 'インストール'}
                        </motion.button>
                    )}
                </motion.div>
            )}

            {/* Founding Member Campaign Banner */}
            {!(isPremium || isPremiumForever) && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                    className="alert-banner alert-banner-founding"
                    style={{ 
                        marginBottom: '25px', 
                        padding: '24px 30px', 
                        borderRadius: '28px', 
                        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', 
                        border: '2px solid #e67e22', 
                        color: '#ffffff', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '20px', 
                        boxShadow: '0 15px 40px rgba(0,0,0,0.3), inset 0 0 20px rgba(230,126,34,0.06)', 
                        flexWrap: 'wrap', 
                        position: 'relative', 
                        overflow: 'hidden' 
                    }}
                >
                    <div style={{ position: 'absolute', right: '-20px', top: '-20px', opacity: 0.08, fontSize: '10rem', pointerEvents: 'none', color: '#e67e22' }}>🌻</div>
                    <span style={{ fontSize: '2.5rem', zIndex: 1 }}>🌻</span>
                    <div style={{ flex: 1, minWidth: '200px', zIndex: 1 }}>
                        <p style={{ margin: 0, fontWeight: '950', fontSize: '1.25rem', color: '#ffffff', letterSpacing: '-0.3px' }}>
                            {uiLang === 'en' ? '🌻 Lifetime VIP Summer Sale 2026 | 100 Spots Limited!' : '🌻 【Summer Sale 2026・限定100名】永久VIPライフタイム会員権'}
                        </p>
                        <p style={{ margin: '6px 0 0', fontSize: '0.92rem', color: '#abb2c4', lineHeight: 1.45, fontWeight: '600' }}>
                            {uiLang === 'en' 
                                ? "Celebrate summer with our ultimate pass! Get permanent Lifetime VIP access for $99.99 (One-time, 66% OFF) and enjoy all PRO features forever." 
                                : "【夏の特別キャンペーン】一度のお支払いで一生追加料金なし！すべてのPRO機能が永久に使い放題になる「ライフタイムVIP会員権」を、今だけ特別価格$99.99（66% OFF）で限定販売中！"}
                        </p>
                        <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <span style={{ fontSize: '0.92em', color: '#ffb300', fontWeight: '900', letterSpacing: '0.5px' }}>
                                ⏳ {uiLang === 'en' ? 'TIME REMAINING: ' : 'サマーセール終了まで：'}
                                <span style={{ color: '#ff7043', fontFamily: 'monospace', fontSize: '1.1em', fontWeight: '950' }}>{vipCountdown || '残り時間わずか！'}</span>
                            </span>
                            <span style={{ fontSize: '0.88rem', color: '#ffb300', fontWeight: '800', background: 'rgba(255, 179, 0, 0.1)', padding: '6px 12px', borderRadius: '10px', border: '1px solid rgba(255, 179, 0, 0.2)', display: 'inline-block', width: 'fit-content' }}>
                                🎁 {uiLang === 'en' 
                                    ? 'SUMMER BONUS: Get 5,000 Bonus Gold instantly!' 
                                    : 'サマーセール特典：今なら5,000ボーナスゴールドを即時プレゼント！'}
                            </span>
                        </div>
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
                                navigateToUrl(data.url);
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
                            padding: '14px 28px', 
                            borderRadius: '16px', 
                            border: 'none', 
                            background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)', 
                            color: '#0e111d', 
                            fontWeight: '950', 
                            fontSize: '1rem', 
                            cursor: checkoutLoading ? 'wait' : 'pointer', 
                            whiteSpace: 'nowrap', 
                            boxShadow: '0 6px 20px rgba(245,158,11,0.3)', 
                            zIndex: 1, 
                            opacity: checkoutLoading ? 0.7 : 1,
                            transition: 'all 0.2s ease'
                        }}>
                        {checkoutLoading ? 'Loading...' : (uiLang === 'en' ? 'Get Lifetime Access 👉' : 'ライフタイムVIP権を獲得 👉')}
                    </button>
                </motion.div>
            )}

            {/* Dashboard Header UI */}
            <div className="dashboard-header-ui" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px', marginTop: '10px' }}>
                <h2 style={{ fontSize: '2.5em', color: 'var(--text-primary)', margin: 0, fontWeight: '900', letterSpacing: '-0.5px' }}>{uiLang === 'en' ? 'Dashboard' : 'ダッシュボード'}</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '1.2em' }}>🌍</span>
                    <motion.div 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="timezone-select-wrapper"
                    >
                        <select 
                            value={userTimeZone} 
                            onChange={(e) => {
                                const tz = e.target.value;
                                setUserTimeZone(tz);
                                if (user) {
                                    setDoc(doc(db, "users", user.uid), { timeZone: tz }, { merge: true });
                                }
                            }}
                            className="timezone-select"
                        >
                            {Intl.supportedValuesOf('timeZone').map(tz => (
                                <option key={tz} value={tz}>{tz}</option>
                            ))}
                        </select>
                        <div className="timezone-select-arrow">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="6 9 12 15 18 9"></polyline>
                            </svg>
                        </div>
                    </motion.div>
                    
                    <motion.button 
                        onClick={toggleTheme} 
                        title={isDark ? 'Light Mode' : 'Dark Mode'}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.92 }}
                        animate={{ rotate: isDark ? 360 : 0 }}
                        transition={{ type: "spring", stiffness: 200, damping: 10 }}
                        className={`theme-toggle-btn ${isDark ? 'is-dark' : 'is-light'}`}
                    >
                        <span style={{ fontSize: '1.2rem', display: 'block', lineHeight: 1 }}>
                            {isDark ? '☀️' : '🌙'}
                        </span>
                    </motion.button>
                </div>
            </div>

            {/* Goal Countdown */}
            {userGoal && userGoal.targetDate && (() => {
                const diff = Math.ceil((new Date(userGoal.targetDate) - new Date()) / 86400000);
                if (diff <= 0) return null;
                const goalLabel = (GOALS_MAP[userGoal.exam] || userGoal.exam);
                return (
                    <motion.div 
                        initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}
                        whileHover={{ scale: 1.02 }}
                        style={{ 
                            marginBottom: '20px', 
                            padding: '14px 24px', 
                            borderRadius: '20px', 
                            background: 'linear-gradient(135deg, rgba(155,89,182,0.12) 0%, rgba(52,152,219,0.06) 100%)', 
                            border: '1.5px solid rgba(155,89,182,0.25)', 
                            boxShadow: '0 4px 20px rgba(155,89,182,0.08), inset 0 1px 1px rgba(255,255,255,0.05)',
                            backdropFilter: 'blur(10px)',
                            WebkitBackdropFilter: 'blur(10px)',
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center', 
                            gap: '12px',
                            cursor: 'pointer',
                            transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}
                    >
                        <span style={{ fontSize: '1.4rem', filter: 'drop-shadow(0 0 6px rgba(155,89,182,0.4))' }}>🎯</span>
                        <span style={{ fontWeight: '955', color: 'var(--text-primary)', fontSize: '0.98rem', letterSpacing: '0.2px' }}>
                            {goalLabel} {uiLang === 'en' ? `in ${diff} days` : `${goalLabel} まで あと ${diff} 日`}
                        </span>
                    </motion.div>
                );
            })()}

            {/* What's New Modal */}
            <WhatsNewModal uiLang={uiLang} />

            {/* Streak Recovery Modal */}
            {showStreakRecovery && !streakRecoveryClaimed && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', zIndex: 10001, padding: '40px 20px', overflowY: 'auto' }}
                    onClick={() => setShowStreakRecovery(false)}>
                    <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                        style={{ background: 'var(--bg-color)', borderRadius: '28px', padding: '35px 25px', maxWidth: '400px', width: '100%', textAlign: 'center', boxShadow: '0 25px 50px rgba(0,0,0,0.5)', border: '2px solid rgba(243,156,18,0.3)', margin: '0 auto' }}
                        onClick={e => e.stopPropagation()}>
                        <div style={{ fontSize: '3.5em', marginBottom: '10px' }}>🔥</div>
                        <h2 style={{ margin: '0 0 8px', fontSize: '1.3em', fontWeight: '900', color: 'var(--text-primary)' }}>
                            {uiLang === 'en' ? 'Streak Lost!' : 'ストリークが途切れた！'}
                        </h2>
                        <p style={{ margin: '0 0 20px', color: 'var(--text-muted)', fontSize: '0.9em', lineHeight: 1.5 }}>
                            {uiLang === 'en' ? 'Your streak was broken. Restore it for 500G?' : 'ストリークが切れてしまいました。500Gで復元しますか？'}
                        </p>
                        <button onClick={handleStreakRecovery} disabled={(coins || 0) < 500}
                            style={{ background: (coins || 0) >= 500 ? 'linear-gradient(135deg, #f39c12, #e67e22)' : 'var(--card-border)', color: '#fff', border: 'none', padding: '16px 30px', borderRadius: '20px', fontSize: '1.1em', fontWeight: '900', cursor: (coins || 0) >= 500 ? 'pointer' : 'default', width: '100%', boxShadow: '0 8px 20px rgba(243,156,18,0.3)', marginBottom: '10px' }}>
                            🔄 {uiLang === 'en' ? 'Restore Streak (500G)' : 'ストリーク復元 (500G)'}
                        </button>
                        {(coins || 0) < 500 && (
                            <p style={{ margin: 0, fontSize: '0.8em', color: '#e74c3c', fontWeight: '700' }}>
                                {uiLang === 'en' ? `Not enough coins (${coins || 0}/500G)` : `コイン不足 (${coins || 0}/500G)`}
                            </p>
                        )}
                        <button onClick={() => setShowStreakRecovery(false)}
                            style={{ marginTop: '8px', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontWeight: '700', fontSize: '0.85em' }}>
                            {uiLang === 'en' ? 'No thanks' : 'いいえ、結構です'}
                        </button>
                    </motion.div>
                </div>
            )}

            {/* Quick Review Flashcard Modal */}
            {showQuickReview && qrPool.length > 0 && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', zIndex: 10005, padding: '40px 20px', overflowY: 'auto' }}
                    onClick={() => { setShowQuickReview(false); setQrIndex(0); setQrFlipped(false); }}>
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                        onClick={e => e.stopPropagation()}
                        style={{ background: 'var(--bg-color)', borderRadius: '28px', padding: '30px 25px', maxWidth: '420px', width: '100%', textAlign: 'center', boxShadow: '0 25px 50px rgba(0,0,0,0.5)', border: '2px solid var(--card-border)', margin: '0 auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                            <span style={{ fontWeight: '800', color: 'var(--text-muted)', fontSize: '0.85em' }}>🃏 {qrIndex + 1}/{qrPool.length}</span>
                            <button onClick={() => { setShowQuickReview(false); setQrIndex(0); setQrFlipped(false); }}
                                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontWeight: '900', fontSize: '1.1em' }}>✕</button>
                        </div>
                        <div onClick={() => setQrFlipped(!qrFlipped)}
                            style={{ minHeight: '160px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '30px 20px', borderRadius: '20px', background: qrFlipped ? 'linear-gradient(135deg, rgba(46,204,113,0.08), rgba(39,174,96,0.04))' : 'var(--card-bg)', border: '2px solid ' + (qrFlipped ? 'rgba(46,204,113,0.3)' : 'var(--card-border)'), cursor: 'pointer', transition: 'all 0.3s' }}>
                            <span style={{ fontSize: qrFlipped ? '1.2em' : '1.8em', fontWeight: '900', color: 'var(--text-primary)', wordBreak: 'break-word' }}>
                                {qrFlipped
                                    ? (qrPool[qrIndex]?.en || qrPool[qrIndex]?.english || qrPool[qrIndex]?.correct || '...')
                                    : (qrPool[qrIndex]?.jp || qrPool[qrIndex]?.question || qrPool[qrIndex]?.id || '...')}
                            </span>
                        </div>
                        <p style={{ margin: '10px 0 15px', fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: '700' }}>
                            {uiLang === 'en' ? 'Tap card to flip' : 'カードをタップしてめくる'}
                        </p>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button onClick={() => { if (qrIndex > 0) { setQrIndex(qrIndex - 1); setQrFlipped(false); } }}
                                disabled={qrIndex === 0}
                                style={{ flex: 1, padding: '14px', borderRadius: '16px', border: 'none', background: qrIndex === 0 ? 'var(--card-border)' : 'var(--card-bg)', color: 'var(--text-primary)', fontWeight: '900', cursor: qrIndex === 0 ? 'default' : 'pointer', fontSize: '1em' }}>
                                ←
                            </button>
                            <button onClick={() => { if (qrIndex < qrPool.length - 1) { setQrIndex(qrIndex + 1); setQrFlipped(false); } else { setShowQuickReview(false); setQrIndex(0); setQrFlipped(false); } }}
                                style={{ flex: 1, padding: '14px', borderRadius: '16px', border: 'none', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', color: '#fff', fontWeight: '900', cursor: 'pointer', fontSize: '1em' }}>
                                {qrIndex === qrPool.length - 1 ? '✓' : '→'}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}

            {/* Welcome Back Bonus Modal */}
            {showWelcomeBack && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', zIndex: 10002, padding: '40px 20px', overflowY: 'auto' }}
                    onClick={() => setShowWelcomeBack(false)}>
                    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                        style={{ background: 'var(--bg-color)', borderRadius: '28px', padding: '40px 30px', maxWidth: '400px', width: '100%', textAlign: 'center', boxShadow: '0 25px 50px rgba(0,0,0,0.5)', border: '2px solid rgba(255,215,0,0.3)', margin: '0 auto' }}
                        onClick={e => e.stopPropagation()}>
                        <div style={{ fontSize: '4em', marginBottom: '10px' }}>🎁</div>
                        <h2 style={{ margin: '0 0 8px', fontSize: '1.5em', fontWeight: '900', color: 'var(--text-primary)' }}>
                            {uiLang === 'en' ? 'Welcome Back!' : 'おかえりなさい！'}
                        </h2>
                        <p style={{ margin: '0 0 20px', color: 'var(--text-muted)', fontSize: '0.95em', lineHeight: 1.5 }}>
                            {uiLang === 'en' ? 'We missed you! Here\'s a special gift to celebrate your return.' : 'お久しぶりです！復帰のお祝いに特別なプレゼントです。'}
                        </p>
                        <div style={{ background: 'linear-gradient(135deg, rgba(255,215,0,0.15), rgba(255,165,0,0.1))', border: '2px solid rgba(255,215,0,0.3)', borderRadius: '20px', padding: '20px', marginBottom: '20px' }}>
                            <span style={{ fontSize: '2.5em', fontWeight: '900', color: '#FFD700' }}>🪙 1,000G</span>
                        </div>
                        <button onClick={claimWelcomeBack} disabled={welcomeBackClaimed}
                            style={{ background: 'linear-gradient(135deg, #FFD700, #FFA500)', color: '#1a1a2e', border: 'none', padding: '16px 40px', borderRadius: '20px', fontSize: '1.1em', fontWeight: '900', cursor: 'pointer', width: '100%', boxShadow: '0 8px 20px rgba(255,215,0,0.3)' }}>
                            🎁 {uiLang === 'en' ? 'Claim 1,000 Coins!' : '1,000コインを受け取る！'}
                        </button>
                    </motion.div>
                </div>
            )}

            
            
            {/* ============================================================ */}
            {/* NEW MASTER DESIGN: 2-COLUMN PREMIUM RESPONSIVE GRID LAYOUT */}
            {/* ============================================================ */}
            <div className="dashboard-main-grid">
                
                {/* --- LEFT COLUMN: CORE PROGRESS & METRICS HUB --- */}
                <div className="dashboard-left-col">
                    {/* Companion & Daily Bonus Quests */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '15px 0 35px 0' }}>
                
                {/* Shiba Feeding Interface (Temporarily Disabled for Pets Feature)
                {(inventory?.snacks > 0 || inventory?.premiumJerky > 0) && (
                    <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                        {inventory?.snacks > 0 && (
                            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => handleFeed('snack')} style={{ background: 'var(--card-bg)', border: '2px solid orange', borderRadius: '20px', padding: '8px 15px', color: 'orange', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                🦴 あげる ({inventory.snacks})
                            </motion.button>
                        )}
                        {inventory?.premiumJerky > 0 && (
                            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => handleFeed('jerky')} style={{ background: 'var(--card-bg)', border: '2px solid #e74c3c', borderRadius: '20px', padding: '8px 15px', color: '#e74c3c', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                🍖 高級ジャーキー ({inventory.premiumJerky})
                            </motion.button>
                        )}
                    </div>
                )}
                */}

                <div style={{ position: 'relative', width:'250px', height:'250px', borderRadius:'50%', background: questData.bg, display:'flex', justifyContent:'center', alignItems:'center', boxShadow:'inset 0 0 20px rgba(0,0,0,0.05), 0 10px 30px rgba(0,0,0,0.1)', transition:'background 1s ease' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 10, cursor: 'pointer', borderRadius:'50%' }} onClick={handlePetEagle} title={uiLang === 'en' ? 'Pet the eagle!' : 'イーグルをなでる！'} />
                    <AnimatePresence>
                        {particles.map(p => (
                            <motion.div 
                                key={p.id}
                                initial={{ opacity: 1, y: 0, x: 0, scale: 0.5 }}
                                animate={{ opacity: 0, y: p.y, x: p.x, scale: 1.5 }}
                                transition={{ duration: 1 }}
                                style={{ position: 'absolute', top: '20px', left: '50%', fontSize: '1.5em', zIndex: 10, pointerEvents: 'none', transform: 'translateX(-50%)' }}
                            >
                                💖
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    {hasEpicEquipped && <div className="epic-aura"></div>}
                    <BabyEagle companion={equippedCompanion} equippedAccessories={equippedAccessories} size="large" isPetting={isPetting} mood={questData.mood} />
                </div>

                <motion.div 
                    initial={{ scale: 0.7, opacity: 0, y: 15 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    key={questData.content?.props?.children || 'quest'}
                    className="speech-bubble" 
                    style={{ marginTop: '30px', background: 'var(--panel-bg)', padding: '20px 30px', borderRadius: '30px', border: '3px solid var(--card-border)', color: 'var(--text-secondary)', boxShadow:'var(--shadow-md)', textAlign:'center', minWidth:'280px', maxWidth:'400px' }}
                >
                    {questData.content} 
                    <div style={{ fontSize: '0.7em', color: 'var(--primary)', marginTop: '12px', opacity: 0.8, fontWeight:'bold' }}>
                        [{intimacyInfo.title} LV.{intimacyInfo.level}]
                    </div>
                </motion.div>
                
                <button 
                    className={`btn-base ${closetOpen ? 'btn-danger' : 'btn-primary'}`} 
                    onClick={() => setClosetOpen(!closetOpen)} 
                    style={{ marginTop: '20px', borderRadius: '30px', padding: '10px 20px', fontSize: '0.9em' }}
                >
                    {closetOpen ? 'クローゼットを閉じる ✖' : 'クローゼットを開く 👕'}
                </button>

                <AnimatePresence>
                    {closetOpen && (
                        <motion.div initial={{opacity: 0, height: 0}} animate={{opacity: 1, height: 'auto'}} exit={{opacity: 0, height: 0}} style={{ overflow: 'hidden', width: '100%', maxWidth: '400px' }}>
                            <div style={{ background: 'var(--panel-bg)', padding: '20px', borderRadius: '20px', marginTop: '15px', border: '2px dashed var(--primary)', textAlign: 'center' }}>
                                
                                {/* Shop Wallet Header (Idea 1) */}
                                {shopMode === 'shop' && (
                                    <div style={{ background: 'linear-gradient(135deg, #1abc9c, #16a085)', borderRadius: '20px', padding: '15px 25px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 4px 15px rgba(22, 160, 133, 0.4)' }}>
                                        <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '1.2em', textShadow: '0 1px 2px rgba(0,0,0,0.2)' }}>
                                            {uiLang === 'en' ? 'Pet EXP' : '現在の育成ポイント'}
                                        </div>
                                        <div style={{ fontSize: '1.8em', fontWeight: '900', color: '#fff', textShadow: '0 2px 4px rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            ✨ {xp?.toLocaleString()} <span style={{fontSize: '0.6em', opacity: 0.8}}>XP</span>
                                        </div>
                                    </div>
                                )}
                                <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '15px' }}>
                                    <button className={`btn-base ${shopMode === 'closet' ? 'btn-success' : 'btn-outline'}`} onClick={() => setShopMode('closet')} style={{padding: '8px 20px', fontSize: '0.9em', borderRadius: '20px'}}>👗 マイ・クローゼット</button>
                                    <button className={`btn-base ${shopMode === 'shop' ? 'btn-warning' : 'btn-outline'}`} onClick={() => setShopMode('shop')} style={{padding: '8px 20px', fontSize: '0.9em', borderRadius: '20px'}}>🛒 ショップ</button>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'center', gap: '5px', marginBottom: '15px', flexWrap: 'wrap' }}>
                                    <button className={`btn-base ${shopTab === 'companions' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setShopTab('companions')} style={{padding: '5px 10px', fontSize: '0.85em'}}>🦅 相棒の姿</button>
                                    <button className="btn-base btn-outline" disabled style={{padding: '5px 10px', fontSize: '0.85em', opacity: 0.5, cursor: 'not-allowed'}}>👕 アクセサリー(準備中)</button>
                                    <button className="btn-base btn-outline" disabled style={{padding: '5px 10px', fontSize: '0.85em', opacity: 0.5, cursor: 'not-allowed'}}>✨ オーラ(準備中)</button>
                                    <button className="btn-base btn-outline" disabled style={{padding: '5px 10px', fontSize: '0.85em', opacity: 0.5, cursor: 'not-allowed'}}>🎨 テーマ(準備中)</button>
                                    <button className={`btn-base ${shopTab === 'audio' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setShopTab('audio')} style={{padding: '5px 10px', fontSize: '0.85em'}}>🎵 効果音（SE）</button>
                                </div>
                                
                                <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
                                    {shopTab === 'companions' && (
                                        <>
                                            {['baby', 'teen', 'eagle'].map(formId => {
                                                const isUnlocked = unlockedCompanions.includes(formId);
                                                const isEquipped = equippedCompanion === formId;
                                                const formNames = { baby: 'ベビーイーグル', teen: 'ティーンイーグル', eagle: 'イーグル' };
                                                const reqInfo = formId === 'baby' ? '最初から解放' : `${EVOLUTION_THRESHOLDS[formId].toLocaleString()} XP`;
                                                
                                                return (
                                                    <div key={formId} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
                                                        <button onClick={() => {
                                                            if (isUnlocked) {
                                                                setEquippedCompanion(formId);
                                                                if (user) setDoc(doc(db, "users", user.uid), { equippedCompanion: formId }, { merge: true });
                                                            }
                                                        }} className={`closet-slot`} style={{ background: isEquipped ? 'var(--warning)' : 'var(--card-bg)', borderRadius: '15px', padding: '10px', cursor: isUnlocked ? 'pointer' : 'not-allowed', opacity: isUnlocked ? 1 : 0.4, transition: 'all 0.2s', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: '90px', minHeight: '90px', overflow: 'hidden' }} title={`${formNames[formId]}`}>
                                                            <div style={{ transform: 'scale(0.8) translateY(-10px)', filter: isUnlocked ? 'none' : 'brightness(0)', pointerEvents: 'none' }}>
                                                                <BabyEagle companion={formId} size="standard" mood="idle" equippedAccessories={isEquipped ? equippedAccessories : {}} />
                                                            </div>
                                                            {isEquipped && <span style={{ position: 'absolute', bottom: '-8px', right: '-8px', background: '#fff', borderRadius: '50%', width: '20px', height: '20px', fontSize: '0.4em', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000', fontWeight: 'bold', zIndex: 10 }}>✔</span>}
                                                        </button>
                                                        {!isUnlocked && (<div style={{ fontSize: '0.7em', fontWeight: 'bold', color: 'var(--text-muted)' }}>🔒 {reqInfo}</div>)}
                                                        {isUnlocked && (<div style={{ fontSize: '0.8em', fontWeight: 'bold', color: isEquipped ? 'var(--warning)' : 'var(--text-primary)' }}>{formNames[formId]}</div>)}
                                                    </div>
                                                );
                                            })}
                                            {PREMIUM_COMPANIONS.map(comp => {
                                                if (comp.adminOnly && !isAdmin) return null;

                                                const isUnlocked = unlockedCompanions.includes(comp.id);
                                                const isEquipped = equippedCompanion === comp.id;
                                                const canAfford = isAdmin || coins >= comp.price;
                                                
                                                if (shopMode === 'closet' && !isUnlocked) return null;
                                                if (shopMode === 'shop' && isUnlocked) return null;

                                                return (
                                                    <div key={comp.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
                                                        <button onClick={() => {
                                                            if (isUnlocked) {
                                                                setEquippedCompanion(comp.id);
                                                                if (comp.id === 'haruka') {
                                                                    localStorage.setItem('harukaVoiceEnabled', 'true');
                                                                }
                                                                if (user) setDoc(doc(db, "users", user.uid), { equippedCompanion: comp.id }, { merge: true });
                                                            } else {
                                                                handleBuy(comp, 'companion');
                                                            }
                                                        }} className={`closet-slot rarity-${comp.rarity || 'epic'}`} style={{ background: isEquipped ? 'var(--warning)' : 'var(--card-bg)', borderRadius: '15px', padding: '10px', cursor: isUnlocked ? 'pointer' : (canAfford ? 'pointer' : 'not-allowed'), opacity: isUnlocked ? 1 : (canAfford ? 0.8 : 0.4), transition: 'all 0.2s', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: '90px', minHeight: '90px', overflow: 'hidden', border: !isUnlocked && canAfford ? '2px dashed #FFD700' : '' }} title={`${comp.name}\n${comp.description}`}>
                                                            <div style={{ transform: 'scale(0.8) translateY(-10px)', filter: isUnlocked ? 'none' : 'brightness(0) opacity(0.3)', pointerEvents: 'none' }}>
                                                                <BabyEagle companion={comp.id} size="standard" mood="idle" equippedAccessories={isEquipped ? equippedAccessories : {}} />
                                                            </div>
                                                            {!isUnlocked && <span style={{ position: 'absolute', bottom: '-2px', right: '-2px', fontSize: '1.2em', textShadow: '0 0 5px rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🔒</span>}
                                                            {isEquipped && <span style={{ position: 'absolute', bottom: '-8px', right: '-8px', background: '#fff', borderRadius: '50%', width: '20px', height: '20px', fontSize: '0.4em', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000', fontWeight: 'bold', zIndex: 10 }}>✔</span>}
                                                        </button>
                                                        {!isUnlocked && (<div style={{ fontSize: '0.8em', fontWeight: '900', color: canAfford ? '#FFD700' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>💰 {isAdmin ? 0 : comp.price} G</div>)}
                                                        {isUnlocked && (<div style={{ fontSize: '0.8em', fontWeight: 'bold', color: isEquipped ? 'var(--warning)' : 'var(--text-primary)' }}>{comp.name}</div>)}
                                                    </div>
                                                );
                                            })}
                                        </>
                                    )}

                                    {shopTab === 'accessories' && ACCESSORIES.filter(a => !['aura', 'companion'].includes(a.category) && (shopMode === 'closet' ? unlockedAccessories.includes(a.id) : !unlockedAccessories.includes(a.id))).map(acc => {
                                        const isUnlocked = unlockedAccessories.includes(acc.id);
                                        const isEquipped = equippedAccessories && equippedAccessories[acc.category] === acc.id;
                                        const canAfford = isAdmin || xp >= acc.price;
                                        return (
                                            <div key={acc.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
                                                <button onClick={() => isUnlocked ? handleEquip(acc, 'accessory') : handleBuy(acc, 'accessory')} className={`closet-slot rarity-${acc.rarity || 'normal'}`} style={{ background: isEquipped ? 'var(--primary)' : 'var(--card-bg)', borderRadius: '15px', padding: '15px', cursor: isUnlocked ? 'pointer' : (canAfford ? 'pointer' : 'not-allowed'), opacity: isUnlocked ? 1 : (canAfford ? 0.8 : 0.4), transition: 'all 0.2s', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: '70px', minHeight: '70px', border: !isUnlocked && canAfford ? '2px dashed #FFD700' : '' }} title={`${acc.name}\n${acc.description || ''}`}>
                                                    <BabyEagle equippedAccessories={[acc.id]} size="icon" style={!isUnlocked ? { filter: 'brightness(0) opacity(0.3)' } : {}} />
                                                    {!isUnlocked && <span style={{ position: 'absolute', bottom: '-2px', right: '-2px', fontSize: '1.2em', textShadow: '0 0 5px rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🔒</span>}
                                                    {isEquipped && <span style={{ position: 'absolute', bottom: '-8px', right: '-8px', background: 'var(--warning)', borderRadius: '50%', width: '20px', height: '20px', fontSize: '0.4em', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>✔</span>}
                                                </button>
                                                {!isUnlocked && (<div style={{ fontSize: '0.8em', fontWeight: '900', color: canAfford ? '#FFD700' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>💰 {isAdmin ? 0 : acc.price} G</div>)}
                                            </div>
                                        );
                                    })}

                                    {shopTab === 'auras' && ACCESSORIES.filter(a => ['aura', 'companion'].includes(a.category) && (shopMode === 'closet' ? unlockedAccessories.includes(a.id) : !unlockedAccessories.includes(a.id))).map(acc => {
                                        const isUnlocked = unlockedAccessories.includes(acc.id);
                                        const isEquipped = equippedAccessories && equippedAccessories[acc.category] === acc.id;
                                        const canAfford = isAdmin || xp >= acc.price;
                                        return (
                                            <div key={acc.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
                                                <button onClick={() => isUnlocked ? handleEquip(acc, 'accessory') : handleBuy(acc, 'accessory')} className={`closet-slot rarity-${acc.rarity || 'normal'}`} style={{ background: isEquipped ? 'var(--warning)' : 'var(--card-bg)', borderRadius: '15px', padding: '15px', cursor: isUnlocked ? 'pointer' : (canAfford ? 'pointer' : 'not-allowed'), opacity: isUnlocked ? 1 : (canAfford ? 0.8 : 0.4), transition: 'all 0.2s', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: '70px', minHeight: '70px', border: !isUnlocked && canAfford ? '2px dashed #FFD700' : '' }} title={`${acc.name}`}>
                                                    <span style={{fontSize: '2.5em', filter: !isUnlocked ? 'brightness(0) opacity(0.3)' : 'none'}}>{acc.emoji}</span>
                                                    {!isUnlocked && <span style={{ position: 'absolute', bottom: '-2px', right: '-2px', fontSize: '1.2em', textShadow: '0 0 5px rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🔒</span>}
                                                    {isEquipped && <span style={{ position: 'absolute', bottom: '-8px', right: '-8px', background: '#fff', borderRadius: '50%', width: '20px', height: '20px', fontSize: '0.4em', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000' }}>✔</span>}
                                                </button>
                                                {!isUnlocked && (<div style={{ fontSize: '0.8em', fontWeight: '900', color: canAfford ? '#FFD700' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>💰 {isAdmin ? 0 : acc.price} G</div>)}
                                            </div>
                                        );
                                    })}

                                    {shopTab === 'themes' && THEMES.filter(theme => shopMode === 'closet' ? unlockedThemes.includes(theme.id) : !unlockedThemes.includes(theme.id)).map(theme => {
                                        const isUnlocked = unlockedThemes.includes(theme.id);
                                        const isEquipped = equippedTheme === theme.id;
                                        const canAfford = isAdmin || coins >= theme.price;
                                        return (
                                            <div key={theme.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', width: '100px' }}>
                                                <button onClick={() => isUnlocked ? handleEquip(theme, 'theme') : handleBuy(theme, 'theme')} className={`closet-slot rarity-${theme.rarity || 'normal'}`} style={{ background: isEquipped ? 'var(--success)' : 'var(--card-bg)', borderRadius: '15px', padding: '10px', width: '100%', cursor: isUnlocked ? 'pointer' : (canAfford ? 'pointer' : 'not-allowed'), opacity: isUnlocked ? 1 : (canAfford ? 0.8 : 0.4), transition: 'all 0.2s', position: 'relative', border: !isUnlocked && canAfford ? '2px dashed #FFD700' : '' }} title={theme.name}>
                                                    <span style={{fontSize: '2em', display: 'block'}}>{theme.emoji}</span>
                                                    <span style={{fontSize: '0.7em', fontWeight: 'bold'}}>{theme.name}</span>
                                                    {isEquipped && <span style={{ position: 'absolute', top: '-5px', right: '-5px', background: '#fff', borderRadius: '50%', width: '20px', height: '20px', fontSize: '0.4em', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000' }}>✔</span>}
                                                </button>
                                                {!isUnlocked && (<div style={{ fontSize: '0.8em', fontWeight: '900', color: canAfford ? '#FFD700' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>💰 {isAdmin ? 0 : theme.price} G</div>)}
                                            </div>
                                        );
                                    })}

                                    {shopTab === 'audio' && AUDIO_PACKS.filter(pack => shopMode === 'closet' ? unlockedAudio.includes(pack.id) : !unlockedAudio.includes(pack.id)).map(pack => {
                                        const isUnlocked = unlockedAudio.includes(pack.id);
                                        const isEquipped = equippedAudio === pack.id;
                                        const canAfford = isAdmin || coins >= pack.price;
                                        return (
                                            <div key={pack.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', width: '100px' }}>
                                                <div style={{ position: 'relative', width: '100%' }}>
                                                    <button onClick={() => isUnlocked ? handleEquip(pack, 'audio') : handleBuy(pack, 'audio')} className={`closet-slot rarity-${pack.rarity || 'normal'}`} style={{ background: isEquipped ? 'var(--info)' : 'var(--card-bg)', borderRadius: '15px', padding: '10px', width: '100%', cursor: isUnlocked ? 'pointer' : (canAfford ? 'pointer' : 'not-allowed'), opacity: isUnlocked ? 1 : (canAfford ? 0.8 : 0.4), transition: 'all 0.2s', position: 'relative', border: !isUnlocked && canAfford ? '2px dashed #FFD700' : '' }} title={pack.name}>
                                                        <span style={{fontSize: '2em', display: 'block'}}>{pack.emoji}</span>
                                                        <span style={{fontSize: '0.7em', fontWeight: 'bold'}}>{pack.name}</span>
                                                        {isEquipped && <span style={{ position: 'absolute', top: '-5px', right: '-5px', background: '#fff', borderRadius: '50%', width: '20px', height: '20px', fontSize: '0.4em', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000' }}>✔</span>}
                                                    </button>
                                                    <button onClick={(e) => { e.stopPropagation(); playEquippedSound(pack.id, 0); }} style={{ position: 'absolute', bottom: '-8px', left: '-8px', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '50%', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '1.2em', boxShadow: '0 2px 5px rgba(0,0,0,0.3)', zIndex: 10 }} title="試聴する">▶</button>
                                                </div>
                                                {!isUnlocked && (<div style={{ fontSize: '0.8em', fontWeight: '900', color: canAfford ? '#FFD700' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>💰 {isAdmin ? 0 : pack.price} G</div>)}
                                            </div>
                                        );
                                    })}
                                </div>
                                {unlockedAccessories.length === 0 && (
                                    <p style={{ fontSize: '0.85em', color: 'var(--text-muted)', marginTop: '15px', fontWeight: 'bold' }}>
                                        {uiLang === 'en' ? 'Answer questions to find treasure chests!' : 'クイズに正解して宝箱を見つけよう！'}
                                    </p>
                                )}
                                
                                {/* Shop Footer Ad */}
                                {!isPremium && (
                                <div style={{ marginTop: '20px', borderTop: '2px dashed var(--card-border)', paddingTop: '15px' }}>
                                    <p style={{ fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: 'bold', margin: '0 0 10px 0' }}>Advertisement</p>
                                    <div style={{ transform: 'scale(0.9)', transformOrigin: 'top center' }}><GoogleAd /></div>
                                </div>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
                
                <div className="rank-badge-card" style={{ marginTop: '30px' }}>
                    <div style={{ fontSize: '3em', margin: '0' }}>{rankInfo.emoji}</div>
                    <div className="rank-title">{rankInfo.title}</div>
                    <div style={{ width: '80%', margin: '15px auto', height: '24px', backgroundColor: 'var(--card-border, #e0e0e0)', borderRadius: '12px', overflow: 'hidden', border: '2px solid var(--card-border)', boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.1)' }}>
                        <div style={{ width: `${xpProgress}%`, height: '100%', background: 'linear-gradient(90deg, #3498db, #9b59b6)', borderRadius: '10px', transition: 'width 0.8s cubic-bezier(0.25, 0.8, 0.25, 1)', boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.4)' }}></div>
                    </div>
                    <div className="rank-text" style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <div style={{display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.2em'}}>
                            {uiLang === 'en' ? 'Total:' : '累計:'} <span style={{color: '#9b59b6', fontWeight: '900', textShadow: '0 1px 2px rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', gap: '6px'}}>✨ {targetRankXp} EXP</span>
                        </div>
                        {rankInfo.nextThreshold < 999999 && (
                            <span style={{display: 'block', marginTop: '5px', fontSize: '0.9em', opacity: 0.8}}>
                                {uiLang === 'en' ? `Next rank badge in ${rankInfo.nextThreshold - targetRankXp} EXP` : `次のランク獲得まで残り ${rankInfo.nextThreshold - targetRankXp} EXP`}
                            </span>
                        )}
                    </div>
                    
                    {/* Dual Currency Wallet Badge */}
                    <div style={{ marginTop: '25px', display: 'flex', justifyContent: 'center' }}>
                        <div style={{ background: 'var(--card-bg)', padding: '15px 35px', borderRadius: '35px', boxShadow: '0 8px 25px rgba(0,0,0,0.08)', border: '3px solid var(--card-border)', display: 'flex', alignItems: 'center', gap: '25px' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center' }}>
                                <span style={{ fontWeight: '800', color: 'var(--text-muted)', fontSize: '0.85em', textTransform: 'uppercase', letterSpacing: '1px' }}>{uiLang === 'en' ? 'Pet EXP' : '育成XP'}</span>
                                <span style={{ fontSize: '1.7em', fontWeight: '900', color: '#1abc9c', display: 'flex', alignItems: 'center', gap: '6px', textShadow: '0 1px 1px rgba(0,0,0,0.1)' }}>
                                    ✨ {xp?.toLocaleString()} <span style={{fontSize: '0.6em', opacity: 0.8}}>XP</span>
                                </span>
                            </div>
                            <div style={{ width: '2px', height: '40px', background: 'var(--card-border)', opacity: 0.6 }}></div>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center' }}>
                                <span style={{ fontWeight: '800', color: 'var(--text-muted)', fontSize: '0.85em', textTransform: 'uppercase', letterSpacing: '2px' }}>G</span>
                                <span style={{ fontSize: '1.7em', fontWeight: '900', color: '#f39c12', display: 'flex', alignItems: 'center', gap: '6px', textShadow: '0 1px 1px rgba(0,0,0,0.1)' }}>
                                    💰 {coins?.toLocaleString()} <span style={{fontSize: '0.6em', opacity: 0.8}}>G</span>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

                    {/* Social Proof Counter */}
            {activeTodayCount && (
                <motion.div 
                    whileHover={{ scale: 1.03 }}
                    className="active-today-pill"
                >
                    <span className="active-today-dot" />
                    <span style={{ fontSize: '0.88em', fontWeight: '800', color: 'var(--text-secondary)', letterSpacing: '0.2px' }}>
                        {activeTodayCount} {uiLang === 'en' ? 'learners active today' : '人が今日学習中'}
                    </span>
                </motion.div>
            )}

            
                    
                    {/* Today's Progress Widget */}
            <motion.div 
                {...progressTiltHandlers}
                style={{ 
                    transform: `perspective(1000px) rotateX(${progressTilt.x}deg) rotateY(${progressTilt.y}deg)`,
                    transition: progressTilt.x === 0 && progressTilt.y === 0 ? 'transform 0.5s ease-out' : 'transform 0.05s ease-out',
                    transformStyle: 'preserve-3d'
                }}
                className="progress-widget"
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <span style={{ fontSize: '0.9em', fontWeight: '900', color: 'var(--text-primary)' }}>
                        {uiLang === 'en' ? '⚡ Today\'s Progress' : '⚡ 今日の進捗'}
                    </span>
                    <span style={{ fontSize: '0.85em', fontWeight: '800', color: (dailyXp || 0) >= 100 ? '#2ecc71' : 'var(--text-muted)' }}>
                        {dailyXp || 0} / 100 XP
                    </span>
                </div>
                <div className="progress-widget-bar">
                    <div style={{
                        width: `${Math.min(((dailyXp || 0) / 100) * 100, 100)}%`,
                        height: '100%',
                        background: (dailyXp || 0) >= 100
                            ? 'linear-gradient(90deg, #2ecc71, #27ae60)'
                            : 'linear-gradient(90deg, #3498db, #9b59b6)',
                        borderRadius: '5px',
                        transition: 'width 0.8s cubic-bezier(0.25, 0.8, 0.25, 1)'
                    }} />
                </div>
                {(dailyXp || 0) >= 100 && (
                    <p style={{ margin: '8px 0 0', fontSize: '0.8em', fontWeight: '800', color: '#2ecc71', textAlign: 'center' }}>
                        🎉 {uiLang === 'en' ? 'Daily goal reached!' : '今日の目標達成！'}
                    </p>
                )}
            </motion.div>

            
                    
                    {/* Double Counter */}
            <div className="stat-counter-grid">
                <motion.div 
                    {...streakTiltHandlers}
                    style={{ 
                        transform: `perspective(1000px) rotateX(${streakTilt.x}deg) rotateY(${streakTilt.y}deg)`,
                        transition: streakTilt.x === 0 && streakTilt.y === 0 ? 'transform 0.5s ease-out' : 'transform 0.05s ease-out',
                        transformStyle: 'preserve-3d'
                    }}
                    className="stat-counter-card streak" 
                    data-bg-emoji="🔥"
                >
                    <span className="stat-counter-label">{uiLang === 'en' ? 'Current Streak' : '🔥 連続学習'}</span>
                    <span className="stat-counter-value streak-color">{currentStudyStreak} <span className="stat-counter-unit">{uiLang === 'en' ? 'Days' : '日'}</span></span>
                </motion.div>
                <motion.div 
                    {...totalTiltHandlers}
                    style={{ 
                        transform: `perspective(1000px) rotateX(${totalTilt.x}deg) rotateY(${totalTilt.y}deg)`,
                        transition: totalTilt.x === 0 && totalTilt.y === 0 ? 'transform 0.5s ease-out' : 'transform 0.05s ease-out',
                        transformStyle: 'preserve-3d'
                    }}
                    className="stat-counter-card total" 
                    data-bg-emoji="👑"
                >
                    <span className="stat-counter-label">{uiLang === 'en' ? 'Total Study Days' : '👑 累計学習'}</span>
                    <span className="stat-counter-value total-color">{totalStudyDays} <span className="stat-counter-unit">{uiLang === 'en' ? 'Days' : '日'}</span></span>
                </motion.div>
            </div>

            {/* XP Level Badge */}
            {(() => {
                const txp = totalXp || 0;
                const levels = [
                    { min: 0, rank: '🥚 Beginner', color: '#95a5a6' },
                    { min: 500, rank: '🐣 Learner', color: '#2ecc71' },
                    { min: 2000, rank: '🐥 Intermediate', color: '#3498db' },
                    { min: 5000, rank: '🦉 Advanced', color: '#9b59b6' },
                    { min: 10000, rank: '🦅 Expert', color: '#e67e22' },
                    { min: 20000, rank: '👑 Master', color: '#FFD700' }
                ];
                let current = levels[0];
                let next = levels[1];
                for (let i = levels.length - 1; i >= 0; i--) {
                    if (txp >= levels[i].min) { current = levels[i]; next = levels[i + 1] || null; break; }
                }
                const lv = Math.floor(txp / 100) + 1;
                const pctToNext = next ? Math.min(((txp - current.min) / (next.min - current.min)) * 100, 100) : 100;
                return (
                    <div style={{ marginBottom: '25px', padding: '18px 20px', borderRadius: '20px', background: 'var(--panel-bg)', border: `2px solid ${current.color}33` }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                            <span style={{ fontSize: '0.95em', fontWeight: '900', color: 'var(--text-primary)' }}>
                                {current.rank}
                            </span>
                            <span style={{ fontSize: '1.2em', fontWeight: '900', color: current.color }}>
                                Lv.{lv}
                            </span>
                        </div>
                        <div style={{ width: '100%', height: '8px', background: 'var(--card-border)', borderRadius: '4px', overflow: 'hidden' }}>
                            <div style={{ width: `${pctToNext}%`, height: '100%', background: `linear-gradient(90deg, ${current.color}, ${current.color}99)`, borderRadius: '4px', transition: 'width 0.8s ease' }} />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '5px' }}>
                            <span style={{ fontSize: '0.75em', fontWeight: '700', color: 'var(--text-muted)' }}>{txp.toLocaleString()} XP</span>
                            {next && <span style={{ fontSize: '0.75em', fontWeight: '700', color: 'var(--text-muted)' }}>{uiLang === 'en' ? 'Next' : '次'}: {next.rank} ({next.min.toLocaleString()} XP)</span>}
                        </div>
                    </div>
                );
            })()}

            {/* Frictionless Share Buttons */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '35px' }}>
                <button 
                    onClick={() => handleTwitterShare()}
                    title={uiLang === 'en' ? 'Share on X' : 'X でシェア'}
                    style={{ background: '#1DA1F2', color: '#fff', border: 'none', borderRadius: '50%', width: '45px', height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 10px rgba(29,161,242,0.3)', transition: 'transform 0.2s' }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: '20px', height: '20px', fill: 'currentColor' }}><g><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.008 5.964H5.078z"></path></g></svg>
                </button>
                <button 
                    onClick={() => handleLinkedInShare()}
                    title={uiLang === 'en' ? 'Share on LinkedIn' : 'LinkedIn でシェア'}
                    style={{ background: '#0A66C2', color: '#fff', border: 'none', borderRadius: '50%', width: '45px', height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 10px rgba(10,102,194,0.3)', transition: 'transform 0.2s' }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: '18px', height: '18px', fill: 'currentColor' }}><g><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path></g></svg>
                </button>
                <button 
                    onClick={() => handleNativeShare()}
                    title={uiLang === 'en' ? 'Share via Native' : 'ネイティブシェア'}
                    style={{ background: '#34495E', color: '#fff', border: 'none', borderRadius: '50%', width: '45px', height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 10px rgba(52,73,94,0.3)', transition: 'transform 0.2s' }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: '20px', height: '20px', fill: 'currentColor', stroke: 'currentColor', strokeWidth: 1 }}><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"></path></svg>
                </button>
            </div>

            {/* Referral Link UI */}
            <div style={{ marginBottom: '30px', padding: '25px', borderRadius: '24px', background: 'linear-gradient(135deg, rgba(0,118,255,0.06), rgba(155,89,182,0.06))', border: '2px solid var(--card-border)', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
                <p style={{ margin: '0 0 8px', fontWeight: '900', fontSize: '1.2rem', color: 'var(--text-primary)' }}>
                    👥 {uiLang === 'en' ? 'Invite Friends & Get Free Eagle PRO! ✨' : '👥 お友だち招待キャンペーン！✨'}
                </p>
                <p style={{ margin: '0 0 18px', fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: '1.5', fontWeight: '700' }}>
                    {uiLang === 'en' 
                        ? '🎉 You get +100G & 7 Days Free Eagle PRO! | Your friend gets +50G & 3 Days Free Eagle PRO! ⚡' 
                        : '🎉 紹介するあなた：コイン +100G ＆ 7日間無料PRO体験 ⚡\n紹介されるお友達：コイン +50G ＆ 3日間無料PRO体験 🎁'}
                </p>
                <div
                    onClick={() => {
                        navigator.clipboard.writeText('https://soya-eagle-online.com/?ref=' + (user?.uid || ''));
                        alert(uiLang === 'en' ? '✅ Referral link copied!' : '✅ 紹介リンクをコピーしました！');
                    }}
                    style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 18px', borderRadius: '16px', background: 'var(--input-bg)', border: '1px solid var(--card-border)', cursor: 'pointer', marginBottom: '16px', transition: 'background 0.2s' }}
                >
                    <span style={{ flex: 1, fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontFamily: 'monospace' }}>
                        soya-eagle-online.com/?ref={user?.uid?.slice(0, 8)}...
                    </span>
                    <span style={{ background: 'var(--primary)', color: '#fff', padding: '6px 14px', borderRadius: '10px', fontWeight: '800', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>
                        📋 {uiLang === 'en' ? 'Copy Link' : 'リンクをコピー'}
                    </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                    <button
                        onClick={() => {
                            const refUrl = `https://soya-eagle-online.com/?ref=${user?.uid || ''}`;
                            const msg = uiLang === 'en'
                                ? `Unlock ultimate features on Soya Project Eagle! Use my link to sign up and instantly get a 50G bonus AND 3 days of Eagle PRO (Unlimited AI & Mock Exams) for FREE! 🎁✨\n👉 ${refUrl}`
                                : `日本語や英語を学べるゲーム感覚アプリ「Project Eagle」を始めてみない？今ならこの招待URLから登録するだけで、無料コイン50Gと【3日間のEagle PRO（AI機能・スピーキング・本格模擬試験）無料体験】がもらえるよ！🎁✨\n👉 ${refUrl}`;
                            const lineUrl = `https://line.me/R/share?text=${encodeURIComponent(msg)}`;
                            openUrl(lineUrl);
                        }}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            padding: '12px 14px',
                            borderRadius: '16px',
                            border: 'none',
                            background: '#06C755',
                            color: '#fff',
                            fontWeight: '800',
                            fontSize: '0.85rem',
                            cursor: 'pointer',
                            boxShadow: '0 4px 12px rgba(6,199,85,0.25)',
                            transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 6px 16px rgba(6,199,85,0.35)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(6,199,85,0.25)';
                        }}
                    >
                        <svg viewBox="0 0 24 24" style={{ width: '16px', height: '16px', fill: 'currentColor' }}>
                            <path d="M24 10.304c0-5.369-5.383-9.738-12-9.738-6.616 0-12 4.369-12 9.738 0 4.814 4.269 8.846 10.036 9.564.391.084.922.258 1.057.592.12.301.079.77.038 1.074l-.162 1.026c-.05.301-.235 1.185 1.009.646 1.243-.538 6.705-3.948 9.143-6.759 2.507-2.61 2.879-4.887 2.879-6.141z"/>
                        </svg>
                        {uiLang === 'en' ? 'Send on LINE' : 'LINEで送る'}
                    </button>
                    
                    <button
                        onClick={() => {
                            const refUrl = `https://soya-eagle-online.com/?ref=${user?.uid || ''}`;
                            const msg = uiLang === 'en'
                                ? `Unlock ultimate features on Soya Project Eagle! Use my link to sign up and instantly get a 50G bonus AND 3 days of Eagle PRO (Unlimited AI & Mock Exams) for FREE! 🎁✨\n👉 ${refUrl}`
                                : `日本語や英語を学べるゲーム感覚アプリ「Project Eagle」を始めてみない？今ならこの招待URLから登録するだけで、無料コイン50Gと【3日間のEagle PRO（AI機能・スピーキング・本格模擬試験）無料体験】がもらえるよ！🎁✨\n👉 ${refUrl}`;
                            navigator.clipboard.writeText(msg);
                            alert(uiLang === 'en' ? '✅ Custom invite message copied!' : '✅ 招待用メッセージをコピーしました！');
                        }}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            padding: '12px 14px',
                            borderRadius: '16px',
                            border: 'none',
                            background: 'linear-gradient(135deg, #8E44AD, #9B59B6)',
                            color: '#fff',
                            fontWeight: '800',
                            fontSize: '0.85rem',
                            cursor: 'pointer',
                            boxShadow: '0 4px 12px rgba(155,89,182,0.25)',
                            transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 6px 16px rgba(155,89,182,0.35)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(155,89,182,0.25)';
                        }}
                    >
                        <span>💬</span>
                        {uiLang === 'en' ? 'Copy Message' : '招待文をコピー'}
                    </button>
                </div>

                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '700' }}>
                    🎁 {uiLang === 'en' ? 'Referrer: +100G & 7d PRO | Friend: +50G & 3d PRO' : '紹介者: +100G＆7日PRO / 友達: +50G＆3日PRO'}
                </p>
            </div>

            {/* Phase 3: Gamified Referral Milestones */}
            <div className="milestones-container" style={{ marginBottom: '30px' }}>
                <div className="milestones-title">
                    <span>🏆</span>
                    {uiLang === 'en' ? 'Referral Milestones & Exclusive Rewards' : 'お友だち紹介マイルストーン報酬'}
                </div>
                
                <div className="milestones-track-wrapper">
                    <div className="milestones-bg-line"></div>
                    <div className="milestones-fill-line" style={{ width: `${Math.min((referralCount / 10) * 100, 100)}%` }}></div>
                    
                    <div className="milestone-nodes-container">
                        {[
                            { id: 'milestone_1', count: 1, left: '10%', label: '1人', reward: '+100G & ストリークフリーズx1', code: 'milestone_1' },
                            { id: 'milestone_3', count: 3, left: '30%', label: '3人', reward: 'プレミアム相棒「顔文字」', code: 'milestone_3' },
                            { id: 'milestone_5', count: 5, left: '50%', label: '5人', reward: '伝説の相棒「スマイリー」', code: 'milestone_5' },
                            { id: 'milestone_10', count: 10, left: '100%', label: '10人', reward: '伝説のオーラ「黄金のオーラ」', code: 'milestone_10' }
                        ].map((m) => {
                            const isClaimed = claimedReferralMilestones.includes(m.code);
                            const isUnlocked = referralCount >= m.count;
                            const isClaimable = isUnlocked && !isClaimed;
                            
                            let nodeClass = '';
                            if (isClaimed) nodeClass = 'claimed';
                            else if (isClaimable) nodeClass = 'claimable';
                            else if (isUnlocked) nodeClass = 'unlocked';
                            
                            const getChestEmoji = () => {
                                if (isClaimed) return '🔓';
                                if (isClaimable) return '🎁';
                                return '🔒';
                            };
                            
                            return (
                                <div
                                    key={m.id}
                                    className={`milestone-node ${nodeClass}`}
                                    style={{ left: m.left }}
                                    onClick={() => isClaimable && handleClaimMilestone(m.code)}
                                >
                                    <div className="milestone-node-info">
                                        {m.reward}
                                    </div>
                                    <div className="milestone-chest-container">
                                        <span className="milestone-chest">
                                            {getChestEmoji()}
                                        </span>
                                    </div>
                                    <span className="milestone-node-label">
                                        {m.label} {isClaimed ? '(獲得済)' : ''}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
                
                <p style={{ margin: '20px 0 0', fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', fontWeight: '800' }}>
                    {uiLang === 'en' 
                        ? `Current Referrals: ${referralCount} | Click active glowing chests to claim your rewards!`
                        : `現在の紹介数: ${referralCount}人 | 光る宝箱をタップして豪華プレミアム報酬をゲット！`}
                </p>
            </div>

            {/* Phase 3: SNS Card Simulator */}
            <div className="sns-simulator-container" style={{ marginBottom: '30px' }}>
                <div className="sns-simulator-header">
                    <div className="sns-simulator-title">
                        <span>📸</span>
                        {uiLang === 'en' ? 'Your Social Media Showcase Card' : 'SNS自慢カードシミュレータ'}
                    </div>
                    <span style={{ fontSize: '0.8rem', background: 'rgba(0,118,255,0.1)', color: 'var(--primary)', padding: '4px 10px', borderRadius: '10px', fontWeight: '900' }}>
                        LIVE PREVIEW
                    </span>
                </div>
                
                <div className="mock-sns-card-wrapper">
                    <div className="mock-sns-card">
                        <div className="mock-sns-header">
                            <div className="mock-sns-avatar-wrapper">
                                <BabyEagle companion="shiba" size="icon" equippedAccessories={{}} />
                            </div>
                            <div className="mock-sns-userinfo">
                                <div className="mock-sns-name">
                                    {displayName}
                                    <span style={{ color: 'var(--primary)', fontSize: '0.9rem' }}>⚡</span>
                                </div>
                                <div className="mock-sns-username">
                                    @{displayName.toLowerCase().replace(/\s+/g, '') || 'eagle_learner'}
                                </div>
                            </div>
                            <span className="mock-sns-badge" style={{ background: prof.color }}>
                                {prof.rank}
                            </span>
                        </div>
                        
                        <div className="mock-sns-body">
                            <div className="mock-sns-companion-showcase">
                                <span className="mock-sns-companion-emoji">
                                    <BabyEagle companion={equippedCompanion} equippedAccessories={equippedAccessories} size="large" />
                                </span>
                            </div>
                            
                            <div className="mock-sns-stats-grid">
                                <div className="mock-sns-stat-box">
                                    <div className="mock-sns-stat-val" style={{ color: prof.color }}>
                                        {rankInfo.title || 'Novice'}
                                    </div>
                                    <div className="mock-sns-stat-lbl">
                                        {uiLang === 'en' ? 'RANK' : '学習者ランク'}
                                    </div>
                                </div>
                                <div className="mock-sns-stat-box">
                                    <div className="mock-sns-stat-val" style={{ color: '#f39c12' }}>
                                        {totalStudyDays}日
                                    </div>
                                    <div className="mock-sns-stat-lbl">
                                        {uiLang === 'en' ? 'STUDY DAYS' : '総学習日数'}
                                    </div>
                                </div>
                                <div className="mock-sns-stat-box">
                                    <div className="mock-sns-stat-val" style={{ color: '#2ecc71' }}>
                                        {masteredWords.length}語
                                    </div>
                                    <div className="mock-sns-stat-lbl">
                                        {uiLang === 'en' ? 'MASTERED' : 'マスター単語数'}
                                    </div>
                                </div>
                                <div className="mock-sns-stat-box">
                                    <div className="mock-sns-stat-val" style={{ color: '#9b59b6' }}>
                                        {totalXp !== undefined ? totalXp : xp} G
                                    </div>
                                    <div className="mock-sns-stat-lbl">
                                        {uiLang === 'en' ? 'RANK XP' : '獲得XPゴールド'}
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="mock-sns-footer">
                            <span>Project Eagle Official App</span>
                            <div className="mock-sns-actions">
                                <div className="mock-sns-action">🔁 12</div>
                                <div className="mock-sns-action">❤️ 84</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <button
                    onClick={() => {
                        const refUrl = `https://soya-eagle-online.com/?ref=${user?.uid || ''}`;
                        const shareText = uiLang === 'en'
                            ? `🔥 Level ${rankInfo.level} Learner on Project Eagle! I've mastered ${masteredWords.length} words and studied for ${totalStudyDays} days. Join me and learn Japanese like a game! Get a 50G bonus now 🎁\n👉 ${refUrl}`
                            : `🔥 Project Eagleでレベル${rankInfo.level}に到達！これまで${masteredWords.length}個の単語をマスターし、${totalStudyDays}日間学習しました。ゲーム感覚で日本語（JLPT）対策ができる神アプリ！ここから登録すると50Gもらえるよ！🎁\n👉 ${refUrl}`;
                        const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;
                        openUrl(xUrl);
                    }}
                    className="mock-sns-btn-share"
                >
                    <span>𝕏</span>
                    {uiLang === 'en' ? 'Share This Card on Twitter' : 'この自慢カードを𝕏に投稿してアピール！'}
                </button>
            </div>

            {/* AI Recommended Weak Quests Card (Task 185) */}
            <motion.div 
                {...aiQuestTiltHandlers}
                style={{
                    marginBottom: '24px', padding: '24px', borderRadius: '24px',
                    background: 'linear-gradient(135deg, rgba(231,76,60,0.08) 0%, rgba(20,20,35,0.7) 100%)',
                    border: '1px solid rgba(231,76,60,0.25)', backdropFilter: 'blur(20px)',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                    transform: `perspective(1000px) rotateX(${aiQuestTilt.x}deg) rotateY(${aiQuestTilt.y}deg)`,
                    transition: aiQuestTilt.x === 0 && aiQuestTilt.y === 0 ? 'transform 0.5s ease-out' : 'transform 0.05s ease-out',
                    transformStyle: 'preserve-3d'
                }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: '950', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        🤖 AI分析：パーソナル弱点修復クエスト
                    </h3>
                    <span style={{ fontSize: '0.7rem', color: '#ff79c6', fontWeight: 'bold', background: 'rgba(255,255,255,0.06)', padding: '3px 10px', borderRadius: '12px' }}>
                        REALTIME
                    </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {aiWeakQuests.map(q => {
                        let diffColor = '#2ecc71';
                        if (q.difficulty === 'EXPERT') diffColor = '#ff5555';
                        else if (q.difficulty === 'HARD') diffColor = '#ffb86c';

                        return (
                            <div key={q.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.03)', padding: '12px 16px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.04)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <span style={{ fontSize: '1.5rem' }}>{q.icon}</span>
                                    <div style={{ textAlign: 'left' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <h4 style={{ margin: 0, fontSize: '0.85rem', fontWeight: '800', color: '#fff' }}>{q.name}</h4>
                                            <motion.span 
                                                animate={{ y: [0, -3, 0] }}
                                                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut", delay: q.id * 0.2 }}
                                                style={{ fontSize: '0.65rem', fontWeight: '900', color: diffColor, background: `rgba(${diffColor === '#ff5555' ? '255,85,85' : diffColor === '#ffb86c' ? '255,184,108' : '46,204,113'}, 0.15)`, padding: '2px 6px', borderRadius: '6px', border: `1px solid ${diffColor}`, display: 'inline-block' }}
                                            >
                                                {q.difficulty}
                                            </motion.span>
                                        </div>
                                        <p style={{ margin: '2px 0 0 0', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{q.desc}</p>
                                    </div>
                                </div>
                                <span style={{ fontSize: '0.8rem', fontWeight: '900', color: '#f1c40f', background: 'rgba(241,196,15,0.1)', padding: '4px 10px', borderRadius: '12px' }}>
                                    {q.reward}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </motion.div>

            {/* Focus Timer */}
            <FocusTimer uiLang={uiLang} />

            {/* Quick Review Button */}
            {masteredWords && masteredWords.length >= 5 && (
                <button onClick={() => { setShowQuickReview(true); setQrIndex(0); setQrFlipped(false); }}
                    style={{ width: '100%', padding: '16px', borderRadius: '20px', border: '2px solid rgba(155,89,182,0.3)', background: 'linear-gradient(135deg, rgba(155,89,182,0.08), rgba(52,152,219,0.05))', color: 'var(--text-primary)', fontWeight: '900', fontSize: '1em', cursor: 'pointer', marginBottom: '20px', transition: 'all 0.2s' }}>
                    🃏 {uiLang === 'en' ? `Quick Review (${Math.min(masteredWords.length, 20)} cards)` : `クイックレビュー (${Math.min(masteredWords.length, 20)}枚)`}
                </button>
            )}

            {/* Weekly Quests */}
            <WeeklyQuests />

            {/* Weekly Summary Banner (Monday only) */}
            <WeeklySummaryBanner uiLang={uiLang} />

            {/* Daily Word Puzzle */}
            <DailyWordPuzzle uiLang={uiLang} />



            {/* Learning Path Roadmap */}
            <LearningPathRoadmap uiLang={uiLang} />

            {/* Achievement Wall */}
            <AchievementWall uiLang={uiLang} />

            {/* Study Heatmap */}
            <StudyHeatmap uiLang={uiLang} />

            {/* Course Progress Rings */}
            <CourseProgressRings uiLang={uiLang} />

            {/* Feedback Button */}
            <FeedbackButton uiLang={uiLang} />

            {/* Data Export */}
            <button onClick={() => {
                const rows = [['ID', 'Japanese', 'English', 'Interval', 'Category'].join(',')];
                (masteredWords || []).forEach(w => {
                    rows.push([w.id || '', (w.jp || w.question || '').replace(/,/g, ' '), (w.en || w.english || w.correct || '').replace(/,/g, ' '), w.interval || 0, w.category || ''].join(','));
                });
                const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
                const link = document.createElement('a');
                link.download = `eagle_data_${new Date().toISOString().split('T')[0]}.csv`;
                link.href = URL.createObjectURL(blob);
                link.click();
            }}
                style={{ width: '100%', padding: '14px', borderRadius: '18px', border: '2px solid var(--card-border)', background: 'var(--panel-bg)', color: 'var(--text-primary)', fontWeight: '800', fontSize: '0.95em', cursor: 'pointer', marginBottom: '20px' }}>
                📥 {uiLang === 'en' ? `Export Study Data (${(masteredWords || []).length} words)` : `学習データをダウンロード (${(masteredWords || []).length}語)`}
            </button>

            {/* Friend Challenge */}
            <FriendChallenge uiLang={uiLang} />





            {/* 🌸 Today's Positive Phrase Widget */}
            {(() => {
                const allPhrases = [...pos_jp_affirmations, ...pos_jp_sos, ...pos_jp_boundaries, ...pos_jp_relaxed, ...pos_jp_gratitude, ...pos_jp_encourage, ...pos_jp_workplace].filter(q => q.type === 'phrase');
                const today = new Date();
                const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
                const dailyPhrase = allPhrases[seed % allPhrases.length];
                if (!dailyPhrase) return null;
                return (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                        style={{
                            marginBottom: '40px', padding: '35px',
                            background: 'linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 50%, #fffde7 100%)',
                            borderRadius: '30px', border: '2px solid rgba(129, 199, 132, 0.3)',
                            boxShadow: '0 10px 30px rgba(76, 175, 80, 0.1)',
                            textAlign: 'center', position: 'relative', overflow: 'hidden'
                        }}
                    >
                        <div style={{ position: 'absolute', top: '-30px', right: '-20px', fontSize: '8em', opacity: 0.06, pointerEvents: 'none', transform: 'rotate(15deg)' }}>🌸</div>
                        <p style={{ fontSize: '0.85em', fontWeight: '900', color: '#66bb6a', letterSpacing: '2px', margin: '0 0 15px 0', textTransform: 'uppercase' }}>
                            🌸 TODAY'S POSITIVE PHRASE
                        </p>
                        <h3 style={{ fontSize: '2.2em', fontWeight: '900', color: '#2e7d32', margin: '0 0 10px 0', lineHeight: '1.4' }}>
                            {dailyPhrase.kanji[0]}
                        </h3>
                        <p style={{ fontSize: '1em', color: '#558b2f', fontWeight: '700', margin: '0 0 8px 0' }}>
                            {dailyPhrase.hiragana[0]}
                        </p>
                        <p style={{ fontSize: '1em', color: '#7cb342', fontWeight: '600', margin: '0 0 20px 0', fontStyle: 'italic' }}>
                            {Array.isArray(dailyPhrase.english) ? dailyPhrase.english[0] : dailyPhrase.english}
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                            <button
                                onClick={() => {
                                    const audio = new Audio(`/audio/positive/${dailyPhrase.id}.mp3`);
                                    audio.playbackRate = 0.85;
                                    audio.play().catch(() => {});
                                }}
                                style={{
                                    background: 'linear-gradient(135deg, #1abc9c, #16a085)', color: '#fff',
                                    border: 'none', borderRadius: '25px', padding: '12px 25px',
                                    fontWeight: '900', fontSize: '1em', cursor: 'pointer',
                                    boxShadow: '0 4px 15px rgba(26, 188, 156, 0.3)',
                                    display: 'flex', alignItems: 'center', gap: '8px'
                                }}
                            >
                                🔊 発音を聞く
                            </button>
                            <button
                                onClick={() => navigate('/app/quiz')}
                                style={{
                                    background: 'linear-gradient(135deg, #66bb6a, #43a047)', color: '#fff',
                                    border: 'none', borderRadius: '25px', padding: '12px 25px',
                                    fontWeight: '900', fontSize: '1em', cursor: 'pointer',
                                    boxShadow: '0 4px 15px rgba(76, 175, 80, 0.3)',
                                    display: 'flex', alignItems: 'center', gap: '8px'
                                }}
                            >
                                ✨ コースを始める →
                            </button>
                        </div>
                    </motion.div>
                );
            })()}

            
                    
                    {/* AI Mentor Nudge Bar */}
            <MentorNudgeBar uiLang={uiLang} />
            <StreakFreezeAlert uiLang={uiLang} />

            
                    
                    {/* In-Feed Advertisement */}
            {!isPremium && (
            <div style={{ marginBottom: '40px', background: 'var(--panel-bg)', padding: '20px', borderRadius: '30px', border: '1px solid var(--card-border)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <p style={{ fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: 'bold', margin: '0 0 10px 0', textTransform: 'uppercase' }}>Advertisement</p>
                <div style={{ width: '100%', overflow: 'hidden' }}><GoogleAd /></div>
            </div>
            )}

            
                    
                    {/* Audible Affiliate Banner */}
            {!isPremium && (
                <motion.div
                    whileHover={{ scale: 1.015, y: -2 }}
                    whileTap={{ scale: 0.985 }}
                    onClick={() => openUrl('https://amzn.to/4tqtQhV')}
                    style={{
                        display: 'flex', alignItems: 'center', gap: '18px', marginBottom: '30px',
                        padding: '22px 28px', borderRadius: '24px', cursor: 'pointer',
                        background: 'linear-gradient(135deg, rgba(255,153,0,0.08) 0%, rgba(255,200,50,0.03) 100%)',
                        border: '1.5px solid rgba(255,153,0,0.25)', 
                        boxShadow: '0 8px 30px rgba(255,153,0,0.05), inset 0 1px 1px rgba(255,255,255,0.05)',
                        backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
                        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)', flexWrap: 'wrap'
                    }}
                >
                    <span style={{ fontSize: '2.5rem', flexShrink: 0, filter: 'drop-shadow(0 0 8px rgba(255,153,0,0.3))' }}>🎧</span>
                    <div style={{ flex: 1, minWidth: '180px' }}>
                        <p style={{ margin: 0, fontWeight: '950', fontSize: '1.05rem', color: 'var(--text-primary)', letterSpacing: '-0.2px' }}>
                            {uiLang === 'en' ? 'Level Up Your Listening Skills' : '通勤中もリスニング力UP 🎧'}
                        </p>
                        <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: '#FF9900', fontWeight: '800' }}>
                            {uiLang === 'en' ? 'Try Audible free for 30 days!' : 'Audible 30日間無料体験 → 語学学習に最適！'}
                        </p>
                    </div>
                    <motion.span 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        style={{ background: '#FF9900', color: '#fff', fontWeight: '900', padding: '10px 22px', borderRadius: '16px', fontSize: '0.9rem', flexShrink: 0, boxShadow: '0 6px 18px rgba(255,153,0,0.35)', border: '1.5px solid rgba(255,255,255,0.1)' }}
                    >
                        {uiLang === 'en' ? 'Free Trial →' : '無料体験 →'}
                    </motion.span>
                </motion.div>
            )}
                </div>

                
                {/* --- RIGHT COLUMN: PRACTICE COURSES & ACADEMIES HUB --- */}
                <div className="dashboard-right-col">
                    {/* Weekly Quest Progress Nudge (top of dashboard) */}
            {(() => {
                const wqProgress = Math.min(typeof weeklyStudyDays === 'number' ? weeklyStudyDays : 0, 7);
                const nextTier = wqProgress < 3 ? { days: 3, label: '📦 Bronze', emoji: '📦' } : wqProgress < 5 ? { days: 5, label: '🧰 Silver', emoji: '🧰' } : wqProgress < 7 ? { days: 7, label: '👑 Gold', emoji: '👑' } : null;
                if (!nextTier) return null;
                const remaining = nextTier.days - wqProgress;
                return (
                    <motion.div 
                        whileHover={{ scale: 1.015, y: -1 }}
                        className="weekly-chest-nudge-card"
                    >
                        <span style={{ fontSize: '1.4rem', display: 'flex', alignItems: 'center' }}>{nextTier.emoji}</span>
                        <span style={{ flex: 1, fontSize: '0.88em', fontWeight: '800', color: 'var(--text-secondary)', lineHeight: 1.3 }}>
                            {uiLang === 'en' ? `${remaining} more day${remaining > 1 ? 's' : ''} to unlock ${nextTier.label} chest!` : `あと${remaining}日で${nextTier.label}チェスト解放！`}
                        </span>
                        <span className="weekly-chest-progress-badge">
                            {wqProgress}/7
                        </span>
                    </motion.div>
                );
            })()}

            
                    
                    {/* 🎌 Kana Academy (かななぞり書き＆書き順トレーニング) */}
            {course === 'japanese_kana' && (
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                        marginBottom: '25px',
                        padding: '28px',
                        borderRadius: '28px',
                        background: 'linear-gradient(135deg, rgba(16, 20, 38, 0.75) 0%, rgba(20, 24, 46, 0.65) 100%)',
                        border: '2px solid rgba(255, 255, 255, 0.08)',
                        backdropFilter: 'blur(16px)',
                        boxShadow: '0 12px 35px rgba(0, 0, 0, 0.4)',
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '16px' }}>
                        <span style={{ fontSize: '1.8rem' }}>🎌</span>
                        <div>
                            <h3 style={{ margin: 0, fontSize: '1.35em', fontWeight: '950', background: 'linear-gradient(45deg, #00FF87, #00E5FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                {uiLang === 'en' ? 'Kana Academy (Stroke Order Training)' : 'かなアカデミー (書き順・なぞり書き練習)'}
                            </h3>
                            <p style={{ margin: '4px 0 0 0', fontSize: '0.85em', color: 'var(--text-muted)', fontWeight: '700' }}>
                                {uiLang === 'en' ? 'Master Hiragana and Katakana using our interactive canvas brush tracer!' : 'インタラクティブななぞり書きキャンバスで、ひらがな・カタカナの美しい書き順をマスターしましょう！'}
                            </p>
                        </div>
                    </div>

                    <div style={{ marginTop: '20px' }}>
                        <div 
                            style={{
                                background: 'rgba(255, 255, 255, 0.02)',
                                border: '1px solid rgba(255, 255, 255, 0.05)',
                                borderRadius: '20px',
                                padding: '24px',
                                cursor: 'pointer',
                                transition: 'all 0.25s ease',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '20px',
                                justifyContent: 'space-between',
                                flexWrap: 'wrap'
                            }}
                            className="academy-card"
                            onClick={() => setShowKanaStroke(true)}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1, minWidth: '260px' }}>
                                <span style={{ fontSize: '2.5rem' }}>🖌️</span>
                                <div>
                                    <h4 style={{ margin: '0 0 4px 0', fontSize: '1.1em', fontWeight: '900', color: '#00e5ff' }}>
                                        Interactive Kana Stroke Trainer Pro
                                    </h4>
                                    <p style={{ margin: 0, fontSize: '0.85em', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                                        {uiLang === 'en' 
                                            ? 'Launch the trainer to practice Hiragana and Katakana stroke order and balance using a traditional 50-sound grid.' 
                                            : 'なぞり書きトレーナーを起動して、50音順の美しいグリッドからひらがな・カタカナの書き順とバランスを練習しましょう！'}
                                    </p>
                                </div>
                            </div>
                            <button className="btn-base btn-primary" style={{ padding: '12px 24px', borderRadius: '16px', background: 'linear-gradient(135deg, #00FF87, #00E5FF)', border: 'none', color: '#070816', fontWeight: '900', fontSize: '0.9em', whiteSpace: 'nowrap' }}>
                                ✍️ {uiLang === 'en' ? 'Start Drawing' : 'なぞり書き練習を始める'}
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}

            
                    
                    {/* 🌸 Positive Japanese Story Mode Banner */}
            {course === 'positive_japanese' && (
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                        marginBottom: '25px',
                        padding: '28px',
                        borderRadius: '28px',
                        background: 'linear-gradient(135deg, rgba(26, 36, 43, 0.75) 0%, rgba(16, 26, 32, 0.65) 100%)',
                        border: '2px solid rgba(26, 188, 156, 0.2)',
                        backdropFilter: 'blur(16px)',
                        boxShadow: '0 12px 35px rgba(0, 0, 0, 0.4)',
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid rgba(26, 188, 156, 0.1)', paddingBottom: '16px' }}>
                        <span style={{ fontSize: '1.8rem' }}>🌸</span>
                        <div>
                            <h3 style={{ margin: 0, fontSize: '1.35em', fontWeight: '950', background: 'linear-gradient(45deg, #1abc9c, #2ecc71)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                Positive Japanese Story Mode (特別体験版)
                            </h3>
                            <p style={{ margin: '4px 0 0 0', fontSize: '0.85em', color: 'var(--text-muted)', fontWeight: '700' }}>
                                厳しいけれど実は心配性のハルカ部長と一緒に、自分をいたわる前向きな言葉と呼吸法をビジュアルノベル形式で体験しましょう！
                            </p>
                        </div>
                    </div>

                    <div style={{ marginTop: '20px' }}>
                        <div 
                            style={{
                                background: 'rgba(255, 255, 255, 0.02)',
                                border: '1px solid rgba(26, 188, 156, 0.15)',
                                borderRadius: '20px',
                                padding: '24px',
                                cursor: 'pointer',
                                transition: 'all 0.25s ease',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '20px',
                                justifyContent: 'space-between',
                                flexWrap: 'wrap'
                            }}
                            className="academy-card"
                            onClick={() => setShowPositiveStory(true)}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1, minWidth: '260px' }}>
                                <span style={{ fontSize: '2.5rem' }}>👩‍💼</span>
                                <div>
                                    <h4 style={{ margin: '0 0 4px 0', fontSize: '1.1em', fontWeight: '900', color: '#1abc9c' }}>
                                        ハルカ部長のメンタルケア面談 — 疲れすぎのあなたへ
                                    </h4>
                                    <p style={{ margin: 0, fontSize: '0.85em', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                                        仕事でボロボロになったあなたを、ハルカ部長が厳しくも優しく迎え入れます。SOSの出し方、上手な断り方、そしてマインドフルネス深呼吸を実際に練習しましょう！
                                    </p>
                                </div>
                            </div>
                            <button className="btn-base btn-primary" style={{ padding: '12px 24px', borderRadius: '16px', background: 'linear-gradient(135deg, #1abc9c, #2ecc71)', border: 'none', color: '#070816', fontWeight: '900', fontSize: '0.9em', whiteSpace: 'nowrap' }}>
                                🌸 ストーリーを開始する
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* ⛩️ N5 Premium Academy (N5プレミアム特訓センター) */}
            {(course === 'jlpt_n5' || course === 'n5') && (
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                        marginBottom: '25px',
                        padding: '28px',
                        borderRadius: '28px',
                        background: 'linear-gradient(135deg, rgba(16, 20, 38, 0.75) 0%, rgba(20, 24, 46, 0.65) 100%)',
                        border: '2px solid rgba(255, 255, 255, 0.08)',
                        backdropFilter: 'blur(16px)',
                        boxShadow: '0 12px 35px rgba(0, 0, 0, 0.4)',
                    }}
                >
                    <style>{`
                        .academy-grid {
                            display: grid;
                            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
                            gap: 16px;
                            width: 100%;
                            margin-top: 20px;
                        }
                        .academy-card {
                            background: rgba(255, 255, 255, 0.02);
                            border: 1px solid rgba(255, 255, 255, 0.05);
                            border-radius: 20px;
                            padding: 20px;
                            text-align: left;
                            cursor: pointer;
                            transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
                            display: flex;
                            flex-direction: column;
                            justify-content: space-between;
                            min-height: 155px;
                        }
                        .academy-card:hover {
                            transform: translateY(-4px) scale(1.02);
                            background: rgba(255, 255, 255, 0.05);
                            box-shadow: 0 8px 20px rgba(0,0,0,0.3);
                        }
                    `}</style>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '16px' }}>
                        <span style={{ fontSize: '1.8rem' }}>⛩️</span>
                        <div>
                            <h3 style={{ margin: 0, fontSize: '1.35em', fontWeight: '950', background: 'linear-gradient(45deg, #00FF87, #00E5FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                N5 Premium Academy (N5プレミアム特訓センター)
                            </h3>
                            <p style={{ margin: '4px 0 0 0', fontSize: '0.85em', color: 'var(--text-muted)', fontWeight: '700' }}>
                                Play premium gamified mini-activities to master beginner vocabulary, onomatopoeia, mascot petting, particles and writing!
                            </p>
                        </div>
                    </div>

                    <div className="academy-grid">
                        {/* 1. Vocab Match Battle */}
                        <div 
                            className="academy-card" 
                            onClick={() => setShowVocabBattle(true)}
                            style={{ borderLeft: '3.5px solid #00FF87' }}
                        >
                            <div>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>⚔️</div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.98em', fontWeight: '900', color: '#00FF87' }}>Vocab Match Battle</h4>
                                <p style={{ margin: 0, fontSize: '0.78em', color: 'var(--text-muted)', lineHeight: '1.3' }}>True/False N5 daily vocabulary speedrunner.</p>
                            </div>
                            <span style={{ fontSize: '0.75em', fontWeight: '900', color: '#00FF87', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>⚡ Play Game →</span>
                        </div>

                        {/* 2. Onomatopoeia Soundboard */}
                        <div 
                            className="academy-card" 
                            onClick={() => setShowOnomatopoeia(true)}
                            style={{ borderLeft: '3.5px solid #00E5FF' }}
                        >
                            <div>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>🔊</div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.98em', fontWeight: '900', color: '#00E5FF' }}>Onomatopoeia sound</h4>
                                <p style={{ margin: 0, fontSize: '0.78em', color: 'var(--text-muted)', lineHeight: '1.3' }}>Interactive sensory visual board and audio quiz.</p>
                            </div>
                            <span style={{ fontSize: '0.75em', fontWeight: '900', color: '#00E5FF', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>🎵 Open Board →</span>
                        </div>

                        {/* 3. Mascot Companion Playground */}
                        <div 
                            className="academy-card" 
                            onClick={() => setShowMascotPlayground(true)}
                            style={{ borderLeft: '3.5px solid #FF007A' }}
                        >
                            <div>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>🐣</div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.98em', fontWeight: '900', color: '#FF007A' }}>Mascot Playground</h4>
                                <p style={{ margin: 0, fontSize: '0.78em', color: 'var(--text-muted)', lineHeight: '1.3' }}>Feed treats, pet companions, and level up intimacy.</p>
                            </div>
                            <span style={{ fontSize: '0.75em', fontWeight: '900', color: '#FF007A', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>🍼 Pet Shop →</span>
                        </div>

                        {/* 4. Visual Particles Sandbox */}
                        <div 
                            className="academy-card" 
                            onClick={() => setShowParticlesSandbox(true)}
                            style={{ borderLeft: '3.5px solid #f1c40f' }}
                        >
                            <div>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>🧩</div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.98em', fontWeight: '900', color: '#f1c40f' }}>Particles Sandbox</h4>
                                <p style={{ margin: 0, fontSize: '0.78em', color: 'var(--text-muted)', lineHeight: '1.3' }}>Interactive drag-and-drop structural particle puzzle.</p>
                            </div>
                            <span style={{ fontSize: '0.75em', fontWeight: '900', color: '#f1c40f', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>🧩 Solve Puzzle →</span>
                        </div>

                        {/* 5. Interactive Kana Stroke Trainer */}
                        <div 
                            className="academy-card" 
                            onClick={() => setShowKanaStroke(true)}
                            style={{ borderLeft: '3.5px solid #7F00FF' }}
                        >
                            <div>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>🖌️</div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.98em', fontWeight: '900', color: '#7F00FF' }}>Kana Stroke Trainer</h4>
                                <p style={{ margin: 0, fontSize: '0.78em', color: 'var(--text-muted)', lineHeight: '1.3' }}>Canvas-based beautiful brush stroke kana tracer.</p>
                            </div>
                            <span style={{ fontSize: '0.75em', fontWeight: '900', color: '#7F00FF', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>✍️ Start Drawing →</span>
                        </div>

                        {/* 6. Conjugation Speed Trainer */}
                        <div 
                            className="academy-card" 
                            onClick={() => setShowN5Trainer(true)}
                            style={{ borderLeft: '3.5px solid #e84393' }}
                        >
                            <div>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>⚡</div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.98em', fontWeight: '900', color: '#e84393' }}>Conjugation Trainer</h4>
                                <p style={{ margin: 0, fontSize: '0.78em', color: 'var(--text-muted)', lineHeight: '1.3' }}>Flashcard drill for verb te-form, nai-form and dictionary-form.</p>
                            </div>
                            <span style={{ fontSize: '0.75em', fontWeight: '900', color: '#e84393', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>🔥 Train Now →</span>
                        </div>

                        {/* 7. Kanji Morph & Etymology */}
                        <div 
                            className="academy-card" 
                            onClick={() => setShowKanjiMorph(true)}
                            style={{ borderLeft: '3.5px solid #FF6B6B' }}
                        >
                            <div>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>🖼️</div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.98em', fontWeight: '900', color: '#FF6B6B' }}>Kanji Morph & Etymology</h4>
                                <p style={{ margin: 0, fontSize: '0.78em', color: 'var(--text-muted)', lineHeight: '1.3' }}>Interactive visual morphing transitions and etymology matching puzzle.</p>
                            </div>
                            <span style={{ fontSize: '0.75em', fontWeight: '900', color: '#FF6B6B', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>🔥 Solve Puzzle →</span>
                        </div>

                        {/* 8. Pitch Accent & Shadowing */}
                        <div 
                            className="academy-card" 
                            onClick={() => setShowPitchAccent(true)}
                            style={{ borderLeft: '3.5px solid #1DD1A1' }}
                        >
                            <div>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>📈</div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.98em', fontWeight: '900', color: '#1DD1A1' }}>Pitch Accent & Shadowing</h4>
                                <p style={{ margin: 0, fontSize: '0.78em', color: 'var(--text-muted)', lineHeight: '1.3' }}>Waveform visualization and interactive shadowing recorder.</p>
                            </div>
                            <span style={{ fontSize: '0.75em', fontWeight: '900', color: '#1DD1A1', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>🎙️ Shadow Now →</span>
                        </div>

                        {/* 9. Story Mode (ハルカの物語) */}
                        <div 
                            className="academy-card" 
                            onClick={() => setShowAnimeRPG(true)}
                            style={{ borderLeft: '3.5px solid #FF7675' }}
                        >
                            <div>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>🌸</div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.98em', fontWeight: '900', color: '#FF7675' }}>Story Mode (ハルカ物語)</h4>
                                <p style={{ margin: 0, fontSize: '0.78em', color: 'var(--text-muted)', lineHeight: '1.3' }}>ハルカ部長とのフルスクリーンのビジュアルノベルアドベンチャー！選択肢によって分岐し、親密度やお宝カードを獲得しましょう。</p>
                            </div>
                            <span style={{ fontSize: '0.75em', fontWeight: '900', color: '#FF7675', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>🌸 ストーリーを開始する →</span>
                        </div>

                        {/* 10. Zen Garden */}
                        <div 
                            className="academy-card" 
                            onClick={() => setShowZenGarden(true)}
                            style={{ borderLeft: '3.5px solid #FF8DA1' }}
                        >
                            <div>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>🌸</div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.98em', fontWeight: '900', color: '#FF8DA1' }}>Zen Garden</h4>
                                <p style={{ margin: 0, fontSize: '0.78em', color: 'var(--text-muted)', lineHeight: '1.3' }}>Build a relaxing stone garden with synthetic winds and falling sakura.</p>
                            </div>
                            <span style={{ fontSize: '0.75em', fontWeight: '900', color: '#FF8DA1', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>🌸 Tend Garden →</span>
                        </div>

                        {/* 11. Japanese Counter Builder */}
                        <div 
                            className="academy-card" 
                            onClick={() => setShowCounterBuilder(true)}
                            style={{ borderLeft: '3.5px solid #F39C12' }}
                        >
                            <div>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>🔢</div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.98em', fontWeight: '900', color: '#F39C12' }}>Counter Builder</h4>
                                <p style={{ margin: 0, fontSize: '0.78em', color: 'var(--text-muted)', lineHeight: '1.3' }}>Irregular numeric mutation lookup and interactive counters game.</p>
                            </div>
                            <span style={{ fontSize: '0.75em', fontWeight: '900', color: '#F39C12', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>🔢 Count Items →</span>
                        </div>

                        {/* 12. Universal Pitch Accent Lab */}
                        <div 
                            className="academy-card" 
                            onClick={() => setShowPitchAccentLab(true)}
                            style={{ borderLeft: '3.5px solid #00FFCC' }}
                        >
                            <div>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>📈</div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.98em', fontWeight: '900', color: '#00FFCC' }}>Pitch Accent Lab</h4>
                                <p style={{ margin: 0, fontSize: '0.78em', color: 'var(--text-muted)', lineHeight: '1.3' }}>Interactive vector pitch accent visualizer & voice synthesizer.</p>
                            </div>
                            <span style={{ fontSize: '0.75em', fontWeight: '900', color: '#00FFCC', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>📈 View Accents →</span>
                        </div>

                        {/* 13. Ambient Listening Simulator */}
                        <div 
                            className="academy-card" 
                            onClick={() => setShowAmbientListening(true)}
                            style={{ borderLeft: '3.5px solid #9b59b6' }}
                        >
                            <div>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>🎧</div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.98em', fontWeight: '900', color: '#9b59b6' }}>Ambient Listening</h4>
                                <p style={{ margin: 0, fontSize: '0.78em', color: 'var(--text-muted)', lineHeight: '1.3' }}>Mixed environmental noise soundscapes & N5 binaural quizzes.</p>
                            </div>
                            <span style={{ fontSize: '0.75em', fontWeight: '900', color: '#9b59b6', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>🎧 Listen Now →</span>
                        </div>

                        {/* 14. SVG Japan Travel Map Quest */}
                        <div 
                            className="academy-card" 
                            onClick={() => setShowJapanMap(true)}
                            style={{ borderLeft: '3.5px solid #e74c3c' }}
                        >
                            <div>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>🗺️</div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.98em', fontWeight: '900', color: '#e74c3c' }}>Japan Travel Quest</h4>
                                <p style={{ margin: 0, fontSize: '0.78em', color: 'var(--text-muted)', lineHeight: '1.3' }}>Sugoroku railway map connecting regional checkpoints with N5 quizzes.</p>
                            </div>
                            <span style={{ fontSize: '0.75em', fontWeight: '900', color: '#e74c3c', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>🗺️ Travel Map →</span>
                        </div>

                        {/* 15. AI Sentence Correcting Diary */}
                        <div 
                            className="academy-card" 
                            onClick={() => setShowAILinesDiary(true)}
                            style={{ borderLeft: '3.5px solid #f39c12' }}
                        >
                            <div>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>📝</div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.98em', fontWeight: '900', color: '#f39c12' }}>AI Sentence Diary</h4>
                                <p style={{ margin: 0, fontSize: '0.78em', color: 'var(--text-muted)', lineHeight: '1.3' }}>30-day daily writing prompts graded & corrected by AI Teacher.</p>
                            </div>
                            <span style={{ fontSize: '0.75em', fontWeight: '900', color: '#f39c12', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>✍️ Write Diary →</span>
                        </div>
                    </div>
                </motion.div>
            )}

            
                    
                    {/* ⛩️ N4 Premium Academy (N4プレミアム特訓センター) */}
            {(course === 'jlpt_n4' || course === 'n4') && (
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                        marginBottom: '25px',
                        padding: '28px',
                        borderRadius: '28px',
                        background: 'linear-gradient(135deg, rgba(16, 20, 38, 0.75) 0%, rgba(20, 24, 46, 0.65) 100%)',
                        border: '2px solid rgba(255, 255, 255, 0.08)',
                        backdropFilter: 'blur(16px)',
                        boxShadow: '0 12px 35px rgba(0, 0, 0, 0.4)',
                    }}
                >
                    <style>{`
                        .academy-grid {
                            display: grid;
                            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
                            gap: 16px;
                            width: 100%;
                            margin-top: 20px;
                        }
                        .academy-card {
                            background: rgba(255, 255, 255, 0.02);
                            border: 1px solid rgba(255, 255, 255, 0.05);
                            border-radius: 20px;
                            padding: 20px;
                            text-align: left;
                            cursor: pointer;
                            transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
                            display: flex;
                            flex-direction: column;
                            justify-content: space-between;
                            min-height: 155px;
                        }
                        .academy-card:hover {
                            transform: translateY(-4px) scale(1.02);
                            background: rgba(255, 255, 255, 0.05);
                            box-shadow: 0 8px 20px rgba(0,0,0,0.3);
                        }
                    `}</style>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '16px' }}>
                        <span style={{ fontSize: '1.8rem' }}>⛩️</span>
                        <div>
                            <h3 style={{ margin: 0, fontSize: '1.35em', fontWeight: '950', background: 'linear-gradient(45deg, #FF8A00, #FF007A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                N4 Premium Academy (N4プレミアム特訓センター)
                            </h3>
                            <p style={{ margin: '4px 0 0 0', fontSize: '0.85em', color: 'var(--text-muted)', fontWeight: '700' }}>
                                Play premium gamified mini-activities to master intermediate N4 grammar, pitch accent, environment audio and travel quests!
                            </p>
                        </div>
                    </div>

                    <div className="academy-grid">
                        {/* 1. Universal Pitch Accent Lab */}
                        <div 
                            className="academy-card" 
                            onClick={() => setShowPitchAccentLab(true)}
                            style={{ borderLeft: '3.5px solid #00FFCC' }}
                        >
                            <div>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>📈</div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.98em', fontWeight: '900', color: '#00FFCC' }}>Pitch Accent Lab</h4>
                                <p style={{ margin: 0, fontSize: '0.78em', color: 'var(--text-muted)', lineHeight: '1.3' }}>Interactive vector pitch accent visualizer & voice synthesizer for N4.</p>
                            </div>
                            <span style={{ fontSize: '0.75em', fontWeight: '900', color: '#00FFCC', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>📈 View Accents →</span>
                        </div>

                        {/* 2. Ambient Listening Simulator */}
                        <div 
                            className="academy-card" 
                            onClick={() => setShowAmbientListening(true)}
                            style={{ borderLeft: '3.5px solid #9b59b6' }}
                        >
                            <div>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>🎧</div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.98em', fontWeight: '900', color: '#9b59b6' }}>Ambient Listening</h4>
                                <p style={{ margin: 0, fontSize: '0.78em', color: 'var(--text-muted)', lineHeight: '1.3' }}>Mixed environmental noise soundscapes & N4 intermediate listening quizzes.</p>
                            </div>
                            <span style={{ fontSize: '0.75em', fontWeight: '900', color: '#9b59b6', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>🎧 Listen Now →</span>
                        </div>

                        {/* 3. SVG Japan Travel Map Quest */}
                        <div 
                            className="academy-card" 
                            onClick={() => setShowJapanMap(true)}
                            style={{ borderLeft: '3.5px solid #e74c3c' }}
                        >
                            <div>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>🗺️</div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.98em', fontWeight: '900', color: '#e74c3c' }}>Japan Travel Quest</h4>
                                <p style={{ margin: 0, fontSize: '0.78em', color: 'var(--text-muted)', lineHeight: '1.3' }}>Sugoroku railway map connecting regional checkpoints with N4 intermediate quizzes.</p>
                            </div>
                            <span style={{ fontSize: '0.75em', fontWeight: '900', color: '#e74c3c', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>🗺️ Travel Map →</span>
                        </div>
                    </div>
                </motion.div>
            )}

            
                    
                    {/* 🏛️ N3 Premium Academy (N3プレミアム特訓センター) */}
            {(course === 'jlpt_n3' || course === 'n3') && (
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                        marginBottom: '25px',
                        padding: '28px',
                        borderRadius: '28px',
                        background: 'linear-gradient(135deg, rgba(16, 20, 38, 0.75) 0%, rgba(20, 24, 46, 0.65) 100%)',
                        border: '2px solid rgba(255, 255, 255, 0.08)',
                        backdropFilter: 'blur(16px)',
                        boxShadow: '0 12px 35px rgba(0, 0, 0, 0.4)',
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '16px' }}>
                        <span style={{ fontSize: '1.8rem' }}>🏛️</span>
                        <div>
                            <h3 style={{ margin: 0, fontSize: '1.35em', fontWeight: '950', background: 'linear-gradient(45deg, #a855f7, #f43f5e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                N3 Premium Academy (N3プレミアム特訓センター)
                            </h3>
                            <p style={{ margin: '4px 0 0 0', fontSize: '0.85em', color: 'var(--text-muted)', fontWeight: '700' }}>
                                Play premium gamified mini-activities to master intermediate N3 grammar, pitch accent, environment audio and travel quests!
                            </p>
                        </div>
                    </div>

                    <div className="academy-grid">
                        {/* 1. Universal Pitch Accent Lab */}
                        <div 
                            className="academy-card" 
                            onClick={() => setShowPitchAccentLab(true)}
                            style={{ borderLeft: '3.5px solid #00FFCC' }}
                        >
                            <div>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>📈</div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.98em', fontWeight: '900', color: '#00FFCC' }}>Pitch Accent Lab</h4>
                                <p style={{ margin: 0, fontSize: '0.78em', color: 'var(--text-muted)', lineHeight: '1.3' }}>Interactive vector pitch accent visualizer & voice synthesizer for N3.</p>
                            </div>
                            <span style={{ fontSize: '0.75em', fontWeight: '900', color: '#00FFCC', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>📈 View Accents →</span>
                        </div>

                        {/* 2. Ambient Listening Simulator */}
                        <div 
                            className="academy-card" 
                            onClick={() => setShowAmbientListening(true)}
                            style={{ borderLeft: '3.5px solid #9b59b6' }}
                        >
                            <div>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>🎧</div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.98em', fontWeight: '900', color: '#9b59b6' }}>Ambient Listening</h4>
                                <p style={{ margin: 0, fontSize: '0.78em', color: 'var(--text-muted)', lineHeight: '1.3' }}>Mixed environmental noise soundscapes & N3 intermediate listening quizzes.</p>
                            </div>
                            <span style={{ fontSize: '0.75em', fontWeight: '900', color: '#9b59b6', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>🎧 Listen Now →</span>
                        </div>

                        {/* 3. SVG Japan Travel Map Quest */}
                        <div 
                            className="academy-card" 
                            onClick={() => setShowJapanMap(true)}
                            style={{ borderLeft: '3.5px solid #e74c3c' }}
                        >
                            <div>
                                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>🗺️</div>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '0.98em', fontWeight: '900', color: '#e74c3c' }}>Japan Travel Quest</h4>
                                <p style={{ margin: 0, fontSize: '0.78em', color: 'var(--text-muted)', lineHeight: '1.3' }}>Sugoroku railway map connecting regional checkpoints with N3 intermediate quizzes.</p>
                            </div>
                            <span style={{ fontSize: '0.75em', fontWeight: '900', color: '#e74c3c', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>🗺️ Travel Map →</span>
                        </div>
                    </div>
                </motion.div>
            )}

            
                    
                    {course === 'speaking' ? (
                <>
                    <h2 style={{ fontSize: '2.5em', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '30px' }}>🗣️ Japanese Speaking Practice<br/><span style={{fontSize:'0.6em', color:'var(--text-muted)'}}>Profile & Stats</span></h2>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>
                        <div style={{ background: 'var(--panel-bg)', padding: '25px', borderRadius: '25px', border: '3px solid var(--primary)', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
                            <div style={{ fontSize: '0.9em', fontWeight: 'bold', color: 'var(--text-muted)', marginBottom: '10px' }}>Average Profile Score</div>
                            <div style={{ position: 'relative', width: '100px', height: '100px', margin: '0 auto', display:'flex', alignItems:'center', justifyContent:'center' }}>
                                <svg viewBox="0 0 36 36" style={{ width: '100px', height: '100px', position:'absolute', top:0, left:0, transform:'rotate(-90deg)' }}>
                                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="var(--input-bg)" strokeWidth="3" />
                                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="var(--primary)" strokeWidth="3" strokeDasharray={`${speakingStats?.avgScore || 0}, 100`} />
                                </svg>
                                <span style={{ fontSize: '2em', fontWeight: '900', color: 'var(--text-primary)' }}>{Math.round(speakingStats?.avgScore || 0)}</span>
                            </div>
                        </div>

                        <div style={{ background: 'var(--panel-bg)', padding: '25px', borderRadius: '25px', border: '3px solid var(--warning)', textAlign: 'center', boxShadow: 'var(--shadow-sm)', display:'flex', flexDirection:'column', justifyContent:'center' }}>
                            <div style={{ fontSize: '0.9em', fontWeight: 'bold', color: 'var(--text-muted)', marginBottom: '10px' }}>Total Perfect Combos</div>
                            <div style={{ fontSize: '3em', fontWeight: '900', color: 'var(--warning)' }}>🎯 {speakingStats?.maxCombo || 0}</div>
                        </div>

                        <div style={{ background: 'var(--panel-bg)', padding: '25px', borderRadius: '25px', border: '3px solid var(--success)', textAlign: 'center', boxShadow: 'var(--shadow-sm)', display:'flex', flexDirection:'column', justifyContent:'center' }}>
                            <div style={{ fontSize: '0.9em', fontWeight: 'bold', color: 'var(--text-muted)', marginBottom: '10px' }}>Overcome Weak Words</div>
                            <div style={{ fontSize: '3em', fontWeight: '900', color: 'var(--success)' }}>🛡️ {speakingStats?.weakWordsOvercome || 0}</div>
                        </div>

                        <div style={{ background: 'var(--panel-bg)', padding: '25px', borderRadius: '25px', border: '3px solid var(--info)', textAlign: 'center', boxShadow: 'var(--shadow-sm)', display:'flex', flexDirection:'column', justifyContent:'center' }}>
                            <div style={{ fontSize: '0.9em', fontWeight: 'bold', color: 'var(--text-muted)', marginBottom: '10px' }}>Total Speaking Sessions</div>
                            <div style={{ fontSize: '3em', fontWeight: '900', color: 'var(--info)' }}>🎙️ {speakingStats?.totalSessions || 0}</div>
                        </div>
                    </div>
                </>
            ) : course === 'toeic_reading' ? (
                <ToeicDashboard masteredWords={masteredWords} uiLang={uiLang} />
            ) : (
                <>
                    <h2 style={{ fontSize: '2.5em', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '10px' }}>{t('cog_profile')} <span style={{ color: prof.color }}>({prof.rate}%)</span></h2>
                    
                    <p style={{ fontSize: '1.2em', color: 'var(--text-muted)', fontWeight: '800', marginTop: 0, marginBottom: '40px' }}>
                        {t('mastered_lbl')} <strong style={{ color: 'var(--primary)', fontSize: '1.4em' }}>{prof.masteredCount}</strong> / {prof.totalCount} {t('words')}
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', alignItems: 'start' }}>
                        <div style={{ background: 'var(--panel-bg)', padding: '30px', borderRadius: '30px', border: '1px solid rgba(255,255,255,0.05)', boxShadow: 'var(--shadow-md)' }}>
                            {Object.entries(prof.skills).map(([s, v]) => {
                                let icon = '⚡';
                                let label = s.toUpperCase();
                                if (s === 'vocab') { icon = '📕'; label = uiLang === 'en' ? 'Vocabulary & Kanji' : '語彙・漢字'; }
                                else if (s === 'grammar') { icon = '📘'; label = uiLang === 'en' ? 'Grammar & Particles' : '文法・助詞'; }
                                else if (s === 'reading') { icon = '📙'; label = uiLang === 'en' ? 'Reading Comprehension' : '読解力'; }
                                else if (s === 'listening') { icon = '🎙️'; label = uiLang === 'en' ? 'Listening & Logic' : '聴解・ロジック'; }
                                else if (s === 'syntax') { icon = '🧩'; label = uiLang === 'en' ? 'Syntax & Sentence Builder' : '語順・文の組み立て'; }
                                
                                return (
                                    <div key={s} style={{ marginBottom: '25px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontWeight: '800', color: 'var(--text-secondary)', alignItems: 'center' }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.05rem' }}>
                                                <span style={{ fontSize: '1.2rem' }}>{icon}</span>
                                                <span style={{ color: 'var(--text-primary)' }}>{label}</span>
                                            </span>
                                            <span style={{ fontSize: '1.1rem', fontWeight: '900', color: prof.color }}>{v}%</span>
                                        </div>
                                        <div style={{ width: '100%', height: '14px', background: 'var(--input-bg)', borderRadius: '7px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)' }}>
                                            <motion.div 
                                                initial={{ width: 0 }} 
                                                animate={{ width: `${v}%` }} 
                                                transition={{ duration: 1.2, ease: "easeOut" }} 
                                                style={{ 
                                                    height: '100%', 
                                                    background: `linear-gradient(90deg, ${prof.color}dd, ${prof.color})`,
                                                    borderRadius: '7px',
                                                    boxShadow: `0 0 8px ${prof.color}aa`
                                                }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        
                        <motion.div 
                            whileHover={{ y: -5, boxShadow: 'var(--shadow-lg)' }}
                            transition={{ duration: 0.2 }}
                            style={{ 
                                background: 'var(--panel-bg)', 
                                padding: '35px', 
                                borderRadius: '30px', 
                                border: '1px solid rgba(255,255,255,0.05)', 
                                borderTop: `8px solid ${prof.color}`,
                                boxShadow: 'var(--shadow-md)',
                                cursor: 'default'
                            }}
                        >
                            <h4 style={{ color: 'var(--text-muted)', margin: 0, fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span style={{ fontSize: '1.2rem' }}>⚠️</span> {t('weak_bottle')}
                            </h4>
                            <p style={{ fontSize: '2.2em', fontWeight: '900', color: 'var(--danger)', margin: '15px 0' }}>
                                {Object.entries(errorStats || {}).sort((a,b)=>b[1]-a[1])[0]?.[0].toUpperCase() || "CLEAR"}
                            </p>
                            <p style={{ fontSize: '0.95em', color: 'var(--text-muted)', fontWeight: '700', lineHeight: '1.6', margin: 0 }}>
                                {t('weak_desc')}
                            </p>
                        </motion.div>
                    </div>
                </>
            )}

            <div style={{ marginTop: '40px', background: 'var(--panel-bg)', padding: '40px', borderRadius: '30px', borderLeft: '8px solid var(--primary)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h3 style={{ color: 'var(--text-primary)', fontWeight: '900', margin: 0 }}>{t('ai_mentor')}</h3>
                    <button className="btn-base btn-primary" onClick={() => generateAiReport(uiLang, setAiReportText, course === 'speaking', speakingStats)} disabled={isGeneratingReport} style={{ padding: '10px 20px', fontSize: '0.9em' }}>
                        {isGeneratingReport ? t('analyzing') : t('gen_report')}
                    </button>
                </div>
                {aiReportText ? (
                    <div style={{ fontSize: '1.1em', color: 'var(--text-secondary)', lineHeight: '1.8', fontWeight: '700', whiteSpace: 'pre-wrap' }}>{aiReportText}</div>
                ) : (
                    <p style={{ color: 'var(--text-muted)', fontWeight: '700', margin: 0 }}>{t('no_report')}</p>
                )}
            </div>





            {course !== 'toeic_reading' && (
            <div style={{ marginTop: '50px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '3px solid var(--card-border)', paddingBottom: '15px', marginBottom: '30px' }}>
                    <h3 style={{ color: 'var(--warning)', fontWeight: '900', margin: 0, fontSize: '1.8em', textShadow: '0 2px 10px rgba(255,165,0,0.3)' }}>
                        {course === 'speaking' ? '🗣️ Speaking Repertoire' : '🏦 Encyclopedia Vault'}
                    </h3>
                    <span style={{ fontSize: '1.2em', fontWeight: '800', color: 'var(--text-muted)' }}>
                        {uiLang === 'en' ? 'Mastery Dashboard' : 'マスタリー・ダッシュボード'}
                    </span>
                </div>
                
                {/* Genre Mastery Cards UI */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '30px' }}>
                    {genreStats.map(genre => {
                        const isExpanded = expandedGenre === genre.id;
                        const incompleteBinders = genre.binders.filter(b => !b.isComplete);
                        const completedBinders = genre.binders.filter(b => b.isComplete);
                        
                        const inProgress = incompleteBinders.filter(b => b.goldCount > 0);
                        const untouched = incompleteBinders.filter(b => b.goldCount === 0);
                        let focusBinders = [...inProgress];
                        if (untouched.length > 0) focusBinders.push(untouched[0]);
                        if (focusBinders.length === 0 && incompleteBinders.length > 0) focusBinders = [incompleteBinders[0]];
                        
                        return (
                            <div key={genre.id} style={{ background: 'var(--panel-bg)', borderRadius: '25px', overflow: 'hidden', border: `3px solid ${isExpanded ? genre.color : 'transparent'}`, transition: 'all 0.3s', boxShadow: 'var(--shadow-sm)' }}>
                                <div 
                                    onClick={() => { setExpandedGenre(isExpanded ? null : genre.id); setShowArchived(false); }}
                                    style={{ padding: '25px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', background: isExpanded ? `${genre.color}15` : 'transparent' }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                        <div style={{ width: '60px', height: '60px', borderRadius: '15px', background: genre.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5em', boxShadow: `0 4px 10px ${genre.color}66` }}>
                                            {genre.name.split(' ')[0]}
                                        </div>
                                        <div>
                                            <h4 style={{ margin: 0, fontSize: '1.5em', fontWeight: '900', color: 'var(--text-primary)' }}>
                                                {genre.name.split(' ').slice(1).join(' ')}
                                                <span style={{ marginLeft: '8px', fontSize: '0.5em', verticalAlign: 'middle' }}>
                                                    {genre.masteryPct >= 80 ? '🟢' : genre.masteryPct >= 40 ? '🟡' : genre.masteryPct > 0 ? '🔴' : '⚪'}
                                                </span>
                                            </h4>
                                            <p style={{ margin: '5px 0 0 0', color: 'var(--text-muted)', fontWeight: 'bold' }}>
                                                {genre.completed} / {genre.total} {uiLang === 'en' ? 'Binders Mastered' : 'バインダー完了'}
                                            </p>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{ fontSize: '1.6em', fontWeight: '900', color: genre.color }}>{genre.masteryPct}%</div>
                                            <div style={{ fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: 'bold' }}>MASTERY</div>
                                        </div>
                                        <div style={{ width: '100px', height: '12px', background: 'var(--input-bg)', borderRadius: '6px', overflow: 'hidden' }}>
                                            <div style={{ width: `${genre.masteryPct}%`, height: '100%', background: genre.color }} />
                                        </div>
                                        <div style={{ fontSize: '1.5em', color: 'var(--text-muted)', transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}>▼</div>
                                    </div>
                                </div>
                                
                                <AnimatePresence>
                                    {isExpanded && (
                                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                                            <div style={{ padding: '0 25px 25px 25px' }}>
                                                <div style={{ display: 'flex', gap: '15px', overflowX: 'auto', paddingBottom: '15px', paddingTop: '10px' }} className="hide-scrollbar">
                                                    {focusBinders.map(b => (
                                                        <BinderCard key={b.id} binder={b} active={activeBinderId === b.id} onClick={() => setActiveBinderId(b.id)} color={genre.color} />
                                                    ))}
                                                    
                                                    {completedBinders.length > 0 && (
                                                        <button 
                                                            onClick={() => setShowArchived(!showArchived)}
                                                            style={{ minWidth: '180px', padding: '15px', borderRadius: '20px', background: showArchived ? '#FFD70022' : 'var(--input-bg)', border: `2px dashed ${showArchived ? '#FFD700' : 'var(--text-muted)'}`, color: showArchived ? '#D4AF37' : 'var(--text-muted)', fontWeight: '900', fontSize: '1.1em', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
                                                        >
                                                            <span style={{ fontSize: '2em', marginBottom: '5px' }}>👑</span>
                                                            {uiLang === 'en' ? `Mastered (${completedBinders.length})` : `マスター済み (${completedBinders.length})`}
                                                        </button>
                                                    )}
                                                </div>
                                                
                                                {showArchived && completedBinders.length > 0 && (
                                                    <motion.div initial={{opacity:0, y:-10}} animate={{opacity:1, y:0}} style={{ display: 'flex', gap: '15px', overflowX: 'auto', padding: '15px', background: 'rgba(255,215,0,0.05)', borderRadius: '20px', border: '1px solid rgba(255,215,0,0.2)', marginTop: '5px' }} className="hide-scrollbar">
                                                        {completedBinders.map(b => (
                                                            <BinderCard key={b.id} binder={b} active={activeBinderId === b.id} onClick={() => setActiveBinderId(b.id)} color="#D4AF37" />
                                                        ))}
                                                    </motion.div>
                                                )}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>

                {/* Grid UI for Selected Binder */}
                {activeBinder && (
                    <div style={{ background: 'var(--panel-bg)', borderRadius: '30px', padding: '30px', border: activeBinder.isComplete ? '4px solid #FFD700' : '2px solid var(--card-border)', boxShadow: activeBinder.isComplete ? '0 0 30px rgba(255,215,0,0.3)' : 'var(--shadow-sm)' }}>
                        
                        {/* Binder Header Info */}
                        <div style={{ marginBottom: '20px' }}>
                            <h4 style={{ margin: '0 0 15px 0', fontSize: '1.5em', fontWeight: '900', color: activeBinder.isComplete ? '#D4AF37' : 'var(--text-primary)' }}>
                                {activeBinder.name} {activeBinder.isComplete && '✨ COMPLETE ✨'}
                            </h4>
                            <ProgressBar 
                                progress={Math.round((activeBinder.goldCount / activeBinder.totalCount) * 100)} 
                                mastered={activeBinder.goldCount} 
                                total={activeBinder.totalCount} 
                            />
                        </div>

                        {/* Filters */}
                        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
                            <button onClick={() => setBinderFilter('all')} className={`btn-base ${binderFilter === 'all' ? 'btn-primary' : 'btn-outline'}`} style={{ padding: '8px 16px', fontSize: '0.9em' }}>{uiLang === 'en' ? 'All Cards' : 'すべて'}</button>
                            <button onClick={() => setBinderFilter('gold')} className={`btn-base ${binderFilter === 'gold' ? 'btn-warning' : 'btn-outline'}`} style={{ padding: '8px 16px', fontSize: '0.9em' }}>✨ Gold</button>
                            <button onClick={() => setBinderFilter('silver')} className={`btn-base ${binderFilter === 'silver' ? 'btn-success' : 'btn-outline'}`} style={{ padding: '8px 16px', fontSize: '0.9em' }}>🥈 Silver</button>
                            <button onClick={() => setBinderFilter('bronze')} className={`btn-base ${binderFilter === 'bronze' ? 'btn-danger' : 'btn-outline'}`} style={{ padding: '8px 16px', fontSize: '0.9em' }}>🥉 Bronze</button>
                            <button onClick={() => setBinderFilter('unseen')} className={`btn-base ${binderFilter === 'unseen' ? 'btn-gray' : 'btn-outline'}`} style={{ padding: '8px 16px', fontSize: '0.9em' }}>🔒 Locked</button>
                        </div>

                        {/* Card Grid */}
                        <div className="memory-scroll hide-scrollbar" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '15px', maxHeight: '500px', overflowY: 'auto', padding: '10px 5px' }}>
                            <AnimatePresence>
                            {filteredCards.map(c => {
                                let cardStyle = {};
                                let textColor = '#fff';

                                if (c.mwStatus === 'unseen') { 
                                    cardStyle = { background: 'var(--input-bg)', border: '2px dashed var(--gray)', opacity: 0.6, boxShadow: 'none' };
                                    textColor = 'var(--text-muted)';
                                } else if (c.mwStatus === 'gold') { 
                                    cardStyle = { 
                                        background: 'linear-gradient(135deg, #FFDF70 0%, #D4AF37 50%, #B8860B 100%)',
                                        border: '3px solid #FFF59D',
                                        boxShadow: '0px 8px 15px rgba(212, 175, 55, 0.4), inset 0px 3px 8px rgba(255, 255, 255, 0.8), inset 0px -3px 8px rgba(0, 0, 0, 0.3)',
                                    };
                                    textColor = '#3E2723';
                                } else if (c.mwStatus === 'silver') { 
                                    cardStyle = { 
                                        background: 'linear-gradient(135deg, #FDFDFD 0%, #E0E0E0 50%, #9E9E9E 100%)',
                                        border: '2px solid #FFFFFF',
                                        boxShadow: '0px 5px 10px rgba(0, 0, 0, 0.1), inset 0px 2px 5px rgba(255, 255, 255, 0.9), inset 0px -2px 5px rgba(0, 0, 0, 0.2)',
                                    };
                                    textColor = '#212121';
                                } else { 
                                    cardStyle = { 
                                        background: 'linear-gradient(135deg, #E6A171 0%, #CD7F32 50%, #A0522D 100%)',
                                        border: '2px solid #FFCBA4',
                                        boxShadow: '0px 5px 10px rgba(0, 0, 0, 0.2), inset 0px 2px 5px rgba(255, 255, 255, 0.4), inset 0px -2px 5px rgba(0, 0, 0, 0.4)',
                                    };
                                    textColor = '#FFFAF0';
                                }

                                return (
                                    <motion.div 
                                        initial={{opacity:0, scale:0.8}} 
                                        animate={{opacity:1, scale:1}} 
                                        exit={{opacity:0, scale:0.8}} 
                                        key={c.id} 
                                        style={{ 
                                            padding: '15px', 
                                            borderRadius: '12px', 
                                            color: textColor, 
                                            position: 'relative', 
                                            overflow: 'hidden',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            textAlign: 'center',
                                            minHeight: '120px',
                                            ...cardStyle
                                        }}
                                    >
                                        {c.mwStatus === 'gold' && <div style={{ position: 'absolute', top: '-5px', right: '-5px', fontSize: '2.5em', opacity: 0.15, transform: 'rotate(15deg)', pointerEvents: 'none' }}>✨</div>}
                                        
                                        <div style={{ fontWeight: '900', fontSize: '1.2em', marginBottom: '5px', textShadow: c.mwStatus === 'gold' ? 'none' : 'none' }}>
                                            {c.mwStatus !== 'unseen' ? (getEncyclopediaText(c)?.replace(/\([^)]+\)/g, '') || "???") : '???'}
                                        </div>
                                        <div style={{ fontSize: '0.8em', fontWeight: '800', opacity: 0.9, marginBottom: c.mwStatus !== 'unseen' ? '10px' : '0' }}>
                                            {c.mwStatus !== 'unseen' ? (() => {
                                                const engText = Array.isArray(c.english) ? c.english[0] : (c.english || "Known");
                                                if (course.includes('reading') && engText.includes('Q:')) {
                                                    const parts = engText.split('Q:');
                                                    return (
                                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', textAlign: 'left', lineHeight: '1.3', padding: '5px 0' }}>
                                                            <div style={{ fontSize: '0.85em', opacity: 0.75, fontStyle: 'italic', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                                                {parts[0].trim()}
                                                            </div>
                                                            <div style={{ fontSize: '1.15em', fontWeight: '900', letterSpacing: '-0.3px', borderTop: `1px solid ${c.mwStatus === 'gold' ? 'rgba(62, 39, 35, 0.15)' : 'rgba(255,255,255,0.2)'}`, paddingTop: '6px' }}>
                                                                Q: {parts[1].trim()}
                                                            </div>
                                                        </div>
                                                    );
                                                }
                                                return engText;
                                            })() : (uiLang === 'en' ? 'Locked' : '未学習')}
                                            {c.mwStatus !== 'unseen' && course === 'speaking' && c.romaji && (
                                                <div style={{ fontSize: '0.9em', color: textColor, opacity: 0.75, marginTop: '4px', fontStyle: 'italic' }}>
                                                    {c.romaji}
                                                </div>
                                            )}
                                        </div>
                                        
                                        {c.mwStatus !== 'unseen' && (
                                            <div style={{ width: '80%', height: '5px', background: 'rgba(0,0,0,0.15)', borderRadius: '3px', overflow: 'hidden', marginTop: 'auto', boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.2)' }}>
                                                <div style={{ width: `${c.hp}%`, height: '100%', background: (c.mwStatus === 'gold' || c.mwStatus === 'silver') ? 'rgba(255, 255, 255, 0.8)' : textColor, opacity: 0.8 }}></div>
                                            </div>
                                        )}
                                    </motion.div>
                                );
                            })}
                            </AnimatePresence>
                            {filteredCards.length === 0 && (
                                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '30px' }}>
                                    <p style={{ color: 'var(--text-muted)', fontWeight: '800' }}>{t('no_data')}</p>
                                </div>
                            )}
                        </div>
                        
                        {/* Mastered List Bottom Ad */}
                        {!isPremium && (
                        <div style={{ marginTop: '25px', paddingTop: '20px', borderTop: '2px solid var(--card-border)', textAlign: 'center' }}>
                            <p style={{ fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: 'bold', margin: '0 0 10px 0' }}>Advertisement</p>
                            <GoogleAd />
                        </div>
                        )}
                    </div>
                )}
            </div>
            )}

            
                    {/* Global Level Switcher */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '25px', position: 'relative' }}>
                <motion.div 
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}
                >
                    <select 
                        value={course} 
                        onChange={(e) => {
                            setCourse(e.target.value);
                            setActiveBinderId(null);
                            setExpandedGenre(null);
                        }}
                        style={{ 
                            padding: '16px 50px 16px 30px', fontSize: '1.25em', fontWeight: '950', 
                            borderRadius: '30px', background: 'linear-gradient(135deg, var(--primary), #9b59b6)', color: '#fff', 
                            border: '3px solid rgba(255,255,255,0.3)', cursor: 'pointer', appearance: 'none', 
                            outline: 'none', textAlign: 'center', boxShadow: '0 8px 30px rgba(155,89,182,0.35)',
                            fontFamily: 'var(--font-display)', letterSpacing: '-0.3px', transition: 'all 0.25s ease'
                        }}
                    >
                        {Object.entries(COURSES).filter(([k,v]) => {
                            if (k.startsWith('demo') && !isAdmin) return false;
                            if (v.adminOnly && !isAdmin) return false;
                            return k.startsWith('jlpt') || k.startsWith('demo') || k === 'speaking' || k === 'roleplay' || k.startsWith('eiken') || k === 'positive_japanese';
                        }).map(([k, v]) => (
                            <option key={k} value={k} style={{ color: '#111', fontWeight: '700' }} disabled={v.requireAdmin && !isAdmin}>{v.name[uiLang]}</option>
                        ))}
                    </select>
                    <div style={{ position: 'absolute', right: '20px', pointerEvents: 'none', color: '#fff', display: 'flex', alignItems: 'center' }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </div>
                </motion.div>
            </div>

            
                    
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '30px', flexWrap: 'wrap' }}>
                <motion.button 
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    onClick={() => {
                        let kanjiPool = [];
                        let grammarPool = [];
                        let listeningPool = [];
                        ['jlpt_n5', 'jlpt_n4', 'jlpt_n3', 'jlpt_n2', 'jlpt_n1'].forEach(c => {
                            if (!COURSES[c] || !COURSES[c].categories) return;
                            Object.values(COURSES[c].categories).forEach(cat => {
                                if (cat.pool) {
                                    kanjiPool.push(...cat.pool.filter(q => ['kanji', 'kanji_reading', 'word', 'context_vocab'].includes(q.type)));
                                    grammarPool.push(...cat.pool.filter(q => ['particle', 'syntax', 'grammar_distinction', 'conjugation', 'conjugations'].includes(q.type)));
                                    listeningPool.push(...cat.pool.filter(q => ['listening', 'listening_task', 'listening_point', 'listening_summary', 'listening_expression', 'listening_quick'].includes(q.type)));
                                }
                            });
                        });
                        const shuffle = (arr) => arr.sort(() => 0.5 - Math.random());
                        const customPool = [
                            ...shuffle(kanjiPool).slice(0, 3),
                            ...shuffle(grammarPool).slice(0, 2),
                            ...shuffle(listeningPool).slice(0, 1)
                        ];
                        if (customPool.length > 0) {
                            navigate('/app', { state: { mode: 'five_minute', customPool } });
                        } else {
                            navigate('/app');
                        }
                    }}
                    style={{ padding: '1rem 2rem', background: 'linear-gradient(135deg, #FF6B6B, #EE5A24)', color: '#fff', border: 'none', borderRadius: '16px', fontSize: '1.2rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', boxShadow: '0 4px 15px rgba(238,90,36,0.4)' }}
                >
                    <span style={{ fontSize: '1.5rem' }}>⚡️</span>
                    <span>{uiLang === 'en' ? '5-Minute Lesson' : '5分レッスン'}</span>
                </motion.button>

                <motion.button 
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    onClick={() => navigate('/app/ai-vocab')}
                    style={{ padding: '1rem 2rem', background: 'var(--card-bg)', border: '2px dashed var(--primary)', color: 'var(--text-primary)', borderRadius: '16px', fontSize: '1.2rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}
                >
                    <span style={{ fontSize: '1.5rem' }}>🧠</span>
                    <span>AI Vocab Roleplay (Beta)</span>
                </motion.button>

                {course === 'eiken_4' && (
                    <motion.button 
                        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                        onClick={() => navigate('/app/eiken4-simulator')}
                        style={{ padding: '1rem 2rem', background: 'var(--card-bg)', border: '2px dashed #10b981', color: 'var(--text-primary)', borderRadius: '16px', fontSize: '1.2rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}
                    >
                        <span style={{ fontSize: '1.5rem' }}>📱</span>
                        <span>英検4級 Eメールシミュレーター</span>
                    </motion.button>
                )}
            </div>

            
                    
                    {/* Admin Shogi Game Access */}
            {isAdmin && (
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                    <motion.button 
                        whileHover={{ scale: 1.05 }} 
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/app/shogi')}
                        style={{ 
                            padding: '10px 30px', fontSize: '1.2em', fontWeight: 'bold', 
                            borderRadius: '20px', background: 'linear-gradient(135deg, #111, #333)', color: '#fff', 
                            border: '2px solid #555', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
                            display: 'flex', alignItems: 'center', gap: '10px'
                        }}
                    >
                        ☗ 将棋モード (Admin限定)
                    </motion.button>
                </div>
            )}

            
                    
                    {/* Logout Button Container */}
            <div style={{ display: 'flex', justifyContent: 'center', margin: '30px 0 60px 0' }}>
                <button 
                    onClick={() => signOut(auth)}
                    style={{ padding: '12px 30px', borderRadius: '12px', background: 'transparent', color: '#e74c3c', border: '2px solid #e74c3c', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', transition: '0.2s', width: '100%', maxWidth: '300px' }}
                >
                    🚪 Logout
                </button>
            </div>
                </div>

            </div>
            {/* Binder Complete Modal */}
            <AnimatePresence>
            {showBinderComplete && (
                <motion.div 
                    initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}} 
                    style={{
                        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                        background: 'rgba(0, 0, 0, 0.9)', zIndex: 9999, display: 'flex', flexDirection: 'column', 
                        justifyContent: 'center', alignItems: 'center', color: 'white'
                    }}
                >
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle, rgba(212,175,55,0.3) 0%, rgba(0,0,0,0) 70%)', pointerEvents: 'none' }} />
                    
                    <motion.div 
                        initial={{ scale: 0.5, y: 50 }} animate={{ scale: 1, y: 0 }} transition={{ type: 'spring', bounce: 0.5 }}
                        style={{ background: 'var(--card-bg)', padding: '50px', borderRadius: '40px', textAlign: 'center', boxShadow: '0 0 50px rgba(255, 215, 0, 0.5)', border: '4px solid #FFD700', maxWidth: '500px' }}
                    >
                        <h2 style={{ fontSize: '3em', margin: '0 0 10px 0' }}>🎉</h2>
                        <h2 style={{ fontSize: '2.5em', color: '#FFD700', margin: '0 0 20px 0', fontWeight: '900', textShadow: '0 2px 10px rgba(212, 175, 55, 0.5)' }}>
                            BINDER COMPLETED!
                        </h2>
                        <p style={{ fontSize: '1.3em', color: 'var(--text-primary)', fontWeight: 'bold', marginBottom: '30px' }}>
                            {completedBinderName} を完全制覇しました！<br/>圧倒的な記憶力です！
                        </p>
                        
                        <div style={{ background: 'rgba(255, 215, 0, 0.1)', padding: '20px', borderRadius: '20px', marginBottom: '30px', border: '2px dashed #FFD700' }}>
                            <div style={{ fontSize: '1.2em', color: 'var(--text-secondary)', fontWeight: 'bold' }}>コンプリート報酬 (Binder Reward)</div>
                            <div style={{ fontSize: '2.5em', color: '#1abc9c', fontWeight: '900', textShadow: '0 2px 5px rgba(26,188,156,0.4)', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
                                +1000 XP ✨
                            </div>
                        </div>

                        <button 
                            className="btn-base btn-warning" 
                            onClick={() => {
                                import('canvas-confetti').then(module => {
                                    const confetti = module.default;
                                    confetti({ particleCount: 500, spread: 160, origin: { y: 0.5 }, colors: ['#ffd700', '#ffffff', '#ff0000'], shapes: ['star'] });
                                });
                                setShowBinderComplete(false);
                            }} 
                            style={{ width: '100%', padding: '20px', fontSize: '1.3em', boxShadow: '0 5px 15px rgba(255, 215, 0, 0.4)' }}
                        >
                            受け取る
                        </button>
                    </motion.div>
                </motion.div>
            )}
            </AnimatePresence>

            {/* N5 Conjugation Trainer Overlay */}
            <AnimatePresence>
            {showN5Trainer && (
                <N5ConjugationTrainer onClose={() => setShowN5Trainer(false)} />
            )}
            </AnimatePresence>

            <AnimatePresence>
            {showVocabBattle && (
                <VocabMatchBattle onClose={() => setShowVocabBattle(false)} />
            )}
            </AnimatePresence>

            <AnimatePresence>
            {showOnomatopoeia && (
                <OnomatopoeiaSoundboard onClose={() => setShowOnomatopoeia(false)} />
            )}
            </AnimatePresence>

            <AnimatePresence>
            {showMascotPlayground && (
                <MascotPlayground onClose={() => setShowMascotPlayground(false)} />
            )}
            </AnimatePresence>

            <AnimatePresence>
            {showParticlesSandbox && (
                <ParticlesSandbox onClose={() => setShowParticlesSandbox(false)} />
            )}
            </AnimatePresence>

            <AnimatePresence>
            {showKanaStroke && (
                <KanaStrokeTrainer onClose={() => setShowKanaStroke(false)} />
            )}
            </AnimatePresence>

            <AnimatePresence>
            {showKanjiMorph && (
                <KanjiMorphPuzzle onClose={() => setShowKanjiMorph(false)} />
            )}
            </AnimatePresence>

            <AnimatePresence>
            {showPitchAccent && (
                <PitchAccentTrainer onClose={() => setShowPitchAccent(false)} />
            )}
            </AnimatePresence>

            <AnimatePresence>
            {showAnimeRPG && (
                <AnimeScenarioRPG onClose={() => setShowAnimeRPG(false)} />
            )}
            </AnimatePresence>

            <AnimatePresence>
            {showPositiveStory && (
                <PositiveStoryView onClose={() => setShowPositiveStory(false)} />
            )}
            </AnimatePresence>

            <AnimatePresence>
            {showZenGarden && (
                <ZenGarden onClose={() => setShowZenGarden(false)} />
            )}
            </AnimatePresence>

            <AnimatePresence>
            {showCounterBuilder && (
                <CounterBuilder onClose={() => setShowCounterBuilder(false)} />
            )}
            </AnimatePresence>
            
            {/* N5/N4 Premium Academy (第2弾・完全分離設計) */}
            <AnimatePresence>
            {showPitchAccentLab && (
                <UniversalPitchAccent 
                    onClose={() => setShowPitchAccentLab(false)} 
                    courseId={
                        course === 'jlpt_n3' || course === 'n3' 
                            ? 'jlpt_n3' 
                            : (course === 'jlpt_n4' || course === 'n4' ? 'jlpt_n4' : 'jlpt_n5')
                    } 
                />
            )}
            </AnimatePresence>

            <AnimatePresence>
            {showAmbientListening && (
                <AmbientListeningTrainer 
                    onClose={() => setShowAmbientListening(false)} 
                    courseId={
                        course === 'jlpt_n3' || course === 'n3' 
                            ? 'jlpt_n3' 
                            : (course === 'jlpt_n4' || course === 'n4' ? 'jlpt_n4' : 'jlpt_n5')
                    } 
                />
            )}
            </AnimatePresence>

            <AnimatePresence>
            {showJapanMap && (
                <JapanVocabMap 
                    onClose={() => setShowJapanMap(false)} 
                    courseId={
                        course === 'jlpt_n3' || course === 'n3' 
                            ? 'jlpt_n3' 
                            : (course === 'jlpt_n4' || course === 'n4' ? 'jlpt_n4' : 'jlpt_n5')
                    } 
                />
            )}
            </AnimatePresence>

            <AnimatePresence>
            {showAILinesDiary && (
                <AILinesDiary onClose={() => setShowAILinesDiary(false)} />
            )}
            </AnimatePresence>

            {/* Phase 3: Milestone Reward Claimed Overlay */}
            <AnimatePresence>
            {unlockedRewardOverlay && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{
                        position: 'fixed',
                        top: 0, left: 0, right: 0, bottom: 0,
                        background: 'rgba(0,0,0,0.85)',
                        backdropFilter: 'blur(12px)',
                        zIndex: 100000,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '20px'
                    }}
                    onClick={() => setUnlockedRewardOverlay(null)}
                >
                    <motion.div
                        initial={{ scale: 0.7, y: 50, opacity: 0 }}
                        animate={{ scale: 1, y: 0, opacity: 1 }}
                        exit={{ scale: 0.7, y: 50, opacity: 0 }}
                        transition={{ type: 'spring', damping: 15 }}
                        style={{
                            background: 'linear-gradient(135deg, #1a1d2e, #2a0845)',
                            border: '3px solid #f1c40f',
                            borderRadius: '32px',
                            padding: '40px 30px',
                            maxWidth: '450px',
                            width: '100%',
                            textAlign: 'center',
                            boxShadow: '0 0 50px rgba(241,196,15,0.4)',
                            color: '#fff',
                            position: 'relative'
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div style={{ position: 'absolute', top: '-60px', left: '50%', transform: 'translateX(-50%)', fontSize: '5.5rem', filter: 'drop-shadow(0 5px 15px rgba(241,196,15,0.5))' }}>
                            🎉
                        </div>
                        <h2 style={{ fontSize: '2rem', fontWeight: '900', color: '#f1c40f', marginTop: '30px', marginBottom: '10px', textShadow: '0 2px 10px rgba(241,196,15,0.3)' }}>
                            {uiLang === 'en' ? 'REWARD UNLOCKED!' : '報酬アンロック！'}
                        </h2>
                        <div style={{ fontSize: '4.5rem', margin: '20px 0', display: 'flex', justifyContent: 'center', filter: 'drop-shadow(0 4px 12px rgba(255,255,255,0.25))' }}>
                            {unlockedRewardOverlay.icon}
                        </div>
                        <h3 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '15px', color: '#fff' }}>
                            {unlockedRewardOverlay.title}
                        </h3>
                        <p style={{ fontSize: '0.95rem', color: '#ddd', lineHeight: 1.6, marginBottom: '30px' }}>
                            {unlockedRewardOverlay.detail}
                        </p>
                        <button
                            onClick={() => setUnlockedRewardOverlay(null)}
                            className="btn-scale"
                            style={{
                                background: 'var(--gold-gradient)',
                                color: '#1a1d2e',
                                border: 'none',
                                borderRadius: '16px',
                                padding: '14px 40px',
                                fontSize: '1rem',
                                fontWeight: '900',
                                cursor: 'pointer',
                                boxShadow: '0 4px 15px rgba(241, 196, 15, 0.4)'
                            }}
                        >
                            {uiLang === 'en' ? 'Awesome!' : 'やった！'}
                        </button>
                    </motion.div>
                </motion.div>
            )}
            </AnimatePresence>

            {/* VIP Secret Sale Modal */}
            <AnimatePresence>
            {showVipSaleModal && !(isPremium || isPremiumForever) && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{
                        position: 'fixed',
                        top: 0, left: 0, right: 0, bottom: 0,
                        background: 'rgba(5, 5, 5, 0.85)',
                        backdropFilter: 'blur(24px)',
                        zIndex: 99999,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '20px'
                    }}
                    onClick={() => setShowVipSaleModal(false)}
                >
                    <motion.div
                        initial={{ scale: 0.8, y: 50, opacity: 0 }}
                        animate={{ scale: 1, y: 0, opacity: 1 }}
                        exit={{ scale: 0.8, y: 50, opacity: 0 }}
                        transition={{ type: 'spring', damping: 20 }}
                        style={{
                            background: 'rgba(28, 28, 30, 0.95)',
                            border: '2px solid #e67e22',
                            borderRadius: '32px',
                            padding: '40px 30px',
                            maxWidth: '520px',
                            width: '100%',
                            textAlign: 'center',
                            boxShadow: '0 30px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 50px rgba(230, 126, 34, 0.2)',
                            color: '#fff',
                            position: 'relative',
                            maxHeight: '90vh',
                            overflowY: 'auto'
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button onClick={() => setShowVipSaleModal(false)} style={{
                            position: 'absolute', top: '20px', right: '20px', background: 'rgba(255,255,255,0.1)',
                            border: 'none', width: '36px', height: '36px', borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '1.2em', cursor: 'pointer', color: '#ccc', transition: 'all 0.2s'
                        }}>✕</button>

                        <div style={{ position: 'absolute', top: '15px', left: '20px' }}>
                            <span style={{
                                background: '#e67e22', color: '#fff', padding: '4px 10px',
                                borderRadius: '10px', fontSize: '0.75em', fontWeight: '900',
                                textTransform: 'uppercase', letterSpacing: '1px', boxShadow: '0 4px 10px rgba(230,126,34,0.3)'
                            }}>
                                ☀️ サマーセール期間限定特別オファー
                            </span>
                        </div>

                        <div style={{ fontSize: '3.5em', marginTop: '15px', marginBottom: '10px', filter: 'drop-shadow(0 0 15px rgba(230,126,34,0.4))' }}>
                            🌻🏖️☀️
                        </div>

                        <h2 style={{ fontSize: '2em', fontWeight: '950', background: 'linear-gradient(135deg, #ff7e5f, #feb47b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: '0 0 10px 0', letterSpacing: '-0.5px' }}>
                            Summer Sale 2026 開催中！🌻
                        </h2>
                        <p style={{ color: '#ddd', fontWeight: '700', fontSize: '0.95em', lineHeight: 1.5, margin: '0 0 25px 0' }}>
                            プロジェクトイーグルをご利用中の皆様へ夏の感謝キャンペーン。<br/>
                            一度の買い切りで追加費用なし、すべてのPRO機能を一生涯使える<br/>
                            <strong style={{ color: '#feb47b' }}>「永久VIPライフタイム権限」</strong>を今だけの特別割引価格でお届けします！
                        </p>
                        {/* FOMO Countdown Banner */}
                        <div style={{
                            background: 'linear-gradient(135deg, rgba(230, 126, 34, 0.1), rgba(241, 196, 15, 0.1))',
                            border: '1px solid rgba(230, 126, 34, 0.25)',
                            borderRadius: '20px',
                            padding: '16px',
                            marginBottom: '25px',
                            textAlign: 'center'
                        }}>
                            <span style={{ fontSize: '0.85em', color: '#e67e22', fontWeight: '900', letterSpacing: '1px', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>
                                ⏳ 残り時間（サマーセール終了まで）
                            </span>
                            <span style={{ fontSize: '1.4em', fontWeight: '950', color: '#ff7043', fontFamily: 'monospace' }}>
                                {vipCountdown || '計算中...'}
                            </span>
                        </div>

                        {/* 🎁 Summer Special Bonus Card */}
                        <div style={{
                            background: 'linear-gradient(135deg, rgba(230, 126, 34, 0.12), rgba(241, 196, 15, 0.06))',
                            border: '2px solid #e67e22',
                            borderRadius: '24px',
                            padding: '20px',
                            marginBottom: '25px',
                            textAlign: 'left',
                            boxShadow: '0 8px 30px rgba(230,126,34,0.12)'
                        }}>
                            <span style={{ fontSize: '1.15em', display: 'block', marginBottom: '8px', fontWeight: '950', color: '#e67e22' }}>
                                🎁 {uiLang === 'en' ? 'SUMMER CAMPAIGN BONUS!' : 'サマーセール限定特別特典！'}
                            </span>
                            <div style={{ fontSize: '0.88em', color: '#eee', lineHeight: 1.55, fontWeight: '700' }}>
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                                    <span style={{ fontSize: '1.1em' }}>🪙</span>
                                    <span>
                                        <strong style={{ color: '#fff' }}>{uiLang === 'en' ? '5,000 Bonus Gold' : '5,000ボーナスゴールド'}</strong><br/>
                                        {uiLang === 'en' ? 'Spend instantly on outfits, companions, or music packs in the shop!' : 'アバターや相棒、BGMの購入にすぐ使えるゴールドを決済完了後に即時自動プレゼント！'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* VIP Spots Scarcity Badge */}
                        <div style={{
                            background: 'linear-gradient(135deg, rgba(230, 126, 34, 0.08), rgba(241, 196, 15, 0.04))',
                            border: '1.5px solid rgba(230, 126, 34, 0.25)',
                            borderRadius: '24px',
                            padding: '18px 20px',
                            marginBottom: '25px',
                            textAlign: 'center',
                            boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                        }}>
                            <span style={{ fontSize: '1.05em', color: '#feb47b', fontWeight: '950', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', letterSpacing: '-0.2px' }}>
                                🌟 {uiLang === 'en' ? 'Exclusive Offer: 100 Seats Limited!' : 'サマーセール特別枠：世界限定 100 名様'}
                            </span>
                        </div>


                        {/* Buy Button */}
                        <button
                            disabled={checkoutLoading}
                            onClick={handleUpgradeVip}
                            className="btn-scale"
                            style={{
                                width: '100%',
                                padding: '20px',
                                borderRadius: '24px',
                                background: 'linear-gradient(135deg, #e67e22, #f1c40f)',
                                border: 'none',
                                cursor: checkoutLoading ? 'wait' : 'pointer',
                                color: '#1a1d2e',
                                fontWeight: '950',
                                fontSize: '1.25em',
                                transition: 'all 0.3s ease',
                                boxShadow: '0 10px 25px rgba(230, 126, 34, 0.4)',
                                marginBottom: '20px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '4px'
                            }}
                        >
                            <span>サマーセール特別枠で永久PRO権限を獲得する</span>
                            <span style={{ fontSize: '0.7em', opacity: 0.9, fontWeight: '800' }}>
                                通常 $299 のところ $99.99 買い切り (66% OFF)
                            </span>
                        </button>


                        {/* Safe badges */}
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', fontSize: '0.85em', color: '#aaa', fontWeight: '700' }}>
                            <span>🔒 Stripeで安全に決済</span>
                            <span>⚡ 即時解放</span>
                        </div>
                    </motion.div>
                </motion.div>
            )}
            </AnimatePresence>
            
                    
{/* Quick Action Floating Control Center (Task 184) */}
            <div style={{
                position: 'fixed', bottom: '20px', left: '50%', transform: 'translateX(-50%)',
                zIndex: 1000, display: 'flex', flexDirection: 'column', alignItems: 'center'
            }}>
                <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 15 }}
                    onClick={() => setShowQuickControl(!showQuickControl)}
                    style={{
                        padding: '12px 24px', borderRadius: '30px', border: 'none',
                        background: 'linear-gradient(135deg, var(--primary), #9b59b6)',
                        color: '#fff', fontWeight: '950', fontSize: '0.9rem', cursor: 'pointer',
                        boxShadow: '0 8px 30px rgba(100, 108, 255, 0.5)',
                        display: 'flex', alignItems: 'center', gap: '8px'
                    }}
                >
                    🚀 {showQuickControl ? 'コントロールを閉じる' : 'クイック起動センター'}
                </motion.button>

                <AnimatePresence>
                    {showQuickControl && (
                        <motion.div
                             initial={{ opacity: 0, y: 30, scale: 0.9 }}
                             animate={{ opacity: 1, y: -10, scale: 1 }}
                             exit={{ opacity: 0, y: 30, scale: 0.9 }}
                             style={{
                                 background: 'rgba(20, 20, 36, 0.92)', border: '1px solid rgba(255,255,255,0.1)',
                                 borderRadius: '24px', padding: '16px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
                                 gap: '10px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', backdropFilter: 'blur(15px)',
                                 width: '320px'
                             }}
                        >
                            <motion.button 
                                whileHover={{ scale: 1.15, y: -4 }}
                                whileTap={{ scale: 0.9 }}
                                transition={{ type: 'spring', stiffness: 450, damping: 12 }}
                                onClick={() => { navigate('/app/quiz'); setShowQuickControl(false); }} 
                                style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}
                            >
                                <span style={{ fontSize: '1.6rem' }}>📝</span> クイズ
                            </motion.button>
                            <motion.button 
                                whileHover={{ scale: 1.15, y: -4 }}
                                whileTap={{ scale: 0.9 }}
                                transition={{ type: 'spring', stiffness: 450, damping: 12 }}
                                onClick={() => { navigate('/app/ai-vocab'); setShowQuickControl(false); }} 
                                style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}
                            >
                                <span style={{ fontSize: '1.6rem' }}>🗣️</span> 対話
                            </motion.button>
                            <motion.button 
                                whileHover={{ scale: 1.15, y: -4 }}
                                whileTap={{ scale: 0.9 }}
                                transition={{ type: 'spring', stiffness: 450, damping: 12 }}
                                onClick={() => { setShowZenGarden(true); setShowQuickControl(false); }} 
                                style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}
                            >
                                <span style={{ fontSize: '1.6rem' }}>🍃</span> 禅庭園
                            </motion.button>
                            <motion.button 
                                whileHover={{ scale: 1.15, y: -4 }}
                                whileTap={{ scale: 0.9 }}
                                transition={{ type: 'spring', stiffness: 450, damping: 12 }}
                                onClick={() => { setClosetOpen(true); setShowQuickControl(false); }} 
                                style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}
                            >
                                <span style={{ fontSize: '1.6rem' }}>🛍️</span> {uiLang === 'en' ? 'Avatar' : 'アバター'}
                            </motion.button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}

window.__CACHE_BUSTER__ = 1;
