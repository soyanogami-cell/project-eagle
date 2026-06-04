import React, { useContext, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../contexts/AppContext';

const COIN_COUNT = 18;

// Upgraded premium coin explosion (Task 163)
function FloatingCoin({ delay }) {
    // Generate radial propulsion values
    const angle = Math.random() * Math.PI * 2;
    const speed = 100 + Math.random() * 120;
    const targetX = Math.cos(angle) * speed;
    const targetY = Math.sin(angle) * speed - 150; // heavily propelled upwards

    return (
        <motion.div
            initial={{ scale: 0, x: 0, y: 0, opacity: 0, rotate: 0 }}
            animate={{
                scale: [0, 1.4, 1.0, 0.8, 0],
                x: [0, targetX * 0.5, targetX, targetX * 1.1],
                y: [0, targetY, targetY + 50, targetY + 350],
                opacity: [0, 1, 1, 0.9, 0],
                rotate: [0, 180, 360, 720]
            }}
            transition={{ duration: 2.2, delay, ease: [0.15, 0.85, 0.4, 1] }}
            style={{
                position: 'absolute',
                top: '40%',
                left: '50%',
                marginTop: '-15px',
                marginLeft: '-15px',
                fontSize: '1.8rem',
                pointerEvents: 'none',
                zIndex: 10,
                textShadow: '0 0 10px rgba(255, 215, 0, 0.6)'
            }}
        >
            🪙
        </motion.div>
    );
}

export default function DailyBonusModal() {
    const { dailyBonusInfo, setDailyBonusInfo } = useContext(AppContext);
    const [coins, setCoins] = useState([]);

    useEffect(() => {
        if (dailyBonusInfo) {
            const newCoins = Array.from({ length: COIN_COUNT }, (_, i) => ({
                id: i,
                delay: Math.random() * 0.4,
            }));
            setCoins(newCoins);
        }
    }, [dailyBonusInfo]);

    if (!dailyBonusInfo) return null;

    const { amount, bonusLabel, streak } = dailyBonusInfo;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    background: 'rgba(5, 5, 10, 0.85)', backdropFilter: 'blur(10px)',
                    display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
                    zIndex: 10002, padding: '40px 20px', overflowY: 'auto'
                }}
                onClick={() => setDailyBonusInfo(null)}
            >
                <motion.div
                    initial={{ scale: 0.6, y: 50, rotate: -2 }}
                    animate={{ scale: 1, y: 0, rotate: 0 }}
                    exit={{ scale: 0.8, y: 20, opacity: 0 }}
                    transition={{ type: 'spring', damping: 18, stiffness: 280 }}
                    style={{
                        background: 'linear-gradient(145deg, #121225, #0f172a)',
                        width: '100%', maxWidth: '360px',
                        borderRadius: '30px', padding: '40px 30px 30px',
                        position: 'relative', overflow: 'hidden',
                        boxShadow: '0 30px 70px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.08)',
                        border: '1px solid rgba(255, 215, 0, 0.3)',
                        textAlign: 'center',
                        margin: '0 auto'
                    }}
                    onClick={e => e.stopPropagation()}
                >
                    {/* Floating coins explosion particles (Task 163) */}
                    {coins.map(c => (
                        <FloatingCoin key={c.id} delay={c.delay} />
                    ))}

                    {/* Radial background glow */}
                    <div style={{
                        position: 'absolute', top: '-60px', left: '50%', transform: 'translateX(-50%)',
                        width: '240px', height: '240px', borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(255, 215, 0, 0.2) 0%, transparent 70%)',
                        pointerEvents: 'none', zIndex: 1
                    }} />

                    {/* Animated Icon */}
                    <motion.div
                        animate={{
                            rotate: [0, -12, 12, -12, 0],
                            scale: [1, 1.15, 1]
                        }}
                        transition={{ duration: 0.8, delay: 0.3, repeat: Infinity, repeatDelay: 3 }}
                        style={{ fontSize: '4.2rem', marginBottom: '16px', position: 'relative', zIndex: 2, filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.3))' }}
                    >
                        🎁
                    </motion.div>

                    {/* Title */}
                    <h2 style={{
                        fontSize: '1.4rem', fontWeight: '900', color: '#fff',
                        margin: '0 0 8px', position: 'relative', zIndex: 2,
                        letterSpacing: '0.02em'
                    }}>
                        デイリーログインボーナス
                    </h2>

                    {/* Streak badge */}
                    {streak > 1 && (
                        <div style={{
                            display: 'inline-block', background: 'linear-gradient(135deg, rgba(243,156,18,0.2), rgba(230,126,34,0.15))',
                            border: '1px solid rgba(243,156,18,0.4)', borderRadius: '25px',
                            padding: '6px 18px', marginBottom: '20px', position: 'relative', zIndex: 2,
                            boxShadow: '0 4px 10px rgba(243,156,18,0.15)'
                        }}>
                            <span style={{ color: '#f39c12', fontWeight: '800', fontSize: '0.85rem' }}>
                                🔥 {streak}日連続ログイン中
                            </span>
                        </div>
                    )}

                    {/* Golden Coins text glow */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', delay: 0.4, damping: 12, stiffness: 220 }}
                        style={{
                            fontSize: '3.2rem', fontWeight: '950',
                            color: '#FFD700', margin: '12px 0',
                            textShadow: '0 0 30px rgba(255,215,0,0.5)',
                            position: 'relative', zIndex: 2,
                            fontFamily: 'system-ui, -apple-system, sans-serif'
                        }}
                    >
                        +{amount}G
                    </motion.div>

                    {/* Milestone bonus info */}
                    {bonusLabel && (
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 }}
                            style={{
                                background: 'linear-gradient(135deg, rgba(255,215,0,0.12), rgba(255,165,0,0.08))',
                                border: '1px solid rgba(255,215,0,0.25)', borderRadius: '14px',
                                padding: '12px 18px', marginBottom: '20px', position: 'relative', zIndex: 2,
                            }}
                        >
                            <span style={{ color: '#FFD700', fontWeight: '800', fontSize: '0.95rem', display: 'block' }}>
                                ✨ {bonusLabel}
                            </span>
                        </motion.div>
                    )}

                    {/* Action button */}
                    <motion.button
                        whileHover={{ scale: 1.04, boxShadow: '0 8px 25px rgba(255,165,0,0.45)' }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setDailyBonusInfo(null)}
                        style={{
                            width: '100%', padding: '15px',
                            background: 'linear-gradient(135deg, #FFD700, #FFA500)',
                            border: 'none', borderRadius: '18px',
                            fontSize: '1.05rem', fontWeight: '950', color: '#0f172a',
                            cursor: 'pointer', position: 'relative', zIndex: 2,
                            boxShadow: '0 6px 20px rgba(255,165,0,0.3)',
                            marginTop: '10px', transition: 'box-shadow 0.2s'
                        }}
                    >
                        学習を始める 🦅
                    </motion.button>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}

