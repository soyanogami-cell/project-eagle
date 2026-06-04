import React, { useState, useContext, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../contexts/AppContext';
import { AVATAR_DB, purchaseAvatar } from '../services/shopService';

export default function AvatarShopModal({ isOpen, onClose }) {
    const { user, coins, setCoins, setAvatarId, avatarId, unlockedAvatars, setUnlockedAvatars } = useContext(AppContext);
    const [selectedItem, setSelectedItem] = useState(null);
    const [isPurchasing, setIsPurchasing] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [applyCoupon, setApplyCoupon] = useState(false);

    // Dynamic Coin Exchange Rate parody value (Task 167)
    const coinValueCard = useMemo(() => {
        const rate = 1.34; // 1G = 1.34 Yen
        return {
            yenValue: Math.floor(coins * rate),
            rate: rate
        };
    }, [coins]);

    const groupedAvatars = useMemo(() => {
        const groups = { 'Common': [], 'Rare': [], 'Epic': [], 'Legendary': [] };
        AVATAR_DB.forEach(a => {
            if (groups[a.rarity]) groups[a.rarity].push(a);
            else groups['Common'].push(a);
        });
        return groups;
    }, []);

    // Coupon discount math (Task 167)
    const activeCost = useMemo(() => {
        if (!selectedItem) return 0;
        if (applyCoupon) return Math.floor(selectedItem.cost * 0.8); // 20% OFF
        return selectedItem.cost;
    }, [selectedItem, applyCoupon]);

    const handlePurchase = async () => {
        if (!user || !selectedItem) return;
        setIsPurchasing(true);
        setErrorMsg('');

        if (coins < activeCost) {
            setErrorMsg('コイン（G）が足りません！もっと学習して稼ごう！');
            setIsPurchasing(false);
            return;
        }

        const res = await purchaseAvatar(user.uid, selectedItem.id, activeCost);
        if (res.success) {
            setCoins(coins - activeCost);
            setUnlockedAvatars([...unlockedAvatars, selectedItem.id]);
            setAvatarId(selectedItem.id);
            setSelectedItem(null); 
            setApplyCoupon(false);
        } else {
            setErrorMsg(res.error || '購入に失敗しました。');
        }
        setIsPurchasing(false);
    };

    const handleEquip = async () => {
        if (!user || !selectedItem) return;
        setAvatarId(selectedItem.id);
        const { doc, setDoc } = require('firebase/firestore');
        const { db } = require('../firebase');
        await setDoc(doc(db, "users", user.uid), { avatarId: selectedItem.id }, { merge: true });
        setSelectedItem(null);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }} 
                style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    background: 'rgba(5, 5, 12, 0.82)', backdropFilter: 'blur(10px)',
                    display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
                    zIndex: 9999, padding: '40px 20px', overflowY: 'auto'
                }}
                onClick={onClose}
            >
                <motion.div 
                    initial={{ scale: 0.9, y: 30 }} 
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 30 }}
                    transition={{ type: 'spring', damping: 20, stiffness: 220 }}
                    style={{
                        background: 'rgba(22, 22, 38, 0.85)', width: '90%', maxWidth: '640px',
                        height: '82vh', borderRadius: '32px', display: 'flex', flexDirection: 'column',
                        overflow: 'hidden', position: 'relative', boxShadow: '0 30px 70px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(20px)',
                        margin: '0 auto'
                    }}
                    onClick={e => e.stopPropagation()}
                >
                    {/* Header with Coin Parody Exchange Card (Task 167) */}
                    <div style={{ padding: '24px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)' }}>
                        <div>
                            <h2 style={{ margin: 0, color: '#fff', fontWeight: '900', fontSize: '1.4rem' }}>🛍️ アバターショップ</h2>
                            <div style={{ fontSize: '0.75rem', color: '#95a5a6', marginTop: '2px', fontWeight: 'bold' }}>
                                📊 為替レート: 1 G ≈ {coinValueCard.rate} 円 (推定資産: ¥{coinValueCard.yenValue.toLocaleString()} 相当)
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ background: 'rgba(255, 215, 0, 0.1)', color: '#FFD700', padding: '8px 16px', borderRadius: '20px', fontWeight: '950', border: '1px solid rgba(255,215,0,0.3)', fontSize: '0.9rem', boxShadow: '0 0 10px rgba(255,215,0,0.1)' }}>
                                🪙 {coins.toLocaleString()} G
                            </div>
                            <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.06)', border: 'none', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', cursor: 'pointer', color: '#fff', transition: 'all 0.2s' }}>✖</button>
                        </div>
                    </div>

                    {/* Content Area */}
                    <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
                        {selectedItem ? (
                            /* Virtual Fitting Room Layout (Task 166) */
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', height: '100%', alignItems: 'center' }}>
                                
                                {/* Left Side: 3D Fitting Platform Stage */}
                                <div style={{
                                    background: 'radial-gradient(circle at center, rgba(155, 89, 182, 0.15) 0%, transparent 70%)',
                                    border: '1px solid rgba(255,255,255,0.08)', borderRadius: '24px',
                                    height: '320px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                                    position: 'relative', overflow: 'hidden', boxShadow: 'inset 0 0 20px rgba(0,0,0,0.4)'
                                }}>
                                    <div style={{ position: 'absolute', top: '16px', left: '16px', fontSize: '0.75rem', fontWeight: 'bold', color: 'rgba(255,255,255,0.4)', background: 'rgba(0,0,0,0.3)', padding: '4px 10px', borderRadius: '12px' }}>
                                        試着ステージ (PREVIEW)
                                    </div>
                                    {/* Neon Halo under avatar */}
                                    <div style={{
                                        position: 'absolute', bottom: '60px', width: '130px', height: '25px', borderRadius: '50%',
                                        background: `radial-gradient(ellipse at center, ${_getRarityColor(selectedItem.rarity)} 0%, transparent 70%)`,
                                        animation: 'pulse 1.5s infinite alternate', zIndex: 1
                                    }} />
                                    
                                    {/* Mascot Preview Drawing Outfit */}
                                    <motion.div
                                        animate={{ y: [0, -10, 0] }}
                                        transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
                                        style={{ fontSize: '6.5rem', zIndex: 5, filter: 'drop-shadow(0 15px 20px rgba(0,0,0,0.5))' }}
                                    >
                                        {selectedItem.emoji}
                                    </motion.div>
                                    
                                    <div style={{ bottom: '20px', position: 'absolute', fontSize: '0.8rem', color: '#fff', background: `${_getRarityColor(selectedItem.rarity)}cc`, padding: '4px 12px', borderRadius: '20px', fontWeight: 'bold' }}>
                                        {selectedItem.name} 試着中
                                    </div>
                                </div>

                                {/* Right Side: Shop purchasing controls & Coupons */}
                                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: _getRarityColor(selectedItem.rarity), fontWeight: '900', letterSpacing: '0.1em' }}>
                                        {selectedItem.rarity} ITEM
                                    </span>
                                    <h2 style={{ color: '#fff', fontSize: '1.8rem', margin: '4px 0 12px 0', fontWeight: '950' }}>{selectedItem.name}</h2>
                                    <p style={{ color: '#95a5a6', fontSize: '0.85rem', lineHeight: 1.5, marginBottom: '20px' }}>
                                        この限定アバターを装着して、ダッシュボードやクイズ画面の雰囲気をパーソナライズしよう！
                                    </p>

                                    {/* Coupon Offer Card (Task 167) */}
                                    {!unlockedAvatars.includes(selectedItem.id) && (
                                        <div style={{
                                            background: 'linear-gradient(135deg, rgba(46, 204, 113, 0.1) 0%, rgba(46, 204, 113, 0.03) 100%)',
                                            border: '1px solid rgba(46, 204, 113, 0.3)', borderRadius: '16px',
                                            padding: '12px 16px', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                                        }}>
                                            <div>
                                                <div style={{ fontSize: '0.85rem', color: '#2ecc71', fontWeight: 'bold' }}>🎫 新規割引クーポン適用可能</div>
                                                <div style={{ fontSize: '0.7rem', color: '#95a5a6', marginTop: '2px' }}>適用すると購入価格が 20% OFF に！</div>
                                            </div>
                                            <input 
                                                type="checkbox" 
                                                checked={applyCoupon}
                                                onChange={e => setApplyCoupon(e.target.checked)}
                                                style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: '#2ecc71' }}
                                            />
                                        </div>
                                    )}

                                    {errorMsg && <p style={{ color: '#e74c3c', fontWeight: 'bold', fontSize: '0.85rem', marginBottom: '16px' }}>⚠️ {errorMsg}</p>}

                                    {unlockedAvatars.includes(selectedItem.id) ? (
                                        <div style={{ display: 'flex', gap: '12px' }}>
                                            {avatarId === selectedItem.id ? (
                                                <button disabled style={{ flex: 1, padding: '14px', borderRadius: '16px', border: 'none', background: 'rgba(46, 204, 113, 0.2)', color: '#2ecc71', fontWeight: 'bold', cursor: 'default' }}>
                                                    ✅ 現在装備中
                                                </button>
                                            ) : (
                                                <button className="btn-base btn-primary" onClick={handleEquip} style={{ flex: 1, padding: '14px', borderRadius: '16px', border: 'none', background: 'linear-gradient(135deg, #3498db, #2980b9)', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }}>
                                                    アバターを装備する
                                                </button>
                                            )}
                                        </div>
                                    ) : (
                                        <button 
                                            onClick={handlePurchase}
                                            disabled={isPurchasing}
                                            style={{
                                                padding: '15px', borderRadius: '18px', border: 'none',
                                                background: 'linear-gradient(135deg, #f1c40f, #d35400)',
                                                color: '#fff', fontWeight: '950', fontSize: '1rem', cursor: 'pointer',
                                                boxShadow: '0 6px 20px rgba(211,84,0,0.3)', transition: 'all 0.2s'
                                            }}
                                        >
                                            {isPurchasing ? '処理中...' : `購入する (💰 ${activeCost} G)`}
                                        </button>
                                    )}

                                    <div style={{ marginTop: '20px', textAlign: 'center' }}>
                                        <button onClick={() => {setSelectedItem(null); setErrorMsg(''); setApplyCoupon(false);}} style={{ background: 'transparent', border: 'none', color: '#95a5a6', textDecoration: 'underline', cursor: 'pointer', fontSize: '0.85rem' }}>← アバター一覧に戻る</button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div>
                                {Object.keys(groupedAvatars).map(rarity => {
                                    const items = groupedAvatars[rarity];
                                    if (items.length === 0) return null;
                                    return (
                                        <div key={rarity} style={{ marginBottom: '32px' }}>
                                            <h3 style={{ borderBottom: `2px solid ${_getRarityColor(rarity)}`, color: _getRarityColor(rarity), paddingBottom: '6px', marginBottom: '16px', display: 'inline-block', fontSize: '0.95rem', fontWeight: '900', letterSpacing: '0.05em' }}>
                                                {rarity} コレクション
                                            </h3>
                                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(125px, 1fr))', gap: '14px' }}>
                                                {items.map(item => {
                                                    const isLocked = !unlockedAvatars.includes(item.id);
                                                    const isEquipped = avatarId === item.id;
                                                    return (
                                                        <motion.div
                                                            key={item.id}
                                                            whileHover={{ scale: 1.05, y: -4 }}
                                                            whileTap={{ scale: 0.95 }}
                                                            onClick={() => setSelectedItem(item)}
                                                            style={{
                                                                background: 'rgba(255, 255, 255, 0.04)',
                                                                borderRadius: '20px',
                                                                padding: '16px 12px',
                                                                cursor: 'pointer',
                                                                textAlign: 'center',
                                                                position: 'relative',
                                                                border: isEquipped ? '2.5px solid #2ecc71' : '2.5px solid transparent',
                                                                boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
                                                                transition: 'border 0.2s'
                                                            }}
                                                        >
                                                            <div style={{ fontSize: '3.2rem', opacity: isLocked ? 0.35 : 1, transition: '0.2s' }}>
                                                                {item.emoji}
                                                            </div>
                                                            {isLocked && (
                                                                <div style={{ position: 'absolute', top: '35%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '1.6rem', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }}>
                                                                    🔒
                                                                </div>
                                                            )}
                                                            <div style={{ marginTop: '8px', fontWeight: 'bold', fontSize: '0.85rem', color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                                {item.name}
                                                            </div>
                                                            <div style={{ marginTop: '4px', fontSize: '0.8rem', color: isLocked ? '#FFD700' : '#2ecc71', fontWeight: '900' }}>
                                                                {isLocked ? `💰 ${item.cost}` : (isEquipped ? '装備中' : '所持')}
                                                            </div>
                                                        </motion.div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}

function _getRarityColor(rarity) {
    if (rarity === 'Legendary') return '#e74c3c';
    if (rarity === 'Epic') return '#9b59b6';
    if (rarity === 'Rare') return '#3498db';
    return '#95a5a6';
}
