import React, { useContext, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COURSES } from '../coursesData';
import { AppContext } from '../contexts/AppContext';
import { useNavigate } from 'react-router-dom';
import { getCurrentToeicEstimation, getScoreMessage, getScoreGrade } from '../utils/toeicScoreEstimator';
import HarukaMascot from './HarukaMascot';

export default function ToeicDashboard({ masteredWords, uiLang }) {
    const { setCategory } = useContext(AppContext);
    const navigate = useNavigate();
    const categories = COURSES['toeic_reading'].categories;
    
    const getCatStats = React.useCallback((catKey) => {
        const info = categories[catKey];
        if (!info) return { total: 0, mastered: 0, pct: 0 };
        const total = info.totalItems || 0;
        const mastered = masteredWords.filter(w => 
            w.id && typeof w.id === 'string' && 
            w.id.startsWith(info.idPrefix) && 
            !w.id.includes('_f')
        ).length;
        const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;
        return { total, mastered, pct };
    }, [categories, masteredWords]);
    
    // Calculate total items across all TOEIC modules
    let totalToeicItems = 0;
    let totalMastered = 0;
    let partStats = { 
        p5: { total: 0, mastered: 0 }, 
        p6: { total: 0, mastered: 0 }, 
        p7: { total: 0, mastered: 0 } 
    };
    let levelMastery = {};
    
    Object.keys(categories).forEach(cat => {
        if (cat === 'all') return;
        const info = categories[cat];
        if (info.totalItems && info.idPrefix && !info.isSecret) {
            totalToeicItems += info.totalItems;
            
            // For standard courses, omit follow-up IDs (containing _f) 
            const masteredCount = masteredWords.filter(w => 
                w.id && typeof w.id === 'string' && 
                w.id.startsWith(info.idPrefix) && 
                !w.id.includes('_f')
            ).length;
            totalMastered += masteredCount;
            
            levelMastery[cat] = {
                total: info.totalItems,
                mastered: masteredCount,
                isPerfect: masteredCount >= info.totalItems && info.totalItems > 0
            };

            if (cat.includes('p5')) { partStats.p5.total += info.totalItems; partStats.p5.mastered += masteredCount; }
            if (cat.includes('p6')) { partStats.p6.total += info.totalItems; partStats.p6.mastered += masteredCount; }
            if (cat.includes('p7')) { partStats.p7.total += info.totalItems; partStats.p7.mastered += masteredCount; }
        }
    });

    const completionRate = totalToeicItems > 0 ? (totalMastered / totalToeicItems) : 0;
    
    // 1. Get accurate score estimation from historical data
    const estimation = useMemo(() => getCurrentToeicEstimation(), [masteredWords]);
    const hasHistory = !!estimation;
    const estimatedScore = hasHistory 
        ? estimation.estimatedScore 
        : Math.min(495, Math.max(5, Math.round(5 + (completionRate * 490))));

    const scoreMessageObj = getScoreMessage(estimatedScore);
    const scoreGrade = getScoreGrade(estimatedScore);

    // 2. Identify the weakest Part for AI suggestion
    const weakestPart = useMemo(() => {
        let minPct = 101;
        let weakest = null;
        Object.keys(partStats).forEach(partId => {
            const stats = partStats[partId];
            if (stats.total > 0) {
                const pct = (stats.mastered / stats.total) * 100;
                if (pct < minPct) {
                    minPct = pct;
                    weakest = partId;
                }
            }
        });
        return weakest || 'p5';
    }, [partStats]);

    // 3. Find the best recommended category based on weakest part & current level target
    const recommendedTarget = useMemo(() => {
        const levels = [500, 600, 700, 800, 900];
        for (const lvl of levels) {
            let catKey;
            if (lvl === 500) {
                catKey = weakestPart === 'p5' ? 'level_500_p5' : 'level_500';
            } else {
                catKey = `level_${lvl}_${weakestPart}`;
            }
            const stats = levelMastery[catKey];
            if (stats && !stats.isPerfect) {
                return { level: lvl, categoryKey: catKey, partName: weakestPart === 'p5' ? 'Part 5' : weakestPart === 'p6' ? 'Part 6' : 'Part 7' };
            }
        }
        return { level: 900, categoryKey: `level_900_${weakestPart}`, partName: weakestPart === 'p5' ? 'Part 5' : weakestPart === 'p6' ? 'Part 6' : 'Part 7' };
    }, [levelMastery, weakestPart]);

    const recommendedCatInfo = categories[recommendedTarget.categoryKey];

    // Radial Progress Indicator Parameters
    const size = 180;
    const strokeWidth = 14;
    const center = size / 2;
    const radius = center - strokeWidth;
    const circumference = 2 * Math.PI * radius;
    // Estimated score range: 5 to 495
    const scorePercentage = Math.max(0, Math.min(100, ((estimatedScore - 5) / 490) * 100));
    const strokeDashoffset = circumference - (scorePercentage / 100) * circumference;

    // SVG Line Chart coordinates calculation for level breakdown
    const chartWidth = 420;
    const chartHeight = 160;
    const paddingX = 40;
    const paddingY = 25;
    const chartData = useMemo(() => {
        if (!hasHistory || !estimation.breakdown) return [];
        const levels = [500, 600, 700, 800, 900];
        return levels.map((lvl, index) => {
            const data = estimation.breakdown[lvl];
            const score = data ? data.contribution : 100; // default initial/min score band floor approx
            
            // Map X: index from 0 to 4 across available chart space
            const x = paddingX + (index * (chartWidth - paddingX * 2) / 4);
            // Map Y: score from 100 to 495 within height
            const y = chartHeight - paddingY - ((score - 100) / 395) * (chartHeight - paddingY * 2);
            return { x, y, score, lvl, hasData: !!data };
        });
    }, [estimation, hasHistory]);

    return (
        <div style={{ marginTop: '0px', paddingBottom: '30px' }}>
            {/* Header section with glow */}
            <h2 style={{ fontSize: '2.5em', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '35px', position: 'relative' }}>
                📊 TOEIC Reading Practice<br/>
                <span style={{ fontSize: '0.6em', color: 'var(--text-muted)', display: 'inline-block', marginTop: '5px' }}>
                    {uiLang === 'en' ? 'Premium Profile & AI Score Analytics' : 'プレミアムプロフィール＆AI予想スコア分析'}
                </span>
            </h2>

            {/* Smart Recommendation Banner */}
            <motion.div 
                initial={{ opacity: 0, y: -20 }} 
                animate={{ opacity: 1, y: 0 }}
                style={{ 
                    background: 'linear-gradient(135deg, rgba(0, 82, 204, 0.15) 0%, rgba(142, 68, 173, 0.15) 100%)', 
                    borderRadius: '20px', 
                    padding: '20px 25px', 
                    marginBottom: '35px', 
                    border: '1px solid rgba(0, 82, 204, 0.25)',
                    display: 'flex', 
                    flexWrap: 'wrap',
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    gap: '20px',
                    boxShadow: '0 8px 32px rgba(0, 82, 204, 0.08)'
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flex: '1 1 350px' }}>
                    <span style={{ fontSize: '2.4em', filter: 'drop-shadow(0 0 8px rgba(52,152,219,0.5))' }}>🎯</span>
                    <div>
                        <div style={{ fontSize: '1.1em', fontWeight: '900', color: '#3498db' }}>
                            {uiLang === 'en' ? 'AI Recommended Weakness Target' : 'AI推奨：弱点集中ターゲット'}
                        </div>
                        <div style={{ fontSize: '0.9em', color: 'var(--text-secondary)', fontWeight: 'bold', marginTop: '3px' }}>
                            {uiLang === 'en' 
                                ? `Improve your score efficiently by mastering ${recommendedTarget.partName} (${recommendedCatInfo?.name?.en || ''})`
                                : `スコア向上の最短ルート：現在最も伸びしろがある ${recommendedTarget.partName} (${recommendedCatInfo?.name?.ja || ''}) を攻略しましょう`}
                        </div>
                    </div>
                </div>
                <button 
                    className="btn-base" 
                    style={{ 
                        background: 'linear-gradient(90deg, #3498db, #8e44ad)', 
                        color: 'white', 
                        padding: '12px 25px', 
                        fontSize: '0.95em', 
                        fontWeight: '800',
                        boxShadow: '0 4px 15px rgba(52, 152, 219, 0.35)',
                        border: 'none',
                        borderRadius: '12px',
                        cursor: 'pointer'
                    }}
                    onClick={() => {
                        setCategory(recommendedTarget.categoryKey);
                        navigate('/app');
                    }}
                >
                    {uiLang === 'en' ? 'Launch Practice Now ⚡' : 'ドリルを開始する ⚡'}
                </button>
            </motion.div>

            {/* Core Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginBottom: '40px' }}>
                {/* 1. Score Predictor Card (Premium Radial Gauge) */}
                <div style={{ 
                    background: 'rgba(255, 255, 255, 0.03)', 
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    borderRadius: '30px', 
                    padding: '35px 30px', 
                    textAlign: 'center', 
                    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.15)', 
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    {/* Glowing light effect behind gauge */}
                    <div style={{ position: 'absolute', width: '130px', height: '130px', background: scoreMessageObj.color, opacity: 0.12, filter: 'blur(40px)', borderRadius: '50%', zIndex: 0, pointerEvents: 'none' }} />

                    <div style={{ fontSize: '1.1em', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '20px', zIndex: 1 }}>
                        {uiLang === 'en' ? 'AI Estimated Reading Score' : 'AI予測 Readingスコア'}
                    </div>

                    <div style={{ position: 'relative', width: size, height: size, marginBottom: '20px', zIndex: 1 }}>
                        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
                            {/* Track circle */}
                            <circle 
                                cx={center} 
                                cy={center} 
                                r={radius} 
                                fill="transparent" 
                                stroke="rgba(255, 255, 255, 0.05)" 
                                strokeWidth={strokeWidth} 
                            />
                            {/* Neon gradient progress circle */}
                            <defs>
                                <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#3498db" />
                                    <stop offset="100%" stopColor={scoreMessageObj.color} />
                                </linearGradient>
                                <filter id="glow">
                                    <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                                    <feMerge>
                                        <feMergeNode in="coloredBlur"/>
                                        <feMergeNode in="SourceGraphic"/>
                                    </feMerge>
                                </filter>
                            </defs>
                            <motion.circle 
                                 cx={center} 
                                cx={center} 
                                cy={center} 
                                r={radius} 
                                fill="transparent" 
                                stroke="url(#neonGradient)" 
                                strokeWidth={strokeWidth} 
                                strokeDasharray={circumference}
                                initial={{ strokeDashoffset: circumference }}
                                animate={{ strokeDashoffset: strokeDashoffset }}
                                transition={{ duration: 1.2, ease: "easeOut" }}
                                strokeLinecap="round"
                                filter="url(#glow)"
                            />
                        </svg>
                        
                        {/* Score Text inside Circle */}
                        <div style={{ 
                            position: 'absolute', 
                            top: 0, left: 0, width: '100%', height: '100%', 
                            display: 'flex', flexDirection: 'column', 
                            justifyContent: 'center', alignItems: 'center' 
                        }}>
                            <span style={{ fontSize: '3.6em', fontWeight: '950', color: 'white', lineHeight: '1', textShadow: '0 4px 15px rgba(255,255,255,0.1)' }}>
                                {estimatedScore}
                            </span>
                            <span style={{ fontSize: '0.85em', color: 'var(--text-muted)', fontWeight: 'bold', marginTop: '4px' }}>
                                / 495
                            </span>
                        </div>
                    </div>

                    <div style={{ zIndex: 1 }}>
                        <div style={{ 
                            display: 'inline-flex', 
                            alignItems: 'center', 
                            gap: '8px', 
                            padding: '6px 16px', 
                            background: 'rgba(255,255,255,0.06)', 
                            borderRadius: '20px', 
                            fontSize: '1em', 
                            fontWeight: '800', 
                            color: scoreMessageObj.color,
                            border: `1px solid ${scoreMessageObj.color}33`,
                            boxShadow: `0 0 10px ${scoreMessageObj.color}15`
                        }}>
                            <span style={{ fontSize: '1.2em' }}>{scoreMessageObj.emoji}</span>
                            <span>{scoreGrade} Grade</span>
                        </div>
                        <p style={{ fontSize: '0.9em', color: 'var(--text-secondary)', marginTop: '12px', fontWeight: 'bold', lineHeight: '1.4', maxWidth: '240px' }}>
                            {scoreMessageObj.message}
                        </p>
                    </div>
                </div>

                {/* 2. SVG Line Chart (Trend/Level Breakdown) */}
                <div style={{ 
                    background: 'rgba(255, 255, 255, 0.03)', 
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    borderRadius: '30px', 
                    padding: '35px 30px', 
                    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.15)', 
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                        <h4 style={{ margin: 0, fontSize: '1.2em', fontWeight: '800', color: 'var(--text-primary)' }}>
                            {uiLang === 'en' ? 'AI Level Performance Map' : 'レベル別実力診断マップ'}
                        </h4>
                        <span style={{ fontSize: '0.8em', background: 'rgba(52, 152, 219, 0.1)', color: '#3498db', padding: '4px 10px', borderRadius: '10px', fontWeight: 'bold' }}>
                            {uiLang === 'en' ? 'Accuracy Weighted' : '精度加重予測'}
                        </span>
                    </div>

                    <div style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', height: '170px', position: 'relative' }}>
                        {!hasHistory ? (
                            // Welcome placeholder for users without historical data
                            <div style={{ textAlign: 'center', padding: '10px 20px', zIndex: 1 }}>
                                <div style={{ fontSize: '2.5em', marginBottom: '10px' }}>📈</div>
                                <div style={{ fontSize: '0.95em', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: '5px' }}>
                                    {uiLang === 'en' ? 'No session history detected' : 'セッション履歴がありません'}
                                </div>
                                <p style={{ fontSize: '0.8em', color: 'var(--text-muted)', margin: 0, lineHeight: '1.4' }}>
                                    {uiLang === 'en' 
                                        ? 'Solve practice quizzes to generate your custom AI predictive breakdown!' 
                                        : 'クイズを解き進めることで、ここにAI予測の実力推移マップが生成されます！'}
                                </p>
                            </div>
                        ) : (
                            // SVG Line Chart
                            <svg width="100%" height="100%" viewBox={`0 0 ${chartWidth} ${chartHeight}`} style={{ overflow: 'visible' }}>
                                {/* Horizontal grid lines */}
                                <line x1={paddingX} y1={paddingY} x2={chartWidth - paddingX} y2={paddingY} stroke="rgba(255,255,255,0.04)" strokeDasharray="3" />
                                <line x1={paddingX} y1={chartHeight / 2} x2={chartWidth - paddingX} y2={chartHeight / 2} stroke="rgba(255,255,255,0.04)" strokeDasharray="3" />
                                <line x1={paddingX} y1={chartHeight - paddingY} x2={chartWidth - paddingX} y2={chartHeight - paddingY} stroke="rgba(255,255,255,0.04)" strokeDasharray="3" />

                                {/* Draw connect line */}
                                <motion.path 
                                    d={chartData.reduce((acc, curr, idx) => {
                                        return acc + `${idx === 0 ? 'M' : 'L'} ${curr.x} ${curr.y}`;
                                    }, '')}
                                    fill="none" 
                                    stroke="url(#chartGradient)" 
                                    strokeWidth="3.5"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 1.5, ease: "easeInOut" }}
                                    filter="url(#glow)"
                                />

                                {/* Line Gradient */}
                                <defs>
                                    <linearGradient id="chartGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#3498db" />
                                        <stop offset="50%" stopColor="#8e44ad" />
                                        <stop offset="100%" stopColor={scoreMessageObj.color} />
                                    </linearGradient>
                                </defs>

                                {/* Draw data dots & labels */}
                                {chartData.map((pt, idx) => (
                                    <g key={idx}>
                                        {/* Outer glowing halo */}
                                        <circle 
                                            cx={pt.x} 
                                            cy={pt.y} 
                                            r="7" 
                                            fill={pt.hasData ? scoreMessageObj.color : 'rgba(255,255,255,0.05)'} 
                                            opacity={pt.hasData ? 0.3 : 0.1}
                                        />
                                        {/* Inner dot */}
                                        <circle 
                                            cx={pt.x} 
                                            cy={pt.y} 
                                            r="4.5" 
                                            fill={pt.hasData ? '#white' : '#2c3e50'} 
                                            stroke={pt.hasData ? scoreMessageObj.color : 'rgba(255,255,255,0.2)'}
                                            strokeWidth="2.5"
                                        />
                                        {/* Level label below */}
                                        <text 
                                            x={pt.x} 
                                            y={chartHeight - 5} 
                                            fill="var(--text-muted)" 
                                            fontSize="9" 
                                            textAnchor="middle" 
                                            fontWeight="800"
                                        >
                                            {pt.lvl}
                                        </text>
                                        {/* Score tooltip above */}
                                        {pt.hasData && (
                                            <text 
                                                x={pt.x} 
                                                y={pt.y - 12} 
                                                fill={scoreMessageObj.color} 
                                                fontSize="9.5" 
                                                textAnchor="middle" 
                                                fontWeight="900"
                                            >
                                                {pt.score}
                                            </text>
                                        )}
                                    </g>
                                ))}
                            </svg>
                        )}
                    </div>

                    <div style={{ fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: 'bold', marginTop: '10px', textAlign: 'center', lineHeight: '1.4' }}>
                        {uiLang === 'en' 
                            ? 'Horizontal axis represents TOEIC Target Levels. Your accuracy maps your predicted capability.' 
                            : '横軸は目標レベルを表し、各目標における正答率から詳細な実力値（縦軸）を算出しています。'}
                    </div>
                </div>
            </div>

            {/* Part Analysis Panel */}
            <div style={{ 
                background: 'rgba(255, 255, 255, 0.02)', 
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                borderRadius: '30px', 
                padding: '40px 35px', 
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.04)',
                marginBottom: '40px'
            }}>
                <h4 style={{ margin: '0 0 30px 0', fontSize: '1.4em', fontWeight: '900', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span>📈</span> {uiLang === 'en' ? 'Part Mastery Analysis' : 'パート別マスタリー分析'}
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                    {[
                        { id: 'p5', name: 'Part 5', desc: uiLang === 'en' ? 'Incomplete Sentences' : '短文穴埋め問題', color: '#ff416c', gradient: 'linear-gradient(90deg, #ff416c, #ff4b2b)' },
                        { id: 'p6', name: 'Part 6', desc: uiLang === 'en' ? 'Text Completion' : '長文穴埋め問題', color: '#f39c12', gradient: 'linear-gradient(90deg, #f39c12, #f1c40f)' },
                        { id: 'p7', name: 'Part 7', desc: uiLang === 'en' ? 'Reading Comprehension' : '長文読解問題', color: '#00f260', gradient: 'linear-gradient(90deg, #00f260, #0575e6)' }
                    ].map(part => {
                        const stats = partStats[part.id];
                        const pct = stats.total > 0 ? Math.round((stats.mastered / stats.total) * 100) : 0;
                        return (
                            <div key={part.id}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <span style={{ fontWeight: '950', fontSize: '1.2em', color: part.color, letterSpacing: '0.5px' }}>{part.name}</span>
                                        <span style={{ fontSize: '0.9em', color: 'var(--text-muted)', fontWeight: 'bold' }}>{part.desc}</span>
                                    </div>
                                    <div style={{ fontWeight: '900', fontSize: '1em' }}>
                                        {stats.mastered} <span style={{ color: 'var(--text-muted)', fontSize: '0.85em' }}>/ {stats.total}</span>
                                        <span style={{ marginLeft: '15px', color: part.color, fontSize: '1.1em' }}>{pct}%</span>
                                    </div>
                                </div>
                                <div style={{ width: '100%', height: '14px', background: 'rgba(255,255,255,0.03)', borderRadius: '10px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.03)' }}>
                                    <motion.div 
                                        initial={{ width: 0 }} 
                                        animate={{ width: `${pct}%` }} 
                                        transition={{ duration: 1, ease: "easeOut" }}
                                        style={{ 
                                            height: '100%', 
                                            background: part.gradient,
                                            boxShadow: `0 0 10px ${part.color}40`,
                                            borderRadius: '10px'
                                        }} 
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Secret Course Unlock Area (Gamified Premium Card) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <AnimatePresence>
                    {['level_500_p5', 'level_600_p5', 'level_700_p5'].map(levelCat => {
                        const stats = levelMastery[levelCat];
                        if (!stats || !stats.isPerfect) return null;
                        
                        const secretCatName = levelCat + '_secret';
                        const secretInfo = categories[secretCatName];
                        if (!secretInfo) return null;

                        return (
                            <motion.div 
                                key={secretCatName} 
                                initial={{ opacity: 0, y: 30, scale: 0.95 }} 
                                animate={{ opacity: 1, y: 0, scale: 1 }} 
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.8, type: "spring", bounce: 0.3 }} 
                                style={{ 
                                    marginTop: '10px', 
                                    background: 'linear-gradient(135deg, #ffd700 0%, #ff8c00 100%)', 
                                    borderRadius: '30px', 
                                    padding: '45px 40px', 
                                    boxShadow: '0 20px 45px rgba(255, 215, 0, 0.35)', 
                                    color: '#12121c', 
                                    position: 'relative', 
                                    overflow: 'hidden',
                                    border: '1px solid rgba(255, 215, 0, 0.5)'
                                }}
                            >
                                {/* Giant watermark icon background */}
                                <div style={{ position: 'absolute', top: '-10px', right: '-10px', fontSize: '12em', opacity: 0.12, transform: 'rotate(12deg)', pointerEvents: 'none', select: 'none' }}>🏆</div>
                                
                                <div style={{ display: 'inline-block', background: 'rgba(18, 18, 28, 0.9)', color: '#ffd700', padding: '6px 16px', borderRadius: '20px', fontSize: '0.85em', fontWeight: '900', letterSpacing: '1px', marginBottom: '15px', textTransform: 'uppercase', boxShadow: '0 4px 10px rgba(0,0,0,0.15)' }}>
                                    {uiLang === 'en' ? 'Achievement Unlocked' : '実績解放'}
                                </div>

                                <h3 style={{ fontSize: '2.2em', fontWeight: '950', margin: '0 0 15px 0', color: '#12121c', letterSpacing: '-0.5px' }}>
                                    {uiLang === 'en' ? `🌟 Secret Course Unlocked: ${secretInfo.name.en}` : `🌟 裏コース解放: ${secretInfo.name.ja}`}
                                </h3>
                                <p style={{ fontSize: '1.1em', fontWeight: '750', lineHeight: '1.6', margin: '0 0 35px 0', color: 'rgba(18, 18, 28, 0.85)', maxWidth: '640px' }}>
                                    {uiLang === 'en' 
                                        ? "Congratulations! You've perfectly mastered the standard Part 5 for this level. Challenge yourself with our advanced extension, packed with extremely tricky custom variation items built specifically for high scorers." 
                                        : "このレベルのPart 5をパーフェクト制覇、おめでとうございます！満点クリアのトップ層のみが踏み込める、超高難易度の「極限ドリル」に挑戦してみませんか？"}
                                </p>
                                <button 
                                    className="btn-base" 
                                    style={{ 
                                        background: '#12121c', 
                                        color: '#ffd700', 
                                        padding: '16px 35px', 
                                        fontSize: '1.1em', 
                                        fontWeight: '900',
                                        boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
                                        border: 'none',
                                        borderRadius: '15px',
                                        cursor: 'pointer'
                                    }}
                                    onClick={() => {
                                        setCategory(secretCatName);
                                        navigate('/app');
                                    }}
                                >
                                    {uiLang === 'en' ? 'Start Extreme Course 🔥' : '極限ドリルに挑戦する 🔥'}
                                </button>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* Target Level Grid - Glassmorphism & Neon Shadows */}
            <h3 style={{ fontSize: '1.8em', fontWeight: '900', color: 'white', marginTop: '50px', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span>⚡</span> {uiLang === 'en' ? 'TOEIC Reading Category Maps' : '目標レベル別コース一覧'}
            </h3>

            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', 
                gap: '30px', 
                marginBottom: '40px' 
            }}>
                {[
                    { lvl: 500, label: uiLang === 'en' ? 'Target 500' : '500点レベル', emoji: '🥚', color: '#e67e22', colorRgb: '230, 126, 34' },
                    { lvl: 600, label: uiLang === 'en' ? 'Target 600' : '600点レベル', emoji: '🐣', color: '#2ecc71', colorRgb: '46, 204, 113' },
                    { lvl: 700, label: uiLang === 'en' ? 'Target 700' : '700点レベル', emoji: '🐥', color: '#3498db', colorRgb: '52, 152, 219' },
                    { lvl: 800, label: uiLang === 'en' ? 'Target 800' : '800点レベル', emoji: '🦉', color: '#9b59b6', colorRgb: '155, 89, 182' },
                    { lvl: 900, label: uiLang === 'en' ? 'Target 900' : '900点レベル', emoji: '👑', color: '#fd79a8', colorRgb: '253, 121, 168' }
                ].map(levelDef => {
                    const parts = [
                        { partNum: 5, v1Key: `level_${levelDef.lvl}_p5_v1`, v2Key: `level_${levelDef.lvl}_p5_v2` },
                        { partNum: 6, v1Key: `level_${levelDef.lvl}_p6_v1`, v2Key: `level_${levelDef.lvl}_p6_v2` },
                        { partNum: 7, v1Key: `level_${levelDef.lvl}_p7_v1`, v2Key: `level_${levelDef.lvl}_p7_v2` }
                    ];

                    let levelTotal = 0;
                    let levelMastered = 0;

                    const partsData = parts.map(p => {
                        const v1Stats = getCatStats(p.v1Key);
                        const v2Stats = getCatStats(p.v2Key);

                        levelTotal += v1Stats.total + v2Stats.total;
                        levelMastered += v1Stats.mastered + v2Stats.mastered;

                        return {
                            partNum: p.partNum,
                            v1: { key: p.v1Key, ...v1Stats },
                            v2: { key: p.v2Key, ...v2Stats }
                        };
                    });

                    const levelPct = levelTotal > 0 ? Math.round((levelMastered / levelTotal) * 100) : 0;

                    const cardShadow = levelDef.lvl === 900
                        ? '0 8px 32px 0 rgba(0, 0, 0, 0.3), 0 0 25px rgba(253, 121, 168, 0.25), 0 0 45px rgba(241, 196, 15, 0.15)'
                        : `0 8px 32px 0 rgba(0, 0, 0, 0.2), 0 0 20px rgba(${levelDef.colorRgb}, 0.15)`;

                    const cardBorder = levelDef.lvl === 900
                        ? '1px solid rgba(253, 121, 168, 0.4)'
                        : `1px solid rgba(${levelDef.colorRgb}, 0.25)`;

                    return (
                        <motion.div
                            key={levelDef.lvl}
                            whileHover={{ y: -6, transition: { duration: 0.2 } }}
                            style={{
                                background: 'rgba(255, 255, 255, 0.03)',
                                backdropFilter: 'blur(20px)',
                                WebkitBackdropFilter: 'blur(20px)',
                                borderRadius: '30px',
                                padding: '30px',
                                boxShadow: cardShadow,
                                border: cardBorder,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '20px',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                        >
                            {/* Card Background Glow */}
                            <div style={{
                                position: 'absolute',
                                top: '-20px',
                                right: '-20px',
                                width: '120px',
                                height: '120px',
                                background: levelDef.color,
                                opacity: 0.1,
                                filter: 'blur(35px)',
                                borderRadius: '50%',
                                pointerEvents: 'none'
                            }} />

                            {/* Card Header */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 1 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <span style={{ fontSize: '2em', filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.2))' }}>{levelDef.emoji}</span>
                                    <div>
                                        <h4 style={{ margin: 0, fontSize: '1.3em', fontWeight: '950', color: 'white', letterSpacing: '-0.3px' }}>
                                            {levelDef.label}
                                        </h4>
                                        <span style={{ fontSize: '0.75em', color: 'rgba(255,255,255,0.5)', fontWeight: 'bold' }}>
                                            TOEIC Target {levelDef.lvl}
                                        </span>
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <span style={{ fontSize: '1.4em', fontWeight: '950', color: levelDef.color, textShadow: `0 0 10px rgba(${levelDef.colorRgb}, 0.3)` }}>
                                        {levelPct}%
                                    </span>
                                    <div style={{ fontSize: '0.7em', color: 'var(--text-muted)', fontWeight: 'bold' }}>
                                        {levelMastered} / {levelTotal} {uiLang === 'en' ? 'Mastered' : '修得'}
                                    </div>
                                </div>
                            </div>

                            {/* Level Progress Bar */}
                            <div style={{ width: '100%', height: '7px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden', zIndex: 1 }}>
                                <div style={{ width: `${levelPct}%`, height: '100%', background: `linear-gradient(90deg, ${levelDef.color}, #ffffff)`, borderRadius: '10px', boxShadow: `0 0 10px ${levelDef.color}` }} />
                            </div>

                            {/* Parts / Volumes List */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '10px', zIndex: 1 }}>
                                {partsData.map(pData => (
                                    <div key={pData.partNum} style={{ background: 'rgba(255,255,255,0.015)', padding: '12px 15px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.03)' }}>
                                        <div style={{ fontWeight: '950', fontSize: '0.95em', color: levelDef.color, marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            <span>⚡</span> Part {pData.partNum}
                                        </div>
                                        
                                        {/* Vol. 1 & Vol. 2 Row */}
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                            {[
                                                { volLabel: 'Vol. 1', volData: pData.v1 },
                                                { volLabel: 'Vol. 2', volData: pData.v2 }
                                            ].map(volObj => {
                                                const isCompleted = volObj.volData.total > 0 && volObj.volData.mastered >= volObj.volData.total;
                                                return (
                                                    <div key={volObj.volLabel} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '15px' }}>
                                                        <div style={{ flex: '1 1 auto' }}>
                                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                                                                <span style={{ fontSize: '0.8em', fontWeight: '900', color: 'rgba(255,255,255,0.7)' }}>
                                                                    {volObj.volLabel}
                                                                </span>
                                                                <span style={{ fontSize: '0.75em', fontWeight: 'bold', color: isCompleted ? '#2ecc71' : 'var(--text-muted)' }}>
                                                                    {volObj.volData.mastered}/{volObj.volData.total} ({volObj.volData.pct}%)
                                                                </span>
                                                            </div>
                                                            {/* Mini Progress Bar */}
                                                            <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.03)', borderRadius: '10px', overflow: 'hidden' }}>
                                                                <div style={{ width: `${volObj.volData.pct}%`, height: '100%', background: isCompleted ? '#2ecc71' : levelDef.color, borderRadius: '10px', boxShadow: isCompleted ? '0 0 5px rgba(46, 204, 113, 0.5)' : 'none' }} />
                                                            </div>
                                                        </div>
                                                        <motion.button
                                                            whileHover={{ scale: 1.08, boxShadow: `0 0 12px ${levelDef.color}80` }}
                                                            whileTap={{ scale: 0.95 }}
                                                            style={{
                                                                background: isCompleted ? 'rgba(46, 204, 113, 0.12)' : 'rgba(255, 255, 255, 0.04)',
                                                                color: isCompleted ? '#2ecc71' : '#ffffff',
                                                                border: isCompleted ? '1px solid #2ecc71' : `1px solid rgba(${levelDef.colorRgb}, 0.4)`,
                                                                borderRadius: '12px',
                                                                padding: '8px 16px',
                                                                fontSize: '0.8em',
                                                                fontWeight: '900',
                                                                cursor: 'pointer',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                gap: '4px',
                                                                whiteSpace: 'nowrap',
                                                                transition: 'background 0.2s, color 0.2s'
                                                            }}
                                                            onClick={() => {
                                                                setCategory(volObj.volData.key);
                                                                navigate('/app');
                                                            }}
                                                        >
                                                            <span>⚡</span> {uiLang === 'en' ? 'Start' : '開始'}
                                                        </motion.button>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* ツンデレHR部長ハルカの常駐応援 */}
            <HarukaMascot 
                mode="dashboard" 
                targetLevel={`level_${recommendedTarget.level}`} 
            />
        </div>
    );
}

