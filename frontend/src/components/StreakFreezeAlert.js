import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../contexts/AppContext';

/**
 * Shows an urgent popup when:
 * - User has an active streak (currentStudyStreak > 0)
 * - User has NOT studied today (dailyXp === 0)
 * - It's past 9 PM local time
 * 
 * Designed to trigger loss aversion and drive daily engagement.
 */
export default function StreakFreezeAlert({ uiLang }) {
    const { currentStudyStreak, dailyXp } = useContext(AppContext);
    const [visible, setVisible] = useState(false);
    const [dismissed, setDismissed] = useState(false);

    useEffect(() => {
        if (dismissed) return;
        
        const now = new Date();
        const hour = now.getHours();
        const hasStreak = (currentStudyStreak || 0) > 0;
        const hasNotStudied = (dailyXp || 0) === 0;
        const isLateEvening = hour >= 21;

        // Also check if already dismissed today
        const todayKey = now.toISOString().split('T')[0];
        const wasDismissed = localStorage.getItem(`streak_alert_${todayKey}`);

        if (hasStreak && hasNotStudied && isLateEvening && !wasDismissed) {
            setVisible(true);
        }
    }, [currentStudyStreak, dailyXp, dismissed]);

    const handleDismiss = () => {
        setDismissed(true);
        setVisible(false);
        const todayKey = new Date().toISOString().split('T')[0];
        localStorage.setItem(`streak_alert_${todayKey}`, '1');
    };

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 50 }}
                    style={{
                        position: 'fixed', bottom: '20px', left: '50%', transform: 'translateX(-50%)',
                        zIndex: 10000, width: '90%', maxWidth: '420px',
                    }}
                >
                    <div style={{
                        background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
                        border: '2px solid rgba(255, 107, 107, 0.5)',
                        borderRadius: '24px',
                        padding: '24px',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.5), 0 0 30px rgba(255,107,107,0.15)',
                        textAlign: 'center',
                        position: 'relative',
                    }}>
                        {/* Close button */}
                        <button
                            onClick={handleDismiss}
                            style={{
                                position: 'absolute', top: '12px', right: '14px',
                                background: 'transparent', border: 'none',
                                color: 'rgba(255,255,255,0.4)', fontSize: '1.2em',
                                cursor: 'pointer',
                            }}
                        >✕</button>

                        {/* Pulsing fire emoji */}
                        <div style={{
                            fontSize: '3em', marginBottom: '8px',
                            animation: 'streakPulse 1.5s ease-in-out infinite',
                        }}>
                            🔥
                        </div>
                        <style>{`
                            @keyframes streakPulse {
                                0%, 100% { transform: scale(1); }
                                50% { transform: scale(1.15); }
                            }
                        `}</style>

                        <h3 style={{
                            margin: '0 0 6px', fontSize: '1.3em', fontWeight: '900',
                            color: '#ff6b6b',
                        }}>
                            {uiLang === 'en' ? 'Your streak is at risk!' : 'ストリークが切れそう！'}
                        </h3>

                        <p style={{
                            margin: '0 0 6px', fontSize: '1.6em', fontWeight: '900',
                            color: '#fff',
                        }}>
                            {currentStudyStreak} {uiLang === 'en' ? 'Day Streak' : '日連続'}
                        </p>

                        <p style={{
                            margin: '0 0 18px', fontSize: '0.9em', fontWeight: '600',
                            color: 'rgba(255,255,255,0.6)', lineHeight: 1.4,
                        }}>
                            {uiLang === 'en'
                                ? 'Just 5 questions to keep it alive. Don\'t let it break!'
                                : 'あと5問だけで守れます。ここで止めたらもったいない！'}
                        </p>

                        <button
                            onClick={handleDismiss}
                            style={{
                                background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
                                color: '#fff', border: 'none',
                                padding: '14px 40px', borderRadius: '16px',
                                fontSize: '1.1em', fontWeight: '900',
                                cursor: 'pointer',
                                boxShadow: '0 8px 20px rgba(255,107,107,0.4)',
                                width: '100%',
                            }}
                        >
                            🔥 {uiLang === 'en' ? 'Study Now!' : '今すぐ学習する！'}
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
