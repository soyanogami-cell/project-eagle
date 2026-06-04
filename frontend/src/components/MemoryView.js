import React, { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { useNavigate } from 'react-router-dom';
import { getUiLang } from '../utils/i18n';
import { motion } from 'framer-motion';
import { COURSES } from '../coursesData';
import { kanjiMasterPool } from '../data/questions_n3_kanji_pool';
import ProgressBar from './ProgressBar';
import BabyEagle from './BabyEagle';

export default function MemoryView() {
    const { course, masteredWords, setCategory, isAdmin } = useContext(AppContext);
    const navigate = useNavigate();
    
    // UI Language handling
    const uiLang = getUiLang(course);
    
    const now = Date.now();
    const categories = COURSES[course]?.categories || {};
    
    const levelStats = Object.keys(categories)
        .filter(key => key !== 'all' && key !== 'mock' && !categories[key].isMockTest && (!categories[key].adminOnly || isAdmin))
        .map(key => {
            const cat = categories[key];
            const pool = cat.pool || [];
            
            let totalItems = pool.length || cat.totalItems || 0;
            let mastered = 0;
            let learning = 0;
            let needsReview = 0;
            let pendingMasteryCount = 0;
            
            const targetInterval = (cat.idPrefix && cat.idPrefix.includes('kanji')) || key.includes('kanji') ? 14 : 30;
            
            if (cat.targetTag) {
                // Determine full pool size for dynamically generated categories (Kanji)
                const fullPool = kanjiMasterPool.filter(k => k.tags && k.tags.includes(cat.targetTag));
                totalItems = fullPool.length;
                masteredWords.forEach(mw => {
                    if (mw.id && typeof mw.id === 'string' && mw.id.endsWith(cat.idSuffix)) {
                        // verify the base id exists in the full pool
                        const baseId = mw.id.replace(cat.idSuffix, '');
                        if (fullPool.some(k => k.id === baseId)) {
                            const nextReview = mw.nextReview || 0;
                            const interval = mw.interval || 0;
                            if (nextReview > now) {
                                if (interval >= targetInterval) mastered++;
                                else learning++;
                            } else {
                                needsReview++;
                            }
                        }
                    }
                });
            } else if (cat.idPrefix) {
                // Regular idPrefix matching
                masteredWords.forEach(mw => {
                    if (mw.id && typeof mw.id === 'string' && mw.id.startsWith(cat.idPrefix)) {
                        if (cat.excludeString && mw.id.includes(cat.excludeString)) return;
                        if (cat.requireString && !mw.id.includes(cat.requireString)) return;
                        const nextReview = mw.nextReview || 0;
                        const interval = mw.interval || 0;
                        
                        if (key.includes('listening') && interval >= 14 && interval < targetInterval) {
                            pendingMasteryCount++;
                        }
                        
                        if (nextReview > now) {
                            if (interval >= targetInterval) mastered++;
                            else learning++;
                        } else {
                            needsReview++;
                        }
                    }
                });
            } else {
                pool.forEach(q => {
                    const mw = masteredWords.find(w => w.id === q.id);
                    if (mw) {
                        const nextReview = mw.nextReview || 0;
                        const interval = mw.interval || 0;
                        
                        if (key.includes('listening') && interval >= 14 && interval < targetInterval) {
                            pendingMasteryCount++;
                        }

                        if (nextReview > now) {
                            if (interval >= targetInterval) mastered++;
                            else learning++;
                        } else {
                            needsReview++;
                        }
                    }
                });
            }
            
            const unlearned = totalItems - mastered - learning - needsReview;
            const progress = totalItems > 0 ? Math.round((mastered / totalItems) * 100) : 0;
            
            return {
                key,
                name: cat.name[uiLang] || cat.name.en,
                totalItems,
                mastered,
                learning,
                needsReview,
                unlearned,
                progress,
                isListening: key.includes('listening'),
                pendingMasteryCount
            };
        });
        
    const totalNeedsReview = levelStats.reduce((sum, ls) => sum + ls.needsReview, 0);
    const totalLearning = levelStats.reduce((sum, ls) => sum + ls.learning, 0);
    const totalUnlearned = levelStats.reduce((sum, ls) => sum + ls.unlearned, 0);

    // Calculate Targeted Weakness Drill specifically for the current course's items
    const courseItemIds = new Set();
    Object.keys(categories).filter(k => k !== 'all' && k !== 'mock' && !categories[k].isMockTest && (!categories[k].adminOnly || isAdmin)).forEach(k => {
        categories[k].pool?.forEach(q => courseItemIds.add(q.id));
    });
    
    // Idea 5: TOEIC Mix Drill Calculation
    const toeicDrillItems = course === 'toeic_reading' 
        ? masteredWords.filter(w => w.id && typeof w.id === 'string' && w.id.startsWith('toeic_') && ((w.last_weaknesses && w.last_weaknesses.length > 0) || w.interval < 30 || (w.nextReview && w.nextReview <= now)))
        : [];
    const toeicDrillCount = toeicDrillItems.length;
    const hasToeicDrillItems = toeicDrillCount > 0;

    const drillItems = masteredWords.filter(w => courseItemIds.has(w.id) && ((w.last_weaknesses && w.last_weaknesses.length > 0) || w.interval < 30));
    const drillCount = drillItems.length;
    const hasDrillItems = drillCount > 0;

    return (
        <motion.div initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} exit={{opacity: 0, y: -10}} transition={{ duration: 0.2 }} style={{ width: '100%', maxWidth: '900px', margin: '0 auto', paddingBottom: '50px' }}>
            <h2 style={{ fontSize: '2.5em', fontWeight: '900', color: 'var(--text-primary)', marginBottom: '10px', textAlign: 'center' }}>
                🧠 {uiLang === 'en' ? 'Memory Dashboard' : '記憶ダッシュボード'}
            </h2>
            <p style={{ fontSize: '1.2em', color: 'var(--text-muted)', fontWeight: '800', marginBottom: '40px', textAlign: 'center' }}>
                {uiLang === 'en' ? 'Track your long-term retention and review effectively.' : '長期記憶の定着度を確認し、効率よく復習しましょう。'}
            </p>

            {course === 'speaking' && hasDrillItems && (
                <div style={{ marginBottom: '40px' }}>
                    <button 
                        className="btn-base btn-danger pulse" 
                        style={{ width: '100%', padding: '25px', fontSize: '1.5em', borderRadius: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', fontWeight: '900', boxShadow: '0 8px 30px rgba(231, 76, 60, 0.4)' }}
                        onClick={() => {
                            setCategory('all');
                            navigate('/app/speaking?mode=drill');
                        }}
                    >
                        🎯 {uiLang === 'en' ? 'Targeted Weakness Drill' : '弱点集中特訓ドリル'}
                        <span style={{ fontSize: '0.7em', background: 'rgba(255,255,255,0.2)', padding: '5px 15px', borderRadius: '20px', marginLeft: '10px' }}>
                            {drillCount} items
                        </span>
                    </button>
                    <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '1.05em', marginTop: '15px', fontWeight: 'bold' }}>
                        {uiLang === 'en' ? 'Instant-play shadowing session focused strictly on your weak and unmastered phrases.' : '苦手なフレーズや要復習アイテムだけを超高速でシャドーイング特訓します。'}
                    </p>
                </div>
            )}

            {course === 'toeic_reading' && hasToeicDrillItems && (
                <div style={{ marginBottom: '40px' }}>
                    <button 
                        className="btn-base btn-danger pulse" 
                        style={{ width: '100%', padding: '25px', fontSize: '1.6em', borderRadius: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', fontWeight: '900', boxShadow: '0 8px 30px rgba(231, 76, 60, 0.4)' }}
                        onClick={() => {
                            navigate('/app', { state: { forceReview: true, reviewType: 'toeic_mix_drill' } });
                        }}
                    >
                        🎯 {uiLang === 'en' ? 'TOEIC Mix Review Drill' : 'TOEIC 弱点集中ドリル (Mix Review)'}
                        <span style={{ fontSize: '0.7em', background: 'rgba(255,255,255,0.2)', padding: '5px 15px', borderRadius: '20px', marginLeft: '10px' }}>
                            {toeicDrillCount} items
                        </span>
                    </button>
                    <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '1.05em', marginTop: '15px', fontWeight: 'bold' }}>
                        {uiLang === 'en' ? 'A fast-paced review mixing weak questions across all TOEIC levels and parts.' : '全レベル・全パートから復習が必要な問題だけをランダムに抽出して出題します。'}
                    </p>
                </div>
            )}

            {totalNeedsReview === 0 && totalLearning === 0 && totalUnlearned === 0 && levelStats.length > 0 ? (
                <motion.div initial={{scale: 0.9, opacity: 0}} animate={{scale: 1, opacity: 1}} transition={{type: 'spring'}} style={{ background: 'var(--card-bg)', padding: '50px', borderRadius: '40px', boxShadow: 'var(--shadow-lg)', textAlign: 'center', marginBottom: '40px', border: '4px solid #D4AF37' }}>
                    <h2 style={{ fontSize: '4em', margin: '0 0 10px 0' }}>👑</h2>
                    <h3 style={{ fontSize: '2em', color: '#D4AF37', fontWeight: '900', marginBottom: '15px' }}>
                        {uiLang === 'en' ? 'Course Mastered!' : '全コースマスター！'}
                    </h3>
                    <p style={{ fontSize: '1.2em', color: 'var(--text-muted)', fontWeight: '800', marginBottom: '30px' }}>
                        {uiLang === 'en' ? 'You have completely conquered this course! Incredible!' : 'このコースの全ての単語をマスターしました！究極の達成です！'}
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <BabyEagle companion={null} mood="happy" size="large" />
                    </div>
                </motion.div>
            ) : totalNeedsReview === 0 && levelStats.length > 0 ? (
                <motion.div initial={{scale: 0.9, opacity: 0}} animate={{scale: 1, opacity: 1}} transition={{type: 'spring'}} style={{ background: 'var(--card-bg)', padding: '30px', borderRadius: '30px', boxShadow: 'var(--shadow-md)', textAlign: 'center', marginBottom: '40px', border: '2px solid var(--success)' }}>
                    <h3 style={{ fontSize: '1.5em', color: 'var(--success)', fontWeight: '900', margin: '0 0 10px 0' }}>
                        🎉 {uiLang === 'en' ? 'No Reviews Due Today!' : '今日の復習ノルマ達成！'}
                    </h3>
                    <p style={{ fontSize: '1.1em', color: 'var(--text-muted)', fontWeight: '800', margin: 0 }}>
                        {uiLang === 'en' ? 'Your schedule is clear. Feel free to learn new words or train your memory!' : 'スケジュールは空です。新しい単語を学ぶか、記憶のトレーニングを進めましょう！'}
                    </p>
                </motion.div>
            ) : null}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '25px' }}>
                {levelStats.map(ls => (
                    <div key={ls.key} style={{ background: 'var(--card-bg)', padding: '30px', borderRadius: '30px', boxShadow: 'var(--shadow-md)', border: ls.needsReview > 0 ? '3px solid var(--warning)' : '2px solid var(--card-border)', display: 'flex', flexDirection: 'column' }}>
                        <h4 style={{ margin: '0 0 20px 0', fontSize: '1.4em', fontWeight: '900', color: 'var(--text-primary)' }}>{ls.name}</h4>
                        
                        <div style={{ marginBottom: '25px' }}>
                            <ProgressBar progress={ls.progress} mastered={ls.mastered} total={ls.totalItems} />
                        </div>
                        
                        <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', flexWrap: 'wrap', flexGrow: 1 }}>
                            <div style={{ flex: 1, background: 'var(--input-bg)', padding: '15px', borderRadius: '20px', textAlign: 'center', boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.05)' }}>
                                <div style={{ fontSize: '1.8em', marginBottom: '8px' }}>{course === 'speaking' ? '🗣️' : '🥇'}</div>
                                <div style={{ fontSize: '0.85em', color: 'var(--text-muted)', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px' }}>{course === 'speaking' ? 'Fluency' : 'Mastered'}</div>
                                <div style={{ fontSize: '1.4em', color: 'var(--success)', fontWeight: '900', marginTop: '5px' }}>{ls.mastered}</div>
                            </div>
                            <div style={{ flex: 1, background: 'var(--input-bg)', padding: '15px', borderRadius: '20px', textAlign: 'center', boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.05)' }}>
                                <div style={{ fontSize: '1.8em', marginBottom: '8px' }}>{course === 'speaking' ? '🎙️' : '🧠'}</div>
                                <div style={{ fontSize: '0.85em', color: 'var(--text-muted)', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px' }}>{course === 'speaking' ? 'Recorded' : 'Learning'}</div>
                                <div style={{ fontSize: '1.4em', color: 'var(--primary)', fontWeight: '900', marginTop: '5px' }}>{ls.learning}</div>
                            </div>
                            <div style={{ flex: 1, background: 'var(--input-bg)', padding: '15px', borderRadius: '20px', textAlign: 'center', boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.05)', border: ls.needsReview > 0 ? '2px solid var(--warning)' : 'none' }}>
                                <div style={{ fontSize: '1.8em', marginBottom: '8px' }}>{course === 'speaking' ? '🔄' : '⚠️'}</div>
                                <div style={{ fontSize: '0.85em', color: 'var(--text-muted)', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px' }}>{course === 'speaking' ? 'Needs Polish' : 'Review'}</div>
                                <div style={{ fontSize: '1.4em', color: ls.needsReview > 0 ? 'var(--danger)' : 'var(--text-secondary)', fontWeight: '900', marginTop: '5px' }}>{ls.needsReview}</div>
                            </div>
                        </div>

                        {ls.needsReview > 0 ? (
                            <button 
                                className="btn-base btn-danger pulse" 
                                style={{ width: '100%', padding: '20px', fontSize: '1.3em', borderRadius: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', fontWeight: '900', marginTop: 'auto' }}
                                onClick={() => {
                                    setCategory(ls.key);
                                    if(course === 'speaking') navigate('/app/speaking');
                                    else navigate('/app', { state: { forceReview: true, reviewType: 'needsReview' } });
                                }}
                            >
                                🔥 {uiLang === 'en' ? 'Review Now' : 'いますぐ復習'}
                            </button>
                        ) : ls.unlearned > 0 ? (
                            <button 
                                className="btn-base btn-primary" 
                                style={{ width: '100%', padding: '20px', fontSize: '1.3em', borderRadius: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', fontWeight: '900', marginTop: 'auto' }}
                                onClick={() => {
                                    setCategory(ls.key);
                                    if(course === 'speaking') navigate('/app/speaking');
                                    else navigate('/app', { state: { forceReview: true, reviewType: 'unlearned' } });
                                }}
                            >
                                ✨ {uiLang === 'en' ? 'Learn New Words' : '新しい単語を学ぶ'}
                            </button>
                        ) : ls.learning > 0 ? (
                            <button 
                                className="btn-base btn-success" 
                                style={{ width: '100%', padding: '20px', fontSize: '1.3em', borderRadius: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', fontWeight: '900', marginTop: 'auto' }}
                                onClick={() => {
                                    setCategory(ls.key);
                                    if(course === 'speaking') navigate('/app/speaking');
                                    else navigate('/app', { state: { forceReview: true, reviewType: 'learning' } });
                                }}
                            >
                                🧠 {uiLang === 'en' ? 'Train Learning Items' : '定着トレーニング'}
                            </button>
                        ) : ls.isListening ? (
                            <button 
                                className="btn-base pulse" 
                                style={{ width: '100%', padding: '20px', fontSize: '1.2em', borderRadius: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', fontWeight: '900', marginTop: 'auto', background: 'linear-gradient(135deg, #FF416C, #FF4B2B)', color: '#fff', boxShadow: '0 8px 20px rgba(255, 65, 108, 0.4)', border: 'none' }}
                                onClick={() => {
                                    setCategory(ls.key);
                                    navigate('/app', { state: { forceReview: true, reviewType: 'speedrun' } });
                                }}
                            >
                                🔥 {uiLang === 'en' ? '1.25x Limit Break (Gold Rush)' : '1.25x Limit Break (Gold Rush)'}
                            </button>
                        ) : (
                            <button 
                                className="btn-base" 
                                disabled 
                                style={{ width: '100%', padding: '20px', fontSize: '1.3em', borderRadius: '20px', background: 'var(--input-bg)', color: 'var(--text-muted)', border: '2px dashed var(--gray)', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', fontWeight: '900', marginTop: 'auto' }}
                            >
                                👑 {uiLang === 'en' ? '100% Mastered!' : '完全マスター！'}
                            </button>
                        )}

                        {ls.isListening && ls.pendingMasteryCount > 0 && (
                            <button 
                                className="btn-base pulse" 
                                style={{ width: '100%', padding: '20px', fontSize: '1.2em', borderRadius: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', fontWeight: '900', marginTop: '15px', background: 'linear-gradient(135deg, #00C9FF, #92FE9D)', color: '#002244', boxShadow: '0 8px 20px rgba(0,201,255,0.4)', border: 'none' }}
                                onClick={() => {
                                    setCategory(ls.key);
                                    navigate('/app', { state: { forceReview: true, reviewType: 'listeningChallenge' } });
                                }}
                            >
                                ⚡️ {uiLang === 'en' ? 'Mastery Challenge' : '殿堂入り昇格チャレンジ'} ({ls.pendingMasteryCount})
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </motion.div>
    );
}
