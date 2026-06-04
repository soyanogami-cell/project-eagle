import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { I18N } from '../utils/i18n';
import useShare from '../hooks/useShare';
import { AppContext } from '../contexts/AppContext';
import { AVATAR_DB } from '../services/shopService';
import AvatarFrame from './AvatarFrame';
import { useContext } from 'react';
import GoogleAd from './GoogleAd';

export default function MilestoneModal({ milestone, onClose, uiLang = 'ja' }) {
    const { handleTwitterShare, handleLinkedInShare, handleNativeShare } = useShare();
    const { avatarId, currentStudyStreak, displayName, isPremium } = useContext(AppContext);
    const currentAvatar = AVATAR_DB.find(a => a.id === avatarId) || AVATAR_DB[0];
    useEffect(() => {
        // Trigger a huge confetti explosion when the modal appears
        const duration = 3 * 1000;
        const end = Date.now() + duration;

        const frame = () => {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0, y: 0.8 },
                colors: ['#FFD700', '#FFA500', '#FF4500']
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1, y: 0.8 },
                colors: ['#FFD700', '#FFA500', '#FF4500']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        };
        frame();

        // Play celebration sound if available
        const audio = new Audio('/assets/audio/correct.mp3');
        audio.volume = 0.6;
        audio.play().catch(e => console.log('Audio play prevented:', e));
    }, []);

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'rgba(0, 0, 0, 0.85)',
                    backdropFilter: 'blur(8px)',
                    zIndex: 10000,
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'center',
                    padding: '40px 20px',
                    overflowY: 'auto'
                }}
            >
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle, rgba(255,215,0,0.15) 0%, rgba(0,0,0,0) 70%)', pointerEvents: 'none' }} />

                <motion.div
                    initial={{ scale: 0.5, y: 50, rotateX: 45 }}
                    animate={{ scale: 1, y: 0, rotateX: 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
                    style={{
                        background: 'linear-gradient(145deg, var(--card-bg, #2c3e50), #1a252f)',
                        padding: '50px 40px',
                        borderRadius: '35px',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 30px rgba(255,215,0,0.3)',
                        border: '4px solid #FFD700',
                        maxWidth: '500px',
                        width: '100%',
                        textAlign: 'center',
                        position: 'relative',
                        overflow: 'hidden',
                        margin: 'auto'
                    }}
                >
                    {/* Decorative Background Elements */}
                    <div style={{ position: 'absolute', top: '-50px', right: '-50px', fontSize: '150px', opacity: 0.05, transform: 'rotate(15deg)', pointerEvents: 'none' }}>🦅</div>
                    <div style={{ position: 'absolute', bottom: '-20px', left: '-20px', fontSize: '100px', opacity: 0.05, transform: 'rotate(-15deg)', pointerEvents: 'none' }}>🔥</div>

                    <div style={{ position: 'absolute', top: '20px', right: '20px', display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(0,0,0,0.2)', padding: '5px 15px 5px 5px', borderRadius: '30px', zIndex: 10 }}>
                         <AvatarFrame emoji={currentAvatar.emoji} streak={currentStudyStreak} size="1.2em" />
                         <span style={{ color: '#fff', fontSize: '0.85em', fontWeight: 'bold' }}>{displayName || 'Eagle Learner'}</span>
                    </div>

                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', delay: 0.4, bounce: 0.6 }}
                        style={{ fontSize: '5em', marginBottom: '10px', filter: 'drop-shadow(0 10px 15px rgba(255,215,0,0.4))' }}
                    >
                        🏆
                    </motion.div>

                    <h2 style={{ fontSize: '2em', fontWeight: '900', color: 'var(--text-primary)', margin: '0 0 10px 0', letterSpacing: '-0.5px' }}>
                        {uiLang === 'en' ? 'Incredible Milestone!' : '素晴らしい達成です！'}
                    </h2>
                    
                    <div style={{ margin: '30px 0', padding: '20px', background: 'rgba(255,215,0,0.1)', borderRadius: '20px', border: '2px dashed #FFD700' }}>
                        <p style={{ margin: 0, fontSize: '1.2em', color: 'var(--text-secondary)', fontWeight: 'bold' }}>
                            {uiLang === 'en' ? 'Total Study Days' : '累計学習日数'}
                        </p>
                        <motion.div 
                            initial={{ scale: 0.8 }}
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ delay: 0.8, duration: 0.5 }}
                            style={{ fontSize: '4em', fontWeight: '900', color: '#FFD700', textShadow: '0 4px 15px rgba(255,215,0,0.5)', lineHeight: '1.1' }}
                        >
                            {milestone} <span style={{ fontSize: '0.4em' }}>Days</span>
                        </motion.div>
                    </div>

                    <p style={{ fontSize: '1.15em', color: 'var(--text-muted)', fontWeight: '700', marginBottom: '40px', lineHeight: '1.6' }}>
                        {uiLang === 'en' 
                            ? "Consistency is the key to mastery. You are doing amazing! Share your progress with the world."
                            : "継続は力なり。あなたの努力は確実に力になっています！この実績を世界にシェアしましょう。"}
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <button 
                            onClick={(e) => { e.preventDefault(); handleTwitterShare(); }}
                            className="btn-base"
                            style={{ 
                                background: '#1DA1F2', color: '#fff', padding: '15px', borderRadius: '15px', 
                                fontSize: '1.2em', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                                boxShadow: '0 5px 15px rgba(29,161,242,0.4)', transition: 'transform 0.2s, box-shadow 0.2s',
                                border: 'none', cursor: 'pointer'
                            }}
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: '20px', height: '20px', fill: 'currentColor' }}><g><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.008 5.964H5.078z"></path></g></svg>
                            {uiLang === 'en' ? 'Share on X' : 'X でシェア'}
                        </button>

                        <button 
                            onClick={(e) => { e.preventDefault(); handleLinkedInShare(); }}
                            className="btn-base"
                            style={{ 
                                background: '#0A66C2', color: '#fff', padding: '15px', borderRadius: '15px', 
                                fontSize: '1.2em', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                                boxShadow: '0 5px 15px rgba(10,102,194,0.4)', transition: 'transform 0.2s, box-shadow 0.2s',
                                border: 'none', cursor: 'pointer'
                            }}
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: '20px', height: '20px', fill: 'currentColor' }}><g><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path></g></svg>
                            {uiLang === 'en' ? 'Share on LinkedIn' : 'LinkedIn でシェア'}
                        </button>

                        <button 
                            onClick={(e) => { e.preventDefault(); handleNativeShare(); }}
                            className="btn-base"
                            style={{ 
                                background: '#34495E', color: '#fff', padding: '15px', borderRadius: '15px', 
                                fontSize: '1.2em', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                                boxShadow: '0 5px 15px rgba(52,73,94,0.4)', transition: 'transform 0.2s, box-shadow 0.2s',
                                border: 'none', cursor: 'pointer'
                            }}
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: '20px', height: '20px', fill: 'currentColor', stroke: 'currentColor', strokeWidth: 1 }}><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"></path></svg>
                            {uiLang === 'en' ? 'Share' : 'その他の方法でシェア'}
                        </button>

                        <button 
                            className="btn-base"
                            onClick={onClose}
                            style={{ 
                                background: 'transparent',
                                color: 'var(--text-muted)',
                                padding: '15px',
                                fontSize: '1.1em',
                                fontWeight: '800',
                                border: '2px solid var(--card-border)',
                                borderRadius: '20px',
                                marginTop: '10px'
                            }}
                        >
                            {uiLang === 'en' ? 'Close' : '閉じる'}
                        </button>
                    </div>
                    
                    {/* Add Ad at the bottom of the Milestone Modal */}
                    {!isPremium && (
                    <div style={{ marginTop: '25px', paddingTop: '20px', borderTop: '2px dashed var(--card-border)', textAlign: 'center' }}>
                        <p style={{ fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: 'bold', margin: '0 0 10px 0' }}>Advertisement</p>
                        <GoogleAd />
                    </div>
                    )}
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
