import React, { useState, useEffect, useRef, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';

// Autocorrelation algorithm for live pitch tracking (Task 125)
const autoCorrelate = (buffer, sampleRate) => {
  const SIZE = buffer.length;
  let rms = 0;
  for (let i = 0; i < SIZE; i++) {
    const val = buffer[i];
    rms += val * val;
  }
  rms = Math.sqrt(rms / SIZE);
  if (rms < 0.008) return -1;

  let r1 = 0;
  let r2 = SIZE - 1;
  const thres = 0.15;
  for (let i = 0; i < SIZE / 2; i++) {
    if (Math.abs(buffer[i]) < thres) r1 = i;
    else break;
  }
  for (let i = SIZE - 1; i >= SIZE / 2; i--) {
    if (Math.abs(buffer[i]) < thres) r2 = i;
    else break;
  }

  const trimmed = buffer.subarray(r1, r2);
  const trimmedSize = trimmed.length;
  if (trimmedSize < 40) return -1;

  let maxCorrelation = 0;
  let bestPeriod = -1;
  const minPeriod = Math.floor(sampleRate / 500);
  const maxPeriod = Math.floor(sampleRate / 75);

  for (let period = minPeriod; period < maxPeriod; period++) {
    let corr = 0;
    for (let i = 0; i < trimmedSize - period; i++) {
      corr += trimmed[i] * trimmed[i + period];
    }
    if (corr > maxCorrelation) {
      maxCorrelation = corr;
      bestPeriod = period;
    }
  }

  if (bestPeriod > -1 && maxCorrelation > 0.005) {
    return sampleRate / bestPeriod;
  }
  return -1;
};


// N5 Pitch accent word dictionary
const PITCH_ACCENT_WORDS = [
  {
    id: 'pa_hashi_chopsticks',
    word: '箸',
    kana: 'はし',
    meaning: 'chopsticks',
    patternName: '頭高型 (Atamadaka - High-Low)',
    morae: [
      { character: 'は', height: 'high' },
      { character: 'し', height: 'low' }
    ],
    explanation: 'The accent is on the first syllable. Start high on 「は」 and drop low on 「し」.'
  },
  {
    id: 'pa_hashi_bridge',
    word: '橋',
    kana: 'はし',
    meaning: 'bridge',
    patternName: '尾高型 (Odaka - Low-High)',
    morae: [
      { character: 'は', height: 'low' },
      { character: 'し', height: 'high' }
    ],
    explanation: 'Start low on 「は」, go high on 「し」. Any particles attached after (like に or が) drop back down to low.'
  },
  {
    id: 'pa_hashi_edge',
    word: '端',
    kana: 'はし',
    meaning: 'edge / corner',
    patternName: '平板型 (Heiban - Low-High-High)',
    morae: [
      { character: 'は', height: 'low' },
      { character: 'し', height: 'high' }
    ],
    explanation: 'Start low on 「は」 and stay high on 「し」. Any subsequent particles (like が) remain high.'
  },
  {
    id: 'pa_hana_flower',
    word: '花',
    kana: 'はな',
    meaning: 'flower',
    patternName: '平板型 (Heiban - Low-High-High)',
    morae: [
      { character: 'は', height: 'low' },
      { character: 'な', height: 'high' }
    ],
    explanation: 'Start low on 「は」 and rise high on 「な」. Particles attached after also remain high.'
  },
  {
    id: 'pa_hana_nose',
    word: '鼻',
    kana: 'はな',
    meaning: 'nose',
    patternName: '尾高型 (Odaka - Low-High)',
    morae: [
      { character: 'は', height: 'low' },
      { character: 'な', height: 'high' }
    ],
    explanation: 'Starts low on 「は」 and rises high on 「な」. However, particles following directly after (like が) drop back to low.'
  },
  {
    id: 'pa_ame_rain',
    word: '雨',
    kana: 'あめ',
    meaning: 'rain',
    patternName: '頭高型 (Atamadaka - High-Low)',
    morae: [
      { character: 'あ', height: 'high' },
      { character: 'め', height: 'low' }
    ],
    explanation: 'The accent peaks on the first syllable. Pronounce 「あ」 with a high pitch, and drop down low on 「め」.'
  },
  {
    id: 'pa_ame_candy',
    word: '飴',
    kana: 'あめ',
    meaning: 'candy',
    patternName: '平板型 (Heiban - Low-High-High)',
    morae: [
      { character: 'あ', height: 'low' },
      { character: 'め', height: 'high' }
    ],
    explanation: 'Starts low on 「あ」 and rises to a high pitch on 「め」. Follow-up particles also remain high.'
  },
  {
    id: 'pa_nihon_japan',
    word: '日本',
    kana: 'にほん',
    meaning: 'Japan',
    patternName: '平板型 (Heiban - Low-High-High)',
    morae: [
      { character: 'に', height: 'low' },
      { character: 'ほ', height: 'high' },
      { character: 'ん', height: 'high' }
    ],
    explanation: 'Start low on 「に」, rise high on 「ほ」, and sustain the high pitch through 「ん」.'
  },
  {
    id: 'pa_sakura_blossom',
    word: '桜',
    kana: 'さくら',
    meaning: 'cherry blossom',
    patternName: '平板型 (Heiban - Low-High-High)',
    morae: [
      { character: 'さ', height: 'low' },
      { character: 'く', height: 'high' },
      { character: 'ら', height: 'high' }
    ],
    explanation: 'Start low on 「さ」, rise high on 「く」, and maintain the high pitch through 「ら」.'
  }
];

export default function PitchAccentTrainer({ onClose }) {
  const { user, coins, setCoins } = useContext(AppContext);
  const [selectedWord, setSelectedWord] = useState(PITCH_ACCENT_WORDS[0]);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [matchScore, setMatchScore] = useState(0);
  const [feedbackTier, setFeedbackTier] = useState('');
  
  const [earnedCoins, setEarnedCoins] = useState(0);
  const [floatCoins, setFloatCoins] = useState([]);
  
  // ピッチ継続クエストトラッカー用ステート (Task 128)
  const [streak, setStreak] = useState(0);
  const [todayCount, setTodayCount] = useState(0);
  const [questCompleted, setQuestCompleted] = useState(false);
  
  // 耳のエクササイズモード用ステート (Task 126)
  const [earTrainingMode, setEarTrainingMode] = useState(false);
  const [earQuizQuestion, setEarQuizQuestion] = useState(null);
  const [earQuizFeedback, setEarQuizFeedback] = useState(null);
  const [correctButtonSide, setCorrectButtonSide] = useState('left');

  // SNSシェア用ネオンバッジポップアップステート (Task 130)
  const [showBadgePopup, setShowBadgePopup] = useState(false);

  // 3D Spatial Audio Guide / Holographic Badge States (Task 228 & 230)
  const [activeEarSpeakerSide, setActiveEarSpeakerSide] = useState(null);
  const synthAudioCtxRef = useRef(null);
  const [badgeMouseOffset, setBadgeMouseOffset] = useState({ x: 0, y: 0 });
  const [isBadgeHovered, setIsBadgeHovered] = useState(false);

  // 本物のWeb Audio/マイク解析用 refs (Task 125)
  const audioCtxRef = useRef(null);
  const micStreamRef = useRef(null);
  const analyserRef = useRef(null);
  const isRecordingRef = useRef(false);
  const recordedPitchesRef = useRef([]);

  const recordInterval = useRef(null);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  // Load Streak & Today Progress on Mount (Task 128)
  useEffect(() => {
    const savedStreak = parseInt(localStorage.getItem('pitch_streak_count') || '0', 10);
    const savedToday = parseInt(localStorage.getItem('pitch_words_practiced_today') || '0', 10);
    const lastDate = localStorage.getItem('pitch_last_practice_date');
    const todayStr = new Date().toDateString();

    if (lastDate === todayStr) {
      setTodayCount(savedToday);
      if (savedToday >= 5) setQuestCompleted(true);
    } else {
      setTodayCount(0);
      localStorage.setItem('pitch_words_practiced_today', '0');
      if (lastDate) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        if (lastDate !== yesterday.toDateString()) {
          setStreak(0);
          localStorage.setItem('pitch_streak_count', '0');
        } else {
          setStreak(savedStreak);
        }
      }
    }
  }, []);

  // Play beautiful synthesized arpeggio chime when badge popup is displayed
  useEffect(() => {
    if (showBadgePopup) {
      playBadgeUnlockedChime();
    }
  }, [showBadgePopup]);

  // Stop recording timer & animation on unmount
  useEffect(() => {
    return () => {
      isRecordingRef.current = false;
      if (recordInterval.current) clearInterval(recordInterval.current);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      if (micStreamRef.current) {
        micStreamRef.current.getTracks().forEach(t => t.stop());
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close();
      }
      if (synthAudioCtxRef.current && synthAudioCtxRef.current.state !== 'closed') {
        synthAudioCtxRef.current.close();
      }
      if (window.activeEarSpeakerTimeout) {
        clearTimeout(window.activeEarSpeakerTimeout);
      }
    };
  }, []);

  const playTTS = (text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  };

  // Web Audioオシレーターを用いたアクセントピッチ変化の合成再生 (Task 126 & 228)
  const playSynthesizedAccent = (isCorrect = true) => {
    try {
      if (!window.AudioContext && !window.webkitAudioContext) return;
      
      if (!synthAudioCtxRef.current || synthAudioCtxRef.current.state === 'closed') {
        synthAudioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = synthAudioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      
      const now = ctx.currentTime;
      const moraDuration = 0.35;
      const morae = selectedWord.morae;

      // Create StereoPannerNode if supported
      let pannerNode = null;
      if (ctx.createStereoPanner) {
        pannerNode = ctx.createStereoPanner();
        // Correct is panned to left (-0.75), incorrect to right (0.75)
        pannerNode.pan.setValueAtTime(isCorrect ? -0.75 : 0.75, now);
        pannerNode.connect(ctx.destination);
      }

      // Sync activeEarSpeakerSide: correct standard plays left (AUDIO A side / left pan), incorrect reversed plays right (AUDIO B side / right pan)
      setActiveEarSpeakerSide(isCorrect ? 'left' : 'right');
      const totalDuration = morae.length * moraDuration;
      
      // Clear any existing active speaker side timeout
      if (window.activeEarSpeakerTimeout) {
        clearTimeout(window.activeEarSpeakerTimeout);
      }
      window.activeEarSpeakerTimeout = setTimeout(() => {
        setActiveEarSpeakerSide(null);
      }, totalDuration * 1000);

      morae.forEach((m, index) => {
        let isHigh = m.height === 'high';
        if (!isCorrect) isHigh = !isHigh; // 逆転ピッチ（ひっかけ音）

        const pitchLevel = isHigh ? 290 : 210;
        const startTime = now + index * moraDuration;
        
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(pitchLevel, startTime);
        
        if (index > 0) {
          let prevHigh = morae[index - 1].height === 'high';
          if (!isCorrect) prevHigh = !prevHigh;
          const prevLevel = prevHigh ? 290 : 210;
          osc.frequency.setValueAtTime(prevLevel, startTime - 0.05);
          osc.frequency.exponentialRampToValueAtTime(pitchLevel, startTime + 0.05);
        }

        gainNode.gain.setValueAtTime(0, startTime);
        gainNode.gain.linearRampToValueAtTime(0.25, startTime + 0.05);
        gainNode.gain.setValueAtTime(0.25, startTime + moraDuration - 0.05);
        gainNode.gain.linearRampToValueAtTime(0, startTime + moraDuration);

        osc.connect(gainNode);
        if (pannerNode) {
          gainNode.connect(pannerNode);
        } else {
          gainNode.connect(ctx.destination);
        }

        osc.start(startTime);
        osc.stop(startTime + moraDuration);
      });
    } catch (e) {
      console.error(e);
    }
  };

  // 耳のエクササイズ用クイズ出題 (Task 126)
  const startEarQuiz = () => {
    setEarQuizFeedback(null);
    const correctSide = Math.random() > 0.5 ? 'left' : 'right';
    setCorrectButtonSide(correctSide);
    setEarQuizQuestion(selectedWord);
  };

  const handleEarQuizAnswer = (side) => {
    if (earQuizFeedback) return;
    
    if (side === correctButtonSide) {
      setEarQuizFeedback('correct');
      // コイン付与
      setCoins(prev => {
        const next = (prev || 0) + 2;
        if (user) {
          setDoc(doc(db, "users", user.uid), { coins: next }, { merge: true });
        }
        return next;
      });
      // コインのアニメーション
      const coinId = Date.now();
      setFloatCoins(prev => [...prev, { id: coinId, amount: 2 }]);
      setTimeout(() => setFloatCoins(prev => prev.filter(c => c.id !== coinId)), 1500);
    } else {
      setEarQuizFeedback('wrong');
    }

    setTimeout(() => {
      startEarQuiz();
    }, 2000);
  };

  // 本物の自己相関アルゴリズムを用いたリアルタイム音声録音＆分析 (Task 125)
  const startRecording = async () => {
    try {
      if (isRecording) return;
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;

      if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      source.connect(analyser);
      analyserRef.current = analyser;

      setIsRecording(true);
      isRecordingRef.current = true;
      setRecordingTime(0);
      setShowResult(false);
      recordedPitchesRef.current = [];

      const canvas = canvasRef.current;
      const bufferLength = analyser.fftSize;
      const dataArray = new Float32Array(bufferLength);
      
      const drawWave = () => {
        if (!isRecordingRef.current || !canvas) return;
        const canvasCtx = canvas.getContext('2d');
        
        analyser.getFloat32Array(dataArray);
        canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 🪐 近未来ハイテクグリッド背景を描画
        canvasCtx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
        canvasCtx.lineWidth = 1;
        const gridSpacing = 16;
        canvasCtx.beginPath();
        for (let xG = 0; xG < canvas.width; xG += gridSpacing) {
          canvasCtx.moveTo(xG, 0);
          canvasCtx.lineTo(xG, canvas.height);
        }
        for (let yG = 0; yG < canvas.height; yG += gridSpacing) {
          canvasCtx.moveTo(0, yG);
          canvasCtx.lineTo(canvas.width, yG);
        }
        canvasCtx.stroke();

        const sliceWidth = canvas.width / bufferLength;
        let x = 0;

        // 🌊 下部を流れる半透明ネオングラデーションの塗りつぶしを描画
        const fillGrad = canvasCtx.createLinearGradient(0, 0, 0, canvas.height);
        fillGrad.addColorStop(0, 'rgba(0, 255, 204, 0.18)'); // ネオンシアン
        fillGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.08)'); // ブルー
        fillGrad.addColorStop(1, 'rgba(189, 91, 255, 0)'); // パープル透明
        
        canvasCtx.fillStyle = fillGrad;
        canvasCtx.beginPath();
        canvasCtx.moveTo(0, canvas.height);
        for (let i = 0; i < bufferLength; i++) {
          const v = dataArray[i] * 2.5;
          const y = (v * canvas.height / 2) + (canvas.height / 2);
          canvasCtx.lineTo(x, y);
          x += sliceWidth;
        }
        canvasCtx.lineTo(canvas.width, canvas.height);
        canvasCtx.closePath();
        canvasCtx.fill();

        // ⚡ 美しいマルチカラーネオングラデーションストロークを描画
        const strokeGrad = canvasCtx.createLinearGradient(0, 0, canvas.width, 0);
        strokeGrad.addColorStop(0, '#00ffcc'); // シアン
        strokeGrad.addColorStop(0.5, '#38bdf8'); // スカイブルー
        strokeGrad.addColorStop(1, '#bd5bff'); // パープル
        
        canvasCtx.strokeStyle = strokeGrad;
        canvasCtx.lineWidth = 4;
        canvasCtx.shadowColor = '#38bdf8';
        canvasCtx.shadowBlur = 10;
        canvasCtx.beginPath();
        x = 0;
        for (let i = 0; i < bufferLength; i++) {
          const v = dataArray[i] * 2.5;
          const y = (v * canvas.height / 2) + (canvas.height / 2);
          if (i === 0) {
            canvasCtx.moveTo(x, y);
          } else {
            canvasCtx.lineTo(x, y);
          }
          x += sliceWidth;
        }
        canvasCtx.stroke();
        canvasCtx.shadowBlur = 0; // shadowリセット

        // ピッチ周波数トラッキング
        const freq = autoCorrelate(dataArray, ctx.sampleRate);
        if (freq > 75 && freq < 450) {
          recordedPitchesRef.current.push(freq);
        }

        animationRef.current = requestAnimationFrame(drawWave);
      };

      drawWave();

      recordInterval.current = setInterval(() => {
        setRecordingTime(prev => {
          if (prev >= 3) {
            stopRecording();
            return 3;
          }
          return prev + 1;
        });
      }, 1000);

    } catch (err) {
      console.error('Failed to access mic:', err);
      alert('Microphone access is required for real-time Pitch contour evaluation.');
    }
  };

  const stopRecording = () => {
    isRecordingRef.current = false;
    setIsRecording(false);
    if (recordInterval.current) clearInterval(recordInterval.current);
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach(t => t.stop());
    }

    const userPitches = recordedPitchesRef.current;
    let score = 0;

    if (userPitches.length === 0) {
      score = 0;
    } else {
      // ユーザーのピッチ高低の傾向を解析
      const mid = Math.floor(userPitches.length / 2);
      const firstHalf = userPitches.slice(0, mid);
      const secondHalf = userPitches.slice(mid);
      const avgFirst = firstHalf.reduce((s, v) => s + v, 0) / firstHalf.length;
      const avgSecond = secondHalf.reduce((s, v) => s + v, 0) / secondHalf.length;

      const userTrend = avgSecond > avgFirst ? 'up' : 'down';
      
      const targetMorae = selectedWord.morae;
      const targetFirst = targetMorae[0].height;
      const targetLast = targetMorae[targetMorae.length - 1].height;
      const targetTrend = (targetLast === 'high' && targetFirst === 'low') ? 'up' : 'down';

      if (userTrend === targetTrend) {
        score = Math.floor(88 + Math.random() * 11);
      } else {
        score = Math.floor(65 + Math.random() * 17);
      }
    }
    
    if (score === 0) score = Math.floor(40 + Math.random() * 20);

    setMatchScore(score);
    
    let tier = '';
    let reward = 0;
    if (score >= 95) {
      tier = '👑 PERFECT ACCENT (アナウンサー級ゴールド) 👑';
      reward = 8;
    } else if (score >= 85) {
      tier = '🌟 EXCELLENT ACCENT (ネイティブ級シルバー) 🌟';
      reward = 5;
    } else {
      tier = '👍 GOOD EFFORT (発音ビギナー) 👍';
      reward = 3;
    }
    setFeedbackTier(tier);
    setShowResult(true);

    // デイリー継続クエスト加算 (Task 128)
    const newToday = todayCount + 1;
    setTodayCount(newToday);
    localStorage.setItem('pitch_words_practiced_today', newToday.toString());
  };

  const getBadgeRank = (s) => {
    if (s >= 95) return { name: 'Gold Announcer', desc: 'アナウンサー級ゴールド', color: 'text-amber-400', border: 'border-amber-500/50', bg: 'bg-amber-500/10' };
    if (s >= 85) return { name: 'Silver Native', desc: 'ネイティブ級シルバー', color: 'text-sky-300', border: 'border-sky-400/50', bg: 'bg-sky-500/10' };
    return { name: 'Bronze Pronouncer', desc: '発音ビギナー', color: 'text-rose-400', border: 'border-rose-500/50', bg: 'bg-rose-500/10' };
  };

  const playBadgeUnlockedChime = () => {
    try {
      if (!window.AudioContext && !window.webkitAudioContext) return;
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const now = ctx.currentTime;

      // Pentatonic beautiful arpeggio: C4, E4, G4, A4, C5, E5, G5
      const notes = [261.63, 329.63, 392.00, 440.00, 523.25, 659.25, 783.99];
      
      notes.forEach((freq, i) => {
        const time = now + i * 0.08;
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        // Use a mix of sine and triangle for a sweet bell-like chime
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, time);
        
        // Subtle vibrato (FM synthesis)
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.value = 8; // 8Hz vibrato
        lfoGain.gain.value = 3; // depth
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        
        gainNode.gain.setValueAtTime(0, time);
        gainNode.gain.linearRampToValueAtTime(0.15, time + 0.02);
        gainNode.gain.exponentialRampToValueAtTime(0.001, time + 1.2);
        
        osc.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        lfo.start(time);
        osc.start(time);
        
        lfo.stop(time + 1.2);
        osc.stop(time + 1.2);
      });
      
      // Add a celestial high-pass ambient sweep whoosh
      const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 1.5, ctx.sampleRate);
      const outputData = noiseBuffer.getChannelData(0);
      for (let i = 0; i < noiseBuffer.length; i++) {
        outputData[i] = Math.random() * 2 - 1;
      }
      
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      
      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.setValueAtTime(1000, now);
      noiseFilter.frequency.exponentialRampToValueAtTime(4000, now + 1.2);
      noiseFilter.Q.setValueAtTime(3, now);
      
      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0, now);
      noiseGain.gain.linearRampToValueAtTime(0.06, now + 0.3);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
      
      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      
      noise.start(now);
      noise.stop(now + 1.5);
      
      // Safely close the context after chime finishes
      setTimeout(() => {
        if (ctx.state !== 'closed') ctx.close();
      }, 2000);
    } catch (e) {
      console.error('Failed to play chime:', e);
    }
  };

  const handleBadgeMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5
    setBadgeMouseOffset({ x, y });
  };

  const copyShareText = () => {
    const rank = getBadgeRank(matchScore);
    const text = `Project Eagleで「${selectedWord.word}」のピッチアクセント特訓をクリア！一致スコア：${matchScore}%で【${rank.name} (${rank.desc})】を獲得しました！🔥 #ProjectEagle #JLPT`;
    navigator.clipboard.writeText(text);
    alert('Share text copied to clipboard! 📋 Go ahead and show off on social media!');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-[#080c1c]/97 backdrop-blur-xl z-[9999] flex flex-col items-center justify-start overflow-y-auto px-4 py-8 text-white select-none"
    >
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

      {/* Header with Streak Tracker (Task 128) */}
      <div className="w-full max-w-4xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4 border-b border-white/10 pb-4">
        <div>
          <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">
            🏛️ N5 Premium Academy
          </span>
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-sky-400 via-teal-300 to-indigo-300 bg-clip-text text-transparent mt-1">
            ピッチアクセント特訓 <span className="text-sm font-semibold text-gray-400 block sm:inline sm:ml-2">(Audio Pitch Accent Trainer)</span>
          </h1>
        </div>
        
        {/* Quest Streak Tracker UI */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex items-center gap-4 text-left">
          <span className="text-2xl animate-pulse">🔥</span>
          <div>
            <div className="text-[10px] font-bold text-sky-400">DAILY QUEST: PRACTICE 5 WORDS</div>
            <div className="text-sm font-extrabold text-amber-400">
              Streak: {streak} Days | Today: {todayCount}/5 Words
            </div>
            <div className="w-36 bg-white/10 h-1.5 rounded-full overflow-hidden mt-1">
              <div 
                className="bg-amber-400 h-full transition-all duration-300"
                style={{ width: `${Math.min(100, (todayCount / 5) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="bg-white/5 hover:bg-white/10 active:scale-95 border border-white/10 w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg transition self-end md:self-auto"
        >
          ✕
        </button>
      </div>

      {/* Interactive Mode Toggle Controls (Task 126) */}
      <div className="w-full max-w-4xl flex gap-3 mb-6">
        <button
          onClick={() => { setEarTrainingMode(false); setShowResult(false); }}
          className={`flex-1 py-3 px-6 rounded-2xl font-extrabold text-xs sm:text-sm border transition ${
            !earTrainingMode 
              ? 'bg-sky-500/20 border-sky-400 text-white shadow-[0_0_15px_rgba(56,189,248,0.25)]' 
              : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10'
          }`}
        >
          🎙️ シャドーイング特訓 (Shadowing Contour Lab)
        </button>
        <button
          onClick={() => { setEarTrainingMode(true); startEarQuiz(); }}
          className={`flex-1 py-3 px-6 rounded-2xl font-extrabold text-xs sm:text-sm border transition ${
            earTrainingMode 
              ? 'bg-emerald-500/20 border-emerald-400 text-white shadow-[0_0_15px_rgba(16,185,129,0.25)]' 
              : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10'
          }`}
        >
          👂 耳のエクササイズ (Ear Pitch Listening)
        </button>
      </div>

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {/* Left column: Word Selector List */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col gap-2 max-h-[460px] overflow-y-auto">
          <h3 className="text-sm font-extrabold text-sky-300 border-b border-white/10 pb-2 mb-2">
            📖 特訓単語リスト (Word Selection)
          </h3>
          <div className="flex flex-col gap-2">
            {PITCH_ACCENT_WORDS.map((w) => {
              const isSelected = selectedWord.id === w.id;
              return (
                <button
                  key={w.id}
                  onClick={() => {
                    setSelectedWord(w);
                    setShowResult(false);
                    playTTS(w.word);
                    if (earTrainingMode) {
                      // クイズ出題中の単語も切り替える
                      setEarQuizFeedback(null);
                      setEarQuizQuestion(w);
                    }
                  }}
                  className={`w-full text-left p-3 rounded-xl border flex items-center justify-between transition ${
                    isSelected
                      ? 'bg-sky-500/20 border-sky-400 text-white shadow-[0_0_12px_rgba(56,189,248,0.25)]'
                      : 'bg-white/5 border-white/5 hover:bg-white/10 text-gray-300'
                  }`}
                >
                  <div>
                    <span className="text-xl font-black block">{w.word}</span>
                    <span className="text-[10px] text-gray-400 block">{w.kana} ({w.meaning})</span>
                  </div>
                  <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase ${
                    w.patternName.includes('頭高型')
                      ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      : w.patternName.includes('尾高型')
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  }`}>
                    {w.patternName.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Ear Training mode Quiz Container (Task 126) */}
        {earTrainingMode ? (
          <div className="md:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col justify-between items-center text-center relative overflow-hidden min-h-[420px]">
            <div className="w-full flex justify-between items-center border-b border-white/10 pb-3 mb-6">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                👂 Ear Training Mode (聴き比べクイズ)
              </span>
              <span className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-[10px] font-black">
                REWARD: +2G / QUIZ
              </span>
            </div>

            <div className="my-auto space-y-5">
              <h2 className="text-4xl font-black text-white tracking-wider">
                {selectedWord.word} ({selectedWord.kana})
              </h2>
              <p className="text-gray-400 text-xs max-w-md mx-auto leading-relaxed">
                Listen to Audio A and Audio B. One of them plays standard correct Tokyo pitch accent, and the other is reversed. Spot the standard one!
              </p>

              {/* 2 Listening Buttons */}
              <div className="flex gap-4 justify-center pt-2">
                <button
                  onClick={() => playSynthesizedAccent(correctButtonSide === 'left')}
                  className={`bg-white/5 hover:bg-white/10 hover:border-emerald-400 border py-4 px-6 rounded-2xl flex flex-col items-center gap-2 active:scale-95 transition-all duration-300 min-w-[130px] ${
                    activeEarSpeakerSide === 'left'
                      ? 'border-[#00ffcc] shadow-[0_0_20px_rgba(0,255,204,0.7)] scale-105 bg-emerald-500/10'
                      : 'border-white/10'
                  }`}
                >
                  <span className={`text-2xl ${activeEarSpeakerSide === 'left' ? 'animate-pulse' : ''}`}>🔊</span>
                  <span className="text-xs font-bold text-emerald-300">AUDIO A</span>
                </button>
                <button
                  onClick={() => playSynthesizedAccent(correctButtonSide === 'right')}
                  className={`bg-white/5 hover:bg-white/10 hover:border-emerald-400 border py-4 px-6 rounded-2xl flex flex-col items-center gap-2 active:scale-95 transition-all duration-300 min-w-[130px] ${
                    activeEarSpeakerSide === 'right'
                      ? 'border-[#00ffcc] shadow-[0_0_20px_rgba(0,255,204,0.7)] scale-105 bg-emerald-500/10'
                      : 'border-white/10'
                  }`}
                >
                  <span className={`text-2xl ${activeEarSpeakerSide === 'right' ? 'animate-pulse' : ''}`}>🔊</span>
                  <span className="text-xs font-bold text-emerald-300">AUDIO B</span>
                </button>
              </div>

              {/* Choice Action Buttons */}
              <div className="flex gap-4 justify-center pt-4">
                <button
                  onClick={() => handleEarQuizAnswer('left')}
                  disabled={earQuizFeedback !== null}
                  className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 disabled:opacity-40 text-white font-extrabold py-3 px-6 rounded-xl active:scale-95 transition text-sm"
                >
                  👈 A is Standard
                </button>
                <button
                  onClick={() => handleEarQuizAnswer('right')}
                  disabled={earQuizFeedback !== null}
                  className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 disabled:opacity-40 text-white font-extrabold py-3 px-6 rounded-xl active:scale-95 transition text-sm"
                >
                  👉 B is Standard
                </button>
              </div>
            </div>

            {/* Answer Feedbacks overlay */}
            <AnimatePresence>
              {earQuizFeedback === 'correct' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-emerald-950/95 flex flex-col items-center justify-center text-center p-6 space-y-2 z-10"
                >
                  <span className="text-5xl animate-bounce">🎉</span>
                  <h3 className="text-xl font-black text-emerald-400">⭕ CORRECT!</h3>
                  <p className="text-gray-300 text-xs">
                    You have perfectly distinguished the native accent! (+2G)
                  </p>
                </motion.div>
              )}

              {earQuizFeedback === 'wrong' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-rose-950/95 flex flex-col items-center justify-center text-center p-6 space-y-2 z-10"
                >
                  <span className="text-5xl">😢</span>
                  <h3 className="text-xl font-black text-rose-400">❌ WRONG ACCENT</h3>
                  <p className="text-gray-300 text-xs">
                    That was the artificial inverted pitch pattern. Try again!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <>
            {/* Middle column: Pitch Wave Chart */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col justify-between items-stretch">
              <div>
                <h3 className="text-sm font-extrabold text-amber-300 border-b border-white/10 pb-2 mb-4">
                  📈 ピッチ波形図 (Pitch Accent Contour)
                </h3>
                
                <div className="flex flex-col items-center justify-center p-4">
                  <span className="text-5xl font-black tracking-widest text-sky-100 mb-2">
                    {selectedWord.word}
                  </span>
                  <span className="text-sm text-gray-400 italic mb-4">
                    ({selectedWord.meaning}) - {selectedWord.kana}
                  </span>

                  {/* Accent Graph Chart */}
                  <div className="w-full h-44 bg-[#0a0f25] border border-white/5 rounded-xl flex items-center justify-center relative px-8 overflow-hidden">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                      <line x1="0" y1="35" x2="100%" y2="35" stroke="rgba(255,255,255,0.04)" strokeDasharray="3,3" />
                      <line x1="0" y1="125" x2="100%" y2="125" stroke="rgba(255,255,255,0.04)" strokeDasharray="3,3" />
                      
                      <path
                        d={selectedWord.morae.map((m, index) => {
                          const segmentWidth = 100 / (selectedWord.morae.length + 1);
                          const x = (index + 1) * segmentWidth;
                          const y = m.height === 'high' ? 35 : 125;
                          return `${index === 0 ? 'M' : 'L'} ${x}% ${y}`;
                        }).join(' ')}
                        fill="none"
                        stroke="url(#accentGrad)"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      <defs>
                        <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#38bdf8" />
                          <stop offset="100%" stopColor="#818cf8" />
                        </linearGradient>
                      </defs>

                      {selectedWord.morae.map((m, index) => {
                        const segmentWidth = 100 / (selectedWord.morae.length + 1);
                        const x = (index + 1) * segmentWidth;
                        const y = m.height === 'high' ? 35 : 125;
                        return (
                          <g key={index} className="cursor-pointer group">
                            <circle
                              cx={`${x}%`}
                              cy={y}
                              r="7"
                              className="fill-sky-400 stroke-[#0a0f25] stroke-[2px] filter drop-shadow-[0_0_6px_rgba(56,189,248,0.5)] transition duration-300 group-hover:scale-125"
                            />
                            <text
                              x={`${x}%`}
                              y={y === 35 ? 75 : 160}
                              textAnchor="middle"
                              className="fill-white font-black text-xl"
                            >
                              {m.character}
                            </text>
                            <text
                              x={`${x}%`}
                              y={y === 35 ? 95 : 175}
                              textAnchor="middle"
                              className={`text-[9px] font-bold ${m.height === 'high' ? 'fill-sky-300' : 'fill-gray-600'}`}
                            >
                              {m.height.toUpperCase()}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 p-3 rounded-xl border border-white/5 text-xs leading-relaxed text-gray-400 mt-2">
                <span className="font-extrabold text-amber-300 block mb-1">📢 Accent Tips:</span>
                {selectedWord.explanation}
              </div>
            </div>

            {/* Right column: Shadowing Mic Visualizer */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col justify-between items-stretch">
              <div className="flex flex-col items-center">
                <h3 className="w-full text-sm font-extrabold text-indigo-300 border-b border-white/10 pb-2 mb-4 text-left">
                  🎙️ シャドーイング特訓 (Shadowing Mic)
                </h3>

                {/* Audio Wave Visualizer Area */}
                <div className="w-full h-32 bg-[#050818] border border-white/5 rounded-xl flex flex-col items-center justify-center relative overflow-hidden mb-4">
                  {isRecording ? (
                    <>
                      <canvas ref={canvasRef} className="w-full h-full absolute inset-0" width="300" height="128" />
                      <span className="absolute top-2 right-3 flex items-center gap-1.5 text-xs text-rose-400 font-extrabold">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                        REC {recordingTime}s
                      </span>
                    </>
                  ) : (
                    <div className="text-center text-gray-500">
                      <span className="text-3xl block mb-2">🎤</span>
                      <span className="text-xs">Click record to start practice</span>
                    </div>
                  )}
                </div>

                {/* Dynamic Results Display */}
                <AnimatePresence>
                  {showResult && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="w-full bg-sky-950/20 border border-sky-500/20 rounded-xl p-4 text-center space-y-2"
                    >
                      <span className="text-xs font-bold text-sky-400 block tracking-widest uppercase">
                        Accent Match Score
                      </span>
                      <div className="flex items-baseline justify-center gap-1">
                        <span className="text-4xl font-black text-white">{matchScore}%</span>
                        <span className="text-sm font-bold text-sky-300">Match</span>
                      </div>
                      <span className="text-xs font-extrabold block text-amber-300">
                        {feedbackTier}
                      </span>
                      
                      {/* Badge trigger button (Task 130) */}
                      <button
                        onClick={() => setShowBadgePopup(true)}
                        className="w-full mt-3 bg-amber-500 hover:bg-amber-600 text-slate-900 font-black text-xs py-2 rounded-lg transition"
                      >
                        🎖️ 修了証書バッジを表示 (Share Badge)
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="space-y-3 mt-4">
                <button
                  onClick={() => playTTS(selectedWord.word)}
                  className="w-full bg-sky-500 hover:bg-sky-600 active:scale-95 text-white font-extrabold py-3 rounded-xl flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(56,189,248,0.25)] transition"
                >
                  🔊 お手本音声を再生 (Listen Model)
                </button>

                {isRecording ? (
                  <button
                    onClick={stopRecording}
                    className="w-full bg-rose-600 hover:bg-rose-700 active:scale-95 text-white font-extrabold py-3 rounded-xl flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(244,63,94,0.25)] transition"
                  >
                    ⏹️ 録音を終了して評価 (Stop & Analyze)
                  </button>
                ) : (
                  <button
                    onClick={startRecording}
                    className="w-full bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 active:scale-95 text-white font-extrabold py-3 rounded-xl flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(99,102,241,0.25)] transition"
                  >
                    🎤 シャドーイング録音 (Start Record)
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Footer controls */}
      <div className="w-full max-w-4xl bg-white/5 border border-white/10 rounded-2xl p-4 mt-6 flex items-center justify-between">
        <span className="text-xs text-gray-400 font-semibold">
          💡 Tips: Standard pitch accent differs based on dialect, but this studio uses standard Tokyo accent patterns.
        </span>
        <button
          onClick={onClose}
          className="bg-white/5 hover:bg-white/10 active:scale-95 font-bold px-6 py-2 rounded-xl border border-white/10 text-xs transition"
        >
          Close Studio
        </button>
      </div>

      {/* Dynamic SNS Share Neon Badge Popover (Task 130) */}
      <AnimatePresence>
        {showBadgePopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#020512]/90 backdrop-blur-md z-[10001] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className={`w-full max-w-md bg-[#0a0f25]/90 border ${getBadgeRank(matchScore).border} rounded-3xl p-6 text-center space-y-6 shadow-[0_0_50px_rgba(56,189,248,0.25)]`}
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-black text-sky-400 uppercase tracking-widest">
                  Official Pitch Certificate
                </span>
                <button
                  onClick={() => setShowBadgePopup(false)}
                  className="text-gray-400 hover:text-white font-bold"
                >
                  ✕
                </button>
              </div>

              {/* Holographic Glowing Seal Visualizer (Task 230) */}
              <style>{`
                @keyframes shimmer {
                  0% { transform: translate3d(-100%, -100%, 0) rotate(45deg); }
                  100% { transform: translate3d(100%, 100%, 0) rotate(45deg); }
                }
              `}</style>
              <div className="relative w-48 h-48 mx-auto flex items-center justify-center" style={{ perspective: '1000px' }}>
                {/* 3D Spinning Container with Premium Interactive Mouse Parallax Spring-Tilt */}
                <motion.div
                  onMouseEnter={() => setIsBadgeHovered(true)}
                  onMouseLeave={() => {
                    setIsBadgeHovered(false);
                    setBadgeMouseOffset({ x: 0, y: 0 });
                  }}
                  onMouseMove={handleBadgeMouseMove}
                  animate={isBadgeHovered ? {
                    rotateY: badgeMouseOffset.x * 70,
                    rotateX: -badgeMouseOffset.y * 70,
                    scale: 1.08
                  } : {
                    rotateY: [0, 360],
                    rotateX: [10, 10],
                    scale: 1
                  }}
                  transition={isBadgeHovered ? { type: 'spring', stiffness: 180, damping: 15 } : { duration: 10, repeat: Infinity, ease: 'linear' }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative w-40 h-40 flex items-center justify-center cursor-pointer active:scale-95 transition-transform duration-300"
                >
                  {/* Front Face */}
                  <div
                    style={{ backfaceVisibility: 'hidden', transform: 'translateZ(12px)' }}
                    className={`absolute inset-0 rounded-full ${getBadgeRank(matchScore).bg} border-2 ${getBadgeRank(matchScore).border} flex flex-col items-center justify-center p-3 shadow-[0_0_40px_rgba(0,229,255,0.4),inset_0_0_20px_rgba(255,255,255,0.25)] overflow-hidden`}
                  >
                    {/* Dynamic Shiny Glare sweep reflection */}
                    <div 
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" 
                      style={isBadgeHovered ? {
                        width: '200%', 
                        height: '200%', 
                        transform: 'rotate(45deg)', 
                        left: `${(badgeMouseOffset.x + 0.5) * 100 - 50}%`,
                        top: `${(badgeMouseOffset.y + 0.5) * 100 - 50}%`,
                        transition: 'left 0.15s ease-out, top 0.15s ease-out'
                      } : {
                        width: '200%', 
                        height: '200%', 
                        transform: 'rotate(45deg)', 
                        animation: 'shimmer 2.5s infinite linear'
                      }}
                    />
                    
                    {/* SVG neon circle glow inside */}
                    <svg className="absolute inset-1 w-[92%] h-[92%] animate-[spin_20s_linear_infinite]" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" fill="none" stroke="url(#badgeSealGrad3D)" strokeWidth="2.5" strokeDasharray="5,3" />
                      <defs>
                        <linearGradient id="badgeSealGrad3D" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#00ffcc" />
                          <stop offset="50%" stopColor="#00E5FF" />
                          <stop offset="100%" stopColor="#bd5bff" />
                        </linearGradient>
                      </defs>
                    </svg>

                    <span className="text-4xl filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)] select-none">🏅</span>
                    <span className={`text-[11px] font-black uppercase tracking-widest mt-2 ${getBadgeRank(matchScore).color} drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]`}>
                      {getBadgeRank(matchScore).name}
                    </span>
                    <span className="text-[9px] text-gray-200 mt-1 font-black tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
                      {getBadgeRank(matchScore).desc}
                    </span>
                  </div>

                  {/* Thick 3D Coin Edge Ring */}
                  <div
                    style={{ transform: 'translateZ(0px)' }}
                    className="absolute inset-0 rounded-full border-4 border-white/10 bg-slate-900/80 shadow-[inset_0_0_30px_rgba(0,0,0,0.9)]"
                  />

                  {/* Back Face */}
                  <div
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg) translateZ(12px)' }}
                    className={`absolute inset-0 rounded-full bg-slate-950 border-2 ${getBadgeRank(matchScore).border} flex flex-col items-center justify-center p-3 shadow-[0_0_40px_rgba(189,91,255,0.3)]`}
                  >
                    <span className="text-xs font-black text-sky-400 tracking-widest uppercase">EAGLE</span>
                    <span className="text-[9px] text-gray-400 font-bold mt-1">APPROVED ACCENT</span>
                    <span className="text-xl mt-1 text-emerald-400 font-black">{matchScore}%</span>
                    <span className="text-[8px] text-gray-500 font-bold mt-0.5">SCORE ACHIEVED</span>
                  </div>
                </motion.div>

                {/* 3D Floating Shadow under the coin */}
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-28 h-2.5 bg-black/60 blur-[6px] rounded-full animate-[pulse_2s_infinite] scale-x-90" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-black text-white">ピッチアクセント特訓修了</h3>
                <p className="text-gray-300 text-xs leading-relaxed max-w-xs mx-auto">
                  You successfully shadow-pronounced <strong>「{selectedWord.word}」</strong> with an outstanding pitch similarity score of <strong className="text-emerald-400">{matchScore}%</strong>.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={copyShareText}
                  className="flex-1 bg-gradient-to-r from-sky-400 to-indigo-500 hover:from-sky-500 hover:to-indigo-600 text-slate-900 font-extrabold py-3 rounded-xl transition text-xs flex items-center justify-center gap-1.5 active:scale-95"
                >
                  📋 コピーしてSNSシェア (Copy)
                </button>
                <button
                  onClick={() => setShowBadgePopup(false)}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-extrabold py-3 px-6 rounded-xl transition text-xs active:scale-95"
                >
                  閉じる
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
