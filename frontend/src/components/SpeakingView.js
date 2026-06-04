import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../contexts/AppContext';
import { COURSES } from '../coursesData';
import { useAudioRecorder } from '../hooks/useAudioRecorder';
import { useGemini } from '../hooks/useGemini';
import { motion, AnimatePresence } from 'framer-motion';
import { renderGrammarColoredText } from '../utils/textUtils';
import { playEquippedSound } from '../utils/audio';
import confetti from 'canvas-confetti';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import VoiceVisualizer from './VoiceVisualizer';
import { useNavigate, useLocation } from 'react-router-dom';

export default function SpeakingView() {
    const { isAdmin, course, category, showFurigana, user, xp, setXp, totalXp, setTotalXp, equippedAudio, masteredWords, setMasteredWords, speakingStats, setSpeakingStats } = useContext(AppContext);
    const { startRecording, stopRecording, clearAudio, isRecording, audioBlob, error, transcript } = useAudioRecorder();
    const { evaluateAudio, isEvaluatingAudio } = useGemini();
    const location = useLocation();
    const navigate = useNavigate();
    const queryParams = new URLSearchParams(location.search);
    const mode = queryParams.get('mode');
    const isDrillMode = mode === 'drill';
    
    // Core Session State
    const [sessionPool, setSessionPool] = useState([]);
    const [currentQIndex, setCurrentQIndex] = useState(0);
    const [audioResult, setAudioResult] = useState(null);
    const [sessionResults, setSessionResults] = useState([]); 
    const [sessionAudioBlobs, setSessionAudioBlobs] = useState([]); // Retains blobs for Back navigation
    const [isSessionFinished, setIsSessionFinished] = useState(false);
    const [earnedG, setEarnedG] = useState(0);
    const [combo, setCombo] = useState(0);
    const [sessionMaxCombo, setSessionMaxCombo] = useState(0);
    const [isPlayingModel, setIsPlayingModel] = useState(false);

    const safeCourse = course === 'speaking' ? course : 'speaking';
    const safeCategory = COURSES[safeCourse].categories[category] ? category : 'all';
    
    let activePool = COURSES[safeCourse].categories[safeCategory]?.pool || [];
    if (isDrillMode) {
        // Find all items not Mastered (interval < 30) or items with weak_words attached
        const weakIds = masteredWords.filter(w => w.interval < 30 || (w.last_weaknesses && w.last_weaknesses.length > 0)).map(w => w.id);
        const fullCoursePool = COURSES[safeCourse].categories['all']?.pool || [];
        activePool = fullCoursePool.filter(q => weakIds.includes(q.id));
        if (activePool.length === 0) activePool = fullCoursePool; // Fallback if no weaknesses exist
    }

    // Initialize 10-question session
    useEffect(() => {
        if (activePool.length > 0 && sessionPool.length === 0) {
            const shuffled = [...activePool].sort(() => 0.5 - Math.random());
            setSessionPool(shuffled.slice(0, Math.min(10, activePool.length))); 
            setSessionResults(new Array(Math.min(10, activePool.length)).fill(null));
            setSessionAudioBlobs(new Array(Math.min(10, activePool.length)).fill(null));
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [sessionPool.length, isDrillMode, activePool.length]);

    // Save active blob to history array whenever a new recording completes
    useEffect(() => {
        if (audioBlob) {
            setSessionAudioBlobs(prev => {
                const newArr = [...prev];
                newArr[currentQIndex] = audioBlob;
                return newArr;
            });
        }
    }, [audioBlob, currentQIndex]);

    // Handle Enter shortcut for progression
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Enter' && audioResult) {
                handleNext();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [audioResult, currentQIndex, sessionPool]);

    // Automatically load existing result or clear when changing questions
    useEffect(() => {
        if (sessionResults[currentQIndex]) {
            setAudioResult(sessionResults[currentQIndex]);
        } else {
            setAudioResult(null);
        }
    }, [currentQIndex, sessionResults]);

    // Triggers confetti on high scores
    useEffect(() => {
        if (audioResult && audioResult.score >= 80) {
            confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#f1c40f', '#e74c3c', '#2ecc71', '#3498db'] });
        }
    }, [audioResult]);

    // Auto-play model audio in Drill Mode
    useEffect(() => {
        const currentQ = sessionPool[currentQIndex];
        if (isDrillMode && currentQ && !isSessionFinished) {
            const timer = setTimeout(() => {
                if (!isPlayingModel) {
                    setIsPlayingModel(true);
                    const audio = new Audio(currentQ.audio_url || `/audio/speaking/${currentQ.id}.mp3`);
                    audio.onended = () => setIsPlayingModel(false);
                    audio.onerror = () => setIsPlayingModel(false);
                    audio.play().catch(e => {
                        console.error("Drill auto-playback failed", e);
                        setIsPlayingModel(false);
                    });
                }
            }, 600);
            return () => clearTimeout(timer);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentQIndex, isDrillMode, isSessionFinished, sessionPool]);

    if (!isAdmin) {
        return <div style={{ padding: '80px', color: 'var(--danger)', fontWeight: 'bold', fontSize: '1.5em', textAlign: 'center' }}>⛔ Access Denied: This feature is restricted to Administrators.</div>;
    }
    
    if (sessionPool.length === 0) {
        return <div style={{ padding: '80px', color: 'var(--text-primary)' }}>Loading Session...</div>;
    }

    const activeBlob = sessionAudioBlobs[currentQIndex] || audioBlob;
    const question = sessionPool[currentQIndex];

    const playModelAudio = () => {
        if (isPlayingModel || isRecording) return;
        setIsPlayingModel(true);
        const audio = new Audio(`/audio/speaking/${question.id}.mp3`);
        audio.onended = () => setIsPlayingModel(false);
        audio.play();
    };

    const handleSubmit = () => {
        if (!activeBlob) return;
        setAudioResult(null);
        evaluateAudio(activeBlob, question.japanese, 'ja', (result) => {
            setAudioResult(result);
            if (!result.error) {
                let currentComboVal = 0;
                if (result.score >= 90) {
                    setCombo(c => {
                        currentComboVal = c + 1;
                        setSessionMaxCombo(prev => Math.max(prev, currentComboVal));
                        return currentComboVal;
                    });
                } else {
                    setCombo(0);
                }
                
                // Play sound if passed (> 80 score)
                if (result.score >= 80) {
                    playEquippedSound(equippedAudio, currentComboVal || 1);
                    
                    // Update SRS Mastery State
                    const targetQ = sessionPool[currentQIndex];
                    const mwIndex = masteredWords.findIndex(w => w.id === targetQ.id);
                    const oldInterval = mwIndex !== -1 ? (masteredWords[mwIndex].interval || 0) : 0;
                    
                    let newInterval = result.score >= 90 ? 30 : Math.max(1, oldInterval + 1);
                    const nextReview = new Date().getTime() + (newInterval * 86400000);
                    
                    const newWords = [...masteredWords];
                    const updated = { ...targetQ, nextReview, interval: newInterval, lastCorrect: new Date().getTime(), last_weaknesses: result.weak_words || [] };
                    if (mwIndex === -1) newWords.push(updated); else newWords[mwIndex] = updated;
                    setMasteredWords(newWords);
                    
                    if (user) {
                        setDoc(doc(db, "users", user.uid), { masteredWords: newWords }, { merge: true }).catch(console.error);
                    }
                } else {
                    // Penalty for failing (Score < 80)
                    const targetQ = sessionPool[currentQIndex];
                    const mwIndex = masteredWords.findIndex(w => w.id === targetQ.id);
                    const newWords = [...masteredWords];
                    const updated = { ...targetQ, interval: 0, nextReview: new Date().getTime() + 86400000, last_weaknesses: result.weak_words || [] };
                    if (mwIndex !== -1) {
                         newWords[mwIndex] = { ...newWords[mwIndex], ...updated };
                    } else {
                         newWords.push(updated);
                    }
                    setMasteredWords(newWords);
                    if (user) setDoc(doc(db, "users", user.uid), { masteredWords: newWords }, { merge: true }).catch(console.error);
                }
                
                setSessionResults(prev => {
                    const newRes = [...prev];
                    newRes[currentQIndex] = result;
                    return newRes;
                });
            }
        }, transcript);
    };

    const handleNext = async () => {
        if (currentQIndex < sessionPool.length - 1) {
            setCurrentQIndex(currentQIndex + 1);
            clearAudio();
        } else {
            // Finish Session and calculate G(XP)
            let totalG = 0;
            let currentCombo = 0;
            sessionResults.forEach(res => {
                if (res && res.score) {
                    let base = 30; // base reward
                    if (res.score >= 90) {
                        base += 15; // perfect bonus
                        currentCombo++;
                        if (currentCombo >= 2) base = Math.floor(base * 1.2); // combo multiplier
                    } else {
                        currentCombo = 0;
                    }
                    if (res.weak_words && res.weak_words.length === 0) {
                        base += 10; // no weakness bonus
                    }
                    totalG += base;
                }
            });
            
            setEarnedG(totalG);
            setIsSessionFinished(true);

            // Calculate new speaking stats
            const validScores = sessionResults.filter(r => r && r.score).map(r => r.score);
            const sessionAvgScore = validScores.length > 0 ? Math.round(validScores.reduce((a, b) => a + b, 0) / validScores.length) : 0;
            const sessionPerfects = sessionResults.filter(r => r && r.score >= 90 && (!r.weak_words || r.weak_words.length === 0)).length;
            
            const prevStats = speakingStats || { totalSessions: 0, avgScore: 0, maxCombo: 0, weakWordsOvercome: 0 };
            const newTotalSessions = prevStats.totalSessions + 1;
            const newAvgScore = Math.round(((prevStats.avgScore * prevStats.totalSessions) + sessionAvgScore) / newTotalSessions);
            const newMaxCombo = Math.max(prevStats.maxCombo, sessionMaxCombo);
            const newWeakWordsOvercome = prevStats.weakWordsOvercome + sessionPerfects;
            
            const newSpeakingStats = {
                totalSessions: newTotalSessions,
                avgScore: newAvgScore,
                maxCombo: newMaxCombo,
                weakWordsOvercome: newWeakWordsOvercome
            };

            setSpeakingStats(newSpeakingStats);

            // Save to Firebase
            if (user && totalG > 0) {
                const newXp = (xp || 0) + totalG;
                const newTotalXp = (totalXp || 0) + totalG;
                setXp(newXp);
                setTotalXp(newTotalXp);
                try {
                    await setDoc(doc(db, "users", user.uid), { 
                        xp: newXp,
                        totalXp: newTotalXp,
                        speakingStats: newSpeakingStats
                    }, { merge: true });
                } catch (e) {
                    console.error("Failed to save session stats:", e);
                }
            }
        }
    };

    const handlePrev = () => {
        if (currentQIndex > 0) {
            setCurrentQIndex(currentQIndex - 1);
        }
    };
    
    const handleRetry = () => {
        setAudioResult(null); 
        clearAudio();
        setSessionResults(prev => {
            const newRes = [...prev];
            newRes[currentQIndex] = null;
            return newRes;
        });
        setSessionAudioBlobs(prev => {
            const newArr = [...prev];
            newArr[currentQIndex] = null;
            return newArr;
        });
    };

    const restartSession = () => {
        setSessionPool([]);
        setCurrentQIndex(0);
        setIsSessionFinished(false);
    }

    // --- RENDER FINAL SCREEN ---
    if (isSessionFinished) {
        const validScores = sessionResults.filter(r => r && r.score).map(r => r.score);
        const avgScore = validScores.length > 0 ? Math.round(validScores.reduce((a, b) => a + b, 0) / validScores.length) : 0;
        
        return (
            <motion.div initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}} style={{ width: '100%', maxWidth: '900px', margin: '0 auto', background: 'var(--card-bg)', padding: '50px', borderRadius: '30px', boxShadow: 'var(--shadow-lg)', textAlign: 'center' }}>
                <h2 style={{ fontSize: '3em', fontWeight: '900', color: 'var(--text-primary)', margin: '0 0 10px 0' }}>🎉 Session Complete!</h2>
                <div style={{ fontSize: '1.5em', color: 'var(--text-muted)', marginBottom: '40px' }}>You completed all 10 speaking questions.</div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '40px' }}>
                    <div style={{ background: 'var(--panel-bg)', padding: '30px', borderRadius: '25px' }}>
                        <div style={{ fontSize: '1.2em', fontWeight: 'bold', color: 'var(--text-muted)' }}>Average Score</div>
                        <div style={{ fontSize: '4em', fontWeight: '900', color: avgScore >= 80 ? 'var(--success)' : 'var(--warning)' }}>{avgScore}</div>
                    </div>
                    <div style={{ background: 'var(--panel-bg)', padding: '30px', borderRadius: '25px', border: '3px solid var(--primary)' }}>
                        <div style={{ fontSize: '1.2em', fontWeight: 'bold', color: 'var(--primary)' }}>G (XP) Earned</div>
                        <div style={{ fontSize: '4em', fontWeight: '900', color: 'var(--primary)' }}>+{earnedG}</div>
                    </div>
                </div>

                <button onClick={restartSession} className="btn-base btn-primary" style={{ padding: '20px 50px', fontSize: '1.5em', borderRadius: '40px', fontWeight: '900', boxShadow: '0 4px 15px rgba(26, 188, 156, 0.4)' }}>
                    🎯 Start New Session
                </button>
            </motion.div>
        );
    }

    // --- RENDER NORMAL QUIZ ---
    return (
        <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} style={{ width: '100%', maxWidth: '900px', margin: '0 auto', background: 'var(--card-bg)', padding: '50px', borderRadius: '30px', boxShadow: 'var(--shadow-lg)' }}>
            <h2 style={{ fontSize: '2em', fontWeight: '900', color: isDrillMode ? 'var(--danger)' : 'var(--text-primary)', margin: '0 0 10px 0' }}>
                {isDrillMode ? '🎯 Targeted Weakness Drill' : '🗣️ Read Aloud Practice'}
            </h2>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', background: isDrillMode ? 'var(--danger-light, rgba(231,76,60,0.05))' : 'transparent', padding: isDrillMode ? '15px' : '0', borderRadius: '20px' }}>
                <button onClick={handlePrev} disabled={currentQIndex === 0} className={`btn-base ${currentQIndex === 0 ? 'btn-gray' : 'btn-outline'}`} style={{ padding: '8px 16px', borderRadius: '20px' }}>⬅️ Back</button>
                
                <div style={{ flex: 1, margin: '0 20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ width: '100%', height: '12px', background: 'var(--input-bg)', borderRadius: '6px', overflow: 'hidden', boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.1)' }}>
                        <motion.div 
                            initial={{ width: 0 }} 
                            animate={{ width: `${((currentQIndex + 1) / (sessionPool.length || 1)) * 100}%` }} 
                            transition={{ duration: 0.5, ease: "easeOut" }} 
                            style={{ height: '100%', background: 'linear-gradient(90deg, var(--primary), #a29bfe)', borderRadius: '6px' }} 
                        />
                    </div>
                    <div style={{ fontSize: '0.85em', color: 'var(--text-muted)', fontWeight: '800', marginTop: '8px', letterSpacing: '1px' }}>
                        {currentQIndex + 1} / {sessionPool.length}
                    </div>
                </div>

                <button onClick={handleNext} className="btn-base btn-outline" style={{ padding: '8px 16px', borderRadius: '20px' }}>Skip ⏭</button>
            </div>

            <div style={{ background: 'var(--panel-bg)', borderRadius: '25px', padding: '50px', textAlign: 'center', border: '3px solid var(--card-border)', position: 'relative', overflow: 'hidden' }}>
                
                {/* Visual Target with Furigana Render & Weakness Highlighting */}
                <div style={{ minHeight: '60px', display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '15px' }}>
                    <AnimatePresence>
                    {combo >= 2 && (
                        <motion.div initial={{ scale: 0, rotate: -10 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0, opacity: 0 }} style={{ background: 'linear-gradient(45deg, #e74c3c, #f39c12)', color: 'white', padding: '10px 20px', borderRadius: '20px', fontWeight: '900', fontSize: '1.2em', boxShadow: '0 4px 15px rgba(231, 76, 60, 0.4)' }}>
                            🎯 {combo} COMBO!
                        </motion.div>
                    )}
                    </AnimatePresence>
                </div>
                
                <div style={{ fontSize: '2.5em', margin: '0 0 20px 0', color: 'var(--text-primary)', lineHeight: '1.5' }}>
                    {renderGrammarColoredText(question.japanese, false, showFurigana, audioResult ? audioResult.weak_words : [])}
                </div>
                
                <p style={{ fontSize: '1.2em', margin: '0 0 30px 0', color: 'var(--purple)', fontWeight: 'bold' }}>{question.english}</p>
                {question.romaji && <p style={{ fontSize: '1.1em', margin: '-20px 0 20px 0', color: 'var(--text-muted)' }}>{question.romaji}</p>}

                {/* Model Audio Playback Button */}
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '30px' }}>
                    <button onClick={playModelAudio} disabled={isRecording || isPlayingModel} className={`btn-base ${isPlayingModel ? 'btn-primary' : ''}`} style={{ padding: '12px 25px', borderRadius: '25px', fontSize: '1.1em', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px', background: isPlayingModel ? 'var(--primary)' : 'var(--input-bg)', color: isPlayingModel ? 'white' : 'var(--text-primary)', opacity: (isRecording || isPlayingModel) ? 0.6 : 1, transition: 'all 0.3s ease' }}>
                        {isPlayingModel ? (
                            <><motion.span animate={{ opacity: [1, 0, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>🔊</motion.span> Playing...</>
                        ) : (
                            <><span style={{ fontSize: '1.3em' }}>🔊</span> Listen to Model</>
                        )}
                    </button>
                </div>

                {error && (
                    <div style={{ background: 'var(--danger-hover)', color: 'var(--danger)', padding: '15px', borderRadius: '15px', marginBottom: '20px', fontWeight: 'bold', border: '2px solid var(--danger)' }}>
                        ⚠️ Microphone Error: {error}
                    </div>
                )}

                {/* Recording Control Flow */}
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '30px', position: 'relative', height: '80px', alignItems: 'center' }}>
                    {isRecording && (
                        <>
                            <motion.div style={{ position: 'absolute', width: '80px', height: '80px', borderRadius: '50%', border: '4px solid var(--danger)', zIndex: 0 }} animate={{ scale: [1, 2, 3], opacity: [0.8, 0.4, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut" }} />
                            <motion.div style={{ position: 'absolute', width: '80px', height: '80px', borderRadius: '50%', border: '4px solid var(--danger)', zIndex: 0 }} animate={{ scale: [1, 2, 3], opacity: [0.8, 0.4, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut", delay: 0.5 }} />
                        </>
                    )}
                    <div style={{ zIndex: 1, position: 'relative' }}>
                        {!isRecording ? (
                            <button className={`btn-base ${audioResult ? 'btn-gray' : 'btn-primary'}`} onClick={() => startRecording('ja-JP')} disabled={isEvaluatingAudio || audioResult || isPlayingModel} style={{ padding: '20px 40px', fontSize: '1.4em', borderRadius: '40px', display: 'flex', alignItems: 'center', gap: '10px', boxShadow: (!audioResult && !isPlayingModel) ? '0 4px 15px rgba(26, 188, 156, 0.4)' : 'none', opacity: isPlayingModel ? 0.5 : 1 }}>
                                <span style={{ fontSize: '1.5em' }}>🎤</span> Start Recording
                            </button>
                        ) : (
                            <button className="btn-base btn-danger" onClick={stopRecording} style={{ padding: '20px 40px', fontSize: '1.4em', borderRadius: '40px', display: 'flex', alignItems: 'center', gap: '10px', boxShadow: '0 0 25px rgba(231, 76, 60, 0.8)' }}>
                                <span style={{ fontSize: '1.5em' }}>⏹</span> Stop Recording
                            </button>
                        )}
                    </div>
                </div>

                {isRecording && <motion.div style={{ color: 'var(--danger)', fontWeight: '900', fontSize: '1.2em', marginTop: '-10px', marginBottom: '20px', letterSpacing: '2px' }}>● RECORDING...</motion.div>}

                {isRecording && transcript && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: 'var(--text-secondary)', fontStyle: 'italic', marginBottom: '20px', padding: '10px 20px', background: 'var(--panel-bg)', borderRadius: '15px', border: '1px solid var(--card-border)', maxWidth: '400px', margin: '0 auto 20px auto', textAlign: 'center', fontSize: '1.05em' }}>
                        🎤 認識中: "{transcript}"
                    </motion.div>
                )}

                {/* AI Submission & Active Audio Playback UI */}
                {activeBlob && !isRecording && (
                    <motion.div initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }} style={{ padding: '25px', background: 'rgba(0,0,0,0.03)', borderRadius: '25px', marginTop: '20px' }}>
                        <audio src={URL.createObjectURL(activeBlob)} controls style={{ width: '100%', marginBottom: '20px', height: '40px' }} />
                        
                        {!isEvaluatingAudio && !audioResult && (
                            <button className="btn-base btn-warning" onClick={handleSubmit} style={{ padding: '15px 40px', fontSize: '1.3em', borderRadius: '35px', fontWeight: '900', boxShadow: '0 4px 20px rgba(255, 165, 0, 0.4)' }}>
                                ✨ AIに採点してもらう (Submit)
                            </button>
                        )}

                        {isEvaluatingAudio && (
                            <div style={{ padding: '30px', color: 'var(--primary)', fontWeight: 'bold', fontSize: '1.3em', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} style={{ width: '40px', height: '40px', fontSize: '2em' }}>✨</motion.div>
                                AI is analyzing your pronunciation... 
                            </div>
                        )}
                    </motion.div>
                )}

                {/* Final Result Card Display */}
                <AnimatePresence>
                    {audioResult && !isEvaluatingAudio && (
                        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }} style={{ marginTop: '30px', padding: '40px', background: 'var(--card-bg)', borderRadius: '30px', boxShadow: 'var(--shadow-lg)', border: `4px solid ${audioResult.error ? 'var(--danger)' : (audioResult.score >= 80 ? 'var(--success)' : 'var(--warning)')}` }}>
                            {audioResult.error ? (
                                <div style={{ color: 'var(--danger)', fontWeight: 'bold' }}>{audioResult.error}</div>
                            ) : (
                                <>
                                    <div style={{ fontSize: '1.2em', color: 'var(--text-muted)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '2px' }}>Pronunciation Score</div>
                                    <div style={{ fontSize: '5.5em', fontWeight: '900', color: audioResult.score >= 80 ? 'var(--success)' : 'var(--warning)', margin: '10px 0', textShadow: '2px 2px 0px rgba(0,0,0,0.1)' }}>
                                        {audioResult.score}<span style={{ fontSize: '0.3em', color: 'var(--text-muted)' }}>/100</span>
                                    </div>
                                    <div style={{ width: '100%', height: '18px', background: 'var(--input-bg)', borderRadius: '10px', overflow: 'hidden', marginBottom: '30px' }}>
                                        <motion.div initial={{ width: 0 }} animate={{ width: `${audioResult.score}%` }} transition={{ duration: 1.2, ease: 'easeOut' }} style={{ height: '100%', background: audioResult.score >= 80 ? 'var(--success)' : 'var(--warning)', borderRadius: '10px' }} />
                                    </div>
                                    <div style={{ fontSize: '1.2em', color: 'var(--text-secondary)', lineHeight: '1.7', fontWeight: 'bold', background: 'var(--panel-bg)', padding: '25px', borderRadius: '20px', textAlign: 'left', borderLeft: `6px solid ${audioResult.score >= 80 ? 'var(--success)' : 'var(--warning)'}` }}>
                                        💬 {audioResult.feedback}
                                    </div>
                                    
                                    <VoiceVisualizer userBlob={activeBlob} modelUrl={`/audio/speaking/${question.id}.mp3`} />
                                    
                                    <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '30px' }}>
                                        <button onClick={handleRetry} className="btn-base btn-gray" style={{ padding: '15px 30px', borderRadius: '30px', fontSize: '1.2em', fontWeight: 'bold' }}>
                                            🔄 Retry
                                        </button>
                                        <button onClick={handleNext} className="btn-base btn-primary" style={{ padding: '15px 30px', borderRadius: '30px', fontSize: '1.2em', boxShadow: '0 4px 15px rgba(26, 188, 156, 0.4)' }}>
                                            {currentQIndex === sessionPool.length - 1 ? 'Finish Session 🏁' : 'Next ➡️ (Enter)'}
                                        </button>
                                    </div>
                                </>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}
