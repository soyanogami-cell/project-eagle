import React, { useContext, useState } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../contexts/AppContext';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import CoinIcon from './CoinIcon';

const LOGIN_REWARDS = [10, 10, 15, 15, 20, 20, 100, 25, 25, 30, 30, 35, 35, 300, 40, 40, 45, 45, 50, 50, 500, 55, 55, 60, 60, 65, 65, 1000];

export default function LoginCalendar({ uiLang }) {
    const { studyDates, coins, setCoins, user, getLocalYMD, userTimeZone } = useContext(AppContext);
    const [claimedToday, setClaimedToday] = useState(false);

    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = getLocalYMD ? getLocalYMD(userTimeZone) : now.toISOString().split('T')[0];

    const monthDates = Array.from({ length: daysInMonth }, (_, i) => {
        const d = new Date(year, month, i + 1);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    });

    const studiedSet = new Set(studyDates || []);
    const todayStudied = studiedSet.has(today);

    // Count consecutive days this month for reward tier
    let streak = 0;
    for (let i = 0; i < monthDates.length; i++) {
        if (studiedSet.has(monthDates[i])) streak++;
        else if (monthDates[i] < today) streak = 0;
        else break;
    }
    const rewardIndex = Math.min(streak, LOGIN_REWARDS.length - 1);

    const monthNames = uiLang === 'en'
        ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        : ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];

    return (
        <div style={{ marginBottom: '30px', padding: '25px', borderRadius: '24px', background: 'var(--panel-bg)', border: '2px solid var(--card-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '900', color: 'var(--text-primary)' }}>
                    📅 {monthNames[month]} {uiLang === 'en' ? 'Login Calendar' : 'ログインカレンダー'}
                </h3>
                <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)' }}>
                    🔥 {streak}{uiLang === 'en' ? ' days' : '日'}
                </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '15px' }}>
                {['月', '火', '水', '木', '金', '土', '日'].map(d => (
                    <div key={d} style={{ textAlign: 'center', fontSize: '0.7rem', fontWeight: '700', color: 'var(--text-muted)', padding: '2px' }}>{d}</div>
                ))}

                {/* Offset for first day of month */}
                {Array.from({ length: (new Date(year, month, 1).getDay() + 6) % 7 }, (_, i) => (
                    <div key={`empty-${i}`} />
                ))}

                {monthDates.map((date, i) => {
                    const studied = studiedSet.has(date);
                    const isToday = date === today;
                    const isFuture = date > today;

                    return (
                        <div key={date} style={{
                            textAlign: 'center', padding: '6px 2px', borderRadius: '10px', fontSize: '0.8rem', fontWeight: '800',
                            background: isToday ? 'linear-gradient(135deg, var(--primary), #9b59b6)' : studied ? 'rgba(46,204,113,0.15)' : 'transparent',
                            color: isToday ? '#fff' : studied ? '#2ecc71' : isFuture ? 'var(--card-border)' : 'var(--text-muted)',
                            border: isToday ? 'none' : studied ? '1px solid rgba(46,204,113,0.3)' : '1px solid transparent',
                            position: 'relative',
                        }}>
                            {i + 1}
                            {studied && <div style={{ position: 'absolute', top: '-2px', right: '-2px', fontSize: '0.6rem' }}>✅</div>}
                        </div>
                    );
                })}
            </div>

            {/* Today's reward */}
            {todayStudied && !claimedToday && (
                <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} style={{ textAlign: 'center' }}>
                    <p style={{ margin: '0 0 8px', fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-secondary)' }}>
                        🎁 {uiLang === 'en' ? `Day ${streak} reward:` : `${streak}日目の報酬:`}
                    </p>
                    <button
                        onClick={() => {
                            const reward = LOGIN_REWARDS[rewardIndex];
                            const nc = (coins || 0) + reward;
                            setCoins(nc);
                            if (user) setDoc(doc(db, "users", user.uid), { coins: nc, lastCalendarClaim: today }, { merge: true });
                            setClaimedToday(true);
                        }}
                        style={{
                            padding: '10px 25px', borderRadius: '16px', border: 'none',
                            background: 'linear-gradient(135deg, #f39c12, #e67e22)', color: '#fff',
                            fontWeight: '900', fontSize: '1rem', cursor: 'pointer',
                            boxShadow: '0 4px 15px rgba(243,156,18,0.3)',
                            display: 'inline-flex', alignItems: 'center', gap: '8px'
                        }}
                    >
                        +{LOGIN_REWARDS[rewardIndex]}G を受け取る <CoinIcon size={18} />
                    </button>
                </motion.div>
            )}
            {claimedToday && (
                <p style={{ textAlign: 'center', margin: 0, fontSize: '0.9rem', fontWeight: '800', color: '#2ecc71' }}>
                    ✅ {uiLang === 'en' ? "Today's reward claimed!" : '本日の報酬を受け取りました！'}
                </p>
            )}
            {!todayStudied && (
                <p style={{ textAlign: 'center', margin: 0, fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-muted)' }}>
                    📝 {uiLang === 'en' ? 'Complete a session to claim today\'s reward!' : '1セッション完了で報酬をGET！'}
                </p>
            )}
        </div>
    );
}
