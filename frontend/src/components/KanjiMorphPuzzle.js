import React, { useState, useEffect, useRef, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';

// Local list of 10 classic N5 pictographic kanji with ancient etymology explanations
const KANJI_MORPH_DATA = [
  {
    id: 'morph_yama',
    kanji: '山',
    hiragana: 'やま',
    english: 'mountain',
    pictograph: '⛰️',
    description: {
      en: 'Originates from a drawing of three mountain peaks. The middle peak is the tallest, forming the shape of 「山」.',
      ja: '3つの山頂が連なる姿を描いた象形文字から生まれました。中央の山頂が最も高く、それが「山」の形になりました。'
    }
  },
  {
    id: 'morph_kawa',
    kanji: '川',
    hiragana: 'かわ',
    english: 'river',
    pictograph: '🌊',
    description: {
      en: 'Formed from the lines of flowing water currents down a stream. The three vertical lines represent streams.',
      ja: '川を流れる水の流れを描いたものです。3本の縦線が流れる水を象徴し、「川」になりました。'
    }
  },
  {
    id: 'morph_ki',
    kanji: '木',
    hiragana: 'き',
    english: 'tree',
    pictograph: '🌳',
    description: {
      en: 'A picture of a tree. The top horizontal and vertical represent the branches/trunk, while the diagonal legs show roots.',
      ja: '一本の木を表す形から来ました。上の横線と縦線が幹と枝を、下の斜めの線が地中に広がる根を表しています。'
    }
  },
  {
    id: 'morph_hi',
    kanji: '日',
    hiragana: 'ひ',
    english: 'sun / day',
    pictograph: '☀️',
    description: {
      en: 'Originally drawn as a circle with a dot in the middle representing the sun. Over time, it was squared into 「日」.',
      ja: '元々は太陽を表す丸の中に点（・）を描いた形でした。年月を経て、石や木に書きやすいように四角い「日」に変形しました。'
    }
  },
  {
    id: 'morph_tsuki',
    kanji: '月',
    hiragana: 'つき',
    english: 'moon / month',
    pictograph: '🌙',
    description: {
      en: 'Drawn as a crescent moon so it would not be confused with the full sun. The inner lines represent moon shadows.',
      ja: '太陽（日）と区別しやすいように、三日月の形から生まれました。中の横線は月の影を表しています。'
    }
  },
  {
    id: 'morph_hito',
    kanji: '人',
    hiragana: 'ひと',
    english: 'person',
    pictograph: '🚶',
    description: {
      en: 'A sketch of a person standing on two legs, viewed from the side, bowing or taking a step forward.',
      ja: '横から見た人間が二本足で立って歩き出そうとしている姿、または一歩踏み出している様子から象られたものです。'
    }
  },
  {
    id: 'morph_kuchi',
    kanji: '口',
    hiragana: 'くち',
    english: 'mouth',
    pictograph: '👄',
    description: {
      en: 'A simple outline drawing of an open mouth. It was squared out to make it easier to write.',
      ja: '大きく開けた「くち」の輪郭を描いたシンプルな象形文字です。書きやすさのために四角形になりました。'
    }
  },
  {
    id: 'morph_hi_fire',
    kanji: '火',
    hiragana: 'ひ',
    english: 'fire',
    pictograph: '🔥',
    description: {
      en: 'Represents rising flames shooting up from burning firewood, with sparks splitting off on both sides.',
      ja: '薪から立ち上る激しい炎の形を描いたもので、左右に火の粉が散っている様子を表しています。'
    }
  },
  {
    id: 'morph_mizu',
    kanji: '水',
    hiragana: 'みず',
    english: 'water',
    pictograph: '💧',
    description: {
      en: 'Represents a main flowing water stream in the middle, surrounded by water droplets spraying on both sides.',
      ja: '中央を流れる太い水流と、その左右で弾け散る水しぶきを描いた象形文字から生まれました。'
    }
  },
  {
    id: 'morph_ta',
    kanji: '田',
    hiragana: 'た',
    english: 'rice field',
    pictograph: '🌾',
    description: {
      en: 'A picture of a grid showing farming boundary lines dividing individual rich agricultural rice paddies.',
      ja: '四角い農地をあぜ道で格子状（十）に区切り、稲作を行う田んぼの境界線を表した象形文字です。'
    }
  }
];

// Stroke guides numbered positions (Task 101)
const KANJI_STROKE_GUIDES = {
  '山': [
    { text: '①', x: 100, y: 40 },
    { text: '②', x: 45, y: 100 },
    { text: '③', x: 155, y: 100 }
  ],
  '川': [
    { text: '①', x: 60, y: 50 },
    { text: '②', x: 100, y: 65 },
    { text: '③', x: 140, y: 50 }
  ],
  '木': [
    { text: '①', x: 45, y: 80 },
    { text: '②', x: 100, y: 35 },
    { text: '③', x: 75, y: 115 },
    { text: '④', x: 125, y: 115 }
  ],
  '日': [
    { text: '①', x: 50, y: 50 },
    { text: '②', x: 95, y: 40 },
    { text: '③', x: 65, y: 95 },
    { text: '④', x: 65, y: 150 }
  ],
  '月': [
    { text: '①', x: 50, y: 50 },
    { text: '②', x: 95, y: 40 },
    { text: '③', x: 70, y: 90 },
    { text: '④', x: 70, y: 135 }
  ],
  '人': [
    { text: '①', x: 85, y: 45 },
    { text: '②', x: 115, y: 95 }
  ],
  '口': [
    { text: '①', x: 45, y: 60 },
    { text: '②', x: 90, y: 50 },
    { text: '③', x: 70, y: 150 }
  ],
  '火': [
    { text: '①', x: 45, y: 80 },
    { text: '②', x: 155, y: 80 },
    { text: '③', x: 95, y: 40 },
    { text: '④', x: 110, y: 110 }
  ],
  '水': [
    { text: '①', x: 90, y: 35 },
    { text: '②', x: 50, y: 85 },
    { text: '③', x: 125, y: 60 },
    { text: '④', x: 130, y: 115 }
  ],
  '田': [
    { text: '①', x: 45, y: 50 },
    { text: '②', x: 95, y: 40 },
    { text: '③', x: 70, y: 95 },
    { text: '④', x: 95, y: 70 },
    { text: '⑤', x: 70, y: 150 }
  ]
};

export default function KanjiMorphPuzzle({ onClose }) {
  const { user, coins, setCoins } = useContext(AppContext);
  const [selectedCards, setSelectedCards] = useState([]);
  const [targetSlots, setTargetSlots] = useState([]);
  
  const [activeCard, setActiveCard] = useState(null); // Selected pictograph card ID
  const [completedPairs, setCompletedPairs] = useState({}); // Matches: { [kanji]: true }
  const [viewingEtymology, setViewingEtymology] = useState(null); // Currently matched object to show full description
  const [earnedCoins, setEarnedCoins] = useState(0);
  const [floatCoins, setFloatCoins] = useState([]);
  const [feedback, setFeedback] = useState(null); // 'correct' | 'wrong'

  // Handwriting States (Task 101 - 106)
  const [activeTab, setActiveTab] = useState('info'); // 'info' | 'write'
  const [canvasBg, setCanvasBg] = useState('parchment'); // 'parchment' | 'blackboard' | 'cosmic'
  const [showGrid, setShowGrid] = useState(true);
  const [handwritingScore, setHandwritingScore] = useState(null);
  const [particles, setParticles] = useState([]);

  const canvasRef = useRef(null);
  const contextRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0, time: 0 });

  // Web Audio Context Refs (Task 106)
  const audioCtxRef = useRef(null);
  const synthNodeRef = useRef(null);
  const gainNodeRef = useRef(null);

  // Initialize randomized 5 pairs on mount
  useEffect(() => {
    shuffleRound();
    return () => {
      // Clean up audio nodes
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  const shuffleRound = () => {
    const shuffled = [...KANJI_MORPH_DATA].sort(() => 0.5 - Math.random());
    const subset = shuffled.slice(0, 5);

    const picCards = subset.map(item => ({
      id: item.id,
      pictograph: item.pictograph,
      kanji: item.kanji
    })).sort(() => 0.5 - Math.random());

    const kanjiSlots = subset.map(item => ({
      id: item.id,
      kanji: item.kanji,
      hiragana: item.hiragana,
      english: item.english,
      description: item.description
    })).sort(() => 0.5 - Math.random());

    setSelectedCards(picCards);
    setTargetSlots(kanjiSlots);
    setActiveCard(null);
    setCompletedPairs({});
    setViewingEtymology(null);
    setActiveTab('info');
    setHandwritingScore(null);
    setEarnedCoins(0);
    setFloatCoins([]);
  };

  const handleCardClick = (card) => {
    if (completedPairs[card.kanji]) return;
    setActiveCard(card);
  };

  const handleSlotClick = (slot) => {
    if (!activeCard) return;
    
    if (activeCard.kanji === slot.kanji) {
      setFeedback('correct');
      const updatedPairs = { ...completedPairs, [slot.kanji]: true };
      setCompletedPairs(updatedPairs);
      setViewingEtymology(KANJI_MORPH_DATA.find(item => item.kanji === slot.kanji));
      setActiveCard(null);
      setActiveTab('write'); // Auto switch to handwriting practice!
      setHandwritingScore(null);

      // Gold payout: +3G per correct match
      const reward = 3;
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

      // Check if all 5 completed
      if (Object.keys(updatedPairs).length === 5) {
        setTimeout(() => {
          const bonusReward = 15;
          setEarnedCoins(prev => prev + bonusReward);
          const bonusCoinId = Date.now() + 1;
          setFloatCoins(prev => [...prev, { id: bonusCoinId, amount: bonusReward }]);
          setTimeout(() => {
            setFloatCoins(prev => prev.filter(c => c.id !== bonusCoinId));
          }, 1500);

          const finalGlobalCoins = newGlobalCoins + bonusReward;
          setCoins(finalGlobalCoins);
          if (user) {
            setDoc(doc(db, "users", user.uid), { coins: finalGlobalCoins }, { merge: true });
          }
        }, 1000);
      }
    } else {
      setFeedback('wrong');
      setActiveCard(null);
    }

    setTimeout(() => {
      setFeedback(null);
    }, 1000);
  };

  // ── Web Audio Synth Engine (Task 106) ──
  const initAudio = () => {
    if (audioCtxRef.current) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtxRef.current = new AudioContextClass();
      
      const bufferSize = audioCtxRef.current.sampleRate * 2;
      const buffer = audioCtxRef.current.createBuffer(1, bufferSize, audioCtxRef.current.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      const noiseSource = audioCtxRef.current.createBufferSource();
      noiseSource.buffer = buffer;
      noiseSource.loop = true;
      
      // Bandpass filter to simulate brush friction sound
      const filter = audioCtxRef.current.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 800;
      filter.Q.value = 2.0;
      
      const gainNode = audioCtxRef.current.createGain();
      gainNode.gain.value = 0;
      
      noiseSource.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioCtxRef.current.destination);
      
      noiseSource.start();
      
      synthNodeRef.current = filter;
      gainNodeRef.current = gainNode;
    } catch (e) {
      console.warn('AudioContext failed:', e);
    }
  };

  const playBrushSound = (speed) => {
    if (!gainNodeRef.current || !synthNodeRef.current || !audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    
    // Speed maps to gain and frequency
    const targetGain = Math.min(0.18, speed * 0.08);
    const targetFreq = Math.min(1800, 600 + speed * 120);

    gainNodeRef.current.gain.linearRampToValueAtTime(targetGain, ctx.currentTime + 0.05);
    synthNodeRef.current.frequency.linearRampToValueAtTime(targetFreq, ctx.currentTime + 0.05);
  };

  const stopBrushSound = () => {
    if (!gainNodeRef.current || !audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    gainNodeRef.current.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.1);
  };

  // ── Canvas Setup and Events (Task 102 - 105) ──
  useEffect(() => {
    if (activeTab !== 'write' || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    canvas.width = 200;
    canvas.height = 200;
    canvas.style.width = '200px';
    canvas.style.height = '200px';

    const ctx = canvas.getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    contextRef.current = ctx;

    drawCanvasGuide();

    const handleStart = (e) => {
      initAudio();
      const rect = canvas.getBoundingClientRect();
      const clientX = e.clientX || e.touches?.[0]?.clientX;
      const clientY = e.clientY || e.touches?.[0]?.clientY;
      if (clientX === undefined) return;
      
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      isDrawingRef.current = true;
      lastPosRef.current = { x, y, time: Date.now() };

      ctx.beginPath();
      ctx.moveTo(x, y);

      // Brush styling based on canvas backgrounds
      ctx.strokeStyle = canvasBg === 'parchment' ? '#27272a' : (canvasBg === 'blackboard' ? '#10b981' : '#00e5ff');
      ctx.lineWidth = 9;
      // Glowing neon visual for cosmic board (Task 102)
      if (canvasBg !== 'parchment') {
        ctx.shadowBlur = 6;
        ctx.shadowColor = canvasBg === 'blackboard' ? '#10b981' : '#00e5ff';
      } else {
        ctx.shadowBlur = 0;
      }
    };

    const handleMove = (e) => {
      if (!isDrawingRef.current) return;
      const rect = canvas.getBoundingClientRect();
      const clientX = e.clientX || e.touches?.[0]?.clientX;
      const clientY = e.clientY || e.touches?.[0]?.clientY;
      if (clientX === undefined) return;

      const x = clientX - rect.left;
      const y = clientY - rect.top;

      ctx.lineTo(x, y);
      ctx.stroke();

      // Audio frequency synth tracking (Task 106)
      const now = Date.now();
      const dx = x - lastPosRef.current.x;
      const dy = y - lastPosRef.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const dt = Math.max(1, now - lastPosRef.current.time);
      const speed = dist / dt;

      playBrushSound(speed);
      lastPosRef.current = { x, y, time: now };
    };

    const handleEnd = () => {
      isDrawingRef.current = false;
      stopBrushSound();
    };

    canvas.addEventListener('mousedown', handleStart);
    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('mouseup', handleEnd);
    canvas.addEventListener('mouseleave', handleEnd);

    canvas.addEventListener('touchstart', handleStart, { passive: true });
    canvas.addEventListener('touchmove', handleMove, { passive: true });
    canvas.addEventListener('touchend', handleEnd);

    return () => {
      canvas.removeEventListener('mousedown', handleStart);
      canvas.removeEventListener('mousemove', handleMove);
      canvas.removeEventListener('mouseup', handleEnd);
      canvas.removeEventListener('mouseleave', handleEnd);

      canvas.removeEventListener('touchstart', handleStart);
      canvas.removeEventListener('touchmove', handleMove);
      canvas.removeEventListener('touchend', handleEnd);
    };
  }, [activeTab, viewingEtymology, canvasBg]);

  const drawCanvasGuide = () => {
    const canvas = canvasRef.current;
    const ctx = contextRef.current;
    if (!canvas || !ctx || !viewingEtymology) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dotted guide of target kanji character
    ctx.font = '900 135px "Noto Sans JP", sans-serif';
    ctx.fillStyle = canvasBg === 'parchment' ? 'rgba(39, 39, 42, 0.08)' : 'rgba(255, 255, 255, 0.08)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(viewingEtymology.kanji, canvas.width / 2, canvas.height / 2 + 5);
  };

  const handleCanvasClear = () => {
    drawCanvasGuide();
    setHandwritingScore(null);
  };

  // ── Handwriting Score Evaluation Algorithm (Task 103) ──
  const evaluateWritingScore = () => {
    const canvas = canvasRef.current;
    const ctx = contextRef.current;
    if (!canvas || !ctx || !viewingEtymology) return;

    // Scan user drawn pixels
    const userImgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const userData = userImgData.data;

    // Render target perfect character offscreen
    const offscreen = document.createElement('canvas');
    offscreen.width = canvas.width;
    offscreen.height = canvas.height;
    const offCtx = offscreen.getContext('2d');
    
    offCtx.font = '900 135px "Noto Sans JP", sans-serif';
    offCtx.fillStyle = '#ffffff';
    offCtx.textAlign = 'center';
    offCtx.textBaseline = 'middle';
    offCtx.fillText(viewingEtymology.kanji, offscreen.width / 2, offscreen.height / 2 + 5);

    const guideImgData = offCtx.getImageData(0, 0, offscreen.width, offscreen.height);
    const guideData = guideImgData.data;

    let guidePixels = 0;
    let overlapPixels = 0;
    let userDrawnPixels = 0;
    let strayPixels = 0;

    for (let i = 3; i < guideData.length; i += 4) {
      const guideAlpha = guideData[i];
      const userAlpha = userData[i];

      // Exclude guide background drawing when counting drawn pixels
      const isUserDrawn = userAlpha > 60; 
      const isGuideArea = guideAlpha > 30;

      if (isGuideArea) {
        guidePixels++;
        if (isUserDrawn) {
          overlapPixels++;
        }
      } else {
        if (isUserDrawn) {
          strayPixels++;
        }
      }

      if (isUserDrawn) {
        userDrawnPixels++;
      }
    }

    if (userDrawnPixels < 150) {
      alert("漢字をなぞり書きしてから、採点ボタンを押してください！");
      return;
    }

    const coverage = guidePixels > 0 ? (overlapPixels / guidePixels) : 0;
    const strayRatio = userDrawnPixels > 0 ? (strayPixels / userDrawnPixels) : 0;

    // Accuracy Score logic
    let scorePct = Math.round((coverage * 105) - (strayRatio * 30));
    if (scorePct > 100) scorePct = 100;
    if (scorePct < 15) scorePct = 15;

    setHandwritingScore(scorePct);

    // Calligraphy prize: award +5G extra for masterpiece scores > 75%
    if (scorePct >= 75) {
      triggerParticleBlast(); // Task 109
      
      const prize = 5;
      setEarnedCoins(prev => prev + prize);
      const prizeId = Date.now();
      setFloatCoins(prev => [...prev, { id: prizeId, amount: prize }]);
      setTimeout(() => {
        setFloatCoins(prev => prev.filter(c => c.id !== prizeId));
      }, 1500);

      const finalCoins = (coins || 0) + prize;
      setCoins(finalCoins);
      if (user) {
        setDoc(doc(db, "users", user.uid), { coins: finalCoins }, { merge: true });
      }
    }
  };

  // ── High Energy SVG Spark Blast (Task 109) ──
  const triggerParticleBlast = () => {
    const freshParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: 100 + (Math.random() - 0.5) * 15,
      y: 100 + (Math.random() - 0.5) * 15,
      vx: (Math.random() - 0.5) * 10,
      vy: (Math.random() - 0.5) * 10,
      color: `hsl(${Math.random() * 360}, 95%, 65%)`,
      size: Math.random() * 5 + 3
    }));
    setParticles(freshParticles);

    let frame = 0;
    const blastInterval = setInterval(() => {
      setParticles(prev => 
        prev.map(p => ({
          ...p,
          x: p.x + p.vx,
          y: p.y + p.vy,
          vy: p.vy + 0.18, // Gravity
          size: Math.max(0, p.size - 0.12)
        })).filter(p => p.size > 0)
      );
      frame++;
      if (frame > 35) {
        clearInterval(blastInterval);
        setParticles([]);
      }
    }, 25);
  };

  const morphStyles = `
    .morph-backdrop {
      background: radial-gradient(circle at top, #0f172a 0%, #060919 100%) !important;
      backdrop-filter: blur(25px) !important;
      font-family: 'Outfit', 'Inter', sans-serif !important;
      min-height: 100vh;
      overflow-y: auto;
      box-sizing: border-box;
    }
    .morph-header-badge {
      background: rgba(245, 158, 11, 0.1) !important;
      color: #f59e0b !important;
      border: 1px solid rgba(245, 158, 11, 0.3) !important;
      font-size: 11px !important;
      font-weight: 800 !important;
      text-transform: uppercase !important;
      letter-spacing: 0.1em !important;
      padding: 4px 12px !important;
      border-radius: 9999px !important;
      display: inline-block !important;
    }
    .morph-title {
      font-size: 1.75rem !important;
      font-weight: 900 !important;
      background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #f97316 100%) !important;
      -webkit-background-clip: text !important;
      -webkit-text-fill-color: transparent !important;
      margin-top: 8px !important;
      margin-bottom: 0 !important;
      letter-spacing: -0.02em !important;
    }
    .morph-close-btn {
      background: rgba(255, 255, 255, 0.03) !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      width: 40px !important;
      height: 40px !important;
      border-radius: 50% !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      cursor: pointer !important;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1) !important;
      color: #9ca3af !important;
    }
    .morph-close-btn:hover {
      background: rgba(255, 255, 255, 0.08) !important;
      border-color: rgba(255, 255, 255, 0.2) !important;
      color: #fff !important;
      transform: scale(1.05) !important;
    }
    .morph-close-btn:active {
      transform: scale(0.95) !important;
    }
    .morph-panel {
      background: rgba(255, 255, 255, 0.02) !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      border-radius: 24px !important;
      padding: 20px !important;
      box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3) !important;
      backdrop-filter: blur(4px) !important;
      display: flex !important;
      flex-direction: column !important;
      gap: 12px !important;
      box-sizing: border-box !important;
    }
    .morph-panel-header {
      font-size: 0.85rem !important;
      font-weight: 900 !important;
      padding-bottom: 8px !important;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
      margin-bottom: 8px !important;
      display: flex !important;
      align-items: center !important;
      gap: 8px !important;
    }
    .morph-panel-header-amber {
      color: #fbbf24 !important;
    }
    .morph-panel-header-sky {
      color: #38bdf8 !important;
    }
    .morph-grid-origin {
      display: grid !important;
      grid-template-columns: repeat(5, 1fr) !important;
      gap: 12px !important;
    }
    @media (min-width: 768px) {
      .morph-grid-origin {
        grid-template-columns: 1fr !important;
      }
    }
    .morph-card-btn {
      position: relative !important;
      height: 64px !important;
      border-radius: 16px !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      background: rgba(255, 255, 255, 0.03) !important;
      color: #fff !important;
      font-size: 1.85rem !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      cursor: pointer !important;
      transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1) !important;
      box-sizing: border-box !important;
    }
    @media (min-width: 768px) {
      .morph-card-btn {
        height: 76px !important;
      }
    }
    .morph-card-btn:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.08) !important;
      border-color: rgba(255, 255, 255, 0.2) !important;
      transform: translateY(-2px) !important;
      box-shadow: 0 4px 15px rgba(255, 255, 255, 0.05) !important;
    }
    .morph-card-btn:active:not(:disabled) {
      transform: translateY(0) scale(0.97) !important;
    }
    .morph-card-selected {
      background: rgba(245, 158, 11, 0.15) !important;
      border-color: #fbbf24 !important;
      color: #fff !important;
      box-shadow: 0 0 20px rgba(245, 158, 11, 0.4) !important;
      animation: morphPulse 2s infinite ease-in-out !important;
    }
    .morph-card-matched {
      background: rgba(16, 185, 129, 0.03) !important;
      border-color: rgba(16, 185, 129, 0.2) !important;
      color: rgba(16, 185, 129, 0.2) !important;
      cursor: default !important;
      pointer-events: none !important;
    }
    @keyframes morphPulse {
      0%, 100% { box-shadow: 0 0 15px rgba(245, 158, 11, 0.3); }
      50% { box-shadow: 0 0 25px rgba(245, 158, 11, 0.6); }
    }
    .morph-slot-btn {
      height: 64px !important;
      border-radius: 16px !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      background: rgba(255, 255, 255, 0.03) !important;
      color: #fff !important;
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      padding: 0 16px !important;
      cursor: default !important;
      transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1) !important;
      box-sizing: border-box !important;
      width: 100% !important;
    }
    .morph-slot-active {
      background: rgba(56, 189, 248, 0.06) !important;
      border-color: rgba(56, 189, 248, 0.4) !important;
      cursor: pointer !important;
      box-shadow: 0 0 12px rgba(56, 189, 248, 0.15) !important;
    }
    .morph-slot-active:hover {
      background: rgba(56, 189, 248, 0.12) !important;
      border-color: #38bdf8 !important;
      transform: translateX(4px) !important;
      box-shadow: 0 0 20px rgba(56, 189, 248, 0.3) !important;
    }
    .morph-slot-matched {
      background: rgba(16, 185, 129, 0.08) !important;
      border-color: rgba(16, 185, 129, 0.4) !important;
      color: #fff !important;
      cursor: default !important;
      pointer-events: none !important;
    }
    .morph-slot-indicator {
      width: 40px !important;
      height: 40px !important;
      border-radius: 10px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      background: rgba(0, 0, 0, 0.2) !important;
      font-size: 1.1rem !important;
      font-weight: 800 !important;
      color: rgba(255, 255, 255, 0.15) !important;
      transition: all 0.25s ease !important;
    }
    .morph-slot-matched .morph-slot-indicator {
      border-color: rgba(16, 185, 129, 0.3) !important;
      background: rgba(16, 185, 129, 0.1) !important;
      color: #34d399 !important;
    }
    .morph-etymology-panel {
      background: rgba(255, 255, 255, 0.02) !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      border-radius: 24px !important;
      padding: 20px !important;
      box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3) !important;
      backdrop-filter: blur(4px) !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: stretch !important;
      justify-content: flex-start !important;
      position: relative !important;
      min-height: 400px !important;
      box-sizing: border-box !important;
    }
    .morph-feedback-correct {
      position: absolute !important;
      inset: 0 !important;
      background: rgba(6, 40, 28, 0.95) !important;
      backdrop-filter: blur(8px) !important;
      border-radius: 24px !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      justify-content: center !important;
      text-align: center !important;
      z-index: 100 !important;
      padding: 20px !important;
      border: 1px solid rgba(16, 185, 129, 0.3) !important;
      box-sizing: border-box !important;
    }
    .morph-feedback-wrong {
      position: absolute !important;
      inset: 0 !important;
      background: rgba(45, 10, 18, 0.95) !important;
      backdrop-filter: blur(8px) !important;
      border-radius: 24px !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      justify-content: center !important;
      text-align: center !important;
      z-index: 100 !important;
      padding: 20px !important;
      border: 1px solid rgba(239, 68, 68, 0.3) !important;
      box-sizing: border-box !important;
    }
    .morph-scrollbar::-webkit-scrollbar {
      width: 5px !important;
    }
    .morph-scrollbar::-webkit-scrollbar-track {
      background: rgba(255, 255, 255, 0.02) !important;
      border-radius: 999px !important;
    }
    .morph-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.1) !important;
      border-radius: 999px !important;
    }
    .morph-scrollbar::-webkit-scrollbar-thumb:hover {
      background: rgba(255, 255, 255, 0.2) !important;
    }
    .morph-footer-panel {
      background: rgba(255, 255, 255, 0.02) !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      border-radius: 24px !important;
      padding: 20px !important;
      margin-top: 24px !important;
      display: flex !important;
      flex-direction: column !important;
      gap: 16px !important;
      box-sizing: border-box !important;
      width: 100% !important;
    }
    @media (min-width: 640px) {
      .morph-footer-panel {
        flex-direction: row !important;
        align-items: center !important;
        justify-content: space-between !important;
      }
    }
    .morph-stat-box {
      border-radius: 16px !important;
      padding: 10px 20px !important;
      text-align: center !important;
      min-width: 130px !important;
    }
    .morph-stat-amber {
      background: rgba(245, 158, 11, 0.08) !important;
      border: 1px solid rgba(245, 158, 11, 0.2) !important;
    }
    .morph-stat-sky {
      background: rgba(56, 189, 248, 0.08) !important;
      border: 1px solid rgba(56, 189, 248, 0.2) !important;
    }
    .morph-btn-primary {
      background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;
      color: #fff !important;
      font-weight: 800 !important;
      font-size: 0.875rem !important;
      padding: 14px 28px !important;
      border-radius: 16px !important;
      border: none !important;
      cursor: pointer !important;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1) !important;
      box-shadow: 0 4px 15px rgba(16, 185, 129, 0.2) !important;
      width: 100% !important;
    }
    @media (min-width: 640px) {
      .morph-btn-primary {
        width: auto !important;
      }
    }
    .morph-btn-primary:hover {
      transform: translateY(-2px) !important;
      box-shadow: 0 6px 20px rgba(16, 185, 129, 0.3) !important;
      background: linear-gradient(135deg, #34d399 0%, #059669 100%) !important;
    }
    .morph-btn-primary:active {
      transform: translateY(0) !important;
    }
    .morph-btn-secondary {
      background: rgba(255, 255, 255, 0.03) !important;
      color: #d1d5db !important;
      font-weight: 700 !important;
      font-size: 0.875rem !important;
      padding: 14px 28px !important;
      border-radius: 16px !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      cursor: pointer !important;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1) !important;
      width: 100% !important;
    }
    @media (min-width: 640px) {
      .morph-btn-secondary {
        width: auto !important;
      }
    }
    .morph-btn-secondary:hover {
      background: rgba(255, 255, 255, 0.08) !important;
      border-color: rgba(255, 255, 255, 0.15) !important;
      color: #fff !important;
      transform: translateY(-1px) !important;
    }
    .morph-btn-secondary:active {
      transform: translateY(0 scale(0.98) !important;
    }
    .morph-main-grid {
      width: 100% !important;
      max-width: 1024px !important;
      display: grid !important;
      grid-template-columns: 1fr !important;
      gap: 24px !important;
      align-items: stretch !important;
    }
    @media (min-width: 768px) {
      .morph-main-grid {
        grid-template-columns: repeat(3, 1fr) !important;
      }
    }
    .morph-etym-bubble-amber {
      width: 44px !important;
      height: 44px !important;
      background: rgba(245, 158, 11, 0.08) !important;
      border: 1px solid rgba(245, 158, 11, 0.2) !important;
      border-radius: 12px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      font-size: 1.4rem !important;
    }
    .morph-etym-bubble-sky {
      width: 44px !important;
      height: 44px !important;
      background: rgba(56, 189, 248, 0.08) !important;
      border: 1px solid rgba(56, 189, 248, 0.2) !important;
      border-radius: 12px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      font-size: 1.4rem !important;
      font-weight: 900 !important;
    }
  `;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="morph-backdrop"
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', padding: '32px 16px' }}
    >
      <style dangerouslySetInnerHTML={{ __html: morphStyles }} />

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
      <div style={{ width: '100%', maxWidth: '1024px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <div>
          <span className="morph-header-badge">
            🏛️ N5 Premium Academy
          </span>
          <h1 className="morph-title">
            漢字成り立ちパズル <span style={{ fontSize: '0.85rem', fontWeight: '600', color: '#9ca3af', display: 'inline-block', marginLeft: '8px' }}>(Visual Kanji Etymology Morph)</span>
          </h1>
        </div>
        <button
          onClick={onClose}
          className="morph-close-btn"
        >
          ✕
        </button>
      </div>

      <div className="morph-main-grid">
        {/* Left Side: Ancient Pictographs */}
        <div className="morph-panel">
          <h3 className="morph-panel-header morph-panel-header-amber">
            🌱 象形文字 (Origin Pictographs)
          </h3>
          <div className="morph-grid-origin">
            {selectedCards.map((card) => {
              const isMatched = completedPairs[card.kanji];
              const isSelected = activeCard?.id === card.id;

              return (
                <motion.button
                  key={card.id}
                  whileHover={!isMatched ? { scale: 1.05 } : {}}
                  whileTap={!isMatched ? { scale: 0.95 } : {}}
                  onClick={() => handleCardClick(card)}
                  disabled={isMatched}
                  className={`morph-card-btn ${
                    isMatched
                      ? 'morph-card-matched'
                      : isSelected
                      ? 'morph-card-selected'
                      : ''
                  }`}
                >
                  {card.pictograph}
                  {isMatched && (
                    <span style={{ position: 'absolute', bottom: '6px', right: '10px', fontSize: '11px', fontWeight: '900', color: '#10b981' }}>
                      ✓
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Middle Side: Target Kanji Slots */}
        <div className="morph-panel">
          <h3 className="morph-panel-header morph-panel-header-sky">
            ⛩️ 漢字スロット (Target Kanji)
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {targetSlots.map((slot) => {
              const isMatched = completedPairs[slot.kanji];

              return (
                <motion.button
                  key={slot.id}
                  whileHover={activeCard && !isMatched ? { scale: 1.02, x: 5 } : {}}
                  onClick={() => handleSlotClick(slot)}
                  disabled={isMatched}
                  className={`morph-slot-btn ${
                    isMatched
                      ? 'morph-slot-matched'
                      : activeCard
                      ? 'morph-slot-active'
                      : ''
                  }`}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textAlign: 'left' }}>
                    <span style={{ fontSize: '10px', color: '#9ca3af', fontWeight: '500', marginBottom: '2px' }}>
                      {slot.hiragana} • {slot.english}
                    </span>
                    <span style={{ fontSize: '1.4rem', fontWeight: '950', letterSpacing: '0.02em' }}>
                      {slot.kanji}
                    </span>
                  </div>
                  
                  {/* Visual indication of morph state */}
                  <div className="morph-slot-indicator">
                    {isMatched ? (
                      <motion.span
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                      >
                        🎨
                      </motion.span>
                    ) : (
                      <span>?</span>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Etymology & Handwriting Sandbox Panel */}
        <div className="morph-etymology-panel">
          {feedback === 'correct' && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="morph-feedback-correct"
            >
              <span style={{ fontSize: '2.2rem', marginBottom: '8px', display: 'block' }}>✨ Excellent! ✨</span>
              <p style={{ fontSize: '1.2rem', fontWeight: '900', color: '#34d399', margin: '0' }}>成り立ち＆お習字解放！</p>
              <p style={{ fontSize: '0.8rem', color: '#9ca3af', marginTop: '4px', margin: '4px 0 0 0' }}>Unlocked Brush & Etymology (+3G)</p>
            </motion.div>
          )}

          {feedback === 'wrong' && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="morph-feedback-wrong"
            >
              <span style={{ fontSize: '2.2rem', marginBottom: '8px', display: 'block' }}>❌ Try Again ❌</span>
              <p style={{ fontSize: '1.2rem', fontWeight: '900', color: '#f87171', margin: '0' }}>ペアが違います</p>
              <p style={{ fontSize: '0.8rem', color: '#9ca3af', marginTop: '4px', margin: '4px 0 0 0' }}>Select matching card and slot</p>
            </motion.div>
          )}

          <AnimatePresence mode="wait">
            {viewingEtymology ? (
              <motion.div
                key={viewingEtymology.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                style={{ width: '100%', display: 'flex', flexDirection: 'column', height: '100%' }}
              >
                {/* Header card details */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div className="morph-etym-bubble-amber">
                      {viewingEtymology.pictograph}
                    </div>
                    <span style={{ fontSize: '1.2rem', color: '#fbbf24', fontWeight: '900' }}>➔</span>
                    <div className="morph-etym-bubble-sky">
                      {viewingEtymology.kanji}
                    </div>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: '#9ca3af', fontWeight: 'bold' }}>
                    {viewingEtymology.hiragana} ({viewingEtymology.english})
                  </span>
                </div>

                {/* Navigation Tabs (Origin info vs Handwriting brush practice) */}
                <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '8px', marginBottom: '12px' }}>
                  <button
                    onClick={() => setActiveTab('info')}
                    style={{
                      flex: 1,
                      background: activeTab === 'info' ? 'rgba(251, 191, 36, 0.15)' : 'transparent',
                      border: `1px solid ${activeTab === 'info' ? '#fbbf24' : 'rgba(255,255,255,0.08)'}`,
                      color: activeTab === 'info' ? '#fbbf24' : '#a0aec0',
                      padding: '6px 0',
                      borderRadius: '8px',
                      fontSize: '0.78rem',
                      fontWeight: '800',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    💡 成り立ち解説
                  </button>
                  <button
                    onClick={() => setActiveTab('write')}
                    style={{
                      flex: 1,
                      background: activeTab === 'write' ? 'rgba(56, 189, 248, 0.15)' : 'transparent',
                      border: `1px solid ${activeTab === 'write' ? '#38bdf8' : 'rgba(255,255,255,0.08)'}`,
                      color: activeTab === 'write' ? '#38bdf8' : '#a0aec0',
                      padding: '6px 0',
                      borderRadius: '8px',
                      fontSize: '0.78rem',
                      fontWeight: '800',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    ✍️ お習字練習 (Brush)
                  </button>
                </div>

                {/* Tab content 1: Etymology text */}
                {activeTab === 'info' && (
                  <div className="morph-scrollbar" style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1, overflowY: 'auto', paddingRight: '4px' }}>
                    <h5 style={{ margin: 0, fontSize: '0.8rem', color: '#fbbf24', fontWeight: '800' }}>【漢字のルーツ】</h5>
                    <p style={{ fontSize: '0.82rem', fontWeight: '600', lineHeight: '1.6', color: '#e5e7eb', margin: '0' }}>
                      {viewingEtymology.description.ja}
                    </p>
                    <p style={{ fontSize: '0.75rem', fontStyle: 'italic', lineHeight: '1.6', color: '#9ca3af', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '6px', margin: '0' }}>
                      {viewingEtymology.description.en}
                    </p>
                  </div>
                )}

                {/* Tab content 2: Handwriting canvas panel (Task 101 - 106) */}
                {activeTab === 'write' && (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', flex: 1 }}>
                    <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.72rem', color: '#9ca3af' }}>
                      {/* Grid toggle & paper textures */}
                      <label style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                        <input type="checkbox" checked={showGrid} onChange={() => setShowGrid(!showGrid)} style={{ cursor: 'pointer' }} />
                        <span>十文字グリッド</span>
                      </label>

                      <div style={{ display: 'flex', gap: '4px' }}>
                        {[
                          { id: 'parchment', name: '和紙' },
                          { id: 'blackboard', name: '黒板' },
                          { id: 'cosmic', name: '宇宙' }
                        ].map(t => (
                          <button
                            key={t.id}
                            onClick={() => setCanvasBg(t.id)}
                            style={{
                              background: canvasBg === t.id ? '#38bdf8' : 'rgba(255,255,255,0.04)',
                              border: 'none',
                              color: canvasBg === t.id ? '#000' : '#d1d5db',
                              padding: '2px 6px',
                              borderRadius: '4px',
                              fontSize: '0.68rem',
                              fontWeight: 'bold',
                              cursor: 'pointer'
                            }}
                          >
                            {t.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Canvas Frame with Grid and guides */}
                    <div style={{
                      width: '200px',
                      height: '200px',
                      position: 'relative',
                      borderRadius: '16px',
                      border: '1.5px solid rgba(255,255,255,0.1)',
                      overflow: 'hidden',
                      backgroundColor: canvasBg === 'parchment' ? '#fcf9f2' : (canvasBg === 'blackboard' ? '#12251a' : '#070b13'),
                      backgroundImage: canvasBg === 'parchment' ? 'radial-gradient(#e5e0d8 1px, transparent 0)' : 'none',
                      backgroundSize: '8px 8px'
                    }}>
                      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, zIndex: 5, cursor: 'crosshair', touchAction: 'none' }} />

                      {/* Calligraphy grids overlay (Task 104) */}
                      {showGrid && (
                        <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                          <div style={{ width: '100%', height: '1.5px', borderTop: `1.5px dashed ${canvasBg === 'parchment' ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)'}` }} />
                          <div style={{ height: '100%', width: '1.5px', borderLeft: `1.5px dashed ${canvasBg === 'parchment' ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)'}`, position: 'absolute' }} />
                        </div>
                      )}

                      {/* Numbered stroke guidelines (Task 101) */}
                      {KANJI_STROKE_GUIDES[viewingEtymology.kanji] && (
                        <div style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none' }}>
                          {KANJI_STROKE_GUIDES[viewingEtymology.kanji].map((guide, idx) => (
                            <span
                              key={idx}
                              style={{
                                position: 'absolute',
                                left: `${guide.x}px`,
                                top: `${guide.y}px`,
                                fontSize: '11px',
                                fontWeight: '950',
                                color: canvasBg === 'parchment' ? '#b91c1c' : '#fbbf24',
                                background: canvasBg === 'parchment' ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.6)',
                                width: '15px',
                                height: '15px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 1px 4px rgba(0,0,0,0.15)',
                                transform: 'translate(-50%, -50%)'
                              }}
                            >
                              {guide.text}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Dynamic SVG particle blast (Task 109) */}
                      <svg style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 8, width: '200px', height: '200px' }}>
                        {particles.map(p => (
                          <circle
                            key={p.id}
                            cx={p.x}
                            cy={p.y}
                            r={p.size}
                            fill={p.color}
                          />
                        ))}
                      </svg>
                    </div>

                    {/* Canvas Controls */}
                    <div style={{ display: 'flex', gap: '8px', width: '200px' }}>
                      <button
                        onClick={handleCanvasClear}
                        style={{
                          flex: 1,
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          color: '#fff',
                          fontSize: '0.72rem',
                          fontWeight: '800',
                          padding: '6px 0',
                          borderRadius: '8px',
                          cursor: 'pointer'
                        }}
                      >
                        🧹 消去
                      </button>
                      <button
                        onClick={evaluateWritingScore}
                        style={{
                          flex: 1.5,
                          background: 'linear-gradient(135deg, #00FF87, #00E5FF)',
                          color: '#070816',
                          border: 'none',
                          fontSize: '0.72rem',
                          fontWeight: '950',
                          padding: '6px 0',
                          borderRadius: '8px',
                          cursor: 'pointer'
                        }}
                      >
                        🧐 美文字採点
                      </button>
                    </div>

                    {/* Score display badge (Task 103) */}
                    {handwritingScore !== null && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        style={{
                          width: '200px',
                          textAlign: 'center',
                          padding: '6px 0',
                          borderRadius: '8px',
                          border: `1px solid ${handwritingScore >= 75 ? 'rgba(16,185,129,0.3)' : 'rgba(255,255,255,0.08)'}`,
                          background: handwritingScore >= 75 ? 'rgba(16,185,129,0.1)' : 'rgba(255,255,255,0.02)',
                          fontSize: '0.75rem',
                          fontWeight: '800',
                          color: handwritingScore >= 75 ? '#34d399' : '#fff'
                        }}
                      >
                        美文字度: <span style={{ fontSize: '0.95rem', fontWeight: '950' }}>{handwritingScore}%</span>{' '}
                        {handwritingScore >= 90 ? '🏆 極美!' : (handwritingScore >= 75 ? '⭐ 合格!' : '✏️ 練習しよう!')}
                      </motion.div>
                    )}
                  </div>
                )}
              </motion.div>
            ) : (
              <div style={{ textAlign: 'center', color: '#6b7280', padding: '16px', margin: 'auto' }}>
                <span style={{ fontSize: '3rem', display: 'block', marginBottom: '16px' }}>💡</span>
                <p style={{ fontSize: '0.85rem', fontWeight: '700', color: '#9ca3af', margin: '0 0 8px 0', lineHeight: '1.5' }}>
                  左の象形文字カードをタップで選択し、中央の正しい漢字スロットをタップしてペアを完成させましょう！
                </p>
                <p style={{ fontSize: '0.75rem', color: '#4b5563', margin: '0', lineHeight: '1.5' }}>
                  Select an origin pictograph card, then click its modern kanji match to reveal its ancient roots.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Completion Dashboard Status / Controls */}
      <div className="morph-footer-panel">
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="morph-stat-box morph-stat-amber">
            <span style={{ fontSize: '10px', color: '#9ca3af', display: 'block', fontWeight: '600', textTransform: 'uppercase', marginBottom: '2px' }}>G-Coin Earned</span>
            <span style={{ fontSize: '1.25rem', fontWeight: '900', letterSpacing: '0.02em', color: '#fbbf24' }}>🪙 {earnedCoins}G</span>
          </div>

          <div className="morph-stat-box morph-stat-sky">
            <span style={{ fontSize: '10px', color: '#9ca3af', display: 'block', fontWeight: '600', textTransform: 'uppercase', marginBottom: '2px' }}>Matched Progress</span>
            <span style={{ fontSize: '1.25rem', fontWeight: '900', letterSpacing: '0.02em', color: '#38bdf8' }}>🧩 {Object.keys(completedPairs).length} / 5</span>
          </div>
        </div>

        {Object.keys(completedPairs).length === 5 ? (
          <motion.button
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={shuffleRound}
            className="morph-btn-primary"
          >
            🎉 次のラウンドへ進む (Next Round)
          </motion.button>
        ) : (
          <button
            onClick={shuffleRound}
            className="morph-btn-secondary"
          >
            🔄 組み合わせをシャッフル (Shuffle)
          </button>
        )}
      </div>
    </motion.div>
  );
}
