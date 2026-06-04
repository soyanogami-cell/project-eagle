import { db } from '../firebase';
import { runTransaction, doc } from 'firebase/firestore';

export const AVATAR_DB = [
    { id: 'default_shiba', name: '柴犬（ノーマル）', cost: 0, emoji: '🐶', rarity: 'Common' },
    { id: 'owl_scholar', name: 'フクロウ先生', cost: 100, emoji: '🦉', rarity: 'Common' },
    { id: 'smart_fox', name: '賢いキツネ', cost: 100, emoji: '🦊', rarity: 'Common' },
    { id: 'koala_sleeper', name: 'おねむりコアラ', cost: 200, emoji: '🐨', rarity: 'Common' },
    { id: 'ninja_shiba', name: '忍者柴犬', cost: 500, emoji: '🥷🐶', rarity: 'Rare' },
    { id: 'samurai_cat', name: 'サムライ猫', cost: 500, emoji: '⚔️🐱', rarity: 'Rare' },
    { id: 'hacker_dog', name: 'ハッカードッグ', cost: 800, emoji: '💻🐶', rarity: 'Rare' },
    { id: 'business_eagle', name: 'ビジネスイーグル', cost: 1000, emoji: '👔🦅', rarity: 'Epic' },
    { id: 'golden_dragon', name: '黄金の龍', cost: 2000, emoji: '🐉', rarity: 'Epic' },
    { id: 'king_shiba', name: 'キング大柴犬', cost: 5000, emoji: '👑🐶', rarity: 'Legendary' },
    { id: 'combo_master', name: '🔥Combo Master', cost: 0, emoji: '🔥🐶', rarity: 'Secret' },
    { id: 'night_owl', name: '🌙Night Owl', cost: 0, emoji: '🌙🦉', rarity: 'Secret' }
];

export const purchaseAvatar = async (userId, avatarId, cost) => {
    const userRef = doc(db, 'users', userId);
    try {
        await runTransaction(db, async (transaction) => {
            const userDoc = await transaction.get(userRef);
            if (!userDoc.exists()) {
                throw new Error("User does not exist!");
            }
            const userData = userDoc.data();
            const dbCoins = userData.coins || 0;
            const dbUnlocked = userData.unlockedAvatars || ['default_shiba'];

            if (dbUnlocked.includes(avatarId)) {
                throw new Error("Already owned");
            }
            if (dbCoins < cost) {
                throw new Error("Insufficient coins");
            }

            const newCoins = dbCoins - cost;
            const newUnlocked = [...dbUnlocked, avatarId];

            transaction.update(userRef, {
                coins: newCoins,
                unlockedAvatars: newUnlocked,
                avatarId: avatarId // Equip immediately upon purchase
            });
        });
        return { success: true };
    } catch (error) {
        console.error("Avatar purchase failed: ", error);
        return { success: false, error: error.message };
    }
};
