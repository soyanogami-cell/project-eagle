import React, { useState, useEffect, useRef, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import { n5_nouns } from '../data/questions_n5_nouns';
import { n5_verbs } from '../data/questions_n5_verbs';
import { n5_adjectives_others } from '../data/questions_n5_adjectives_others';
import { formatWithFurigana, renderGrammarColoredText } from '../utils/textUtils';
import { motion, AnimatePresence } from 'framer-motion';

// AI対戦バーチャルBot設定 (Task 133)
const VIRTUAL_BOTS = [
  { id: 'neko', name: 'ビギナー猫 (Neko)', emoji: '🐱', hp: 80, atk: 6, speed: 7.5, color: '#10b981', desc: '攻撃が遅く体力も低いので初心者向けです。' },
  { id: 'shiba', name: '見習い柴犬 (Shiba)', emoji: '🐕', hp: 100, atk: 10, speed: 6.0, color: '#38bdf8', desc: '平均的なステータスのバランス型。' },
  { id: 'haruka', name: 'プロハルカ (Haruka)', emoji: '👩‍🏫', hp: 120, atk: 15, speed: 4.5, color: '#a855f7', desc: '思考が早く、なかなかの強敵です。' },
  { id: 'eagle', name: 'コズミックイーグル (Eagle)', emoji: '🦅', hp: 150, atk: 20, speed: 3.0, color: '#f43f5e', desc: '驚異的なHPと攻撃速度を持つ伝説の王者。' }
];

export default function VocabMatchBattle({ onClose }) {
  const { user, coins, setCoins, uiLang } = useContext(AppContext);
  const [gameStarted, setGameStarted] = useState(false);
  const [vocabPool, setVocabPool] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(5.0); // 5 seconds per match
  const [isGameOver, setIsGameOver] = useState(false);
  const [feedback, setFeedback] = useState(null); // 'correct' | 'wrong' | 'timeout'
  const [correctCount, setCorrectCount] = useState(0);
  const [totalRounds, setTotalRounds] = useState(0);
  const [earnedCoins, setEarnedCoins] = useState(0);
  const [floatCoins, setFloatCoins] = useState([]);
  
  // バーチャルBot対戦ステート (Task 131, 133)
  const [selectedBot, setSelectedBot] = useState(null);
  const [playerHp, setPlayerHp] = useState(100);
  const [botHp, setBotHp] = useState(100);
  const [battleLogs, setBattleLogs] = useState([]);

  // 電撃レーザー・紙吹雪・雨エフェクト用ステート (Task 132, 138)
  const [showLaserEffect, setShowLaserEffect] = useState(false);
  const effectCanvasRef = useRef(null);
  const canvasAnimationId = useRef(null);

  const [rubyMode, setRubyMode] = useState(() => {
    return localStorage.getItem('n5RubyMode') || 'hiragana';
  });

  const timerRef = useRef(null);
  const startTime = 5.0;

  // Build combined pool on mount
  useEffect(() => {
    const combined = [...n5_nouns, ...n5_verbs, ...n5_adjectives_others];
    setVocabPool(combined);
  }, []);

  // Keyboard controls listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!gameStarted || isGameOver || feedback || !selectedBot) return;
      if (e.key === 'ArrowLeft' || e.key === 'f' || e.key === '1') {
        handleAnswer(true); // Yes/Circle
      } else if (e.key === 'ArrowRight' || e.key === 'j' || e.key === '2') {
        handleAnswer(false); // No/Cross
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameStarted, isGameOver, feedback, currentQuestion, selectedBot]);

  // 戦闘ログ追加ヘルパー (Task 135)
  const addLog = (msg) => {
    setBattleLogs(prev => [msg, ...prev].slice(0, 8)); // 最大8件保持
  };

  // Generate next question
  const generateQuestion = (pool = vocabPool) => {
    if (pool.length === 0) return;
    
    // Pick random item
    const targetItem = pool[Math.floor(Math.random() * pool.length)];
    const isCorrectMatch = Math.random() > 0.5;
    
    let englishText = '';
    if (isCorrectMatch) {
      englishText = targetItem.english[0];
    } else {
      let distractorItem;
      do {
        distractorItem = pool[Math.floor(Math.random() * pool.length)];
      } while (distractorItem.id === targetItem.id);
      englishText = distractorItem.english[0];
    }

    setCurrentQuestion({
      item: targetItem,
      english: englishText,
      isCorrect: isCorrectMatch
    });
    
    setFeedback(null);
    setTimeLeft(startTime);
  };

  // Start game with selected Bot
  const startGame = (bot) => {
    const combined = [...n5_nouns, ...n5_verbs, ...n5_adjectives_others];
    setVocabPool(combined);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setTimeLeft(startTime);
    setIsGameOver(false);
    setFeedback(null);
    setCorrectCount(0);
    setTotalRounds(0);
    setEarnedCoins(0);
    setFloatCoins([]);
    
    // 対戦Bot初期設定
    setSelectedBot(bot);
    setPlayerHp(100);
    setBotHp(bot.hp);
    setBattleLogs([]);
    addLog(`⚔️ 対戦相手に ${bot.name} が選ばれました！ バトル開始！`);

    setGameStarted(true);
    generateQuestion(combined);
  };

  // 相手Botの自動攻撃処理 (思考スピードに合わせてダメージを与える)
  useEffect(() => {
    if (!gameStarted || isGameOver || feedback || !selectedBot) return;

    const interval = setInterval(() => {
      setPlayerHp(prev => {
        const dmg = Math.floor(selectedBot.atk / 2.5) || 2;
        const next = Math.max(0, prev - dmg);
        addLog(`💥 ${selectedBot.name} の素早い小攻撃！ プレイヤーは ${dmg} ダメージを受けた。`);
        if (next === 0) {
          setIsGameOver(true);
          triggerGameOverCanvas(false);
        }
        return next;
      });
    }, selectedBot.speed * 1000);

    return () => clearInterval(interval);
  }, [gameStarted, isGameOver, feedback, selectedBot]);

  // High Score Saver
  useEffect(() => {
    if (isGameOver && score > 0) {
      const currentHighScore = parseInt(localStorage.getItem('vocabMatchHighScore') || '0', 10);
      if (score > currentHighScore) {
        localStorage.setItem('vocabMatchHighScore', score.toString());
      }
    }
  }, [isGameOver, score]);

  // Timer loop
  useEffect(() => {
    if (!gameStarted || isGameOver || feedback || !selectedBot) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0.1) {
          handleTimeout();
          return 0;
        }
        return Math.round((prev - 0.1) * 10) / 10;
      });
    }, 100);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameStarted, isGameOver, feedback, currentQuestion, selectedBot]);

  const handleTimeout = () => {
    setFeedback('timeout');
    setCombo(0);
    setTotalRounds(prev => prev + 1);
    
    // タイムアウト時はBotのフル攻撃を受ける
    setPlayerHp(prev => {
      const dmg = selectedBot.atk;
      const next = Math.max(0, prev - dmg);
      addLog(`⏰ 時間切れ！ ${selectedBot.name} の強力な一撃！ プレイヤーに ${dmg} ダメージ！`);
      if (next === 0) {
        setIsGameOver(true);
        triggerGameOverCanvas(false);
      }
      return next;
    });

    setTimeout(() => {
      nextRound();
    }, 1500);
  };

  // 勝敗終了時の全画面Canvasエフェクト描画 (Task 138)
  const triggerGameOverCanvas = (isVictory) => {
    const canvas = effectCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];
    
    // 勝利の花火＆紙吹雪シミュレータ
    const createFirework = (x, y) => {
      const colors = ['#00FF87', '#60EFFF', '#ff007a', '#ffd700', '#a855f7'];
      for (let i = 0; i < 40; i++) {
        particles.push({
          x, y,
          vx: (Math.random() - 0.5) * 8,
          vy: (Math.random() - 0.5) * 8 - 3,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1.0,
          decay: 0.02 + Math.random() * 0.02,
          size: 2 + Math.random() * 4,
          gravity: 0.1
        });
      }
    };

    // 敗北の雨シミュレータ
    const createRain = () => {
      if (particles.length < 100) {
        particles.push({
          x: Math.random() * canvas.width,
          y: -10,
          vx: -1 - Math.random() * 2,
          vy: 8 + Math.random() * 6,
          color: 'rgba(56, 189, 248, 0.4)',
          size: 1 + Math.random() * 2,
          alpha: 0.8
        });
      }
    };

    const renderLoop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (isVictory) {
        // 1.5%の確率でランダムに花火を打ち上げる
        if (Math.random() < 0.02) {
          createFirework(Math.random() * canvas.width, Math.random() * canvas.height * 0.6);
        }
        
        particles.forEach((p, idx) => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += p.gravity;
          p.alpha -= p.decay;
          
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          if (p.alpha <= 0) particles.splice(idx, 1);
        });
      } else {
        // 雨の描画
        createRain();
        particles.forEach((p, idx) => {
          p.x += p.vx;
          p.y += p.vy;
          
          ctx.save();
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, p.size, p.size * 6, Math.PI / 10, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          if (p.y > canvas.height) particles.splice(idx, 1);
        });
      }

      canvasAnimationId.current = requestAnimationFrame(renderLoop);
    };

    renderLoop();
  };

  const handleAnswer = (userClaimCorrect) => {
    if (feedback || !currentQuestion || !selectedBot) return;

    const correctResponse = currentQuestion.isCorrect;
    const isUserCorrect = userClaimCorrect === correctResponse;

    setTotalRounds(prev => prev + 1);

    if (isUserCorrect) {
      setFeedback('correct');
      
      // 電撃レーザーエフェクトトリガー (Task 132)
      setShowLaserEffect(true);
      setTimeout(() => setShowLaserEffect(false), 600);

      // コンボ数倍率の算出 (Task 134)
      const newCombo = combo + 1;
      setCombo(newCombo);
      if (newCombo > maxCombo) setMaxCombo(newCombo);
      setCorrectCount(prev => prev + 1);

      let multiplier = 1.0;
      if (newCombo >= 12) multiplier = 3.0;
      else if (newCombo >= 8) multiplier = 2.0;
      else if (newCombo >= 4) multiplier = 1.5;

      // 倍率に応じたスコア加算
      const addedScore = Math.round(15 * multiplier);
      const newScore = score + addedScore;
      setScore(newScore);

      // 相手Botへのダメージ算出＆HP減少
      const dmg = Math.round(10 * multiplier + Math.random() * 5);
      setBotHp(prev => {
        const next = Math.max(0, prev - dmg);
        addLog(`⚡ ユーザーの攻撃！ ${newCombo}コンボ(倍率:${multiplier}x)の一撃！ ${selectedBot.name} に ${dmg} ダメージ！`);
        if (next === 0) {
          setIsGameOver(true);
          triggerGameOverCanvas(true);
        }
        return next;
      });

      // Gold payout
      let baseGold = 2;
      let comboBonus = Math.floor(newCombo / 3);
      const totalGoldAdd = Math.round((baseGold + comboBonus) * multiplier);
      setEarnedCoins(prev => prev + totalGoldAdd);
      
      const coinId = Date.now();
      setFloatCoins(prev => [...prev, { id: coinId, amount: totalGoldAdd }]);
      setTimeout(() => {
        setFloatCoins(prev => prev.filter(c => c.id !== coinId));
      }, 1500);

      const newGlobalCoins = (coins || 0) + totalGoldAdd;
      setCoins(newGlobalCoins);
      if (user) {
        setDoc(doc(db, "users", user.uid), { coins: newGlobalCoins }, { merge: true });
      }
    } else {
      setFeedback('wrong');
      setCombo(0);

      // 不正解時はBotのフル攻撃を受ける
      setPlayerHp(prev => {
        const dmg = selectedBot.atk;
        const next = Math.max(0, prev - dmg);
        addLog(`❌ 不正解！ ${selectedBot.name} の痛烈な一撃！ プレイヤーに ${dmg} ダメージ！`);
        if (next === 0) {
          setIsGameOver(true);
          triggerGameOverCanvas(false);
        }
        return next;
      });
    }

    setTimeout(() => {
      nextRound();
    }, 1500);
  };

  const nextRound = () => {
    setFeedback(null);
    generateQuestion();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(8, 12, 28, 0.97)',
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
      {/* Styles Injection */}
      <style>{`
        .btn-battle {
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .btn-battle:hover:not(:disabled) {
          transform: translateY(-3px) scale(1.03);
          box-shadow: 0 10px 25px rgba(0,0,0,0.4);
        }
        .btn-battle:active {
          transform: translateY(0) scale(0.98);
        }
        .btn-circle-yes {
          background: rgba(46, 204, 113, 0.15);
          border: 2px solid rgba(46, 204, 113, 0.5);
          color: #2ecc71;
        }
        .btn-circle-yes:hover {
          background: rgba(46, 204, 113, 0.3) !important;
        }
        .btn-cross-no {
          background: rgba(231, 76, 60, 0.15);
          border: 2px solid rgba(231, 76, 60, 0.5);
          color: #e74c3c;
        }
        .btn-cross-no:hover {
          background: rgba(231, 76, 60, 0.3) !important;
        }
        .border-correct {
          border: 3px solid #2ecc71 !important;
          box-shadow: 0 0 50px rgba(46, 204, 113, 0.4);
        }
        .border-wrong {
          border: 3px solid #e74c3c !important;
          box-shadow: 0 0 50px rgba(231, 76, 60, 0.4);
        }
        .border-timeout {
          border: 3px solid #f1c40f !important;
          box-shadow: 0 0 50px rgba(241, 196, 15, 0.4);
        }
        @keyframes coin-float-vocab {
          0% { transform: translateY(0) scale(0.8); opacity: 0; }
          20% { opacity: 1; }
          100% { transform: translateY(-120px) scale(1.4); opacity: 0; }
        }
        .vocab-coin-float {
          position: absolute;
          animation: coin-float-vocab 1.4s ease-out forwards;
          color: #ffd700;
          font-weight: 900;
          font-size: 1.6rem;
          text-shadow: 0 0 12px rgba(255,215,0,0.8);
          pointer-events: none;
        }
        
        /* デジタルグリッチ効果 (Task 140) */
        @keyframes glitch-shake {
          0% { clip-path: inset(40% 0 61% 0); transform: skew(0.3deg); }
          20% { clip-path: inset(92% 0 1% 0); transform: skew(-0.5deg); }
          40% { clip-path: inset(15% 0 80% 0); transform: skew(0.8deg); }
          60% { clip-path: inset(80% 0 5% 0); transform: skew(-0.2deg); }
          80% { clip-path: inset(3% 0 92% 0); transform: skew(0.5deg); }
          100% { clip-path: inset(40% 0 61% 0); transform: skew(0deg); }
        }
        .btn-glitch:hover {
          animation: glitch-shake 0.3s linear infinite;
          border-color: #ff007a !important;
          box-shadow: 0 0 15px rgba(255,0,122,0.3);
        }
        
        /* 緊迫時の画面の震え & 炎ネオン (Task 136) */
        @keyframes card-vibrate {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          20% { transform: translate(-2px, 2px) rotate(-0.5deg); }
          40% { transform: translate(2px, -2px) rotate(0.5deg); }
          60% { transform: translate(-2px, -2px) rotate(0deg); }
          80% { transform: translate(2px, 2px) rotate(0.5deg); }
        }
        .card-shake {
          animation: card-vibrate 0.15s infinite !important;
          border-color: #ff0055 !important;
          box-shadow: 0 0 40px rgba(255,0,85,0.45) !important;
        }
        .text-burn {
          color: #ff0055 !important;
          text-shadow: 0 0 8px #ff0055, 0 0 20px #ff0055, 0 0 30px #ff0000;
        }
      `}</style>

      {/* 勝敗全画面Canvas描画 (Task 138) */}
      {isGameOver && (
        <canvas
          ref={effectCanvasRef}
          style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            pointerEvents: 'none',
            zIndex: 10
          }}
        />
      )}

      {/* Top Header */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        right: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 11
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '900', background: 'linear-gradient(45deg, #00FF87, #60EFFF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            ⚔️ AI対戦単語マッチバトル
          </h2>
          {gameStarted && !isGameOver && (
            <span style={{
              background: 'rgba(255,255,255,0.08)',
              padding: '4px 12px',
              borderRadius: '20px',
              fontSize: '0.85rem',
              fontWeight: 'bold'
            }}>
              Round {totalRounds + 1} / 30
            </span>
          )}
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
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
            Furigana: {rubyMode === 'hiragana' ? 'あ' : rubyMode === 'romaji' ? 'a' : 'OFF'}
          </button>
          
          <button
            onClick={onClose}
            style={{
              background: 'rgba(231, 76, 60, 0.15)',
              border: '1px solid rgba(231, 76, 60, 0.3)',
              color: '#e74c3c',
              padding: '8px 16px',
              borderRadius: '12px',
              fontWeight: '900',
              cursor: 'pointer',
              fontSize: '0.85em'
            }}
          >
            ❌ Exit
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        width: '100%',
        maxWidth: '700px',
        zIndex: 2,
        marginTop: '60px'
      }}>
        {/* LOBBY: Bot Select UI (Task 133) */}
        {!gameStarted && (
          <div style={{
            textAlign: 'center',
            background: 'rgba(16, 22, 48, 0.65)',
            backdropFilter: 'blur(20px)',
            padding: '35px',
            borderRadius: '28px',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 25px 60px rgba(0,0,0,0.4)',
            width: '100%'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '10px' }}>⚔️</div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: '900', margin: '0 0 8px 0', color: '#fff' }}>
              アリーナ：対戦Botを選択してください
            </h3>
            <p style={{ color: '#a0aec0', fontSize: '0.95rem', marginBottom: '25px', lineHeight: '1.5' }}>
              それぞれ攻撃力やHP、攻撃スピードが異なる4人の仮想AIたち。<br/>
              単語の正誤判定を素早く行い、相手のHPを削りきって勝利しましょう！
            </p>

            {/* Bot choosing grid cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '15px',
              marginBottom: '25px',
              maxHeight: '340px',
              overflowY: 'auto',
              padding: '5px'
            }}>
              {VIRTUAL_BOTS.map((bot) => (
                <button
                  key={bot.id}
                  onClick={() => startGame(bot)}
                  className="btn-battle"
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: `1.5px solid rgba(255,255,255,0.07)`,
                    borderRadius: '20px',
                    padding: '16px',
                    color: '#fff',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    transition: 'all 0.2s',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.07)';
                    e.currentTarget.style.borderColor = bot.color;
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '2rem' }}>{bot.emoji}</span>
                    <div>
                      <strong style={{ fontSize: '1.05rem', color: bot.color }}>{bot.name}</strong>
                      <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', fontWeight: 'bold' }}>
                        HP: {bot.hp} | ATK: {bot.atk} | SPEED: {bot.speed}s
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: '#cbd5e1', margin: '6px 0 0 0', lineHeight: '1.4' }}>{bot.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* BATTLE SCREEN */}
        {gameStarted && !isGameOver && currentQuestion && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
            
            {/* symmetric HP bars layout (Task 131) */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 50px 1fr',
              alignItems: 'center',
              width: '100%',
              gap: '15px',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '20px',
              padding: '16px 20px',
              marginBottom: '20px',
              boxShadow: 'inset 0 0 10px rgba(0,0,0,0.2)'
            }}>
              {/* Player HP: Left neon-green bar */}
              <div style={{ textAlign: 'left' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 'bold', color: '#00ff87', marginBottom: '4px' }}>
                  <span>🛡️ プレイヤー (YOU)</span>
                  <span>{playerHp} / 100 HP</span>
                </div>
                <div style={{ width: '100%', background: 'rgba(255,255,255,0.05)', height: '10px', borderRadius: '5px', overflow: 'hidden' }}>
                  <div style={{
                    width: `${playerHp}%`,
                    height: '100%',
                    background: 'linear-gradient(to right, #00FF87, #60EFFF)',
                    boxShadow: '0 0 10px #00ff87',
                    transition: 'width 0.25s cubic-bezier(0.4, 0, 0.2, 1)'
                  }} />
                </div>
              </div>

              {/* VS Divider */}
              <div style={{ fontSize: '1.25rem', fontWeight: '900', color: 'rgba(255,255,255,0.3)', fontStyle: 'italic' }}>VS</div>

              {/* Opponent Bot HP: Right neon-red bar */}
              <div style={{ textAlign: 'right' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 'bold', color: '#f43f5e', marginBottom: '4px' }}>
                  <span>{botHp} / {selectedBot.hp} HP</span>
                  <span>{selectedBot.emoji} {selectedBot.name}</span>
                </div>
                <div style={{ width: '100%', background: 'rgba(255,255,255,0.05)', height: '10px', borderRadius: '5px', overflow: 'hidden' }}>
                  <div style={{
                    width: `${(botHp / selectedBot.hp) * 100}%`,
                    height: '100%',
                    background: 'linear-gradient(to left, #f43f5e, #a855f7)',
                    boxShadow: '0 0 10px #f43f5e',
                    transition: 'width 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                    marginLeft: 'auto'
                  }} />
                </div>
              </div>
            </div>

            {/* Score and Combo Multiplier Gauge (Task 134) */}
            <div style={{
              display: 'flex',
              width: '100%',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '15px',
              padding: '0 10px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.2rem', color: '#ff007a', fontWeight: '900' }}>🔥 {combo} COMBO</span>
                
                {/* Multiplier Badge */}
                <span style={{
                  fontSize: '0.78rem',
                  fontWeight: '900',
                  padding: '2px 8px',
                  borderRadius: '10px',
                  background: combo >= 12 ? 'rgba(255,0,122,0.15)' : combo >= 8 ? 'rgba(168,85,247,0.15)' : combo >= 4 ? 'rgba(96,239,255,0.15)' : 'rgba(255,255,255,0.04)',
                  color: combo >= 12 ? '#ff007a' : combo >= 8 ? '#a855f7' : combo >= 4 ? '#60efff' : '#94a3b8',
                  border: `1.5px solid ${combo >= 12 ? '#ff007a44' : combo >= 8 ? '#a855f744' : combo >= 4 ? '#60efff44' : 'rgba(255,255,255,0.08)'}`
                }}>
                  {combo >= 12 ? '3.0x Multiplier' : combo >= 8 ? '2.0x Multiplier' : combo >= 4 ? '1.5x Multiplier' : '1.0x Base'}
                </span>
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 'bold' }}>SCORE: <span style={{ color: '#ffd700' }}>{score}</span></div>
            </div>

            {/* Flash Card: Vibrate shaking & Burning Neon text during urgency (Task 136) */}
            <div
              className={`
                ${feedback === 'correct' ? 'border-correct' : ''}
                ${feedback === 'wrong' ? 'border-wrong' : ''}
                ${feedback === 'timeout' ? 'border-timeout' : ''}
                ${timeLeft <= 1.5 ? 'card-shake' : ''}
              `}
              style={{
                position: 'relative',
                width: '100%',
                minHeight: '260px',
                background: 'rgba(18, 26, 56, 0.6)',
                border: '1.5px solid rgba(255,255,255,0.06)',
                borderRadius: '24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '30px',
                textAlign: 'center',
                marginBottom: '20px',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: '0 15px 40px rgba(0,0,0,0.3)',
                overflow: 'hidden'
              }}
            >
              {/* Ticking Progress bar */}
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0,
                height: '6px',
                backgroundColor: 'rgba(255,255,255,0.05)'
              }}>
                <div style={{
                  width: `${(timeLeft / startTime) * 100}%`,
                  height: '100%',
                  background: timeLeft <= 1.5 ? '#f43f5e' : timeLeft <= 3 ? '#fbbf24' : '#00FF87',
                  boxShadow: timeLeft <= 1.5 ? '0 0 10px #f43f5e' : 'none',
                  transition: 'width 0.1s linear'
                }} />
              </div>

              {/* Floating coin overlay */}
              <AnimatePresence>
                {floatCoins.map((coin) => (
                  <span key={coin.id} className="vocab-coin-float" style={{ top: '35%' }}>
                    +🪙 {coin.amount} G
                  </span>
                ))}
              </AnimatePresence>

              {/* Electric SVG Laser spark overlays (Task 132) */}
              {showLaserEffect && (
                <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 4 }}>
                  <path d="M 0,130 Q 150,80 325,130 T 650,130" fill="none" stroke="#00e5ff" strokeWidth="4" strokeLinecap="round" opacity="0.8" style={{ filter: 'drop-shadow(0 0 6px #00e5ff)' }} />
                  <path d="M 0,130 Q 200,180 325,130 T 650,130" fill="none" stroke="#00ff87" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" style={{ filter: 'drop-shadow(0 0 4px #00ff87)' }} />
                  <circle cx="325" cy="130" r="10" fill="#fff" opacity="0.9" style={{ filter: 'drop-shadow(0 0 8px #00e5ff)' }} />
                </svg>
              )}

              {/* Japanese Word */}
              <h1 
                className={timeLeft <= 1.5 ? 'text-burn' : ''}
                style={{
                  fontSize: 'clamp(2.2rem, 6vw, 3.6rem)',
                  fontWeight: '900',
                  margin: 0,
                  color: '#fff',
                  letterSpacing: '2px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: '12px',
                  lineHeight: '1.4',
                  transition: 'all 0.2s'
                }}
              >
                {(() => {
                  const kanjiText = currentQuestion.item.kanji[0];
                  const hiraText = currentQuestion.item.hiragana[0];
                  
                  if (rubyMode === 'none') {
                    return kanjiText;
                  }
                  
                  const formatted = formatWithFurigana(kanjiText, hiraText, true);
                  return renderGrammarColoredText(formatted, false, rubyMode);
                })()}
              </h1>

              {/* Meaning query */}
              <div style={{
                marginTop: '30px',
                fontSize: '1.05rem',
                color: 'rgba(255,255,255,0.4)',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                Does it mean?
              </div>

              <h2 
                className={timeLeft <= 1.5 ? 'text-burn' : ''}
                style={{
                  fontSize: 'clamp(1.6rem, 4vw, 2.4rem)',
                  fontWeight: '800',
                  margin: '10px 0 0 0',
                  color: '#60EFFF',
                  transition: 'all 0.2s'
                }}
              >
                "{currentQuestion.english}"
              </h2>

              {/* Feedback Overlay */}
              {feedback === 'correct' && (
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0, bottom: 0,
                  background: 'rgba(46, 204, 113, 0.16)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '5rem',
                  fontWeight: '950',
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
                  background: 'rgba(231, 76, 60, 0.16)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 5
                }}>
                  <div style={{ fontSize: '5rem', fontWeight: '950', color: '#e74c3c' }}>❌ WRONG</div>
                  <div style={{ fontSize: '1.05rem', color: '#fff', fontWeight: 'bold', background: 'rgba(0,0,0,0.6)', padding: '6px 16px', borderRadius: '20px', marginTop: '10px' }}>
                    Correct Meaning: {currentQuestion.item.english[0]}
                  </div>
                </div>
              )}

              {feedback === 'timeout' && (
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0, bottom: 0,
                  background: 'rgba(241, 196, 15, 0.16)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 5
                }}>
                  <div style={{ fontSize: '4.5rem', fontWeight: '950', color: '#f1c40f' }}>⏱️ TIME OUT</div>
                  <div style={{ fontSize: '1.05rem', color: '#fff', fontWeight: 'bold', background: 'rgba(0,0,0,0.6)', padding: '6px 16px', borderRadius: '20px', marginTop: '10px' }}>
                    Correct Meaning: {currentQuestion.item.english[0]}
                  </div>
                </div>
              )}
            </div>

            {/* Match Controls (Circle & Cross with Glitch Hovers Task 140) */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '20px',
              width: '100%',
              marginBottom: '20px'
            }}>
              <button
                className="btn-battle btn-circle-yes btn-glitch"
                onClick={() => handleAnswer(true)}
                disabled={feedback !== null}
                style={{
                  borderRadius: '20px',
                  padding: '22px 0',
                  fontSize: '1.4rem',
                  fontWeight: '900',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px'
                }}
              >
                <span style={{ fontSize: '2.5rem', lineHeight: 1 }}>⭕</span>
                <span>MATCH [ F / 1 ]</span>
              </button>

              <button
                className="btn-battle btn-cross-no btn-glitch"
                onClick={() => handleAnswer(false)}
                disabled={feedback !== null}
                style={{
                  borderRadius: '20px',
                  padding: '22px 0',
                  fontSize: '1.4rem',
                  fontWeight: '900',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px'
                }}
              >
                <span style={{ fontSize: '2.5rem', lineHeight: 1 }}>❌</span>
                <span>MISMATCH [ J / 2 ]</span>
              </button>
            </div>

            {/* Battle logsスクロール表示 (Task 135) */}
            <div style={{
              width: '100%',
              background: 'rgba(255, 255, 255, 0.01)',
              border: '1px solid rgba(255,255,255,0.04)',
              borderRadius: '16px',
              padding: '12px 16px',
              textAlign: 'left',
              maxHeight: '130px',
              overflowY: 'auto'
            }}>
              <div style={{ fontSize: '0.78rem', color: '#ff007a', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>
                ⚔️ BATTLE LOG CONSOLE (戦闘ログ)
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {battleLogs.length === 0 ? (
                  <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)', fontStyle: 'italic' }}>ログがありません。</span>
                ) : (
                  battleLogs.map((log, idx) => (
                    <div key={idx} style={{ fontSize: '0.82rem', color: idx === 0 ? '#fff' : 'rgba(255,255,255,0.4)', fontWeight: idx === 0 ? 'bold' : 'normal', transition: 'all 0.2s' }}>
                      {log}
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        )}

        {/* GAME OVER CARD */}
        {isGameOver && (
          <div style={{
            textAlign: 'center',
            background: 'rgba(16, 22, 48, 0.85)',
            backdropFilter: 'blur(24px)',
            padding: '45px',
            borderRadius: '28px',
            border: '1px solid rgba(255,255,255,0.12)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
            maxWidth: '500px',
            position: 'relative',
            zIndex: 12
          }}>
            <div style={{ fontSize: '4.5rem', marginBottom: '15px' }}>{playerHp > botHp ? '🏆' : '💀'}</div>
            <h3 style={{ fontSize: '2.1rem', fontWeight: '900', margin: '0 0 10px 0', background: 'linear-gradient(45deg, #00FF87, #60EFFF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {playerHp > botHp ? 'BATTLE VICTORY!' : 'BATTLE DEFEAT...'}
            </h3>
            <p style={{ color: '#a0aec0', fontSize: '1.1rem', marginBottom: '30px' }}>
              {playerHp > botHp ? `見事に ${selectedBot.name} を撃破しました！` : `力及ばず ${selectedBot.name} に敗北しました...`}
            </p>

            <div style={{
              background: 'rgba(255,255,255,0.04)',
              borderRadius: '16px',
              padding: '20px',
              marginBottom: '35px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              textAlign: 'left'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#a0aec0', fontWeight: 'bold' }}>対戦Bot:</span>
                <span style={{ fontWeight: '900', color: selectedBot.color }}>{selectedBot.emoji} {selectedBot.name}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#a0aec0', fontWeight: 'bold' }}>正解カード:</span>
                <span style={{ fontWeight: '900', color: '#00FF87' }}>{correctCount} / {totalRounds} Cards</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#a0aec0', fontWeight: 'bold' }}>最大コンボ:</span>
                <span style={{ fontWeight: '900', color: '#ff007a' }}>🔥 {maxCombo} COMBO</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '12px' }}>
                <span style={{ color: '#ffd700', fontWeight: '900' }}>獲得ゴールド:</span>
                <span style={{ fontWeight: '900', color: '#ffd700' }}>🪙 +{earnedCoins} G</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
              <button
                className="btn-battle"
                onClick={() => startGame(selectedBot)}
                style={{
                  background: 'linear-gradient(45deg, #00FF87, #60EFFF)',
                  border: 'none',
                  color: '#080c1c',
                  padding: '14px 32px',
                  borderRadius: '30px',
                  fontSize: '1.1rem',
                  fontWeight: '900',
                  cursor: 'pointer',
                  boxShadow: '0 5px 15px rgba(96, 239, 255, 0.3)'
                }}
              >
                🔄 Play Again
              </button>
              <button
                className="btn-battle"
                onClick={() => setGameStarted(false)}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#fff',
                  padding: '14px 32px',
                  borderRadius: '30px',
                  fontSize: '1.1rem',
                  fontWeight: '900',
                  cursor: 'pointer'
                }}
              >
                🚪 Back to Lobby
              </button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
