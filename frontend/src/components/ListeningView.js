import React, { useState, useRef, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { getUiLang } from '../utils/i18n';
import { AppContext } from '../contexts/AppContext';
import { COURSES } from '../coursesData';

export default function ListeningView() {
    const { user, course } = useContext(AppContext);
    const navigate = useNavigate();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isCorrect, setIsCorrect] = useState(null);
    const [showExplanation, setShowExplanation] = useState(false);
    const audioRef = useRef(null);

    const uiLang = getUiLang(course);
    const listeningData = course ? COURSES[course].categories.listening.pool : [];
    const questionData = listeningData[currentIndex];

    // Check if it's a Quick Response or Expression question (N4 31-50) where options should be hidden initially
    const isQuickResponse = questionData && questionData.id && questionData.id.match(/^n4_l_(3[1-9]|4[0-9]|50)$/);

    // Reset state when moving to a new question
    useEffect(() => {
        setSelectedOption(null);
        setIsCorrect(null);
        setShowExplanation(false);
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }
    }, [currentIndex]);

    // Cleanup audio on unmount
    useEffect(() => {
        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
            }
        };
    }, []);

    const handleOptionSelect = (option) => {
        if (selectedOption) return; // Prevent multiple selections

        setSelectedOption(option);
        const correct = option === questionData.correctAnswer;
        setIsCorrect(correct);
        setShowExplanation(true);
    };

    const handleNext = () => {
        if (currentIndex < listeningData.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            // Task complete
            navigate('/app/dashboard');
        }
    };

    if (!questionData || listeningData.length === 0) return <div>Completed!</div>;

    return (
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                    style={{ width: '100%', maxWidth: '800px', margin: '0 auto', background: 'var(--card-bg)', padding: 'clamp(15px, 4vw, 50px)', borderRadius: 'clamp(20px, 4vw, 45px)', boxShadow: 'var(--shadow-lg)' }}>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <button onClick={() => navigate('/app/dashboard')} className="btn-base btn-gray" style={{ padding: '12px 24px', borderRadius: '20px', fontWeight: '800' }}>
                    ← {uiLang === 'en' ? 'Back to Dashboard' : 'ダッシュボードに戻る'}
                </button>
                <div style={{ fontSize: '1.2em', fontWeight: '900', color: 'var(--text-muted)', background: 'var(--panel-bg)', padding: '10px 20px', borderRadius: '20px' }}>
                    {uiLang === 'en' ? 'Question' : '問題'} {currentIndex + 1} / {listeningData.length}
                </div>
            </div>

            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                <h2 style={{ fontSize: '2.2em', color: 'var(--text-primary)', fontWeight: '900', marginBottom: '40px', lineHeight: '1.4' }}>
                    {questionData.question}
                </h2>
                
                <div style={{ background: 'var(--panel-bg)', padding: '25px', borderRadius: '30px', display: 'inline-block', boxShadow: 'var(--shadow-sm)', border: '2px solid var(--card-border)' }}>
                    <audio 
                        ref={audioRef} 
                        src={questionData.audioUrl} 
                        controls 
                        style={{ width: '100%', maxWidth: '400px', height: '50px', outline: 'none' }} 
                        controlsList="nodownload noplaybackrate"
                    >
                        Your browser does not support the audio element.
                    </audio>
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginBottom: '50px' }}>
                {questionData.options.map((option, index) => {
                    let btnClass = 'btn-outline';
                    let bgColor = 'var(--input-bg)';
                    let color = 'var(--text-primary)';
                    let borderColor = 'var(--card-border)';
                    
                    if (selectedOption) {
                        if (option === questionData.correctAnswer) {
                            bgColor = 'var(--success)';
                            color = '#fff';
                            borderColor = 'var(--success)';
                            btnClass = ''; // remove outline to use solid color
                        } else if (option === selectedOption) {
                            bgColor = 'var(--danger)';
                            color = '#fff';
                            borderColor = 'var(--danger)';
                            btnClass = '';
                        }
                    }

                    return (
                        <button 
                            key={index}
                            className={`btn-base ${btnClass}`}
                            onClick={() => handleOptionSelect(option)}
                            disabled={selectedOption !== null}
                            style={{ 
                                padding: '24px 30px', 
                                fontSize: '1.4em', 
                                fontWeight: '800', 
                                borderRadius: '25px',
                                background: bgColor,
                                color: color,
                                border: `3px solid ${borderColor}`,
                                textAlign: 'left',
                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                cursor: selectedOption ? 'default' : 'pointer',
                                transform: selectedOption === option ? 'scale(1.02)' : 'scale(1)',
                                boxShadow: selectedOption === option ? 'var(--shadow-md)' : 'none'
                            }}
                        >
                            <span style={{ display: 'inline-block', width: (!isQuickResponse || showExplanation) ? '40px' : '100%', textAlign: 'center', marginRight: (!isQuickResponse || showExplanation) ? '15px' : '0', background: 'rgba(0,0,0,0.1)', borderRadius: '12px', padding: '4px 0' }}>
                                {index + 1}
                            </span>
                            {(!isQuickResponse || showExplanation) && option}
                        </button>
                    );
                })}
            </div>

            <AnimatePresence>
                {showExplanation && (
                    <motion.div 
                        initial={{ opacity: 0, y: 30, scale: 0.95 }} 
                        animate={{ opacity: 1, y: 0, scale: 1 }} 
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.4, type: 'spring', bounce: 0.4 }}
                        style={{ background: 'var(--panel-bg)', padding: '40px', borderRadius: '30px', borderTop: `8px solid ${isCorrect ? 'var(--success)' : 'var(--danger)'}`, marginTop: '20px', boxShadow: 'var(--shadow-md)' }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '25px' }}>
                            <div style={{ fontSize: '3em', background: isCorrect ? 'var(--success)' : 'var(--danger)', width: '70px', height: '70px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                                {isCorrect ? '⭕' : '❌'}
                            </div>
                            <h3 style={{ margin: 0, color: 'var(--text-primary)', fontSize: '2em', fontWeight: '900' }}>
                                {isCorrect ? (uiLang === 'en' ? 'Corect!' : '正解！') : (uiLang === 'en' ? 'Incorrect...' : '不正解...')}
                            </h3>
                        </div>
                        
                        <div style={{ background: 'var(--card-bg)', padding: '25px', borderRadius: '20px', marginBottom: '30px', border: '2px dashed var(--gray)' }}>
                            <h4 style={{ margin: '0 0 15px 0', color: 'var(--primary)', fontSize: '1.2em' }}>{uiLang === 'en' ? 'Explanation' : '解説'}</h4>
                            <p style={{ fontSize: '1.25em', lineHeight: '1.6', color: 'var(--text-secondary)', fontWeight: '700', margin: 0, whiteSpace: 'pre-wrap' }}>
                                {questionData.explanation}
                            </p>
                        </div>
                        
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <button className="btn-base btn-primary" onClick={handleNext} style={{ padding: '20px 40px', fontSize: '1.3em', borderRadius: '30px', width: '100%', maxWidth: '400px', fontWeight: '900', boxShadow: 'var(--shadow-md)' }}>
                                {currentIndex < listeningData.length - 1 ? (uiLang === 'en' ? 'Next Question →' : '次の問題へ →') : (uiLang === 'en' ? 'View Results →' : '結果を見る →')}
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

        </motion.div>
    );
}
