import React, { useContext, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../contexts/AppContext';
import { COURSES } from '../coursesData';
import { useNavigate } from 'react-router-dom';

// ★ Star rating based on mastery percentage
const StarRating = ({ pct }) => {
    const stars = pct >= 100 ? 3 : pct >= 60 ? 2 : pct >= 30 ? 1 : 0;
    return (
        <div style={{ display: 'flex', gap: '2px', justifyContent: 'center', marginTop: '4px' }}>
            {[0, 1, 2].map(i => (
                <span key={i} style={{
                    fontSize: '0.65rem',
                    filter: i < stars ? 'none' : 'grayscale(1) opacity(0.3)',
                    transition: 'filter 0.3s',
                }}>⭐</span>
            ))}
        </div>
    );
};

// JLPT level badge for the macro header
const JLPT_LEVELS = [
    { id: 'japanese_kana', label: 'Kana', emoji: '🎌', color: '#95a5a6' },
    { id: 'jlpt_n5', label: 'N5', emoji: '🟢', color: '#2ecc71' },
    { id: 'jlpt_n4', label: 'N4', emoji: '🔵', color: '#3498db' },
    { id: 'jlpt_n3', label: 'N3', emoji: '🟣', color: '#9b59b6' },
    { id: 'jlpt_n2', label: 'N2', emoji: '🟠', color: '#e67e22' },
    { id: 'jlpt_n1', label: 'N1', emoji: '🔴', color: '#e74c3c' },
];

export default function LearningPathRoadmap({ uiLang }) {
    const { course, setCourse, category, setCategory, masteredWords } = useContext(AppContext);
    const navigate = useNavigate();
    const [expanded, setExpanded] = useState(true);

    const currentCourse = COURSES[course];
    if (!currentCourse || !currentCourse.categories) return null;

    const cats = useMemo(() =>
        Object.entries(currentCourse.categories).filter(([key, cat]) =>
            !cat.adminOnly && !cat.isSecret && key !== 'all' && key !== 'mock'
        ), [currentCourse]);

    if (cats.length <= 1) return null;

    const targetInterval = course === 'japanese_kana' ? 1 : 30;

    const getProgress = (cat) => {
        const pool = cat.pool || [];
        if (pool.length === 0) return { pct: 0, total: 0, mastered: 0 };
        const mastered = (masteredWords || []).filter(mw =>
            pool.some(q => q.id === mw.id) && mw.interval >= targetInterval
        ).length;
        return { pct: pool.length > 0 ? Math.round((mastered / pool.length) * 100) : 0, total: pool.length, mastered };
    };

    // Overall course progress
    const overallProgress = useMemo(() => {
        let totalItems = 0;
        let totalMastered = 0;
        cats.forEach(([, cat]) => {
            const pool = cat.pool || [];
            totalItems += pool.length;
            totalMastered += (masteredWords || []).filter(mw =>
                pool.some(q => q.id === mw.id) && mw.interval >= targetInterval
            ).length;
        });
        return totalItems > 0 ? Math.round((totalMastered / totalItems) * 100) : 0;
    }, [cats, masteredWords, targetInterval]);

    // Determine the current JLPT level index for the macro header
    const currentJlptIndex = JLPT_LEVELS.findIndex(l => l.id === course);
    const isJlptCourse = currentJlptIndex >= 0;

    // Snake path: items zigzag left-right
    const ITEMS_PER_ROW = 4;
    const rows = [];
    for (let i = 0; i < cats.length; i += ITEMS_PER_ROW) {
        const row = cats.slice(i, i + ITEMS_PER_ROW);
        const rowIndex = Math.floor(i / ITEMS_PER_ROW);
        // Reverse every other row for snake effect
        if (rowIndex % 2 === 1) row.reverse();
        rows.push({ items: row, reversed: rowIndex % 2 === 1 });
    }

    const handleNodeClick = (key) => {
        setCategory(key);
        navigate('/app/quiz');
    };

    return (
        <div style={{
            marginBottom: '30px', borderRadius: '28px',
            background: 'linear-gradient(180deg, var(--panel-bg) 0%, rgba(var(--panel-bg-rgb, 30,30,40), 0.95) 100%)',
            border: '2px solid var(--card-border)',
            overflow: 'hidden',
        }}>
            {/* === Macro JLPT Level Header === */}
            {isJlptCourse && (
                <div style={{
                    padding: '16px 20px 12px',
                    background: 'linear-gradient(135deg, rgba(155,89,182,0.08), rgba(52,152,219,0.06))',
                    borderBottom: '1px solid var(--card-border)',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        {JLPT_LEVELS.map((level, i) => {
                            const isCurrent = level.id === course;
                            const isPast = i < currentJlptIndex;
                            return (
                                <React.Fragment key={level.id}>
                                    <motion.button
                                        whileHover={{ scale: 1.12 }}
                                        whileTap={{ scale: 0.92 }}
                                        onClick={() => {
                                            if (COURSES[level.id]) {
                                                setCourse(level.id);
                                            }
                                        }}
                                        style={{
                                            width: '38px', height: '38px', borderRadius: '50%',
                                            border: isCurrent ? `3px solid ${level.color}` : '2px solid var(--card-border)',
                                            background: isCurrent ? level.color : isPast ? `${level.color}33` : 'var(--input-bg)',
                                            color: isCurrent ? '#fff' : isPast ? level.color : 'var(--text-muted)',
                                            fontWeight: '900', fontSize: '0.7rem',
                                            cursor: COURSES[level.id] ? 'pointer' : 'default',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            boxShadow: isCurrent ? `0 0 12px ${level.color}55` : 'none',
                                            transition: 'all 0.3s',
                                            opacity: COURSES[level.id] ? 1 : 0.4,
                                        }}
                                        title={level.label}
                                    >
                                        {isPast ? '✓' : level.label}
                                    </motion.button>
                                    {i < JLPT_LEVELS.length - 1 && (
                                        <div style={{
                                            width: '16px', height: '3px',
                                            background: i < currentJlptIndex ? level.color : 'var(--card-border)',
                                            borderRadius: '2px', transition: 'background 0.3s',
                                        }} />
                                    )}
                                </React.Fragment>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* === Title Bar === */}
            <button
                onClick={() => setExpanded(!expanded)}
                style={{
                    width: '100%', padding: '16px 22px',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-primary)',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '1.3rem' }}>🗺️</span>
                    <div style={{ textAlign: 'left' }}>
                        <div style={{ fontSize: '1rem', fontWeight: '900' }}>
                            {uiLang === 'en' ? 'Learning Path' : 'ラーニングパス'}
                        </div>
                        <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)' }}>
                            {currentCourse.name?.[uiLang] || currentCourse.name?.ja}
                        </div>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {/* Overall progress ring */}
                    <div style={{ position: 'relative', width: '36px', height: '36px' }}>
                        <svg width="36" height="36" viewBox="0 0 36 36" style={{ transform: 'rotate(-90deg)' }}>
                            <circle cx="18" cy="18" r="15" fill="none" stroke="var(--card-border)" strokeWidth="3" />
                            <circle cx="18" cy="18" r="15" fill="none" stroke="#2ecc71" strokeWidth="3"
                                strokeDasharray={`${overallProgress * 0.94} 94`}
                                strokeLinecap="round"
                                style={{ transition: 'stroke-dasharray 0.8s ease' }}
                            />
                        </svg>
                        <span style={{
                            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                            fontSize: '0.6rem', fontWeight: '900', color: 'var(--text-primary)',
                        }}>{overallProgress}%</span>
                    </div>
                    <motion.span
                        animate={{ rotate: expanded ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}
                    >▼</motion.span>
                </div>
            </button>

            {/* === Snake Path Body === */}
            <AnimatePresence>
                {expanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        style={{ overflow: 'hidden' }}
                    >
                        <div style={{ padding: '5px 16px 24px', position: 'relative' }}>
                            {rows.map((row, rowIdx) => (
                                <div key={rowIdx}>
                                    {/* Row of nodes */}
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: row.items.length < ITEMS_PER_ROW ? (row.reversed ? 'flex-start' : 'flex-end') : 'space-between',
                                        gap: '6px',
                                        padding: '0 4px',
                                    }}>
                                        {row.items.map(([key, cat], colIdx) => {
                                            const prog = getProgress(cat);
                                            const isComplete = prog.pct >= 80;
                                            const isCurrent = key === category;
                                            const isPerfect = prog.pct >= 100;
                                            const globalIdx = rowIdx * ITEMS_PER_ROW + (row.reversed ? (row.items.length - 1 - colIdx) : colIdx);
                                            const name = cat.name?.[uiLang] || cat.name?.ja || key;
                                            // Extract level number from name
                                            const lvMatch = name.match(/Lv\s*([\d.]+)/i);
                                            const lvLabel = lvMatch ? `Lv${lvMatch[1]}` : `${globalIdx + 1}`;

                                            // Color theming by skill type
                                            let nodeColor = 'var(--primary)';
                                            if (key.includes('kanji')) nodeColor = '#e74c3c';
                                            else if (key.includes('grammar') || key.includes('particle') || key.includes('syntax') || key.includes('conjugation')) nodeColor = '#9b59b6';
                                            else if (key.includes('listening')) nodeColor = '#3498db';
                                            else if (key.includes('reading')) nodeColor = '#e67e22';
                                            else if (key.includes('master') || key.includes('mock')) nodeColor = '#f1c40f';

                                            return (
                                                <motion.div
                                                    key={key}
                                                    initial={{ opacity: 0, y: 15 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: globalIdx * 0.02 }}
                                                    onClick={() => handleNodeClick(key)}
                                                    style={{
                                                        display: 'flex', flexDirection: 'column', alignItems: 'center',
                                                        cursor: 'pointer', flex: `0 0 ${100 / ITEMS_PER_ROW - 2}%`,
                                                        maxWidth: `${100 / ITEMS_PER_ROW}%`,
                                                    }}
                                                >
                                                    {/* Node circle */}
                                                    <motion.div
                                                        whileHover={{ scale: 1.15 }}
                                                        whileTap={{ scale: 0.9 }}
                                                        style={{
                                                            width: '52px', height: '52px', borderRadius: '50%',
                                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                            flexDirection: 'column',
                                                            background: isPerfect
                                                                ? `linear-gradient(135deg, ${nodeColor}, ${nodeColor}dd)`
                                                                : isComplete
                                                                    ? `${nodeColor}22`
                                                                    : isCurrent
                                                                        ? 'var(--input-bg)'
                                                                        : 'var(--input-bg)',
                                                            border: isCurrent
                                                                ? `3px solid ${nodeColor}`
                                                                : isComplete
                                                                    ? `2px solid ${nodeColor}88`
                                                                    : '2px solid var(--card-border)',
                                                            boxShadow: isCurrent
                                                                ? `0 0 16px ${nodeColor}44, 0 4px 12px rgba(0,0,0,0.15)`
                                                                : isPerfect
                                                                    ? `0 0 12px ${nodeColor}33`
                                                                    : '0 2px 6px rgba(0,0,0,0.08)',
                                                            position: 'relative',
                                                            transition: 'all 0.3s',
                                                        }}
                                                    >
                                                        {/* Crown for perfect */}
                                                        {isPerfect && (
                                                            <motion.span
                                                                initial={{ scale: 0, rotate: -30 }}
                                                                animate={{ scale: 1, rotate: 0 }}
                                                                style={{
                                                                    position: 'absolute', top: '-10px',
                                                                    fontSize: '0.9rem', filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))',
                                                                }}
                                                            >👑</motion.span>
                                                        )}

                                                        {/* Current indicator pulse */}
                                                        {isCurrent && (
                                                            <motion.div
                                                                animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
                                                                transition={{ duration: 2, repeat: Infinity }}
                                                                style={{
                                                                    position: 'absolute', inset: '-4px', borderRadius: '50%',
                                                                    border: `2px solid ${nodeColor}`,
                                                                }}
                                                            />
                                                        )}

                                                        {/* Inner content */}
                                                        {isPerfect ? (
                                                            <span style={{ fontSize: '1.2rem' }}>✓</span>
                                                        ) : (
                                                            <>
                                                                {/* Mini progress ring */}
                                                                <svg width="42" height="42" viewBox="0 0 42 42" style={{
                                                                    position: 'absolute', top: '5px', left: '5px',
                                                                    transform: 'rotate(-90deg)',
                                                                }}>
                                                                    <circle cx="21" cy="21" r="19" fill="none"
                                                                        stroke={`${nodeColor}22`} strokeWidth="2.5" />
                                                                    <circle cx="21" cy="21" r="19" fill="none"
                                                                        stroke={nodeColor} strokeWidth="2.5"
                                                                        strokeDasharray={`${prog.pct * 1.194} 119.4`}
                                                                        strokeLinecap="round"
                                                                        style={{ transition: 'stroke-dasharray 0.6s ease' }}
                                                                    />
                                                                </svg>
                                                                <span style={{
                                                                    fontSize: '0.75rem', fontWeight: '900',
                                                                    color: isCurrent ? nodeColor : isComplete ? nodeColor : 'var(--text-muted)',
                                                                    zIndex: 1,
                                                                }}>{prog.pct}%</span>
                                                            </>
                                                        )}
                                                    </motion.div>

                                                    {/* Star rating */}
                                                    <StarRating pct={prog.pct} />

                                                    {/* Label */}
                                                    <div style={{
                                                        fontSize: '0.6rem', fontWeight: '800', textAlign: 'center',
                                                        color: isCurrent ? nodeColor : isComplete ? '#2ecc71' : 'var(--text-muted)',
                                                        marginTop: '2px', lineHeight: '1.2',
                                                        maxWidth: '72px', overflow: 'hidden',
                                                        display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
                                                    }}>
                                                        {lvLabel}
                                                    </div>
                                                </motion.div>
                                            );
                                        })}
                                    </div>

                                    {/* Connector line between rows */}
                                    {rowIdx < rows.length - 1 && (
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: row.reversed ? 'flex-start' : 'flex-end',
                                            padding: '0 28px',
                                        }}>
                                            <div style={{
                                                width: '3px', height: '24px',
                                                background: `linear-gradient(180deg, var(--card-border), var(--card-border))`,
                                                borderRadius: '2px',
                                            }} />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
