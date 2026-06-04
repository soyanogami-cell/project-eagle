import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BabyEagle from './BabyEagle';

export default function EvolutionOverlay({ targetForm, onComplete, currentForm = 'baby' }) {
    const [phase, setPhase] = useState(0); // 0: init, 1: heartbeat, 2: charge, 3: flash & reveal
    const [showTree, setShowTree] = useState(false);
    const [xpProgress, setXpProgress] = useState(0);
    
    useEffect(() => {
        let ctx = null;
        try {
            ctx = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.log("Audio not supported");
        }

        // Phase 1: Heartbeat (0s - 2s)
        if (ctx) {
            const playHeartbeat = (time) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.frequency.setValueAtTime(40, ctx.currentTime + time);
                osc.frequency.exponentialRampToValueAtTime(10, ctx.currentTime + time + 0.3);
                gain.gain.setValueAtTime(0.8, ctx.currentTime + time);
                gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + time + 0.3);
                osc.connect(gain); gain.connect(ctx.destination);
                osc.start(ctx.currentTime + time);
                osc.stop(ctx.currentTime + time + 0.3);
            };
            playHeartbeat(0);
            playHeartbeat(0.4);
            playHeartbeat(1.2);
            playHeartbeat(1.6);
        }

        setTimeout(() => setPhase(1), 100);

        // Phase 2: Charge (2.5s - 4.5s)
        setTimeout(() => {
            setPhase(2);
            if (ctx) {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(100, ctx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 2.0);
                gain.gain.setValueAtTime(0, ctx.currentTime);
                gain.gain.linearRampToValueAtTime(0.8, ctx.currentTime + 2.0);
                osc.connect(gain); gain.connect(ctx.destination);
                osc.start(ctx.currentTime);
                osc.stop(ctx.currentTime + 2.0);
            }
        }, 2500);

        // Phase 3: Flash & Reveal (4.5s+)
        setTimeout(() => {
            setPhase(3);
            if (ctx) {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'square';
                
                // Arpeggio Fanfare (Task 169)
                const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98, 2093.00];
                notes.forEach((freq, idx) => {
                    osc.frequency.setValueAtTime(freq, ctx.currentTime + (idx * 0.08));
                });
                
                gain.gain.setValueAtTime(0.6, ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 2.5);
                osc.connect(gain); gain.connect(ctx.destination);
                osc.start(ctx.currentTime);
                osc.stop(ctx.currentTime + 2.5);
            }

            // Fill XP fluid-wave progress bar progressively (Task 165)
            let currentXp = 0;
            const xpInterval = setInterval(() => {
                currentXp += 2;
                if (currentXp >= 100) {
                    setXpProgress(100);
                    clearInterval(xpInterval);
                } else {
                    setXpProgress(currentXp);
                }
            }, 25);
        }, 4500);

    }, []);

    const formNames = { baby: 'ベイビーイーグル', teen: 'ティーンイーグル', eagle: '極光コズミックイーグル' };

    return (
        <div className={`evolution-overlay ${phase >= 3 ? 'phase-reveal' : 'phase-dark'}`} style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: phase >= 3 ? 'radial-gradient(circle at center, rgba(15, 10, 35, 0.98), rgba(5, 5, 15, 1))' : '#05050f',
            display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'flex-start',
            zIndex: 10000, padding: '40px 20px', overflowY: 'auto'
        }}>
            
            {phase === 2 && (
                <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:2}} style={{ position:'absolute', width:'100%', height:'100%', background:'#fff', zIndex: 10002, mixBlendMode:'overlay' }} />
            )}

            {phase === 3 && (
                <motion.div initial={{opacity:1}} animate={{opacity:0}} transition={{duration:1.5}} style={{ position:'absolute', top:0, left:0, width:'100%', height:'100%', background:'#fff', zIndex: 10005, pointerEvents:'none' }} />
            )}

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', width: '100%', maxWidth: '500px', margin: '0 auto' }}>
                <motion.div 
                    animate={
                        phase === 1 ? { scale: [1, 1.15, 1, 1.15, 1], transition: { duration: 1.0, repeat: Infinity } } :
                        phase === 2 ? { x: [-15, 15, -15, 15, 0], scale: 1.25, opacity: [1, 0.7, 1], transition: { duration: 0.08, repeat: Infinity } } :
                        phase >= 3 ? { scale: [0.5, 1.35, 1], rotate: [0, 360], transition: { duration: 1.2 } } : {}
                    }
                    style={{ position: 'relative', zIndex: 10001, filter: phase < 3 ? 'none' : 'drop-shadow(0 0 40px rgba(241,196,15,0.7))' }}
                >
                    {phase >= 3 && (
                        <div style={{
                            position: 'absolute', top: '-60px', left: '-60px', width: '220px', height: '220px', borderRadius: '50%',
                            background: 'radial-gradient(circle, rgba(241,196,15,0.2) 0%, transparent 70%)',
                            animation: 'spin 10s linear infinite', zIndex: -1
                        }} />
                    )}
                    
                    <BabyEagle companion={phase >= 3 ? targetForm : currentForm} size="large" mood={phase >= 3 ? 'happy' : 'idle'} />
                </motion.div>

                <AnimatePresence>
                    {phase >= 3 && (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.2, duration: 0.8 }}
                            style={{ width: '100%', textAlign: 'center', color: '#fff', zIndex: 10003 }}
                        >
                            <h2 style={{ fontSize: '2.2rem', fontWeight: '950', background: 'linear-gradient(135deg, #f1c40f, #e74c3c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: 0, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                                EVOLUTION SUCCESS!
                            </h2>
                            <p style={{ fontSize: '1.25rem', margin: '8px 0 24px 0', fontWeight: '800', color: 'rgba(255, 255, 255, 0.9)' }}>
                                相棒が「{formNames[targetForm] || '新しい姿'}」に進化しました！
                            </p>

                            {/* Level Up XP Neon Fluid-Wave Bar (Task 165) */}
                            <div style={{ margin: '20px 0', position: 'relative' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: '800', color: '#3498db', marginBottom: '6px', padding: '0 4px' }}>
                                    <span>EXP LEVEL UP</span>
                                    <span>{Math.floor(xpProgress)}%</span>
                                </div>
                                <div style={{
                                    width: '100%', height: '20px', background: 'rgba(255,255,255,0.05)',
                                    borderRadius: '10px', overflow: 'hidden', border: '1px solid rgba(52, 152, 219, 0.3)',
                                    position: 'relative', boxShadow: '0 0 15px rgba(52, 152, 219, 0.1)'
                                }}>
                                    <motion.div
                                        style={{
                                            width: `${xpProgress}%`, height: '100%',
                                            background: 'linear-gradient(90deg, #3498db, #2ecc71)',
                                            boxShadow: '0 0 20px #3498db', position: 'relative'
                                        }}
                                    >
                                        {/* Dynamic Neon liquid wavy visual effect */}
                                        <div style={{
                                            position: 'absolute', top: 0, right: 0, bottom: 0, left: 0,
                                            backgroundImage: 'linear-gradient(45deg, rgba(255,255,255,0.15) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.15) 75%, transparent 75%, transparent)',
                                            backgroundSize: '40px 40px',
                                            animation: 'move-bg 1s linear infinite'
                                        }} />
                                    </motion.div>
                                </div>
                            </div>

                            {/* Mascot Evolution Tree Diagram Toggle Button (Task 164) */}
                            <button
                                onClick={() => setShowTree(!showTree)}
                                style={{
                                    padding: '8px 18px', background: 'rgba(255, 255, 255, 0.08)',
                                    border: '1px solid rgba(255,255,255,0.15)', borderRadius: '20px',
                                    color: '#fff', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer',
                                    marginBottom: '20px', transition: 'all 0.2s', display: 'inline-flex', alignItems: 'center', gap: '6px'
                                }}
                            >
                                🧬 {showTree ? '進化ツリーを隠す' : '進化ツリー図を表示'}
                            </button>

                            {/* Mascot Evolution Tree (Task 164) */}
                            <AnimatePresence>
                                {showTree && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        style={{
                                            background: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255,255,255,0.08)',
                                            borderRadius: '16px', padding: '16px', marginBottom: '24px', overflow: 'hidden'
                                        }}
                                    >
                                        <div style={{ fontSize: '0.9rem', fontWeight: '900', color: '#f1c40f', marginBottom: '16px' }}>
                                            🐾 イーグル進化ルートツリー
                                        </div>
                                        <svg width="100%" height="110" viewBox="0 0 320 110" style={{ overflow: 'visible' }}>
                                            <defs>
                                                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                                                    <feGaussianBlur stdDeviation="3" result="blur" />
                                                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                                                </filter>
                                            </defs>
                                            {/* Connection Lines with glowing properties */}
                                            <line x1="50" y1="55" x2="160" y2="55" stroke={targetForm === 'teen' || targetForm === 'eagle' ? '#2ecc71' : 'rgba(255,255,255,0.15)'} strokeWidth="3" filter={targetForm === 'teen' || targetForm === 'eagle' ? 'url(#glow)' : ''} />
                                            <line x1="160" y1="55" x2="270" y2="55" stroke={targetForm === 'eagle' ? '#f1c40f' : 'rgba(255,255,255,0.15)'} strokeWidth="3" filter={targetForm === 'eagle' ? 'url(#glow)' : ''} />

                                            {/* Form 1: Baby */}
                                            <circle cx="50" cy="55" r="14" fill="#34495e" stroke="#2ecc71" strokeWidth="3" filter="url(#glow)" />
                                            <text x="50" y="59" fontSize="9" textAnchor="middle" fill="#fff" fontWeight="bold">🍼</text>
                                            <text x="50" y="85" fontSize="8" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontWeight="800">ベイビー</text>

                                            {/* Form 2: Teen */}
                                            <circle cx="160" cy="55" r="14" fill="#34495e" stroke={targetForm === 'teen' || targetForm === 'eagle' ? '#2ecc71' : 'rgba(255,255,255,0.15)'} strokeWidth="3" filter={targetForm === 'teen' || targetForm === 'eagle' ? 'url(#glow)' : ''} />
                                            <text x="160" y="59" fontSize="9" textAnchor="middle" fill="#fff" fontWeight="bold">👦</text>
                                            <text x="160" y="85" fontSize="8" textAnchor="middle" fill={targetForm === 'teen' ? '#2ecc71' : 'rgba(255,255,255,0.5)'} fontWeight="800">ティーン</text>

                                            {/* Form 3: Cosmic Eagle */}
                                            <circle cx="270" cy="55" r="14" fill="#34495e" stroke={targetForm === 'eagle' ? '#f1c40f' : 'rgba(255,255,255,0.15)'} strokeWidth="3" filter={targetForm === 'eagle' ? 'url(#glow)' : ''} />
                                            <text x="270" y="59" fontSize="9" textAnchor="middle" fill="#fff" fontWeight="bold">🦅</text>
                                            <text x="270" y="85" fontSize="8" textAnchor="middle" fill={targetForm === 'eagle' ? '#f1c40f' : 'rgba(255,255,255,0.5)'} fontWeight="800">コズミック</text>
                                        </svg>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <button
                                onClick={onComplete}
                                style={{
                                    width: '100%', padding: '15px', borderRadius: '18px', border: 'none',
                                    background: 'linear-gradient(135deg, #3498db, #9b59b6)',
                                    color: '#fff', fontWeight: '950', fontSize: '1.05rem', cursor: 'pointer',
                                    boxShadow: '0 8px 25px rgba(155,89,182,0.4)', transition: 'transform 0.2s'
                                }}
                            >
                                確認して戻る 🌟
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            
            {/* Embedded styles for wavy animation and tree spins */}
            <style dangerouslySetInnerHTML={{__html: `
                @keyframes move-bg {
                    0% { background-position: 0 0; }
                    100% { background-position: 40px 0; }
                }
                @keyframes spin {
                    100% { transform: rotate(360deg); }
                }
            `}} />
        </div>
    );
}
