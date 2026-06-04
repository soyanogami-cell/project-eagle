import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import BabyEagle from './BabyEagle';
import { useGemini } from '../hooks/useGemini';
import { AppContext } from '../contexts/AppContext';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';

export default function Eiken4SimulatorView() {
    const navigate = useNavigate();
    const { generateEiken4Email } = useGemini();
    const { user, xp, setXp, dailyXp, setDailyXp } = useContext(AppContext);
    
    const [scenario, setScenario] = useState(null);
    const [selectedReplyIndex, setSelectedReplyIndex] = useState(null);
    const [showTranslation, setShowTranslation] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const fetchNewScenario = async () => {
        setIsLoading(true);
        setSelectedReplyIndex(null);
        setShowTranslation(false);
        
        const data = await generateEiken4Email();
        
        if (data && !data.error) {
            setScenario(data);
        } else {
            console.error("Failed to generate scenario:", data?.error);
            // Fallback scenario if API fails
            setScenario({
                sender_name: "System",
                subject: "Network Error",
                email_body_en: "Failed to connect to the AI. Please try again.",
                email_body_ja: "AIに接続できませんでした。もう一度お試しください。",
                options: [
                    { text_en: "Retry", is_correct: true, explanation: "Retry the connection." },
                    { text_en: "Give up", is_correct: false, explanation: "" },
                    { text_en: "Wait", is_correct: false, explanation: "" }
                ]
            });
        }
        setIsLoading(false);
    };

    useEffect(() => {
        fetchNewScenario();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleSelectReply = async (index) => {
        if (selectedReplyIndex !== null || isLoading) return; // Prevent multiple clicks
        setSelectedReplyIndex(index);
        
        const isCorrect = scenario.options[index].is_correct;
        if (isCorrect) {
            // Reward user
            const reward = 10;
            const newXp = xp + reward;
            const newDailyXp = dailyXp + reward;
            setXp(newXp);
            setDailyXp(newDailyXp);
            
            if (user) {
                await setDoc(doc(db, "users", user.uid), {
                    xp: newXp,
                    dailyXp: newDailyXp
                }, { merge: true });
            }
        }
    };

    const handleNext = () => {
        fetchNewScenario();
    };

    const isCorrect = selectedReplyIndex !== null && scenario?.options[selectedReplyIndex]?.is_correct;
    const explanation = selectedReplyIndex !== null ? scenario?.options[selectedReplyIndex]?.explanation : "";

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: 'var(--bg-color)',
            color: 'var(--text-color)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '20px',
            fontFamily: "'Inter', 'Outfit', sans-serif"
        }}>
            {/* Phone/Chat Container */}
            <div style={{
                width: '100%',
                maxWidth: '450px',
                height: '80vh',
                maxHeight: '800px',
                backgroundColor: 'var(--glass-bg)',
                borderRadius: '30px',
                border: '1px solid var(--glass-border)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                position: 'relative'
            }}>
                {/* Header */}
                <div style={{
                    padding: '20px',
                    borderBottom: '1px solid var(--glass-border)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '15px',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)'
                }}>
                    <button 
                        onClick={() => navigate('/app')}
                        style={{
                            background: 'none', border: 'none', color: 'var(--text-color)', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            padding: '8px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)'
                        }}
                    >
                        <span style={{ fontSize: '20px' }}>⬅️</span>
                    </button>
                    {scenario && (
                        <>
                            <div style={{
                                width: '40px', height: '40px', borderRadius: '50%',
                                background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                                display: 'flex', justifyContent: 'center', alignItems: 'center',
                                fontSize: '20px', fontWeight: 'bold', color: 'white'
                            }}>
                                {scenario.sender_name ? scenario.sender_name[0] : '?'}
                            </div>
                            <div>
                                <div style={{ fontWeight: 'bold', fontSize: '16px' }}>{scenario.sender_name}</div>
                                <div style={{ fontSize: '12px', opacity: 0.7 }}>Sub: {scenario.subject}</div>
                            </div>
                        </>
                    )}
                </div>

                {/* Chat Area */}
                <div style={{
                    flex: 1,
                    padding: '20px',
                    overflowY: 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '20px'
                }}>
                    {isLoading ? (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '15px' }}>
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                style={{ fontSize: '30px' }}
                            >
                                🦅
                            </motion.div>
                            <div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>AI is typing an email...</div>
                        </div>
                    ) : scenario ? (
                        <>
                            {/* Received Message */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                style={{
                                    alignSelf: 'flex-start',
                                    backgroundColor: 'rgba(255,255,255,0.1)',
                                    padding: '15px 20px',
                                    borderRadius: '20px',
                                    borderTopLeftRadius: '5px',
                                    maxWidth: '85%',
                                    border: '1px solid var(--glass-border)',
                                    position: 'relative'
                                }}
                            >
                                <div style={{ fontSize: '16px', lineHeight: '1.5', marginBottom: '10px' }}>
                                    {scenario.email_body_en}
                                </div>
                                
                                <button
                                    onClick={() => setShowTranslation(!showTranslation)}
                                    style={{
                                        background: 'rgba(0,0,0,0.2)', border: 'none', color: 'var(--text-muted)',
                                        padding: '5px 10px', borderRadius: '10px', fontSize: '12px', cursor: 'pointer',
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    {showTranslation ? 'Hide Translation' : 'A あ'}
                                </button>
                                
                                <AnimatePresence>
                                    {showTranslation && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            style={{ fontSize: '14px', color: 'var(--text-muted)', marginTop: '10px', overflow: 'hidden' }}
                                        >
                                            {scenario.email_body_ja}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>

                            {/* Selected Reply Bubble */}
                            <AnimatePresence>
                                {selectedReplyIndex !== null && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        style={{
                                            alignSelf: 'flex-end',
                                            backgroundColor: isCorrect ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                                            color: isCorrect ? '#4ade80' : '#f87171',
                                            padding: '15px 20px',
                                            borderRadius: '20px',
                                            borderTopRightRadius: '5px',
                                            maxWidth: '85%',
                                            border: `1px solid ${isCorrect ? 'rgba(34, 197, 94, 0.5)' : 'rgba(239, 68, 68, 0.5)'}`,
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '10px'
                                        }}
                                    >
                                        {scenario.options[selectedReplyIndex].text_en}
                                        {isCorrect ? '✨' : '❌'}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </>
                    ) : null}
                </div>

                {/* Input / Reply Options Area */}
                {!isLoading && scenario && (
                    <div style={{
                        padding: '20px',
                        borderTop: '1px solid var(--glass-border)',
                        backgroundColor: 'rgba(0,0,0,0.2)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px'
                    }}>
                        {selectedReplyIndex === null ? (
                            <>
                                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '5px', textAlign: 'center' }}>
                                    {scenario.question_en || "Choose the best reply:"}
                                </div>
                                {scenario.options.map((opt, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => handleSelectReply(idx)}
                                        style={{
                                            width: '100%',
                                            padding: '15px',
                                            backgroundColor: 'rgba(255,255,255,0.05)',
                                            border: '1px solid var(--glass-border)',
                                            borderRadius: '15px',
                                            color: 'var(--text-color)',
                                            fontSize: '15px',
                                            textAlign: 'left',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center'
                                        }}
                                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'}
                                    >
                                        {opt.text_en}
                                        <span style={{ fontSize: '16px', opacity: 0.5 }}>▶️</span>
                                    </button>
                                ))}
                            </>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', alignItems: 'center' }}>
                                {/* Companion Explanation */}
                                <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start', width: '100%' }}>
                                    <BabyEagle emotion={isCorrect ? 'happy' : 'sad'} size={60} />
                                    <div style={{
                                        backgroundColor: 'rgba(255,255,255,0.1)',
                                        padding: '15px',
                                        borderRadius: '15px',
                                        border: '1px solid var(--glass-border)',
                                        fontSize: '14px',
                                        lineHeight: '1.5',
                                        flex: 1
                                    }}>
                                        <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>
                                            {isCorrect ? "正解！ +10 XP 🦅" : "残念！不正解…"}
                                        </div>
                                        {explanation}
                                        {/* Display the English translation of the selected reply */}
                                        <div style={{ marginTop: '8px', color: 'var(--text-muted)', fontSize: '12px' }}>
                                            あなたが選んだ返信: 「{scenario.options[selectedReplyIndex].text_ja}」
                                        </div>
                                    </div>
                                </div>
                                
                                <button
                                    onClick={handleNext}
                                    style={{
                                        width: '100%',
                                        padding: '15px',
                                        background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                                        border: 'none',
                                        borderRadius: '15px',
                                        color: 'white',
                                        fontSize: '16px',
                                        fontWeight: 'bold',
                                        cursor: 'pointer',
                                        boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4)'
                                    }}
                                >
                                    Next Scenario ➔
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
