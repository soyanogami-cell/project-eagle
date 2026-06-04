import React, { useContext, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../contexts/AppContext';

const ACHIEVEMENTS = [
    { id: 'early_bird',     emoji: '🌅', name: { en: 'Early Bird',        ja: 'アーリーバード' },     stars: 1, desc: '午前6時より前に学習を行う。', check: (d) => new Date().getHours() < 6 && d.dailyXp > 0 },
    { id: 'night_owl',      emoji: '🦉', name: { en: 'Night Owl',         ja: 'ナイトオウル' },       stars: 1, desc: '午後23時以降に学習を行う。', check: (d) => new Date().getHours() >= 23 && d.dailyXp > 0 },
    { id: 'streak_7',       emoji: '🔥', name: { en: '7-Day Streak',      ja: '7日連続' },            stars: 2, desc: '7日連続で学習を継続する。', check: (d) => (d.currentStudyStreak || 0) >= 7 },
    { id: 'streak_30',      emoji: '🔥', name: { en: '30-Day Streak',     ja: '30日連続' },           stars: 3, desc: '30日連続で学習を継続する。', check: (d) => (d.currentStudyStreak || 0) >= 30 },
    { id: 'perfect_10',     emoji: '💯', name: { en: 'XP Champion',       ja: 'XPチャンピオン' },     stars: 2, desc: '1日で200XP以上を獲得する。', check: (d) => (d.dailyXp || 0) >= 200 },
    { id: 'sniper_10',      emoji: '🎯', name: { en: 'Combo King',        ja: 'コンボキング' },       stars: 2, desc: '連続正解数10回を達成する。', check: (d) => (d.streak || 0) >= 10 },
    { id: 'speed_star',     emoji: '⚡', name: { en: 'Speed Star',        ja: 'スピードスター' },     stars: 3, desc: '累計で5,000XP以上を獲得する。', check: (d) => d.totalXp >= 5000 },
    { id: 'master_100',     emoji: '📚', name: { en: '100 Words',         ja: '100語マスター' },      stars: 2, desc: '100単語を完全にマスターする。', check: (d) => (d.masteredWords?.length || 0) >= 100 },
    { id: 'master_500',     emoji: '📚', name: { en: '500 Words',         ja: '500語マスター' },      stars: 3, desc: '500単語を完全にマスターする。', check: (d) => (d.masteredWords?.length || 0) >= 500 },
    { id: 'master_1000',    emoji: '🏆', name: { en: '1000 Words',        ja: '1000語マスター' },     stars: 4, desc: '1,000単語を完全にマスターする。', check: (d) => (d.masteredWords?.length || 0) >= 1000 },
    { id: 'rich_eagle',     emoji: '💰', name: { en: 'Rich Eagle',        ja: 'リッチイーグル' },     stars: 3, desc: '所持コイン数が10,000Gを超える。', check: (d) => (d.coins || 0) >= 10000 },
    { id: 'study_50_days',  emoji: '📅', name: { en: '50 Study Days',     ja: '50日学習' },           stars: 3, desc: '合計の学習日数が50日に達する。', check: (d) => (d.totalStudyDays || 0) >= 50 },
    { id: 'xp_10k',         emoji: '⭐', name: { en: '10K Total XP',      ja: '累計10,000 XP' },      stars: 3, desc: '累計XPが10,000に到達する。', check: (d) => (d.totalXp || 0) >= 10000 },
    { id: 'xp_50k',         emoji: '🌟', name: { en: '50K Total XP',      ja: '累計50,000 XP' },      stars: 4, desc: '累計XPが50,000に到達する。', check: (d) => (d.totalXp || 0) >= 50000 },
    { id: 'legend',         emoji: '👑', name: { en: 'Legend',             ja: 'レジェンド' },         stars: 5, desc: '他の実績を13個以上アンロックする。', check: (d, unlocked) => unlocked >= 13 },
];

const STAR_COLORS = {
    1: '#95a5a6', 2: '#3498db', 3: '#9b59b6', 4: '#f39c12', 5: '#e94560'
};

const STAR_TIERS = {
    1: 'Bronze', 2: 'Silver', 3: 'Gold', 4: 'Diamond', 5: 'Epic Legend'
};

export default function AchievementWall({ uiLang }) {
    const ctx = useContext(AppContext);
    const [selectedAch, setSelectedAch] = useState(null);
    const [showDiamondBlast, setShowDiamondBlast] = useState(false);

    const { unlocked, totalCount } = useMemo(() => {
        const stored = JSON.parse(localStorage.getItem('achievements') || '{}');
        let count = 0;
        let newlyUnlockedDiamond = false;

        ACHIEVEMENTS.forEach(ach => {
            if (stored[ach.id]) { count++; return; }
            try {
                if (ach.check(ctx, count)) {
                    stored[ach.id] = new Date().toISOString();
                    count++;
                    // Trigger diamond fireworks for 4 or 5 star achievements (Task 179)
                    if (ach.stars >= 4) {
                        newlyUnlockedDiamond = true;
                    }
                }
            } catch (e) {}
        });

        if (!stored.legend && count >= 13) {
            stored.legend = new Date().toISOString();
            count++;
            newlyUnlockedDiamond = true;
        }

        localStorage.setItem('achievements', JSON.stringify(stored));
        
        if (newlyUnlockedDiamond) {
            setShowDiamondBlast(true);
            setTimeout(() => setShowDiamondBlast(false), 5000);
        }

        return { unlocked: stored, totalCount: count };
    }, [ctx]);

    const globalUnlockRate = useMemo(() => {
        return Math.round((totalCount / ACHIEVEMENTS.length) * 100);
    }, [totalCount]);

    return (
        <div className="achievement-wall" style={{ position: 'relative' }}>
            
            {/* Diamond Grade Unlock Confetti Particle Shower (Task 179) */}
            <AnimatePresence>
                {showDiamondBlast && (
                    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 10010, pointerEvents: 'none', overflow: 'hidden' }}>
                        {Array.from({ length: 45 }).map((_, i) => {
                            const angle = Math.random() * Math.PI * 2;
                            const distance = 100 + Math.random() * 300;
                            const tx = Math.cos(angle) * distance;
                            const ty = Math.sin(angle) * distance + 500;
                            const r = Math.random() * 360;
                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0, x: window.innerWidth / 2, y: window.innerHeight / 2 }}
                                    animate={{
                                        opacity: [0, 1, 1, 0],
                                        scale: [0, 1.5, 1, 0.5],
                                        x: [window.innerWidth / 2, window.innerWidth / 2 + tx * 0.5, window.innerWidth / 2 + tx],
                                        y: [window.innerHeight / 2, window.innerHeight / 2 - 200, window.innerHeight / 2 + ty],
                                        rotate: [0, r]
                                    }}
                                    transition={{ duration: 3.5, delay: Math.random() * 0.5, ease: 'easeOut' }}
                                    style={{
                                        position: 'fixed', fontSize: '2rem',
                                        textShadow: '0 0 10px rgba(255,215,0,0.8)'
                                    }}
                                >
                                    {['✨', '💎', '🎉', '🌟', '👑'][i % 5]}
                                </motion.div>
                            );
                        })}
                    </div>
                )}
            </AnimatePresence>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <div>
                    <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: '950', color: 'var(--text-primary)' }}>
                        🏅 {uiLang === 'en' ? 'Achievement Wall' : '実績の壁'}
                    </h3>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                        コンプリート率: {globalUnlockRate}%
                    </span>
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: '900', color: '#fff', background: 'linear-gradient(135deg, #f39c12, #e74c3c)', padding: '4px 12px', borderRadius: '20px', boxShadow: '0 4px 10px rgba(231,76,60,0.2)' }}>
                    {totalCount} / {ACHIEVEMENTS.length}
                </span>
            </div>

            {/* Achievements Grid with metallic shine animations (Task 173) */}
            <div className="achievement-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(75px, 1fr))', gap: '10px' }}>
                {ACHIEVEMENTS.map((ach, i) => {
                    const isUnlocked = !!unlocked[ach.id];
                    const starColor = STAR_COLORS[ach.stars];
                    return (
                        <motion.div
                            key={ach.id}
                            initial={{ scale: 0.85, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            whileHover={isUnlocked ? { scale: 1.08, rotateY: 360 } : { scale: 1.05 }}
                            transition={{ type: 'spring', stiffness: 220, damping: 12, delay: i * 0.02 }}
                            onClick={() => setSelectedAch(ach)}
                            className="achievement-badge-container"
                            style={{
                                position: 'relative', overflow: 'hidden', cursor: 'pointer',
                                background: isUnlocked ? `linear-gradient(135deg, ${starColor}1a, ${starColor}05)` : 'var(--input-bg)',
                                border: isUnlocked ? `2px solid ${starColor}` : '2.5px dashed rgba(255,255,255,0.06)',
                                borderRadius: '16px', padding: '12px 6px', display: 'flex', flexDirection: 'column', alignItems: 'center',
                                boxShadow: isUnlocked ? `0 0 15px ${starColor}20` : 'none',
                                transition: 'background 0.3s, border-color 0.3s, box-shadow 0.3s',
                                transformStyle: 'preserve-3d',
                                perspective: '1000px'
                            }}
                        >
                            {/* Hover metallic sweep shine effect via CSS overlay */}
                            {isUnlocked && (
                                <div style={{
                                    position: 'absolute', top: 0, left: '-150%', width: '100%', height: '100%',
                                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)',
                                    transform: 'skewX(-25deg)',
                                    transition: '0.7s',
                                    zIndex: 1
                                }} className="metallic-shine-overlay" />
                            )}

                            <span style={{ fontSize: '1.6rem', filter: isUnlocked ? 'none' : 'grayscale(1) opacity(0.25)', transition: '0.2s', zIndex: 2 }}>
                                {ach.emoji}
                            </span>
                            <span style={{ fontSize: '0.55rem', fontWeight: '850', color: isUnlocked ? '#fff' : 'var(--text-secondary)', marginTop: '6px', textAlign: 'center', lineHeight: 1.2, zIndex: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%' }}>
                                {ach.name[uiLang] || ach.name.ja}
                            </span>
                        </motion.div>
                    );
                })}
            </div>

            {/* Detailed Info Drawer Slide-in Panel (Task 174) */}
            <AnimatePresence>
                {selectedAch && (
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 20, stiffness: 220 }}
                        style={{
                            position: 'absolute', top: 0, right: 0, width: '100%', height: '100%',
                            background: 'rgba(20, 20, 36, 0.98)', borderLeft: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '24px', padding: '20px', zIndex: 10, display: 'flex', flexDirection: 'column',
                            boxShadow: '-10px 0 30px rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)'
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '12px', marginBottom: '16px' }}>
                            <span style={{ fontSize: '0.85rem', fontWeight: '950', color: STAR_COLORS[selectedAch.stars], textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                💎 {STAR_TIERS[selectedAch.stars]} Achievement
                            </span>
                            <button onClick={() => setSelectedAch(null)} style={{ background: 'rgba(255,255,255,0.06)', border: 'none', color: '#fff', padding: '4px 10px', borderRadius: '12px', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 'bold' }}>
                                閉じる
                            </button>
                        </div>

                        <div style={{ textAlign: 'center', margin: '20px 0' }}>
                            <div style={{ fontSize: '4.5rem', marginBottom: '12px', filter: 'drop-shadow(0 8px 12px rgba(0,0,0,0.3))' }}>
                                {selectedAch.emoji}
                            </div>
                            <h2 style={{ color: '#fff', margin: '0 0 6px 0', fontSize: '1.4rem', fontWeight: '950' }}>
                                {selectedAch.name[uiLang] || selectedAch.name.ja}
                            </h2>
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', marginBottom: '16px' }}>
                                {Array.from({ length: selectedAch.stars }).map((_, idx) => (
                                    <span key={idx} style={{ color: STAR_COLORS[selectedAch.stars] }}>★</span>
                                ))}
                            </div>
                        </div>

                        {/* Details card content */}
                        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '16px', fontSize: '0.85rem', color: '#fff', lineHeight: 1.5, flex: 1 }}>
                            <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', fontWeight: 'bold', marginBottom: '4px' }}>アンロック条件:</div>
                            <div style={{ fontWeight: '800', marginBottom: '16px', color: '#f1c40f' }}>{selectedAch.desc}</div>

                            <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', fontWeight: 'bold', marginBottom: '4px' }}>獲得ステータス:</div>
                            {unlocked[selectedAch.id] ? (
                                <div style={{ color: '#2ecc71', fontWeight: 'bold' }}>
                                    ✅ 解放済み (アンロック時刻: {new Date(unlocked[selectedAch.id]).toLocaleDateString()})
                                </div>
                            ) : (
                                <div style={{ color: '#e74c3c', fontWeight: 'bold' }}>
                                    🔒 未解放 (学習を進めて解放しよう！)
                                </div>
                            )}

                            {/* Overall progress visualization inside drawer */}
                            <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 'bold', marginBottom: '8px' }}>
                                    実績壁アンロック進行度
                                </div>
                                <svg width="70" height="70" viewBox="0 0 36 36">
                                    <path
                                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        fill="none"
                                        stroke="rgba(255,255,255,0.06)"
                                        strokeWidth="3.5"
                                    />
                                    <path
                                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        fill="none"
                                        stroke={STAR_COLORS[selectedAch.stars]}
                                        strokeWidth="3.5"
                                        strokeDasharray={`${globalUnlockRate}, 100`}
                                    />
                                    <text x="18" y="21.5" fontSize="8" fill="#fff" textAnchor="middle" fontWeight="bold">
                                        {globalUnlockRate}%
                                    </text>
                                </svg>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Metallic shine styling rules in CSS hook */}
            <style dangerouslySetInnerHTML={{__html: `
                .achievement-badge-container:hover .metallic-shine-overlay {
                    left: 150%;
                }
            `}} />
        </div>
    );
}
