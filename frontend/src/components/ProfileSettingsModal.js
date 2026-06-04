import React, { useState, useContext, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../contexts/AppContext';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { AVATAR_DB } from '../services/shopService';
import AvatarFrame from './AvatarFrame';

export default function ProfileSettingsModal({ isOpen, onClose, onOpenShop }) {
    const { user, displayName, setDisplayName, avatarId, currentStudyStreak } = useContext(AppContext);
    const [tempName, setTempName] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setTempName(displayName || 'Eagle Learner');
        }
    }, [isOpen, displayName]);

    const handleSaveName = async () => {
        if (!user || tempName.trim() === '') return;
        setIsSaving(true);
        try {
            await setDoc(doc(db, "users", user.uid), { displayName: tempName.trim() }, { merge: true });
            setDisplayName(tempName.trim());
        } catch (error) {
            console.error("Failed to save name", error);
        }
        setIsSaving(false);
    };

    if (!isOpen) return null;

    const currentAvatar = AVATAR_DB.find(a => a.id === avatarId) || AVATAR_DB[0];

    return (
        <AnimatePresence>
            <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }} 
                style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(5px)',
                    display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
                    zIndex: 9999, padding: '40px 20px', overflowY: 'auto'
                }}
                onClick={onClose}
            >
                <motion.div 
                    initial={{ scale: 0.9, y: 20 }} 
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 20 }}
                    style={{
                        background: 'var(--bg-color)', width: '90%', maxWidth: '400px',
                        borderRadius: '24px', padding: '30px', position: 'relative',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.4)', textAlign: 'center',
                        margin: '0 auto'
                    }}
                    onClick={e => e.stopPropagation()}
                >
                    <button onClick={onClose} style={{
                        position: 'absolute', top: '15px', right: '15px', background: 'transparent',
                        border: 'none', fontSize: '1.5em', cursor: 'pointer', color: 'var(--text-muted)'
                    }}>✖</button>

                    <h2 style={{ color: 'var(--text-primary)', marginBottom: '25px', fontWeight: '800' }}>Your Profile</h2>

                    <div style={{ marginBottom: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <AvatarFrame emoji={currentAvatar.emoji} streak={currentStudyStreak} size="4.5em" />
                        <p style={{ color: 'var(--text-muted)', fontWeight: 'bold', margin: '15px 0' }}>{currentAvatar.name}</p>
                        <button 
                            className="btn-base btn-primary" 
                            onClick={() => { onClose(); onOpenShop(); }}
                            style={{ width: '80%', padding: '12px' }}
                        >
                            🛍️ Avatar Shop
                        </button>
                    </div>

                    <div style={{ textAlign: 'left', marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-primary)', fontWeight: 'bold' }}>Display Name</label>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <input 
                                className="input-3d" 
                                type="text" 
                                value={tempName} 
                                onChange={e => setTempName(e.target.value)}
                                placeholder="Enter your display name"
                                style={{ flex: 1, padding: '12px', borderRadius: '12px', fontSize: '1em' }}
                                maxLength={20}
                            />
                            <button 
                                className="btn-base btn-success" 
                                onClick={handleSaveName}
                                disabled={isSaving || tempName === displayName || tempName.trim() === ''}
                                style={{ padding: '12px 20px' }}
                            >
                                {isSaving ? '...' : 'Save'}
                            </button>
                        </div>
                        <p style={{ fontSize: '0.8em', color: 'var(--text-muted)', marginTop: '8px' }}>
                            ✨ This name will be shown on your SNS share cards.
                        </p>
                    </div>

                    {/* Friend Referral */}
                    {user && (
                        <div style={{ 
                            marginBottom: '20px', padding: '16px', borderRadius: '16px',
                            background: 'linear-gradient(135deg, rgba(0,112,243,0.08), rgba(0,166,223,0.05))',
                            border: '1px solid rgba(0,112,243,0.2)',
                        }}>
                            <p style={{ fontWeight: '800', fontSize: '1rem', color: 'var(--text-primary)', margin: '0 0 8px' }}>
                                🎁 友達を招待して報酬GET！
                            </p>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0 0 12px', lineHeight: 1.5 }}>
                                あなた: <strong style={{ color: 'var(--warning)' }}>+100G</strong> ／ 友達: <strong style={{ color: 'var(--warning)' }}>+50G</strong>
                            </p>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <button
                                    id="referral-copy-btn"
                                    onClick={() => {
                                        const link = `https://soya-eagle-online.com/app?ref=${user.uid}`;
                                        if (navigator.share) {
                                            navigator.share({
                                                title: '🦅 Project Eagle',
                                                text: 'Project Eagleで一緒に勉強しよう！招待リンクから登録すると50G貰えるよ 🎁',
                                                url: link
                                            }).catch(() => {});
                                        } else {
                                            navigator.clipboard.writeText(link);
                                            const btn = document.getElementById('referral-copy-btn');
                                            if (btn) { btn.textContent = '✅ コピーしました！'; setTimeout(() => { btn.textContent = '📋 招待リンクをコピー'; }, 2000); }
                                        }
                                    }}
                                    style={{
                                        flex: 1, padding: '10px', borderRadius: '12px',
                                        background: 'linear-gradient(135deg, #0070f3, #00a6df)',
                                        color: '#fff', border: 'none', fontWeight: '800',
                                        fontSize: '0.85rem', cursor: 'pointer',
                                    }}
                                >
                                    📋 招待リンクをコピー
                                </button>
                            </div>
                        </div>
                    )}

                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
