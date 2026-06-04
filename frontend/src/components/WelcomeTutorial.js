import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../contexts/AppContext';
import { getAnalytics, logEvent } from 'firebase/analytics';

const isEN = typeof navigator !== 'undefined' && !navigator.language?.startsWith('ja');

const COURSE_PICKS = [
    { key: 'japanese_kana', emoji: '🎌', name: isEN ? 'Hiragana & Katakana' : 'ひらがな・カタカナ', level: isEN ? 'Absolute Beginner' : '超初心者', desc: isEN ? 'Learn Japanese characters from zero' : '日本語の文字をゼロから', color: '#e74c3c' },
    { key: 'jlpt_n5',      emoji: '🇯🇵', name: 'JLPT N5',          level: isEN ? 'Beginner' : '初心者',   desc: isEN ? '800 words + grammar basics' : '基本単語800語＋文法',   color: '#3498db' },
    { key: 'jlpt_n3',      emoji: '📘', name: 'JLPT N3',          level: isEN ? 'Intermediate' : '中級',     desc: isEN ? '3750 words + listening + mock exams' : '3750語＋聴解＋模試',   color: '#9b59b6' },
    { key: 'positive_japanese', emoji: '🌸', name: isEN ? 'Positive Japanese' : 'ポジティブな日本語', level: isEN ? 'All Levels' : '全レベル', desc: isEN ? 'Useful positive phrases for daily life' : '日常で使える前向きフレーズ', color: '#1abc9c' },
];

const STEPS = [
    {
        emoji: '🦅',
        title: isEN ? 'Welcome to Project Eagle!' : 'ようこそ Project Eagle へ！',
        subtitle: isEN ? 'AI-Powered Language Learning' : 'Welcome to Project Eagle!',
        desc: isEN
            ? 'A next-generation language learning platform powered by AI.\nLearn JLPT, TOEIC & conversational English — for free.'
            : 'AI搭載の次世代語学学習プラットフォーム。\nJLPT・TOEIC・英会話を無料で学べます。',
        color: '#0070f3',
    },
    {
        emoji: '📚',
        title: isEN ? 'Which course suits you?' : 'あなたに合ったコースは？',
        subtitle: isEN ? 'Choose your starting course' : 'Choose your starting course',
        desc: null, // Custom render
        color: '#1abc9c',
    },
    {
        emoji: '🔥',
        title: isEN ? 'Keep your streak alive!' : '毎日続けて報酬GET！',
        subtitle: isEN ? 'Daily streaks earn rewards' : 'Daily streaks earn rewards',
        desc: isEN
            ? 'Log in daily for +10G. 7-day streak = +110G bonus!\nCompete with other learners on the leaderboard 🏆'
            : '毎日ログインで +10G、7日連続で +110G！\nランキングで他のユーザーと競争しよう 🏆',
        color: '#f39c12',
    },
];

export default function WelcomeTutorial() {
    const { setCourse, setCategory, setSelectedSubCategory, isXrMode } = useContext(AppContext);
    const [isOpen, setIsOpen] = useState(false);
    const [step, setStep] = useState(0);
    const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

    useEffect(() => {
        if (!isXrMode || !isOpen) return;
        const handleMouseMove = (e) => {
            const x = (e.clientX - window.innerWidth / 2) * 0.06;
            const y = (e.clientY - window.innerHeight / 2) * 0.06;
            setMouseOffset({ x, y });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [isXrMode, isOpen]);

    const trackEvent = (name, params = {}) => {
        try { logEvent(getAnalytics(), name, params); } catch (e) { /* silent */ }
    };

    useEffect(() => {
        const done = localStorage.getItem('eagle_tutorial_done');
        if (!done) {
            const timer = setTimeout(() => {
                setIsOpen(true);
                trackEvent('onboarding_start');
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleClose = (source = 'skip') => {
        setIsOpen(false);
        localStorage.setItem('eagle_tutorial_done', 'true');
        trackEvent('onboarding_complete', { source, step: step + 1, total_steps: STEPS.length });
    };

    const handleNext = () => {
        if (step < STEPS.length - 1) {
            trackEvent('onboarding_step', { step: step + 2, step_name: STEPS[step + 1].title });
            setStep(step + 1);
        } else {
            handleClose('finished');
        }
    };

    if (!isOpen) return null;

    const current = STEPS[step];

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)',
                    display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
                    zIndex: 10003, padding: '40px 20px', overflowY: 'auto'
                }}
            >
                <motion.div
                    key={step}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ 
                        opacity: 1, 
                        scale: 1,
                        x: isXrMode ? mouseOffset.x : 0, 
                        y: isXrMode ? mouseOffset.y : 0,
                        rotateX: isXrMode ? -mouseOffset.y * 0.6 : 0,
                        rotateY: isXrMode ? mouseOffset.x * 0.6 : 0
                    }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 180 }}
                    style={{
                        background: isXrMode 
                            ? 'linear-gradient(145deg, rgba(26, 26, 46, 0.95), rgba(22, 33, 62, 0.95))'
                            : 'linear-gradient(145deg, #1a1a2e, #16213e)',
                        width: '100%', maxWidth: '380px',
                        borderRadius: '28px', padding: '40px 28px 30px',
                        position: 'relative', overflow: 'hidden',
                        boxShadow: isXrMode 
                            ? '0 30px 70px rgba(0, 255, 204, 0.2), inset 0 1px 2px rgba(255, 255, 255, 0.15)'
                            : '0 25px 60px rgba(0,0,0,0.6)',
                        border: isXrMode ? '1.5px solid #00ffcc' : `1px solid ${current.color}33`,
                        textAlign: 'center',
                        transformStyle: 'preserve-3d',
                        perspective: '1000px',
                        transition: 'border-color 0.4s ease, box-shadow 0.4s ease',
                        margin: '0 auto'
                    }}
                >
                    {/* Skip button */}
                    <button 
                        onClick={handleClose}
                        style={{
                            position: 'absolute', top: '14px', right: '16px',
                            background: 'transparent', border: 'none',
                            color: 'rgba(255,255,255,0.4)', fontSize: '0.85em',
                            cursor: 'pointer', fontWeight: '700',
                        }}
                    >
                        Skip
                    </button>

                    {/* Glow */}
                    <div style={{
                        position: 'absolute', top: '-40px', left: '50%', transform: 'translateX(-50%)',
                        width: '180px', height: '180px', borderRadius: '50%',
                        background: `radial-gradient(circle, ${current.color}20, transparent 70%)`,
                        pointerEvents: 'none'
                    }} />

                    {/* Emoji */}
                    <motion.div
                        animate={{ scale: [1, 1.15, 1] }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        style={{ fontSize: '4em', marginBottom: '16px', position: 'relative', zIndex: 2 }}
                    >
                        {current.emoji}
                    </motion.div>

                    {/* Title */}
                    <h2 style={{
                        fontSize: '1.4em', fontWeight: '900', color: '#fff',
                        margin: '0 0 4px', position: 'relative', zIndex: 2,
                    }}>
                        {current.title}
                    </h2>
                    <p style={{
                        fontSize: '0.85em', color: 'rgba(255,255,255,0.5)', fontWeight: '700',
                        margin: '0 0 20px', position: 'relative', zIndex: 2,
                    }}>
                        {current.subtitle}
                    </p>

                    {/* Description or Course Picker */}
                    {current.desc ? (
                        <p style={{
                            fontSize: '0.95em', color: 'rgba(255,255,255,0.75)',
                            lineHeight: 1.7, margin: '0 0 28px',
                            whiteSpace: 'pre-line', position: 'relative', zIndex: 2,
                        }}>
                            {current.desc}
                        </p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px', position: 'relative', zIndex: 2 }}>
                            {COURSE_PICKS.map((c, i) => (
                                <motion.button
                                    key={c.key}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 + i * 0.08 }}
                                    whileTap={{ scale: 0.97 }}
                                    onClick={() => {
                                        trackEvent('onboarding_course_select', { course: c.key, course_name: c.name });
                                        setCourse(c.key);
                                        setCategory('all');
                                        setSelectedSubCategory(null);
                                        handleNext();
                                    }}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: '12px',
                                        padding: '12px 14px', borderRadius: '14px',
                                        background: 'rgba(255,255,255,0.06)',
                                        border: `1px solid ${c.color}44`,
                                        cursor: 'pointer', textAlign: 'left',
                                        transition: 'all 0.2s',
                                    }}
                                >
                                    <span style={{ fontSize: '1.6em' }}>{c.emoji}</span>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: '800', fontSize: '0.95em', color: '#fff' }}>
                                            {c.name}
                                        </div>
                                        <div style={{ fontSize: '0.75em', color: 'rgba(255,255,255,0.5)' }}>
                                            {c.desc}
                                        </div>
                                    </div>
                                    <span style={{
                                        fontSize: '0.7em', fontWeight: '800', color: c.color,
                                        background: `${c.color}18`, padding: '3px 8px', borderRadius: '8px',
                                        whiteSpace: 'nowrap',
                                    }}>
                                        {c.level}
                                    </span>
                                </motion.button>
                            ))}
                        </div>
                    )}

                    {/* Progress dots */}
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '20px' }}>
                        {STEPS.map((_, i) => (
                            <div key={i} style={{
                                width: i === step ? '24px' : '8px',
                                height: '8px', borderRadius: '4px',
                                background: i === step ? current.color : 'rgba(255,255,255,0.2)',
                                transition: 'all 0.3s ease',
                            }} />
                        ))}
                    </div>

                    {/* Button — hidden on course picker step */}
                    {step !== 1 ? (
                        <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={handleNext}
                            style={{
                                width: '100%', padding: '15px',
                                background: `linear-gradient(135deg, ${current.color}, ${current.color}cc)`,
                                border: 'none', borderRadius: '16px',
                                fontSize: '1.05em', fontWeight: '900', color: '#fff',
                                cursor: 'pointer', position: 'relative', zIndex: 2,
                                boxShadow: `0 6px 20px ${current.color}40`,
                            }}
                        >
                            {step < STEPS.length - 1 ? (isEN ? 'Next →' : '次へ →') : (isEN ? 'Start Learning 🦅' : '学習を始める 🦅')}
                        </motion.button>
                    ) : (
                        <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.8em', fontWeight: '700', margin: 0, position: 'relative', zIndex: 2 }}>
                            {isEN ? '👆 Tap to select a course' : '👆 タップしてコースを選択'}
                        </p>
                    )}
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
