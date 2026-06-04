import React, { useState, useEffect, useRef, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import { n5_conjugations } from '../data/questions_n5_conjugations';
import { hiraToRomaji, formatWithFurigana, renderGrammarColoredText } from '../utils/textUtils';
import { motion } from 'framer-motion';

// Define the 8 key grammatical categories for N5 Conjugation
const CATEGORIES = [
  { id: 'te', label: 'て形 / 進行 / 順序', hira: 'て・で・てから', color: '#3498db', bg: 'rgba(52, 152, 219, 0.15)' },
  { id: 'nai', label: 'ない形 / 否定依頼', hira: 'ないで ください', color: '#e74c3c', bg: 'rgba(231, 76, 60, 0.15)' },
  { id: 'ta', label: 'た形 / 経験 / たり', hira: 'たことが・たりする', color: '#9b59b6', bg: 'rgba(155, 89, 182, 0.15)' },
  { id: 'tai', label: 'たい形 / 願望', hira: 'たい・たくない', color: '#e67e22', bg: 'rgba(230, 126, 34, 0.15)' },
  { id: 'dict', label: '辞書形 / 可能 / 前に', hira: 'ことができる・前に', color: '#2ecc71', bg: 'rgba(46, 204, 113, 0.15)' },
  { id: 'suggest', label: 'ましょう / ませんか', hira: '誘い・提案', color: '#1abc9c', bg: 'rgba(26, 188, 156, 0.15)' },
  { id: 'perm', label: '許可・禁止', hira: 'てもいい・てはいけない', color: '#f1c40f', bg: 'rgba(241, 196, 15, 0.15)' },
  { id: 'become', label: 'なる（変化）', hira: '〜になります・なりました', color: '#e84393', bg: 'rgba(232, 67, 147, 0.15)' }
];

const getConjugationType = (text) => {
  if (!text) return 'other';
  // 1. Most specific permissions/prohibitions first (perm form)
  if (text.includes('ても いい') || text.includes('ては いけません') || text.includes('ても いいですか') || text.includes('ては いけない')) {
    return 'perm';
  }
  // 2. Specific 'tai' forms (including negative 'たくない') MUST precede general 'nai'!
  if (text.includes('たい') || text.includes('たくない') || text.includes('たく ない')) {
    return 'tai';
  }
  // 3. Specific past experience/tari forms MUST precede general 'te'!
  if (text.includes('た ことが') || text.includes('たことが') || text.includes('たり')) {
    return 'ta';
  }
  // 4. Suggestion forms
  if (text.includes('ましょう') || text.includes('ませんか')) {
    return 'suggest';
  }
  // 5. Become forms (verbs and adjectives transformations)
  if (text.includes('なる') || text.includes('なり') || text.includes('くなら') || text.includes('くなっ')) {
    return 'become';
  }
  // 6. Dictionary/ability forms (must match standard N5 verbs constructs to avoid overlapping 'こと' matches)
  if (
    text.includes('ること') || text.includes('る ことが') || 
    text.includes('う ことが') || text.includes('む ことが') || 
    text.includes('く ことが') || text.includes('ぐ ことが') || 
    text.includes('ぶ ことが') || text.includes('つ ことが') || 
    text.includes('ぬ ことが') || text.includes('す ことが') || 
    text.includes('前に') || text.includes('まえに')
  ) {
    return 'dict';
  }
  // 7. General negative request/action (nai-form)
  if (text.includes('ない')) {
    return 'nai';
  }
  // 8. General te-form
  if (text.includes('て') || text.includes('で') || text.includes('たら') || text.includes('てから')) {
    return 'te';
  }
  return 'other';
};

export default function N5ConjugationTrainer({ onClose }) {
  const { user, coins, setCoins, uiLang } = useContext(AppContext);
  const [gameStarted, setGameStarted] = useState(false);
  const [shuffledCards, setShuffledCards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(7);
  const [isGameOver, setIsGameOver] = useState(false);
  const [feedback, setFeedback] = useState(null); // 'correct' | 'wrong' | 'timeout'
  const [correctCount, setCorrectCount] = useState(0);
  const [earnedCoins, setEarnedCoins] = useState(0);
  
  // Local storage based ruby mode (synced with QuizView)
  const [rubyMode, setRubyMode] = useState(() => {
    return localStorage.getItem('n5RubyMode') || 'hiragana';
  });

  const timerRef = useRef(null);
  const cardRef = useRef(null);

  // Keyboard controls listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!gameStarted || isGameOver || feedback) return;
      const key = e.key;
      // Map 1-8 keys to categories
      if (key >= '1' && key <= '8') {
        const idx = parseInt(key) - 1;
        if (CATEGORIES[idx]) {
          handleAnswer(CATEGORIES[idx].id);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameStarted, isGameOver, feedback, currentIndex, shuffledCards]);

  // Start/Restart Game
  const startGame = () => {
    // Shuffle N5 conjugation list
    const shuffled = [...n5_conjugations]
      .filter(item => getConjugationType(item.kanji[0] || item.hiragana[0]) !== 'other')
      .sort(() => Math.random() - 0.5);
    
    setShuffledCards(shuffled);
    setCurrentIndex(0);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setTimeLeft(7);
    setIsGameOver(false);
    setFeedback(null);
    setCorrectCount(0);
    setEarnedCoins(0);
    setGameStarted(true);
  };

  // Timer loop
  useEffect(() => {
    if (!gameStarted || isGameOver || feedback) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameStarted, isGameOver, feedback, currentIndex]);

  const handleTimeout = () => {
    setFeedback('timeout');
    setCombo(0);
    
    // Auto proceed after 2 seconds
    setTimeout(() => {
      nextCard();
    }, 2000);
  };

  const handleAnswer = (selectedId) => {
    if (feedback) return; // Prevent double clicking
    
    const currentCard = shuffledCards[currentIndex];
    const correctId = getConjugationType(currentCard.kanji[0] || currentCard.hiragana[0]);
    
    if (selectedId === correctId) {
      setFeedback('correct');
      const newScore = score + 10;
      const newCombo = combo + 1;
      setScore(newScore);
      setCombo(newCombo);
      if (newCombo > maxCombo) setMaxCombo(newCombo);
      setCorrectCount(prev => prev + 1);

      // G-Coin payout (Base + Combo Bonus)
      // N5 Beginner Boost (1.5x coins) applied
      let baseGold = 2; // base gold per correct answer
      let comboBonus = 0;
      if (newCombo % 5 === 0) {
        comboBonus = 5; // extra gold every 5 combos
      }
      
      const totalGoldAdd = Math.round((baseGold + comboBonus) * 1.5);
      setEarnedCoins(prev => prev + totalGoldAdd);
      
      const newGlobalCoins = (coins || 0) + totalGoldAdd;
      setCoins(newGlobalCoins);
      if (user) {
        setDoc(doc(db, "users", user.uid), { coins: newGlobalCoins }, { merge: true });
      }

    } else {
      setFeedback('wrong');
      setCombo(0);
      
      // Vibrate card element on wrong answer
      if (cardRef.current) {
        cardRef.current.classList.add('shake-anim');
        setTimeout(() => {
          if (cardRef.current) cardRef.current.classList.remove('shake-anim');
        }, 500);
      }
    }

    // Auto proceed after 1.8 seconds
    setTimeout(() => {
      nextCard();
    }, 1800);
  };

  const nextCard = () => {
    setFeedback(null);
    setTimeLeft(7);
    if (currentIndex + 1 >= shuffledCards.length || currentIndex >= 29) {
      // End game after 30 cards or pool exhaustion
      setIsGameOver(true);
    } else {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const currentCard = shuffledCards[currentIndex];
  const correctId = currentCard ? getConjugationType(currentCard.kanji[0] || currentCard.hiragana[0]) : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(10, 15, 30, 0.95)',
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
      {/* CSS Animation injection */}
      <style>{`
        .shake-anim {
          animation: trainer-shake 0.5s ease-in-out;
        }
        @keyframes trainer-shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
          20%, 40%, 60%, 80% { transform: translateX(10px); }
        }
        .correct-pulse {
          box-shadow: 0 0 40px rgba(46, 204, 113, 0.4);
          border: 3px solid #2ecc71 !important;
        }
        .wrong-pulse {
          box-shadow: 0 0 40px rgba(231, 76, 60, 0.4);
          border: 3px solid #e74c3c !important;
        }
        .timeout-pulse {
          box-shadow: 0 0 40px rgba(241, 196, 15, 0.4);
          border: 3px solid #f1c40f !important;
        }
        .btn-trainer-option {
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .btn-trainer-option:hover:not(:disabled) {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
        }
        .btn-trainer-option:active {
          transform: translateY(0) scale(0.98);
        }
        .btn-trainer-option:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
        .coin-float-trainer {
          position: absolute;
          animation: float-up-coin 1.5s ease-out forwards;
          color: #ffd700;
          font-weight: 900;
          font-size: 1.5rem;
          text-shadow: 0 0 10px rgba(255,215,0,0.8);
          pointer-events: none;
        }
        @keyframes float-up-coin {
          0% { transform: translateY(0) scale(0.8); opacity: 0; }
          20% { opacity: 1; }
          100% { transform: translateY(-100px) scale(1.3); opacity: 0; }
        }
      `}</style>

      {/* Header Controls */}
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
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '900', background: 'linear-gradient(45deg, #FF8A00, #FF007A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            ⛩️ JLPT N5 活用高速トレーナー
          </h2>
          {gameStarted && !isGameOver && (
            <span style={{
              background: 'rgba(255,255,255,0.1)',
              padding: '4px 12px',
              borderRadius: '20px',
              fontSize: '0.85rem',
              fontWeight: 'bold'
            }}>
              問題 {currentIndex + 1} / {Math.min(shuffledCards.length, 30)}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          {/* Ruby Toggle inside Trainer */}
          <button
            onClick={() => {
              const nextMode = rubyMode === 'hiragana' ? 'romaji' : rubyMode === 'romaji' ? 'none' : 'hiragana';
              setRubyMode(nextMode);
              localStorage.setItem('n5RubyMode', nextMode);
            }}
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              color: '#fff',
              padding: '8px 16px',
              borderRadius: '12px',
              fontWeight: '800',
              cursor: 'pointer',
              fontSize: '0.85em'
            }}
          >
            ルビ: {rubyMode === 'hiragana' ? 'あ' : rubyMode === 'romaji' ? 'a' : 'OFF'}
          </button>
          
          <button
            onClick={onClose}
            style={{
              background: 'rgba(231, 76, 60, 0.2)',
              border: '1px solid rgba(231, 76, 60, 0.4)',
              color: '#e74c3c',
              padding: '8px 16px',
              borderRadius: '12px',
              fontWeight: '900',
              cursor: 'pointer',
              fontSize: '0.85em',
              transition: 'all 0.2s'
            }}
          >
            ❌ 閉じる
          </button>
        </div>
      </div>

      {/* Centering sub-container that takes up all remaining vertical space */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: '10px',
        flex: 1,
        width: '100%',
        marginTop: '50px',
        marginBottom: '20px',
        zIndex: 1
      }}>
        {/* BEFORE GAME START Screen */}
        {!gameStarted && (
          <div style={{
            textAlign: 'center',
            maxWidth: '550px',
            background: 'rgba(20, 25, 45, 0.6)',
            padding: '40px',
            borderRadius: '24px',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
          }}>
            <div style={{ fontSize: '4.5rem', marginBottom: '20px' }}>⚡</div>
          <h3 style={{ fontSize: '1.8rem', fontWeight: '900', margin: '0 0 15px 0' }}>
            N5 活用ハイスピード判定！
          </h3>
          <p style={{ color: '#a0aec0', lineHeight: '1.6', fontSize: '1.05rem', marginBottom: '30px' }}>
            ランダムに出題されるN5レベルの文法・動詞表現を見て、それがどの「活用グループ」に属するか<strong>1問あたり7秒以内</strong>に判定しよう！<br/>
            コンボをつなげると<strong>ボーナスGコイン</strong>を獲得できます！
          </p>
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '16px',
            padding: '15px',
            marginBottom: '30px',
            fontSize: '0.85rem',
            textAlign: 'left'
          }}>
            🎹 <strong>キーボード操作対応！</strong><br/>
            画面下の選択肢は、キーボードの「1」から「8」キーを押すことでも高速に入力可能です。PCユーザーはぜひお試しください！
          </div>
          <button
            onClick={startGame}
            style={{
              background: 'linear-gradient(135deg, #3498db, #9b59b6)',
              border: 'none',
              color: '#fff',
              padding: '16px 40px',
              borderRadius: '35px',
              fontSize: '1.2rem',
              fontWeight: '900',
              cursor: 'pointer',
              boxShadow: '0 8px 25px rgba(52, 152, 219, 0.4)',
              transition: 'all 0.2s'
            }}
          >
            🔥 スタート！
          </button>
        </div>
      )}

      {/* MAIN GAME ACTIVE Screen */}
      {gameStarted && !isGameOver && (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          width: '100%',
          maxWidth: '850px'
        }}>
          {/* Top Info Bar */}
          <div style={{
            display: 'flex',
            width: '100%',
            justifyContent: 'space-between',
            marginBottom: '20px',
            fontSize: '1.1rem',
            fontWeight: 'bold'
          }}>
            <div style={{ color: '#ffd700', display: 'flex', alignItems: 'center', gap: '8px' }}>
              🪙 {earnedCoins} G
            </div>
            <div style={{ color: '#e67e22' }}>
              🔥 {combo} COMBO!
            </div>
            <div>
              🏆 SCORE: {score}
            </div>
          </div>

          {/* Flash Card Element */}
          <div
            ref={cardRef}
            className={
              feedback === 'correct' ? 'correct-pulse' :
              feedback === 'wrong' ? 'wrong-pulse' :
              feedback === 'timeout' ? 'timeout-pulse' : ''
            }
            style={{
              position: 'relative',
              width: '100%',
              minHeight: '280px',
              background: 'rgba(30, 40, 75, 0.55)',
              border: '2px solid rgba(255,255,255,0.08)',
              borderRadius: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '40px',
              textAlign: 'center',
              marginBottom: '35px',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              boxShadow: '0 15px 35px rgba(0,0,0,0.3)',
              overflow: 'hidden'
            }}
          >
            {/* Countdown Progress Circle/Bar */}
            <div style={{
              position: 'absolute',
              top: 0, left: 0, right: 0,
              height: '6px',
              backgroundColor: 'rgba(255,255,255,0.05)'
            }}>
              <div style={{
                width: `${(timeLeft / 7) * 100}%`,
                height: '100%',
                background: timeLeft <= 2 ? '#e74c3c' : timeLeft <= 4 ? '#f1c40f' : '#2ecc71',
                transition: 'width 1s linear'
              }} />
            </div>

            {/* Float Coin Effect */}
            {feedback === 'correct' && (
              <span className="coin-float-trainer" style={{ top: '30%', left: '50%', transform: 'translateX(-50%)' }}>
                +🪙 N5 Boost!
              </span>
            )}

            {/* Card Content */}
            {currentCard && (
              <>
                {/* Dynamic hybrid ruby processing */}
                <h1 style={{
                  fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
                  fontWeight: '900',
                  margin: 0,
                  color: '#fff',
                  letterSpacing: '2px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: '15px',
                  lineHeight: '1.4'
                }}>
                  {(() => {
                    const kanjiText = currentCard.kanji[0];
                    const hiraText = currentCard.hiragana[0];
                    
                    if (rubyMode === 'none') {
                      return kanjiText;
                    }
                    
                    // Use the project's core premium furigana formatter to match Kanji beautifully
                    const formatted = formatWithFurigana(kanjiText, hiraText, true);
                    // Render using the core dynamic ruby compiler
                    return renderGrammarColoredText(formatted, false, rubyMode);
                  })()}
                </h1>

                {/* English support sub-caption */}
                <p style={{
                  color: '#95a5a6',
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  marginTop: '25px',
                  marginBottom: 0
                }}>
                  {currentCard.english[0]}
                </p>
              </>
            )}

            {/* Absolute Feedbacks Layer */}
            {feedback === 'correct' && (
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'rgba(46, 204, 113, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '5rem',
                fontWeight: '900',
                color: '#2ecc71',
                zIndex: 5
              }}>
                ⭕ CORRECT!
              </div>
            )}

            {feedback === 'wrong' && (
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'rgba(231, 76, 60, 0.15)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 5
              }}>
                <div style={{ fontSize: '5rem', fontWeight: '900', color: '#e74c3c' }}>❌ WRONG</div>
                <div style={{ fontSize: '1.1rem', color: '#fff', fontWeight: 'bold', background: 'rgba(0,0,0,0.5)', padding: '6px 16px', borderRadius: '20px', marginTop: '10px' }}>
                  正解: {CATEGORIES.find(c => c.id === correctId)?.label}
                </div>
              </div>
            )}

            {feedback === 'timeout' && (
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'rgba(241, 196, 15, 0.15)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 5
              }}>
                <div style={{ fontSize: '4rem', fontWeight: '900', color: '#f1c40f' }}>⏱️ TIME UP</div>
                <div style={{ fontSize: '1.1rem', color: '#fff', fontWeight: 'bold', background: 'rgba(0,0,0,0.5)', padding: '6px 16px', borderRadius: '20px', marginTop: '10px' }}>
                  正解: {CATEGORIES.find(c => c.id === correctId)?.label}
                </div>
              </div>
            )}
          </div>

          {/* Answer Options Grid (8 categories) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
            gap: '15px',
            width: '100%'
          }}>
            {CATEGORIES.map((cat, index) => {
              const isCorrectOption = feedback && cat.id === correctId;
              const isWrongOption = feedback === 'wrong' && feedback.selectedId === cat.id; // hypothetical highlight
              
              let borderStyle = '1px solid rgba(255,255,255,0.12)';
              if (isCorrectOption) borderStyle = `2px solid ${cat.color}`;

              return (
                <button
                  key={cat.id}
                  className="btn-trainer-option"
                  onClick={() => handleAnswer(cat.id)}
                  disabled={feedback !== null}
                  style={{
                    background: cat.bg,
                    border: borderStyle,
                    borderRadius: '16px',
                    padding: '16px 12px',
                    cursor: 'pointer',
                    color: '#fff',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.15)'
                  }}
                >
                  <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'rgba(255,255,255,0.4)' }}>
                    [{index + 1}] キー
                  </span>
                  <span style={{ fontSize: '1.05rem', fontWeight: '900', color: cat.color }}>
                    {cat.label}
                  </span>
                  <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)', fontWeight: 'bold' }}>
                    {cat.hira}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* GAME OVER Screen */}
      {isGameOver && (
        <div style={{
          textAlign: 'center',
          maxWidth: '500px',
          background: 'rgba(20, 25, 45, 0.85)',
          padding: '45px',
          borderRadius: '24px',
          border: '1px solid rgba(255,255,255,0.15)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.6)'
        }}>
          <div style={{ fontSize: '4.5rem', marginBottom: '15px' }}>🏆</div>
          <h3 style={{ fontSize: '2rem', fontWeight: '900', margin: '0 0 10px 0', background: 'linear-gradient(45deg, #00FF87, #60EFFF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            トレーニング終了！
          </h3>
          <p style={{ color: '#a0aec0', fontSize: '1.1rem', marginBottom: '30px' }}>
            N5活用形の判定修行をやり遂げました！
          </p>

          {/* Scoreboard */}
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '16px',
            padding: '20px',
            marginBottom: '35px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            textAlign: 'left'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#a0aec0', fontWeight: 'bold' }}>正解数:</span>
              <span style={{ fontWeight: '900', color: '#2ecc71' }}>{correctCount} / {Math.min(shuffledCards.length, 30)} 問</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#a0aec0', fontWeight: 'bold' }}>最高コンボ:</span>
              <span style={{ fontWeight: '900', color: '#e67e22' }}>🔥 {maxCombo} COMBO</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '12px' }}>
              <span style={{ color: '#ffd700', fontWeight: '900' }}>獲得コイン:</span>
              <span style={{ fontWeight: '900', color: '#ffd700' }}>🪙 +{earnedCoins} G (Boosted!)</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
            <button
              onClick={startGame}
              style={{
                background: 'linear-gradient(135deg, #2ecc71, #1abc9c)',
                border: 'none',
                color: '#fff',
                padding: '14px 30px',
                borderRadius: '30px',
                fontSize: '1.1rem',
                fontWeight: '900',
                cursor: 'pointer',
                boxShadow: '0 5px 15px rgba(46, 204, 113, 0.3)',
                transition: 'all 0.2s'
              }}
            >
              🔄 もう一度挑戦
            </button>
            <button
              onClick={onClose}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                padding: '14px 30px',
                borderRadius: '30px',
                fontSize: '1.1rem',
                fontWeight: '900',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              🚪 ロビーに戻る
            </button>
          </div>
        </div>
      )}
      </div>
    </motion.div>
  );
}
