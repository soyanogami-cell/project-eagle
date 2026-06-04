import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Common N5/N4 Onomatopoeias with emojis, categories, descriptions, and audio play
const ONOMATOPEIAS = [
  { word: 'ぴかぴか', romaji: 'pikapika', meaning: 'Shiny / Sparkly', icon: '⭐', category: 'giseigo', desc_en: 'Something shining, glittering, or clean and polished.', desc_ja: '星や磨いたものが光り輝いている様子を表します。', accent: [0, 1, 1, 1] },
  { word: 'わくわく', romaji: 'wakuwaku', meaning: 'Excited / Thrilled', icon: '🤩', category: 'gitaigo', desc_en: 'Excitement, looking forward to something with pleasure.', desc_ja: '期待や喜びで心が弾んでいる状態を表します。', accent: [0, 1, 1, 1] },
  { word: 'しとしと', romaji: 'shitoshito', meaning: 'Gently raining', icon: '🌧️', category: 'gitaigo', desc_en: 'Gentle, quiet, and continuous rain (drizzle).', desc_ja: '静かに雨が降り続いている様子を表します。', accent: [0, 1, 1, 1] },
  { word: 'もちもち', romaji: 'mochimochi', meaning: 'Soft / Chewy', icon: '🍡', category: 'gitaigo', desc_en: 'Soft, springy, and chewy texture (like mochi!).', desc_ja: '餅のように弾力があり、柔らかい質感を表します。', accent: [0, 1, 1, 1] },
  { word: 'にこにこ', romaji: 'nikoniko', meaning: 'Smiling / Grinning', icon: '😊', category: 'gitaigo', desc_en: 'A warm, silent, and happy smile.', desc_ja: '優しく、嬉しそうに微笑んでいる様子を表します。', accent: [1, 0, 0, 0] },
  { word: 'ごろごろ', romaji: 'gorogoro', meaning: 'Rumbling / Rolling', icon: '⚡', category: 'giseigo', desc_en: 'Thunder rumbling, heavy stones rolling, or lounging around.', desc_ja: '雷の音や、重いものが転がる音。または家でだらだらする様子。', accent: [1, 0, 0, 0] },
  { word: 'ぺこぺこ', romaji: 'pekopeko', meaning: 'Starving (Hungry)', icon: '😋', category: 'gitaigo', desc_en: 'Extremely hungry (stomach flat/rumbling). Also means bowing politely.', desc_ja: 'お腹がひどく空いている様子。または頭を何度も下げる様子。', accent: [0, 1, 1, 1] },
  { word: 'どきどき', romaji: 'dokidoki', meaning: 'Heart pounding', icon: '💓', category: 'gitaigo', desc_en: 'Heart beating fast due to excitement, nervousness, or exercise.', desc_ja: '緊張や興奮で心臓が速く鼓動する様子を表します。', accent: [0, 1, 1, 1] },
  { word: 'すらすら', romaji: 'surasura', meaning: 'Smoothly / Fluently', icon: '🗣️', category: 'gitaigo', desc_en: 'Doing something easily without stopping (reading, speaking).', desc_ja: '淀みなく、滑らかに進む様子を表します。', accent: [1, 0, 0, 0] },
  { word: 'ふわふわ', romaji: 'fuwafuwa', meaning: 'Fluffy / Soft', icon: '☁️', category: 'gitaigo', desc_en: 'Light, soft, and airy (like clouds or sponge cake).', desc_ja: '軽くて柔らかく、空気を含んでいる様子を表します。', accent: [0, 1, 1, 1] }
];

// Accent pitch wave visualizer for Japanese Onomatopoeias (Task 118)
function AccentCurve({ word, accent }) {
  if (!accent) return null;
  
  const getMorae = (text) => {
    const morae = [];
    const smallChars = ['ゃ', 'ゅ', 'ょ', 'ぁ', 'ぃ', 'ぅ', 'ぇ', 'ぉ', 'ャ', 'ュ', 'ョ', 'ァ', 'ィ', 'ゥ', 'ェ', 'ォ'];
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const nextChar = text[i + 1];
      if (nextChar && smallChars.includes(nextChar)) {
        morae.push(char + nextChar);
        i++;
      } else {
        morae.push(char);
      }
    }
    return morae;
  };

  const morae = getMorae(word);
  const width = 280;
  const height = 80;
  const paddingX = 40;
  const stepX = (width - paddingX * 2) / Math.max(morae.length - 1, 1);
  
  const points = morae.map((mora, index) => {
    const x = paddingX + index * stepX;
    const val = accent[index] !== undefined ? accent[index] : 0;
    const y = val === 1 ? 20 : 50;
    return { x, y, mora, val };
  });

  let pathData = '';
  if (points.length > 0) {
    pathData = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      pathData += ` L ${points[i].x} ${points[i].y}`;
    }
  }

  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.02)',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      borderRadius: '16px',
      padding: '12px 15px',
      marginTop: '5px',
      marginBottom: '15px',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      boxShadow: 'inset 0 0 10px rgba(0, 0, 0, 0.2)'
    }}>
      <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', fontWeight: 'bold', marginBottom: '8px', letterSpacing: '0.5px' }}>
        🎵 PITCH ACCENT WAVE (高低アクセント波形)
      </div>
      <svg width={width} height={height} style={{ overflow: 'visible' }}>
        <line x1={paddingX - 10} y1={20} x2={width - paddingX + 10} y2={20} stroke="rgba(255, 255, 255, 0.05)" strokeDasharray="3,3" />
        <line x1={paddingX - 10} y1={50} x2={width - paddingX + 10} y2={50} stroke="rgba(255, 255, 255, 0.05)" strokeDasharray="3,3" />
        
        <text x={paddingX - 32} y={24} fill="rgba(0, 229, 255, 0.6)" fontSize="9" fontWeight="bold">HIGH</text>
        <text x={paddingX - 30} y={54} fill="rgba(0, 255, 135, 0.6)" fontSize="9" fontWeight="bold">LOW</text>

        {pathData && (
          <>
            <path
              d={pathData}
              fill="none"
              stroke="#00e5ff"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.3"
              style={{ filter: 'blur(3px)' }}
            />
            <path
              d={pathData}
              fill="none"
              stroke="#00e5ff"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}

        {points.map((pt, i) => (
          <g key={i}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r="6"
              fill={pt.val === 1 ? '#00e5ff' : '#00ff87'}
              opacity="0.4"
              style={{ filter: 'blur(2px)' }}
            />
            <circle
              cx={pt.x}
              cy={pt.y}
              r="4.5"
              fill="#0a0c1e"
              stroke={pt.val === 1 ? '#00e5ff' : '#00ff87'}
              strokeWidth="2.5"
            />
            
            <rect
              x={pt.x - 12}
              y={pt.y + 12}
              width="24"
              height="18"
              rx="4"
              fill="rgba(0,0,0,0.5)"
              stroke={pt.val === 1 ? 'rgba(0, 229, 255, 0.3)' : 'rgba(0, 255, 135, 0.3)'}
              strokeWidth="1"
            />

            <text
              x={pt.x}
              y={pt.y + 25}
              textAnchor="middle"
              fill="#fff"
              fontSize="12"
              fontWeight="900"
            >
              {pt.mora}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function OnomatopoeiaSoundboard({ onClose }) {
  const [selectedWord, setSelectedWord] = useState(ONOMATOPEIAS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameMode, setGameMode] = useState(false);
  const [quizQuestion, setQuizQuestion] = useState(null);
  const [options, setOptions] = useState([]);
  const [score, setScore] = useState(0);
  const [quizFeedback, setQuizFeedback] = useState(null); // 'correct' | 'wrong'
  const [rounds, setRounds] = useState(0);

  // 極限強化ぷるぷる振動用ステート (Task 117)
  const [vibrateWord, setVibrateWord] = useState('');

  const triggerVibration = (word) => {
    setVibrateWord(word);
    setTimeout(() => setVibrateWord(''), 600);
  };

  // Play pronunciation via Web Speech Synthesis
  const playSound = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.85;
      
      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);

      window.speechSynthesis.speak(utterance);
    } else {
      // Audio feedback mock if unsupported
      setIsPlaying(true);
      setTimeout(() => setIsPlaying(false), 800);
    }
  };

  // Generate a quiz question
  const generateQuiz = () => {
    const correct = ONOMATOPEIAS[Math.floor(Math.random() * ONOMATOPEIAS.length)];
    
    // Pick 3 random distractors
    const distractors = ONOMATOPEIAS
      .filter(o => o.word !== correct.word)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    
    const allOptions = [correct, ...distractors].sort(() => 0.5 - Math.random());
    
    setQuizQuestion(correct);
    setOptions(allOptions);
    setQuizFeedback(null);
  };

  const handleOptionClick = (option) => {
    if (quizFeedback) return;
    
    if (option.word === quizQuestion.word) {
      setQuizFeedback('correct');
      setScore(prev => prev + 10);
      playSound(option.word);
    } else {
      setQuizFeedback('wrong');
    }
    
    setRounds(prev => prev + 1);

    setTimeout(() => {
      if (rounds >= 9) {
        // End quiz after 10 questions
        setQuizQuestion(null);
      } else {
        generateQuiz();
      }
    }, 1800);
  };

  const startQuizMode = () => {
    setScore(0);
    setRounds(0);
    setGameMode(true);
    generateQuiz();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(10, 12, 30, 0.96)',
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
      {/* Soundwaves animations */}
      <style>{`
        .soundwave-bar {
          width: 5px;
          height: 10px;
          background: #00e5ff;
          border-radius: 4px;
          animation: soundwave-rise 0.8s ease-in-out infinite alternate;
        }
        @keyframes soundwave-rise {
          0% { height: 10px; }
          100% { height: 45px; }
        }
        .btn-card {
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .btn-card:hover {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 8px 20px rgba(0,229,255,0.2);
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
        <h2 style={{ margin: 0, fontSize: '1.45rem', fontWeight: '900', background: 'linear-gradient(45deg, #00FF87, #00E5FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          🔊 オノマトペ音感図鑑 & クイズ
        </h2>
        <button
          onClick={onClose}
          style={{
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.15)',
            color: '#fff',
            padding: '8px 18px',
            borderRadius: '12px',
            fontWeight: '900',
            cursor: 'pointer'
          }}
        >
          ❌ Close
        </button>
      </div>

      {/* Mode Selector */}
      <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', marginTop: '50px' }}>
        <button
          onClick={() => setGameMode(false)}
          style={{
            background: !gameMode ? 'rgba(0, 229, 255, 0.2)' : 'rgba(255,255,255,0.05)',
            border: `2px solid ${!gameMode ? '#00e5ff' : 'rgba(255,255,255,0.1)'}`,
            color: '#fff',
            padding: '10px 24px',
            borderRadius: '20px',
            fontWeight: '900',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
        >
          📚 Soundboard 圖鑑
        </button>
        <button
          onClick={startQuizMode}
          style={{
            background: gameMode ? 'rgba(0, 255, 135, 0.2)' : 'rgba(255,255,255,0.05)',
            border: `2px solid ${gameMode ? '#00ff87' : 'rgba(255,255,255,0.1)'}`,
            color: '#fff',
            padding: '10px 24px',
            borderRadius: '20px',
            fontWeight: '900',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
        >
          🎮 Sound Match クイズ
        </button>
      </div>

      {/* Main Container */}
      <div style={{
        width: '100%',
        maxWidth: '850px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        flex: 1,
        justifyContent: 'flex-start'
      }}>
        {/* SOUNDBOARD MODE */}
        {!gameMode && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px', width: '100%', alignItems: 'stretch' }}>
            {/* List */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '12px',
              maxHeight: '420px',
              overflowY: 'auto',
              paddingRight: '8px'
            }}>
              {ONOMATOPEIAS.map((item, idx) => {
                const isSelected = selectedWord.word === item.word;
                return (
                  <motion.button
                    key={item.word}
                    className="btn-card"
                    onClick={() => {
                      setSelectedWord(item);
                      playSound(item.word);
                      triggerVibration(item.word);
                    }}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    animate={
                      vibrateWord === item.word
                        ? { x: [-4, 4, -4, 4, -2, 2, 0], y: [-2, 2, -2, 2, 0] }
                        : {}
                    }
                    transition={{ duration: 0.4 }}
                    style={{
                      // ぷるぷる振動するバブル状カード ＆ 美麗なHSLグラデーションカラーの適用 (Task 117)
                      background: isSelected
                        ? 'linear-gradient(135deg, rgba(0, 229, 255, 0.25) 0%, rgba(0, 255, 135, 0.1) 100%)'
                        : `linear-gradient(135deg, hsl(${idx * 36}, 40%, 15%) 0%, hsl(${idx * 36 + 18}, 40%, 7%) 100%)`,
                      border: `1.5px solid ${isSelected ? '#00e5ff' : 'rgba(255,255,255,0.06)'}`,
                      borderRadius: '20px',
                      padding: '14px',
                      color: '#fff',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      boxShadow: isSelected ? '0 0 15px rgba(0, 229, 255, 0.25)' : 'none'
                    }}
                  >
                    <span style={{ fontSize: '1.6rem' }}>{item.icon}</span>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '1.15rem', fontWeight: '900' }}>{item.word}</span>
                      <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', fontWeight: 'bold' }}>{item.romaji}</span>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Showcase Detail Panel */}
            <div style={{
              background: 'rgba(16, 20, 38, 0.8)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '24px',
              padding: '30px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              minHeight: '320px'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '15px' }}>{selectedWord.icon}</div>
              <h1 style={{ fontSize: '2.5rem', fontWeight: '900', margin: 0, letterSpacing: '1px' }}>
                {selectedWord.word}
              </h1>
              <p style={{ fontSize: '1rem', color: '#00e5ff', fontWeight: 'bold', margin: '5px 0 15px 0' }}>
                {selectedWord.romaji} — {selectedWord.meaning}
              </p>

              {/* Accent Wave Visualizer (Task 118) */}
              <AccentCurve word={selectedWord.word} accent={selectedWord.accent} />

              {/* Speech Sound Button */}
              <button
                onClick={() => playSound(selectedWord.word)}
                style={{
                  background: 'rgba(0, 229, 255, 0.1)',
                  border: '2px solid #00e5ff',
                  borderRadius: '50%',
                  width: '75px',
                  height: '75px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  marginBottom: '20px',
                  boxShadow: '0 0 25px rgba(0, 229, 255, 0.25)',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                {isPlaying ? (
                  <div style={{ display: 'flex', gap: '4px', alignItems: 'center', height: '40px' }}>
                    <div className="soundwave-bar" style={{ animationDelay: '0.1s' }} />
                    <div className="soundwave-bar" style={{ animationDelay: '0.3s' }} />
                    <div className="soundwave-bar" style={{ animationDelay: '0.5s' }} />
                  </div>
                ) : (
                  <span style={{ fontSize: '2rem' }}>🔊</span>
                )}
              </button>

              <div style={{
                background: 'rgba(255,255,255,0.03)',
                padding: '16px',
                borderRadius: '16px',
                width: '100%',
                textAlign: 'left'
              }}>
                <div style={{ fontSize: '0.85em', color: 'rgba(255,255,255,0.4)', fontWeight: 'bold', marginBottom: '4px' }}>USAGE (使い方)</div>
                <div style={{ fontSize: '0.92rem', lineHeight: '1.5', marginBottom: '8px', fontWeight: 'bold' }}>{selectedWord.desc_en}</div>
                <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.7)', lineHeight: '1.5' }}>{selectedWord.desc_ja}</div>
              </div>
            </div>
          </div>
        )}

        {/* QUIZ MODE */}
        {gameMode && quizQuestion && (
          <div style={{
            background: 'rgba(16, 20, 38, 0.75)',
            border: '1.5px solid rgba(255,255,255,0.06)',
            borderRadius: '28px',
            padding: '40px',
            width: '100%',
            maxWidth: '600px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            boxShadow: '0 20px 45px rgba(0,0,0,0.4)',
            position: 'relative'
          }}>
            <div style={{ position: 'absolute', top: '15px', left: '20px', fontSize: '0.88rem', fontWeight: 'bold', color: 'rgba(255,255,255,0.4)' }}>
              Question {rounds + 1} / 10
            </div>
            <div style={{ position: 'absolute', top: '15px', right: '20px', fontSize: '0.95rem', fontWeight: '900', color: '#00ff87' }}>
              SCORE: {score}
            </div>

            <div style={{ fontSize: '4.5rem', marginBottom: '10px', marginTop: '15px' }}>❓</div>
            <h3 style={{ fontSize: '1.15rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 15px 0' }}>
              Listen and choose correct meaning!
            </h3>

            {/* Big Sound Button */}
            <button
              onClick={() => playSound(quizQuestion.word)}
              style={{
                background: 'rgba(0, 255, 135, 0.1)',
                border: '2px solid #00ff87',
                borderRadius: '24px',
                padding: '16px 36px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                cursor: 'pointer',
                fontSize: '1.25rem',
                fontWeight: '900',
                color: '#fff',
                marginBottom: '35px',
                boxShadow: '0 5px 20px rgba(0, 255, 135, 0.2)',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              {isPlaying ? '🔊 Listening...' : '▶️ Play Sound'}
            </button>

            {/* Answer Options Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '15px',
              width: '100%'
            }}>
              {options.map((opt) => (
                <button
                  key={opt.word}
                  className="btn-card"
                  onClick={() => handleOptionClick(opt)}
                  disabled={quizFeedback !== null}
                  style={{
                    background: 'rgba(20, 25, 48, 0.6)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#fff',
                    borderRadius: '16px',
                    padding: '16px 10px',
                    fontSize: '1rem',
                    fontWeight: '900',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px'
                  }}
                >
                  <span style={{ fontSize: '1.4rem' }}>{opt.icon}</span>
                  <span>{opt.meaning}</span>
                </button>
              ))}
            </div>

            {/* Feedback Overlays */}
            {quizFeedback === 'correct' && (
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'rgba(46, 204, 113, 0.16)',
                borderRadius: '28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '4.5rem',
                fontWeight: '900',
                color: '#2ecc71',
                zIndex: 5
              }}>
                ⭕ CORRECT!
              </div>
            )}

            {quizFeedback === 'wrong' && (
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'rgba(231, 76, 60, 0.16)',
                borderRadius: '28px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 5
              }}>
                <div style={{ fontSize: '4.5rem', fontWeight: '900', color: '#e74c3c' }}>❌ WRONG</div>
                <div style={{ fontSize: '1.05rem', color: '#fff', fontWeight: 'bold', background: 'rgba(0,0,0,0.6)', padding: '6px 16px', borderRadius: '20px', marginTop: '10px' }}>
                  Correct: {quizQuestion.word} ({quizQuestion.meaning})
                </div>
              </div>
            )}
          </div>
        )}

        {gameMode && !quizQuestion && rounds >= 10 && (
          <div style={{
            textAlign: 'center',
            background: 'rgba(16, 20, 38, 0.85)',
            padding: '45px',
            borderRadius: '28px',
            border: '1px solid rgba(255,255,255,0.12)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
            maxWidth: '450px'
          }}>
            <div style={{ fontSize: '4.5rem', marginBottom: '15px' }}>🎖️</div>
            <h3 style={{ fontSize: '2rem', fontWeight: '900', margin: '0 0 10px 0', color: '#00ff87' }}>
              Quiz Finished!
            </h3>
            <p style={{ color: '#a0aec0', fontSize: '1.05rem', marginBottom: '30px' }}>
              Awesome effort! You completed the Onomatopoeia Sound Quiz.
            </p>

            <div style={{
              background: 'rgba(255,255,255,0.04)',
              borderRadius: '16px',
              padding: '16px 24px',
              marginBottom: '35px',
              fontSize: '1.1rem',
              fontWeight: '900',
              color: '#fff'
            }}>
              🎯 TOTAL SCORE: {score} / 100
            </div>

            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
              <button
                className="btn-card"
                onClick={startQuizMode}
                style={{
                  background: 'linear-gradient(135deg, #00FF87, #00E5FF)',
                  border: 'none',
                  color: '#0a0c1e',
                  padding: '14px 32px',
                  borderRadius: '30px',
                  fontSize: '1.05rem',
                  fontWeight: '900',
                  cursor: 'pointer'
                }}
              >
                🔄 Play Again
              </button>
              <button
                className="btn-card"
                onClick={() => setGameMode(false)}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#fff',
                  padding: '14px 32px',
                  borderRadius: '30px',
                  fontSize: '1.05rem',
                  fontWeight: '900',
                  cursor: 'pointer'
                }}
              >
                🚪 Show Board
              </button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
