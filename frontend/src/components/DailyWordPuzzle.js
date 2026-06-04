import React, { useState, useContext, useMemo } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../contexts/AppContext';
import { COURSES } from '../coursesData';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import CoinIcon from './CoinIcon';

export default function DailyWordPuzzle({ uiLang }) {
    const { user, coins, setCoins } = useContext(AppContext);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [revealed, setRevealed] = useState(false);

    const todayKey = new Date().toISOString().split('T')[0];
    const [claimed, setClaimed] = useState(() => localStorage.getItem(`dwp_${todayKey}`) === '1');

    // Deterministic daily question from existing pools
    const puzzle = useMemo(() => {
        // Collect all questions with 4 options from existing courses
        const allQuestions = [];
        Object.values(COURSES).forEach(course => {
            Object.values(course.categories || {}).forEach(cat => {
                (cat.pool || []).forEach(q => {
                    if (q.options && q.options.length >= 4 && q.correct && q.japanese) {
                        allQuestions.push(q);
                    }
                });
            });
        });
        if (allQuestions.length === 0) return null;

        // Use date as seed for deterministic selection
        const seed = todayKey.split('-').reduce((a, b) => a + parseInt(b), 0);
        return allQuestions[seed % allQuestions.length];
    }, [todayKey]);

    if (!puzzle || claimed) return null;

    const isCorrect = selectedAnswer === puzzle.correct;

    const handleAnswer = (opt) => {
        if (revealed) return;
        setSelectedAnswer(opt);
        setRevealed(true);

        if (opt === puzzle.correct) {
            const nc = (coins || 0) + 50;
            setCoins(nc);
            if (user) setDoc(doc(db, "users", user.uid), { coins: nc }, { merge: true });
        }
        localStorage.setItem(`dwp_${todayKey}`, '1');
        setTimeout(() => setClaimed(true), 2500);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            style={{ marginBottom: '30px', padding: '25px', borderRadius: '24px', background: 'linear-gradient(135deg, rgba(155,89,182,0.08), rgba(52,152,219,0.08))', border: '2px solid rgba(155,89,182,0.2)' }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '900', color: 'var(--text-primary)' }}>
                    🧩 {uiLang === 'en' ? "Today's Word Puzzle" : '今日のワードパズル'}
                </h3>
                <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)', background: 'var(--input-bg)', padding: '4px 10px', borderRadius: '10px' }}>
                    +50 <CoinIcon size={12} />
                </span>
            </div>

            <div style={{ textAlign: 'center', padding: '15px', borderRadius: '16px', background: 'var(--card-bg)', marginBottom: '15px', border: '1px solid var(--card-border)' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: '900', color: 'var(--text-primary)', marginBottom: '4px' }}>
                    {puzzle.japanese}
                </div>
                {puzzle.reading && (
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600' }}>{puzzle.reading}</div>
                )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {puzzle.options.map((opt, i) => {
                    let bg = 'var(--input-bg)';
                    let border = '2px solid var(--card-border)';
                    if (revealed) {
                        if (opt === puzzle.correct) { bg = 'rgba(46,204,113,0.15)'; border = '2px solid #2ecc71'; }
                        else if (opt === selectedAnswer) { bg = 'rgba(231,76,60,0.15)'; border = '2px solid #e74c3c'; }
                    }
                    return (
                        <motion.button key={i} onClick={() => handleAnswer(opt)}
                            disabled={revealed}
                            whileHover={revealed ? {} : { scale: 1.04, y: -2, boxShadow: '0 8px 20px rgba(155, 89, 182, 0.25)' }}
                            whileTap={revealed ? {} : { scale: 0.96, y: 1, boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)' }}
                            transition={{ type: 'spring', stiffness: 450, damping: 12 }}
                            style={{
                                padding: '12px', borderRadius: '14px', border, background: bg,
                                color: 'var(--text-primary)', fontWeight: '800', fontSize: '0.85rem',
                                cursor: revealed ? 'default' : 'pointer', textAlign: 'center',
                                boxShadow: revealed ? 'none' : '0 4px 10px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                                transition: 'background 0.2s, border-color 0.2s, color 0.2s'
                            }}>
                            {opt}
                        </motion.button>
                    );
                })}
            </div>

            {revealed && (
                <motion.p
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    style={{ textAlign: 'center', marginTop: '12px', fontSize: '0.9rem', fontWeight: '900', color: isCorrect ? '#2ecc71' : '#e74c3c' }}>
                    {isCorrect
                        ? (uiLang === 'en' ? '🎉 Correct! +50G' : '🎉 正解！ +50G')
                        : (uiLang === 'en' ? `❌ Answer: ${puzzle.correct}` : `❌ 正解: ${puzzle.correct}`)}
                </motion.p>
            )}
        </motion.div>
    );
}
