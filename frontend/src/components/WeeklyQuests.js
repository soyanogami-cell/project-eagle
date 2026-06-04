import React, { useContext, useState } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../contexts/AppContext';
import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import ChestRewardModal from './ChestRewardModal';

export default function WeeklyQuests() {
    const { user, weeklyStudyDays, weeklyQuests, setWeeklyQuests, xp, setXp, totalXp, setTotalXp, inventory, setInventory, uiLang } = useContext(AppContext);
    
    const [rewardModalOpen, setRewardModalOpen] = useState(false);
    const [rewardTier, setRewardTier] = useState('bronze');
    const [currentRewards, setCurrentRewards] = useState(null);
    
    const progress = Math.min(weeklyStudyDays, 7);
    const percentage = (progress / 7) * 100;

    const generateLoot = (tier) => {
        const loot = { xp: 0, snacks: 0, premiumJerky: 0, freezeCrystals: 0 };
        const rand = Math.random();

        if (tier === 'bronze') {
            loot.xp = 150;
            if (rand < 0.20) loot.snacks = 1; 
        } else if (tier === 'silver') {
            loot.xp = 500;
            loot.premiumJerky = 1;
        } else if (tier === 'gold') {
            loot.xp = 1200;
            // loot.freezeCrystals = 1; // Temporarily disabled
        }
        return loot;
    };

    const handleClaim = async (tier) => {
        if (!user || weeklyQuests[tier]) return; // Already claimed

        const threshold = tier === 'bronze' ? 3 : tier === 'silver' ? 5 : 7;
        if (progress < threshold) return; // Not enough days

        const loot = generateLoot(tier);
        
        // Optimistic State Update
        const newQuests = { ...weeklyQuests, [tier]: true };
        const newXp = xp + loot.xp;
        const newTotalXp = totalXp + loot.xp;
        const newInventory = {
            snacks: inventory.snacks + loot.snacks,
            premiumJerky: inventory.premiumJerky + loot.premiumJerky,
            freezeCrystals: inventory.freezeCrystals + loot.freezeCrystals
        };

        setWeeklyQuests(newQuests);
        setXp(newXp);
        setTotalXp(newTotalXp);
        setInventory(newInventory);

        // Firestore Update
        try {
            await setDoc(doc(db, "users", user.uid), {
                weeklyQuests: newQuests,
                xp: newXp,
                totalXp: newTotalXp,
                inventory: newInventory
            }, { merge: true });
        } catch (e) {
            console.error("Error claiming chest:", e);
        }

        // Show Modal
        setCurrentRewards(loot);
        setRewardTier(tier);
        setRewardModalOpen(true);
    };

    const renderChestInfo = (tier, days, emoji_closed, emoji_open) => {
        const isClaimed = weeklyQuests[tier];
        const canClaim = progress >= days && !isClaimed;
        
        return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 2 }}>
                <div style={{ fontSize: '0.85em', fontWeight: 'bold', color: progress >= days ? 'var(--text)' : 'var(--text-muted)', marginBottom: '5px' }}>
                    {days} Days
                </div>
                
                <motion.div 
                    onClick={() => handleClaim(tier)}
                    whileHover={canClaim ? { scale: 1.15 } : {}}
                    whileTap={canClaim ? { scale: 0.9 } : {}}
                    animate={canClaim ? { y: [0, -10, 0] } : {}}
                    transition={canClaim ? { duration: 1.5, repeat: Infinity } : {}}
                    style={{ 
                        fontSize: '3em', 
                        cursor: canClaim ? 'pointer' : 'default',
                        filter: canClaim ? 'drop-shadow(0 0 15px rgba(241, 196, 15, 0.8))' : 'none',
                        opacity: isClaimed ? 0.6 : (progress >= days ? 1 : 0.4)
                    }}
                >
                    {isClaimed ? emoji_open : emoji_closed}
                </motion.div>
                
                {canClaim && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{ marginTop: '5px', background: 'var(--warning)', color: '#000', padding: '4px 10px', borderRadius: '12px', fontSize: '0.8em', fontWeight: 'bold' }}
                        className="chest-tap-badge"
                    >
                        TAP!
                    </motion.div>
                )}
                {isClaimed && (
                    <div style={{ marginTop: '5px', color: 'var(--success)', fontSize: '0.9em', fontWeight: 'bold' }}>
                        ✓
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="weekly-quests-container">
            <h3 style={{ fontSize: '1.4em', fontWeight: '900', color: 'var(--text)', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                🗺️ {uiLang === 'en' ? 'Weekly Quests' : '今週のクエスト'}
            </h3>

            <div style={{ position: 'relative', width: '100%', padding: '20px 0', marginTop: '10px' }}>
                
                {/* Background Track */}
                <div className="weekly-quest-track"></div>
                
                {/* Progress Fill */}
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage * 0.9}%` }} // 0.9 to account for left/right 5% margin
                    transition={{ duration: 1, ease: 'easeOut' }}
                    style={{ position: 'absolute', top: '55%', left: '5%', height: '12px', background: 'linear-gradient(90deg, var(--primary), var(--secondary))', borderRadius: '6px', zIndex: 1 }}
                ></motion.div>

                {/* Chests & Nodes */}
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 5%', position: 'relative', zIndex: 2 }}>
                    {renderChestInfo('bronze', 3, '📦', '💨')}
                    {renderChestInfo('silver', 5, '🧰', '✨')}
                    {renderChestInfo('gold',   7, '👑', '🌟')}
                </div>

            </div>

            <ChestRewardModal 
                isOpen={rewardModalOpen} 
                onClose={() => setRewardModalOpen(false)} 
                tier={rewardTier} 
                rewards={currentRewards} 
            />
        </div>
    );
}
