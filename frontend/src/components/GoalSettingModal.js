import React, { useState, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../contexts/AppContext';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';

const GOALS = [
    { id: 'jlpt_n5', label: 'JLPT N5', emoji: '🟢' },
    { id: 'jlpt_n4', label: 'JLPT N4', emoji: '🔵' },
    { id: 'jlpt_n3', label: 'JLPT N3', emoji: '🟣' },
    { id: 'jlpt_n2', label: 'JLPT N2', emoji: '🟠' },
    { id: 'jlpt_n1', label: 'JLPT N1', emoji: '🔴' },
    { id: 'toeic_600', label: 'TOEIC 600+', emoji: '📊' },
    { id: 'toeic_800', label: 'TOEIC 800+', emoji: '📈' },
    { id: 'toeic_900', label: 'TOEIC 900+', emoji: '🏆' },
    { id: 'general', label: '楽しく学習', emoji: '😄' },
];

export default function GoalSettingModal({ isOpen, onClose, uiLang }) {
    const { user } = useContext(AppContext);
    const [selectedGoal, setSelectedGoal] = useState('');
    const [targetDate, setTargetDate] = useState('');

    if (!isOpen) return null;

    const handleSave = async () => {
        if (!selectedGoal || !user) return;
        const goal = { exam: selectedGoal, targetDate: targetDate || null, setAt: new Date().toISOString() };
        await setDoc(doc(db, "users", user.uid), { goal }, { merge: true });
        localStorage.setItem('goal_set', '1');
        onClose(goal);
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', zIndex: 99997, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '40px 20px', overflowY: 'auto' }}
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                    onClick={e => e.stopPropagation()}
                    style={{ background: 'var(--card-bg)', borderRadius: '30px', padding: '35px', maxWidth: '440px', width: '100%', textAlign: 'center', border: '2px solid var(--card-border)', boxShadow: '0 25px 60px rgba(0,0,0,0.3)', margin: '0 auto' }}
                >
                    <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🎯</div>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: '900', marginBottom: '5px', color: 'var(--text-primary)' }}>
                        {uiLang === 'en' ? 'Set Your Goal' : '目標を設定しよう'}
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '20px', fontWeight: '700' }}>
                        {uiLang === 'en' ? 'What are you studying for?' : '何のために学習していますか？'}
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '20px' }}>
                        {GOALS.map(g => (
                            <button key={g.id} onClick={() => setSelectedGoal(g.id)}
                                style={{
                                    padding: '12px 8px', borderRadius: '14px', border: selectedGoal === g.id ? '2px solid var(--primary)' : '2px solid var(--card-border)',
                                    background: selectedGoal === g.id ? 'rgba(0,118,255,0.1)' : 'var(--input-bg)',
                                    color: 'var(--text-primary)', fontWeight: '800', fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s',
                                }}>
                                <div style={{ fontSize: '1.3rem', marginBottom: '3px' }}>{g.emoji}</div>
                                {g.label}
                            </button>
                        ))}
                    </div>

                    {selectedGoal && selectedGoal !== 'general' && (
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-muted)', marginBottom: '6px' }}>
                                {uiLang === 'en' ? 'Target Date (optional)' : '目標日（任意）'}
                            </label>
                            <input type="date" value={targetDate} onChange={e => setTargetDate(e.target.value)}
                                style={{ width: '100%', padding: '12px', borderRadius: '14px', border: '2px solid var(--card-border)', background: 'var(--input-bg)', color: 'var(--text-primary)', fontWeight: '700', fontSize: '1rem', textAlign: 'center', boxSizing: 'border-box' }}
                            />
                        </div>
                    )}

                    <button disabled={!selectedGoal} onClick={handleSave}
                        style={{
                            width: '100%', padding: '14px', borderRadius: '16px', border: 'none',
                            background: selectedGoal ? 'linear-gradient(135deg, var(--primary), #9b59b6)' : 'var(--card-border)',
                            color: '#fff', fontWeight: '900', fontSize: '1rem', cursor: selectedGoal ? 'pointer' : 'default',
                        }}>
                        🎯 {uiLang === 'en' ? 'Set Goal' : '目標を設定'}
                    </button>
                    <p onClick={() => { localStorage.setItem('goal_set', '1'); onClose(); }}
                        style={{ marginTop: '12px', color: 'var(--text-muted)', fontSize: '0.8rem', cursor: 'pointer', textDecoration: 'underline' }}>
                        {uiLang === 'en' ? 'Skip' : 'スキップ'}
                    </p>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
