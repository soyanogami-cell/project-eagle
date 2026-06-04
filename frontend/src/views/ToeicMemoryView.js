import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../../contexts/AppContext';
import { db } from '../../firebase';
import { doc, setDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

const BASE_WORDS = [
    { id: 1, en: 'negotiation', ja: '交渉' },
    { id: 2, en: 'contract', ja: '契約' },
    { id: 3, en: 'proposal', ja: '提案' },
    { id: 4, en: 'budget', ja: '予算' },
    { id: 5, en: 'revenue', ja: '収益' },
    { id: 6, en: 'candidate', ja: '候補者' },
    { id: 7, en: 'implement', ja: '実行する' },
    { id: 8, en: 'opportunity', ja: '機会' },
];

const shuffle = (array) => [...array].sort(() => Math.random() - 0.5);

export default function ToeicMemoryView() {
    const { 
        user, xp, setXp, totalXp, setTotalXp, coins, setCoins,
        studyDates, setStudyDates, totalStudyDays, setTotalStudyDays,
        userTimeZone, getLocalYMD 
    } = useContext(AppContext);

    const navigate = useNavigate();

    const [cards, setCards] = useState([]);
    const [flippedIndices, setFlippedIndices] = useState([]);
    const [matchedIds, setMatchedIds] = useState([]);
    const [isCleared, setIsCleared] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        initGame();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const initGame = () => {
        const selected = shuffle([...BASE_WORDS]).slice(0, 6);
        const cardDeck = selected.flatMap(w => [
            { uniqueId: Math.random().toString(36), wordId: w.id, text: w.en, type: 'en' },
            { uniqueId: Math.random().toString(36), wordId: w.id, text: w.ja, type: 'ja' }
        ]);
        setCards(shuffle(cardDeck));
        setFlippedIndices([]);
        setMatchedIds([]);
        setIsCleared(false);
    };

    const handleCardClick = (index) => {
        if (isProcessing || flippedIndices.includes(index) || matchedIds.includes(cards[index].wordId)) return;

        const newFlipped = [...flippedIndices, index];
        setFlippedIndices(newFlipped);

        if (newFlipped.length === 2) {
            setIsProcessing(true);
            const [firstIdx, secondIdx] = newFlipped;
            const firstCard = cards[firstIdx];
            const secondCard = cards[secondIdx];

            if (firstCard.wordId === secondCard.wordId) {
                // Match
                setTimeout(() => {
                    const newMatched = [...matchedIds, firstCard.wordId];
                    setMatchedIds(newMatched);
                    setFlippedIndices([]);
                    setIsProcessing(false);

                    if (newMatched.length === (cards.length / 2)) {
                        handleGameClear();
                    }
                }, 600);
            } else {
                // No match
                setTimeout(() => {
                    setFlippedIndices([]);
                    setIsProcessing(false);
                }, 1000);
            }
        }
    };

    const handleGameClear = async () => {
        setIsCleared(true);
        const gain = 100;
        const newXp = xp + gain;
        const newTotalXp = (totalXp || 0) + gain;
        const newCoins = (coins || 0) + gain;

        let newStudyDates = [...(studyDates || [])];
        let newTotalDays = totalStudyDays || 0;
        
        const todayStr = getLocalYMD(userTimeZone);
        if (!newStudyDates.includes(todayStr)) {
            newStudyDates.push(todayStr);
            newTotalDays += 1;
        }

        setXp(newXp);
        setTotalXp(newTotalXp);
        setCoins(newCoins);
        setStudyDates(newStudyDates);
        setTotalStudyDays(newTotalDays);

        if (user) {
            await setDoc(doc(db, "users", user.uid), {
                xp: newXp,
                totalXp: newTotalXp,
                coins: newCoins,
                studyDates: newStudyDates,
                totalStudyDays: newTotalDays
            }, { merge: true });
        }
    };

    return (
        <div style={{ padding: '40px 20px', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <motion.h2 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ fontSize: '2.5em', fontWeight: '900', color: 'var(--text-primary)', marginBottom: '30px' }}
            >
                🧠 TOEIC Memory Drill
            </motion.h2>

            <AnimatePresence>
                {isCleared && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        style={{ background: 'var(--success)', color: '#fff', padding: '20px', borderRadius: '20px', marginBottom: '30px', fontWeight: 'bold' }}
                    >
                        <h2>🎉 Stage Cleared! +100 XP</h2>
                        <button className="btn-base" onClick={initGame} style={{ marginTop: '10px', background: '#fff', color: 'var(--success)' }}>
                            Play Again
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '15px' }}>
                {cards.map((card, idx) => {
                    const isFlipped = flippedIndices.includes(idx) || matchedIds.includes(card.wordId);
                    const isMatched = matchedIds.includes(card.wordId);

                    return (
                        <motion.div
                            key={card.uniqueId}
                            layout
                            onClick={() => handleCardClick(idx)}
                            style={{ 
                                height: '120px', 
                                background: isFlipped ? 'var(--card-bg)' : 'var(--primary)',
                                color: isFlipped ? 'var(--text-primary)' : 'transparent',
                                borderRadius: '15px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.2em',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                border: isMatched ? '3px solid var(--success)' : (isFlipped ? '3px solid var(--card-border)' : 'none'),
                                boxShadow: isFlipped ? 'none' : 'var(--shadow-md)',
                                opacity: isMatched ? 0.6 : 1,
                                transformStyle: "preserve-3d",
                                transition: "all 0.3s ease"
                            }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <motion.div
                                initial={false}
                                animate={{ rotateY: isFlipped ? 0 : 180 }}
                                transition={{ duration: 0.6, type: 'spring' }}
                                style={{
                                    backfaceVisibility: "hidden",
                                    width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center"
                                }}
                            >
                                {isFlipped ? card.text : '🦅'}
                            </motion.div>
                        </motion.div>
                    );
                })}
            </div>
            
            <button className="btn-base btn-outline" onClick={() => navigate('/app/dashboard')} style={{ marginTop: '40px' }}>
                Back to Dashboard
            </button>
        </div>
    );
}
