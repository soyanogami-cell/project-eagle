import React, { useContext, useMemo } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../contexts/AppContext';

export default function MentorNudgeBar({ uiLang }) {
    const { displayName, currentStudyStreak, dailyXp, masteredWords, totalStudyDays, totalXp } = useContext(AppContext);
    const name = displayName && displayName !== 'Eagle Learner' ? displayName : '';

    const message = useMemo(() => {
        const hour = new Date().getHours();
        const streak = currentStudyStreak || 0;
        const mastered = masteredWords?.length || 0;
        const days = totalStudyDays || 0;

        // Priority-ordered rules
        if (streak >= 30) return {
            emoji: '🏆', text: uiLang === 'en'
                ? `${streak}-day streak! You're in the top 1% of learners!`
                : `${streak}日連続！上位1%の学習者です！`,
            color: '#f39c12'
        };
        if (streak >= 7 && dailyXp === 0) return {
            emoji: '🔥', text: uiLang === 'en'
                ? `Don't break your ${streak}-day streak! Study now to keep it alive.`
                : `${streak}日連続を途切れさせないで！今すぐ学習しましょう`,
            color: '#e74c3c'
        };
        if (days >= 3 && dailyXp === 0 && streak === 0) return {
            emoji: '🫂', text: uiLang === 'en'
                ? `Welcome back${name ? ` ${name}` : ''}! Let's pick up where you left off.`
                : `${name ? `${name}さん、` : ''}おかえりなさい！続きから始めましょう`,
            color: '#9b59b6'
        };
        if (hour < 6 && dailyXp > 0) return {
            emoji: '🌅', text: uiLang === 'en'
                ? 'Early morning study boosts retention by 1.5x!'
                : '朝学習は記憶定着率が1.5倍！素晴らしい習慣です',
            color: '#2ecc71'
        };
        if (mastered >= 500) return {
            emoji: '📚', text: uiLang === 'en'
                ? `${mastered} words mastered! You're building an incredible vocabulary.`
                : `${mastered}語マスター！素晴らしいボキャブラリーです`,
            color: '#3498db'
        };
        if (streak >= 3) return {
            emoji: '🔥', text: uiLang === 'en'
                ? `${streak} days in a row! Keep the momentum going!`
                : `${streak}日連続！この調子で頑張りましょう`,
            color: '#f39c12'
        };
        if (totalXp >= 10000) return {
            emoji: '⭐', text: uiLang === 'en'
                ? `${(totalXp/1000).toFixed(1)}K XP earned! Your dedication is paying off.`
                : `累計${(totalXp/1000).toFixed(1)}K XP！着実に成長しています`,
            color: '#9b59b6'
        };
        if (hour >= 6 && hour < 12) return {
            emoji: '☀️', text: uiLang === 'en'
                ? `Good morning${name ? ` ${name}` : ''}! A fresh day for learning.`
                : `${name ? `${name}さん、` : ''}おはようございます！今日も頑張りましょう`,
            color: '#f39c12'
        };
        if (hour >= 12 && hour < 18) return {
            emoji: '🌤️', text: uiLang === 'en'
                ? 'Afternoon study session! Great time to review.'
                : '午後の学習タイム！復習に最適です',
            color: '#3498db'
        };
        return {
            emoji: '🌙', text: uiLang === 'en'
                ? `Evening study${name ? `, ${name}` : ''}! Relax and learn at your pace.`
                : `${name ? `${name}さん、` : ''}夜の学習タイム。リラックスして学びましょう`,
            color: '#9b59b6'
        };
    }, [currentStudyStreak, dailyXp, masteredWords, totalStudyDays, totalXp, name, uiLang]);

    return (
        <motion.div
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
            style={{
                marginBottom: '20px', padding: '12px 18px', borderRadius: '16px',
                background: `${message.color}12`, border: `1.5px solid ${message.color}30`,
                display: 'flex', alignItems: 'center', gap: '10px',
            }}
        >
            <span style={{ fontSize: '1.3rem', flexShrink: 0 }}>{message.emoji}</span>
            <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)', lineHeight: 1.4 }}>
                {message.text}
            </span>
        </motion.div>
    );
}
