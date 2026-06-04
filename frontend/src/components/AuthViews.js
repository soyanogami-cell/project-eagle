import React, { useState } from 'react';
import { auth, db } from '../firebase';
import { signOut, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { motion } from 'framer-motion';

export const AuthView = () => {
    const [authView, setAuthView] = useState('signup'); 
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [authMessage, setAuthMessage] = useState('');


    const handleAuth = async () => {
        setAuthMessage(""); // clear previous messages
        try {
            if(authView === 'login') {
                await signInWithEmailAndPassword(auth, email, password);
            } else if(authView === 'signup') {
                if (password !== confirmPassword) {
                    setAuthMessage("Passwords do not match.");
                    return;
                }
                const userCred = await createUserWithEmailAndPassword(auth, email, password);
                await setDoc(doc(db, "users", userCred.user.uid), { email: email, status: 'approved', score: 0, xp: 0, dailyXp: 0, masteredWords: [], errorStats: {}, displayName: "Eagle Learner", avatarId: "default_shiba", coins: 0, unlockedAvatars: ["default_shiba"], unlockedExams: [] });
            } else if(authView === 'forgot') { 
                await sendPasswordResetEmail(auth, email); 
                setAuthMessage("✅ Reset link sent!"); 
            }
        } catch(e) { setAuthMessage(e.message); }
    };



    return (
        <motion.div initial={{opacity:0, y:-20}} animate={{opacity:1, y:0}} style={{ padding: '60px 20px', textAlign: 'center', backgroundColor: 'var(--bg-color)', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h1 style={{ fontSize: '3.6em', color: 'var(--text-primary)', marginBottom: '10px', fontWeight: '900', letterSpacing: '-1.5px', fontFamily: 'var(--font-display)' }}>🦅 Project Eagle</h1>
            
            <div style={{ 
                display: 'flex', 
                flexDirection: 'row', 
                justifyContent: 'center', 
                alignItems: 'stretch', 
                gap: '35px', 
                maxWidth: '960px', 
                width: '100%',
                margin: '20px auto 40px',
                flexWrap: 'wrap',
            }}>
                {/* Center Column: Original elegant Auth Box */}
                <div style={{ 
                    flex: '1 1 380px', 
                    maxWidth: '420px', 
                    background: 'var(--card-bg)', 
                    padding: '40px', 
                    borderRadius: '28px', 
                    boxShadow: 'var(--shadow-lg)',
                    border: '1px solid var(--card-border)',
                    boxSizing: 'border-box',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    backdropFilter: 'var(--glass-blur)',
                    WebkitBackdropFilter: 'var(--glass-blur)'
                }}>
                    <h2 style={{ color: 'var(--text-primary)', fontWeight: '900', margin: '0 0 25px 0', fontSize: '1.8rem', fontFamily: 'var(--font-display)', letterSpacing: '-0.5px' }}>
                        {authView === 'login' ? 'Welcome Back' : authView === 'signup' ? 'Create Account' : 'Reset Password'}
                    </h2>
                    
                    {authMessage && <p style={{ color: 'var(--danger)', fontSize: '0.9em', fontWeight: '800', marginBottom: '15px' }}>{authMessage}</p>}
                    
                    <input className="input-3d" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', padding: '18px', marginBottom: '15px', borderRadius: '15px', boxSizing: 'border-box' }} />
                    
                    {authView !== 'forgot' && (
                        <input className="input-3d" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} style={{ width: '100%', padding: '18px', marginBottom: authView === 'login' ? '10px' : '15px', borderRadius: '15px', boxSizing: 'border-box' }} />
                    )}

                    {authView === 'signup' && (
                        <input className="input-3d" type="password" placeholder="Confirm Password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} style={{ width: '100%', padding: '18px', marginBottom: '25px', borderRadius: '15px', boxSizing: 'border-box' }} />
                    )}

                    {authView === 'login' && (
                        <div style={{ textAlign: 'right', marginBottom: '25px' }}>
                            <span onClick={() => { setAuthView('forgot'); setAuthMessage(''); }} style={{ cursor: 'pointer', color: 'var(--text-muted)', fontSize: '0.85em', fontWeight: '700' }}>Forgot password?</span>
                        </div>
                    )}
                    
                    <button className="btn-base btn-dark" onClick={handleAuth} style={{ width: '100%', marginBottom: '20px', padding: '18px', fontSize: '1rem', fontWeight: '800' }}>
                        {authView === 'login' ? 'Sign In' : authView === 'signup' ? 'Create Account' : 'Send Reset Link'}
                    </button>
                    
                    <div style={{ marginTop: '15px' }}>
                        {authView === 'login' ? (
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9em', fontWeight: '600', margin: 0 }}>
                                Don't have an account? <span onClick={() => { setAuthView('signup'); setAuthMessage(''); setPassword(''); setConfirmPassword(''); }} style={{ cursor: 'pointer', color: 'var(--primary)', fontWeight: '800' }}>Sign up</span>
                            </p>
                        ) : authView === 'signup' ? (
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9em', fontWeight: '600', margin: 0 }}>
                                Already have an account? <span onClick={() => { setAuthView('login'); setAuthMessage(''); setPassword(''); }} style={{ cursor: 'pointer', color: 'var(--primary)', fontWeight: '800' }}>Log in</span>
                            </p>
                        ) : (
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9em', fontWeight: '600', margin: 0 }}>
                                Remember your password? <span onClick={() => { setAuthView('login'); setAuthMessage(''); }} style={{ cursor: 'pointer', color: 'var(--primary)', fontWeight: '800' }}>Log in</span>
                            </p>
                        )}
                    </div>
                </div>
            </div>
            
            {/* Embedded animation keyframes */}
            <style>{`
                @keyframes pulse {
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.4; transform: scale(1.15); }
                }
            `}</style>
        </motion.div>
    );
};
