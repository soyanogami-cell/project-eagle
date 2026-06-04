import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';
import BabyEagle from './BabyEagle';

const TREATS = [
  { id: 'leaf', name: '練習用の葉っぱ', romaji: 'Renshuu no Happa', icon: '🍃', cost: 0, xp: 2, desc: 'A free practicing leaf. Perfect for training and testing with 0G!' },
  { id: 'onigiri', name: 'おにぎり', romaji: 'Onigiri', icon: '🍙', cost: 30, xp: 15, desc: 'A classic rice ball wrapped in seaweed. Simple and delicious!' },
  { id: 'dango', name: '三色団子', romaji: 'Sanshoku Dango', icon: '🍡', cost: 50, xp: 30, desc: 'Sweet, colorful skewered rice dumplings. Perfect for sweet teeth.' },
  { id: 'melonpan', name: 'メロンパン', romaji: 'Melonpan', icon: '🍞', cost: 80, xp: 60, desc: 'Crispy cookie-top crust with fluffy bread inside. A premium treat!' }
];

const INTIMACY_LEVELS = [
  { level: 1, name: 'Egg Hatchling / Stranger', minXP: 0, maxXP: 100, perk: 'Basic Companion unlock.' },
  { level: 2, name: 'Close Friend', minXP: 100, maxXP: 300, perk: '+10% extra gold from daily login roulette!' },
  { level: 3, name: 'Eternal Soulmate', minXP: 300, maxXP: 9999, perk: 'Special aura effects and maximum accessory sync speed.' }
];

export default function MascotPlayground({ onClose }) {
  const { 
    user, 
    coins, 
    setCoins, 
    equippedCompanion, 
    equippedAccessories,
    intimacyXP,
    setIntimacyXP
  } = useContext(AppContext);

  const [petMood, setPetMood] = useState('idle');
  const [isPetting, setIsPetting] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState([]);
  const [feedingTreat, setFeedingTreat] = useState(null);
  const [playgroundMessage, setPlaygroundMessage] = useState('Welcome to the Hatchery! Give me some treats! 🐣');
  const [lastPetTime, setLastPetTime] = useState(0);

  // Compute level details based on current intimacyXP
  const getLevelInfo = (xp) => {
    let currentLvl = INTIMACY_LEVELS[0];
    for (let i = 0; i < INTIMACY_LEVELS.length; i++) {
      if (xp >= INTIMACY_LEVELS[i].minXP) {
        currentLvl = INTIMACY_LEVELS[i];
      }
    }
    return currentLvl;
  };

  const currentLevelInfo = getLevelInfo(intimacyXP);
  const nextLevelInfo = INTIMACY_LEVELS.find(l => l.level === currentLevelInfo.level + 1) || null;

  const xpProgress = nextLevelInfo 
    ? ((intimacyXP - currentLevelInfo.minXP) / (nextLevelInfo.minXP - currentLevelInfo.minXP)) * 100
    : 100;

  const xpRemaining = nextLevelInfo ? nextLevelInfo.minXP - intimacyXP : 0;

  // Handle petting the companion
  const handlePet = () => {
    if (isPetting) return;
    const now = Date.now();
    if (now - lastPetTime < 3000) {
      setPlaygroundMessage('Your companion is dizzy from too much petting! Give it a second. 🌀');
      return;
    }

    setIsPetting(true);
    setPetMood('happy');
    setLastPetTime(now);

    // Heart animations
    const heartId = Date.now();
    setFloatingHearts(prev => [...prev, { id: heartId, text: '❤️' }]);
    setTimeout(() => {
      setFloatingHearts(prev => prev.filter(h => h.id !== heartId));
    }, 1500);

    // Add small Intimacy XP
    const rewardXP = 2;
    const newXP = (intimacyXP || 0) + rewardXP;
    setIntimacyXP(newXP);
    
    const responses = [
      'Giggle! That tickles! 😆',
      'Purr... so warm and cozy! 🥰',
      'Happy chirps! Your bond is growing stronger! 💖',
      'Your companion nuzzles your hand affectionately. 💕'
    ];
    setPlaygroundMessage(responses[Math.floor(Math.random() * responses.length)]);

    if (user) {
      setDoc(doc(db, "users", user.uid), { intimacyXP: newXP }, { merge: true });
    }

    setTimeout(() => {
      setIsPetting(false);
      setPetMood('idle');
    }, 1500);
  };

  // Buy and feed a treat
  const handleFeed = async (treat) => {
    if (isPetting || feedingTreat) return;

    const currentCoins = coins || 0;
    if (currentCoins < treat.cost) {
      setPlaygroundMessage('Not enough G-Coins! Play Vocab Match or Quizzes to earn more! 🪙');
      return;
    }

    // Spend coins & gain XP securely (NaN Protection)
    const newCoins = Math.max(0, currentCoins - treat.cost);
    const newXP = (intimacyXP || 0) + treat.xp;
    
    setFeedingTreat(treat);
    setCoins(newCoins);
    
    // Play feed animation
    setPetMood('happy');
    setIsPetting(true);
    setPlaygroundMessage(`Feeding ${treat.name}... Yum! 😋`);

    // Floating stat
    const heartId = Date.now();
    setFloatingHearts(prev => [...prev, { id: heartId, text: `+${treat.xp} XP` }]);
    setTimeout(() => {
      setFloatingHearts(prev => prev.filter(h => h.id !== heartId));
    }, 1500);

    // Update in Firestore
    if (user) {
      setDoc(doc(db, "users", user.uid), { 
        coins: newCoins, 
        intimacyXP: newXP 
      }, { merge: true }).catch(err => {
        console.error("Failed to sync coins/XP to Firestore:", err);
      });
    }

    // Set local intimacy XP update
    setIntimacyXP(newXP);

    setTimeout(() => {
      setFeedingTreat(null);
      setIsPetting(false);
      setPetMood('idle');
      setPlaygroundMessage(`Delicious! Intimacy increased by +${treat.xp} XP! 🍙`);
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(9, 10, 24, 0.96)',
        backdropFilter: 'blur(20px)',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontFamily: "'Outfit', 'Inter', 'Noto Sans JP', sans-serif",
        padding: '20px'
      }}
    >
      {/* CSS Styles */}
      <style>{`
        .treat-btn {
          transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .treat-btn:hover:not(:disabled) {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 10px 25px rgba(0, 229, 255, 0.15);
          border-color: #00e5ff !important;
        }
        .treat-btn:active {
          transform: translateY(0) scale(0.98);
        }
        .playground-egg-bounce {
          animation: playground-float 2.5s ease-in-out infinite alternate;
        }
        @keyframes playground-float {
          0% { transform: translateY(0); }
          100% { transform: translateY(-12px); }
        }
        @keyframes heart-rise-play {
          0% { transform: translateY(0) scale(0.8) rotate(0deg); opacity: 0; }
          20% { opacity: 1; }
          100% { transform: translateY(-140px) scale(1.4) rotate(15deg); opacity: 0; }
        }
        .heart-float-play {
          position: absolute;
          animation: heart-rise-play 1.5s ease-out forwards;
          color: #ff007a;
          font-weight: 900;
          font-size: 1.8rem;
          text-shadow: 0 0 15px rgba(255, 0, 122, 0.8);
          pointer-events: none;
          z-index: 10;
        }
        .feeding-animation {
          animation: food-fly 1.2s ease-in-out forwards;
        }
        @keyframes food-fly {
          0% { transform: scale(1.5) translate(100px, 100px); opacity: 0; }
          30% { opacity: 1; }
          70% { transform: scale(1.2) translate(-20px, -20px); opacity: 1; }
          100% { transform: scale(0) translate(0px, 0px); opacity: 0; }
        }
      `}</style>

      {/* Header */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        right: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <h2 style={{ margin: 0, fontSize: '1.45rem', fontWeight: '900', background: 'linear-gradient(45deg, #FF007A, #7F00FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            🐣 Mascot Hatchery & Playground
          </h2>
          <span style={{
            background: 'rgba(255,255,255,0.08)',
            padding: '5px 15px',
            borderRadius: '20px',
            fontSize: '0.85em',
            fontWeight: 'bold',
            color: '#ffd700'
          }}>
            🪙 {coins || 0} G-Coins
          </span>
        </div>

        <button
          onClick={onClose}
          style={{
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.15)',
            color: '#fff',
            padding: '8px 20px',
            borderRadius: '12px',
            fontWeight: '900',
            cursor: 'pointer'
          }}
        >
          ❌ Leave Playground
        </button>
      </div>

      {/* Main Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '30px',
        width: '100%',
        maxWidth: '960px',
        marginTop: '70px',
        flex: 1,
        alignItems: 'center'
      }}>
        
        {/* Companion Playground View (Left Panel) */}
        <div style={{
          background: 'rgba(16, 17, 36, 0.75)',
          border: '1.5px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '30px',
          padding: '40px 30px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          boxShadow: '0 20px 45px rgba(0, 0, 0, 0.4)',
          position: 'relative',
          minHeight: '440px'
        }}>
          {/* Active Status & Level */}
          <div style={{
            position: 'absolute',
            top: '20px',
            left: '20px',
            background: 'linear-gradient(135deg, #7F00FF, #FF007A)',
            padding: '6px 14px',
            borderRadius: '20px',
            fontSize: '0.82rem',
            fontWeight: '900',
            boxShadow: '0 4px 12px rgba(127,0,255,0.3)'
          }}>
            LV. {currentLevelInfo.level} — {currentLevelInfo.name}
          </div>

          {/* Interactive Hatchery Canvas Area */}
          <div 
            onClick={handlePet}
            className="playground-egg-bounce"
            style={{
              position: 'relative',
              width: '200px',
              height: '200px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              marginTop: '40px',
              marginBottom: '20px',
              background: 'radial-gradient(circle, rgba(127, 0, 255, 0.08) 0%, rgba(0,0,0,0) 70%)',
              borderRadius: '50%'
            }}
          >
            {/* Companion Render */}
            <BabyEagle
              companion={equippedCompanion || 'baby'}
              equippedAccessories={equippedAccessories || {}}
              size="large"
              isPetting={isPetting}
              mood={petMood}
            />

            {/* Food fly overlay during feeding */}
            {feedingTreat && (
              <div 
                className="feeding-animation"
                style={{
                  position: 'absolute',
                  fontSize: '4.5rem',
                  zIndex: 20
                }}
              >
                {feedingTreat.icon}
              </div>
            )}

            {/* Floating hearts */}
            <AnimatePresence>
              {floatingHearts.map(h => (
                <span 
                  key={h.id} 
                  className="heart-float-play"
                  style={{
                    left: `${40 + Math.random() * 20}%`,
                    top: '20%'
                  }}
                >
                  {h.text}
                </span>
              ))}
            </AnimatePresence>
          </div>

          {/* Pet Indicator / Bubble */}
          <div style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            padding: '12px 20px',
            borderRadius: '20px',
            maxWidth: '280px',
            fontSize: '0.92rem',
            lineHeight: '1.4',
            fontWeight: 'bold',
            color: '#c3c7db'
          }}>
            {playgroundMessage}
          </div>

          <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)', marginTop: '8px', fontWeight: 'bold' }}>
            👉 Click on your companion to pet it!
          </div>
        </div>

        {/* Feeding & Stats Dashboard (Right Panel) */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '24px'
        }}>
          {/* Intimacy XP Progress Panel */}
          <div style={{
            background: 'rgba(16, 17, 36, 0.6)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderRadius: '24px',
            padding: '24px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.88rem', fontWeight: 'bold' }}>
              <span>Intimacy Progress</span>
              <span style={{ color: '#00e5ff' }}>{intimacyXP} XP</span>
            </div>
            
            {/* Custom Premium Progress Bar */}
            <div style={{
              height: '14px',
              background: 'rgba(255,255,255,0.05)',
              borderRadius: '10px',
              overflow: 'hidden',
              position: 'relative',
              marginBottom: '12px'
            }}>
              <div style={{
                width: `${xpProgress}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #7F00FF, #FF007A)',
                borderRadius: '10px',
                transition: 'width 0.5s ease-out'
              }} />
            </div>

            {nextLevelInfo ? (
              <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.4)', fontWeight: 'bold' }}>
                🌟 Need <span style={{ color: '#FF007A' }}>{xpRemaining} XP</span> to reach Level {nextLevelInfo.level} ({nextLevelInfo.name})
              </div>
            ) : (
              <div style={{ fontSize: '0.82rem', color: '#00ff87', fontWeight: 'bold' }}>
                🎉 Maximum Intimacy Level Achieved! Soulmates forever!
              </div>
            )}

            <div style={{
              background: 'rgba(127, 0, 255, 0.06)',
              borderLeft: '3px solid #7F00FF',
              padding: '12px 16px',
              borderRadius: '0 12px 12px 0',
              marginTop: '15px',
              fontSize: '0.85em',
              lineHeight: '1.4'
            }}>
              <strong style={{ color: '#c684ff' }}>Active Level Perk:</strong><br/>
              {currentLevelInfo.perk}
            </div>
          </div>

          {/* Treats Feeding Shop */}
          <div style={{
            background: 'rgba(16, 17, 36, 0.6)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderRadius: '24px',
            padding: '24px'
          }}>
            <h3 style={{ margin: '0 0 16px 0', fontSize: '1.1rem', fontWeight: '900', color: '#00e5ff' }}>
              🍬 Companion Treats Shop
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {TREATS.map((treat) => {
                const canAfford = (coins || 0) >= treat.cost;
                return (
                  <button
                    key={treat.id}
                    className="treat-btn"
                    disabled={!canAfford || isPetting || feedingTreat !== null}
                    onClick={() => handleFeed(treat)}
                    style={{
                      background: 'rgba(20, 22, 46, 0.65)',
                      border: '1.5px solid rgba(255,255,255,0.06)',
                      borderRadius: '18px',
                      padding: '12px 16px',
                      color: '#fff',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      opacity: canAfford ? 1 : 0.45
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                      <span style={{ fontSize: '2.5rem' }}>{treat.icon}</span>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '1.05rem', fontWeight: '900' }}>{treat.name} ({treat.romaji})</span>
                        <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', fontWeight: 'bold' }}>{treat.desc}</span>
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px', minWidth: '85px' }}>
                      <span style={{ fontSize: '0.92rem', fontWeight: '900', color: '#ffd700' }}>
                        🪙 {treat.cost} G
                      </span>
                      <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#00ff87' }}>
                        +{treat.xp} XP
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
