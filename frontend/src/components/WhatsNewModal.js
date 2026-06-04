import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CURRENT_VERSION = '2.7.2';

const UPDATES = [
    { emoji: '👑', text: { en: "N2 Mock Exam No.2 & No.3 Unlocked: Free for all users with high-quality AI audio!", ja: 'N2本気模擬試験「第2回」「第3回」を全ユーザーへ完全解放！高音質AI音声付き 👑' } },
    { emoji: '🎧', text: { en: "Premium Listening Audio: Mock Exam No.2 & 3 upgraded to flawless high-fidelity narration!", ja: 'リスニング音声の超高音質化：N2模擬試験第2回・第3回の全音声が高品位に進化！ 🎧' } },
    { emoji: '⌨️', text: { en: "Smoother Kana typing: Fixed 'no' converting to 'n-o'", ja: 'かなタイピング入力の改善（「の」が「んお」になるバグの解消）' } },
    { emoji: '✍️', text: { en: 'Resolved duplicate stroke animations on results screen', ja: '結果画面のなぞり書き（書き順）アニメーション重複の解消' } },
    { emoji: '⚡', text: { en: '5/10/20 question session selector', ja: '5/10/20問セッション選択' } },
    { emoji: '📊', text: { en: "Today's Progress bar with daily XP goal", ja: '今日の進捗バー（デイリーXP目標）' } },
    { emoji: '📸', text: { en: 'Weekly Report shareable image', ja: '週次レポートのシェア画像' } },
    { emoji: '🎁', text: { en: 'Welcome Back bonus — 1,000G for returning users', ja: 'おかえりボーナス — 復帰者に1,000G' } },
    { emoji: '🟢', text: { en: 'Active learners counter', ja: 'アクティブ学習者カウンター' } },
    { emoji: '📦', text: { en: 'Weekly Quest progress nudge', ja: 'ウィークリークエスト進捗通知' } },
    { emoji: '🔔', text: { en: 'Browser study reminders', ja: 'ブラウザ学習リマインダー' } },
    { emoji: '🃏', text: { en: 'Quick Review flashcard mode', ja: 'クイックレビュー（フラッシュカード）' } },
    { emoji: '⏱️', text: { en: 'Focus Timer (15/25 min study sessions)', ja: 'フォーカスタイマー（15/25分）' } },
    { emoji: '💬', text: { en: 'In-app feedback & bug reports', ja: 'アプリ内フィードバック送信' } },
];

export default function WhatsNewModal({ uiLang }) {
    const [show, setShow] = useState(() => {
        const seen = localStorage.getItem('whats_new_version');
        return seen !== CURRENT_VERSION;
    });

    const dismiss = () => {
        setShow(false);
        localStorage.setItem('whats_new_version', CURRENT_VERSION);
    };

    if (!show) return null;

    return (
        <AnimatePresence>
            <div
                onClick={dismiss}
                style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10003, padding: '20px' }}
            >
                <motion.div
                    initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.85, opacity: 0 }} transition={{ type: 'spring', damping: 20 }}
                    onClick={e => e.stopPropagation()}
                    style={{
                        background: 'var(--bg-color)',
                        borderRadius: '28px',
                        padding: '30px 25px',
                        maxWidth: '420px',
                        width: '100%',
                        maxHeight: '85vh',
                        display: 'flex',
                        flexDirection: 'column',
                        boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
                        border: '2px solid rgba(52,152,219,0.25)',
                        overflow: 'hidden'
                    }}
                >
                    {/* Header: Fixed */}
                    <div style={{ textAlign: 'center', marginBottom: '20px', flexShrink: 0 }}>
                        <h2 style={{ margin: '0 0 6px 0', fontSize: '1.6em', fontWeight: '900', color: 'var(--text-primary)', letterSpacing: '-0.5px' }}>
                            {uiLang === 'en' ? "What's New!" : '最新アップデート！'}
                        </h2>
                        <span style={{ fontSize: '0.85em', color: 'var(--text-muted)', fontWeight: '800', display: 'block', marginBottom: '12px' }}>v{CURRENT_VERSION}</span>
                        <span style={{ fontSize: '3.5em', display: 'block', lineHeight: 1 }}>🦅</span>
                    </div>

                    {/* Content: Scrollable list of updates */}
                    <div className="zen-scrollbar" style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1, overflowY: 'auto', paddingRight: '4px', marginBottom: '10px' }}>
                        {UPDATES.map((u, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -15 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 14px', borderRadius: '14px', background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}
                            >
                                <span style={{ fontSize: '1.3em', flexShrink: 0 }}>{u.emoji}</span>
                                <span style={{ fontSize: '0.88em', fontWeight: '700', color: 'var(--text-primary)' }}>
                                    {uiLang === 'en' ? u.text.en : u.text.ja}
                                </span>
                            </motion.div>
                        ))}
                    </div>

                    {/* Footer: Fixed button */}
                    <div style={{ flexShrink: 0, paddingTop: '10px' }}>
                        <button
                            onClick={dismiss}
                            style={{ width: '100%', padding: '14px', borderRadius: '18px', border: 'none', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', color: '#fff', fontWeight: '900', fontSize: '1em', cursor: 'pointer', boxShadow: '0 6px 15px rgba(0,112,243,0.3)' }}
                        >
                            {uiLang === 'en' ? 'Awesome, let\'s go! 🚀' : 'さっそく始めよう！🚀'}
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
