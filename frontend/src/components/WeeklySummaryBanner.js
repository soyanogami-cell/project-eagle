import React, { useState, useContext, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../contexts/AppContext';

export default function WeeklySummaryBanner({ uiLang }) {
    const { studyDates, masteredWords, totalXp, currentStudyStreak } = useContext(AppContext);
    const [dismissed, setDismissed] = useState(() => {
        const key = `weekly_summary_${new Date().toISOString().split('T')[0].slice(0, 7)}`;
        return localStorage.getItem(key) === '1';
    });
    const [isSharing, setIsSharing] = useState(false);
    const cardRef = useRef(null);

    // Only show on Monday
    const today = new Date();
    if (today.getDay() !== 1 || dismissed) return null;

    // Calculate last week stats
    const lastWeekDates = [];
    for (let i = 1; i <= 7; i++) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        lastWeekDates.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
    }

    const studiedSet = new Set(studyDates || []);
    const daysStudied = lastWeekDates.filter(d => studiedSet.has(d)).length;

    if (daysStudied === 0) return null;

    const dismiss = () => {
        setDismissed(true);
        const key = `weekly_summary_${new Date().toISOString().split('T')[0].slice(0, 7)}`;
        localStorage.setItem(key, '1');
    };

    const handleShare = async () => {
        if (isSharing || !cardRef.current) return;
        setIsSharing(true);
        try {
            const html2canvas = (await import('html2canvas')).default;
            const canvas = await html2canvas(cardRef.current, { scale: 2, backgroundColor: '#0f172a', logging: false });
            const dataUrl = canvas.toDataURL('image/png');
            const response = await fetch(dataUrl);
            const blob = await response.blob();
            const file = new File([blob], 'eagle_weekly.png', { type: 'image/png' });
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                await navigator.share({ title: 'My Weekly Progress - Project Eagle', files: [file] });
            } else {
                const link = document.createElement('a');
                link.download = `eagle_weekly_${Date.now()}.png`;
                link.href = dataUrl;
                link.click();
            }
        } catch (e) { console.error('Share error:', e); }
        setIsSharing(false);
    };

    const motivMsg = daysStudied >= 5
        ? (uiLang === 'en' ? '🔥 Incredible week! Keep the momentum!' : '🔥 素晴らしい1週間！この調子で！')
        : daysStudied >= 3
            ? (uiLang === 'en' ? '💪 Good effort! Aim for 5+ days this week!' : '💪 よく頑張った！今週は5日以上を目指そう！')
            : (uiLang === 'en' ? '📈 Let\'s make this week even better!' : '📈 今週はもっと頑張ろう！');

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                style={{
                    marginBottom: '25px', padding: '25px', borderRadius: '24px',
                    background: 'linear-gradient(135deg, rgba(52,152,219,0.08), rgba(155,89,182,0.08))',
                    border: '2px solid rgba(52,152,219,0.2)', position: 'relative'
                }}
            >
                <button onClick={dismiss} style={{ position: 'absolute', top: '10px', right: '14px', background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '1.2rem', cursor: 'pointer' }}>✕</button>
                <h3 style={{ margin: '0 0 15px', fontSize: '1.1rem', fontWeight: '900', color: 'var(--text-primary)' }}>
                    📊 {uiLang === 'en' ? 'Last Week Summary' : '先週のまとめ'}
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                    <div style={{ textAlign: 'center', padding: '12px', borderRadius: '16px', background: 'var(--card-bg)' }}>
                        <div style={{ fontSize: '1.8rem', fontWeight: '900', color: 'var(--primary)' }}>{daysStudied}</div>
                        <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)' }}>{uiLang === 'en' ? 'Days Studied' : '学習日数'}</div>
                    </div>
                    <div style={{ textAlign: 'center', padding: '12px', borderRadius: '16px', background: 'var(--card-bg)' }}>
                        <div style={{ fontSize: '1.8rem', fontWeight: '900', color: '#f39c12' }}>{currentStudyStreak}</div>
                        <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)' }}>{uiLang === 'en' ? 'Current Streak' : '連続記録'}</div>
                    </div>
                    <div style={{ textAlign: 'center', padding: '12px', borderRadius: '16px', background: 'var(--card-bg)' }}>
                        <div style={{ fontSize: '1.8rem', fontWeight: '900', color: '#2ecc71' }}>{(masteredWords?.length || 0)}</div>
                        <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)' }}>{uiLang === 'en' ? 'Mastered' : 'マスター済'}</div>
                    </div>
                </div>
                <p style={{ textAlign: 'center', margin: '12px 0 0', fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-muted)' }}>
                    {motivMsg}
                </p>
                <button onClick={handleShare} disabled={isSharing}
                    style={{ marginTop: '15px', width: '100%', padding: '12px', borderRadius: '16px', border: 'none', background: 'linear-gradient(135deg, #1da1f2, #0d8bd9)', color: '#fff', fontWeight: '900', fontSize: '0.95em', cursor: isSharing ? 'wait' : 'pointer', opacity: isSharing ? 0.7 : 1, boxShadow: '0 4px 12px rgba(29,161,242,0.3)' }}>
                    {isSharing ? '📸 ...' : (uiLang === 'en' ? '📸 Share Weekly Report' : '📸 週次レポートをシェア')}
                </button>
            </motion.div>

            {/* Off-screen share card for html2canvas */}
            <div style={{ position: 'absolute', left: '-9999px', top: '-9999px', pointerEvents: 'none' }}>
                <div ref={cardRef} style={{ width: '600px', height: '400px', background: '#0f172a', backgroundImage: 'radial-gradient(circle at top right, rgba(52,152,219,0.15), transparent 300px)', color: '#fff', fontFamily: '"Inter","Noto Sans JP",sans-serif', padding: '40px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '900' }}>🦅 Project Eagle</h2>
                        <span style={{ color: '#94a3b8', fontSize: '0.9rem', fontWeight: '700' }}>Weekly Report</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', margin: '20px 0' }}>
                        <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '20px', textAlign: 'center' }}>
                            <div style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: '700', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>Days</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#38bdf8' }}>{daysStudied}/7</div>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '20px', textAlign: 'center' }}>
                            <div style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: '700', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>Streak</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#fbbf24' }}>🔥 {currentStudyStreak}</div>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '20px', textAlign: 'center' }}>
                            <div style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: '700', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>Mastered</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#4ade80' }}>{masteredWords?.length || 0}</div>
                        </div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '15px' }}>
                        <span style={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: '700' }}>{motivMsg}</span>
                        <span style={{ color: '#fff', fontSize: '0.85rem', fontWeight: '900' }}>soya-eagle-online.com</span>
                    </div>
                </div>
            </div>
        </AnimatePresence>
    );
}
