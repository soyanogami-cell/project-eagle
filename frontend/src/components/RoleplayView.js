import React, { useState, useContext, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppContext } from '../contexts/AppContext';
import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import { playEquippedSound, playClearSound } from '../utils/audio';
import { motion, AnimatePresence } from 'framer-motion';
import { useGemini } from '../hooks/useGemini';
import { useAudioRecorder } from '../hooks/useAudioRecorder';
import { SPEAKING_SCENARIOS } from '../data/speaking_scenarios';

export default function RoleplayView() {
    const { scenarioId } = useParams();
    const navigate = useNavigate();
    const { user, xp, setXp, totalXp, setTotalXp, dailyXp, setDailyXp, equippedAudio } = useContext(AppContext);
    const { evaluateRoleplay, generateRoleplayAudio } = useGemini();
    const { isRecording, startRecording, stopRecording, audioBlob, clearAudio, error: recordError, transcript } = useAudioRecorder();
    
    const [chatHistory, setChatHistory] = useState([]);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isComplete, setIsComplete] = useState(false);
    const [completedGoals, setCompletedGoals] = useState([]);
    const [audioDebugMsg, setAudioDebugMsg] = useState('');
    
    const chatEndRef = useRef(null);
    const scenario = SPEAKING_SCENARIOS.find(s => s.id === scenarioId);

    // Play Raw PCM directly via AudioContext (Bypassing HTML5 Audio)
    const playRawPcm = async (base64Pcm, sampleRate = 24000) => {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const binaryString = atob(base64Pcm);
        const pcmLength = binaryString.length;
        const numSamples = Math.floor(pcmLength / 2); 
        
        const audioBuffer = audioCtx.createBuffer(1, numSamples, sampleRate);
        const channelData = audioBuffer.getChannelData(0);

        for (let i = 0; i < numSamples; i++) {
            const byte1 = binaryString.charCodeAt(i * 2);
            const byte2 = binaryString.charCodeAt(i * 2 + 1);
            let int16 = byte1 | (byte2 << 8); // Little-Endian from Gemini PCM stream
            if (int16 >= 0x8000) {
                int16 -= 0x10000;
            }
            channelData[i] = int16 / 32768.0;
        }

        const source = audioCtx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioCtx.destination);
        source.start();
        return source;
    };

    const startRoleplay = async () => {
        setIsProcessing(true);
        const unlockCtx = new (window.AudioContext || window.webkitAudioContext)();
        unlockCtx.resume(); // Unlock gesture immediately

        if (scenario.initiator === 'user') {
            // User initiates the conversation
            setChatHistory([{
                id: Date.now(),
                role: 'system',
                text: scenario.setupMessage.japanese,
                english: scenario.setupMessage.english,
            }]);
            setIsProcessing(false);
            return;
        }

        // AI initiates the conversation
        setChatHistory([{
            id: Date.now(),
            role: 'ai',
            text: scenario.initialPrompt.japanese,
            english: scenario.initialPrompt.english,
        }]);
        
        try {
            const audioBase64 = await generateRoleplayAudio(scenario.initialPrompt.japanese);
            if (audioBase64) {
                await playRawPcm(audioBase64);
            } else {
                throw new Error("No initial audio returned");
            }
        } catch (e) {
            console.error("Initial TTS failed, falling back to SpeechSynthesis", e);
            const utterance = new SpeechSynthesisUtterance(scenario.initialPrompt.japanese);
            utterance.lang = 'ja-JP';
            utterance.rate = 0.9;
            window.speechSynthesis.speak(utterance);
        } finally {
            setIsProcessing(false);
        }
    };

    // Auto-scroll to bottom of chat
    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [chatHistory, isProcessing]);

    // Auto-process once recording sets the audioBlob
    useEffect(() => {
        if (audioBlob && !isRecording && !isProcessing) {
            processUserTurn(audioBlob);
            clearAudio();
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [audioBlob, isRecording, isProcessing]);

    if (!scenario) return <div style={{ padding: '50px' }}>Scenario not found!</div>;

    const handleRecordToggle = () => {
        if (isRecording) {
            stopRecording();
        } else {
            startRecording('ja-JP');
        }
    };



    const processUserTurn = async (audioBlob) => {
        setIsProcessing(true);
        setAudioDebugMsg('');
        
        try {
            // 1. Call Gemini
            const result = await evaluateRoleplay(audioBlob, chatHistory, scenario, null, transcript);
            
            if (result.error) {
                setAudioDebugMsg(result.error);
                return;
            }

            // 2. Play Audio if available
            setAudioDebugMsg('');
            if (result.ai_audio_error) {
                setAudioDebugMsg(`TTS Error: ${result.ai_audio_error}`);
                triggerSpeechSynthesis(result.ai_response_japanese);
            } else if (result.ai_audio_base64) {
                playRawPcm(result.ai_audio_base64).catch(e => {
                    console.error("Web Audio API Playback failed", e);
                    setAudioDebugMsg(`Playback Error: ${e.name} - ${e.message}`);
                    triggerSpeechSynthesis(result.ai_response_japanese);
                });
            } else {
                triggerSpeechSynthesis(result.ai_response_japanese);
            }

            function triggerSpeechSynthesis(text) {
                const utterance = new SpeechSynthesisUtterance(text);
                utterance.lang = 'ja-JP';
                utterance.rate = 0.9;
                window.speechSynthesis.speak(utterance);
            }

            // 3. Goal Tracking & Sounds
            if (result.completed_goals_indices && Array.isArray(result.completed_goals_indices)) {
                const newlyCompleted = result.completed_goals_indices.filter(g => !completedGoals.includes(g));
                if (newlyCompleted.length > 0 && !result.is_scenario_complete) {
                    // Play standard correct sound if a new goal is met this turn
                    playEquippedSound(equippedAudio, 1);
                }
                setCompletedGoals(prev => Array.from(new Set([...prev, ...result.completed_goals_indices])));
            }

            // 4. XP Rewards
            let earnedXp = 10; // Base turn reward
            if (result.score && result.score >= 80) earnedXp += 10; // Accuracy bonus
            if (result.is_scenario_complete && !isComplete) {
                earnedXp += 200; // Completion bonus
                playClearSound();
            }
            
            const newXp = (xp || 0) + earnedXp;
            const newTotalXp = (totalXp || 0) + earnedXp;
            const newDailyXp = (dailyXp || 0) + earnedXp;
            const today = new Date().toLocaleDateString('ja-JP');
            
            setXp(newXp);
            setTotalXp(newTotalXp);
            setDailyXp(newDailyXp);
            
            if (user) {
                setDoc(doc(db, "users", user.uid), { 
                    xp: newXp,
                    totalXp: newTotalXp,
                    dailyXp: newDailyXp,
                    lastActiveDate: today
                }, { merge: true }).catch(err => console.error("Failed to sync Roleplay XP:", err));
            }

            // 4. Update Chat History
            setChatHistory(prev => [
                ...prev,
                { id: Date.now(), role: 'user', text: result.user_transcript, feedback: result.feedback, score: result.score },
                { id: Date.now() + 1, role: 'ai', text: result.ai_response_japanese, romaji: result.ai_response_romaji, english: result.ai_response_english }
            ]);

            if (result.is_scenario_complete) {
                setIsComplete(true);
            }
        } catch (fatalErr) {
            console.error("FATAL ERROR in processUserTurn:", fatalErr);
            setAudioDebugMsg(`System Error during roleplay evaluation: ${fatalErr.message}`);
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} style={{ width: '100%', maxWidth: '800px', margin: '0 auto', background: 'var(--card-bg)', padding: '30px', borderRadius: '30px', boxShadow: 'var(--shadow-lg)', display: 'flex', flexDirection: 'column', height: '85vh' }}>
            
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px', borderBottom: '2px solid var(--card-border)', paddingBottom: '15px' }}>
                <button className="btn-base btn-gray" onClick={() => navigate('/app')} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', fontSize: '1.1em' }}>
                    <span style={{ fontSize: '1.2em' }}>↩</span> Back
                </button>
                <div style={{ fontSize: '2.5em' }}>{scenario.icon}</div>
                <div>
                    <h2 style={{ fontSize: '1.5em', margin: 0, color: 'var(--text-primary)', fontWeight: '900' }}>{scenario.title}</h2>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9em', fontWeight: 'bold' }}>Interactive Role-play</div>
                </div>
            </div>

            {/* Goals Pane */}
            <div style={{ background: 'var(--panel-bg)', padding: '15px', borderRadius: '15px', marginBottom: '20px', borderLeft: isComplete ? '4px solid var(--success)' : '4px solid var(--primary)', flexShrink: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                    <h4 style={{ margin: 0, color: isComplete ? 'var(--success)' : 'var(--primary)', fontWeight: 'bold' }}>🎯 Goals</h4>
                    {isComplete && <span style={{ background: 'var(--success)', color: '#fff', padding: '2px 8px', borderRadius: '10px', fontSize: '0.8em', fontWeight: 'bold' }}>COMPLETED +200G</span>}
                </div>
                <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--text-secondary)', fontSize: '0.95em', textAlign: 'left', lineHeight: '1.6' }}>
                    {scenario.goals.map((g, i) => {
                        const isGoalComplete = isComplete || completedGoals.includes(i);
                        return <li key={i} style={{ textDecoration: isGoalComplete ? 'line-through' : 'none', opacity: isGoalComplete ? 0.6 : 1 }}>{g}</li>;
                    })}
                </ul>
            </div>

            {/* Chat Area */}
            <div className="custom-scrollbar" style={{ flexGrow: 1, overflowY: 'auto', padding: '10px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {chatHistory.length === 0 && !isProcessing && (
                    <div style={{ flexGrow: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: '20px' }}>
                        <div style={{ fontSize: '1.2em', color: 'var(--text-secondary)', fontWeight: 'bold' }}>Ready to start the scenario?</div>
                        <button onClick={startRoleplay} className="btn-base btn-primary" style={{ padding: '15px 40px', fontSize: '1.2em', borderRadius: '30px', boxShadow: '0 4px 15px rgba(142,68,173,0.3)' }}>
                            ▶ Start Roleplay
                        </button>
                    </div>
                )}
                
                {chatHistory.map((msg, idx) => (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        key={msg.id} 
                        style={{ alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '80%' }}
                    >
                        <div style={{ 
                            background: msg.role === 'user' ? 'var(--primary)' : 'var(--panel-bg)', 
                            color: msg.role === 'user' ? '#fff' : 'var(--text-primary)',
                            padding: '15px 20px', 
                            borderRadius: '20px', 
                            borderBottomRightRadius: msg.role === 'user' ? '5px' : '20px',
                            borderBottomLeftRadius: msg.role === 'ai' ? '5px' : '20px',
                            boxShadow: 'var(--shadow-sm)'
                        }}>
                            <div style={{ fontSize: '1.2em', fontWeight: 'bold', marginBottom: '5px' }}>{msg.text}</div>
                            {msg.role === 'ai' && msg.romaji && <div style={{ fontSize: '0.85em', color: 'var(--text-muted)', marginBottom: '5px' }}>{msg.romaji}</div>}
                            {msg.english && <div style={{ fontSize: '0.9em', color: msg.role === 'user' ? 'rgba(255,255,255,0.8)' : 'var(--text-secondary)', fontStyle: 'italic' }}>{msg.english}</div>}
                        </div>
                        
                        {/* Status/Feedback under bubble */}
                        {msg.role === 'user' && msg.feedback && (
                            <div style={{ marginTop: '8px', fontSize: '0.85em', color: 'var(--text-muted)', textAlign: 'right' }}>
                                <span style={{ color: msg.score >= 80 ? 'var(--success)' : 'var(--warning)', fontWeight: 'bold', marginRight: '5px' }}>Score: {msg.score}</span>
                                {msg.feedback}
                            </div>
                        )}
                    </motion.div>
                ))}

                {isProcessing && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ alignSelf: 'flex-start', color: 'var(--text-muted)', fontStyle: 'italic', padding: '15px 20px', background: 'var(--panel-bg)', borderRadius: '20px' }}>
                        AI is typing and speaking... 🤖💬
                    </motion.div>
                )}
                
                {audioDebugMsg && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ alignSelf: 'center', color: 'var(--danger)', fontSize: '0.85em', padding: '10px 15px', background: 'rgba(231, 76, 60, 0.1)', borderRadius: '10px', marginTop: '10px', textAlign: 'center' }}>
                        {audioDebugMsg}
                    </motion.div>
                )}
                
                <div ref={chatEndRef} />
            </div>

            {/* Recording Controls */}
            {isRecording && transcript && (
                <div style={{ color: 'var(--text-secondary)', fontStyle: 'italic', marginBottom: '10px', textAlign: 'center', fontSize: '1.05em' }}>
                    🎤 認識中: "{transcript}"
                </div>
            )}
            
            {recordError && (
                <div style={{ background: 'rgba(231, 76, 60, 0.1)', color: 'var(--danger)', padding: '12px', borderRadius: '12px', marginBottom: '15px', fontWeight: 'bold', border: '1px solid var(--danger)', textAlign: 'center', fontSize: '0.9em' }}>
                    ⚠️ Microphone Error: {recordError}
                </div>
            )}

            {!isComplete && chatHistory.length > 0 && (
                <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', flexShrink: 0 }}>
                    <AnimatePresence mode="wait">
                        {isRecording ? (
                            <motion.button 
                                key="stop"
                                initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                                onClick={handleRecordToggle} 
                                className="btn-base" 
                                style={{ background: 'var(--danger)', color: '#fff', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2em', padding: '15px 30px', borderRadius: '30px' }}
                            >
                                <span className="mic-pulse"></span> Stop Recording
                            </motion.button>
                        ) : (
                            <motion.button 
                                key="start"
                                initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                                onClick={handleRecordToggle} 
                                disabled={isProcessing}
                                className={`btn-base ${isProcessing ? 'btn-gray' : 'btn-primary'}`} 
                                style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2em', padding: '15px 30px', borderRadius: '30px' }}
                            >
                                🎤 Click to Speak
                            </motion.button>
                        )}
                    </AnimatePresence>
                </div>
            )}
            
            {isComplete && (
                <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center' }}>
                    <button className="btn-base btn-success" onClick={() => navigate('/app/dashboard')} style={{ padding: '15px 40px', fontSize: '1.2em' }}>
                        🎉 Scenario Completed! Return to Dash
                    </button>
                </div>
            )}
        </motion.div>
    );
}
