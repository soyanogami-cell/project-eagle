import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function InteractiveDemoQuiz({ questions, uiLang = 'ja', color = '#3498db' }) {
    const navigate = useNavigate();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [isCorrect, setIsCorrect] = useState(null);
    const [showExplanation, setShowExplanation] = useState(false);
    const [isFinished, setIsFinished] = useState(false);
    const [score, setScore] = useState(0);

    if (!questions || questions.length === 0) return null;

    const currentQ = questions[currentIndex];

    const handleSelect = (choice) => {
        if (selectedAnswer !== null) return; // Prevent double click
        setSelectedAnswer(choice);
        const correct = currentQ.answers ? currentQ.answers.includes(choice) : (choice === currentQ.answer);
        setIsCorrect(correct);
        setShowExplanation(true);
        if (correct) setScore(s => s + 1);
    };

    const handleNext = () => {
        if (currentIndex + 1 < questions.length) {
            setCurrentIndex(i => i + 1);
            setSelectedAnswer(null);
            setIsCorrect(null);
            setShowExplanation(false);
        } else {
            setIsFinished(true);
        }
    };

    if (isFinished) {
        const hasReferral = localStorage.getItem('eagle_ref') !== null;
        
        return (
            <div style={{ background: `linear-gradient(135deg, ${color}15, ${color}08)`, border: `1px solid ${color}30`, borderRadius: '24px', padding: '40px 20px', textAlign: 'center', margin: '40px 0', position: 'relative', overflow: 'hidden' }}>
                {/* Decorative background pulse for referral */}
                {hasReferral && (
                    <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', background: 'radial-gradient(circle, rgba(241,196,15,0.15) 0%, transparent 70%)', borderRadius: '50%' }}></div>
                )}

                <div style={{ fontSize: '4rem', marginBottom: '15px' }}>{score === questions.length ? '🏆' : '👏'}</div>
                <h3 style={{ fontSize: '1.8rem', fontWeight: '900', marginBottom: '10px' }}>
                    {uiLang === 'en' ? 'Demo Completed!' : 'お疲れ様でした！'}
                </h3>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '25px', fontWeight: '800' }}>
                    {uiLang === 'en' 
                        ? `You scored ${score} out of ${questions.length}.` 
                        : `${questions.length}問中 ${score}問 正解しました。`}
                </p>

                {/* Highly attractive referral badge */}
                {hasReferral && (
                    <div style={{ 
                        margin: '0 auto 25px auto',
                        maxWidth: '350px',
                        background: 'linear-gradient(135deg, #f1c40f 0%, #f39c12 100%)',
                        color: '#111',
                        padding: '14px 20px',
                        borderRadius: '20px',
                        fontWeight: '900',
                        fontSize: '0.95rem',
                        boxShadow: '0 8px 20px rgba(241,196,15,0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        border: '1px solid rgba(255,255,255,0.3)'
                    }}>
                        <span>🎁</span>
                        <span>
                            {uiLang === 'en' 
                                ? 'Referral Active: +50G Coins Secured!' 
                                : '招待特典適用中：登録時に+50G確定！'}
                        </span>
                    </div>
                )}

                <p style={{ color: 'var(--text-muted)', marginBottom: '30px', fontSize: '1rem', lineHeight: 1.6, maxWidth: '500px', margin: '0 auto 30px' }}>
                    {hasReferral ? (
                        uiLang === 'en'
                            ? 'Create a free account now to claim your 50G bonus! Gain access to 10,000+ personalized questions, AI speech tools, and your Eagle companion.'
                            : '今すぐ無料登録して50Gボーナスを受け取ろう！1万問以上のAI学習、スピーキング、可愛いイーグルのお供があなたを待っています。'
                    ) : (
                        uiLang === 'en' 
                            ? 'Unlock 10,000+ AI-powered questions, spaced repetition, and listening practice on the main app.' 
                            : '本番アプリでは、AIによる弱点分析・1万問以上の問題・ネイティブ音声が利用できます！'
                    )}
                </p>
                <button 
                    onClick={() => navigate('/app')} 
                    className="btn-scale" 
                    style={{ 
                        background: hasReferral 
                            ? 'linear-gradient(135deg, #f39c12, #e67e22)' 
                            : `linear-gradient(135deg, ${color}, ${color}cc)`, 
                        color: '#fff', 
                        border: 'none', 
                        padding: '18px 45px', 
                        borderRadius: '30px', 
                        fontWeight: '900', 
                        fontSize: '1.25rem', 
                        cursor: 'pointer', 
                        boxShadow: hasReferral 
                            ? '0 8px 25px rgba(243,156,18,0.5)' 
                            : `0 8px 25px ${color}50`,
                        transition: 'transform 0.2s, box-shadow 0.2s'
                    }}
                >
                    {hasReferral 
                        ? (uiLang === 'en' ? 'Claim +50G & Start Free →' : '🎁 特典を受け取って本格学習を始める →')
                        : (uiLang === 'en' ? 'Start Free Practice →' : '無料で本格学習を始める →')}
                </button>
            </div>
        );
    }

    return (
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '30px', margin: '40px 0', boxShadow: 'var(--shadow-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{ fontWeight: '800', color: color, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    {uiLang === 'en' ? 'Mini Demo Quiz' : '無料ミニテスト'}
                </div>
                <div style={{ background: 'var(--bg-color)', padding: '5px 12px', borderRadius: '12px', fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-secondary)' }}>
                    {currentIndex + 1} / {questions.length}
                </div>
            </div>

            <h4 style={{ fontSize: '1.3rem', fontWeight: '800', marginBottom: '25px', lineHeight: 1.6 }}>
                {currentQ.display || currentQ.question}
            </h4>
            {currentQ.english && (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '20px', fontStyle: 'italic' }}>
                    {currentQ.english}
                </p>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '25px' }}>
                {currentQ.choices.map((choice, idx) => {
                    let btnBg = 'var(--bg-color)';
                    let btnBorder = '1px solid var(--card-border)';
                    let btnColor = 'var(--text-primary)';
                    
                    const isSelected = selectedAnswer === choice;
                    const isActualCorrect = currentQ.answers ? currentQ.answers.includes(choice) : (choice === currentQ.answer);

                    if (showExplanation) {
                        if (isActualCorrect) {
                            btnBg = 'rgba(46, 204, 113, 0.1)';
                            btnBorder = '2px solid #2ecc71';
                        } else if (isSelected && !isActualCorrect) {
                            btnBg = 'rgba(231, 76, 60, 0.1)';
                            btnBorder = '2px solid #e74c3c';
                        }
                    } else if (isSelected) {
                        btnBg = `${color}20`;
                        btnBorder = `2px solid ${color}`;
                    }

                    return (
                        <button 
                            key={idx}
                            onClick={() => handleSelect(choice)}
                            disabled={selectedAnswer !== null}
                            style={{ 
                                padding: '16px', background: btnBg, border: btnBorder, borderRadius: '16px', 
                                color: btnColor, fontSize: '1.1rem', fontWeight: '700', cursor: selectedAnswer === null ? 'pointer' : 'default',
                                textAlign: 'left', transition: 'all 0.2s'
                            }}
                            onMouseOver={e => { if(selectedAnswer === null) e.currentTarget.style.borderColor = color; }}
                            onMouseOut={e => { if(selectedAnswer === null) e.currentTarget.style.borderColor = 'var(--card-border)'; }}
                        >
                            <span style={{ display: 'inline-block', width: '30px', color: 'var(--text-muted)' }}>{idx + 1}.</span> {choice}
                        </button>
                    );
                })}
            </div>

            <AnimatePresence>
                {showExplanation && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }} 
                        animate={{ opacity: 1, height: 'auto' }} 
                        style={{ overflow: 'hidden' }}
                    >
                        <div style={{ padding: '20px', borderRadius: '16px', background: isCorrect ? 'rgba(46, 204, 113, 0.1)' : 'rgba(231, 76, 60, 0.1)', border: `1px solid ${isCorrect ? '#2ecc7150' : '#e74c3c50'}`, marginBottom: '20px' }}>
                            <div style={{ fontSize: '1.2rem', fontWeight: '900', color: isCorrect ? '#2ecc71' : '#e74c3c', marginBottom: '10px' }}>
                                {isCorrect ? (uiLang === 'en' ? '✅ Correct!' : '✅ 正解！') : (uiLang === 'en' ? '❌ Incorrect' : '❌ 不正解')}
                            </div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
                                {currentQ.explanation ? (uiLang === 'en' ? currentQ.explanation.en : currentQ.explanation.ja) : ''}
                            </p>
                        </div>
                        <button 
                            onClick={handleNext}
                            className="btn-scale"
                            style={{ width: '100%', background: color, color: '#fff', border: 'none', padding: '16px', borderRadius: '16px', fontWeight: '900', fontSize: '1.1rem', cursor: 'pointer', boxShadow: `0 4px 15px ${color}40` }}
                        >
                            {currentIndex + 1 < questions.length ? (uiLang === 'en' ? 'Next Question →' : '次の問題へ →') : (uiLang === 'en' ? 'See Results 🏆' : '結果を見る 🏆')}
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
