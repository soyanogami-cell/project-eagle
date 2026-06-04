import React, { useState, useEffect, useContext, useRef } from 'react';
import { AppContext } from '../contexts/AppContext';
import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';
import { playHarukaVoice } from '../utils/audio';

// Visual Novel Story Nodes specifically for "Positive Japanese" starring Haruka
const POSITIVE_STORY_NODES = [
  {
    id: 'start',
    speaker: 'ハルカ部長 (Haruka)',
    avatar: '/images/haruka_tsundere.png',
    expression: 'tsundere',
    text: 'ちょっと、あなた！さっきからため息ばかりついて、手元が全く動いていないじゃない！',
    english: '(Hey you! You have been doing nothing but sighing all this time, and your hands aren\'t moving at all!)',
    hasOptions: false,
    nextNode: 'stressed_observe'
  },
  {
    id: 'stressed_observe',
    speaker: 'ハルカ部長 (Haruka)',
    avatar: '/images/haruka_tsundere.png',
    expression: 'tsundere',
    text: '言いたいことがあるなら、はっきりおっしゃい！私の前でゾンビみたいに暗いオーラを出さないでくれる？',
    english: '(If you have something to say, say it clearly! Could you not release such a dark zombie-like aura in front of me?)',
    hasOptions: true,
    options: [
      {
        text: 'すみません、少しキャパオーバーです… (Sorry, I am a bit over my capacity...)',
        isCorrect: true,
        reply: 'キャパオーバー……まったく、素直に言いなさいよ。無理してパンクされたら私が一番困るんだからね！',
        englishReply: '(Over capacity... Honestly, just say it honestly. If you push yourself and collapse, I will be the one in trouble!)',
        tip: 'PERFECT! In stressful Japanese corporate settings, admitting limits politely with 「キャパオーバーです」 helps prevent burnout and manages expectations.',
        nextNode: 'offer_task',
        healAmount: 30
      },
      {
        text: '全然大丈夫です！まだ朝まで働けます！ (I\'m completely fine! I can still work until morning!)',
        isCorrect: false,
        reply: '何が大丈夫よ！目が完全に死んでるじゃない！そんな空元気で仕事されても効率が悪くて大迷惑よ！',
        englishReply: '(What is fine! Your eyes are completely dead! Working with such fake energy is just inefficient and a huge nuisance!)',
        tip: 'INCORRECT. Pushing yourself blindly with false confidence in Japanese culture can lead to major mistakes and team burden. Learn to state your physical/mental symptoms properly.',
        nextNode: 'haruka_scold',
        damageAmount: 25
      }
    ]
  },
  {
    id: 'haruka_scold',
    speaker: 'ハルカ部長 (Haruka)',
    avatar: '/images/haruka_angry.png',
    expression: 'angry',
    text: 'はぁ…自分の状態も把握できないなんて、社会人として論外よ。ちょっとこっちのミーティングルームに来なさい。',
    english: '(Sigh... Not even understanding your own state is out of the question as a professional. Come over to this meeting room for a moment.)',
    hasOptions: false,
    nextNode: 'meeting_room'
  },
  {
    id: 'offer_task',
    speaker: 'ハルカ部長 (Haruka)',
    avatar: '/images/haruka_blushing.png',
    expression: 'blushing',
    text: 'まあ、自分の限界を素直に申告できたのは評価してあげるわ。…でも、明日のイベントの追加資料作り、あなたにお願いしようと思ってたのよね。どう？',
    english: '(Well, I\'ll praise you for honestly declaring your limit. ...But I was planning to ask you to create the extra materials for tomorrow\'s event. How about it?)',
    hasOptions: true,
    options: [
      {
        text: 'お気持ちは嬉しいですが、遠慮しておきます。今は手が離せません。 (I appreciate the thought, but I will decline. I\'m tied up right now.)',
        isCorrect: true,
        reply: '…ふん、断る勇気も身についているようね。そうよ、無理に引き受けて締め切りを落とされるより、最初から断ってくれた方がずっといいわ。',
        englishReply: '(Hmph, it seems you have also acquired the courage to decline. That\'s right, rather than accepting forcefully and missing deadlines, declining from the start is much better.)',
        tip: 'PERFECT! Using 「お気持ちは嬉しいですが、遠慮しておきます」 sets a healthy, respectful boundary without sounding aggressive.',
        nextNode: 'breathing_intro',
        healAmount: 40
      },
      {
        text: '無理をすれば、なんとかやれます！ (If I push myself, I can somehow do it!)',
        isCorrect: false,
        reply: 'だから「無理をするな」って言ってるでしょ！私の言うことを聞きなさい！これ以上仕事を抱えたら本当に倒れるわよ！',
        englishReply: '(That\'s why I\'m saying "don\'t push yourself"! Listen to me! If you take on any more work, you will truly collapse!)',
        tip: 'INCORRECT. Constantly saying "I can somehow do it" under extreme fatigue violates personal boundaries and harms team reliability.',
        nextNode: 'breathing_intro',
        damageAmount: 20
      }
    ]
  },
  {
    id: 'meeting_room',
    speaker: 'ハルカ部長 (Haruka)',
    avatar: '/images/haruka_tsundere.png',
    expression: 'tsundere',
    text: 'いい？仕事より大切なのは、あなたの健康とパフォーマンスの維持よ。まずはそのガチガチになった肩の力を抜きなさい。',
    english: '(Listen. What\'s more important than work is maintaining your health and performance. First, relax those stiff shoulders.)',
    hasOptions: false,
    nextNode: 'breathing_intro'
  },
  {
    id: 'breathing_intro',
    speaker: 'ハルカ部長 (Haruka)',
    avatar: '/images/haruka_happy.png',
    expression: 'happy',
    text: 'ほら、パソコンから手を離して、私の合図に合わせて深呼吸するのよ！いい？３サイクル、完璧にやりきるのよ！',
    english: '(Come on, take your hands off the computer, and take deep breaths along with my signals! Understood? Complete 3 cycles perfectly!)',
    hasOptions: false,
    isBreathingTrigger: true
  }
];

export default function PositiveStoryView({ onClose }) {
  const { user, coins, setCoins, addIntimacyXP } = useContext(AppContext);
  const [currentNodeId, setCurrentNodeId] = useState('start');
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [kokoroHP, setKokoroHP] = useState(50); // Mental health bar (starts at 50%)
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  // Interactive Mindfulness Breathing states
  const [isBreathingMode, setIsBreathingMode] = useState(false);
  const [breathingStep, setBreathingStep] = useState('ready'); // 'ready' | 'inhale' | 'hold' | 'exhale' | 'done'
  const [breathingCycle, setBreathingCycle] = useState(1);
  const [breathingTimer, setBreathingTimer] = useState(0);
  const breathingIntervalRef = useRef(null);
  
  // Ending & Reward states
  const [isEndingActive, setIsEndingActive] = useState(false);
  const [rewardClaimed, setRewardClaimed] = useState(false);

  const currentNode = POSITIVE_STORY_NODES.find(n => n.id === currentNodeId) || POSITIVE_STORY_NODES[0];

  // Dynamic Avatar image based on node/options
  const currentAvatar = selectedOption 
    ? (selectedOption.isCorrect ? '/images/haruka_happy.png' : '/images/haruka_angry.png') 
    : currentNode.avatar;

  // TTS Voice player using speech synthesis
  const speakDialogue = (text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/\([^)]+\)/g, '').trim(); // Remove english translation helper
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'ja-JP';
    utterance.rate = 0.95;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    speakDialogue(currentNode.text);
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [currentNodeId]);

  // Handle visual novel choice selections
  const handleOptionSelect = (option) => {
    if (selectedOption) return;
    setSelectedOption(option);
    setShowFeedback(true);

    if (option.isCorrect) {
      setKokoroHP(prev => Math.min(100, prev + (option.healAmount || 0)));
      speakDialogue(option.reply);
      // Play tsundere tap or positive sounds
      playHarukaVoice('tap');
      addIntimacyXP(15);
    } else {
      setKokoroHP(prev => Math.max(10, prev - (option.damageAmount || 0)));
      speakDialogue(option.reply);
      playHarukaVoice('tap');
    }
  };

  const handleNextClick = () => {
    if (selectedOption) {
      const nextId = selectedOption.nextNode;
      setSelectedOption(null);
      setShowFeedback(false);
      
      // If the next state triggers breathing, start it
      const nextNodeObj = POSITIVE_STORY_NODES.find(n => n.id === nextId);
      if (nextNodeObj && nextNodeObj.isBreathingTrigger) {
        setIsBreathingMode(true);
        startBreathingExercise();
      } else if (nextId) {
        setCurrentNodeId(nextId);
      }
    } else {
      if (currentNode.isBreathingTrigger) {
        setIsBreathingMode(true);
        startBreathingExercise();
      } else if (currentNode.nextNode) {
        setCurrentNodeId(currentNode.nextNode);
      }
    }
  };

  // Interactive Breathing Engine (Inhale 4s -> Hold 2s -> Exhale 6s)
  const startBreathingExercise = () => {
    setBreathingStep('ready');
    setBreathingTimer(3);
    setBreathingCycle(1);
    
    // Initial 3-second countdown to start
    let countdown = 3;
    breathingIntervalRef.current = setInterval(() => {
      countdown -= 1;
      if (countdown <= 0) {
        clearInterval(breathingIntervalRef.current);
        runBreathingCycle(1, 'inhale');
      } else {
        setBreathingTimer(countdown);
      }
    }, 1000);
  };

  const runBreathingCycle = (cycle, step) => {
    setBreathingCycle(cycle);
    setBreathingStep(step);

    let duration = 0;
    if (step === 'inhale') {
      duration = 4;
      speakDialogue('深く息を吸って…鼻からゆっくり４秒よ。');
    } else if (step === 'hold') {
      duration = 2;
      speakDialogue('その状態で息を止めて…');
    } else if (step === 'exhale') {
      duration = 6;
      speakDialogue('そして口からゆっくり吐き出すのよ。６秒かけてね。');
    }

    setBreathingTimer(duration);

    breathingIntervalRef.current = setInterval(() => {
      duration -= 1;
      if (duration <= 0) {
        clearInterval(breathingIntervalRef.current);
        // Advance steps or cycles
        if (step === 'inhale') {
          runBreathingCycle(cycle, 'hold');
        } else if (step === 'hold') {
          runBreathingCycle(cycle, 'exhale');
        } else if (step === 'exhale') {
          if (cycle < 3) {
            runBreathingCycle(cycle + 1, 'inhale');
          } else {
            // Breathing sequence complete!
            setBreathingStep('done');
            setKokoroHP(100);
            addIntimacyXP(30);
            speakDialogue('よくできたわ。少しはスッキリしたかしら？');
            setTimeout(() => {
              setIsBreathingMode(false);
              setIsEndingActive(true);
            }, 3000);
          }
        }
      } else {
        setBreathingTimer(duration);
      }
    }, 1000);
  };

  useEffect(() => {
    return () => {
      if (breathingIntervalRef.current) {
        clearInterval(breathingIntervalRef.current);
      }
    };
  }, []);

  // Claiming the positive story mode completion rewards
  const handleClaimReward = async () => {
    if (rewardClaimed) return;
    setRewardClaimed(true);

    const bonus = 200; // 200 G-Coins
    const finalCoins = (coins || 0) + bonus;
    setCoins(finalCoins);
    playHarukaVoice('levelup');

    if (user) {
      try {
        await setDoc(doc(db, "users", user.uid), { 
          coins: finalCoins,
          'storyFlags.positive_story_completed': true 
        }, { merge: true });
      } catch (e) {
        console.error("Error saving coins:", e);
      }
    }
  };

  const storyStyles = `
    .story-overlay {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: radial-gradient(circle at bottom, #0f1821 0%, #060a0f 100%) !important;
      z-index: 99999;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      padding: 32px 16px;
      font-family: 'Outfit', 'Inter', 'Noto Sans JP', sans-serif !important;
      box-sizing: border-box;
      overflow-y: auto;
    }
    .story-header {
      width: 100%;
      max-width: 800px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }
    .story-kokoro-container {
      background: rgba(255,255,255,0.03) !important;
      border: 1px solid rgba(255,255,255,0.08) !important;
      padding: 12px 24px;
      border-radius: 20px;
      display: flex;
      align-items: center;
      gap: 16px;
      width: 100%;
      max-width: 480px;
      box-sizing: border-box;
    }
    .story-hp-bar {
      flex: 1;
      height: 12px;
      background: rgba(0,0,0,0.5) !important;
      border-radius: 9999px;
      overflow: hidden;
      position: relative;
      border: 1px solid rgba(255,255,255,0.05);
    }
    .story-hp-fill {
      height: 100%;
      transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .story-character-stage {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      width: 100%;
      max-width: 800px;
      min-height: 280px;
    }
    .story-standing-mascot {
      height: 280px;
      object-fit: contain;
      filter: drop-shadow(0 15px 30px rgba(26, 188, 156, 0.15));
      transition: all 0.3s ease;
    }
    .story-standing-mascot.shake {
      animation: storyMascotShake 0.4s ease;
    }
    .story-standing-mascot.bounce {
      animation: storyMascotBounce 0.4s ease;
    }
    @keyframes storyMascotShake {
      0%, 100% { transform: translateX(0); }
      20%, 60% { transform: translateX(-8px); }
      40%, 80% { transform: translateX(8px); }
    }
    @keyframes storyMascotBounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-15px); }
    }
    .story-textbox-panel {
      width: 100%;
      max-width: 800px;
      background: rgba(16, 26, 32, 0.8) !important;
      border: 1px solid rgba(26, 188, 156, 0.2) !important;
      border-radius: 28px;
      padding: 24px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.5);
      backdrop-filter: blur(20px);
      box-sizing: border-box;
      position: relative;
    }
    .story-speaker-tag {
      position: absolute;
      top: -16px;
      left: 32px;
      background: linear-gradient(135deg, #1abc9c 0%, #16a085 100%);
      color: #fff;
      font-size: 13px;
      font-weight: 900;
      padding: 6px 20px;
      border-radius: 9999px;
      border: 1px solid rgba(255,255,255,0.2);
      box-shadow: 0 4px 10px rgba(26, 188, 156, 0.25);
    }
    .story-options-container {
      display: flex;
      flex-direction: column;
      gap: 12px;
      width: 100%;
      max-width: 800px;
      margin-bottom: 16px;
      box-sizing: border-box;
    }
    .story-option-card {
      width: 100%;
      background: rgba(255,255,255,0.03) !important;
      border: 1px solid rgba(255,255,255,0.08) !important;
      border-radius: 18px;
      padding: 16px 20px;
      color: #fff;
      font-size: 1.05em;
      font-weight: 800;
      text-align: left;
      cursor: pointer;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      box-sizing: border-box;
    }
    .story-option-card:hover {
      background: rgba(26, 188, 156, 0.08) !important;
      border-color: #1abc9c !important;
      transform: translateY(-2px);
      box-shadow: 0 4px 15px rgba(26, 188, 156, 0.15);
    }
    .story-option-card:active {
      transform: scale(0.98);
    }
    .story-feedback-tip {
      background: rgba(26, 188, 156, 0.08) !important;
      border: 1.5px dashed #1abc9c;
      border-radius: 18px;
      padding: 16px;
      margin-top: 16px;
      font-size: 0.9em;
      color: #e0f2f1;
      font-weight: 600;
    }
    .story-feedback-tip.incorrect {
      background: rgba(231, 76, 60, 0.08) !important;
      border-color: #e74c3c;
      color: #fde8e8;
    }
    .story-btn-action {
      background: linear-gradient(135deg, #1abc9c 0%, #2ecc71 100%) !important;
      color: #0c1015;
      font-weight: 900;
      font-size: 1em;
      padding: 14px 32px;
      border-radius: 16px;
      border: none;
      cursor: pointer;
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 4px 15px rgba(26, 188, 156, 0.3);
    }
    .story-btn-action:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(26, 188, 156, 0.45);
    }
    .story-btn-close {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.08);
      width: 44px;
      height: 44px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #9ca3af;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .story-btn-close:hover {
      background: rgba(255,255,255,0.08);
      color: #fff;
    }
    
    /* Interactive Pulsing Breathing Guide */
    .breathing-pulse-circle {
      width: 200px;
      height: 200px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(26, 188, 156, 0.2) 0%, rgba(26, 188, 156, 0.05) 70%);
      border: 2px solid #1abc9c;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      transition: all 4s linear;
      position: relative;
      box-shadow: 0 0 30px rgba(26, 188, 156, 0.2);
    }
    .breathing-pulse-circle.inhale {
      transform: scale(1.4);
      background: radial-gradient(circle, rgba(26, 188, 156, 0.4) 0%, rgba(26, 188, 156, 0.1) 75%);
      box-shadow: 0 0 50px rgba(26, 188, 156, 0.4);
      border-color: #2ecc71;
      transition: transform 4s linear, background-color 4s linear;
    }
    .breathing-pulse-circle.hold {
      transform: scale(1.4);
      border-color: #f1c40f;
      box-shadow: 0 0 50px rgba(241, 196, 15, 0.4);
      transition: all 2s ease-in-out;
    }
    .breathing-pulse-circle.exhale {
      transform: scale(0.95);
      border-color: #3498db;
      box-shadow: 0 0 25px rgba(52, 152, 219, 0.2);
      transition: transform 6s linear, background-color 6s linear;
    }
  `;

  return (
    <div className="story-overlay">
      <style dangerouslySetInnerHTML={{ __html: storyStyles }} />

      {/* Header with Close and Wellness HP */}
      <div className="story-header">
        <div className="story-kokoro-container">
          <span style={{ fontSize: '1.25em' }}>🌸</span>
          <span style={{ fontSize: '0.85em', fontWeight: '950', color: 'rgba(255,255,255,0.7)', whiteSpace: 'nowrap' }}>
            KOKORO (HEALTH)
          </span>
          <div className="story-hp-bar">
            <div 
              className="story-hp-fill" 
              style={{ 
                width: `${kokoroHP}%`,
                background: kokoroHP > 50 
                  ? 'linear-gradient(90deg, #2ecc71, #27ae60)' 
                  : (kokoroHP > 25 ? 'linear-gradient(90deg, #f1c40f, #f39c12)' : 'linear-gradient(90deg, #e74c3c, #c0392b)'),
                boxShadow: kokoroHP > 50 
                  ? '0 0 8px #2ecc71' 
                  : (kokoroHP > 25 ? '0 0 8px #f1c40f' : '0 0 8px #e74c3c')
              }} 
            />
          </div>
          <span style={{ fontSize: '0.85em', fontWeight: '900', color: '#fff', width: '32px', textAlign: 'right' }}>
            {kokoroHP}%
          </span>
        </div>
        <button className="story-btn-close" onClick={onClose}>✕</button>
      </div>

      <AnimatePresence mode="wait">
        {isBreathingMode ? (
          // INTERACTIVE MINDFULNESS BREATHING TRAINING SCREEN
          <motion.div
            key="breathing_screen"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '32px', flex: 1, width: '100%' }}
          >
            <div style={{ textAlign: 'center' }}>
              <span style={{ background: 'rgba(26,188,156,0.1)', color: '#1abc9c', border: '1px solid rgba(26,188,156,0.3)', padding: '6px 16px', borderRadius: '9999px', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                🧘 Mindfulness Breathing Engine
              </span>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '900', color: '#fff', marginTop: '12px', marginBottom: '8px' }}>
                {breathingStep === 'ready' && '呼吸を整える準備をしましょう'}
                {breathingStep === 'inhale' && '鼻から深く息を吸い込んで…'}
                {breathingStep === 'hold' && 'そのまま息を止めて…'}
                {breathingStep === 'exhale' && '口から細く長く吐き出して…'}
              </h2>
              <p style={{ fontSize: '0.9em', color: 'rgba(255,255,255,0.6)', margin: 0 }}>
                {breathingStep === 'ready' ? 'PCから手を離し、肩の力を抜いて姿勢を正します。' : `サイクル: ${breathingCycle} / 3`}
              </p>
            </div>

            {/* Pulsing Breathing Circle */}
            <div className={`breathing-pulse-circle ${breathingStep}`}>
              {breathingStep === 'ready' ? (
                <span style={{ fontSize: '2rem', fontWeight: '900', color: '#1abc9c' }}>
                  {breathingTimer}
                </span>
              ) : (
                <>
                  <span style={{ fontSize: '1.1em', fontWeight: '850', color: '#fff', marginBottom: '4px' }}>
                    {breathingStep === 'inhale' && '吸って (Inhale)'}
                    {breathingStep === 'hold' && '止めて (Hold)'}
                    {breathingStep === 'exhale' && '吐いて (Exhale)'}
                  </span>
                  <span style={{ fontSize: '2.5rem', fontWeight: '950', color: '#fff', fontFamily: 'monospace' }}>
                    {breathingTimer}s
                  </span>
                </>
              )}
            </div>

            <div style={{ minHeight: '44px' }}>
              {breathingStep === 'ready' && (
                <p style={{ fontSize: '1em', color: '#2ecc71', fontWeight: '800', margin: 0, animation: 'pulse 1.5s infinite' }}>
                  カウントダウンのあと、自動的に開始します…
                </p>
              )}
            </div>
          </motion.div>
        ) : isEndingActive ? (
          // STORY ENDING & REWARD UNLOCKED SCREEN
          <motion.div
            key="ending_screen"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '32px', flex: 1, width: '100%', maxWidth: '520px', textAlign: 'center' }}
          >
            <div>
              <span style={{ fontSize: '4.5rem', display: 'block', filter: 'drop-shadow(0 0 20px rgba(241,196,15,0.4))', marginBottom: '16px' }}>🌸⚔️👑</span>
              <h2 style={{ fontSize: '2rem', fontWeight: '950', background: 'linear-gradient(135deg, #1abc9c, #2ecc71)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: 0, letterSpacing: '-0.3px' }}>
                STORY COMPLETED!
              </h2>
              <p style={{ fontSize: '0.95rem', color: '#9ca3af', marginTop: '8px', lineHeight: 1.5 }}>
                ハルカ部長との特別なメンタルケア面談を終了しました！自分を大切にする言葉遣いをマスターし、心の健康（HP）が最大まで回復しました。
              </p>
            </div>

            {/* Amulet Card Award */}
            <div 
              style={{ 
                background: 'linear-gradient(135deg, #0d1e1f 0%, #061114 100%)',
                border: '2px solid #1abc9c',
                borderRadius: '24px',
                padding: '24px',
                width: '100%',
                boxSizing: 'border-box',
                boxShadow: '0 0 30px rgba(26,188,156,0.3)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div style={{ position: 'absolute', top: '12px', right: '12px', background: '#1abc9c', color: '#000', fontSize: '9px', fontWeight: '900', padding: '2px 8px', borderRadius: '4px', letterSpacing: '0.5px' }}>
                ZEN ITEM
              </div>
              <span style={{ fontSize: '3rem', display: 'block', marginBottom: '12px' }}>🌸</span>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#1abc9c', margin: '0 0 6px 0' }}>
                頑張りすぎないお守り
              </h3>
              <p style={{ fontSize: '0.8em', color: 'rgba(255,255,255,0.6)', margin: '0 0 16px 0', fontStyle: 'italic' }}>
                (Amulet of Self-Compassion)
              </p>
              <p style={{ fontSize: '0.85em', color: '#2ecc71', fontWeight: '700', margin: 0 }}>
                特殊能力: 心が限界なときに唱えると、メンタルHPが全回復する効果。
              </p>
            </div>

            {/* Coin Bonus Claim */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
              {!rewardClaimed ? (
                <button className="story-btn-action" onClick={handleClaimReward} style={{ width: '100%', justifyContent: 'center' }}>
                  🪙 完了報酬 +200G を受け取る
                </button>
              ) : (
                <div style={{ width: '100%' }}>
                  <div style={{ background: 'rgba(46,204,113,0.1)', color: '#2ecc71', border: '1px solid rgba(46,204,113,0.3)', padding: '12px', borderRadius: '16px', fontWeight: '800', marginBottom: '20px', fontSize: '0.9em' }}>
                    ✅ 報酬 200G を獲得し、お守りを獲得しました！
                  </div>
                  <button className="story-btn-action" onClick={onClose} style={{ width: '100%', justifyContent: 'center', background: 'linear-gradient(135deg, #7f8c8d 0%, #95a5a6 100%)', boxShadow: 'none' }}>
                    面談を終えて仕事に戻る（ダッシュボードへ）
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          // VISUAL NOVEL DIALOGUE SCREEN
          <motion.div
            key="novel_screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', flex: 1, justifyContent: 'space-between' }}
          >
            {/* Dynamic standing mascot */}
            <div className="story-character-stage">
              <img 
                src={currentAvatar} 
                alt="Haruka Mascot" 
                className={`story-standing-mascot ${
                  selectedOption 
                    ? (selectedOption.isCorrect ? 'bounce' : 'shake') 
                    : (currentNode.expression === 'angry' ? 'shake' : '')
                }`}
              />
            </div>

            {/* Options display */}
            {currentNode.hasOptions && !showFeedback && (
              <div className="story-options-container">
                {currentNode.options.map((opt, index) => (
                  <button 
                    key={index}
                    className="story-option-card"
                    onClick={() => handleOptionSelect(opt)}
                  >
                    {opt.text}
                  </button>
                ))}
              </div>
            )}

            {/* Dialogue Textbox */}
            <div className="story-textbox-panel">
              <span className="story-speaker-tag">
                {currentNode.speaker}
              </span>
              
              <div style={{ minHeight: '110px', paddingTop: '8px' }}>
                <p style={{ color: '#fff', fontSize: '1.15em', fontWeight: '700', lineHeight: 1.5, margin: '0 0 12px 0' }}>
                  {showFeedback && selectedOption ? selectedOption.reply : currentNode.text}
                </p>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85em', fontWeight: '500', margin: 0, fontStyle: 'italic' }}>
                  {showFeedback && selectedOption ? selectedOption.englishReply : currentNode.english}
                </p>
              </div>

              {/* Feedback tips on choice selection */}
              {showFeedback && selectedOption && (
                <div className={`story-feedback-tip ${selectedOption.isCorrect ? 'correct' : 'incorrect'}`}>
                  <strong>💡 {selectedOption.isCorrect ? 'PERFECT LEARNING!' : 'STUDY TIP:'}</strong>
                  <p style={{ margin: '6px 0 0 0', lineHeight: 1.4 }}>{selectedOption.tip}</p>
                </div>
              )}

              {/* Navigation CTA button inside dialog panel */}
              {(!currentNode.hasOptions || showFeedback) && (
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
                  <button className="story-btn-action" onClick={handleNextClick}>
                    <span>{showFeedback ? '次へ進む' : '話を続ける'}</span>
                    <span>➔</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
