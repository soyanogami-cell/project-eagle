import React, { useContext, useMemo, useState } from 'react';
import { AppContext } from '../contexts/AppContext';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DAYS_JA = ['月', '火', '水', '木', '金', '土', '日'];

const PALETTES = {
    emerald: { name: '深緑エメラルド', bg: '#2ecc71', side: '#27ae60', top: '#58d68d' },
    sakura:  { name: '桜ピンク',     bg: '#ff79c6', side: '#ff4c9f', top: '#ff92d0' },
    cyber:   { name: 'サイバーネオン', bg: '#00f2fe', side: '#00b8d4', top: '#3ef8ff' },
    guren:   { name: '紅蓮',         bg: '#ff4757', side: '#ff2f44', top: '#ff6b81' }
};

export default function StudyHeatmap({ uiLang }) {
    const { studyDates, studySessionHistory } = useContext(AppContext);
    const [skin, setSkin] = useState('cyber'); // default Task 172

    const activePalette = PALETTES[skin] || PALETTES.cyber;

    const { grid, totalDays } = useMemo(() => {
        const today = new Date();
        const dateSet = new Set(studyDates || []);
        let total = 0;

        const cells = [];
        for (let i = 90; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(d.getDate() - i);
            const key = d.toISOString().split('T')[0];
            const dayOfWeek = (d.getDay() + 6) % 7; // Mon=0
            const active = dateSet.has(key);
            if (active) total++;
            cells.push({ key, dayOfWeek, active });
        }

        const weeks = [];
        let currentWeek = new Array(7).fill(null);
        cells.forEach(cell => {
            currentWeek[cell.dayOfWeek] = cell;
            if (cell.dayOfWeek === 6) {
                weeks.push(currentWeek);
                currentWeek = new Array(7).fill(null);
            }
        });
        if (currentWeek.some(c => c !== null)) weeks.push(currentWeek);

        return { grid: weeks, totalDays: total };
    }, [studyDates]);

    // 24-hour Radar Chart data parser (Task 178)
    const radarData = useMemo(() => {
        // Parse time distribution: Morning (6-12), Afternoon (12-18), Evening (18-24), Night (0-6)
        const times = { morning: 15, afternoon: 25, evening: 45, night: 15 }; // dummy default fallback
        
        if (studySessionHistory && studySessionHistory.length > 0) {
            let m = 0, a = 0, e = 0, n = 0;
            studySessionHistory.forEach(s => {
                const hour = new Date(s.timestamp || Date.now()).getHours();
                if (hour >= 6 && hour < 12) m++;
                else if (hour >= 12 && hour < 18) a++;
                else if (hour >= 18 && hour < 24) e++;
                else n++;
            });
            const total = m + a + e + n || 1;
            times.morning = Math.round((m / total) * 100);
            times.afternoon = Math.round((a / total) * 100);
            times.evening = Math.round((e / total) * 100);
            times.night = Math.round((n / total) * 100);
        }
        return times;
    }, [studySessionHistory]);

    // Calculate Radar Coordinates (Center = 60,60, MaxRadius = 45)
    const radarPoints = useMemo(() => {
        const cx = 65, cy = 65;
        const maxR = 45;
        const pts = [
            { x: cx, y: cy - (radarData.morning / 100) * maxR }, // Up: Morning
            { x: cx + (radarData.afternoon / 100) * maxR, y: cy }, // Right: Afternoon
            { x: cx, y: cy + (radarData.evening / 100) * maxR }, // Down: Evening
            { x: cx - (radarData.night / 100) * maxR, y: cy } // Left: Night
        ];
        return `${pts[0].x},${pts[0].y} ${pts[1].x},${pts[1].y} ${pts[2].x},${pts[2].y} ${pts[3].x},${pts[3].y}`;
    }, [radarData]);

    return (
        <div style={{
            marginBottom: '30px', padding: '24px', borderRadius: '24px',
            background: 'rgba(25, 25, 45, 0.75)', border: '1px solid rgba(255,255,255,0.08)',
            backdropFilter: 'blur(20px)', boxShadow: '0 15px 35px rgba(0,0,0,0.3)'
        }}>
            
            {/* Header / Skin Picker */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
                <div>
                    <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: '950', color: '#fff', letterSpacing: '0.02em' }}>
                        📊 {uiLang === 'en' ? '3D Isometric Heatmap' : '3D立体学習ヒートマップ'}
                    </h3>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        {uiLang === 'en' ? `Active for ${totalDays} of past 90 days` : `過去90日中 ${totalDays}日稼働中`}
                    </span>
                </div>
                {/* Skin Selector (Task 172) */}
                <div style={{ display: 'flex', gap: '6px', background: 'rgba(0,0,0,0.2)', padding: '4px 8px', borderRadius: '20px' }}>
                    {Object.keys(PALETTES).map(k => (
                        <button
                            key={k}
                            onClick={() => setSkin(k)}
                            style={{
                                border: 'none', background: skin === k ? PALETTES[k].bg : 'transparent',
                                width: '14px', height: '14px', borderRadius: '50%', cursor: 'pointer',
                                transition: 'all 0.2s', boxShadow: skin === k ? `0 0 8px ${PALETTES[k].bg}` : 'none'
                            }}
                            title={PALETTES[k].name}
                        />
                    ))}
                </div>
            </div>

            {/* 3D Voxel Isometric Calendar grid (Task 171) */}
            <div style={{
                perspective: '1000px', display: 'flex', justifyContent: 'center',
                padding: '30px 10px', background: 'rgba(0,0,0,0.15)', borderRadius: '16px',
                border: '1px solid rgba(255,255,255,0.04)', marginBottom: '24px'
            }}>
                <div style={{
                    transform: 'rotateX(50deg) rotateZ(-30deg)',
                    transformStyle: 'preserve-3d',
                    display: 'flex', gap: '6px'
                }}>
                    {grid.map((week, wi) => (
                        <div key={wi} style={{ display: 'flex', flexDirection: 'column', gap: '6px', transformStyle: 'preserve-3d' }}>
                            {week.map((cell, di) => {
                                const active = cell?.active;
                                return (
                                    <div
                                        key={di}
                                        title={cell ? `${cell.key}: ${active ? 'Studied' : 'No study'}` : ''}
                                        style={{
                                            position: 'relative', width: '13px', height: '13px',
                                            transformStyle: 'preserve-3d',
                                            transform: active ? 'translateZ(10px)' : 'translateZ(0px)',
                                            transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        {/* Top face */}
                                        <div style={{
                                            position: 'absolute', width: '100%', height: '100%',
                                            background: active ? activePalette.top : 'rgba(255,255,255,0.06)',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            borderRadius: '2.5px',
                                            boxShadow: active ? `0 0 10px ${activePalette.bg}55` : 'none'
                                        }} />
                                        
                                        {/* Right face (only if studied/extruded) */}
                                        {active && (
                                            <div style={{
                                                position: 'absolute', width: '10px', height: '100%',
                                                background: activePalette.side,
                                                transform: 'rotateY(90deg) translateZ(8px) translateX(-5px)',
                                                transformOrigin: 'right center',
                                                borderRight: '1px solid rgba(0,0,0,0.2)'
                                            }} />
                                        )}
                                        
                                        {/* Bottom/Front face (only if studied/extruded) */}
                                        {active && (
                                            <div style={{
                                                position: 'absolute', width: '100%', height: '10px',
                                                background: activePalette.side,
                                                transform: 'rotateX(-90deg) translateZ(8px) translateY(5px)',
                                                transformOrigin: 'center bottom',
                                                borderBottom: '1px solid rgba(0,0,0,0.2)'
                                            }} />
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>

            {/* 24-Hour Study Radar Chart Visualization (Task 178) */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '20px', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '20px' }}>
                <div>
                    <h4 style={{ margin: '0 0 6px 0', fontSize: '0.85rem', color: '#fff', fontWeight: '800' }}>
                        ⏰ {uiLang === 'en' ? 'Activity Time Radar' : '24時間学習レーダー'}
                    </h4>
                    <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                        時間帯ごとの学習比率をリアルタイム集計。自分のピーク集中時間帯をハックしましょう。
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginTop: '12px', fontSize: '0.7rem', color: '#fff' }}>
                        <div>🌅 朝 (6-12h): <b style={{ color: activePalette.bg }}>{radarData.morning}%</b></div>
                        <div>☀️ 昼 (12-18h): <b style={{ color: activePalette.bg }}>{radarData.afternoon}%</b></div>
                        <div>🌆 夜 (18-24h): <b style={{ color: activePalette.bg }}>{radarData.evening}%</b></div>
                        <div>🌌 深夜 (0-6h): <b style={{ color: activePalette.bg }}>{radarData.night}%</b></div>
                    </div>
                </div>

                {/* SVG Radar Graph */}
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <svg width="130" height="130" style={{ overflow: 'visible' }}>
                        {/* Grids */}
                        <circle cx="65" cy="65" r="45" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
                        <circle cx="65" cy="65" r="30" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                        <circle cx="65" cy="65" r="15" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                        
                        {/* Axes lines */}
                        <line x1="65" y1="20" x2="65" y2="110" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
                        <line x1="20" y1="65" x2="110" y2="65" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />

                        {/* Labels */}
                        <text x="65" y="14" fontSize="8" fill="#95a5a6" textAnchor="middle" fontWeight="bold">朝</text>
                        <text x="122" y="68" fontSize="8" fill="#95a5a6" textAnchor="start" fontWeight="bold">昼</text>
                        <text x="65" y="125" fontSize="8" fill="#95a5a6" textAnchor="middle" fontWeight="bold">夜</text>
                        <text x="8" y="68" fontSize="8" fill="#95a5a6" textAnchor="end" fontWeight="bold">深夜</text>

                        {/* Radar Polygonal Area */}
                        <polygon
                            points={radarPoints}
                            fill={`${activePalette.bg}33`}
                            stroke={activePalette.bg}
                            strokeWidth="2"
                            filter="url(#radarGlow)"
                        />
                        <defs>
                            <filter id="radarGlow">
                                <feGaussianBlur stdDeviation="1.5" result="blur" />
                                <feComposite in="SourceGraphic" in2="blur" operator="over" />
                            </filter>
                        </defs>
                    </svg>
                </div>
            </div>
        </div>
    );
}
