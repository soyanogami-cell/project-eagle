import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';

// Phonetic calculator database for N5 counters
const COUNTER_TYPES = [
  {
    id: 'c_hon',
    name: '本 (Hon/Bon/Pon)',
    emoji: '🥢',
    usage: 'Cylindrical / long objects (pens, bottles, umbrellas, trees, fingers, chopsticks).',
    phonetics: {
      1: { kana: 'いっぽん', romaji: 'ippon' },
      2: { kana: 'にほん', romaji: 'nihon' },
      3: { kana: 'さんぼん', romaji: 'sanbon' },
      4: { kana: 'よんほん', romaji: 'yonhon' },
      5: { kana: 'ごほん', romaji: 'gohon' },
      6: { kana: 'ろっぽん', romaji: 'roppon' },
      7: { kana: 'ななほん', romaji: 'nanahon' },
      8: { kana: 'はっぽん', romaji: 'happon' },
      9: { kana: 'きゅうほん', romaji: 'kyuuhon' },
      10: { kana: 'じゅっぽん', romaji: 'juppon' }
    }
  },
  {
    id: 'c_hiki',
    name: '匹 (Hiki/Biki/Piki)',
    emoji: '🐱',
    usage: 'Small animals, insects, fish (cats, dogs, rabbits, frogs).',
    phonetics: {
      1: { kana: 'いっぴき', romaji: 'ippiki' },
      2: { kana: 'にひき', romaji: 'nihiki' },
      3: { kana: 'さんびき', romaji: 'sanbiki' },
      4: { kana: 'よんひき', romaji: 'yonhiki' },
      5: { kana: 'ごひき', romaji: 'gohiki' },
      6: { kana: 'ろっぴき', romaji: 'roppiki' },
      7: { kana: 'ななひき', romaji: 'nanahiki' },
      8: { kana: 'はっぴき', romaji: 'happiki' },
      9: { kana: 'きゅうひき', romaji: 'kyuuhiki' },
      10: { kana: 'じゅっぴき', romaji: 'juppiki' }
    }
  },
  {
    id: 'c_mai',
    name: '枚 (Mai)',
    emoji: '📄',
    usage: 'Flat, thin items (paper, tickets, plates, shirts, coins, leaves).',
    phonetics: {
      1: { kana: 'いちまい', romaji: 'ichimai' },
      2: { kana: 'にまい', romaji: 'nimai' },
      3: { kana: 'さんまい', romaji: 'sanmai' },
      4: { kana: 'よんまい', romaji: 'yonmai' },
      5: { kana: 'ごまい', romaji: 'gomai' },
      6: { kana: 'ろくまい', romaji: 'rokumai' },
      7: { kana: 'ななまい', romaji: 'nanamai' },
      8: { kana: 'はちまい', romaji: 'hachimai' },
      9: { kana: 'きゅうまい', romaji: 'kyuumai' },
      10: { kana: 'じゅうまい', romaji: 'juumai' }
    }
  },
  {
    id: 'c_satsu',
    name: '冊 (Satsu)',
    emoji: '📚',
    usage: 'Bound volume items (books, magazines, notebooks, dictionaries).',
    phonetics: {
      1: { kana: 'いっさつ', romaji: 'issatsu' },
      2: { kana: 'にさつ', romaji: 'nisatsu' },
      3: { kana: 'さんさつ', romaji: 'sansatsu' },
      4: { kana: 'よんさつ', romaji: 'yonsatsu' },
      5: { kana: 'ごさつ', romaji: 'gosatsu' },
      6: { kana: 'ろくさつ', romaji: 'rokusatsu' },
      7: { kana: 'ななさつ', romaji: 'nanasatsu' },
      8: { kana: 'はっさつ', romaji: 'hassatsu' },
      9: { kana: 'きゅうさつ', romaji: 'kyuusatsu' },
      10: { kana: 'じゅっさつ', romaji: 'jussatsu' }
    }
  },
  {
    id: 'c_hai',
    name: '杯 (Hai/Bai/Pai)',
    emoji: '🍵',
    usage: 'Liquids in cups, glasses, bowls, or spoons (tea, coffee, ramen broth).',
    phonetics: {
      1: { kana: 'いっぱい', romaji: 'ippai' },
      2: { kana: 'にはい', romaji: 'nihai' },
      3: { kana: 'さんばい', romaji: 'sanbai' },
      4: { kana: 'よんはい', romaji: 'yonhai' },
      5: { kana: 'ごはい', romaji: 'gohai' },
      6: { kana: 'ろっぱい', romaji: 'roppai' },
      7: { kana: 'ななはい', romaji: 'nanahai' },
      8: { kana: 'はっぱい', romaji: 'happai' },
      9: { kana: 'きゅうはい', romaji: 'kyuuhai' },
      10: { kana: 'じゅっぱい', romaji: 'juppai' }
    }
  }
];

export default function CounterBuilder({ onClose }) {
  const { user, coins, setCoins } = useContext(AppContext);
  const [activeNumber, setActiveNumber] = useState(3); // Default to 3 (often has irregular sound biki/bon/bai)
  const [activeCounter, setActiveCounter] = useState(COUNTER_TYPES[0]);
  const [phoneticResult, setPhoneticResult] = useState(null);

  // Challenge game variables
  const [challengeMode, setChallengeMode] = useState(false);
  const [challengeTargetNum, setChallengeTargetNum] = useState(0);
  const [challengeTargetCounter, setChallengeTargetCounter] = useState(null);
  const [challengeFeedback, setChallengeFeedback] = useState(null); // 'correct' | 'wrong'

  const [earnedCoins, setEarnedCoins] = useState(0);
  const [floatCoins, setFloatCoins] = useState([]);

  // Calculate pronunciation on selection change
  useEffect(() => {
    if (activeCounter && activeNumber) {
      setPhoneticResult(activeCounter.phonetics[activeNumber]);
    }
  }, [activeNumber, activeCounter]);

  const playTTS = (text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  };

  const handleWheelNumberChange = (num) => {
    setActiveNumber(num);
    const result = activeCounter.phonetics[num];
    playTTS(result.kana);
  };

  const handleWheelCounterChange = (counter) => {
    setActiveCounter(counter);
    const result = counter.phonetics[activeNumber];
    playTTS(result.kana);
  };

  const startChallenge = () => {
    // Generate a random target quantity and unit
    const randNum = Math.floor(1 + Math.random() * 10);
    const randCounter = COUNTER_TYPES[Math.floor(Math.random() * COUNTER_TYPES.length)];
    
    setChallengeTargetNum(randNum);
    setChallengeTargetCounter(randCounter);
    setChallengeFeedback(null);
    setChallengeMode(true);
  };

  const submitChallenge = () => {
    if (activeNumber === challengeTargetNum && activeCounter.id === challengeTargetCounter.id) {
      setChallengeFeedback('correct');
      playTTS(activeCounter.phonetics[activeNumber].kana);

      // Reward +4G G-Coins
      const reward = 4;
      setEarnedCoins(prev => prev + reward);
      const coinId = Date.now();
      setFloatCoins(prev => [...prev, { id: coinId, amount: reward }]);
      setTimeout(() => {
        setFloatCoins(prev => prev.filter(c => c.id !== coinId));
      }, 1500);

      const newGlobalCoins = (coins || 0) + reward;
      setCoins(newGlobalCoins);
      if (user) {
        setDoc(doc(db, "users", user.uid), { coins: newGlobalCoins }, { merge: true });
      }

      setTimeout(() => {
        setChallengeMode(false);
      }, 1500);
    } else {
      setChallengeFeedback('wrong');
      setTimeout(() => {
        setChallengeFeedback(null);
      }, 1500);
    }
  };

  const counterStyles = `
    .counter-backdrop {
      background: radial-gradient(circle at top, #0f172a 0%, #060919 100%) !important;
      backdrop-filter: blur(20px) !important;
      font-family: 'Outfit', 'Inter', sans-serif !important;
    }
    .counter-panel {
      background: rgba(255, 255, 255, 0.03) !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      border-radius: 24px !important;
      padding: 20px !important;
      display: flex !important;
      flex-direction: column !important;
      box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3) !important;
      backdrop-filter: blur(4px) !important;
      height: 100% !important;
      box-sizing: border-box !important;
    }
    .counter-wheel {
      background: rgba(12, 16, 36, 0.6) !important;
      border: 1px solid rgba(255, 255, 255, 0.04) !important;
      border-radius: 16px !important;
      padding: 10px !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      max-height: 260px !important;
      overflow-y: auto !important;
      box-sizing: border-box !important;
    }
    .counter-wheel-btn-num {
      width: 100% !important;
      padding: 10px 0 !important;
      text-align: center !important;
      border-radius: 12px !important;
      font-weight: 900 !important;
      font-size: 1.125rem !important;
      border: 1px solid transparent !important;
      background: rgba(255, 255, 255, 0.03) !important;
      color: #9ca3af !important;
      cursor: pointer !important;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1) !important;
      margin-bottom: 6px !important;
    }
    .counter-wheel-btn-num:hover {
      background: rgba(255, 255, 255, 0.08) !important;
      color: #fff !important;
    }
    .counter-wheel-btn-num-active {
      background: rgba(245, 158, 11, 0.15) !important;
      border-color: rgba(245, 158, 11, 0.5) !important;
      color: #fbbf24 !important;
      box-shadow: 0 0 12px rgba(245, 158, 11, 0.2) !important;
    }
    .counter-wheel-btn-type {
      width: 100% !important;
      padding: 10px 4px !important;
      text-align: center !important;
      border-radius: 12px !important;
      font-weight: 700 !important;
      font-size: 0.75rem !important;
      border: 1px solid transparent !important;
      background: rgba(255, 255, 255, 0.03) !important;
      color: #9ca3af !important;
      cursor: pointer !important;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1) !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 2px !important;
      margin-bottom: 6px !important;
    }
    .counter-wheel-btn-type:hover {
      background: rgba(255, 255, 255, 0.08) !important;
      color: #fff !important;
    }
    .counter-wheel-btn-type-active {
      background: rgba(56, 189, 248, 0.15) !important;
      border-color: rgba(56, 189, 248, 0.5) !important;
      color: #38bdf8 !important;
      box-shadow: 0 0 12px rgba(56, 189, 248, 0.2) !important;
    }
    .counter-display-card {
      width: 100% !important;
      min-height: 140px !important;
      background: rgba(12, 16, 36, 0.6) !important;
      border: 1px solid rgba(255, 255, 255, 0.04) !important;
      border-radius: 16px !important;
      padding: 16px !important;
      display: flex !important;
      flex-wrap: wrap !important;
      gap: 8px !important;
      align-items: center !important;
      justify-content: center !important;
      position: relative !important;
      overflow: hidden !important;
      box-sizing: border-box !important;
    }
    .counter-btn-play {
      width: 100% !important;
      background: rgba(255, 255, 255, 0.03) !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      padding: 12px !important;
      border-radius: 16px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 8px !important;
      font-size: 0.75rem !important;
      font-weight: 700 !important;
      color: #e5e7eb !important;
      cursor: pointer !important;
      transition: all 0.25s ease !important;
    }
    .counter-btn-play:hover {
      background: rgba(255, 255, 255, 0.08) !important;
      border-color: rgba(255, 255, 255, 0.15) !important;
      transform: translateY(-1px) !important;
    }
    .counter-feedback-correct {
      position: absolute !important;
      inset: 0 !important;
      background: rgba(6, 78, 59, 0.95) !important;
      backdrop-filter: blur(8px) !important;
      border-radius: 24px !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      justify-content: center !important;
      text-align: center !important;
      z-index: 10 !important;
      padding: 16px !important;
      border: 1px solid rgba(16, 185, 129, 0.4) !important;
    }
    .counter-feedback-wrong {
      position: absolute !important;
      inset: 0 !important;
      background: rgba(159, 18, 57, 0.95) !important;
      backdrop-filter: blur(8px) !important;
      border-radius: 24px !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      justify-content: center !important;
      text-align: center !important;
      z-index: 10 !important;
      padding: 16px !important;
      border: 1px solid rgba(244, 63, 94, 0.4) !important;
    }
    .counter-scrollbar::-webkit-scrollbar {
      width: 4px !important;
    }
    .counter-scrollbar::-webkit-scrollbar-track {
      background: transparent !important;
    }
    .counter-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.15) !important;
      border-radius: 10px !important;
    }
    .counter-scrollbar::-webkit-scrollbar-thumb:hover {
      background: rgba(255, 255, 255, 0.25) !important;
    }
  `;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 counter-backdrop z-[9999] flex flex-col items-center justify-start overflow-y-auto px-4 py-8 text-white select-none"
      style={{ zIndex: 9999 }}
    >
      <style>{counterStyles}</style>

      {/* Dynamic Floating Coins */}
      <AnimatePresence>
        {floatCoins.map((fc) => (
          <motion.div
            key={fc.id}
            initial={{ opacity: 1, y: 100, scale: 0.8 }}
            animate={{ opacity: 0, y: -200, scale: 1.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="absolute z-[10000] text-amber-400 font-extrabold text-3xl flex items-center gap-2 pointer-events-none"
            style={{ left: '50%', transform: 'translateX(-50%)', top: '40%' }}
          >
            🪙 +{fc.amount}G
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Header */}
      <div style={{ width: '100%', maxWidth: '896px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <div>
          <span style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', color: '#fbbf24', border: '1px solid rgba(245, 158, 11, 0.3)', fontSize: '0.75rem', padding: '4px 12px', borderRadius: '9999px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            🏛️ N5 Premium Academy
          </span>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '800', background: 'linear-gradient(to right, #fbbf24, #f97316, #fde047)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginTop: '4px' }}>
            助数詞ビルドシミュレーター <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#9ca3af', display: 'inline-block', marginLeft: '8px' }}>(Smart Counter Builder)</span>
          </h1>
        </div>
        <button
          onClick={onClose}
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold',
            fontSize: '1.125rem',
            color: '#fff',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
        >
          ✕
        </button>
      </div>

      <div style={{ width: '100%', maxWidth: '896px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', alignItems: 'stretch' }}>
        {/* Left column: Drum Rotary Wheels */}
        <div className="counter-panel">
          <h3 style={{ fontSize: '0.875rem', fontWeight: '800', color: '#fcd34d', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', paddingBottom: '8px', marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>🎡 ダイヤルビルド (Selector Wheels)</span>
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', flex: 1 }}>
            {/* Number Wheel Dial */}
            <div className="counter-wheel counter-scrollbar">
              <span style={{ fontSize: '10px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 'bold', marginBottom: '8px' }}>Number</span>
              <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
                {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => {
                  const isSelected = num === activeNumber;
                  return (
                    <button
                      key={num}
                      onClick={() => handleWheelNumberChange(num)}
                      className={`counter-wheel-btn-num ${isSelected ? 'counter-wheel-btn-num-active' : ''}`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Counter Type Wheel Dial */}
            <div className="counter-wheel counter-scrollbar">
              <span style={{ fontSize: '10px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 'bold', marginBottom: '8px' }}>Counter</span>
              <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
                {COUNTER_TYPES.map((c) => {
                  const isSelected = c.id === activeCounter.id;
                  return (
                    <button
                      key={c.id}
                      onClick={() => handleWheelCounterChange(c)}
                      className={`counter-wheel-btn-type ${isSelected ? 'counter-wheel-btn-type-active' : ''}`}
                    >
                      <span style={{ fontSize: '1.25rem' }}>{c.emoji}</span>
                      <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', width: '100%', maxWidth: '80px' }}>{c.name.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Middle column: Visualized Quantity Illustration & Output */}
        <div className="counter-panel" style={{ justifyContent: 'space-between', alignItems: 'center', textAlign: 'center', minHeight: '380px', position: 'relative' }}>
          {challengeFeedback === 'correct' && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="counter-feedback-correct"
            >
              <span style={{ fontSize: '1.875rem', fontWeight: '900', color: '#34d399', marginBottom: '8px' }}>✨ PERFECT! ✨</span>
              <p style={{ fontSize: '1.125rem', fontWeight: '900', color: '#34d399', margin: '4px 0' }}>正解！+4G獲得</p>
              <p style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Challenge Solved Correctly!</p>
            </motion.div>
          )}

          {challengeFeedback === 'wrong' && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="counter-feedback-wrong"
            >
              <span style={{ fontSize: '1.875rem', fontWeight: '900', color: '#f43f5e', marginBottom: '8px' }}>❌ Try Again ❌</span>
              <p style={{ fontSize: '1.125rem', fontWeight: '900', color: '#f43f5e', margin: '4px 0' }}>数が違うか単位が違います</p>
              <p style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Mismatch. Adjust dials to match the goal!</p>
            </motion.div>
          )}

          <div style={{ width: '100%' }}>
            <h3 style={{ width: '100%', fontSize: '0.875rem', fontWeight: '800', color: '#fcd34d', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', paddingBottom: '8px', marginBottom: '16px', textAlign: 'left' }}>
              📦 数量の可視化 (Visual Quantity)
            </h3>

            {/* Quantity Emojis Display Card */}
            <div className="counter-display-card">
              {Array.from({ length: activeNumber }).map((_, idx) => (
                <motion.span
                  key={idx}
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  style={{ fontSize: '2.25rem', filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.5))' }}
                >
                  {activeCounter.emoji}
                </motion.span>
              ))}
            </div>

            {/* Pronunciation result banner */}
            <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontSize: '2rem', fontWeight: '900', color: '#fbbf24', letterSpacing: '0.05em' }}>
                {phoneticResult?.kana}
              </span>
              <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#9ca3af', fontStyle: 'italic' }}>
                {phoneticResult?.romaji}
              </span>
              <div style={{ marginTop: '8px' }}>
                <span style={{ fontSize: '11px', backgroundColor: 'rgba(255, 255, 255, 0.05)', padding: '4px 12px', borderRadius: '9999px', border: '1px solid rgba(255, 255, 255, 0.05)', color: '#9ca3af', fontWeight: 'bold' }}>
                  Quantity: {activeNumber} • Unit: {activeCounter.name.split(' ')[0]}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => playTTS(phoneticResult?.kana)}
            className="counter-btn-play"
          >
            🔊 音声を聴く (Listen Pronunciation)
          </button>
        </div>

        {/* Right column: Target Challenge Mini-Game */}
        <div className="counter-panel" style={{ justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: '0.875rem', fontWeight: '800', color: '#38bdf8', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', paddingBottom: '8px', marginBottom: '16px' }}>
              🎯 カウンターチャレンジ (Game Mode)
            </h3>

            <AnimatePresence mode="wait">
              {challengeMode ? (
                <motion.div
                  key="challenge_active"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
                >
                  <div style={{ backgroundColor: 'rgba(56, 189, 248, 0.05)', border: '1px solid rgba(56, 189, 248, 0.2)', padding: '16px', borderRadius: '16px', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span style={{ fontSize: '10px', fontWeight: '900', color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                      Target Goal
                    </span>
                    
                    {/* Goal illustration */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center', justifyContent: 'center', padding: '10px', backgroundColor: 'rgba(12, 16, 36, 0.6)', borderRadius: '12px' }}>
                      {Array.from({ length: challengeTargetNum }).map((_, idx) => (
                        <span key={idx} style={{ fontSize: '1.5rem' }}>
                          {challengeTargetCounter.emoji}
                        </span>
                      ))}
                    </div>

                    <p style={{ fontSize: '0.75rem', color: '#d1d5db', lineHeight: '1.5', margin: '4px 0 0 0' }}>
                      Spin the dials on the left to build the correct counter for this quantity and object type!
                    </p>
                  </div>

                  <button
                    onClick={submitChallenge}
                    style={{
                      width: '100%',
                      background: 'linear-gradient(to right, #10b981, #0d9488)',
                      border: 'none',
                      color: '#fff',
                      fontWeight: 'bold',
                      fontSize: '0.875rem',
                      padding: '12px 0',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      boxShadow: '0 4px 12px rgba(16,185,129,0.2)',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    🚀 回答を送信 (Submit Match)
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="challenge_menu"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ textAlign: 'center', padding: '24px 0', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}
                >
                  <span style={{ fontSize: '3rem', animation: 'bounce 1s infinite' }}>🎲</span>
                  <p style={{ fontSize: '0.75rem', color: '#9ca3af', lineHeight: '1.6', margin: 0 }}>
                    Test your N5 counter knowledge! Match randomized quantity cards by aligning the dials correctly. Complete to earn +4G coins!
                  </p>

                  <button
                    onClick={startChallenge}
                    style={{
                      width: '100%',
                      background: 'linear-gradient(to right, #38bdf8, #4f46e5)',
                      border: 'none',
                      color: '#fff',
                      fontWeight: 'bold',
                      fontSize: '0.875rem',
                      padding: '12px 0',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      boxShadow: '0 4px 12px rgba(56,189,248,0.25)',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    🎮 チャレンジを開始 (Play Challenge)
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)', padding: '12px', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.05)', fontSize: '11px', lineHeight: '1.5', color: '#9ca3af', marginTop: '16px' }}>
            <span style={{ fontWeight: '800', color: '#38bdf8', display: 'block', marginBottom: '4px' }}>📢 Counter Usage:</span>
            {activeCounter.usage}
          </div>
        </div>
      </div>

      {/* Footer controls */}
      <div style={{ width: '100%', maxWidth: '896px', backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '16px', marginTop: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '11px', color: '#9ca3af', gap: '16px' }}>
        <span>💡 Tips: Notice how numbers like 3, 6, 8, and 10 trigger irregular sound mutations (e.g. roppon, sanbiki).</span>
        <button
          onClick={onClose}
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '8px 24px',
            borderRadius: '12px',
            fontWeight: 'bold',
            fontSize: '11px',
            color: '#fff',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            whiteSpace: 'nowrap'
          }}
        >
          Close Simulator
        </button>
      </div>
    </motion.div>
  );
}
