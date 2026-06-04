import React, { useState, useEffect, useRef, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../contexts/AppContext';
import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import confetti from 'canvas-confetti';

export default function FocusTimer({ uiLang }) {
    const { user, xp, setXp, totalXp, setTotalXp } = useContext(AppContext);
    
    // Timer Core States
    const [active, setActive] = useState(false);
    const [duration, setDuration] = useState(null); // 15 or 25 minutes
    const [secondsLeft, setSecondsLeft] = useState(0);
    const [completed, setCompleted] = useState(false);
    
    // Mood selection popup state (Task 147)
    const [showMoodPopup, setShowMoodPopup] = useState(false);
    const [lastCompletedDuration, setLastCompletedDuration] = useState(0);

    // Audio sound generator active choice (Task 146)
    const [soundChoice, setSoundChoice] = useState('none'); // 'none' | 'lofi' | 'river' | 'cafe'

    // History & Heatmap state (Task 147, 148)
    const [sessionHistory, setSessionHistory] = useState([]);

    const durationRef = useRef(null);
    const intervalRef = useRef(null);

    // Load Focus history from localStorage on mount
    useEffect(() => {
        const savedHistory = localStorage.getItem('focusSessionHistory');
        if (savedHistory) {
            try {
                setSessionHistory(JSON.parse(savedHistory));
            } catch (e) {
                setSessionHistory([]);
            }
        }
    }, []);

    // Timer Interval Effect
    useEffect(() => {
        if (!active || secondsLeft <= 0) return;
        intervalRef.current = setInterval(() => {
            setSecondsLeft(prev => {
                if (prev <= 1) {
                    clearInterval(intervalRef.current);
                    triggerCompletedWorkflow();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(intervalRef.current);
    }, [active]);

    // Handle completed session transition
    const triggerCompletedWorkflow = () => {
        setActive(false);
        stopAmbientSounds();
        setSoundChoice('none');
        setLastCompletedDuration(durationRef.current);
        setShowMoodPopup(true);
        confetti({ particleCount: 150, spread: 85, origin: { y: 0.6 } });
    };

    // Log complete focus session to history (Task 147)
    const logFocusSession = async (mood) => {
        setShowMoodPopup(false);
        setCompleted(true);

        const currentDuration = lastCompletedDuration || 25;
        const newSession = {
            id: Date.now(),
            date: new Date().toISOString().split('T')[0], // 'YYYY-MM-DD'
            duration: currentDuration,
            mood: mood
        };

        const updatedHistory = [...sessionHistory, newSession];
        setSessionHistory(updatedHistory);
        localStorage.setItem('focusSessionHistory', JSON.stringify(updatedHistory));

        // Award XP
        const bonus = currentDuration === 25 ? 75 : 50;
        const newXp = (xp || 0) + bonus;
        const newTotalXp = (totalXp || 0) + bonus;
        setXp(newXp);
        setTotalXp(newTotalXp);

        if (user) {
            try {
                await setDoc(doc(db, "users", user.uid), { xp: newXp, totalXp: newTotalXp }, { merge: true });
            } catch (e) {
                console.error('Focus timer XP error:', e);
            }
        }

        setTimeout(() => setCompleted(false), 6000);
    };

    const startTimer = (mins) => {
        setDuration(mins);
        durationRef.current = mins;
        setSecondsLeft(mins * 60);
        setActive(true);
        setCompleted(false);
        setShowMoodPopup(false);
    };

    const cancelTimer = () => {
        clearInterval(intervalRef.current);
        setActive(false);
        stopAmbientSounds();
        setSoundChoice('none');
        setSecondsLeft(0);
        setDuration(null);
    };

    const formatTime = (s) => {
        const m = Math.floor(s / 60);
        const sec = s % 60;
        return `${m}:${String(sec).padStart(2, '0')}`;
    };

    // Calculate circular stroke Dash offset (Task 145)
    const totalSeconds = duration ? duration * 60 : 1;
    const elapsedSeconds = totalSeconds - secondsLeft;
    const circumference = 339.29; // 2 * pi * r (r=54)
    const strokeDashoffset = circumference - (elapsedSeconds / totalSeconds) * circumference;

    // Web Audio Synthesizer Engine (Task 146)
    const stopAmbientSounds = () => {
        if (window.focusAudioContext) {
            try {
                if (window.focusNodes) {
                    window.focusNodes.forEach(node => {
                        try { node.stop(); } catch(e) {}
                    });
                }
                window.focusAudioContext.close();
            } catch (e) {}
            window.focusAudioContext = null;
            window.focusNodes = null;
        }
    };

    const playAmbientSound = (type) => {
        stopAmbientSounds();
        if (type === 'none') return;
        if (!('AudioContext' in window || 'webkitAudioContext' in window)) return;

        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        window.focusAudioContext = ctx;
        window.focusNodes = [];

        const now = ctx.currentTime;

        if (type === 'lofi') {
            // 1. Cozy fire crackle background (random bandpassed bursts)
            const bufferSize = ctx.sampleRate * 2.0;
            const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const output = noiseBuffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                output[i] = Math.random() * 2 - 1;
            }
            const crackleNode = ctx.createBufferSource();
            crackleNode.buffer = noiseBuffer;
            crackleNode.loop = true;

            const filter = ctx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.value = 1000;
            filter.Q.value = 0.6;

            const gain = ctx.createGain();
            gain.gain.value = 0.005;

            crackleNode.connect(filter);
            filter.connect(gain);
            gain.connect(ctx.destination);
            crackleNode.start(now);
            window.focusNodes.push(crackleNode);

            // 2. Slow relaxing Lofi chords pad synthesizer
            const notes = [220, 261.63, 329.63, 392]; // Am7 chord arpeggio
            const playChords = () => {
                if (ctx.state === 'closed') return;
                const chordNow = ctx.currentTime;
                notes.forEach((f) => {
                    const osc = ctx.createOscillator();
                    const padGain = ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(f, chordNow);
                    
                    padGain.gain.setValueAtTime(0, chordNow);
                    padGain.gain.linearRampToValueAtTime(0.012, chordNow + 1.6);
                    padGain.gain.exponentialRampToValueAtTime(0.0001, chordNow + 3.8);

                    osc.connect(padGain);
                    padGain.connect(ctx.destination);
                    osc.start(chordNow);
                    osc.stop(chordNow + 4.0);
                });
            };
            playChords();
            const chordInterval = setInterval(playChords, 4000);
            window.focusNodes.push({ stop: () => clearInterval(chordInterval) });

            // 3. Gentle kick beat (90 BPM -> 1 beat every 1.33 seconds)
            const playKick = () => {
                if (ctx.state === 'closed') return;
                const kickNow = ctx.currentTime;
                const osc = ctx.createOscillator();
                const kickGain = ctx.createGain();
                osc.frequency.setValueAtTime(140, kickNow);
                osc.frequency.exponentialRampToValueAtTime(45, kickNow + 0.12);

                kickGain.gain.setValueAtTime(0.04, kickNow);
                kickGain.gain.exponentialRampToValueAtTime(0.0001, kickNow + 0.15);

                osc.connect(kickGain);
                kickGain.connect(ctx.destination);
                osc.start(kickNow);
                osc.stop(kickNow + 0.2);
            };
            playKick();
            const kickInterval = setInterval(playKick, 1333);
            window.focusNodes.push({ stop: () => clearInterval(kickInterval) });

        } else if (type === 'river') {
            // High-frequency bandpassed white noise frequency modulated by slow LFO
            const bufferSize = ctx.sampleRate * 2.0;
            const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                data[i] = Math.random() * 2 - 1;
            }
            const noise = ctx.createBufferSource();
            noise.buffer = buffer;
            noise.loop = true;

            const filter = ctx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.value = 550;
            filter.Q.value = 1.2;

            const gain = ctx.createGain();
            gain.gain.value = 0.016;

            noise.connect(filter);
            filter.connect(gain);
            gain.connect(ctx.destination);
            noise.start(now);
            window.focusNodes.push(noise);

            const lfo = ctx.createOscillator();
            lfo.frequency.value = 0.22; // 0.22Hz
            const lfoGain = ctx.createGain();
            lfoGain.gain.value = 140;

            lfo.connect(lfoGain);
            lfoGain.connect(filter.frequency);
            lfo.start(now);
            window.focusNodes.push(lfo);

        } else if (type === 'cafe') {
            // Deep pink noise background + dynamic glass clinks
            const bufferSize = ctx.sampleRate * 2.0;
            const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const data = buffer.getChannelData(0);
            
            let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
            for (let i = 0; i < bufferSize; i++) {
                const white = Math.random() * 2 - 1;
                b0 = 0.99886 * b0 + white * 0.0555179;
                b1 = 0.99332 * b1 + white * 0.0750759;
                b2 = 0.96900 * b2 + white * 0.1538520;
                b3 = 0.86650 * b3 + white * 0.3104856;
                b4 = 0.55000 * b4 + white * 0.5329522;
                b5 = -0.7616 * b5 - white * 0.0168980;
                data[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
                data[i] *= 0.11;
                b6 = white * 0.115926;
            }

            const noise = ctx.createBufferSource();
            noise.buffer = buffer;
            noise.loop = true;

            const gain = ctx.createGain();
            gain.gain.value = 0.014;

            noise.connect(gain);
            gain.connect(ctx.destination);
            noise.start(now);
            window.focusNodes.push(noise);

            const playCupClink = () => {
                if (ctx.state === 'closed') return;
                const clinkNow = ctx.currentTime;
                const osc = ctx.createOscillator();
                const clinkGain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(2400 + Math.random() * 600, clinkNow);

                clinkGain.gain.setValueAtTime(0.004, clinkNow);
                clinkGain.gain.exponentialRampToValueAtTime(0.0001, clinkNow + 0.12);

                osc.connect(clinkGain);
                clinkGain.connect(ctx.destination);
                osc.start(clinkNow);
                osc.stop(clinkNow + 0.2);
            };

            const clinkInterval = setInterval(() => {
                if (Math.random() < 0.35) {
                    playCupClink();
                }
            }, 2500);
            window.focusNodes.push({ stop: () => clearInterval(clinkInterval) });
        }
    };

    const handleSoundChoiceChange = (choice) => {
        setSoundChoice(choice);
        playAmbientSound(choice);
    };

    // Focus Heatmap Matrix calculations (Task 148)
    const renderHeatmap = () => {
        const days = [];
        const today = new Date();
        
        // Build last 30 days array
        for (let i = 29; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(today.getDate() - i);
            const dateString = date.toISOString().split('T')[0];
            
            // Sum minutes for this date
            const durationSum = sessionHistory
                .filter(item => item.date === dateString)
                .reduce((acc, curr) => acc + curr.duration, 0);
            
            days.push({ date: dateString, duration: durationSum });
        }

        return (
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(10, 1fr)',
                gap: '6px',
                marginTop: '10px'
            }}>
                {days.map((day, idx) => {
                    // Density colors
                    let bg = 'rgba(255,255,255,0.03)';
                    let border = 'rgba(255,255,255,0.05)';
                    if (day.duration >= 50) {
                        bg = '#00FF87';
                        border = 'rgba(0,255,135,0.3)';
                    } else if (day.duration >= 25) {
                        bg = 'rgba(0, 255, 135, 0.6)';
                        border = 'rgba(0,255,135,0.2)';
                    } else if (day.duration > 0) {
                        bg = 'rgba(0, 255, 135, 0.25)';
                        border = 'rgba(0,255,135,0.1)';
                    }

                    return (
                        <div
                            key={idx}
                            style={{
                                aspectRatio: '1 / 1',
                                borderRadius: '4px',
                                background: bg,
                                border: `1px solid ${border}`,
                                cursor: 'pointer'
                            }}
                            title={`${day.date}: ${day.duration} min focused`}
                        />
                    );
                })}
            </div>
        );
    };

    // 1. Completion & Hospitality Clear Screen from Haruka (Task 150)
    if (completed) {
        return (
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                style={{
                    marginBottom: '20px',
                    padding: '25px',
                    borderRadius: '24px',
                    background: 'rgba(16, 22, 48, 0.85)',
                    backdropFilter: 'blur(20px)',
                    border: '2px solid rgba(0, 255, 135, 0.3)',
                    textAlign: 'center',
                    color: '#fff',
                    fontFamily: "'Outfit', 'Inter', sans-serif"
                }}
            >
                <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🍵</div>
                
                {/* Haruka Bubble dialog */}
                <div style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '16px',
                    padding: '12px 16px',
                    fontSize: '0.88rem',
                    lineHeight: '1.5',
                    textAlign: 'left',
                    color: '#cbd5e1',
                    marginBottom: '15px',
                    position: 'relative'
                }}>
                    <strong>👩‍🏫 ハルカ (Haruka):</strong><br/>
                    「お疲れ様でした！温かいお茶をどうぞ。ゆっくり休んで、また一緒に頑張りましょうね！」
                </div>

                <p style={{ fontWeight: '950', fontSize: '1.25em', color: '#00FF87', margin: '0 0 5px 0' }}>
                    {uiLang === 'en' ? 'Focus Session Complete!' : 'フォーカスセッション完了！'}
                </p>
                <p style={{ fontWeight: 'bold', fontSize: '0.92em', color: 'rgba(255,255,255,0.6)', margin: 0 }}>
                    +{lastCompletedDuration === 25 ? 75 : 50} XP {uiLang === 'en' ? 'awarded!' : 'を獲得しました！'}
                </p>
            </motion.div>
        );
    }

    // 2. Mood check selector screen (Task 147)
    if (showMoodPopup) {
        return (
            <div style={{
                marginBottom: '20px',
                padding: '24px',
                borderRadius: '24px',
                background: 'rgba(16, 22, 48, 0.8)',
                backdropFilter: 'blur(20px)',
                border: '2px solid rgba(255,255,255,0.08)',
                textAlign: 'center',
                color: '#fff'
            }}>
                <h3 style={{ margin: '0 0 10px 0', fontSize: '1.1rem', fontWeight: '900', color: '#60efff' }}>
                    How is your feeling right now?
                </h3>
                <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)', marginBottom: '18px' }}>
                    セッション中の気分を記録しておきましょう
                </p>
                
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                    {[
                        { emoji: '😊', label: 'Great', color: '#00FF87' },
                        { emoji: '😐', label: 'Focused', color: '#60efff' },
                        { emoji: '🥱', label: 'Tired', color: '#f43f5e' }
                    ].map((moodItem) => (
                        <button
                            key={moodItem.label}
                            onClick={() => logFocusSession(moodItem.label)}
                            style={{
                                flex: 1,
                                padding: '12px 6px',
                                borderRadius: '16px',
                                border: '1px solid rgba(255,255,255,0.08)',
                                background: 'rgba(255,255,255,0.02)',
                                color: '#fff',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: '4px',
                                transition: 'all 0.2s'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.borderColor = moodItem.color;
                                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                                e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                            }}
                        >
                            <span style={{ fontSize: '1.75rem' }}>{moodItem.emoji}</span>
                            <span style={{ fontSize: '0.72rem' }}>{moodItem.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    // 3. Active ticking circular neon timer screen (Task 145)
    if (active) {
        return (
            <div style={{
                marginBottom: '20px',
                padding: '24px',
                borderRadius: '24px',
                background: 'rgba(16, 22, 48, 0.75)',
                border: '2px solid rgba(96, 239, 255, 0.25)',
                textAlign: 'center',
                color: '#fff',
                fontFamily: "'Outfit', 'Inter', sans-serif"
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                    <span style={{ fontSize: '0.82em', fontWeight: '900', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        ⏱️ FOCUS IN PROGRESS
                    </span>
                    <button
                        onClick={cancelTimer}
                        style={{
                            background: 'rgba(244,63,94,0.1)',
                            border: '1px solid rgba(244,63,94,0.2)',
                            color: '#f43f5e',
                            borderRadius: '8px',
                            padding: '4px 10px',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            fontSize: '0.75em'
                        }}
                    >
                        ✕ {uiLang === 'en' ? 'Cancel' : 'キャンセル'}
                    </button>
                </div>

                {/* SVG neon concentric circular progress countdown (Task 145) */}
                <div style={{ position: 'relative', width: '160px', height: '160px', margin: '0 auto 20px' }}>
                    <svg width="100%" height="100%" viewBox="0 0 120 120">
                        {/* Background track circle */}
                        <circle
                            cx="60" cy="60" r="54"
                            fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="6"
                        />
                        {/* Foreground neon glowing path */}
                        <circle
                            cx="60" cy="60" r="54"
                            fill="none"
                            stroke="#60efff"
                            strokeWidth="6"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            strokeLinecap="round"
                            transform="rotate(-90 60 60)"
                            style={{
                                filter: 'drop-shadow(0 0 5px #60efff)',
                                transition: 'stroke-dashoffset 1s linear'
                            }}
                        />
                    </svg>
                    
                    {/* Ticking tabular Clock text inside circle */}
                    <div style={{
                        position: 'absolute',
                        top: 0, left: 0, right: 0, bottom: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '2.2rem',
                        fontWeight: '900',
                        color: '#60efff',
                        textShadow: '0 0 8px rgba(96,239,255,0.3)',
                        fontVariantNumeric: 'tabular-nums'
                    }}>
                        {formatTime(secondsLeft)}
                    </div>
                </div>

                {/* Environment sound machine control panel (Task 146) */}
                <div style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    borderRadius: '16px',
                    padding: '12px 14px',
                    textAlign: 'left'
                }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: '900', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>
                        🔊 SOUND MACHINE (集中環境音)
                    </div>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
                        {[
                            { id: 'none', label: 'OFF', emoji: '🔇' },
                            { id: 'lofi', label: 'LOFI', emoji: '☕' },
                            { id: 'river', label: 'RIVER', emoji: '🍃' },
                            { id: 'cafe', label: 'CAFE', emoji: '🍩' }
                        ].map(s => (
                            <button
                                key={s.id}
                                onClick={() => handleSoundChoiceChange(s.id)}
                                style={{
                                    border: `1px solid ${soundChoice === s.id ? '#60efff' : 'rgba(255,255,255,0.08)'}`,
                                    background: soundChoice === s.id ? 'rgba(96,239,255,0.15)' : 'rgba(255,255,255,0.02)',
                                    color: soundChoice === s.id ? '#60efff' : '#fff',
                                    borderRadius: '8px',
                                    padding: '6px 2px',
                                    fontSize: '0.72rem',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '2px',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <span style={{ fontSize: '1rem' }}>{s.emoji}</span>
                                <span>{s.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <p style={{ margin: '14px 0 0', fontSize: '0.78em', fontWeight: 'bold', color: 'rgba(255,255,255,0.4)' }}>
                    🎯 +{duration === 25 ? 75 : 50} XP on completion!
                </p>
            </div>
        );
    }

    // 4. Default Setup screen
    return (
        <div style={{
            marginBottom: '20px',
            padding: '20px',
            borderRadius: '24px',
            background: 'rgba(16, 22, 48, 0.65)',
            border: '2px solid rgba(255,255,255,0.08)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
            color: '#fff',
            fontFamily: "'Outfit', 'Inter', sans-serif"
        }}>
            <p style={{ margin: '0 0 12px 0', fontSize: '0.95rem', fontWeight: '900', color: '#fff', letterSpacing: '0.5px' }}>
                ⏱️ {uiLang === 'en' ? 'Zen Focus Timer' : '禅フォーカスタイマー'}
            </p>
            
            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <button onClick={() => startTimer(15)}
                    style={{
                        flex: 1,
                        padding: '14px',
                        borderRadius: '16px',
                        border: 'none',
                        background: 'linear-gradient(135deg, #00FF87, #60EFFF)',
                        color: '#080c1c',
                        fontWeight: '900',
                        fontSize: '0.9rem',
                        cursor: 'pointer',
                        boxShadow: '0 4px 15px rgba(0,255,135,0.25)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center'
                    }}>
                    <span>⚡ 15 {uiLang === 'en' ? 'min' : '分'}</span>
                    <span style={{ fontSize: '0.7em', fontWeight: '800', opacity: 0.8, marginTop: '2px' }}>+50 XP</span>
                </button>
                <button onClick={() => startTimer(25)}
                    style={{
                        flex: 1,
                        padding: '14px',
                        borderRadius: '16px',
                        border: 'none',
                        background: 'linear-gradient(135deg, #f43f5e, #a855f7)',
                        color: '#fff',
                        fontWeight: '900',
                        fontSize: '0.9rem',
                        cursor: 'pointer',
                        boxShadow: '0 4px 15px rgba(244,63,94,0.25)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center'
                    }}>
                    <span>🔥 25 {uiLang === 'en' ? 'min' : '分'}</span>
                    <span style={{ fontSize: '0.7em', fontWeight: '800', opacity: 0.8, marginTop: '2px' }}>+75 XP</span>
                </button>
            </div>

            {/* Emerald contribution heatmap (Task 148) */}
            <div style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '18px',
                padding: '14px 16px',
                boxShadow: 'inset 0 0 10px rgba(0,0,0,0.1)'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.78rem', fontWeight: '900', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.5px' }}>
                        📅 FOCUS ACTIVITY HEATMAP (活動カレンダー)
                    </span>
                    <span style={{ fontSize: '0.72rem', color: '#00FF87', fontWeight: 'bold' }}>
                        {sessionHistory.length} Sessions Total
                    </span>
                </div>
                {renderHeatmap()}
            </div>
        </div>
    );
}
