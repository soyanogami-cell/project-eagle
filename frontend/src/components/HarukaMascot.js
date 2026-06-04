import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { harukaQuotes } from '../data/harukaQuotes';
import { playHarukaVoice, isHarukaVoiceEnabled } from '../utils/audio';
import { motion, AnimatePresence } from 'framer-motion';
import './HarukaMascot.css';

const HarukaMascot = ({ mode = 'dashboard', correctStatus = null, targetLevel = 'level_500', course = null }) => {
    const { 
        intimacyXP, 
        harukaAffectionLevel, 
        harukaRole, 
        masteredWords,
        triggerHarukaPresent,
        sessionProgress,
        currentStudyStreak
    } = useContext(AppContext);

    // Task 71: 表情切り替えエンジン ( 進捗 / 弱点 / サボり度連動 )
    const getDynamicAvatar = () => {
        if (correctStatus === true || sessionProgress >= 100) {
            return '/images/haruka_happy.png';
        }
        if (correctStatus === false) {
            return '/images/haruka_angry.png';
        }
        // Streak is 0 = Sabotage/lazy state
        if (currentStudyStreak === 0) {
            return '/images/haruka_angry.png'; // Angry expression due to laziness
        }
        // Blushing based on intimacy
        if (harukaAffectionLevel === 3) {
            return '/images/haruka_blushing.png';
        }
        return '/images/haruka_tsundere.png';
    };

    const defaultAvatar = getDynamicAvatar();

    const [quote, setQuote] = useState('');
    const [visible, setVisible] = useState(false);
    const [poseClass, setPoseClass] = useState('hover-float');
    const [avatarSrc, setAvatarSrc] = useState(defaultAvatar);
    const [displayedQuote, setDisplayedQuote] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [particles, setParticles] = useState([]);
    const [isMinimized, setIsMinimized] = useState(() => {
        return localStorage.getItem('harukaMascotMinimized') === 'true';
    });
    const [voiceEnabled, setVoiceEnabled] = useState(isHarukaVoiceEnabled());
    const [animTrigger, setAnimTrigger] = useState(0);
    const [isTemporarilyExpanded, setIsTemporarilyExpanded] = useState(false);

    // Modals states
    const [showVowModal, setShowVowModal] = useState(false); // Task 78
    const [showGuaranteeModal, setShowGuaranteeModal] = useState(false); // Task 76
    const [showCelebrationModal, setShowCelebrationModal] = useState(false); // Task 72
    const [showPriorExamModal, setShowPriorExamModal] = useState(false); // Task 73

    const [prevAffectionLevel, setPrevAffectionLevel] = useState(null);
    const [prevRole, setPrevRole] = useState(null);

    // Initialize previous states
    useEffect(() => {
        if (harukaAffectionLevel && prevAffectionLevel === null) {
            setPrevAffectionLevel(harukaAffectionLevel);
        }
        if (harukaRole && prevRole === null) {
            setPrevRole(harukaRole);
        }
    }, [harukaAffectionLevel, harukaRole]);

    // Task 77: ICS download completed listener praise bubble
    useEffect(() => {
        const checkIcsTrigger = setInterval(() => {
            if (localStorage.getItem('ics_download_triggered') === 'true') {
                localStorage.removeItem('ics_download_triggered');
                setQuote(isEn 
                    ? "🗓️ Pacing plan successfully added! Setting up scheduling is the signature routine of high-scorers!" 
                    : "🗓️ カレンダー登録完了ね！素晴らしい段取り力。合格へのロードマップは確実に動き出したわ！");
                setVisible(true);
                setPoseClass('haruka-jump');
                setAvatarSrc('/images/haruka_happy.png');
                setTimeout(() => {
                    setPoseClass('hover-float');
                    setAvatarSrc(getDynamicAvatar());
                }, 3000);
            }
        }, 1000);
        return () => clearInterval(checkIcsTrigger);
    }, [harukaAffectionLevel]);

    // Task 72: Cheering pop-up when progress reaches 100%
    useEffect(() => {
        if (sessionProgress >= 100) {
            setShowCelebrationModal(true);
            playHarukaVoice('levelup');
        }
    }, [sessionProgress]);

    // Task 73: Prior Exam Day 1 messages pop-up
    useEffect(() => {
        const daysToExam = localStorage.getItem('days_to_exam');
        if (daysToExam === '1') {
            setShowPriorExamModal(true);
        }
    }, []);

    // Affection level up monitor
    useEffect(() => {
        if (prevAffectionLevel !== null && harukaAffectionLevel > prevAffectionLevel) {
            playHarukaVoice('levelup');
            setPrevAffectionLevel(harukaAffectionLevel);
            triggerHarukaPresent('levelup', 300);

            setQuote(harukaAffectionLevel === 3 
                ? "えっ！？あなたのおかげで、なんだか胸がドキドキする…これが、親密度アップってやつなの…！？" 
                : "ふん、少しは私との距離が縮まったと思ってるわけ？まあ、親密度レベルアップをお祝いしてあげるわ！");
            setVisible(true);
            setPoseClass('haruka-jump');
            setAvatarSrc('/images/haruka_happy.png');
            setAnimTrigger(prev => prev + 1);
            setTimeout(() => {
                setPoseClass('hover-float');
                setAvatarSrc(getDynamicAvatar());
            }, 3000);
        }
    }, [harukaAffectionLevel, prevAffectionLevel]);

    // Promotion monitor
    useEffect(() => {
        if (prevRole !== null && harukaRole !== prevRole) {
            playHarukaVoice('promotion');
            setPrevRole(harukaRole);
            triggerHarukaPresent('promotion', 500, harukaRole);

            setQuote("おめでとう！学習実績が認められて、私の役職もついにワンランク昇進よ！これからも優秀なパートナーでいてね！");
            setVisible(true);
            setPoseClass('haruka-jump');
            setAvatarSrc('/images/haruka_happy.png');
            setAnimTrigger(prev => prev + 1);
            setTimeout(() => {
                setPoseClass('hover-float');
                setAvatarSrc(getDynamicAvatar());
            }, 3000);
        }
    }, [harukaRole, prevRole]);

    const isEn = location.pathname.endsWith('-en');

    // Quote updating engine
    const updateQuote = (isManualClick = false) => {
        if (isMinimized) return;

        setVisible(false);

        if (isManualClick) {
            playHarukaVoice('tap', harukaAffectionLevel);
            setAnimTrigger(prev => prev + 1);

            if (harukaAffectionLevel === 3) {
                setPoseClass('haruka-nade-nade');
                setAvatarSrc('/images/haruka_happy.png');
                triggerBashfulParticles();
                setTimeout(() => {
                    setPoseClass('hover-float');
                    setAvatarSrc(getDynamicAvatar());
                }, 1500);
            } else {
                setPoseClass('haruka-bashful');
                triggerBashfulParticles();
                setTimeout(() => {
                    setPoseClass('hover-float');
                }, 1200);
            }
        }

        setTimeout(() => {
            let selectedQuote = '';
            const isToeic = course && (course === 'toeic' || course === 'toeic_reading' || String(course).includes('toeic'));
            const isJlpt = course && (course.startsWith('n') || course.startsWith('jlpt') || String(course).includes('jlpt'));
            const courseType = isToeic ? 'toeic' : (isJlpt ? 'jlpt' : 'general');
            
            if (mode === 'quiz') {
                if (correctStatus === true) {
                    if (isMinimized) {
                        setIsTemporarilyExpanded(true);
                    }
                    const rawList = harukaQuotes.correct[`affection_${harukaAffectionLevel}`] || harukaQuotes.correct.affection_1;
                    const quotesList = rawList.filter(q => q.type === 'general' || q.type === courseType);
                    const finalQuotes = quotesList.length > 0 ? quotesList : rawList;

                    const idx = Math.floor(Math.random() * finalQuotes.length);
                    selectedQuote = finalQuotes[idx].text;
                    setPoseClass('haruka-jump');
                    setAvatarSrc('/images/haruka_happy.png');
                    setAnimTrigger(prev => prev + 1);

                    const rawIdx = rawList.findIndex(q => q.text === selectedQuote);
                    const finalIdx = rawIdx !== -1 ? rawIdx + 1 : 1;
                    playHarukaVoice('correct', harukaAffectionLevel, finalIdx);
                } else if (correctStatus === false) {
                    if (isMinimized) {
                        setIsTemporarilyExpanded(true);
                    }
                    const rawList = harukaQuotes.incorrect[`affection_${harukaAffectionLevel}`] || harukaQuotes.incorrect.affection_1;
                    const quotesList = rawList.filter(q => q.type === 'general' || q.type === courseType);
                    const finalQuotes = quotesList.length > 0 ? quotesList : rawList;

                    const idx = Math.floor(Math.random() * finalQuotes.length);
                    selectedQuote = finalQuotes[idx].text;
                    setPoseClass('haruka-shake');
                    setAvatarSrc('/images/haruka_angry.png');
                    setAnimTrigger(prev => prev + 1);

                    const rawIdx = rawList.findIndex(q => q.text === selectedQuote);
                    const finalIdx = rawIdx !== -1 ? rawIdx + 1 : 1;
                    playHarukaVoice('incorrect', harukaAffectionLevel, finalIdx);
                } else {
                    let levelKey = targetLevel || 'level_500';
                    if (isJlpt) {
                        const levelNum = course.split('_')[0];
                        levelKey = `jlpt_${levelNum}`;
                    } else if (!isToeic) {
                        levelKey = 'general';
                    }

                    const quotesObj = harukaQuotes.dashboard[levelKey] || harukaQuotes.dashboard.general || harukaQuotes.dashboard.level_500;
                    const quotesList = quotesObj[`affection_${harukaAffectionLevel}`] || quotesObj.affection_1;
                    const idx = Math.floor(Math.random() * quotesList.length);
                    selectedQuote = quotesList[idx];
                    
                    setPoseClass('hover-float');
                    setAvatarSrc(getDynamicAvatar());
                }
            } else {
                // dashboard/idle mode
                if (isManualClick) {
                    const tapQuotes = harukaQuotes.tap[`affection_${harukaAffectionLevel}`] || harukaQuotes.tap.affection_1;
                    selectedQuote = tapQuotes[Math.floor(Math.random() * tapQuotes.length)];
                } else {
                    let levelKey = targetLevel || 'level_500';
                    if (isJlpt) {
                        const levelNum = course.split('_')[0];
                        levelKey = `jlpt_${levelNum}`;
                    } else if (!isToeic) {
                        levelKey = 'general';
                    }

                    const quotesObj = harukaQuotes.dashboard[levelKey] || harukaQuotes.dashboard.general || harukaQuotes.dashboard.level_500;
                    const quotesList = quotesObj[`affection_${harukaAffectionLevel}`] || quotesObj.affection_1;
                    const idx = Math.floor(Math.random() * quotesList.length);
                    selectedQuote = quotesList[idx];
                    
                    setPoseClass('hover-float');
                    setAvatarSrc(getDynamicAvatar());
                }
            }

            // Task 71: Sabotage nudge injection
            if (currentStudyStreak === 0 && !correctStatus) {
                selectedQuote = isEn 
                    ? "Hey! You haven't studied today yet! Your learning streak will freeze. Let's do a 2-minute sprint right now!"
                    : "ちょっと！今日はまだ学習してないじゃない！連続日ストリークが途絶えちゃうわよ。今すぐ2分間集中して解きなさい！";
            }

            setQuote(selectedQuote);
            setVisible(true);

            if (mode === 'quiz' && correctStatus !== null) {
                setTimeout(() => {
                    setPoseClass('hover-float');
                    setAvatarSrc(getDynamicAvatar());
                    setIsTemporarilyExpanded(false);
                }, 2500);
            }
        }, 150);
    };

    const triggerBashfulParticles = () => {
        const isMaxAffection = harukaAffectionLevel === 3;
        const emojis = isMaxAffection 
            ? ['💖', '💕', '💘', '✨', '🌸', '💝', '😍'] 
            : ['💢', '💦', '💖', '⚡', '💡'];
        const numParticles = isMaxAffection 
            ? 8 + Math.floor(Math.random() * 5)
            : 3 + Math.floor(Math.random() * 2);
        const newParticles = [];

        for (let i = 0; i < numParticles; i++) {
            const id = Date.now() + Math.random() + i;
            const emoji = emojis[Math.floor(Math.random() * emojis.length)];
            const left = isMaxAffection 
                ? 5 + Math.random() * 90
                : 15 + Math.random() * 70;
            const delay = i * (isMaxAffection ? 60 : 120);
            newParticles.push({ id, emoji, left, delay });
        }

        setParticles(prev => [...prev, ...newParticles]);

        newParticles.forEach(p => {
            setTimeout(() => {
                setParticles(prev => prev.filter(item => item.id !== p.id));
            }, 1500);
        });
    };

    // Task 74: Typist animate with smooth transitioning fade
    useEffect(() => {
        if (!quote || !visible) {
            setDisplayedQuote('');
            setIsTyping(false);
            return;
        }

        let currentIndex = 0;
        setDisplayedQuote('');
        setIsTyping(true);

        const interval = setInterval(() => {
            if (currentIndex < quote.length) {
                setDisplayedQuote(quote.substring(0, currentIndex + 1));
                currentIndex++;
            } else {
                setIsTyping(false);
                clearInterval(interval);
            }
        }, 22);

        return () => {
            clearInterval(interval);
            setIsTyping(false);
        };
    }, [quote, visible]);

    useEffect(() => {
        updateQuote();
    }, [mode, correctStatus, targetLevel]);

    const toggleMinimize = (e) => {
        e.stopPropagation();
        const nextState = !isMinimized;
        setIsMinimized(nextState);
        localStorage.setItem('harukaMascotMinimized', nextState ? 'true' : 'false');
    };

    const toggleVoice = (e) => {
        e.stopPropagation();
        const nextState = !voiceEnabled;
        setVoiceEnabled(nextState);
        localStorage.setItem('harukaVoiceEnabled', nextState ? 'true' : 'false');
    };

    const getAffectionProgress = () => {
        if (harukaAffectionLevel === 1) {
            return { percent: Math.min((intimacyXP / 300) * 100, 100), current: intimacyXP, next: 300 };
        }
        if (harukaAffectionLevel === 2) {
            return { percent: Math.min(((intimacyXP - 300) / 400) * 100, 100), current: intimacyXP - 300, next: 400 };
        }
        return { percent: 100, current: 1, next: 1 };
    };

    const progress = getAffectionProgress();

    const getRoleBadgeInfo = () => {
        switch (harukaRole) {
            case 'Intern': return { text: '見習い', class: 'badge-intern' };
            case 'Chief': return { text: '主任', class: 'badge-chief' };
            case 'Director': return { text: '部長', class: 'badge-director' };
            case 'Executive': return { text: '常務', class: 'badge-executive' };
            case 'President': return { text: '社長', class: 'badge-president' };
            default: return { text: '部長', class: 'badge-director' };
        }
    };

    const roleInfo = getRoleBadgeInfo();
    const isCurrentlyMinimized = isMinimized && !isTemporarilyExpanded;

    return (
        <>
            <div className={`haruka-mascot-container ${mode} ${isCurrentlyMinimized ? 'minimized' : ''}`}>
                
                {/* Minimized round indicator (Task 80) */}
                {isCurrentlyMinimized && (
                    <button 
                        className="haruka-capsule-toggle-btn" 
                        onClick={toggleMinimize}
                        style={{ border: '2.5px solid var(--primary)', outline: 'none' }}
                    >
                        <div className="minimized-indicator">
                            <span className="minimized-dot"></span>
                            <span className="minimized-label">HR</span>
                        </div>
                    </button>
                )}

                {/* Main panel */}
                {!isCurrentlyMinimized && (
                    <>
                        <button 
                            className="haruka-mini-close-btn" 
                            onClick={toggleMinimize}
                            style={{ outline: 'none' }}
                        >
                            {mode === 'quiz' ? '×' : '▶'}
                        </button>

                        <div className="haruka-particle-layer">
                            {particles.map(p => (
                                <span 
                                    key={p.id} 
                                    className="haruka-particle" 
                                    style={{ 
                                        left: `${p.left}%`,
                                        animationDelay: `${p.delay}ms`
                                    }}
                                >
                                    {p.emoji}
                                </span>
                            ))}
                        </div>

                        {/* speech bubble with active transition animations (Task 74) */}
                        <AnimatePresence mode="wait">
                            {quote && visible && (
                                <motion.div 
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className={`haruka-balloon show`}
                                >
                                    <div className="haruka-balloon-header">
                                        <span className="haruka-tag">HR{roleInfo.text} ハルカ</span>
                                        
                                        {/* Task 79: Sound Equalizer active bar animation */}
                                        {voiceEnabled && isTyping && (
                                            <div className="haruka-equalizer">
                                                <div className="equalizer-bar" />
                                                <div className="equalizer-bar" />
                                                <div className="equalizer-bar" />
                                                <div className="equalizer-bar" />
                                            </div>
                                        )}

                                        <div className="haruka-header-actions" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                            <button 
                                                className={`haruka-voice-toggle ${voiceEnabled ? 'active' : ''}`}
                                                onClick={toggleVoice}
                                            >
                                                {voiceEnabled ? '🔊' : '🔇'}
                                            </button>
                                            <span className="haruka-status-dot"></span>
                                        </div>
                                    </div>
                                    <p className="haruka-balloon-text">
                                        {displayedQuote}
                                        <span className={`typing-cursor ${isTyping ? 'active' : ''}`}>|</span>
                                    </p>
                                    
                                    {/* Action links within bubble */}
                                    <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                                        <span 
                                            onClick={() => setShowGuaranteeModal(true)} 
                                            style={{ fontSize: '0.72rem', color: '#00f2fe', cursor: 'pointer', fontWeight: '800', borderBottom: '1px dotted #00f2fe' }}
                                        >
                                            🏆 {isEn ? 'Verdict Card' : '太鼓判を見る'}
                                        </span>
                                        <span 
                                            onClick={() => setShowVowModal(true)} 
                                            style={{ fontSize: '0.72rem', color: '#ffd700', cursor: 'pointer', fontWeight: '800', borderBottom: '1px dotted #ffd700' }}
                                        >
                                            📜 {isEn ? 'Vow Sheet' : '合格誓約書'}
                                        </span>
                                    </div>

                                    <div className="haruka-balloon-arrow"></div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Status HUD Panel */}
                        <div className="haruka-status-panel">
                            <div className="haruka-affection-gauge">
                                <span className="gauge-heart">💖</span>
                                <span className="gauge-level">LV.{harukaAffectionLevel}</span>
                                <div className="gauge-bar-bg">
                                    <div 
                                        className="gauge-bar-fill" 
                                        style={{ width: `${progress.percent}%` }}
                                    ></div>
                                </div>
                            </div>
                            <div className={`haruka-role-badge ${roleInfo.class}`}>
                                <span className="badge-text">{roleInfo.text}</span>
                            </div>
                        </div>

                        {/* Spring elastic physical animation bounce on tap (Task 75) */}
                        <motion.div 
                            key={`haruka-avatar-${animTrigger}`}
                            whileTap={{ scale: 0.90, rotate: -3 }}
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 500, damping: 12 }}
                            className={`haruka-avatar-wrapper ${poseClass}`} 
                            onClick={() => updateQuote(true)}
                        >
                            <img 
                                src={avatarSrc} 
                                alt="HR部長ハルカ" 
                                className="haruka-image"
                            />
                        </motion.div>
                    </>
                )}

            </div>

            {/* Modals Suite (Tasks 72, 73, 76, 78) */}
            <AnimatePresence>
                
                {/* Task 76: Pass Guarantee Verdict Certificate Card */}
                {showGuaranteeModal && (
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(10,15,30,0.85)', zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
                    >
                        <motion.div 
                            initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
                            className="haruka-vow-card"
                        >
                            <h2 style={{ textAlign: 'center', color: '#ffd700', fontWeight: '900', marginBottom: '15px' }}>🏆 合格絶対保証書</h2>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.6, color: '#e2e8f0' }}>
                                ハルカ部長があなたの学習実績に太鼓判を押します！<br />
                                習得語彙数 <strong>{masteredWords?.length || 0}語</strong> の徹底学習と、
                                磨き抜かれた時間配分能力に基づき、本番での <strong>合格確実</strong> を保証します。
                            </p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Project Eagle HR Division</span>
                                <div className="haruka-stamp">保証印</div>
                            </div>
                            <button onClick={() => setShowGuaranteeModal(false)} style={{ width: '100%', background: 'var(--primary)', color: '#fff', border: 'none', padding: '10px', borderRadius: '10px', fontWeight: '800', marginTop: '20px', cursor: 'pointer' }}>
                                {isEn ? 'Close' : '閉じる'}
                            </button>
                        </motion.div>
                    </motion.div>
                )}

                {/* Task 78: Pass Vow Certificate Print sheet */}
                {showVowModal && (
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(10,15,30,0.85)', zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
                    >
                        <motion.div 
                            initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
                            className="haruka-vow-card print-only-vow"
                        >
                            <h2 style={{ textAlign: 'center', color: '#ffd700', fontWeight: '900', marginBottom: '15px' }}>📜 合格誓約書</h2>
                            <p style={{ fontSize: '0.92rem', lineHeight: 1.6, textAlign: 'center' }}>
                                私は、これまでProject Eagleにて磨いてきた<br />
                                「最速の判断力」「損切りの勇気」「語彙力」を結集し、<br />
                                次の試験において <strong>絶対に一発合格すること</strong> を<br />
                                パートナーであるハルカ部長に固く誓います。
                            </p>
                            
                            <div style={{ borderBottom: '1px solid #ffd700', width: '180px', margin: '40px auto 10px', textAlign: 'center', fontSize: '0.85rem' }}>
                                署名: _____________________
                            </div>
                            
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Partnered by Project Eagle</span>
                                <div className="haruka-stamp" style={{ borderColor: '#ff0080', color: '#ff0080' }}>ハルカ</div>
                            </div>
                            
                            <div style={{ display: 'flex', gap: '8px', marginTop: '25px' }}>
                                <button onClick={() => window.print()} style={{ flex: 1, background: '#ffd700', color: '#000', border: 'none', padding: '10px', borderRadius: '10px', fontWeight: '900', cursor: 'pointer' }}>
                                    🖨️ {isEn ? 'Print Vow' : '誓約書を印刷'}
                                </button>
                                <button onClick={() => setShowVowModal(false)} style={{ background: '#7f8c8d', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '10px', fontWeight: '800', cursor: 'pointer' }}>
                                    {isEn ? 'Close' : '戻る'}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}

                {/* Task 72: Progress 100% celebration cheering popup */}
                {showCelebrationModal && (
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 10001, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
                    >
                        <motion.div 
                            initial={{ scale: 0.8, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.8, y: 30 }}
                            style={{ background: 'var(--card-bg)', border: '2px solid var(--primary)', borderRadius: '24px', padding: '35px', textAlign: 'center', maxWidth: '400px', boxShadow: '0 10px 40px rgba(0,242,254,0.3)' }}
                        >
                            <span style={{ fontSize: '4.5rem', display: 'block', marginBottom: '15px' }}>🎉🏆</span>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: '900', color: 'var(--primary)', marginBottom: '12px' }}>
                                {isEn ? '100% Progress Complete!' : '100% 目標完全達成！'}
                            </h2>
                            <p style={{ fontSize: '0.98rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '25px' }}>
                                「信じられない！ついに目標進捗を100%やり切ったのね！あなたの粘り強さ、心から尊敬するわ。本番は絶対に勝てる！」
                            </p>
                            <button onClick={() => setShowCelebrationModal(false)} style={{ background: 'linear-gradient(135deg, var(--primary), #00D2FF)', color: '#fff', border: 'none', padding: '12px 35px', borderRadius: '20px', fontWeight: '900', cursor: 'pointer' }}>
                                🎊 {isEn ? 'Thank you, Haruka!' : 'ありがとう、ハルカ！'}
                            </button>
                        </motion.div>
                    </motion.div>
                )}

                {/* Task 73: Countdown 1 day remaining hot encouragement message pop-up */}
                {showPriorExamModal && (
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(231,76,60,0.92)', zIndex: 10002, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
                    >
                        <motion.div 
                            initial={{ scale: 0.85 }} animate={{ scale: 1 }} exit={{ scale: 0.85 }}
                            style={{ background: '#111', border: '3px solid #ff5232', borderRadius: '28px', padding: '40px 30px', textAlign: 'center', maxWidth: '450px', boxShadow: '0 0 35px rgba(255,82,50,0.5)' }}
                        >
                            <span style={{ fontSize: '4.5rem', display: 'block', marginBottom: '15px' }}>🔥⚔️</span>
                            <h2 style={{ fontSize: '2.1rem', fontWeight: '950', color: '#ff5232', marginBottom: '16px', letterSpacing: '1px' }}>
                                {isEn ? 'TOMORROW IS THE BATTLE!' : 'ついに決戦前日！'}
                            </h2>
                            <p style={{ fontSize: '1.05rem', color: '#f8fafc', lineHeight: 1.7, marginBottom: '30px' }}>
                                「いよいよ明日が本番ね。焦ったり不安になったりしてる？いいえ、あなたはProject Eagleで誰よりもスピードと損切りを磨いてきたはずよ。自分を信じて堂々と戦ってきなさい！私がずっと応援しているわ！」
                            </p>
                            <button onClick={() => setShowPriorExamModal(false)} style={{ background: '#ff5232', color: '#fff', border: 'none', padding: '14px 45px', borderRadius: '25px', fontWeight: '900', fontSize: '1.1rem', cursor: 'pointer', boxShadow: '0 6px 20px rgba(255,82,50,0.4)' }}>
                                ✊ {isEn ? 'I am Ready! ➔' : '覚悟はできた！出陣する ➔'}
                            </button>
                        </motion.div>
                    </motion.div>
                )}

            </AnimatePresence>
        </>
    );
};

export default HarukaMascot;
