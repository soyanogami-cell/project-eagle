import React, { useEffect, useState, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import CoinIcon from './CoinIcon';
import { AppContext } from '../contexts/AppContext';
import { AVATAR_DB } from '../services/shopService';
import { openUrl } from '../utils/openUrl';

const chestAssets = {
    bronze: '📦', // Simple wooden/bronze crate vibe
    silver: '🧰', // Silver/Steel tool chest vibe
    gold: '👑'    // Golden crown/treasure vibe
};

export default function ChestRewardModal({ isOpen, onClose, tier, rewards }) {
    const { displayName, totalStudyDays, avatarId, user } = useContext(AppContext);
    const [step, setStep] = useState('closed'); // 'closed' | 'opening' | 'revealed'

    const playCheerSound = () => {
        try {
            const audio = new Audio('/sounds/success.mp3');
            audio.volume = 0.5;
            audio.play();
        } catch (e) {}
    };

    useEffect(() => {
        if (isOpen) {
            setStep('closed');
            // Auto open after a tiny delay for suspense
            const t = setTimeout(() => {
                setStep('opening');
                setTimeout(() => {
                    setStep('revealed');
                    triggerConfetti(tier);
                    playCheerSound();
                }, 1200);
            }, 500);
            return () => clearTimeout(t);
        }
    }, [isOpen, tier]);

    const triggerConfetti = (tier) => {
        let colors = ['#f39c12', '#f1c40f', '#fff'];
        if (tier === 'silver') colors = ['#bdc3c7', '#ecf0f1', '#95a5a6'];
        if (tier === 'bronze') colors = ['#cd7f32', '#e6a15c', '#8b4513'];

        const duration = 2000;
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: colors
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: colors
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)',
                    zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'flex-start',
                    padding: '40px 20px', overflowY: 'auto'
                }}
            >
                <div style={{ textAlign: 'center', color: '#fff', position: 'relative', width: '100%', maxWidth: '500px', margin: '0 auto' }}>
                    
                    {step === 'closed' || step === 'opening' ? (
                        <motion.div
                            animate={step === 'opening' ? {
                                scale: [1, 1.2, 0.9, 1.3, 0],
                                rotate: [0, -10, 10, -15, 15, 0]
                            } : { scale: 1 }}
                            transition={{ duration: 1.2, ease: "easeInOut" }}
                            style={{ fontSize: '8em', filter: 'drop-shadow(0 0 20px rgba(255,215,0,0.5))' }}
                        >
                            {chestAssets[tier] || '🎁'}
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0, y: 50 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            transition={{ type: "spring", bounce: 0.6 }}
                            style={{ 
                                background: 'linear-gradient(135deg, #FFEFBA, #FFFFFF)', 
                                padding: '40px 30px', 
                                borderRadius: '30px', 
                                boxShadow: '0 20px 50px rgba(0,0,0,0.5)', 
                                margin: '20px',
                                border: '6px solid #FFD700',
                                position: 'relative'
                            }}
                        >
                            <div style={{ position: 'absolute', top: '-30px', left: '50%', transform: 'translateX(-50%)', fontSize: '4em' }}>
                                👑
                            </div>
                            <h2 style={{ fontSize: '1.8em', fontWeight: '900', color: '#B8860B', marginBottom: '5px', marginTop: '10px' }}>
                                クエスト完全制覇！
                            </h2>
                            <p style={{ color: '#555', marginBottom: '30px', fontWeight: 'bold' }}>
                                <span style={{fontSize:'1.2em', color: '#000'}}>{displayName}さん</span><br/>
                                素晴らしい継続力です！輝かしい努力の証を授与します！
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', alignItems: 'center' }}>
                                {/* Guaranteed XP & Coins (Dual Currency) */}
                                {rewards?.xp > 0 && (
                                    <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 }} style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '90%' }}>
                                        <div style={{ background: 'rgba(26, 188, 156, 0.1)', border: '2px solid #1abc9c', padding: '15px 20px', borderRadius: '15px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                                            <div style={{ fontSize: '2.5em' }}>✨</div>
                                            <div style={{ textAlign: 'left' }}>
                                                <div style={{ fontWeight: '900', color: '#1abc9c', fontSize: '1.3em' }}>+{rewards.xp} XP</div>
                                                <div style={{ fontSize: '0.8em', color: '#16a085', fontWeight: 'bold' }}>ペット育成用ポイント</div>
                                            </div>
                                        </div>
                                        <div style={{ background: 'rgba(255, 215, 0, 0.1)', border: '2px solid #f39c12', padding: '15px 20px', borderRadius: '15px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                                            <div style={{ fontSize: '2.5em' }}>💰</div>
                                            <div style={{ textAlign: 'left' }}>
                                                <div style={{ fontWeight: '900', color: '#f39c12', fontSize: '1.3em' }}>+{rewards.xp} G</div>
                                                <div style={{ fontSize: '0.8em', color: '#d35400', fontWeight: 'bold' }}>アバター用ゴールド</div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {/* Items (Temporarily Disabled for Pets Feature)
                                {rewards?.snacks > 0 && (
                                    <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5 }} style={{ background: 'rgba(255, 165, 0, 0.1)', border: '2px solid orange', padding: '15px 25px', borderRadius: '15px', display: 'flex', alignItems: 'center', gap: '15px', width: '80%' }}>
                                        <div style={{ fontSize: '2.5em' }}>🦴</div>
                                        <div style={{ textAlign: 'left' }}>
                                            <div style={{ fontWeight: 'bold', color: 'orange' }}>プチおやつ x{rewards.snacks}</div>
                                            <div style={{ fontSize: '0.8em', color: 'var(--text-muted)' }}>相棒の親密度UP</div>
                                        </div>
                                    </motion.div>
                                )}

                                {rewards?.premiumJerky > 0 && (
                                    <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.7 }} style={{ background: 'rgba(231, 76, 60, 0.1)', border: '2px solid #e74c3c', padding: '15px 25px', borderRadius: '15px', display: 'flex', alignItems: 'center', gap: '15px', width: '80%' }}>
                                        <div style={{ fontSize: '2.5em' }}>🍖</div>
                                        <div style={{ textAlign: 'left' }}>
                                            <div style={{ fontWeight: 'bold', color: '#e74c3c' }}>高級ジャーキー x{rewards.premiumJerky}</div>
                                            <div style={{ fontSize: '0.8em', color: 'var(--text-muted)' }}>親密度が大幅UP</div>
                                        </div>
                                    </motion.div>
                                )}
                                */}

                                {rewards?.freezeCrystals > 0 && (
                                    <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.9 }} style={{ background: 'rgba(52, 152, 219, 0.1)', border: '2px solid #3498db', padding: '15px 25px', borderRadius: '15px', display: 'flex', alignItems: 'center', gap: '15px', width: '80%' }}>
                                        <div style={{ fontSize: '2.5em' }}>🧊</div>
                                        <div style={{ textAlign: 'left' }}>
                                            <div style={{ fontWeight: 'bold', color: '#3498db' }}>ストリークフリーズ x{rewards.freezeCrystals}</div>
                                            <div style={{ fontSize: '0.8em', color: 'var(--text-muted)' }}>連続記録の消失を1回防ぐ</div>
                                        </div>
                                    </motion.div>
                                )}
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '40px', alignItems: 'center' }}>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => {
                                        const emoji = AVATAR_DB?.find(a => a.id === avatarId)?.emoji || '🦅';
                                        const text = `今週の厳しいクエストを完全制覇し、最高の報酬をゲットしました！${emoji}✨ 継続日数は${totalStudyDays || 0}日！ #ProjectEagle`;
                                        const refUrl = `https://soya-eagle-online.com/?ref=${user?.uid || ''}`;
                                        const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(refUrl)}`;
                                        openUrl(shareUrl);
                                    }}
                                    style={{ background: '#000', color: '#fff', border: 'none', padding: '15px 30px', borderRadius: '25px', fontSize: '1em', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 5px 15px rgba(0,0,0,0.3)', width: '90%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}
                                >
                                    <span style={{ fontSize: '1.2em' }}>𝕏</span> 努力の証をシェアする
                                </motion.button>

                                <button
                                    onClick={onClose}
                                    style={{ background: 'transparent', color: '#555', border: 'none', padding: '10px 40px', fontSize: '1.1em', cursor: 'pointer', textDecoration: 'underline', fontWeight: 'bold' }}
                                >
                                    受け取って閉じる
                                </button>
                            </div>
                        </motion.div>
                    )}
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
