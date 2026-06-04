import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { getUiLang } from '../utils/i18n';
import { AppContext } from '../contexts/AppContext';
import { COURSES } from '../coursesData';
import confetti from 'canvas-confetti';

import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { convertToHiragana } from '../utils/textUtils';
import { playCorrectSound, playClearSound } from '../utils/audio';
import BabyEagle from './BabyEagle';

const TOTAL_QUESTIONS = 10;

export default function KanjiReadingView() {
    const { course, setCategory, user, xp, setXp, totalXp, setTotalXp, dailyXp, setDailyXp, equippedCompanion, equippedAccessories, isPremium } = useContext(AppContext);
    const navigate = useNavigate();
    const uiLang = getUiLang(course);

    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [inputValue, setInputValue] = useState('');
    const [isCorrect, setIsCorrect] = useState(null);
    const [showExplanation, setShowExplanation] = useState(false);
    const [score, setScore] = useState(0);
    const [isCompleted, setIsCompleted] = useState(false);
    
    // Store user answers so we can navigate back without re-answering
    const [history, setHistory] = useState([]);

    useEffect(() => {
        setCategory('kanji_reading');
    }, [setCategory]);

    // Initialize 10 random questions on mount
    useEffect(() => {
        let kanjiData = [];
        const baseCat = COURSES[course]?.categories?.kanji || COURSES[course]?.categories?.kanji_daily;
        if (baseCat) kanjiData = baseCat.generatePool ? baseCat.generatePool() : (baseCat.pool || []);
        if (kanjiData.length === 0) return;

        // Create a shuffled copy of the full dataset
        const shuffledAll = [...kanjiData].sort(() => 0.5 - Math.random());
        // Pick the top N questions
        const selected = shuffledAll.slice(0, TOTAL_QUESTIONS).map(q => {
            // Extract the correct hiragana reading
            const correctHiragana = Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana;

            return {
                ...q,
                correctHiragana
            };
        });

        setQuestions(selected);
    }, [course]);

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (showExplanation || isCompleted || !inputValue.trim() || history[currentIndex]) return; 
        
        const currentQ = questions[currentIndex];
        
        // Treat input matching correct hiragana as success
        const correct = inputValue === currentQ.correctHiragana;
        
        const newHistory = [...history];
        newHistory[currentIndex] = { inputValue, isCorrect: correct };
        setHistory(newHistory);

        setIsCorrect(correct);
        setShowExplanation(true);
        if (correct) {
            setScore(s => s + 1);
            playCorrectSound(score);
            confetti({ particleCount: 150, spread: 80 });
        }
    };

    const handleInputChange = (e) => {
        // Auto-convert typing to Hiragana
        const converted = convertToHiragana(e.target.value);
        setInputValue(converted);
    };

    const handleNext = () => {
        if (currentIndex < TOTAL_QUESTIONS - 1) {
            const nextIndex = currentIndex + 1;
            setCurrentIndex(nextIndex);
            
            // If we have history for the NEXT question (user went back then forward)
            if (history[nextIndex]) {
                setInputValue(history[nextIndex].inputValue);
                setIsCorrect(history[nextIndex].isCorrect);
                setShowExplanation(true);
            } else {
                setInputValue('');
                setIsCorrect(null);
                setShowExplanation(false);
            }
        } else {
            setIsCompleted(true);
            playClearSound();
            confetti({ particleCount: 200, spread: 100, origin: { y: 0.3 } });
            
            if (user && score > 0) {
                const earned = score;
                const newXp = (xp || 0) + earned;
                const newTotalXp = (totalXp || 0) + earned;
                const newDailyXp = (dailyXp || 0) + earned;
                setXp(newXp);
                setTotalXp(newTotalXp);
                setDailyXp(newDailyXp);
                
                setDoc(doc(db, "users", user.uid), {
                    xp: newXp,
                    totalXp: newTotalXp,
                    dailyXp: newDailyXp
                }, { merge: true }).catch(err => console.error("KanjiReading XP Save Error:", err));
            }
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            const prevIndex = currentIndex - 1;
            setCurrentIndex(prevIndex);
            
            if (history[prevIndex]) {
                setInputValue(history[prevIndex].inputValue);
                setIsCorrect(history[prevIndex].isCorrect);
                setShowExplanation(true);
            }
        }
    };

    const handlePlayAgain = () => {
        setIsCompleted(false);
        setCurrentIndex(0);
        setScore(0);
        setHistory([]);
        setInputValue('');
        setIsCorrect(null);
        setShowExplanation(false);
        
        let kanjiData = [];
        const baseCat = COURSES[course]?.categories?.kanji || COURSES[course]?.categories?.kanji_daily;
        if (baseCat) {
            kanjiData = baseCat.generatePool ? baseCat.generatePool() : (baseCat.pool || []);
        }
        if (kanjiData.length > 0) {
            const shuffledAll = [...kanjiData].sort(() => 0.5 - Math.random());
            const selected = shuffledAll.slice(0, TOTAL_QUESTIONS).map(q => ({
                ...q,
                correctHiragana: Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana
            }));
            setQuestions(selected);
        }
    };

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Enter' && showExplanation) {
                e.preventDefault();
                handleNext();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [showExplanation, currentIndex, history]);

    if (questions.length === 0) {
        return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>;
    }

    if (isCompleted) {
        return (
            <motion.div initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} style={{ width: '100%', maxWidth: '650px', margin: '0 auto', background: 'var(--card-bg)', padding: '50px', borderRadius: '40px', boxShadow: 'var(--shadow-lg)', textAlign: 'center' }}>
                <h2 style={{ fontSize: '4em', margin: '0 0 10px 0' }}>{score >= 8 ? '🎉' : '👏'}</h2>
                <h2 style={{ fontSize: '2.5em', color: 'var(--text-primary)', fontWeight: '900', marginBottom: '20px' }}>
                    {uiLang === 'en' ? 'Quiz Completed!' : 'テスト完了！'}
                </h2>
                <div style={{ background: 'var(--panel-bg)', padding: '30px', borderRadius: '25px', marginBottom: '30px', border: '3px solid var(--primary)' }}>
                    <p style={{ fontSize: '1.5em', margin: 0, fontWeight: '800', color: 'var(--text-secondary)' }}>
                        {uiLang === 'en' ? 'Your Score' : 'あなたのスコア'}:
                    </p>
                    <p style={{ fontSize: '4em', margin: '10px 0 0 0', fontWeight: '900', color: 'var(--primary)' }}>
                        {score} / {TOTAL_QUESTIONS}
                    </p>
                    {score > 0 && (
                        <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.5, type: 'spring' }}>
                            <p style={{ fontSize: '1.8em', margin: '20px 0 0 0', fontWeight: '900', color: '#f1c40f', textShadow: '0 2px 10px rgba(241,196,15,0.4)' }}>
                                🎉 +{score} Memory!
                            </p>
                        </motion.div>
                    )}
                </div>

                <div style={{ textAlign: 'left', marginBottom: '30px' }}>
                    <h3 style={{ color: 'var(--text-primary)', marginBottom: '15px' }}>{uiLang === 'en' ? 'Review' : '復習'}</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {questions.map((q, idx) => {
                            const userAnswer = history[idx] ? history[idx].inputValue : '-';
                            const isAnsCorrect = history[idx] ? history[idx].isCorrect : false;
                            const displayK = Array.isArray(q.kanji) ? q.kanji[0] : q.kanji;
                            const meaning = Array.isArray(q.english) ? q.english.join(', ') : q.english;
                            return (
                                <div key={idx} style={{ background: 'var(--panel-bg)', padding: '15px', borderRadius: '15px', borderLeft: `5px solid ${isAnsCorrect ? 'var(--success)' : 'var(--danger)'}` }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                        <span style={{ fontSize: '1.2em', fontWeight: '900', color: 'var(--text-primary)' }}>{displayK}</span>
                                        <span style={{ color: 'var(--text-muted)' }}>{meaning}</span>
                                    </div>
                                    <div style={{ display: 'flex', gap: '20px', fontSize: '0.95em' }}>
                                        <div style={{ color: isAnsCorrect ? 'var(--success)' : 'var(--danger)' }}>
                                            <strong>{uiLang === 'en' ? 'Your Answer' : 'あなたの回答'}:</strong> {userAnswer}
                                        </div>
                                        {!isAnsCorrect && (
                                            <div style={{ color: 'var(--success)' }}>
                                                <strong>{uiLang === 'en' ? 'Correct' : '正解'}:</strong> {q.correctHiragana}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {course && course.startsWith('jlpt') && !isPremium && (
                    <>
                        <div style={{ background: 'var(--panel-bg)', border: '2px solid #FF9900', borderRadius: '20px', padding: '20px', marginTop: '10px', boxShadow: '0 4px 15px rgba(255,153,0,0.2)' }}>
                            <p style={{ fontSize: '0.8em', color: 'var(--text-muted)', fontWeight: 'bold', margin: '0 0 10px 0', textAlign: 'left' }}>Sponsored [PR]</p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
                                <div style={{ fontSize: '3em' }}>🎧</div>
                                <div style={{ flex: 1, textAlign: 'left', minWidth: '150px' }}>
                                    <h4 style={{ margin: 0, fontSize: '1.2em', color: 'var(--text-primary)', fontWeight: '900' }}>Train Your Japanese Ear</h4>
                                    <p style={{ margin: '5px 0 0 0', fontSize: '0.9em', color: 'var(--text-secondary)', fontWeight: 'bold' }}>Master spoken Japanese with Audible during your commute!</p>
                                </div>
                                <a 
                                    href="https://amzn.to/4uZ1rS8"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-base pulse" 
                                    style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', background: '#FF9900', color: '#fff', fontWeight: '900', padding: '12px 20px', borderRadius: '15px', border: 'none', boxShadow: '0 4px 10px rgba(255,153,0,0.4)', minWidth: '120px' }}
                                >
                                    Try Audible
                                </a>
                            </div>
                        </div>
                        <div style={{ fontSize: '0.65em', color: 'var(--text-muted)', textAlign: 'center', marginTop: '8px', marginBottom: '15px', letterSpacing: '0.3px', opacity: 0.8 }}>
                            As an Amazon Associate, Soya Project Eagle earns from qualifying purchases.
                        </div>
                    </>
                )}

                <button 
                    className="btn-base btn-success pulse" 
                    onClick={handlePlayAgain}
                    style={{ padding: '20px 40px', fontSize: '1.4em', borderRadius: '30px', fontWeight: '900', width: '100%', marginBottom: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
                >
                    🚀 {uiLang === 'en' ? 'Next Lesson' : 'もう一度テストする'}
                </button>

                <button className="btn-base btn-primary" onClick={() => navigate('/app/dashboard')} style={{ padding: '20px 40px', fontSize: '1.3em', borderRadius: '30px', fontWeight: '900', width: '100%' }}>
                    {uiLang === 'en' ? 'Back to Dashboard' : 'ダッシュボードへ戻る'}
                </button>
            </motion.div>
        );
    }

    const currentQ = questions[currentIndex];
    const displayKanji = Array.isArray(currentQ.kanji) ? currentQ.kanji[0] : currentQ.kanji;
    const englishMeaning = Array.isArray(currentQ.english) ? currentQ.english.join(', ') : currentQ.english;

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} 
            style={{ width: '100%', maxWidth: '650px', margin: '0 auto', background: 'var(--card-bg)', padding: '40px', borderRadius: '40px', boxShadow: 'var(--shadow-lg)' }}>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
                <div style={{ width: '100%', flexGrow: 1, height: '20px', backgroundColor: 'var(--card-border, #e0e0e0)', borderRadius: '10px', overflow: 'hidden', boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.1)' }}><div style={{ width: `${Math.min(((currentIndex) / TOTAL_QUESTIONS) * 100, 100)}%`, height: '100%', background: 'linear-gradient(90deg, var(--primary, #3498db), #9b59b6)', borderRadius: '10px', transition: 'width 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)' }}></div></div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginBottom: '10px' }}>
                {currentIndex > 0 && (
                    <button onClick={handlePrev} className="btn-base btn-outline" style={{ padding: '6px 12px', borderRadius: '12px', fontWeight: '800', fontSize: '0.85em' }}>
                        {uiLang === 'en' ? 'Previous' : '前へ'}
                    </button>
                )}
            </div>

            <div style={{ textAlign: 'center', marginBottom: '40px', padding: '30px 0', borderBottom: '2px solid var(--panel-bg)'}}>
                <p style={{ fontSize: '1.2em', color: 'var(--text-muted)', fontWeight: 'bold', marginBottom: '15px' }}>
                    {uiLang === 'en' ? 'Type the correct reading for:' : '正しい読み方を選んでください：'}
                </p>
                <h2 style={{ fontSize: '5.5em', color: 'var(--text-primary)', fontWeight: '900', margin: '0', letterSpacing: '5px' }}>
                    {displayKanji}
                </h2>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '-15px', zIndex: 10, position: 'relative' }}>
                <BabyEagle 
                    companion={equippedCompanion || 'baby'} 
                    equippedAccessories={equippedAccessories || {}}
                    mood={showExplanation ? (isCorrect ? 'happy' : 'sad') : 'idle'} 
                    size="small" 
                    style={{ width: '80px', height: '80px', filter: 'drop-shadow(0px 5px 10px rgba(0,0,0,0.15))' }}
                />
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '30px', alignItems: 'center' }}>
                <input 
                    type="text" 
                    value={inputValue}
                    onChange={handleInputChange}
                    placeholder={uiLang === 'en' ? "Type in hiragana" : "ひらがなで入力"}
                    readOnly={showExplanation}
                    autoFocus
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    spellCheck="false"
                    style={{
                        padding: '20px 25px', 
                        fontSize: '1.8em', 
                        fontWeight: '900', 
                        borderRadius: '20px',
                        background: showExplanation ? (isCorrect ? 'var(--success)' : 'var(--danger)') : 'var(--input-bg)',
                        color: showExplanation ? '#fff' : 'var(--text-primary)',
                        border: `3px solid ${showExplanation ? (isCorrect ? 'var(--success)' : 'var(--danger)') : 'var(--card-border)'}`,
                        textAlign: 'center',
                        transition: 'all 0.2s',
                        width: '100%',
                        maxWidth: '500px',
                        outline: 'none'
                    }}
                />
                
                {!showExplanation && (
                    <button type="submit" className="btn-base btn-primary" style={{ padding: '15px 40px', fontSize: '1.4em', borderRadius: '30px', fontWeight: '900', marginTop: '10px' }}>
                        {uiLang === 'en' ? 'Check Answer' : 'こたえあわせ'}
                    </button>
                )}
            </form>

            <AnimatePresence>
                {showExplanation && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }} 
                        animate={{ opacity: 1, height: 'auto' }} 
                        exit={{ opacity: 0, height: 0 }}
                        style={{ overflow: 'hidden' }}
                    >
                        <div style={{ background: 'var(--panel-bg)', padding: '20px', borderRadius: '20px', marginTop: '10px', marginBottom: '25px', borderLeft: '5px solid var(--primary)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <p style={{ margin: 0, fontSize: '1.2em', color: 'var(--text-secondary)', fontWeight: '800' }}>
                                <span style={{marginRight: '10px'}}>✅</span>{uiLang === 'en' ? 'Correct Reading' : '正しい読み'}: <span style={{ color: 'var(--success)', fontWeight: '900' }}>{currentQ.correctHiragana}</span>
                            </p>
                            <p style={{ margin: 0, fontSize: '1.2em', color: 'var(--text-secondary)', fontWeight: '800' }}>
                                <span style={{marginRight: '10px'}}>💡</span>{uiLang === 'en' ? 'Meaning' : '意味'}: <span style={{ color: 'var(--primary)', fontWeight: '900' }}>{englishMeaning}</span>
                            </p>
                            {currentQ.exampleSentence && (
                                <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '2px dashed var(--card-border)' }}>
                                    <p style={{ margin: '0 0 5px 0', fontSize: '1.1em', color: 'var(--text-primary)', fontWeight: '900' }}>
                                        <span style={{marginRight: '10px'}}>📖</span>{uiLang === 'en' ? 'Example' : '例文'}:
                                    </p>
                                    <p style={{ margin: '0 0 5px 0', fontSize: '1.1em', color: 'var(--text-primary)', fontWeight: '800' }}>{currentQ.exampleSentence}</p>
                                    {currentQ.exampleTranslation && <p style={{ margin: 0, fontSize: '1em', color: 'var(--text-muted)' }}>{currentQ.exampleTranslation}</p>}
                                </div>
                            )}
                        </div>
                        
                        {history[currentIndex] ? (
                            <button className="btn-base btn-dark" onClick={handleNext} style={{ width: '100%', padding: '20px', fontSize: '1.3em', borderRadius: '25px' }}>
                                {currentIndex < TOTAL_QUESTIONS - 1 ? (uiLang === 'en' ? 'Next Question (Enter) →' : '次の問題へ (Enter) →') : (uiLang === 'en' ? 'View Results (Enter) →' : '結果を見る (Enter) →')}
                            </button>
                        ) : (
                            <button className="btn-base btn-dark" onClick={handleNext} style={{ width: '100%', padding: '20px', fontSize: '1.3em', borderRadius: '25px' }}>
                                {currentIndex < TOTAL_QUESTIONS - 1 ? (uiLang === 'en' ? 'Next Question →' : '次の問題へ →') : (uiLang === 'en' ? 'View Results →' : '結果を見る →')}
                            </button>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

        </motion.div>
    );
}
