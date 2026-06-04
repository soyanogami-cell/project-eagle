import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';

const PUZZLES = [
  {
    id: 1,
    sentence: ['わたし', 'slot1', '日本ご', 'slot2', 'べんきょうします。'],
    english: 'I study Japanese.',
    slots: {
      slot1: { correct: ['は'], answer: '' },
      slot2: { correct: ['を'], answer: '' }
    },
    hint: 'は indicates the topic (I), を indicates the direct object (Japanese).'
  },
  {
    id: 2,
    sentence: ['ともだち', 'slot1', 'あいました。'],
    english: 'I met a friend.',
    slots: {
      slot1: { correct: ['に'], answer: '' }
    },
    hint: 'The verb 会う (あう - to meet) always takes the destination/target particle に.'
  },
  {
    id: 3,
    sentence: ['きっさてん', 'slot1', 'コーヒー', 'slot2', 'のみました。'],
    english: 'I drank coffee at a cafe.',
    slots: {
      slot1: { correct: ['で'], answer: '' },
      slot2: { correct: ['を'], answer: '' }
    },
    hint: 'で marks the location of action (cafe), を marks direct object (coffee).'
  },
  {
    id: 4,
    sentence: ['としょかん', 'slot1', 'いきます。'],
    english: 'I go to the library.',
    slots: {
      slot1: { correct: ['へ', 'に'], answer: '' }
    },
    hint: 'Either へ (direction) or に (destination) works with movement verbs like いきむ/いきます.'
  },
  {
    id: 5,
    sentence: ['あした、日本', 'slot1', 'ともだち', 'slot2', 'いきます。'],
    english: 'Tomorrow, I will go to Japan with my friend.',
    slots: {
      slot1: { correct: ['へ', 'に'], answer: '' },
      slot2: { correct: ['と'], answer: '' }
    },
    hint: 'へ/に indicates movement destination. と indicates "together with" (friend).'
  },
  {
    id: 6,
    sentence: ['つくえ', 'slot1', 'うえ', 'slot2', '本', 'slot3', 'あります。'],
    english: 'There is a book on top of the desk.',
    slots: {
      slot1: { correct: ['の'], answer: '' },
      slot2: { correct: ['に'], answer: '' },
      slot3: { correct: ['が'], answer: '' }
    },
    hint: 'の connects nouns (desk\'s top), に indicates location of existence, が marks the subject being present (book).'
  },
  {
    id: 7,
    sentence: ['あね', 'slot1', 'せ', 'slot2', 'たかいです。'],
    english: 'My older sister is tall (literally: As for my sister, her height is high).',
    slots: {
      slot1: { correct: ['は'], answer: '' },
      slot2: { correct: ['が'], answer: '' }
    },
    hint: 'は marks the main topic (sister), while が marks the sub-subject (height).'
  },
  {
    id: 8,
    sentence: ['デパート', 'slot1', 'かいもの', 'slot2', 'しました。'],
    english: 'I did shopping at the department store.',
    slots: {
      slot1: { correct: ['で'], answer: '' },
      slot2: { correct: ['を'], answer: '' }
    },
    hint: 'で indicates location of action (department store), を indicates the object of the verb しました.'
  },
  {
    id: 9,
    sentence: ['日曜日', 'slot1', 'テニス', 'slot2', 'しました。'],
    english: 'I played tennis on Sunday.',
    slots: {
      slot1: { correct: ['に'], answer: '' },
      slot2: { correct: ['を'], answer: '' }
    },
    hint: 'に specifies the exact time of action (Sunday), を indicates direct object (tennis).'
  },
  {
    id: 10,
    sentence: ['いぬ', 'slot1', 'にわ', 'slot2', 'います。'],
    english: 'The dog is in the garden.',
    slots: {
      slot1: { correct: ['が'], answer: '' },
      slot2: { correct: ['に'], answer: '' }
    },
    hint: 'が specifies the subject (dog), に specifies location of existence (garden) for living objects (います).'
  }
];

const PARTICLES = ['は', 'が', 'を', 'に', 'で', 'へ', 'と', 'の'];

export default function ParticlesSandbox({ onClose }) {
  const { user, coins, setCoins } = useContext(AppContext);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [activeSlot, setActiveSlot] = useState(null);
  const [puzzleState, setPuzzleState] = useState(JSON.parse(JSON.stringify(PUZZLES[0])));
  const [feedback, setFeedback] = useState(null); // 'correct' | 'wrong'
  const [earnedCoins, setEarnedCoins] = useState(0);
  const [floatCoins, setFloatCoins] = useState([]);
  const [showHint, setShowHint] = useState(false);

  // Initialize/Load puzzle
  useEffect(() => {
    const freshPuzzle = JSON.parse(JSON.stringify(PUZZLES[currentIdx]));
    setPuzzleState(freshPuzzle);
    setFeedback(null);
    setShowHint(false);
    
    // Auto-select first slot
    const slots = Object.keys(freshPuzzle.slots);
    if (slots.length > 0) {
      setActiveSlot(slots[0]);
    }
  }, [currentIdx]);

  // Pronunciation feedback
  const playSound = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Place a particle into the active slot
  const handleParticleClick = (particle) => {
    if (!activeSlot || feedback) return;

    const updated = { ...puzzleState };
    updated.slots[activeSlot].answer = particle;
    setPuzzleState(updated);

    // Auto-advance to next empty slot if exists
    const allSlots = Object.keys(updated.slots);
    const nextEmpty = allSlots.find(k => k !== activeSlot && updated.slots[k].answer === '');
    if (nextEmpty) {
      setActiveSlot(nextEmpty);
    }
  };

  // Validate the current sandbox layout
  const handleCheckAnswers = () => {
    const slots = puzzleState.slots;
    let allCorrect = true;

    Object.keys(slots).forEach((key) => {
      const slot = slots[key];
      const isOk = slot.correct.includes(slot.answer);
      if (!isOk) allCorrect = false;
    });

    if (allCorrect) {
      setFeedback('correct');
      
      // Build full spoken sentence
      const spoken = puzzleState.sentence.map(part => {
        if (part.startsWith('slot')) {
          return puzzleState.slots[part].answer;
        }
        return part;
      }).join('');
      playSound(spoken);

      // Award Coins
      const goldPayout = 5;
      const newGlobalCoins = (coins || 0) + goldPayout;
      setEarnedCoins(prev => prev + goldPayout);
      setCoins(newGlobalCoins);

      // Coin Float animation trigger
      const coinId = Date.now();
      setFloatCoins(prev => [...prev, { id: coinId, amount: goldPayout }]);
      setTimeout(() => {
        setFloatCoins(prev => prev.filter(c => c.id !== coinId));
      }, 1500);

      if (user) {
        setDoc(doc(db, "users", user.uid), { coins: newGlobalCoins }, { merge: true });
      }
    } else {
      setFeedback('wrong');
      setTimeout(() => {
        setFeedback(null);
      }, 2000);
    }
  };

  // Skip or go to next
  const handleNext = () => {
    if (currentIdx < PUZZLES.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      // Loop back
      setCurrentIdx(0);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(8, 11, 26, 0.96)',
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
      <style>{`
        .particle-chip {
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .particle-chip:hover {
          transform: translateY(-3px) scale(1.05);
          box-shadow: 0 8px 18px rgba(0, 229, 255, 0.2);
          border-color: #00e5ff;
        }
        .particle-chip:active {
          transform: translateY(0) scale(0.98);
        }
        .slot-btn {
          transition: all 0.2s;
        }
        .slot-btn:hover {
          background: rgba(255,255,255,0.08);
        }
        .slot-active {
          border: 2px solid #00e5ff !important;
          background: rgba(0, 229, 255, 0.1) !important;
          box-shadow: 0 0 15px rgba(0,229,255,0.25);
        }
        .sandbox-chick-wiggle {
          animation: chick-wiggle 1s ease-in-out infinite alternate;
        }
        @keyframes chick-wiggle {
          0% { transform: rotate(-3deg) translateY(0); }
          100% { transform: rotate(3deg) translateY(-5px); }
        }
        @keyframes coin-float-sandbox {
          0% { transform: translateY(0) scale(0.8); opacity: 0; }
          20% { opacity: 1; }
          100% { transform: translateY(-110px) scale(1.4); opacity: 0; }
        }
        .sandbox-coin-float {
          position: absolute;
          animation: coin-float-sandbox 1.4s ease-out forwards;
          color: #ffd700;
          font-weight: 900;
          font-size: 1.6rem;
          text-shadow: 0 0 12px rgba(255,215,0,0.8);
          pointer-events: none;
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
          <h2 style={{ margin: 0, fontSize: '1.45rem', fontWeight: '900', background: 'linear-gradient(45deg, #00FF87, #00E5FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            🧩 Visual Particles Sandbox
          </h2>
          <span style={{
            background: 'rgba(255,255,255,0.08)',
            padding: '5px 12px',
            borderRadius: '20px',
            fontSize: '0.85em',
            fontWeight: 'bold',
            color: 'rgba(255,255,255,0.6)'
          }}>
            Puzzle {currentIdx + 1} / {PUZZLES.length}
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
          ❌ Close Sandbox
        </button>
      </div>

      {/* Main Container */}
      <div style={{
        width: '100%',
        maxWidth: '800px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        marginTop: '60px'
      }}>
        {/* Sentence Puzzle Card */}
        <div style={{
          background: 'rgba(16, 20, 38, 0.75)',
          border: '1.5px solid rgba(255,255,255,0.06)',
          borderRadius: '28px',
          padding: '40px 30px',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          boxShadow: '0 20px 45px rgba(0,0,0,0.4)',
          position: 'relative',
          marginBottom: '30px',
          overflow: 'hidden'
        }}>
          {/* Floating Coin Trigger */}
          <AnimatePresence>
            {floatCoins.map(coin => (
              <span key={coin.id} className="sandbox-coin-float" style={{ top: '35%' }}>
                +🪙 {coin.amount} G
              </span>
            ))}
          </AnimatePresence>

          <div style={{ fontSize: '3rem', marginBottom: '15px' }} className="sandbox-chick-wiggle">🐣</div>
          
          <h3 style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1.5px', margin: '0 0 20px 0' }}>
            Tap the empty slots and insert correct particles!
          </h3>

          {/* Interactive Sentence Layout */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '12px',
            fontSize: '2rem',
            fontWeight: '900',
            lineHeight: '2.5',
            color: '#fff',
            marginBottom: '20px'
          }}>
            {puzzleState.sentence.map((part, index) => {
              if (part.startsWith('slot')) {
                const isChosen = activeSlot === part;
                const answerValue = puzzleState.slots[part].answer;
                return (
                  <button
                    key={index}
                    onClick={() => setActiveSlot(part)}
                    className={`slot-btn ${isChosen ? 'slot-active' : ''}`}
                    disabled={feedback === 'correct'}
                    style={{
                      minWidth: '70px',
                      height: '52px',
                      background: 'rgba(255,255,255,0.03)',
                      border: '2px dashed rgba(255,255,255,0.2)',
                      borderRadius: '12px',
                      color: '#00E5FF',
                      fontSize: '1.6rem',
                      fontWeight: '900',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      margin: '0 4px',
                      verticalAlign: 'middle',
                      outline: 'none'
                    }}
                  >
                    {answerValue || '？'}
                  </button>
                );
              }
              return <span key={index}>{part}</span>;
            })}
          </div>

          {/* English translation translation */}
          <div style={{
            fontSize: '1.25rem',
            fontWeight: 'bold',
            color: '#c3c7db',
            marginBottom: '15px'
          }}>
            "{puzzleState.english}"
          </div>

          {/* Feedback overlays */}
          {feedback === 'correct' && (
            <div style={{
              position: 'absolute',
              top: 0, left: 0, right: 0, bottom: 0,
              background: 'rgba(46, 204, 113, 0.16)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '4rem',
              fontWeight: '950',
              color: '#2ecc71',
              zIndex: 5
            }}>
              🎉 EXCELLENT!
            </div>
          )}

          {feedback === 'wrong' && (
            <div style={{
              position: 'absolute',
              top: 0, left: 0, right: 0, bottom: 0,
              background: 'rgba(231, 76, 60, 0.16)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '4rem',
              fontWeight: '950',
              color: '#e74c3c',
              zIndex: 5
            }}>
              ❌ TRY AGAIN
            </div>
          )}
        </div>

        {/* Particles Tray */}
        <div style={{
          background: 'rgba(16, 20, 38, 0.55)',
          border: '1.5px solid rgba(255,255,255,0.06)',
          borderRadius: '24px',
          padding: '24px 30px',
          width: '100%',
          textAlign: 'center',
          marginBottom: '30px'
        }}>
          <div style={{ fontSize: '0.85em', color: 'rgba(255,255,255,0.4)', fontWeight: 'bold', marginBottom: '15px', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Particles Tray
          </div>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '12px'
          }}>
            {PARTICLES.map(particle => (
              <button
                key={particle}
                className="particle-chip"
                onClick={() => handleParticleClick(particle)}
                disabled={feedback === 'correct'}
                style={{
                  width: '60px',
                  height: '60px',
                  background: 'rgba(20, 24, 46, 0.65)',
                  border: '1.5px solid rgba(255,255,255,0.08)',
                  borderRadius: '16px',
                  fontSize: '1.5rem',
                  fontWeight: '900',
                  color: '#fff',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {particle}
              </button>
            ))}
          </div>
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', gap: '20px', width: '100%', justifyContent: 'center' }}>
          <button
            onClick={() => setShowHint(!showHint)}
            style={{
              background: showHint ? 'rgba(241, 196, 15, 0.2)' : 'rgba(255,255,255,0.06)',
              border: `1.5px solid ${showHint ? '#f1c40f' : 'rgba(255,255,255,0.15)'}`,
              color: showHint ? '#f1c40f' : '#fff',
              padding: '14px 28px',
              borderRadius: '30px',
              fontWeight: '900',
              cursor: 'pointer',
              fontSize: '1rem',
              transition: 'all 0.2s'
            }}
          >
            💡 {showHint ? 'Hide Hint' : 'Show Hint'}
          </button>

          {feedback === 'correct' ? (
            <button
              onClick={handleNext}
              style={{
                background: 'linear-gradient(135deg, #00FF87, #00E5FF)',
                border: 'none',
                color: '#080b1a',
                padding: '14px 36px',
                borderRadius: '30px',
                fontWeight: '900',
                cursor: 'pointer',
                fontSize: '1rem',
                boxShadow: '0 8px 25px rgba(0, 229, 255, 0.3)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              ⏭️ Next Puzzle
            </button>
          ) : (
            <button
              onClick={handleCheckAnswers}
              disabled={Object.values(puzzleState.slots).some(s => s.answer === '')}
              style={{
                background: 'linear-gradient(135deg, #00FF87, #00E5FF)',
                border: 'none',
                color: '#080b1a',
                padding: '14px 45px',
                borderRadius: '30px',
                fontWeight: '900',
                cursor: 'pointer',
                fontSize: '1rem',
                boxShadow: '0 8px 25px rgba(0, 229, 255, 0.3)',
                opacity: Object.values(puzzleState.slots).some(s => s.answer === '') ? 0.5 : 1
              }}
            >
              🧐 Check Answers
            </button>
          )}
        </div>

        {/* Dynamic Hint Panel */}
        <AnimatePresence>
          {showHint && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              style={{
                background: 'rgba(241, 196, 15, 0.08)',
                borderLeft: '4px solid #f1c40f',
                padding: '16px 20px',
                borderRadius: '0 16px 16px 0',
                width: '100%',
                marginTop: '25px',
                fontSize: '0.92rem',
                lineHeight: '1.5',
                color: '#fbe282'
              }}
            >
              <strong>💡 HINT:</strong> {puzzleState.hint}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
