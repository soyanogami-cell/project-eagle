import React, { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { COURSES } from '../coursesData';

const ProgressRing = ({ percent, size = 70, stroke = 6, color }) => {
    const radius = (size - stroke) / 2;
    const circ = 2 * Math.PI * radius;
    const offset = circ - (percent / 100) * circ;
    return (
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
            <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--card-border)" strokeWidth={stroke} />
            <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={stroke}
                strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 0.8s ease' }} />
        </svg>
    );
};

const COLORS = ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#e67e22', '#00b894'];

export default function CourseProgressRings({ uiLang }) {
    const { masteredWords } = useContext(AppContext);

    const courseEntries = Object.entries(COURSES).filter(([key]) => !key.includes('mock'));
    if (courseEntries.length === 0) return null;

    return (
        <div style={{ marginBottom: '30px', padding: '25px', borderRadius: '24px', background: 'var(--panel-bg)', border: '2px solid var(--card-border)' }}>
            <h3 style={{ margin: '0 0 15px', fontSize: '1.1rem', fontWeight: '900', color: 'var(--text-primary)' }}>
                📊 {uiLang === 'en' ? 'Course Progress' : 'コース進捗'}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '12px' }}>
                {courseEntries.slice(0, 8).map(([key, c], i) => {
                    const targetInterval = key === 'japanese_kana' ? 1 : 30;
                    const cats = c.categories || {};
                    let total = 0, mastered = 0;
                    Object.values(cats).forEach(cat => {
                        const pool = cat.masterPool || cat.pool || [];
                        total += pool.length;
                        mastered += (masteredWords || []).filter(mw =>
                            pool.some(q => q.id === mw.id) && mw.interval >= targetInterval
                        ).length;
                    });
                    const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;
                    const color = COLORS[i % COLORS.length];
                    const name = c.name?.[uiLang] || c.name?.ja || key;

                    return (
                        <div key={key} style={{ textAlign: 'center', padding: '10px 4px' }}>
                            <div style={{ position: 'relative', display: 'inline-block' }}>
                                <ProgressRing percent={pct} color={color} />
                                <span style={{
                                    position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(0deg)',
                                    fontSize: '0.85rem', fontWeight: '900', color: 'var(--text-primary)'
                                }}>
                                    {pct}%
                                </span>
                            </div>
                            <div style={{ fontSize: '0.65rem', fontWeight: '800', color: 'var(--text-muted)', marginTop: '6px', lineHeight: 1.2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {name}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
