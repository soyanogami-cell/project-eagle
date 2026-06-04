import React, { useState, useContext, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../contexts/AppContext';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';

const REWARDS = [
    { id: 'coin_50',  label: '50G',   emoji: '🪙', gold: 50,   weight: 20, tier: 'common',    color: '#95a5a6' },
    { id: 'coin_80',  label: '80G',   emoji: '🪙', gold: 80,   weight: 20, tier: 'common',    color: '#95a5a6' },
    { id: 'coin_100', label: '100G',  emoji: '💰', gold: 100,  weight: 15, tier: 'uncommon',  color: '#3498db' },
    { id: 'coin_200', label: '200G',  emoji: '💰', gold: 200,  weight: 12, tier: 'uncommon',  color: '#3498db' },
    { id: 'coin_300', label: '300G',  emoji: '💎', gold: 300,  weight: 10, tier: 'rare',      color: '#9b59b6' },
    { id: 'coin_500', label: '500G',  emoji: '💎', gold: 500,  weight: 8,  tier: 'rare',      color: '#9b59b6' },
    { id: 'xp_boost', label: 'XP 2x', emoji: '⚡', gold: 150,  weight: 8,  tier: 'epic',      color: '#f39c12' },
    { id: 'coin_750', label: '750G',  emoji: '👑', gold: 750,  weight: 5,  tier: 'legendary', color: '#e74c3c' },
    { id: 'coin_1k',  label: '1000G', emoji: '🌟', gold: 1000, weight: 2,  tier: 'mythic',    color: '#e94560' },
];

const TIER_GLOW = {
    common:    'rgba(149,165,166,0.5)',
    uncommon:  'rgba(52,152,219,0.6)',
    rare:      'rgba(155,89,182,0.8)',
    epic:      'rgba(243,156,18,0.9)',
    legendary: 'rgba(231,76,60,1.0)',
    mythic:    'rgba(233,69,96,1.0)',
};

function pickReward(streakBonus = 0) {
    const totalWeight = REWARDS.reduce((s, r) => s + r.weight, 0) + streakBonus;
    let rand = Math.random() * totalWeight;
    for (let i = REWARDS.length - 1; i >= 0; i--) {
        const bonus = (streakBonus > 0 && i >= 4) ? streakBonus / (REWARDS.length - 4) : 0;
        rand -= (REWARDS[i].weight + bonus);
        if (rand <= 0) return REWARDS[i];
    }
    return REWARDS[0];
}

// Web Audio API tick synth (Task 161)
const playTickSound = () => {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(600, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.05);
        
        gainNode.gain.setValueAtTime(0.12, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.05);
    } catch (e) {
        console.warn('AudioContext not allowed or not supported:', e);
    }
};

// Web Audio Fanfare (Task 169)
const playChestFanfare = () => {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const now = audioCtx.currentTime;
        const scale = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // Arpeggio C
        scale.forEach((freq, idx) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(freq, now + idx * 0.08);
            
            gain.gain.setValueAtTime(0, now);
            gain.gain.linearRampToValueAtTime(0.15, now + idx * 0.08 + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.4);
            
            osc.start(now + idx * 0.08);
            osc.stop(now + idx * 0.08 + 0.4);
        });
    } catch (e) {
        console.warn(e);
    }
};

export default function DailyLoginRoulette({ uiLang }) {
    const { user, coins, setCoins, currentStudyStreak } = useContext(AppContext);
    const todayKey = new Date().toISOString().split('T')[0];
    const [claimed, setClaimed] = useState(() => localStorage.getItem(`roulette_${todayKey}`) === '1');
    const [spinning, setSpinning] = useState(false);
    const [result, setResult] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [displayIndex, setDisplayIndex] = useState(0);
    const [chestOpenState, setChestOpenState] = useState('closed'); // 'closed', 'opening', 'opened'
    const spinTimerRef = useRef(null);

    useEffect(() => {
        if (!claimed && user && !localStorage.getItem(`roulette_${todayKey}`)) {
            const t = setTimeout(() => setShowModal(true), 1500);
            return () => clearTimeout(t);
        }
    }, [claimed, user, todayKey]);

    if (claimed || !user || !showModal) return null;

    // Streak status (Task 168)
    const isStreakMultiplierActive = (currentStudyStreak || 0) >= 7;
    const streakMult = isStreakMultiplierActive ? 2 : 1;

    const handleSpin = () => {
        if (spinning || chestOpenState !== 'closed') return;
        setSpinning(true);
        setChestOpenState('opening');

        const streakBonus = Math.min(currentStudyStreak || 0, 10) * 3;
        let reward = pickReward(streakBonus);

        // Apply double bonus gold if 7+ streak
        if (isStreakMultiplierActive) {
            reward = {
                ...reward,
                gold: reward.gold * streakMult,
                label: `${reward.gold * streakMult}G (x${streakMult}!)`
            };
        }

        let count = 0;
        const baseTicks = 30;
        const additionalTicks = Math.floor(Math.random() * 12);
        const totalTicks = baseTicks + additionalTicks;

        const tick = () => {
            setDisplayIndex(prev => (prev + 1) % REWARDS.length);
            playTickSound(); // Task 161
            count++;

            if (count >= totalTicks) {
                const finalIdx = REWARDS.findIndex(r => r.id === reward.id);
                setDisplayIndex(finalIdx);
                setResult(reward);
                setChestOpenState('opened');
                playChestFanfare(); // Task 169

                // Save to Firestore
                const nc = (coins || 0) + reward.gold;
                setCoins(nc);
                if (user) setDoc(doc(db, "users", user.uid), { coins: nc }, { merge: true });
                localStorage.setItem(`roulette_${todayKey}`, '1');
                setSpinning(false);
            } else {
                // Physical easing deceleration math (Task 161)
                // progressive slowdown modeled via cubic expansion
                const progress = count / totalTicks;
                const nextDelay = 60 + Math.pow(progress, 3) * 600;
                spinTimerRef.current = setTimeout(tick, nextDelay);
            }
        };

        spinTimerRef.current = setTimeout(tick, 60);
    };

    const dismiss = () => {
        setClaimed(true);
        setShowModal(false);
        if (!result) localStorage.setItem(`roulette_${todayKey}`, '1');
    };

    const current = REWARDS[displayIndex];

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="roulette-overlay"
                style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(5, 5, 10, 0.85)', backdropFilter: 'blur(12px)',
                    display: 'flex', alignItems: 'flex-start', justifyContent: 'center', zIndex: 1000,
                    padding: '40px 20px', overflowY: 'auto'
                }}
            >
                <motion.div
                    initial={{ scale: 0.7, opacity: 0, y: 120, rotateX: 40, rotateY: -20 }}
                    animate={{ scale: 1, opacity: 1, y: 0, rotateX: 0, rotateY: 0 }}
                    transition={{ type: 'spring', damping: 18, stiffness: 160 }}
                    className="roulette-card"
                    style={{
                        width: '90%', maxWidth: '420px', background: 'rgba(20, 20, 35, 0.75)',
                        border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '24px',
                        padding: '24px', textAlign: 'center', backdropFilter: 'blur(20px)',
                        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                        margin: '0 auto'
                    }}
                >
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#fff', marginBottom: '8px', letterSpacing: '0.05em' }}>
                        🎰 {uiLang === 'en' ? 'Daily Login Roulette' : 'デイリールーレット'}
                    </h3>

                    {/* Streak Display Info (Task 168) */}
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '16px' }}>
                        <span style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.06)', padding: '4px 10px', borderRadius: '20px', color: 'var(--text-secondary)' }}>
                            🔥 Streak: {currentStudyStreak || 0}
                        </span>
                        {isStreakMultiplierActive ? (
                            <span style={{ fontSize: '0.8rem', background: 'linear-gradient(135deg, #f39c12, #e74c3c)', padding: '4px 10px', borderRadius: '20px', color: '#fff', fontWeight: 'bold', boxShadow: '0 0 10px rgba(243,156,18,0.5)' }}>
                                Double Rare Loot (x2) Active!
                            </span>
                        ) : (
                            <span style={{ fontSize: '0.75rem', padding: '4px 8px', color: '#95a5a6' }}>
                                (7+ days streak for x2 bonus!)
                            </span>
                        )}
                    </div>

                    {/* 3D Chest/Slot Container with Glow effects (Task 162) */}
                    <div style={{ position: 'relative', height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', perspective: '1000px' }}>
                        {chestOpenState === 'closed' ? (
                            <motion.div
                                whileHover={{ scale: 1.05, rotate: [0, -3, 3, 0] }}
                                transition={{ duration: 0.4 }}
                                onClick={handleSpin}
                                style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                            >
                                {/* Closed Golden Chest Graphic */}
                                <svg width="100" height="100" viewBox="0 0 100 100" style={{ filter: 'drop-shadow(0 10px 15px rgba(241,196,15,0.3))' }}>
                                    <defs>
                                        <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
                                            <stop offset="0%" stopColor="#f39c12" />
                                            <stop offset="50%" stopColor="#f1c40f" />
                                            <stop offset="100%" stopColor="#d35400" />
                                        </linearGradient>
                                    </defs>
                                    <path d="M10,40 L90,40 L85,90 L15,90 Z" fill="url(#goldGrad)" stroke="#34495e" strokeWidth="2" />
                                    <path d="M10,40 Q50,15 90,40 Z" fill="url(#goldGrad)" stroke="#2c3e50" strokeWidth="2" />
                                    <rect x="42" y="38" width="16" height="16" rx="3" fill="#2c3e50" />
                                    <circle cx="50" cy="46" r="3" fill="#f1c40f" />
                                </svg>
                                <span style={{ color: '#f1c40f', fontSize: '0.85rem', fontWeight: 'bold', marginTop: '8px' }}>
                                    {uiLang === 'en' ? 'Click Chest to Spin!' : 'クリックして宝箱を開く！'}
                                </span>
                            </motion.div>
                        ) : chestOpenState === 'opening' ? (
                            <motion.div
                                animate={{ rotateY: 360, scale: [1, 1.2, 1] }}
                                transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                            >
                                {/* Spinning Chest with golden light rays */}
                                <div style={{
                                    position: 'absolute', width: '150px', height: '150px', borderRadius: '50%',
                                    background: 'radial-gradient(circle, rgba(241,196,15,0.4) 0%, rgba(241,196,15,0) 70%)',
                                    animation: 'pulse 1s infinite alternate'
                                }} />
                                <svg width="100" height="100" viewBox="0 0 100 100">
                                    <path d="M10,45 L90,45 L85,90 L15,90 Z" fill="url(#goldGrad)" stroke="#34495e" />
                                    <motion.path d="M10,45 Q50,10 90,45 Z" fill="url(#goldGrad)" stroke="#2c3e50" animate={{ y: -15, rotate: -10 }} />
                                </svg>
                            </motion.div>
                        ) : (
                            // Opened - Shine Beam Burst Cut-in (Task 162)
                            <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {/* Golden Beams Overlay */}
                                <motion.div
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1.5, opacity: [0.8, 0.4, 0] }}
                                    transition={{ duration: 1.2, ease: 'easeOut' }}
                                    style={{
                                        position: 'absolute', width: '200px', height: '200px', borderRadius: '50%',
                                        background: `radial-gradient(circle, #fff 0%, ${current.color} 50%, rgba(0,0,0,0) 70%)`,
                                        zIndex: 1
                                    }}
                                />
                                {Array.from({ length: 12 }).map((_, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, scale: 0.2 }}
                                        animate={{ opacity: [1, 0.8, 0], scale: 1.4, x: Math.cos(i * 30 * Math.PI / 180) * 120, y: Math.sin(i * 30 * Math.PI / 180) * 120 }}
                                        transition={{ duration: 1.0, ease: 'easeOut', delay: 0.1 }}
                                        style={{
                                            position: 'absolute', width: '6px', height: '30px',
                                            borderRadius: '3px', background: current.color, transform: `rotate(${i * 30}deg)`,
                                            zIndex: 2, filter: `drop-shadow(0 0 5px ${current.color})`
                                        }}
                                    />
                                ))}

                                {/* Prize Card Display with Glassmorphic design and tier color glows */}
                                <motion.div
                                    initial={{ scale: 0.5, y: 50, opacity: 0 }}
                                    animate={{ scale: 1, y: 0, opacity: 1 }}
                                    transition={{ type: 'spring', damping: 15, stiffness: 200 }}
                                    style={{
                                        background: 'rgba(255, 255, 255, 0.08)',
                                        border: `2px solid ${current.color}`,
                                        borderRadius: '20px',
                                        padding: '16px 28px',
                                        boxShadow: `0 0 35px ${TIER_GLOW[current.tier]}`,
                                        display: 'flex', flexDirection: 'column', alignItems: 'center',
                                        zIndex: 5, backdropFilter: 'blur(8px)'
                                    }}
                                >
                                    <div style={{ fontSize: '3.5rem', marginBottom: '8px', filter: 'drop-shadow(0 5px 8px rgba(0,0,0,0.3))' }}>{current.emoji}</div>
                                    <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: current.color, fontWeight: 'bold', letterSpacing: '0.1em' }}>
                                        {current.tier} Reward
                                    </span>
                                    <h2 style={{ fontSize: '2rem', fontWeight: '950', color: '#fff', margin: '4px 0 0 0', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
                                        {current.label}
                                    </h2>
                                    {isStreakMultiplierActive && (
                                        <div style={{ fontSize: '0.7rem', color: '#f1c40f', fontWeight: 'bold', marginTop: '4px' }}>
                                            🔥 Streak x2 Multiplier applied!
                                        </div>
                                    )}
                                </motion.div>
                            </div>
                        )}
                    </div>

                    {chestOpenState === 'closed' ? (
                        <button
                            onClick={handleSpin}
                            style={{
                                width: '100%', padding: '14px', borderRadius: '16px', border: 'none',
                                background: 'linear-gradient(135deg, #f1c40f, #d35400)',
                                color: '#fff', fontWeight: '900', fontSize: '1rem', cursor: 'pointer',
                                boxShadow: '0 6px 20px rgba(211,84,0,0.3)', transition: 'all 0.2s'
                            }}
                        >
                            🎰 {uiLang === 'en' ? 'OPEN GOLDEN CHEST' : '黄金の宝箱を開ける'}
                        </button>
                    ) : chestOpenState === 'opened' ? (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <button
                                onClick={dismiss}
                                style={{
                                    width: '100%', padding: '14px', borderRadius: '16px', border: 'none',
                                    background: 'linear-gradient(135deg, var(--primary), #9b59b6)',
                                    color: '#fff', fontWeight: '900', fontSize: '1rem', cursor: 'pointer',
                                    boxShadow: '0 6px 20px rgba(155,89,182,0.3)'
                                }}
                            >
                                {uiLang === 'en' ? 'CLAIM & CLOSE' : '報酬を受け取って閉じる'}
                            </button>
                        </motion.div>
                    ) : (
                        <div style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 'bold' }}>
                            ✨ Spinning the wheels of fortune...
                        </div>
                    )}

                    {chestOpenState === 'closed' && (
                        <p onClick={dismiss} style={{ marginTop: '16px', color: 'var(--text-secondary)', fontSize: '0.75rem', cursor: 'pointer', textDecoration: 'underline' }}>
                            {uiLang === 'en' ? 'Skip Today\'s Claim' : '今日の報酬をスキップ'}
                        </p>
                    )}
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}

