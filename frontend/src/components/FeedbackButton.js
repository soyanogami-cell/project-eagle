import React, { useState, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../contexts/AppContext';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function FeedbackButton({ uiLang }) {
    const { user, displayName } = useContext(AppContext);
    const [open, setOpen] = useState(false);
    const [text, setText] = useState('');
    const [type, setType] = useState('feedback');
    const [sent, setSent] = useState(false);
    const [sending, setSending] = useState(false);

    const handleSend = async () => {
        if (!text.trim() || sending) return;
        setSending(true);
        try {
            await addDoc(collection(db, 'feedback'), {
                uid: user?.uid || 'anon',
                displayName: displayName || 'Unknown',
                type,
                message: text.trim(),
                createdAt: serverTimestamp(),
                userAgent: navigator.userAgent,
                url: window.location.href
            });
            setSent(true);
            setText('');
            setTimeout(() => { setOpen(false); setSent(false); }, 2000);
        } catch (e) { console.error('Feedback send error:', e); }
        setSending(false);
    };

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                style={{ width: '100%', padding: '14px', borderRadius: '18px', border: '2px solid var(--card-border)', background: 'var(--panel-bg)', color: 'var(--text-primary)', fontWeight: '800', fontSize: '0.95em', cursor: 'pointer', marginBottom: '20px', transition: 'all 0.2s' }}
            >
                💬 {uiLang === 'en' ? 'Send Feedback / Report Bug' : 'フィードバック・バグ報告'}
            </button>

            <AnimatePresence>
                {open && (
                    <div
                        onClick={() => setOpen(false)}
                        style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', zIndex: 10004, padding: '40px 20px', overflowY: 'auto' }}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={e => e.stopPropagation()}
                            style={{ background: 'var(--bg-color)', borderRadius: '24px', padding: '30px 25px', maxWidth: '420px', width: '100%', boxShadow: '0 20px 40px rgba(0,0,0,0.4)', border: '2px solid var(--card-border)', margin: '0 auto' }}
                        >
                            {sent ? (
                                <div style={{ textAlign: 'center', padding: '20px 0' }}>
                                    <div style={{ fontSize: '3em', marginBottom: '10px' }}>✅</div>
                                    <p style={{ fontWeight: '900', fontSize: '1.1em', color: 'var(--text-primary)' }}>
                                        {uiLang === 'en' ? 'Thank you for your feedback!' : 'フィードバックありがとうございます！'}
                                    </p>
                                </div>
                            ) : (
                                <>
                                    <h3 style={{ margin: '0 0 15px', fontSize: '1.2em', fontWeight: '900', color: 'var(--text-primary)' }}>
                                        💬 {uiLang === 'en' ? 'Send Feedback' : 'フィードバック'}
                                    </h3>

                                    <div style={{ display: 'flex', gap: '8px', marginBottom: '15px' }}>
                                        {[
                                            { key: 'feedback', label: uiLang === 'en' ? '💡 Idea' : '💡 アイデア' },
                                            { key: 'bug', label: uiLang === 'en' ? '🐛 Bug' : '🐛 バグ' },
                                            { key: 'praise', label: uiLang === 'en' ? '❤️ Praise' : '❤️ 感想' }
                                        ].map(t => (
                                            <button
                                                key={t.key}
                                                onClick={() => setType(t.key)}
                                                style={{
                                                    flex: 1, padding: '8px', borderRadius: '12px', border: '2px solid',
                                                    borderColor: type === t.key ? 'var(--primary)' : 'var(--card-border)',
                                                    background: type === t.key ? 'rgba(0,112,243,0.1)' : 'var(--card-bg)',
                                                    color: 'var(--text-primary)', fontWeight: '800', fontSize: '0.8em', cursor: 'pointer'
                                                }}
                                            >
                                                {t.label}
                                            </button>
                                        ))}
                                    </div>

                                    <textarea
                                        value={text}
                                        onChange={e => setText(e.target.value)}
                                        placeholder={uiLang === 'en' ? 'Tell us what you think...' : '思ったことを教えてください...'}
                                        rows={4}
                                        style={{ width: '100%', padding: '14px', borderRadius: '16px', border: '2px solid var(--card-border)', background: 'var(--input-bg)', color: 'var(--text-primary)', fontSize: '0.95em', fontFamily: 'inherit', resize: 'vertical', boxSizing: 'border-box' }}
                                    />

                                    <button
                                        onClick={handleSend}
                                        disabled={!text.trim() || sending}
                                        style={{
                                            marginTop: '12px', width: '100%', padding: '14px', borderRadius: '16px', border: 'none',
                                            background: text.trim() ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'var(--card-border)',
                                            color: '#fff', fontWeight: '900', fontSize: '1em', cursor: text.trim() ? 'pointer' : 'default',
                                            opacity: sending ? 0.7 : 1
                                        }}
                                    >
                                        {sending ? '...' : (uiLang === 'en' ? '📤 Send' : '📤 送信')}
                                    </button>
                                </>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
