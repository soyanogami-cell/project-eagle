import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../contexts/AppContext';
import { db } from '../firebase';
import { collection, query, orderBy, limit, getDocs, doc, setDoc, getDoc, deleteDoc } from 'firebase/firestore';
import AvatarFrame from './AvatarFrame';
import { AVATAR_DB } from '../services/shopService';
import '../styles/gamification.css';

export default function LeaderboardModal({ isOpen, onClose }) {
    const { user, displayName, totalXp, avatarId, currentStudyStreak, isAdmin } = useContext(AppContext);
    const [leaders, setLeaders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [myRank, setMyRank] = useState(null);
    const [optedIn, setOptedIn] = useState(null); // null = loading, true/false = known
    const [countdown, setCountdown] = useState('');

    // Countdown to next Monday 00:00 JST (Sunday 15:00 UTC)
    useEffect(() => {
        if (!isOpen) return;
        const calcCountdown = () => {
            const now = new Date();
            const utcDay = now.getUTCDay(); // 0=Sun
            const utcH = now.getUTCHours();
            // Target: Sunday 15:00 UTC = Monday 00:00 JST
            let daysUntil = (7 - utcDay) % 7; // days until Sunday
            if (utcDay === 0 && utcH >= 15) daysUntil = 7; // past this week's deadline
            const target = new Date(now);
            target.setUTCDate(target.getUTCDate() + daysUntil);
            target.setUTCHours(15, 0, 0, 0);
            if (target <= now) target.setUTCDate(target.getUTCDate() + 7);
            const diff = target - now;
            const d = Math.floor(diff / 86400000);
            const h = Math.floor((diff % 86400000) / 3600000);
            const m = Math.floor((diff % 3600000) / 60000);
            const s = Math.floor((diff % 60000) / 1000);
            setCountdown(`${d}日 ${h}時間 ${m}分 ${s}秒`);
        };
        calcCountdown();
        const interval = setInterval(calcCountdown, 1000);
        return () => clearInterval(interval);
    }, [isOpen]);

    // Check opt-in status on open
    useEffect(() => {
        if (!isOpen || !user) return;
        const checkOptIn = async () => {
            try {
                const snap = await getDoc(doc(db, "users", user.uid));
                if (snap.exists()) {
                    setOptedIn(snap.data().leaderboardOptIn === true);
                } else {
                    setOptedIn(false);
                }
            } catch(e) {
                setOptedIn(false);
            }
        };
        checkOptIn();
    }, [isOpen, user]);

    // Opt in handler — also sync summary to the public 'leaderboard' collection
    const handleOptIn = async () => {
        if (!user) return;
        setOptedIn(true);
        try {
            await setDoc(doc(db, "users", user.uid), { leaderboardOptIn: true }, { merge: true });
            // Sync public summary
            await setDoc(doc(db, "leaderboard", user.uid), {
                displayName: displayName || 'Eagle Learner',
                totalXp: totalXp || 0,
                avatarId: avatarId || 'default_shiba',
                studyDates: [], // will be populated from user doc
                updatedAt: new Date().toISOString(),
            });
        } catch(e) { console.error('Opt-in error:', e); }
    };

    // Opt out handler — remove from public 'leaderboard' collection
    const handleOptOut = async () => {
        if (!user) return;
        setOptedIn(false);
        try {
            await setDoc(doc(db, "users", user.uid), { leaderboardOptIn: false }, { merge: true });
            await deleteDoc(doc(db, "leaderboard", user.uid));
        } catch(e) { console.error('Opt-out error:', e); }
    };

    // Keep leaderboard entry up-to-date whenever the modal opens and user is opted in
    useEffect(() => {
        if (!isOpen || !user || !optedIn) return;
        const syncMyEntry = async () => {
            try {
                const userSnap = await getDoc(doc(db, "users", user.uid));
                if (!userSnap.exists()) return;
                const ud = userSnap.data();
                await setDoc(doc(db, "leaderboard", user.uid), {
                    displayName: ud.displayName || displayName || 'Eagle Learner',
                    totalXp: ud.totalXp || ud.xp || 0,
                    avatarId: ud.avatarId || 'default_shiba',
                    studyDates: ud.studyDates || [],
                    updatedAt: new Date().toISOString(),
                });
            } catch(e) { /* silently fail */ }
        };
        syncMyEntry();
    }, [isOpen, user, optedIn, displayName, totalXp, avatarId]);

    // Fetch leaderboard data from the public 'leaderboard' collection
    useEffect(() => {
        if (!isOpen || optedIn === null) return;
        setLoading(true);

        const fetchLeaders = async () => {
            try {
                const q = query(
                    collection(db, "leaderboard"),
                    orderBy("totalXp", "desc"),
                    limit(50)
                );
                const snap = await getDocs(q);
                let results = [];
                let foundMe = false;

                snap.forEach((docSnap) => {
                    const d = docSnap.data();
                    const entry = {
                        uid: docSnap.id,
                        displayName: d.displayName || 'Eagle Learner',
                        totalXp: d.totalXp || 0,
                        avatarId: d.avatarId || 'default_shiba',
                        streak: d.studyDates ? (() => {
                            const sorted = [...(d.studyDates || [])].sort((a, b) => new Date(b) - new Date(a));
                            if (sorted.length === 0) return 0;
                            const today = new Date().toISOString().split('T')[0];
                            let s = 0;
                            let checkDate = new Date(`${today}T12:00:00Z`);
                            for (let i = 0; i <= sorted.length + 1; i++) {
                                const checkStr = `${checkDate.getUTCFullYear()}-${String(checkDate.getUTCMonth() + 1).padStart(2, '0')}-${String(checkDate.getUTCDate()).padStart(2, '0')}`;
                                if (sorted.includes(checkStr)) { s++; } 
                                else if (i === 0 && checkStr === today) { /* haven't studied today yet */ }
                                else { break; }
                                checkDate = new Date(checkDate.getTime() - 24 * 60 * 60 * 1000);
                            }
                            return s;
                        })() : 0,
                        isMe: docSnap.id === user?.uid,
                    };
                    results.push(entry);
                });

                // Assign ranks (already sorted by Firestore)
                results.forEach((r, i) => {
                    r.rank = i + 1;
                    if (r.isMe) foundMe = true;
                });

                // Only show top 10
                const top10 = results.slice(0, 10);

                // Find my rank if not in top 10
                if (user && !foundMe && optedIn) {
                    const meIdx = results.findIndex(r => r.uid === user.uid);
                    if (meIdx >= 0) {
                        setMyRank(results[meIdx]);
                    } else {
                        setMyRank({ uid: user.uid, displayName, totalXp: totalXp || 0, avatarId, streak: currentStudyStreak, rank: '?', isMe: true });
                    }
                } else {
                    setMyRank(null);
                }

                setLeaders(top10);
            } catch (e) {
                console.error('[Leaderboard] Error:', e);
            }
            setLoading(false);
        };

        fetchLeaders();
    }, [isOpen, optedIn, user, displayName, totalXp, avatarId, currentStudyStreak]);

    if (!isOpen) return null;

    const medalEmoji = (rank) => {
        if (rank === 1) return '🥇';
        if (rank === 2) return '🥈';
        if (rank === 3) return '🥉';
        return `${rank}.`;
    };

    // 100,000G total prize pool for top 10
    const REWARD_TIERS = {
        1: 30000, 2: 20000, 3: 15000, 4: 10000, 5: 7000,
        6: 5000, 7: 4000, 8: 3500, 9: 3000, 10: 2500
    };

    const rankBg = (rank, isMe) => {
        if (isMe) return 'linear-gradient(135deg, rgba(0,112,243,0.12), rgba(0,166,223,0.08))';
        if (rank === 1) return 'linear-gradient(135deg, rgba(255,215,0,0.12), rgba(255,165,0,0.06))';
        if (rank === 2) return 'linear-gradient(135deg, rgba(192,192,192,0.1), rgba(169,169,169,0.05))';
        if (rank === 3) return 'linear-gradient(135deg, rgba(205,127,50,0.1), rgba(184,115,51,0.05))';
        return 'var(--panel-bg)';
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="leaderboard-overlay"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 30 }}
                className="leaderboard-card"
                onClick={e => e.stopPropagation()}
            >
                <button onClick={onClose} style={{
                    position: 'absolute', top: '15px', right: '18px', background: 'transparent',
                    border: 'none', fontSize: '1.4em', cursor: 'pointer', color: 'var(--text-muted)'
                }}>✕</button>

                <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                    <div style={{ fontSize: '2.5em', marginBottom: '6px' }}>🏆</div>
                    <h2 style={{ fontSize: '1.5em', fontWeight: '900', color: 'var(--text-primary)', margin: 0 }}>
                        Weekly Leaderboard
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85em', fontWeight: '700', margin: '4px 0 0' }}>
                        Top learners by Lifetime XP
                    </p>
                    <div className="leaderboard-prize-pill" style={{ marginTop: '10px' }}>
                        <span style={{ fontSize: '1em' }}>💰</span>
                        <span style={{ fontWeight: '900', fontSize: '0.9em', color: '#FFD700' }}>100,000G</span>
                        <span style={{ fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: '700' }}>Top10に毎週配布</span>
                    </div>
                    {/* Countdown Timer */}
                    <div className="leaderboard-countdown">
                        <span style={{ fontSize: '1em' }}>⏳</span>
                        <span style={{ fontSize: '0.85em', fontWeight: '800', color: 'var(--text-secondary)', fontVariantNumeric: 'tabular-nums' }}>
                            次の集計まで: {countdown}
                        </span>
                    </div>
                </div>

                {/* Opt-in / Opt-out Toggle */}
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                    {optedIn ? (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                            <span style={{ fontSize: '0.85em', color: 'var(--success)', fontWeight: '800' }}>✅ 参加中</span>
                            <button onClick={handleOptOut} style={{
                                padding: '6px 16px', borderRadius: '12px', border: '1px solid var(--card-border)',
                                background: 'var(--panel-bg)', color: 'var(--text-muted)', fontWeight: '700',
                                fontSize: '0.8em', cursor: 'pointer'
                            }}>
                                退出する
                            </button>
                        </div>
                    ) : (
                        <div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9em', marginBottom: '12px', lineHeight: 1.5 }}>
                                ランキングに参加すると、あなたの名前とXPが他の学習者に表示されます。
                            </p>
                            <button onClick={handleOptIn} className="leaderboard-optin-btn">
                                🏆 ランキングに参加する
                            </button>
                        </div>
                    )}
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)', fontWeight: '800' }}>
                        Loading...
                    </div>
                ) : leaders.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '40px' }}>
                        <div style={{ fontSize: '3em', marginBottom: '12px' }}>🦅</div>
                        <p style={{ color: 'var(--text-muted)', fontWeight: '700', fontSize: '1em' }}>
                            まだ参加者がいません。
                        </p>
                        <p style={{ color: 'var(--text-muted)', fontWeight: '600', fontSize: '0.85em' }}>
                            最初のランカーになろう！
                        </p>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {leaders.map((entry) => {
                            const avatar = AVATAR_DB.find(a => a.id === entry.avatarId) || AVATAR_DB[0];
                            return (
                                <motion.div
                                    key={entry.uid}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: entry.rank * 0.04 }}
                                    className={`leaderboard-row ${entry.rank <= 3 ? `rank-${entry.rank}` : ''} ${entry.isMe ? 'rank-me' : ''}`}
                                    style={{ background: rankBg(entry.rank, entry.isMe) }}
                                >
                                    <span style={{
                                        fontSize: entry.rank <= 3 ? '1.5em' : '1em',
                                        fontWeight: '900', minWidth: '32px', textAlign: 'center',
                                        color: entry.rank <= 3 ? 'inherit' : 'var(--text-muted)',
                                    }}>
                                        {medalEmoji(entry.rank)}
                                    </span>
                                    <AvatarFrame emoji={avatar?.emoji} streak={entry.streak} size="1.8em" />
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{
                                            fontWeight: '800', fontSize: '0.95em',
                                            color: entry.isMe ? 'var(--primary)' : 'var(--text-primary)',
                                            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                                        }}>
                                            {entry.displayName} {entry.isMe && '(You)'}
                                        </div>
                                        {entry.streak > 0 && (
                                            <span style={{ fontSize: '0.75em', color: '#f39c12', fontWeight: '700' }}>
                                                🔥 {entry.streak}日連続
                                            </span>
                                        )}
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{
                                            fontWeight: '900', fontSize: '1em',
                                            color: entry.rank === 1 ? '#FFD700' : 'var(--text-secondary)',
                                            whiteSpace: 'nowrap',
                                        }}>
                                            {entry.totalXp?.toLocaleString()} <span style={{ fontSize: '0.7em', fontWeight: '700', color: 'var(--text-muted)' }}>XP</span>
                                        </div>
                                        {REWARD_TIERS[entry.rank] && (
                                            <div style={{ fontSize: '0.7em', fontWeight: '800', color: '#f39c12', marginTop: '2px' }}>
                                                🎁 +{REWARD_TIERS[entry.rank].toLocaleString()}G
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            );
                        })}

                        {/* My rank if not in top 10 */}
                        {myRank && (
                            <>
                                <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '1.2em', padding: '4px 0' }}>···</div>
                                <div className="leaderboard-row rank-me">
                                    <span style={{ fontSize: '1em', fontWeight: '900', minWidth: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>
                                        {myRank.rank}
                                    </span>
                                    <AvatarFrame emoji={(AVATAR_DB.find(a => a.id === myRank.avatarId) || AVATAR_DB[0])?.emoji} streak={myRank.streak} size="1.8em" />
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: '800', fontSize: '0.95em', color: 'var(--primary)' }}>
                                            {myRank.displayName} (You)
                                        </div>
                                    </div>
                                    <div style={{ fontWeight: '900', fontSize: '1em', color: 'var(--text-secondary)' }}>
                                        {myRank.totalXp?.toLocaleString()} <span style={{ fontSize: '0.7em', fontWeight: '700', color: 'var(--text-muted)' }}>XP</span>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                )}
            </motion.div>
        </motion.div>
    );
}
