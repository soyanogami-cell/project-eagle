import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const TOEIC_SCENARIOS = [
  {
    id: 1,
    titleJa: '【リスニング Part 3】会話終了後、答えを2択で迷っている間に、スピーカーから「次の大問の最初の設問」の音声読み上げが始まってしまった！',
    titleEn: 'Part 3 Listening. While debating between 2 choices, the audio for the next set of questions begins!',
    options: [
      {
        textJa: '迷っているマークシートを綺麗に消して塗り直す（音声を聞きながら）',
        textEn: 'Erase and re-bubble the answer carefully while the next dialogue starts playing',
        timeEffect: -12,
        stressEffect: 35,
        scoreEffect: 5,
        commentJa: '❌ 最悪の雪崩崩壊！マークを直す手元に気を取られ、次の会話の冒頭（最も重要なシチュエーション設定）を100%聞き逃しました。この大問3問とも全滅します。',
        commentEn: '❌ Disastrous chain reaction! Fixing the bubble distracted you, losing the vital opening lines of the next audio.'
      },
      {
        textJa: '「過去の忘却ルール」を適用。直感で瞬時にマークし、スピーカーの音声（先読みのタイミング）に100%脳を同期させる',
        textEn: 'Apply the "Forget the Past" rule. Mark instantly and sync 100% of your brain with the new audio.',
        timeEffect: -1,
        stressEffect: -15,
        scoreEffect: 25,
        commentJa: '✅ プロの決断！TOEICリスニングで最も大切なのは「過去の失点を引きずらない」こと。即マークして次へ集中したことで、次の大問3問を見事満点回収！',
        commentEn: '✅ Pro decision! The most vital TOEIC skill is not dwelling on past errors. Restoring focus secured all subsequent points.'
      },
      {
        textJa: '焦って次の3つの設問の先読み（Pre-reading）を完全に諦め、ぶっつけ本番で聞く',
        textEn: 'Give up on pre-reading the next 3 questions and listen without any context',
        timeEffect: -5,
        stressEffect: 20,
        scoreEffect: 12,
        commentJa: '🔺 先読みなしでのPart 3攻略は極めて困難です。ストーリーの展開が予測できず、質問された瞬間にパニックになります。',
        commentEn: '🔺 Listening without pre-reading is highly risky. Lacking context triggers massive panic when questions begin.'
      }
    ]
  },
  {
    id: 2,
    titleJa: '【リスニング Part 3】設問の先読みに大失敗！会話が流れているが、問いがわからないまま無音で次のパッセージへ突入...',
    titleEn: '【Listening Part 3】Pre-reading failure! The dialogues are flowing, but you don\'t know the questions and the audio is finishing...',
    options: [
      {
        textJa: '慌てて放送を聞きながら、問題冊子の英語設問と選択肢を無理やり同時に読もうとする',
        textEn: 'Panic, and try to force-read the English options and questions while listening to the audio',
        timeEffect: -3.0,
        stressEffect: 40,
        scoreEffect: 5,
        commentJa: '❌ 処理限界オーバー！人間の脳は、英語を「聞きながら」同時に「速読」することは不可能です。両方中途半端になり全滅します。',
        commentEn: '❌ Cognitive overload! The brain cannot process speech and read fast at the same time. Both fail.'
      },
      {
        textJa: '読むのを完全にストップ。会話の「場面（場所）」「話者同士の関係」「最大の問題点」の3点だけに集中して全神経を耳に傾ける',
        textEn: 'Stop reading completely. Put 100% of your focus on "Setting", "Relationship", and "Main Problem" strictly by ear.',
        timeEffect: -0.5,
        stressEffect: -10,
        scoreEffect: 25,
        commentJa: '✅ 天才的対応！先読みを失ったら「耳100%」にシフトするのが鉄則。会話のあらすじが掴めれば、放送終了後に設問を読んでも十分間に合います。',
        commentEn: '✅ Superior adaptation! Shifting to "100% Ear" saves the day. If you capture the story, you can solve the Qs afterwards easily.'
      },
      {
        textJa: '目を閉じて「深呼吸して30秒捨てる」（※メンタルリセット発動）',
        textEn: 'Close your eyes and "breathe deeply to discard 30s" of the exam pacing.',
        timeEffect: -1.0,
        stressEffect: -30,
        scoreEffect: 15,
        isDeepBreathe: true,
        commentJa: '✅ 大英断！TOEICのリスニングは連続攻撃です。1セット（3問）を完全に「捨てる」ことで、次の大問で100%の精神力を回復させるのは極めて賢明。',
        commentEn: '✅ Grand strategy! Sacrificing 1 set of questions to recover your composure for all subsequent parts is a high-scorer law.'
      }
    ]
  },
  {
    id: 3,
    titleJa: '【リーディング Part 5】基本文法品詞問題のはずが、全く見覚えのない難解な形容詞が並び、30秒経過しても答えが絞り込めない！',
    titleEn: 'Part 5 Reading. A simple grammar check turns out to have extremely obscure adjectives, freezing you for 30s...',
    options: [
      {
        textJa: '前後の文脈からなんとか推理しようと1分半かけてじっくり英文を読む',
        textEn: 'Spend 90 seconds re-reading the sentence to deduce meanings from context',
        timeEffect: -90,
        stressEffect: 25,
        scoreEffect: 5,
        commentJa: '❌ 時間溶け！Part 5は「1問20秒」が鉄則。語彙を知らなければ、90秒考えても正答率は上がりません。Part 7を解く時間が1.5分吹き飛びました。',
        commentEn: '❌ Time sink! Part 5 has a strict "20s per Q" rule. If you don\'t know the word, 90s won\'t help. You lost 1.5 minutes for Part 7.'
      },
      {
        textJa: '「20秒損切りルール」を発動。最も確率の高そうな品詞の選択肢（接尾辞 -ly, -ive 等から類推）をマークし、ただちに次へ進む',
        textEn: 'Trigger the "20-second Cutoff". Guess from suffixes (-ly, -ive) and move on instantly.',
        timeEffect: -20,
        stressEffect: -10,
        scoreEffect: 20,
        commentJa: '✅ 素晴らしい！語彙問題に見えても「接尾辞による品詞判定」で正解できる場合があります。深追いせず、最速で次の問題へ切り替えた行動は完璧です。',
        commentEn: '✅ Excellent! Spotting parts-of-speech suffixes can resolve obscure words. Cutting losses to save time was flawless.'
      },
      {
        textJa: '一旦空白のまま飛ばして、リーディング試験終了のラスト1分で戻ってマークしようと計画する',
        textEn: 'Skip it entirely and plan to return during the last 1 minute of the exam',
        timeEffect: -5,
        stressEffect: 10,
        scoreEffect: 10,
        commentJa: '🔺 飛ばしマークは危険です。TOEICは最後にマークを戻す時間など1秒もありません。マークシートの行ズレバグを引き起こす原因になります。',
        commentEn: '🔺 Skipping is dangerous. TOEIC leaves zero margin at the end to re-check. It frequently causes row shifting errors.'
      }
    ]
  },
  {
    id: 4,
    titleJa: '【リーディング Part 7】最難関のトリプルパッセージ！登場人物の名前が酷似（Mr. Nielsen, Mr. Nelson, Mr. Nilson）し、誰が誰だか脳内大混乱！',
    titleEn: '【Reading Part 7】Triple passage names are extremely similar (Mr. Nielsen, Mr. Nelson, Mr. Nilson), causing a total mental freeze!',
    options: [
      {
        textJa: '大混乱したまま、何度も3つのドキュメントの差出人と宛先を行き来して同じ場所を滑り読みする',
        textEn: 'Read back and forth between document sender/receiver fields repeatedly in confusion',
        timeEffect: -4.0,
        stressEffect: 35,
        scoreEffect: 5,
        commentJa: '❌ ドロ沼化！名前の罠にハマって5分近く浪費しました。Part 7でのこの停滞は、最後の10問をすべて諦める悲惨な結末を招きます。',
        commentEn: '❌ Quagmire! Wasted 5 minutes. This stalling forces you to blind-guess the final 10 questions at the end.'
      },
      {
        textJa: '問題冊子の余白に「Nielsen＝買主」「Nelson＝不動産」「Nilson＝売主」と役割を一文字でメモし、人物構図を物理的に整理する',
        textEn: 'Write a quick memo in the margin: "Nielsen = Buyer", "Nelson = Broker", "Nilson = Seller" to visually clarify the relationships.',
        timeEffect: -1.0,
        stressEffect: -15,
        scoreEffect: 25,
        commentJa: '✅ 圧巻の回答スキル！似た名前は「役割名」に脳内で置き換えるのが鉄則。余白へのメモは最も手堅い解決策です。',
        commentEn: '✅ Outstanding skill! Replacing names with role terms and noting them on the booklet is the bulletproof solution.'
      },
      {
        textJa: '名前の識別をあえて諦め、設問に書かれている「具体的な金額や日付（数値ファクト）」だけをドキュメントから直接狙い撃ちしてマークする',
        textEn: 'Give up on distinguishing names, and strictly target-scan concrete prices or dates mentioned in the question.',
        timeEffect: -1.5,
        stressEffect: -5,
        scoreEffect: 18,
        commentJa: '✅ 非常にスマート！名前が混乱しても、数字や日付のファクト問題は文脈を越えてピンポイント抽出可能。部分点を稼ぐ最高の大人の戦術。',
        commentEn: '✅ Highly strategic! Numeric facts can be target-extracted without tracking complex character webs. Great for securing partial scores.'
      }
    ]
  },
  {
    id: 5,
    titleJa: '【リーディング Part 7】時計を見ると残り時間わずか15分。しかし、最難関の『ダブル・トリプルパッセージ』が丸ごと3つ（計15問）も手つかずで残っている！',
    titleEn: 'Part 7 Reading. Only 15 minutes left, but 3 massive double/triple passages (15 Qs) are untouched!',
    options: [
      {
        textJa: '焦って全文章を力技で速読しようとパニックになりながらスクロールする',
        textEn: 'Panic, force-read all paragraphs, and scroll up and down frantically',
        timeEffect: -15,
        stressEffect: 50,
        scoreEffect: 5,
        commentJa: '❌ スコア崩壊！焦るあまりにメールの内容が1行も頭に入らず、15分間迷走した挙げ句、ほぼ全てのマークが適当な「塗り絵」になってしまいました。',
        commentEn: '❌ Score collapse! Panic blocked all text comprehension. You ended up random-guessing almost all 15 questions.'
      },
      {
        textJa: '「部分点最大化（ピンポイント爆撃）」を発動。15問のうち『数字・日付・大文字名詞』を問う単一文書だけの簡単な問いを最優先で回収し、重いクロスリファレンス問題は一律で「C」マークで即座に捨てる',
        textEn: 'Enforce "Pinpoint Bombing". Target dates, numbers, and capital nouns from single documents. Random-guess heavy cross-references.',
        timeEffect: -12,
        stressEffect: -20,
        scoreEffect: 24,
        commentJa: '✅ 神業的戦術！これぞハイスコア獲得のプロの奥義。トリプルパッセージでも「最初の2問は1つの文書だけで解ける」ルールを利用し、短時間で得点だけをむしり取りました！',
        commentEn: '✅ Pro tier tactic! Utilizing the rule that "the first 2 Qs of multi-passages only need 1 document" allowed you to sweep major points.'
      },
      {
        textJa: '一番最後のパッセージ（トリプル）を丸ごと捨て、ダブルパッセージ2つ（10問）だけを丁寧に精読して全問正解を狙う',
        textEn: 'Abandon the very last passage (triple) entirely, and focus strictly on double passages (10 Qs) for perfect accuracy.',
        timeEffect: -14,
        stressEffect: -10,
        scoreEffect: 18,
        commentJa: '✅ 極めて合理的な判断！重すぎる最後の5問を切り捨て、解ける10問の正解精度を100%に高めたことで、自己ベストスコアの更新へ見事繋がりました。',
        commentEn: '✅ Highly logical decision! Abandoning the final 5 Qs to guarantee 100% accuracy on 10 Qs secured your target score.'
      }
    ]
  }
];

export default function ToeicPressureTrainer() {
  const navigate = useNavigate();
  const location = useLocation();
  const isEn = location.pathname.endsWith('-en');

  const [gameState, setGameState] = useState('lobby'); // lobby, playing, result
  const [currentScenarioIdx, setCurrentScenarioIdx] = useState(0);
  
  // Game parameters (TOEIC starts with 75 minutes of Reading section simulation)
  const [timeRemaining, setTimeRemaining] = useState(75); 
  const [stressLevel, setStressLevel] = useState(25); // 0 to 100
  const [mentalScore, setMentalScore] = useState(50);
  const [selectedOption, setSelectedOption] = useState(null);

  // Task 47: Click Reaction speed tracker
  const [scenarioStartTime, setScenarioStartTime] = useState(0);
  const [decisionTimes, setDecisionTimes] = useState([]);

  // Task 46: Breathing tranquil state
  const [isBreathing, setIsBreathing] = useState(false);
  const [breathingText, setBreathingText] = useState('Suuuu... (Inhale)');

  // Task 50: Accelerating countdown timer
  const [questionTimer, setQuestionTimer] = useState(15);
  const timerRef = useRef(null);

  const currentScenario = TOEIC_SCENARIOS[currentScenarioIdx];

  useEffect(() => {
    document.title = isEn ? 'TOEIC Speed-Pacing & Stress Trainer | Project Eagle' : 'TOEIC タイムアタック＆焦り克服ゲーム | Project Eagle';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', isEn ? 'Master the high-speed decision making required for TOEIC L&R. Train your "courage to skip" in this simulated game.' : '1秒の迷いが命取り！TOEIC L&Rの本番時間プレッシャーを突破するため、Part 3の先読み崩壊やPart 5＆7 of 「損切り・部分点爆撃」の判断力を鍛えるシナリオゲーム。');
  }, [isEn]);

  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  // Handle countdown timer
  useEffect(() => {
    if (gameState === 'playing' && !selectedOption && !isBreathing) {
      setQuestionTimer(15);
      setScenarioStartTime(Date.now());
      
      clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setQuestionTimer(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleTimeout();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [gameState, currentScenarioIdx, selectedOption, isBreathing]);

  const handleTimeout = () => {
    // Task 50 freeze penalty
    handleVibrate();
    setStressLevel(prev => Math.min(100, prev + 35));
    setTimeRemaining(prev => Math.max(0, prev - 6));
    setMentalScore(prev => Math.max(0, prev - 15));
    
    const timeoutOption = {
      commentJa: '⏱️ 判断時間切れ！TOEICは「1秒のフリーズが数十点の損失」に直結します。20秒悩んで見当がつかなければ即適当に塗って次に進む「高速損切りリズム」を叩き込みましょう！',
      commentEn: '⏱️ Time Out! TOEIC is a rapid-fire exam. Freezing for 15 seconds costs you dozens of points at the end. Instantly bubble and move forward!'
    };
    setSelectedOption(timeoutOption);
    setDecisionTimes(prev => [...prev, 15000]);
  };

  const startGame = () => {
    setGameState('playing');
    setCurrentScenarioIdx(0);
    setTimeRemaining(75);
    setStressLevel(25);
    setMentalScore(50);
    setSelectedOption(null);
    setDecisionTimes([]);
    setIsBreathing(false);
  };

  // Task 40: Mobile vibration
  const handleVibrate = () => {
    if (navigator.vibrate) {
      navigator.vibrate([15, 30, 15]);
    }
  };

  // Task 46: Tranquil 3s deep breath cycle
  const startBreathingCycle = (opt) => {
    setIsBreathing(true);
    handleVibrate();
    
    let stage = 0;
    const breatheInterval = setInterval(() => {
      stage += 1;
      if (stage === 1) setBreathingText(isEn ? 'Haaaah... (Exhale)' : 'ゆっくり息を吐き出す...');
      if (stage === 2) setBreathingText(isEn ? 'Recalibrate your speed...' : '脳をリセットして、最速状態へ...');
      if (stage === 3) {
        clearInterval(breatheInterval);
        setIsBreathing(false);
        applyOptionEffects(opt);
      }
    }, 1000);
  };

  const handleSelectOption = (opt) => {
    clearInterval(timerRef.current);
    const clickDuration = Date.now() - scenarioStartTime;
    setDecisionTimes(prev => [...prev, clickDuration]);

    if (opt.isDeepBreathe) {
      startBreathingCycle(opt);
    } else {
      applyOptionEffects(opt);
    }
  };

  const applyOptionEffects = (opt) => {
    setSelectedOption(opt);
    const normalizedTimeEffect = opt.timeEffect < -10 ? Math.round(opt.timeEffect / 5) : opt.timeEffect;
    setTimeRemaining(prev => Math.max(0, prev + normalizedTimeEffect));
    setStressLevel(prev => Math.min(100, Math.max(0, prev + opt.stressEffect)));
    setMentalScore(prev => Math.min(100, Math.max(0, prev + opt.scoreEffect)));
    handleVibrate();
  };

  const handleNext = () => {
    setSelectedOption(null);
    if (currentScenarioIdx < TOEIC_SCENARIOS.length - 1) {
      setCurrentScenarioIdx(prev => prev + 1);
    } else {
      setGameState('result');
    }
  };

  // Task 47: Reaction Time stats
  const getAverageReactionTime = () => {
    if (decisionTimes.length === 0) return 0;
    const sum = decisionTimes.reduce((a, b) => a + b, 0);
    return (sum / decisionTimes.length / 1000).toFixed(2);
  };

  const getReactSpeedScore = () => {
    const avg = parseFloat(getAverageReactionTime());
    if (avg === 0) return 0;
    const score = Math.round(110 - avg * 8);
    return Math.max(10, Math.min(100, score));
  };

  // Task 48: AI Neon Badge
  const getResilienceBadge = () => {
    const finalMental = mentalScore;
    const finalStress = stressLevel;
    
    if (finalMental >= 85 && finalStress <= 40) return { tier: 'SSS', desc: isEn ? 'God-Tier Pacer (990 Mind)' : '神速の全知全能（990満点脳）', color: '#00f6ff', textGlow: '0 0 10px #00f6ff, 0 0 20px #00f6ff, 0 0 40px #00a8ff' };
    if (finalMental >= 75 && finalStress <= 55) return { tier: 'SS', desc: isEn ? 'Elite Skip-Master' : '絶技の損切り達人', color: '#ffb300', textGlow: '0 0 10px #ffb300, 0 0 20px #ffb300, 0 0 40px #ff6f00' };
    if (finalMental >= 60 && finalStress <= 70) return { tier: 'A', desc: isEn ? 'High Speed Decision' : '高機動決断士', color: '#2ecc71', textGlow: '0 0 10px #2ecc71, 0 0 20px #2ecc71, 0 0 40px #27ae60' };
    if (finalMental >= 45 && finalStress <= 80) return { tier: 'B', desc: isEn ? 'Composed Guard' : '沈着なる防壁', color: '#3498db', textGlow: '0 0 10px #3498db, 0 0 20px #3498db, 0 0 40px #2980b9' };
    if (finalMental >= 30) return { tier: 'C', desc: isEn ? 'Struggling Pacer' : '戦術迷走兵', color: '#f1c40f', textGlow: '0 0 10px #f1c40f, 0 0 20px #f1c40f, 0 0 40px #d35400' };
    return { tier: 'D', desc: isEn ? 'Time Over-Freeze' : '泥沼フリーズ魔', color: '#e74c3c', textGlow: '0 0 10px #e74c3c, 0 0 20px #e74c3c, 0 0 40px #c0392b' };
  };

  // Task 49: Twitter share
  const shareOnX = () => {
    const badge = getResilienceBadge();
    const text = isEn 
      ? `I achieved Rank [${badge.tier}: ${badge.desc}] in Project Eagle's TOEIC Pacing Blitz! Mental Score: ${mentalScore}/100. Avg reaction speed: ${getAverageReactionTime()}s. Can you handle the 2-hour pacing war?`
      : `Project EagleのTOEIC極限アタックで、本番焦り耐性【Rank ${badge.tier}: ${badge.desc}】を獲得！メンタル値: ${mentalScore}/100、平均決断スピード: ${getAverageReactionTime()}秒！本番を戦い抜く損切り力！`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent('https://soya-eagle-online.web.app/guide/toeic-pressure-trainer')}`;
    window.open(url, '_blank');
  };

  const getStressBg = () => {
    if (stressLevel >= 80) return 'linear-gradient(135deg, rgba(231,76,60,0.25) 0%, rgba(231,76,60,0.05) 100%)';
    if (stressLevel >= 55) return 'linear-gradient(135deg, rgba(230,126,34,0.18) 0%, rgba(230,126,34,0.04) 100%)';
    return 'linear-gradient(135deg, rgba(46,204,113,0.15) 0%, rgba(46,204,113,0.03) 100%)';
  };

  const getStressColor = () => {
    if (stressLevel >= 80) return '#e74c3c';
    if (stressLevel >= 55) return '#e67e22';
    return '#2ecc71';
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: 'var(--bg-color)', 
      color: 'var(--text-primary)', 
      fontFamily: '"Inter", Arial, sans-serif',
      position: 'relative',
      overflowX: 'hidden'
    }}>
      
      {/* Task 45 Red Pulsing border for Stress >= 80 */}
      {gameState === 'playing' && stressLevel >= 80 && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          pointerEvents: 'none',
          zIndex: 9999,
          animation: 'pulseRedBorder 1.2s infinite ease-in-out',
          border: '10px solid #e74c3c',
        }} />
      )}

      <style>{`
        @keyframes pulseRedBorder {
          0% { border-color: rgba(231, 76, 60, 0.4); box-shadow: inset 0 0 20px rgba(231, 76, 60, 0.5); }
          50% { border-color: rgba(231, 76, 60, 0.95); box-shadow: inset 0 0 50px rgba(231, 76, 60, 0.9); }
          100% { border-color: rgba(231, 76, 60, 0.4); box-shadow: inset 0 0 20px rgba(231, 76, 60, 0.5); }
        }
        @keyframes blinkTimerFast {
          0% { opacity: 0.2; color: #e74c3c; transform: scale(1); }
          50% { opacity: 1; color: #ff0000; transform: scale(1.15); }
          100% { opacity: 0.2; color: #e74c3c; transform: scale(1); }
        }
        @keyframes neonPulse {
          0% { text-shadow: 0 0 10px var(--neon-color), 0 0 20px var(--neon-color); }
          50% { text-shadow: 0 0 20px var(--neon-color), 0 0 35px var(--neon-color), 0 0 50px var(--neon-color); }
          100% { text-shadow: 0 0 10px var(--neon-color), 0 0 20px var(--neon-color); }
        }
      `}</style>

      {/* Tranquil Breathing Overlay (Task 46) */}
      <AnimatePresence>
        {isBreathing && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: 'rgba(16, 26, 22, 0.96)',
              zIndex: 10000,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              color: '#a3e4d7',
              textAlign: 'center',
              padding: '20px'
            }}
          >
            <motion.div 
              animate={{ scale: [0.92, 1.25, 0.92], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{
                width: '180px',
                height: '180px',
                borderRadius: '90px',
                border: '4px solid #2ecc71',
                boxShadow: '0 0 30px rgba(46, 204, 113, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '40px',
                background: 'radial-gradient(circle, rgba(46,204,113,0.1) 0%, transparent 70%)'
              }}
            >
              <span style={{ fontSize: '1.25rem', fontWeight: '800', color: '#58d68d' }}>
                🦅 {isEn ? 'Eagle' : '心呼吸'}
              </span>
            </motion.div>
            
            <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#fff', marginBottom: '20px', letterSpacing: '2px' }}>
              {breathingText}
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#a3e4d7', maxWidth: '450px', lineHeight: 1.6 }}>
              {isEn 
                ? 'Sacrificing 30 virtual seconds to fully tranquilize your nerves. High-scorers possess the absolute control to rest.'
                : 'あえて余力時間を捨てることで、脳内パニックを完全に消滅させています。この損切りこそが合格の奥義。'}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header style={{ padding: '16px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--card-border)', background: 'var(--card-bg)' }}>
        <div style={{ fontSize: '1.4rem', fontWeight: '900', cursor: 'pointer' }} onClick={() => navigate('/')}>🦅 Project Eagle</div>
        <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: 'linear-gradient(135deg, var(--primary), #00A6DF)', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '20px', fontWeight: '800', cursor: 'pointer' }}>
          {isEn ? 'Practice Free →' : '無料で練習する →'}
        </button>
      </header>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '50px 20px 80px' }}>
        
        {/* Breadcrumb & Switcher */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '35px', fontSize: '0.9rem', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>🏠 Home</span>
            <span>/</span>
            <span style={{ cursor: 'pointer' }} onClick={() => navigate(isEn ? '/guide/toeic-en' : '/guide/toeic')}>{isEn ? 'TOEIC Guide' : 'TOEIC総合ガイド'}</span>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{isEn ? 'Pacing Trainer' : '時間プレッシャーゲーム'}</span>
          </div>

          <button
            onClick={() => navigate(isEn ? '/guide/toeic-pressure-trainer' : '/guide/toeic-pressure-trainer-en')}
            style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer' }}
          >
            🌐 {isEn ? '日本語版を読む' : 'Read in English'}
          </button>
        </div>

        {/* Lobby State */}
        {gameState === 'lobby' && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center', padding: '30px 10px' }}>
            <div style={{ fontSize: '4.5rem', marginBottom: '20px' }}>🧠</div>
            <h1 style={{ fontSize: '2.3rem', fontWeight: '900', marginBottom: '16px', background: 'linear-gradient(135deg, var(--text-primary), var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {isEn ? 'TOEIC Speed-Pacing & Stress Simulator' : 'TOEIC タイムアタック＆焦り克服ゲーム'}
            </h1>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7, marginBottom: '40px' }}>
              {isEn ? 'TOEIC is a battle against the clock. Lingering on a single vocabulary question or listening slip will ruin your entire score. Train your "courage to skip" and install high-speed decision-making rhythms!' : 'TOEICは時間との極限の戦いです。1問の文法問題で迷ったり、リスニングの一瞬の聞き逃しに囚われることがスコア崩壊の主因。このシミュレーションで「損切り（即飛ばす）」と「部分点爆撃」の判断スピードを鍛え、本番を完走しましょう！'}
            </p>

            <button onClick={startGame} className="btn-scale" style={{ background: 'linear-gradient(135deg, var(--primary), #00A6DF)', color: '#fff', border: 'none', padding: '18px 55px', borderRadius: '30px', fontWeight: '900', fontSize: '1.2rem', cursor: 'pointer', boxShadow: '0 8px 25px rgba(0,118,255,0.4)' }}>
              🎮 {isEn ? 'Start TOEIC Trainer Game' : 'ゲームを開始する ➔'}
            </button>
          </motion.div>
        )}

        {/* Playing State */}
        {gameState === 'playing' && (
          <motion.div key={currentScenarioIdx} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
            
            {/* HUD Status Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', marginBottom: '30px' }}>
              
              {/* Pacing Time */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '20px', padding: '14px 10px', textAlign: 'center' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                  ⏳ {isEn ? 'SIMULATED READING TIME' : 'バーチャル残りリーディング時間'}
                </span>
                <span style={{ fontSize: '1.6rem', fontWeight: '900', color: timeRemaining < 15 ? '#e74c3c' : 'var(--text-primary)' }}>
                  {timeRemaining} <span style={{ fontSize: '0.9rem', fontWeight: 'normal' }}>{isEn ? 'min' : '分'}</span>
                </span>
              </div>

              {/* Stress Gauge */}
              <div style={{ background: getStressBg(), border: `1px solid ${getStressColor()}33`, borderRadius: '20px', padding: '14px 10px', textAlign: 'center', transition: 'all 0.3s' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: '800', color: getStressColor(), display: 'block', marginBottom: '4px' }}>
                  🚨 {isEn ? 'STRESS & PANIC INDEX' : '脳内ストレス・焦り指数'}
                </span>
                <span style={{ fontSize: '1.6rem', fontWeight: '900', color: getStressColor() }}>
                  {stressLevel}%
                </span>
              </div>

              {/* Task 50: Question Countdown Timer */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '20px', padding: '14px 10px', textAlign: 'center' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                  ⏱️ {isEn ? 'DECISION LIMIT' : '最速決断リミット'}
                </span>
                <span style={{ 
                  fontSize: '1.6rem', 
                  fontWeight: '900',
                  display: 'inline-block',
                  animation: questionTimer <= 5 ? `blinkTimerFast ${questionTimer <= 2 ? '0.2s' : '0.4s'} infinite linear` : 'none',
                  color: questionTimer <= 5 ? '#e74c3c' : 'var(--text-primary)'
                }}>
                  {questionTimer} <span style={{ fontSize: '0.9rem', fontWeight: 'normal' }}>{isEn ? 'sec' : '秒'}</span>
                </span>
              </div>

            </div>

            {/* Scenario Display Panel */}
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '30px', boxShadow: '0 8px 32px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <span style={{ background: 'rgba(46,204,113,0.15)', color: '#2ecc71', fontWeight: '900', padding: '4px 12px', borderRadius: '10px', fontSize: '0.8rem' }}>
                  SCENARIO {currentScenarioIdx + 1} / {TOEIC_SCENARIOS.length}
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  {isEn ? 'Exam Type: TOEIC L&R' : '試験区分: TOEIC L&R'}
                </span>
              </div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '800', lineHeight: 1.6, margin: 0, color: 'var(--text-primary)' }}>
                {isEn ? currentScenario.titleEn : currentScenario.titleJa}
              </h2>
            </div>

            {/* Options or Feedback */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {!selectedOption ? (
                currentScenario.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(opt)}
                    className="btn-scale"
                    style={{
                      background: 'var(--card-bg)', border: '1px solid var(--card-border)', color: 'var(--text-primary)',
                      padding: '20px 24px', borderRadius: '16px', fontWeight: '800', fontSize: '0.98rem',
                      cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '15px'
                    }}
                  >
                    <span style={{ width: '28px', height: '28px', borderRadius: '14px', background: 'var(--bg-color)', border: '1px solid var(--card-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span style={{ flex: 1 }}>{isEn ? opt.textEn : opt.textJa}</span>
                  </button>
                ))
              ) : (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '30px' }}>
                  <h3 style={{ margin: '0 0 15px 0', fontSize: '1.15rem', fontWeight: '800', color: getStressColor() }}>
                    💡 {isEn ? 'Tactical Feedback' : '行動のフィードバック'}
                  </h3>
                  <p style={{ margin: '0 0 25px 0', color: 'var(--text-secondary)', fontSize: '1.02rem', lineHeight: 1.7, fontWeight: '600' }}>
                    {isEn ? selectedOption.commentEn : selectedOption.commentJa}
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button onClick={handleNext} className="btn-scale" style={{ background: 'var(--primary)', color: '#fff', border: 'none', padding: '12px 35px', borderRadius: '20px', fontWeight: '800', cursor: 'pointer' }}>
                      {isEn ? 'Next Scenario ➔' : '次のシナリオへ ➔'}
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {/* Result State */}
        {gameState === 'result' && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center' }}>
            
            {/* Task 48: Neon Badge Display */}
            <div style={{ marginBottom: '35px', padding: '10px' }}>
              <span style={{ display: 'block', fontSize: '0.9rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '10px' }}>
                🏆 {isEn ? 'AI EVALUATED RESILIENCE TIER' : 'AIによる本番焦り耐性判定'}
              </span>
              <div style={{
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '25px 50px',
                borderRadius: '30px',
                background: 'rgba(15, 23, 42, 0.8)',
                border: `3px solid ${getResilienceBadge().color}`,
                boxShadow: `0 0 20px ${getResilienceBadge().color}50, inset 0 0 15px ${getResilienceBadge().color}30`
              }}>
                <span style={{
                  fontSize: '4.5rem',
                  fontWeight: '950',
                  color: getResilienceBadge().color,
                  lineHeight: '1.1',
                  letterSpacing: '1px',
                  animation: 'neonPulse 2s infinite ease-in-out',
                  '--neon-color': getResilienceBadge().color
                }}>
                  {getResilienceBadge().tier}
                </span>
                <span style={{
                  fontSize: '1.2rem',
                  fontWeight: '800',
                  color: '#fff',
                  marginTop: '10px',
                  letterSpacing: '1px'
                }}>
                  {getResilienceBadge().desc}
                </span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>
              
              {/* Mental score */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '20px', textAlign: 'center' }}>
                <span style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '8px' }}>
                  🛡️ {isEn ? 'SPEED-DECISION RATE' : '最速決断力指数'}
                </span>
                <span style={{ fontSize: '2.5rem', fontWeight: '900', color: mentalScore >= 75 ? 'var(--primary)' : '#e67e22' }}>
                  {mentalScore} <span style={{ fontSize: '1.1rem', fontWeight: 'normal', color: 'var(--text-muted)' }}>/ 100</span>
                </span>
              </div>

              {/* Stress outcome */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '20px', textAlign: 'center' }}>
                <span style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '8px' }}>
                  ⏳ {isEn ? 'SAVED READING TIME' : '確保できた後半回答時間'}
                </span>
                <span style={{ fontSize: '2.5rem', fontWeight: '900', color: timeRemaining >= 65 ? '#2ecc71' : '#e74c3c' }}>
                  {timeRemaining} <span style={{ fontSize: '1.1rem', fontWeight: 'normal', color: 'var(--text-muted)' }}>/ 75分</span>
                </span>
              </div>

              {/* Task 47: Decision Speed Rating */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '20px', textAlign: 'center' }}>
                <span style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '8px' }}>
                  ⚡ {isEn ? 'REACT SPEED RATING' : '判断速度レーティング'}
                </span>
                <span style={{ fontSize: '2.5rem', fontWeight: '900', color: getReactSpeedScore() >= 80 ? '#00f6ff' : '#f1c40f' }}>
                  {getReactSpeedScore()} <span style={{ fontSize: '1.1rem', fontWeight: 'normal', color: 'var(--text-muted)' }}>/ 100</span>
                </span>
                <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  {isEn ? `Avg: ${getAverageReactionTime()} sec` : `平均判断: ${getAverageReactionTime()}秒`}
                </span>
              </div>

            </div>

            {/* Verdict Box */}
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '30px', borderLeft: '6px solid var(--primary)', textAlign: 'left', marginBottom: '40px' }}>
              <h3 style={{ margin: '0 0 10px 0', fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                📢 {isEn ? 'TOEIC Pacing Diagnosis' : 'AIによるTOEIC回答リズム診断'}
              </h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.98rem' }}>
                {mentalScore >= 70 ? (
                  isEn 
                    ? 'Perfect! You are a master of "tactical omission". You understand that abandoning hard 5pts questions to secure 50+ minutes for Part 7 reading is the golden law of TOEIC. Keep this pacing on the actual test!'
                    : '完璧です！あなたにはTOEICハイスコアに不可欠な「戦略的損切り」の覚悟があります。解けない5点問題に時間を奪われるのを防ぎ、Part 7に50分以上を確保するためのスピード決断ができています。本番もこの回答リズムを維持しましょう！'
                ) : (
                  isEn 
                    ? 'Caution: You tend to obsess over past listening slip-ups or difficult vocabulary. Remember, lingering for more than 30s in Part 5 ruins your entire Reading section. Train your brain to discard impossible Qs rapidly!'
                    : '警告：過去の聞き逃しを引きずったり、Part 5で立ち止まってしまう「泥沼フリーズ」の傾向があります。TOEICでは、1問でも30秒以上悩めばリーディング全体のペースが崩壊します。「分からない問題は適当に塗って次に進む」忘却リズムをインストールしましょう！'
                )}
              </p>
            </div>

            {/* CTAs */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', flexWrap: 'wrap' }}>
              <button onClick={startGame} style={{ background: 'var(--bg-color)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', padding: '14px 30px', borderRadius: '25px', fontWeight: '800', cursor: 'pointer' }}>
                🔄 {isEn ? 'Try Again' : 'もう一度挑戦'}
              </button>
              
              {/* Task 49: Twitter Share */}
              <button onClick={shareOnX} style={{ background: '#1da1f2', color: '#fff', border: 'none', padding: '14px 30px', borderRadius: '25px', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                🐦 {isEn ? 'Share Rank on X' : '耐性ランクをXでシェア'}
              </button>

              <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: 'linear-gradient(135deg, var(--primary), #00A6DF)', color: '#fff', border: 'none', padding: '14px 40px', borderRadius: '25px', fontWeight: '900', cursor: 'pointer' }}>
                🦅 {isEn ? 'Start Speed Practice Now' : '無料で実戦スピード練習へ ➔'}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
