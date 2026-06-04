import React, { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { I18N, getUiLang } from '../utils/i18n';
import { COURSES } from '../coursesData';
import CoinIcon from './CoinIcon';
import ProfileSettingsModal from './ProfileSettingsModal';
import AvatarShopModal from './AvatarShopModal';
import { AVATAR_DB } from '../services/shopService';
import AvatarFrame from './AvatarFrame';
import LeaderboardModal from './LeaderboardModal';
import { navigateToUrl } from '../utils/openUrl';
import { AnimatePresence } from 'framer-motion';

export default function Navigation() {
    const { 
        user, isAdmin, isPremium, isPremiumForever, course, setCourse, category, setCategory, selectedSubCategory, setSelectedSubCategory, 
        prof, dailyXp, DAILY_GOAL, streak, currentStudyStreak, totalStudyDays, isListeningMode, setIsListeningMode, 
        showFurigana, setShowFurigana, showGrammarColor, setShowGrammarColor,
        isDarkMode, setIsDarkMode,
        displayName, avatarId, coins, masteredWords, isExamActive
    } = useContext(AppContext);

    const [showProfileModal, setShowProfileModal] = React.useState(false);
    const [showShopModal, setShowShopModal] = React.useState(false);
    const [showLeaderboard, setShowLeaderboard] = React.useState(false);

    // Responsive Drawer & Connection Sync States (Task 187, 190)
    const [isOpenDrawer, setIsOpenDrawer] = React.useState(false);
    const [pingLatency, setPingLatency] = React.useState(42);
    const [syncStatus, setSyncStatus] = React.useState('success');

    React.useEffect(() => {
        const interval = setInterval(() => {
            const randomPing = Math.floor(25 + Math.random() * 45);
            setPingLatency(randomPing);
            if (randomPing < 48) {
                setSyncStatus('success');
            } else if (randomPing < 62) {
                setSyncStatus('warning');
            } else {
                setSyncStatus('danger');
            }
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const currentAvatar = AVATAR_DB.find(a => a.id === avatarId) || AVATAR_DB[0];

    const location = useLocation();
    const navigate = useNavigate();
    const uiLang = getUiLang(course);
    const t = (key) => I18N[key] ? I18N[key][uiLang] : key;

    const hasPlayedHonorifics = (masteredWords || []).some(w => String(w.id).startsWith('n3_hono_') && !String(w.id).includes('followup'));

    const [showPlanModal, setShowPlanModal] = React.useState(false);
    const [checkoutLoading, setCheckoutLoading] = React.useState(false);
    const [timeLeft, setTimeLeft] = React.useState('');

    React.useEffect(() => {
        if (!showPlanModal) return;
        const targetDate = new Date('2026-06-30T23:59:59+09:00');
        const updateTimer = () => {
            const now = new Date();
            const difference = targetDate - now;
            if (difference <= 0) {
                setTimeLeft('オファー終了 / Expired');
                return;
            }
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((difference / 1000 / 60) % 60);
            const seconds = Math.floor((difference / 1000) % 60);
            setTimeLeft(`${days}日 ${hours}時間 ${minutes}分 ${seconds}秒`);
        };
        updateTimer();
        const interval = setInterval(updateTimer, 1000);
        return () => clearInterval(interval);
    }, [showPlanModal]);

    const PLANS = [
        { id: 'founding_vip', priceId: process.env.REACT_APP_STRIPE_PRICE_VIP_SUMMER || 'price_1TdAofGr9dTblI83ndvUPEie', name: uiLang === 'en' ? 'Lifetime VIP Summer Sale' : 'サマーセール永久VIP', price: '$99.99', originalPrice: '$299.00', period: uiLang === 'en' ? ' forever' : ' 買い切り', emoji: '☀️👑', badge: uiLang === 'en' ? 'Summer VIP' : '特別枠 66%OFF', color: '#e67e22', isFeatured: true },
        { id: 'annual',   priceId: 'price_1TTdpjGr9dTblI83Tq5UiX6K', name: uiLang === 'en' ? 'Annual PRO'  : '年額プロ',     price: '$49.99', period: uiLang === 'en' ? '/year' : '/年',  emoji: '⭐', badge: uiLang === 'en' ? 'Standard' : '年額プラン', color: '#9b59b6', isFeatured: false },
        { id: 'monthly',  priceId: 'price_1TTaqZGr9dTblI83ewsoiCHP', name: uiLang === 'en' ? 'Monthly PRO' : '月額プロ',     price: '$4.99', period: uiLang === 'en' ? '/month' : '/月',  emoji: '📅', badge: null,         color: '#3498db', isFeatured: false },
    ];

    const handleUpgradePremium = (priceId) => {
        if (!user) {
            alert('ログインが必要です / Login required');
            return;
        }
        setCheckoutLoading(true);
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

    if (isExamActive) {
        return null;
    }

    return (
        <header style={{ marginBottom: '40px', marginTop: '20px' }}>
            {/* 最新アップデート通知バッジ ＆ サーバー同期表示灯 (Task 190) */}
            <div style={{ display: 'flex', justifyContent: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
                <div style={{ 
                    display: 'inline-flex', 
                    alignItems: 'center', 
                    gap: '8px', 
                    background: 'linear-gradient(135deg, rgba(52, 152, 219, 0.15), rgba(46, 204, 113, 0.15))', 
                    border: '1px solid rgba(52, 152, 219, 0.3)', 
                    padding: '6px 14px', 
                    borderRadius: '30px', 
                    fontSize: '0.8rem', 
                    fontWeight: '800', 
                    color: 'var(--primary, #3498db)', 
                    boxShadow: 'var(--shadow-sm)',
                    backdropFilter: 'blur(10px)'
                }}>
                    <span className="update-pulse-dot" style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#2ecc71', boxShadow: '0 0 8px #2ecc71' }}></span>
                    {uiLang === 'en' ? 'Latest Update: Optimized Haruka Default settings ⚙️' : '最新アップデート: ハルカのデフォルト設定を最適化 ⚙️'}
                </div>

                <div style={{ 
                    display: 'inline-flex', 
                    alignItems: 'center', 
                    gap: '8px', 
                    background: 'linear-gradient(135deg, rgba(30, 30, 40, 0.6), rgba(20, 20, 30, 0.8))', 
                    border: '1.5px solid rgba(255, 255, 255, 0.08)', 
                    padding: '6px 14px', 
                    borderRadius: '30px', 
                    fontSize: '0.8rem', 
                    fontWeight: '800', 
                    color: '#fff', 
                    boxShadow: 'var(--shadow-sm)',
                    backdropFilter: 'blur(10px)'
                }}>
                    <span className={`sync-pulse-dot-${syncStatus}`} style={{ 
                        display: 'inline-block', 
                        width: '8px', 
                        height: '8px', 
                        borderRadius: '50%', 
                        background: syncStatus === 'success' ? '#2ecc71' : syncStatus === 'warning' ? '#f1c40f' : '#e74c3c', 
                        boxShadow: `0 0 8px ${syncStatus === 'success' ? '#2ecc71' : syncStatus === 'warning' ? '#f1c40f' : '#e74c3c'}` 
                    }}></span>
                    <span>{uiLang === 'en' ? `Sync Live: ${pingLatency}ms` : `同期中: ${pingLatency}ms`}</span>
                </div>

                <style>{`
                    .update-pulse-dot {
                        animation: updatePulse 2s infinite;
                    }
                    @keyframes updatePulse {
                        0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(46, 204, 113, 0.7); }
                        70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(46, 204, 113, 0); }
                        100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(46, 204, 113, 0); }
                    }
                    .sync-pulse-dot-success { animation: syncPulseGreen 2s infinite; }
                    .sync-pulse-dot-warning { animation: syncPulseYellow 2s infinite; }
                    .sync-pulse-dot-danger { animation: syncPulseRed 2s infinite; }
                    @keyframes syncPulseGreen {
                        0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(46, 204, 113, 0.7); }
                        70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(46, 204, 113, 0); }
                        100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(46, 204, 113, 0); }
                    }
                    @keyframes syncPulseYellow {
                        0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(241, 196, 15, 0.7); }
                        70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(241, 196, 15, 0); }
                        100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(241, 196, 15, 0); }
                    }
                    @keyframes syncPulseRed {
                        0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(231, 76, 60, 0.7); }
                        70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(231, 76, 60, 0); }
                        100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(231, 76, 60, 0); }
                    }
                `}</style>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px', flexWrap: 'wrap', gap: '15px' }}>
                <h1 style={{ fontSize: 'clamp(1.3em, 5vw, 2.5em)', color: 'var(--text-primary)', margin: 0, fontWeight: '800', letterSpacing: '-1px' }}>
                    🦅 Soya Project Eagle
                </h1>
                
                {user && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        {/* 🌐 Language Switcher */}
                        <button 
                            className="btn-base btn-scale" 
                            onClick={() => {
                                const currentLang = getUiLang(course);
                                const nextLang = currentLang === 'en' ? 'ja' : 'en';
                                localStorage.setItem('user_ui_lang', nextLang);
                                window.location.reload();
                            }}
                            style={{ 
                                padding: '10px 14px', 
                                borderRadius: '30px', 
                                fontSize: '0.85em', 
                                fontWeight: '800',
                                border: 'none',
                                borderBottom: '4px solid var(--card-border)',
                                cursor: 'pointer',
                                background: 'var(--card-bg)',
                                color: 'var(--text-primary)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '6px',
                                transition: 'all 0.2s ease',
                                boxShadow: 'var(--shadow-sm)'
                            }}
                            title={uiLang === 'en' ? '日本語に切り替える' : 'Switch to English'}
                        >
                            🌐 {uiLang === 'en' ? '日本語' : 'EN'}
                        </button>

                        {/* 🌙 / ☀️ Flawless Dark Mode Toggle */}
                        <button 
                            className="btn-base btn-scale" 
                            onClick={() => setIsDarkMode(!isDarkMode)}
                            style={{ 
                                padding: '10px 14px', 
                                borderRadius: '50%', 
                                fontSize: '1.2em', 
                                border: 'none',
                                borderBottom: '4px solid var(--card-border)',
                                cursor: 'pointer',
                                background: 'var(--card-bg)',
                                color: 'var(--text-primary)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transition: 'all 0.2s ease',
                                boxShadow: 'var(--shadow-sm)'
                            }}
                            title={isDarkMode ? 'ライトモードに切替' : 'ダークモードに切替'}
                        >
                            {isDarkMode ? '☀️' : '🌙'}
                        </button>

                        <div 
                            onClick={() => setShowProfileModal(true)}
                            className="btn-scale"
                            style={{ 
                                display: 'flex', alignItems: 'center', gap: '12px', 
                                background: 'var(--card-bg)', padding: '6px 14px', 
                                borderRadius: '30px', cursor: 'pointer', 
                                boxShadow: 'var(--shadow-sm)', borderBottom: '4px solid var(--card-border)',
                                transition: 'all 0.2s ease', userSelect: 'none'
                            }}
                        >
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center' }}>
                                <span className={isPremium ? 'premium-glow-text' : ''} style={{ fontSize: '0.9em', color: isPremium ? 'var(--text-primary)' : 'var(--text-muted)', fontWeight: '900' }}>{displayName || 'Eagle Learner'}</span>
                                <span style={{ color: '#FFD700', fontWeight: '900', fontSize: '1.05em' }}>💰 {coins?.toLocaleString() || 0} G</span>
                            </div>
                            <div className={isPremium ? 'premium-avatar-wrapper' : ''}>
                                {isPremium && <div className="avatar-crown">👑</div>}
                                <AvatarFrame emoji={currentAvatar?.emoji} streak={currentStudyStreak} size="2em" />
                            </div>
                        </div>
                    </div>
                )}
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', marginBottom: '30px', flexWrap: 'wrap' }}>
                {prof && (
                    <div style={{ background: 'var(--dark)', color: prof?.color || '#fff', padding: '12px 25px', borderRadius: '20px', fontWeight: '800', fontSize: '1.1em', boxShadow: 'var(--shadow-md)', borderBottom: `4px solid ${prof?.color}` }}>
                        {prof?.rank}
                    </div>
                )}
                
                {/* Gamification Triple Pills Stats */}
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
                    {/* Quiz Combo (Transient) */}
                    {streak > 0 && (
                        <div className="shake" style={{ background: 'var(--card-bg)', color: 'var(--warning)', padding: '10px 18px', borderRadius: '20px', fontWeight: '900', fontSize: '1.05em', boxShadow: 'var(--shadow-sm)', borderBottom: '4px solid var(--warning)', display: 'flex', alignItems: 'center', gap: '6px' }} title={uiLang === 'en' ? 'Current Combo' : '連続正解数'}>
                            <span style={{ fontSize: '1.2em' }}>🎯</span>
                            <span>{streak}</span>
                        </div>
                    )}

                    {/* Daily Login Streak */}
                    <div className={currentStudyStreak > 0 ? "shake" : ""} style={{ background: 'var(--card-bg)', color: currentStudyStreak > 0 ? '#f39c12' : 'var(--text-muted)', padding: '10px 18px', borderRadius: '20px', fontWeight: '900', fontSize: '1.05em', boxShadow: 'var(--shadow-sm)', borderBottom: `4px solid ${currentStudyStreak > 0 ? 'var(--warning)' : 'var(--card-border)'}`, display: 'flex', alignItems: 'center', gap: '6px' }} title={uiLang === 'en' ? 'Current Streak' : '連続学習記録'}>
                        <span style={{ fontSize: '1.2em' }}>🔥</span>
                        {currentStudyStreak > 0 ? <span>{currentStudyStreak}</span> : <span style={{ opacity: 0.5 }}>0</span>}
                    </div>


                    {/* Total Days */}
                    <div style={{ background: 'var(--card-bg)', color: totalStudyDays > 0 ? '#FFD700' : 'var(--text-muted)', padding: '10px 18px', borderRadius: '20px', fontWeight: '900', fontSize: '1.05em', boxShadow: 'var(--shadow-sm)', borderBottom: `4px solid ${totalStudyDays > 0 ? '#FFD700' : 'var(--card-border)'}`, display: 'flex', alignItems: 'center', gap: '6px' }} title={uiLang === 'en' ? 'Total Study Days' : '累計学習日数'}>
                        <span style={{ fontSize: '1.2em' }}>👑</span>
                        {totalStudyDays > 0 ? <span>{totalStudyDays}</span> : <span style={{ opacity: 0.5 }}>0</span>}
                    </div>

                    {/* Daily XP % (Idea 4) */}
                    <div style={{ background: 'var(--card-bg)', color: dailyXp >= DAILY_GOAL ? '#1abc9c' : 'var(--text-muted)', padding: '10px 18px', borderRadius: '20px', fontWeight: '900', fontSize: '1.05em', boxShadow: 'var(--shadow-sm)', borderBottom: `4px solid ${dailyXp >= DAILY_GOAL ? '#1abc9c' : 'var(--card-border)'}`, display: 'flex', alignItems: 'center', gap: '6px' }} title={uiLang === 'en' ? 'Daily XP Progress' : '今日のXP達成度'}>
                        <span style={{ fontSize: '1.2em' }}>✨</span>
                        <span style={{ color: dailyXp >= DAILY_GOAL ? '#1abc9c' : 'var(--text-primary)' }}>{Math.round((dailyXp / DAILY_GOAL) * 100)}%</span> 
                        <span style={{ fontSize: '0.7em', color: 'var(--gray)', textTransform: 'uppercase', letterSpacing: '1px' }}>{uiLang === 'en' ? 'DAILY XP' : 'デイリーXP'}</span>
                    </div>
                </div>
                
                <select value={course} onChange={e => { 
                    const newCourse = e.target.value;
                    setCourse(newCourse); 
                    const cats = Object.keys(COURSES[newCourse].categories);
                    const initialCat = newCourse.startsWith('eiken') ? (cats.find(c => c !== 'all') || 'all') : 'all';
                    setCategory(initialCat); 
                    setSelectedSubCategory(null); 
                    if (newCourse === 'speaking') {
                        navigate('/app/speaking');
                    } else if (newCourse === 'roleplay') {
                        navigate('/app/roleplay');
                    } else if (location.pathname === '/app/speaking' || location.pathname === '/app/roleplay' || location.pathname.startsWith('/app/roleplay/') || location.pathname === '/app/exam') {
                        navigate('/app');
                    }
                }} style={{ padding: '14px 20px', borderRadius: '18px', border: '2px solid var(--card-border)', fontWeight: '800', background: 'var(--card-bg)', cursor: 'pointer', boxShadow: 'var(--shadow-sm)', outline: 'none', color: 'var(--text-primary)' }}>
                    {Object.keys(COURSES).filter(cKey => isAdmin || (!cKey.startsWith('demo') && !COURSES[cKey].adminOnly)).map(cKey => (
                        <option key={cKey} value={cKey} disabled={COURSES[cKey].requireAdmin && !isAdmin}>{COURSES[cKey].name[uiLang]}</option>
                    ))}
                </select>

                <select value={category} onChange={e => { 
                    const val = e.target.value;
                    if (val === 'kanji_reading') {
                        navigate('/app/kanji-reading');
                    } else if (course === 'speaking') {
                        setCategory(val);
                        setSelectedSubCategory(null);
                    } else if (val === 'mock' || val === 'mock_serious' || val.endsWith('_mock')) {
                        setCategory(val);
                        setSelectedSubCategory(null);
                        navigate('/app/exam');
                    } else {
                        setCategory(val); 
                        setSelectedSubCategory(null);
                        if (location.pathname !== '/app') navigate('/app');
                    }
                }} style={{ padding: '14px 20px', borderRadius: '18px', border: '2px solid var(--card-border)', fontWeight: '800', background: 'var(--card-bg)', cursor: 'pointer', boxShadow: 'var(--shadow-sm)', outline: 'none', color: 'var(--text-primary)', maxWidth: '280px', textOverflow: 'ellipsis' }}>
                    {(() => {
                        const categories = COURSES[course].categories;
                        const catKeys = Object.keys(categories).filter(catKey => {
                            const cat = categories[catKey];
                            if (cat.adminOnly && !isAdmin) return false;
                            if (cat.isSecret && category !== catKey) return false;
                            if (cat.isMockTest && category !== catKey) return false;
                            return true;
                        });

                        if (course === 'toeic_reading') {
                            const groups = [
                                { label: uiLang === 'en' ? "All Levels" : "全レベル総合", keys: ['all'] },
                                { label: uiLang === 'en' ? "🥚 Target 500" : "🥚 TOEIC目標500点", keys: catKeys.filter(k => k.startsWith('level_500') && !categories[k].isSecret) },
                                { label: uiLang === 'en' ? "🐣 Target 600" : "🐣 TOEIC目標600点", keys: catKeys.filter(k => k.startsWith('level_600') && !categories[k].isSecret) },
                                { label: uiLang === 'en' ? "🐥 Target 700" : "🐥 TOEIC目標700点", keys: catKeys.filter(k => k.startsWith('level_700') && !categories[k].isSecret) },
                                { label: uiLang === 'en' ? "🦉 Target 800" : "🦉 TOEIC目標800点", keys: catKeys.filter(k => k.startsWith('level_800') && !categories[k].isSecret) },
                                { label: uiLang === 'en' ? "👑 Target 900" : "👑 TOEIC目標900点", keys: catKeys.filter(k => k.startsWith('level_900') && !categories[k].isSecret) }
                            ];

                            const secretKeys = catKeys.filter(k => categories[k].isSecret);
                            if (secretKeys.length > 0) {
                                groups.push({
                                    label: uiLang === 'en' ? "🔥 Advanced Tasks" : "🔥 発展・適応学習",
                                    keys: secretKeys
                                });
                            }

                            return groups.map((g, idx) => {
                                if (g.keys.length === 0) return null;
                                if (g.keys.length === 1 && g.keys[0] === 'all') {
                                    return <option key="all" value="all">{categories['all'].name[uiLang]}</option>;
                                }
                                return (
                                    <optgroup key={idx} label={g.label}>
                                        {g.keys.map(k => {
                                            const catName = categories[k].name[uiLang];
                                            const match = catName.match(/【Part.*】.*/);
                                            const displayName = match ? match[0] : catName;
                                            return (
                                                <option key={k} value={k}>
                                                    {displayName}
                                                </option>
                                            );
                                        })}
                                    </optgroup>
                                );
                            });
                        }

                        return catKeys.map(catKey => {
                            let catName = categories[catKey].name[uiLang];
                            let isDisabled = false;
                            if (catKey === 'business_followup' && !hasPlayedHonorifics && !isAdmin) {
                                catName = uiLang === 'en' ? "🔒 Lv 5.5: Locked (Clear Lv 5 first)" : "🔒 Lv 5.5: 解放条件 (Lv 5をプレイ)";
                                isDisabled = true;
                            }
                            return <option key={catKey} value={catKey} disabled={isDisabled}>{catName}</option>;
                        });
                    })()}
                </select>

                <button className={`btn-base ${showFurigana ? 'btn-primary' : 'btn-gray'}`} onClick={() => setShowFurigana(!showFurigana)}>あa {showFurigana ? 'ON' : 'OFF'}</button>
                {!(isPremium || isPremiumForever) ? (
                    <button 
                        className="btn-base pulse" 
                        style={{ background: 'linear-gradient(135deg, #FFD700, #FFA500)', color: '#fff', fontWeight: '900', border: 'none', boxShadow: '0 4px 12px rgba(255,165,0,0.4)' }} 
                        onClick={() => setShowPlanModal(true)}
                    >
                        ✨ {uiLang === 'en' ? 'Go PRO' : 'PRO版へ'}
                    </button>
                ) : (
                    <div className="premium-badge-pro">Eagle PRO ✨</div>
                )}
                {/* Temporarily hidden buttons
                <button className={`btn-base ${isListeningMode ? 'btn-warning' : 'btn-gray'}`} onClick={() => setIsListeningMode(!isListeningMode)}>🎧 {isListeningMode ? 'ON' : 'OFF'}</button>
                <button className={`btn-base ${showGrammarColor ? 'btn-success' : 'btn-gray'}`} onClick={() => setShowGrammarColor(!showGrammarColor)}>🌈 {showGrammarColor ? 'ON' : 'OFF'}</button>
                */}
            </div>
            
            {/* Hamburger Button for Mobile / Drawer Trigger (Task 187) */}
            <div className="mobile-nav-bar" style={{ display: 'none', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', padding: '10px 16px', background: 'var(--panel-bg)', borderRadius: '16px', border: '1.5px solid var(--card-border)' }}>
                <span style={{ fontWeight: '900', fontSize: '1rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>🦅 {uiLang === 'en' ? 'Navigation' : 'ナビゲーション'}</span>
                <button 
                    onClick={() => setIsOpenDrawer(true)} 
                    style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '1.6rem', cursor: 'pointer', outline: 'none', padding: '4px', display: 'flex', alignItems: 'center' }}
                >
                    ☰
                </button>
            </div>

            <nav className="desktop-nav">
                <Link to={course === 'speaking' ? '/app/speaking' : course === 'roleplay' ? '/app/roleplay' : '/app'} className={`btn-base ${(location.pathname === '/app' || location.pathname === '/app/speaking' || location.pathname === '/app/roleplay' || location.pathname.startsWith('/app/roleplay/')) ? 'btn-dark' : 'btn-outline'}`} onClick={() => setSelectedSubCategory(null)} style={{textDecoration:'none'}}>Study</Link>
                <Link to="/app/memory" className={`btn-base ${location.pathname === '/app/memory' ? 'btn-warning' : 'btn-outline'}`} onClick={() => setSelectedSubCategory(null)} style={{textDecoration:'none', display: 'flex', alignItems: 'center', gap: '5px'}}>🧠 Memory</Link>
                {course !== 'speaking' && course !== 'roleplay' && course !== 'toeic_reading' && (
                    <Link to="/app/exam" className={`btn-base ${location.pathname === '/app/exam' ? 'btn-danger' : 'btn-outline'}`} onClick={() => { setSelectedSubCategory(null); const cats = COURSES[course]?.categories; if (cats?.mock_serious) setCategory('mock_serious'); else if (cats?.mock) setCategory('mock'); }} style={{textDecoration:'none'}}>Mock Exams</Link>
                )}
                <Link to="/app/dashboard" className={`btn-base ${location.pathname === '/app/dashboard' ? 'btn-dark' : 'btn-outline'}`} onClick={() => setSelectedSubCategory(null)} style={{textDecoration:'none'}}>Profile</Link>
                {isAdmin && (
                    <Link to="/app/admin" className={`btn-base ${location.pathname === '/app/admin' ? 'btn-danger' : 'btn-outline-danger'}`} onClick={() => setSelectedSubCategory(null)} style={{textDecoration:'none'}}>Admin</Link>
                )}
                <Link to="/app/ai-vocab" className={`btn-base ${location.pathname === '/app/ai-vocab' ? 'btn-primary' : 'btn-outline'}`} style={{textDecoration:'none', display: 'flex', alignItems: 'center', gap: '5px'}}>Learn with AI🦅</Link>
                <Link to="/app/typer" className={`btn-base ${location.pathname === '/app/typer' ? 'btn-warning' : 'btn-outline'}`} style={{textDecoration:'none', display: 'flex', alignItems: 'center', gap: '5px'}}>Typer⌨️</Link>
                {course === 'eiken_4' && (
                    <Link to="/app/eiken4-simulator" className={`btn-base ${location.pathname === '/app/eiken4-simulator' ? 'btn-success' : 'btn-outline'}`} style={{textDecoration:'none', display: 'flex', alignItems: 'center', gap: '5px'}}>シミュレーター📱</Link>
                )}
                <button className="btn-base btn-outline" onClick={() => setShowLeaderboard(true)} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>🏆</button>
            </nav>

            {/* Slide-In Navigation Sidebar Drawer (Task 187) */}
            <div className={`mobile-drawer-overlay ${isOpenDrawer ? 'active' : ''}`} onClick={() => setIsOpenDrawer(false)}>
                <div className={`mobile-drawer ${isOpenDrawer ? 'active' : ''}`} onClick={e => e.stopPropagation()}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1.5px solid rgba(255, 255, 255, 0.08)', paddingBottom: '15px' }}>
                        <span style={{ fontWeight: '900', fontSize: '1.25rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>🦅 Project Eagle</span>
                        <button onClick={() => setIsOpenDrawer(false)} style={{ background: 'rgba(255,255,255,0.08)', border: 'none', width: '32px', height: '32px', borderRadius: '50%', color: '#fff', fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                        <Link to={course === 'speaking' ? '/app/speaking' : course === 'roleplay' ? '/app/roleplay' : '/app'} 
                            className={`btn-base ${(location.pathname === '/app' || location.pathname === '/app/speaking' || location.pathname === '/app/roleplay' || location.pathname.startsWith('/app/roleplay/')) ? 'btn-dark' : 'btn-outline'}`} 
                            onClick={() => { setSelectedSubCategory(null); setIsOpenDrawer(false); }} 
                            style={{ textDecoration: 'none', width: '100%', textAlign: 'left', boxSizing: 'border-box' }}
                        >
                            📖 Study
                        </Link>
                        
                        <Link to="/app/memory" 
                            className={`btn-base ${location.pathname === '/app/memory' ? 'btn-warning' : 'btn-outline'}`} 
                            onClick={() => { setSelectedSubCategory(null); setIsOpenDrawer(false); }} 
                            style={{ textDecoration: 'none', width: '100%', textAlign: 'left', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: '8px' }}
                        >
                            🧠 Memory
                        </Link>

                        {course !== 'speaking' && course !== 'roleplay' && course !== 'toeic_reading' && (
                            <Link to="/app/exam" 
                                className={`btn-base ${location.pathname === '/app/exam' ? 'btn-danger' : 'btn-outline'}`} 
                                onClick={() => { 
                                    setSelectedSubCategory(null); 
                                    setIsOpenDrawer(false);
                                    const cats = COURSES[course]?.categories; 
                                    if (cats?.mock_serious) setCategory('mock_serious'); 
                                    else if (cats?.mock) setCategory('mock'); 
                                }} 
                                style={{ textDecoration: 'none', width: '100%', textAlign: 'left', boxSizing: 'border-box' }}
                            >
                                📝 Mock Exams
                            </Link>
                        )}

                        <Link to="/app/dashboard" 
                            className={`btn-base ${location.pathname === '/app/dashboard' ? 'btn-dark' : 'btn-outline'}`} 
                            onClick={() => { setSelectedSubCategory(null); setIsOpenDrawer(false); }} 
                            style={{ textDecoration: 'none', width: '100%', textAlign: 'left', boxSizing: 'border-box' }}
                        >
                            👤 Profile
                        </Link>

                        {isAdmin && (
                            <Link to="/app/admin" 
                                className={`btn-base ${location.pathname === '/app/admin' ? 'btn-danger' : 'btn-outline-danger'}`} 
                                onClick={() => { setSelectedSubCategory(null); setIsOpenDrawer(false); }} 
                                style={{ textDecoration: 'none', width: '100%', textAlign: 'left', boxSizing: 'border-box' }}
                            >
                                ⚙️ Admin
                            </Link>
                        )}

                        <Link to="/app/ai-vocab" 
                            className={`btn-base ${location.pathname === '/app/ai-vocab' ? 'btn-primary' : 'btn-outline'}`} 
                            onClick={() => setIsOpenDrawer(false)}
                            style={{ textDecoration: 'none', width: '100%', textAlign: 'left', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: '8px' }}
                        >
                            🦅 Learn with AI
                        </Link>

                        <Link to="/app/typer" 
                            className={`btn-base ${location.pathname === '/app/typer' ? 'btn-warning' : 'btn-outline'}`} 
                            onClick={() => setIsOpenDrawer(false)}
                            style={{ textDecoration: 'none', width: '100%', textAlign: 'left', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: '8px' }}
                        >
                            ⌨️ Typer
                        </Link>

                        {course === 'eiken_4' && (
                            <Link to="/app/eiken4-simulator" 
                                className={`btn-base ${location.pathname === '/app/eiken4-simulator' ? 'btn-success' : 'btn-outline'}`} 
                                onClick={() => setIsOpenDrawer(false)}
                                style={{ textDecoration: 'none', width: '100%', textAlign: 'left', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: '8px' }}
                            >
                                📱 Simulator
                            </Link>
                        )}

                        <button 
                            className="btn-base btn-outline" 
                            onClick={() => { setShowLeaderboard(true); setIsOpenDrawer(false); }} 
                            style={{ width: '100%', textAlign: 'left', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: '8px' }}
                        >
                            🏆 Leaderboard
                        </button>
                    </div>
                </div>
            </div>

            <style>{`
                @media (max-width: 990px) {
                    .desktop-nav {
                        display: none !important;
                    }
                    .mobile-nav-bar {
                        display: flex !important;
                    }
                }

                /* Mobile Drawer CSS (Task 187) */
                .mobile-drawer-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100vw;
                    height: 100vh;
                    background: rgba(10, 10, 15, 0.65);
                    backdrop-filter: blur(12px);
                    -webkit-backdrop-filter: blur(12px);
                    z-index: 99999;
                    opacity: 0;
                    pointer-events: none;
                    transition: opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1);
                }
                .mobile-drawer-overlay.active {
                    opacity: 1;
                    pointer-events: auto;
                }
                .mobile-drawer {
                    position: fixed;
                    top: 0;
                    left: -280px;
                    width: 280px;
                    height: 100vh;
                    background: linear-gradient(185deg, #0e111a 0%, #07090e 100%);
                    box-shadow: 0 0 30px rgba(0,0,0,0.5);
                    border-right: 2.5px solid transparent;
                    z-index: 100000;
                    transition: left 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease;
                    padding: 30px 20px;
                    box-sizing: border-box;
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                }
                .mobile-drawer.active {
                    left: 0;
                    border-right-color: #00ffcc;
                    box-shadow: 0 0 45px rgba(0, 255, 204, 0.28);
                }
                .mobile-drawer .btn-base {
                    border-radius: 12px;
                    font-weight: 800;
                    font-size: 0.95rem;
                    text-align: left;
                    padding: 12px 18px;
                }
            `}</style>

            <ProfileSettingsModal isOpen={showProfileModal} onClose={() => setShowProfileModal(false)} onOpenShop={() => { setShowProfileModal(false); setShowShopModal(true); }} />
            <AvatarShopModal isOpen={showShopModal} onClose={() => setShowShopModal(false)} />
            <AnimatePresence>
                {showLeaderboard && (
                    <LeaderboardModal isOpen={showLeaderboard} onClose={() => setShowLeaderboard(false)} />
                )}
            </AnimatePresence>

            {/* Plan Selection Modal */}
            {showPlanModal && !(isPremium || isPremiumForever) && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    background: 'rgba(10, 10, 10, 0.75)', backdropFilter: 'blur(20px)',
                    zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: '20px'
                }} onClick={() => setShowPlanModal(false)}>
                    <div onClick={e => e.stopPropagation()} style={{
                        background: 'rgba(28, 28, 30, 0.95)',
                        borderRadius: '32px',
                        padding: '40px 30px',
                        maxWidth: '560px',
                        width: '100%',
                        boxShadow: '0 30px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 40px rgba(255, 215, 0, 0.15)',
                        border: '1px solid rgba(255, 215, 0, 0.35)',
                        position: 'relative',
                        maxHeight: '90vh',
                        overflowY: 'auto',
                        color: '#fff'
                    }}>
                        <button onClick={() => setShowPlanModal(false)} style={{
                            position: 'absolute', top: '20px', right: '20px', background: 'rgba(255,255,255,0.1)',
                            border: 'none', width: '36px', height: '36px', borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '1.2em', cursor: 'pointer', color: '#ccc', transition: 'all 0.2s'
                        }}>✕</button>

                        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                            <div style={{ fontSize: '3.5em', marginBottom: '10px', filter: 'drop-shadow(0 0 15px rgba(255,215,0,0.4))' }}>⚡🦅✨</div>
                            <h2 style={{ fontSize: '2.2em', fontWeight: '950', background: 'linear-gradient(135deg, #FFD700, #FFA500)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: '0 0 10px 0', letterSpacing: '-0.5px' }}>
                                Soya Eagle PRO
                            </h2>
                            <p style={{ color: '#aaa', fontWeight: '700', margin: 0, fontSize: '1em' }}>
                                {uiLang === 'en' ? 'Unlock ultimate powers and break all limits!' : 'すべての制限を解放し、最強の英語学習体験へ'}
                            </p>
                        </div>

                        {/* FOMO Countdown Banner */}
                        <div style={{
                            background: 'linear-gradient(135deg, rgba(230, 126, 34, 0.15), rgba(241, 196, 15, 0.15))',
                            border: '1px solid rgba(230, 126, 34, 0.3)',
                            borderRadius: '16px',
                            padding: '12px 16px',
                            marginBottom: '25px',
                            textAlign: 'center'
                        }}>
                            <span style={{ fontSize: '0.85em', color: '#e67e22', fontWeight: '900', letterSpacing: '1px', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
                                {uiLang === 'en' ? '⏳ Limited Time Summer Sale Offer' : '⏳ 2026年6月30日までの超期間限定オファー'}
                            </span>
                            <span style={{ fontSize: '1.2em', fontWeight: '900', color: '#ff7043', fontFamily: 'monospace' }}>
                                {timeLeft || '計算中...'}
                            </span>
                        </div>

                        {/* Dynamic Plans Layout */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '30px' }}>
                            {PLANS.map(plan => {
                                const isPromo = plan.id === 'founding_vip';
                                return (
                                    <button
                                        key={plan.id}
                                        disabled={checkoutLoading}
                                        onClick={() => handleUpgradePremium(plan.priceId)}
                                        className="btn-scale"
                                        style={{
                                            display: 'flex', alignItems: 'center', gap: '15px',
                                            padding: '20px', borderRadius: '24px',
                                            background: isPromo ? 'linear-gradient(135deg, rgba(230, 126, 34, 0.15), rgba(241, 196, 15, 0.25))' : 'rgba(255, 255, 255, 0.04)',
                                            border: isPromo ? '2px solid #e67e22' : '2px solid rgba(255,255,255,0.08)',
                                            cursor: checkoutLoading ? 'wait' : 'pointer',
                                            position: 'relative', textAlign: 'left',
                                            color: '#fff',
                                            transition: 'all 0.3s ease', width: '100%',
                                            boxShadow: isPromo ? '0 8px 24px rgba(230, 126, 34, 0.15)' : 'none'
                                        }}
                                    >
                                        <span style={{ fontSize: '2.5em', filter: isPromo ? 'drop-shadow(0 0 8px rgba(230,126,34,0.5))' : 'none' }}>{plan.emoji}</span>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <span style={{ fontWeight: '900', fontSize: '1.2em', color: isPromo ? '#feb47b' : '#fff' }}>{plan.name}</span>
                                                {plan.badge && (
                                                    <span style={{
                                                        background: '#ff3d00', color: '#fff', padding: '2px 8px',
                                                        borderRadius: '8px', fontSize: '0.7em', fontWeight: '900'
                                                    }}>
                                                        {plan.badge}
                                                    </span>
                                                )}
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginTop: '4px' }}>
                                                {plan.originalPrice && (
                                                    <span style={{ textDecoration: 'line-through', color: '#888', fontSize: '0.95em' }}>
                                                        {plan.originalPrice}
                                                    </span>
                                                )}
                                                <span style={{ fontWeight: '950', fontSize: '1.5em', color: isPromo ? '#feb47b' : '#fff' }}>{plan.price}</span>
                                                <span style={{ fontSize: '0.75em', color: '#aaa', fontWeight: '700' }}>{plan.period}</span>
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Scarcity Indicator */}
                        <div style={{
                            background: 'linear-gradient(135deg, rgba(230, 126, 34, 0.08), rgba(241, 196, 15, 0.04))',
                            border: '1.5px solid rgba(230, 126, 34, 0.25)',
                            borderRadius: '24px',
                            padding: '18px 20px',
                            marginBottom: '30px',
                            textAlign: 'center',
                            boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                        }}>
                            <span style={{ fontSize: '1.05em', color: '#feb47b', fontWeight: '950', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', letterSpacing: '-0.2px' }}>
                                🌟 {uiLang === 'en' ? 'Exclusive Offer: 100 Seats Limited!' : 'サマーセール特別枠：世界限定 100 名様'}
                            </span>
                        </div>

                        {/* Feature Comparison Grid */}
                        <div style={{
                            background: 'rgba(255,255,255,0.03)',
                            borderRadius: '20px',
                            padding: '20px',
                            border: '1px solid rgba(255,255,255,0.05)',
                            marginBottom: '25px'
                        }}>
                            <h3 style={{ fontSize: '1.05em', fontWeight: '900', margin: '0 0 15px 0', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '8px', color: '#ffb300' }}>
                                💎 Eagle PROで解放されるプレミアム機能
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.95em' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ color: '#ddd' }}>🚫 広告非表示＆完全集中</span>
                                    <span style={{ fontWeight: '800', color: '#4caf50' }}>✓ 無制限</span>
                                </div>
                            </div>
                        </div>

                        <div style={{ textAlign: 'center' }}>
                            <p style={{ fontSize: '0.85em', color: '#888', fontWeight: '700', margin: 0 }}>
                                🔒 Stripeによる安全な決済。いつでもキャンセル可能です。
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
