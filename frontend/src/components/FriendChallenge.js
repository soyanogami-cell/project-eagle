import React, { useState, useContext, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../contexts/AppContext';
import { db } from '../firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';

export default function FriendChallenge({ uiLang }) {
    const { user, totalXp, displayName } = useContext(AppContext);
    const [challenge, setChallenge] = useState(null);
    const [opponentName, setOpponentName] = useState('');
    const [opponentXp, setOpponentXp] = useState(0);
    const [linkCopied, setLinkCopied] = useState(false);
    const [challengerInfo, setChallengerInfo] = useState(null);
    const [rivals, setRivals] = useState([]);

    // Check if there's an active challenge
    useEffect(() => {
        if (!user) return;
        const checkChallenge = async () => {
            try {
                const snap = await getDoc(doc(db, "users", user.uid, "challenges", "active"));
                if (snap.exists()) {
                    const data = snap.data();
                    setChallenge(data);
                    // Fetch opponent info
                    const oppSnap = await getDoc(doc(db, "users", data.opponentUid));
                    if (oppSnap.exists()) {
                        setOpponentName(oppSnap.data().displayName || 'Eagle Learner');
                        setOpponentXp(oppSnap.data().totalXp || 0);
                    }
                }
            } catch (e) { /* no active challenge */ }
        };
        checkChallenge();

        // Check URL for incoming challenge (Task 137)
        const params = new URLSearchParams(window.location.search);
        const challengeFrom = params.get('challenge');
        if (challengeFrom && challengeFrom !== user.uid) {
            const sender = params.get('sender') || 'Eagle Learner';
            const highScore = params.get('highScore') || '0';
            setChallengerInfo({ name: sender, score: highScore });
            acceptChallenge(challengeFrom);
        }
    }, [user]);

    // Initialize & animate live rivals (Task 139)
    useEffect(() => {
        const initialRivals = [
            { name: "コズミックイーグル 🦅", xp: 12450, color: "#f43f5e", status: "online" },
            { name: "プロハルカ 👩‍🏫", xp: 9820, color: "#a855f7", status: "online" },
            { name: "見習い柴犬 🐕", xp: 7420, color: "#38bdf8", status: "offline" },
            { name: "スーパータロウ 🦁", xp: 6200, color: "#fbbf24", status: "idle" },
            { name: "ビギナー猫 🐱", xp: 4210, color: "#10b981", status: "online" }
        ];

        // Merge user
        const merged = [
            ...initialRivals,
            { name: `${displayName || 'You'} 👤`, xp: totalXp || 0, color: "#00FF87", status: "online", isUser: true }
        ].sort((a, b) => b.xp - a.xp);

        setRivals(merged);

        // Simulation interval: rivals randomly gain small XP to look live
        const timer = setInterval(() => {
            setRivals(prev => {
                const updated = prev.map(r => {
                    if (r.isUser) {
                        return { ...r, xp: totalXp || 0 }; // sync user
                    }
                    if (Math.random() < 0.15) {
                        const gain = Math.floor(Math.random() * 25) + 5;
                        return { ...r, xp: r.xp + gain };
                    }
                    return r;
                });
                return [...updated].sort((a, b) => b.xp - a.xp);
            });
        }, 4000);

        return () => clearInterval(timer);
    }, [totalXp, displayName]);

    const acceptChallenge = async (fromUid) => {
        if (!user) return;
        const weekId = getWeekId();
        // Set challenge for both users
        const challengeData = {
            opponentUid: fromUid,
            startedAt: new Date().toISOString(),
            weekId,
            startXp: totalXp || 0
        };
        await setDoc(doc(db, "users", user.uid, "challenges", "active"), challengeData);
        await setDoc(doc(db, "fromUid", "challenges", "active"), {
            opponentUid: user.uid,
            startedAt: new Date().toISOString(),
            weekId,
            startXp: 0 // Will be filled by opponent's client
        });
        setChallenge(challengeData);
        // Clean URL
        window.history.replaceState({}, '', window.location.pathname);
    };

    const getWeekId = () => {
        const now = new Date();
        const start = new Date(now.getFullYear(), 0, 1);
        const week = Math.ceil(((now - start) / 86400000 + start.getDay() + 1) / 7);
        return `${now.getFullYear()}-W${week}`;
    };

    const createChallengeLink = () => {
        if (!user) return;
        // High score embedded (Task 137)
        const highScore = localStorage.getItem('vocabMatchHighScore') || '0';
        const senderName = displayName || 'Eagle Learner';
        const link = `https://soya-eagle-online.com/dashboard?challenge=${user.uid}&highScore=${highScore}&sender=${encodeURIComponent(senderName)}`;
        navigator.clipboard.writeText(link);
        setLinkCopied(true);
        setTimeout(() => setLinkCopied(false), 3000);
    };

    if (!user) return null;

    return (
        <div style={{
            marginBottom: '30px',
            padding: '25px',
            borderRadius: '24px',
            background: 'rgba(16, 22, 48, 0.65)',
            backdropFilter: 'blur(20px)',
            border: '2px solid rgba(255,255,255,0.08)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
            color: '#fff',
            fontFamily: "'Outfit', 'Inter', sans-serif"
        }}>
            {/* Embedded styles for micro-animations */}
            <style>{`
                .rival-row {
                    transition: all 0.25s ease;
                }
                .rival-row:hover {
                    background: rgba(255, 255, 255, 0.05) !important;
                    transform: translateX(4px);
                }
                .pulse-glow-online {
                    box-shadow: 0 0 8px #10b981;
                    animation: pulse-online 1.8s infinite;
                }
                .pulse-glow-idle {
                    box-shadow: 0 0 8px #fbbf24;
                    animation: pulse-idle 1.8s infinite;
                }
                @keyframes pulse-online {
                    0%, 100% { opacity: 0.6; }
                    50% { opacity: 1; transform: scale(1.2); }
                }
                @keyframes pulse-idle {
                    0%, 100% { opacity: 0.6; }
                    50% { opacity: 1; transform: scale(1.2); }
                }
            `}</style>

            <h3 style={{
                margin: '0 0 15px',
                fontSize: '1.2rem',
                fontWeight: '900',
                background: 'linear-gradient(45deg, #00FF87, #60EFFF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
            }}>
                ⚔️ {uiLang === 'en' ? 'Friend Challenge Arena' : 'フレンドアリーナ対決'}
            </h3>

            {/* Challenger Invitation Overlay (Task 137) */}
            {challengerInfo && (
                <div style={{
                    background: 'rgba(244, 63, 94, 0.1)',
                    border: '1.5px dashed rgba(244, 63, 94, 0.4)',
                    borderRadius: '16px',
                    padding: '14px 18px',
                    marginBottom: '15px',
                    fontSize: '0.88rem',
                    lineHeight: '1.5'
                }}>
                    🔥 <strong>{challengerInfo.name}</strong> から挑戦が届きました！<br/>
                    彼らの単語マッチバトルのハイスコアは <span style={{ color: '#ffd700', fontWeight: 'bold' }}>{challengerInfo.score} 点</span> です！アリーナで追い抜きましょう！
                </div>
            )}

            {challenge ? (
                <div>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '20px',
                        padding: '20px',
                        borderRadius: '20px',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        boxShadow: 'inset 0 0 10px rgba(0,0,0,0.2)'
                    }}>
                        <div style={{ textAlign: 'center', flex: 1 }}>
                            <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'rgba(255,255,255,0.5)', marginBottom: '6px' }}>{displayName || 'You'}</div>
                            <div style={{ fontSize: '1.75rem', fontWeight: '950', color: '#00FF87', textShadow: '0 0 10px rgba(0,255,135,0.2)' }}>{(totalXp || 0).toLocaleString()}</div>
                            <div style={{ fontSize: '0.72rem', fontWeight: 'bold', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>XP</div>
                        </div>
                        <div style={{ fontSize: '1.8rem', fontWeight: '950', color: 'rgba(255,255,255,0.25)', fontStyle: 'italic' }}>VS</div>
                        <div style={{ textAlign: 'center', flex: 1 }}>
                            <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'rgba(255,255,255,0.5)', marginBottom: '6px' }}>{opponentName || '???'}</div>
                            <div style={{ fontSize: '1.75rem', fontWeight: '950', color: '#f43f5e', textShadow: '0 0 10px rgba(244,63,94,0.2)' }}>{opponentXp.toLocaleString()}</div>
                            <div style={{ fontSize: '0.72rem', fontWeight: 'bold', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>XP</div>
                        </div>
                    </div>
                    <p style={{
                        textAlign: 'center',
                        marginTop: '12px',
                        fontSize: '0.88rem',
                        fontWeight: 'bold',
                        color: (totalXp || 0) > opponentXp ? '#00FF87' : '#f43f5e'
                    }}>
                        {(totalXp || 0) > opponentXp
                            ? (uiLang === 'en' ? '🏆 You\'re winning!' : '🏆 見事にリードしています！')
                            : (uiLang === 'en' ? '💪 Keep studying to catch up!' : '💪 ライバルがリード中！追いかけましょう！')}
                    </p>
                </div>
            ) : (
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                    <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', marginBottom: '15px', fontWeight: 'bold', lineHeight: '1.4' }}>
                        {uiLang === 'en' ? 'Challenge friends and embed your Vocab Match Battle high score!' : '単語マッチバトルのハイスコアを埋め込んだ挑戦状を友達に送ろう！'}
                    </p>
                    <motion.button
                        whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                        onClick={createChallengeLink}
                        style={{
                            padding: '12px 25px', borderRadius: '16px', border: 'none',
                            background: 'linear-gradient(135deg, #f43f5e, #a855f7)', color: '#fff',
                            fontWeight: '900', fontSize: '0.95rem', cursor: 'pointer',
                            boxShadow: '0 5px 15px rgba(244,63,94,0.3)',
                            display: 'inline-flex', alignItems: 'center', gap: '8px'
                        }}
                    >
                        {linkCopied ? '✅ コピー完了！' : `⚔️ ${uiLang === 'en' ? 'Copy Challenge Invitation' : '挑戦状リンクをコピー'}`}
                    </motion.button>
                </div>
            )}

            {/* Mock Weekly Arena Scoreboard (Task 139) */}
            <div style={{
                marginTop: '25px',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                borderRadius: '18px',
                padding: '16px',
                boxShadow: 'inset 0 0 10px rgba(0,0,0,0.1)'
            }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '12px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                    paddingBottom: '8px'
                }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: '900', color: 'rgba(255, 255, 255, 0.8)', letterSpacing: '0.5px' }}>
                        🏆 MOCK ARENA WEEKLY SCOREBOARD (模擬アリーナ)
                    </span>
                    <span style={{
                        fontSize: '0.7rem',
                        fontWeight: 'bold',
                        padding: '2px 8px',
                        borderRadius: '10px',
                        background: 'rgba(16,185,129,0.12)',
                        color: '#10b981',
                        border: '1px solid rgba(16,185,129,0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                    }}>
                        <span className="pulse-glow-online" style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }} />
                        LIVE UPDATING
                    </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {rivals.map((rival, index) => (
                        <div
                            key={rival.name}
                            className="rival-row"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '8px 12px',
                                borderRadius: '12px',
                                background: rival.isUser ? 'rgba(0, 255, 135, 0.06)' : 'rgba(255, 255, 255, 0.01)',
                                border: `1px solid ${rival.isUser ? 'rgba(0, 255, 135, 0.2)' : 'rgba(255, 255, 255, 0.04)'}`
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span style={{
                                    fontSize: '0.9rem',
                                    fontWeight: '900',
                                    color: index === 0 ? '#ffd700' : index === 1 ? '#cbd5e1' : index === 2 ? '#b45309' : 'rgba(255, 255, 255, 0.4)',
                                    width: '20px'
                                }}>
                                    #{index + 1}
                                </span>
                                
                                {/* Status dot */}
                                <div style={{ position: 'relative', width: '8px', height: '8px' }}>
                                    <div
                                        className={rival.status === 'online' ? 'pulse-glow-online' : rival.status === 'idle' ? 'pulse-glow-idle' : ''}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            borderRadius: '50%',
                                            background: rival.status === 'online' ? '#10b981' : rival.status === 'idle' ? '#fbbf24' : '#64748b'
                                        }}
                                    />
                                </div>

                                <span style={{ fontSize: '0.88rem', fontWeight: 'bold', color: rival.isUser ? '#00FF87' : '#fff' }}>
                                    {rival.name}
                                </span>
                            </div>

                            <span style={{ fontSize: '0.9rem', fontWeight: '950', color: rival.color }}>
                                {rival.xp.toLocaleString()} <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', fontWeight: 'bold' }}>XP</span>
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
