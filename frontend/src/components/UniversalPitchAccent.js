import React, { useState, useEffect, useRef, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../contexts/AppContext';

// N5〜N1対応重要名詞50選アクセントミニ辞書データ (Task 127)
const PITCH_DICTIONARY = [
  { word: 'はし', kanji: '箸', level: 'N5', pattern: 'HL', type: 'Atamadaka', meaning: 'Chopsticks' },
  { word: 'はし', kanji: '橋', level: 'N5', pattern: 'LH', type: 'Odaka', meaning: 'Bridge' },
  { word: 'あめ', kanji: '雨', level: 'N5', pattern: 'HL', type: 'Atamadaka', meaning: 'Rain' },
  { word: 'あめ', kanji: '飴', level: 'N5', pattern: 'LH', type: 'Heiban', meaning: 'Candy' },
  { word: 'さくら', kanji: '桜', level: 'N5', pattern: 'LHH', type: 'Heiban', meaning: 'Cherry blossom' },
  { word: 'にほんご', kanji: '日本語', level: 'N5', pattern: 'LHHH', type: 'Heiban', meaning: 'Japanese' },
  { word: 'うち', kanji: '家', level: 'N5', pattern: 'LH', type: 'Heiban', meaning: 'House' },
  { word: 'こえ', kanji: '声', level: 'N5', pattern: 'HL', type: 'Atamadaka', meaning: 'Voice' },
  { word: 'ねこ', kanji: '猫', level: 'N5', pattern: 'HL', type: 'Atamadaka', meaning: 'Cat' },
  { word: 'いぬ', kanji: '犬', level: 'N5', pattern: 'LH', type: 'Odaka', meaning: 'Dog' },
  
  { word: 'れきし', kanji: '歴史', level: 'N4', pattern: 'LHH', type: 'Heiban', meaning: 'History' },
  { word: 'へいわ', kanji: '平和', level: 'N4', pattern: 'LHH', type: 'Heiban', meaning: 'Peace' },
  { word: 'きせつ', kanji: '季節', level: 'N4', pattern: 'HLL', type: 'Atamadaka', meaning: 'Season' },
  { word: 'つごう', kanji: '都合', level: 'N4', pattern: 'LHH', type: 'Heiban', meaning: 'Convenience' },
  { word: 'のうぎょう', kanji: '農業', level: 'N4', pattern: 'LHHHH', type: 'Heiban', meaning: 'Agriculture' },
  { word: 'かいがん', kanji: '海岸', level: 'N4', pattern: 'LHHH', type: 'Heiban', meaning: 'Coast' },
  { word: 'おにいさん', kanji: 'お兄さん', level: 'N4', pattern: 'LHLLL', type: 'Nakadaka', meaning: 'Older brother' },
  { word: 'かがく', kanji: '科学', level: 'N4', pattern: 'HLL', type: 'Atamadaka', meaning: 'Science' },
  { word: 'くうき', kanji: '空気', level: 'N4', pattern: 'HLL', type: 'Atamadaka', meaning: 'Air' },
  { word: 'けしき', kanji: '景色', level: 'N4', pattern: 'HLL', type: 'Atamadaka', meaning: 'Scenery' },

  { word: 'かんきょう', kanji: '環境', level: 'N3', pattern: 'LHHLL', type: 'Nakadaka', meaning: 'Environment' },
  { word: 'けいけん', kanji: '経験', level: 'N3', pattern: 'LHHH', type: 'Heiban', meaning: 'Experience' },
  { word: 'じゅんび', kanji: '準備', level: 'N3', pattern: 'LHHH', type: 'Heiban', meaning: 'Preparation' },
  { word: 'そうだん', kanji: '相談', level: 'N3', pattern: 'LHHH', type: 'Heiban', meaning: 'Consultation' },
  { word: 'れんしゅう', kanji: '練習', level: 'N3', pattern: 'LHHHH', type: 'Heiban', meaning: 'Practice' },
  { word: 'しぜん', kanji: '自然', level: 'N3', pattern: 'LHH', type: 'Heiban', meaning: 'Nature' },
  { word: 'かいぎ', kanji: '会議', level: 'N3', pattern: 'HLL', type: 'Atamadaka', meaning: 'Meeting' },
  { word: 'あいじょう', kanji: '愛情', level: 'N3', pattern: 'LHHHH', type: 'Heiban', meaning: 'Affection' },
  { word: 'きおく', kanji: '記憶', level: 'N3', pattern: 'LHH', type: 'Heiban', meaning: 'Memory' },
  { word: 'しゃかい', kanji: '社会', level: 'N3', pattern: 'HLL', type: 'Atamadaka', meaning: 'Society' },

  { word: 'けいざい', kanji: '経済', level: 'N2', pattern: 'HLLL', type: 'Atamadaka', meaning: 'Economy' },
  { word: 'ぎじゅつ', kanji: '技術', level: 'N2', pattern: 'HLLL', type: 'Atamadaka', meaning: 'Technology' },
  { word: 'じょうほう', kanji: '情報', level: 'N2', pattern: 'LHHH', type: 'Heiban', meaning: 'Information' },
  { word: 'へんか', kanji: '変化', level: 'N2', pattern: 'HLL', type: 'Atamadaka', meaning: 'Change' },
  { word: 'せいじ', kanji: '政治', level: 'N2', pattern: 'LHH', type: 'Heiban', meaning: 'Politics' },
  { word: 'どうりょく', kanji: '動力', level: 'N2', pattern: 'HLLL', type: 'Atamadaka', meaning: 'Power / Drive' },
  { word: 'かこ', kanji: '過去', level: 'N2', pattern: 'HL', type: 'Atamadaka', meaning: 'Past' },
  { word: 'みらい', kanji: '未来', level: 'N2', pattern: 'HLL', type: 'Atamadaka', meaning: 'Future' },
  { word: 'ちしき', kanji: '知識', level: 'N2', pattern: 'HLL', type: 'Atamadaka', meaning: 'Knowledge' },
  { word: 'いしき', kanji: '意識', level: 'N2', pattern: 'HLL', type: 'Atamadaka', meaning: 'Consciousness' },

  { word: 'えいきょう', kanji: '影響', level: 'N1', pattern: 'LHHHH', type: 'Heiban', meaning: 'Influence' },
  { word: 'じょうせい', kanji: '情勢', level: 'N1', pattern: 'LHHH', type: 'Heiban', meaning: 'Situation' },
  { word: 'かんてん', kanji: '観点', level: 'N1', pattern: 'LHHLL', type: 'Nakadaka', meaning: 'Point of view' },
  { word: 'たいしゃく', kanji: '貸借', level: 'N1', pattern: 'HLLL', type: 'Atamadaka', meaning: 'Loan / Debt' },
  { word: 'けっさく', kanji: '傑作', level: 'N1', pattern: 'LHHH', type: 'Heiban', meaning: 'Masterpiece' },
  { word: 'きげん', kanji: '起源', level: 'N1', pattern: 'LHH', type: 'Heiban', meaning: 'Origin' },
  { word: 'しよう', kanji: '仕様', level: 'N1', pattern: 'LHH', type: 'Heiban', meaning: 'Specification' },
  { word: 'じしゅ', kanji: '自主', level: 'N1', pattern: 'HLL', type: 'Atamadaka', meaning: 'Independence' },
  { word: 'はあく', kanji: '把握', level: 'N1', pattern: 'LHH', type: 'Heiban', meaning: 'Grasp / Understanding' },
  { word: 'よういん', kanji: '要因', level: 'N1', pattern: 'LHHH', type: 'Heiban', meaning: 'Factor' }
];

// 4大アクセント型判定ヘルパー (Task 124)
const getAccentType = (pat) => {
  if (!pat) return { name: '不明', code: 'Unknown', color: '#64748b', desc: 'パターンがありません。' };
  const len = pat.length;
  if (len === 0) return { name: '不明', code: 'Unknown', color: '#64748b', desc: 'パターンがありません。' };
  
  if (pat[0] === 'H') {
    return { 
      name: '頭高型 (Atamadaka)', 
      code: 'Atamadaka',
      color: '#f43f5e', 
      desc: '第1拍が最も高く、第2拍以降は低くなります。例：箸(はし)、雨(あめ)' 
    };
  }
  
  const hasDrop = pat.includes('H') && pat.slice(pat.indexOf('H')).includes('L');
  if (hasDrop) {
    return { 
      name: '中高型 (Nakadaka)', 
      code: 'Nakadaka',
      color: '#a855f7', 
      desc: '第1拍は低く、途中で高くなり、ふたたび低くなります。例：お兄さん(おにいさん)' 
    };
  }
  
  // Heiban
  return { 
    name: '平板型 (Heiban)', 
    code: 'Heiban',
    color: '#10b981', 
    desc: '第1拍が低く、第2拍以降が高くなり、そのまま助詞まで平らに続きます。例：日本語(にほんご)' 
  };
};

/**
 * Autocorrelation algorithm to calculate pitch frequency (F0) from time-domain signal.
 */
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

// 3D Projection math helper (Task 221, 222)
const project = (x, y, z, rotX, rotY, zoom, width, height) => {
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = x * cosY - z * sinY;
  const z1 = x * sinY + z * cosY;

  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;

  const distance = 3.0;
  const scale = (distance / (distance + z2)) * zoom * (width * 0.36);
  const sx = width / 2 + x1 * scale;
  const sy = height / 2 - y2 * scale;

  return { sx, sy, depth: z2 };
};

export default function UniversalPitchAccent({ kana: propKana, pattern: propPattern, inline = false, onClose, courseId = 'jlpt_n5' }) {
  const [kanaInput, setKanaInput] = useState(propKana || 'にほんご');
  const [pattern, setPattern] = useState(propPattern || 'LHHH');
  const [activeMoraIndex, setActiveMoraIndex] = useState(null);
  
  // Real-time Voice Pitch Shadowing State
  const [isRecording, setIsRecording] = useState(false);
  const [userPitches, setUserPitches] = useState([]); 
  const [shadowingScore, setShadowingScore] = useState(null);
  const [micAmplitude, setMicAmplitude] = useState(0); 
  const [recProgress, setRecProgress] = useState(0); 
  
  // リアルタイムスペクトラム波形用のFFTステート (Task 122)
  const [realtimeFFTData, setRealtimeFFTData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [dictFilterLevel, setDictFilterLevel] = useState('All');
  const [showTipsModal, setShowTipsModal] = useState(false);

  // 3D Canvas States (Task 222)
  const canvas3DRef = useRef(null);
  const [rotation, setRotation] = useState({ x: -0.2, y: 0.5 });
  const [zoom, setZoom] = useState(1.1);
  const [is3dMode, setIs3dMode] = useState(true);
  const dragStartRef = useRef(null);
  
  // Web Audio Synth & Analyzer Refs
  const audioCtxRef = useRef(null);
  const micStreamRef = useRef(null);
  const animationFrameId = useRef(null);
  const isRecordingRef = useRef(false);

  const { isXrMode } = useContext(AppContext);

  // Auto enable 3D mode inside XR Mode
  useEffect(() => {
    if (isXrMode) {
      setIs3dMode(true);
    }
  }, [isXrMode]);

  // Sync with props if provided
  useEffect(() => {
    if (propKana) setKanaInput(propKana);
    if (propPattern) setPattern(propPattern);
  }, [propKana, propPattern]);

  // Sync pattern length with kana length
  useEffect(() => {
    if (!propPattern && !inline) {
      const len = kanaInput.length;
      if (len > 0 && pattern.length !== len) {
        let defaultPat = 'L';
        for (let i = 1; i < len; i++) {
          defaultPat += 'H';
        }
        setPattern(defaultPat.slice(0, len));
      }
    }
  }, [kanaInput, propPattern, inline, pattern.length]);

  // Cleanup Web Audio on unmount
  useEffect(() => {
    return () => {
      isRecordingRef.current = false;
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
      if (micStreamRef.current) micStreamRef.current.getTracks().forEach(track => track.stop());
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') audioCtxRef.current.close();
    };
  }, []);

  const togglePitch = (index) => {
    if (inline || isRecording) return;
    const newPattern = pattern.split('');
    newPattern[index] = newPattern[index] === 'H' ? 'L' : 'H';
    setPattern(newPattern.join(''));
    setUserPitches([]);
    setShadowingScore(null);
  };

  // Play synthesized pitch accent audio using Web Audio oscillators!
  const playSynthesizedPitch = () => {
    try {
      if (!window.AudioContext && !window.webkitAudioContext) {
        alert('Web Audio API is not supported in this browser.');
        return;
      }

      if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const now = ctx.currentTime;
      const moraDuration = 0.35; 

      kanaInput.split('').forEach((char, index) => {
        const pitchLevel = pattern[index] === 'H' ? 290 : 220; 
        const startTime = now + index * moraDuration;
        
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(pitchLevel, startTime);
        
        if (index > 0) {
          const prevLevel = pattern[index - 1] === 'H' ? 290 : 220;
          osc.frequency.setValueAtTime(prevLevel, startTime - 0.05);
          osc.frequency.exponentialRampToValueAtTime(pitchLevel, startTime + 0.05);
        }

        gainNode.gain.setValueAtTime(0, startTime);
        gainNode.gain.linearRampToValueAtTime(0.3, startTime + 0.05); 
        gainNode.gain.setValueAtTime(0.3, startTime + moraDuration - 0.05);
        gainNode.gain.linearRampToValueAtTime(0, startTime + moraDuration); 

        osc.connect(gainNode);
        gainNode.connect(ctx.destination);

        setTimeout(() => {
          setActiveMoraIndex(index);
        }, index * moraDuration * 1000);

        osc.start(startTime);
        osc.stop(startTime + moraDuration);
      });

      setTimeout(() => {
        setActiveMoraIndex(null);
      }, kanaInput.length * moraDuration * 1000);

    } catch (e) {
      console.error('Web Audio Synth failed:', e);
    }
  };

  // Shadowing & Real-time Pitch Analysis Capture
  const startShadowing = async () => {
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

      setIsRecording(true);
      isRecordingRef.current = true;
      setUserPitches([]);
      setShadowingScore(null);
      setRecProgress(0);
      setRealtimeFFTData([]);

      const bufferLength = analyser.fftSize;
      const dataArray = new Float32Array(bufferLength);
      const fftArray = new Uint8Array(analyser.frequencyBinCount);
      const startTime = ctx.currentTime;
      const totalDuration = kanaInput.length * 0.35 + 0.6; 
      const samplesList = [];

      playSynthesizedPitch();

      const capturePitchLoop = () => {
        if (!isRecordingRef.current) return;
        
        analyser.getFloat32Array(dataArray);
        analyser.getByteFrequencyData(fftArray);

        const reducedFFT = [];
        const step = Math.floor(fftArray.length / 28);
        for (let i = 0; i < 28; i++) {
          reducedFFT.push(fftArray[i * step] || 0);
        }
        setRealtimeFFTData(reducedFFT);
        
        let totalAmp = 0;
        for (let i = 0; i < bufferLength; i++) {
          totalAmp += dataArray[i] * dataArray[i];
        }
        const amp = Math.min(2.0, Math.sqrt(totalAmp / bufferLength) * 12);
        setMicAmplitude(amp);

        const freq = autoCorrelate(dataArray, ctx.sampleRate);
        const elapsed = ctx.currentTime - startTime;
        const pctDone = (elapsed / totalDuration) * 100;
        setRecProgress(Math.min(100, pctDone));

        if (freq > 75 && freq < 450) {
          let y = 75 - ((freq - 220) / (290 - 220)) * 50;
          y = Math.max(10, Math.min(90, y)); 

          if (pctDone <= 100) {
            samplesList.push({ x: pctDone, y, hz: freq });
          }
        }

        if (elapsed < totalDuration) {
          animationFrameId.current = requestAnimationFrame(capturePitchLoop);
        } else {
          stopShadowingAction(samplesList, totalDuration);
        }
      };

      animationFrameId.current = requestAnimationFrame(capturePitchLoop);

    } catch (err) {
      console.error('Failed to trigger voice shadowing:', err);
      alert('Microphone access is required for interactive Pitch accent analysis.');
    }
  };

  const stopShadowingAction = (finalSamples = [], duration = 1.5) => {
    isRecordingRef.current = false;
    setIsRecording(false);
    setMicAmplitude(0);
    setRecProgress(100);

    if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    if (micStreamRef.current) micStreamRef.current.getTracks().forEach(t => t.stop());

    const listToSave = finalSamples.length > 0 ? finalSamples : userPitches;
    setUserPitches(listToSave);

    if (listToSave.length === 0) {
      setShadowingScore(0);
      return;
    }

    let matchCount = 0;
    const totalMorae = morae.length;

    for (let index = 0; index < totalMorae; index++) {
      const targetState = pattern[index]; 
      const startPct = (index / totalMorae) * 100;
      const endPct = ((index + 1) / totalMorae) * 100;

      const inWindow = listToSave.filter(s => s.x >= startPct && s.x < endPct);
      if (inWindow.length === 0) continue;

      const avgY = inWindow.reduce((sum, s) => sum + s.y, 0) / inWindow.length;
      const userState = avgY < 50 ? 'H' : 'L';

      if (userState === targetState) {
        matchCount++;
      }
    }

    const calculatedPct = Math.round((matchCount / totalMorae) * 100);
    setShadowingScore(Math.max(25, Math.min(100, calculatedPct)));
  };

  // Safe split for Japanese kana strings
  const morae = kanaInput.split('');
  const points = morae.map((char, index) => {
    const total = morae.length;
    const x = total > 1 ? 15 + (index * 70) / (total - 1) : 50; 
    const level = pattern[index] === 'H' ? 25 : 75; 
    return { x, y: level, char, index };
  });

  // Area fill gradient path (2D fallback)
  const getAreaPath = () => {
    if (points.length < 2) return '';
    let path = `M ${points[0].x} 100 L ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p1 = points[i];
      const p2 = points[i + 1];
      const cpX1 = p1.x + (p2.x - p1.x) / 2;
      const cpY1 = p1.y;
      const cpX2 = p1.x + (p2.x - p1.x) / 2;
      const cpY2 = p2.y;
      path += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${p2.x} ${p2.y}`;
    }
    path += ` L ${points[points.length - 1].x} 100 Z`;
    return path;
  };

  // Smooth Spline Accent Path (2D fallback)
  const getCurvePath = () => {
    if (points.length < 2) return '';
    let path = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p1 = points[i];
      const p2 = points[i + 1];
      const cpX1 = p1.x + (p2.x - p1.x) / 2;
      const cpY1 = p1.y;
      const cpX2 = p1.x + (p2.x - p1.x) / 2;
      const cpY2 = p2.y;
      path += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${p2.x} ${p2.y}`;
    }
    return path;
  };

  // User Pitch Path (2D fallback)
  const getUserCurvePath = () => {
    if (userPitches.length < 2) return '';
    const sorted = [...userPitches].sort((a, b) => a.x - b.x);
    let path = `M ${sorted[0].x} ${sorted[0].y}`;
    for (let i = 0; i < sorted.length - 1; i++) {
      const p1 = sorted[i];
      const p2 = sorted[i + 1];
      path += ` L ${p2.x} ${p2.y}`;
    }
    return path;
  };

  // 3D Interactive Canvas Event Handlers (Task 222 & 226)
  const handleCanvasMouseDown = (e) => {
    dragStartRef.current = { x: e.clientX, y: e.clientY, rotX: rotation.x, rotY: rotation.y };
  };

  const handleCanvasMouseMove = (e) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setRotation({
      x: dragStartRef.current.rotX + dy * 0.01,
      y: dragStartRef.current.rotY + dx * 0.01
    });
  };

  const handleCanvasMouseUp = () => {
    dragStartRef.current = null;
  };

  const handleCanvasWheel = (e) => {
    e.preventDefault();
    setZoom(prev => Math.max(0.5, Math.min(2.5, prev - e.deltaY * 0.001)));
  };

  const handleCanvasClick = (e) => {
    if (dragStartRef.current) {
      const dx = Math.abs(e.clientX - dragStartRef.current.x);
      const dy = Math.abs(e.clientY - dragStartRef.current.y);
      if (dx > 4 || dy > 4) return;
    }
    const rect = canvas3DRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const width = rect.width;
    const height = rect.height;

    const total = morae.length;
    let clickedNodeIdx = -1;
    for (let index = 0; index < total; index++) {
      const t = total > 1 ? index / (total - 1) : 0.5;
      const xVal = -1.1 + t * 2.2;
      const yVal = pattern[index] === 'H' ? 0.35 : -0.35;
      const zVal = 0.28 * Math.sin(t * Math.PI * 2);
      const { sx, sy } = project(xVal, yVal, zVal, rotation.x, rotation.y, zoom, width, height);
      
      const dist = Math.hypot(clickX - sx, clickY - sy);
      if (dist < 20) {
        clickedNodeIdx = index;
        break;
      }
    }

    if (clickedNodeIdx > -1) {
      togglePitch(clickedNodeIdx);
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gn = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.08);
        osc.connect(gn);
        gn.connect(ctx.destination);
        gn.gain.setValueAtTime(0.04, ctx.currentTime);
        gn.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
        osc.start();
        osc.stop(ctx.currentTime + 0.12);
      } catch(err) {}
    }
  };

  // 3D Canvas Render Effect Loop (Task 221 - 227)
  useEffect(() => {
    if (!is3dMode || !canvas3DRef.current) return;
    const canvas = canvas3DRef.current;
    const ctx = canvas.getContext('2d');
    let animId;

    const render3D = () => {
      const width = canvas.width;
      const height = canvas.height;
      
      ctx.clearRect(0, 0, width, height);
      
      // Draw grid bounding box guides
      ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
      ctx.lineWidth = 1;
      const boxX = 1.3;
      const boxY = 0.45;
      const boxZ = 0.45;
      const corners = [
        {x:-boxX, y:-boxY, z:-boxZ}, {x:boxX, y:-boxY, z:-boxZ},
        {x:boxX, y:boxY, z:-boxZ}, {x:-boxX, y:boxY, z:-boxZ},
        {x:-boxX, y:-boxY, z:boxZ}, {x:boxX, y:-boxY, z:boxZ},
        {x:boxX, y:boxY, z:boxZ}, {x:-boxX, y:boxY, z:boxZ}
      ];
      const projectedCorners = corners.map(c => project(c.x, c.y, c.z, rotation.x, rotation.y, zoom, width, height));
      
      const drawLine = (i, j) => {
        ctx.beginPath();
        ctx.moveTo(projectedCorners[i].sx, projectedCorners[i].sy);
        ctx.lineTo(projectedCorners[j].sx, projectedCorners[j].sy);
        ctx.stroke();
      };
      drawLine(0, 1); drawLine(1, 2); drawLine(2, 3); drawLine(3, 0);
      drawLine(4, 5); drawLine(5, 6); drawLine(6, 7); drawLine(7, 4);
      drawLine(0, 4); drawLine(1, 5); drawLine(2, 6); drawLine(3, 7);

      // Draw Accent Orb (Task 222 & 224 Spheroid morph)
      const patternType = getAccentType(pattern).code;
      const orbColor = getAccentType(pattern).color;
      ctx.strokeStyle = orbColor + "22";
      ctx.lineWidth = 1.5;
      const ringCount = 6;
      for (let r = 0; r < ringCount; r++) {
        ctx.beginPath();
        const lat = -Math.PI/2 + (Math.PI / (ringCount + 1)) * (r + 1);
        const latCos = Math.cos(lat);
        const latSin = Math.sin(lat);
        for (let th = 0; th <= 40; th++) {
          const theta = (th / 40) * Math.PI * 2;
          let radius = 0.58;
          if (patternType === 'Atamadaka') {
            radius *= 1.0 + 0.16 * Math.sin(theta * 6) * Math.cos(lat * 3);
          } else if (patternType === 'Nakadaka') {
            radius *= 1.0 + 0.12 * Math.cos(theta * 2);
          } else if (patternType === 'Odaka') {
            radius *= 1.0 + 0.15 * latSin;
          }
          const px = radius * Math.cos(theta) * latCos;
          const py = radius * latSin;
          const pz = radius * Math.sin(theta) * latCos;
          const { sx, sy } = project(px, py, pz, rotation.x, rotation.y, zoom, width, height);
          if (th === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }

      // Draw Lightning Spike Grids when score >= 80 (Task 223)
      if (shadowingScore && shadowingScore >= 80) {
        ctx.strokeStyle = "#00ffcc";
        ctx.lineWidth = 2;
        ctx.shadowColor = "#00ffcc";
        ctx.shadowBlur = 8;
        for (let l = 0; l < 2; l++) {
          ctx.beginPath();
          const startTheta = Math.random() * Math.PI * 2;
          const startLat = (Math.random() - 0.5) * Math.PI;
          for (let j = 0; j < 6; j++) {
            const r = 0.60 + Math.random() * 0.08;
            const theta = startTheta + (j / 6) * 0.8;
            const lat = startLat + (j / 6) * 0.8;
            const px = r * Math.cos(theta) * Math.cos(lat);
            const py = r * Math.sin(lat);
            const pz = r * Math.sin(theta) * Math.cos(lat);
            const { sx, sy } = project(px, py, pz, rotation.x, rotation.y, zoom, width, height);
            if (j === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          }
          ctx.stroke();
        }
        ctx.shadowBlur = 0;
      }

      // 3D stereoscopic sine-wave Accent line (Task 221)
      const total = morae.length;
      const linePoints = [];
      const stepCount = 45;
      for (let s = 0; s <= stepCount; s++) {
        const t = s / stepCount;
        const charIdx = t * (total - 1);
        const idx1 = Math.floor(charIdx);
        const idx2 = Math.min(total - 1, idx1 + 1);
        const ratio = charIdx - idx1;
        const xVal = -1.1 + t * 2.2;
        const y1 = pattern[idx1] === 'H' ? 0.35 : -0.35;
        const y2 = pattern[idx2] === 'H' ? 0.35 : -0.35;
        const yVal = y1 + (y2 - y1) * ratio;
        const zVal = 0.28 * Math.sin(t * Math.PI * 2);
        linePoints.push({ x: xVal, y: yVal, z: zVal });
      }
      ctx.beginPath();
      const grad = ctx.createLinearGradient(0, 0, width, 0);
      grad.addColorStop(0, "#00ff87");
      grad.addColorStop(0.5, "#00e5ff");
      grad.addColorStop(1, "#a855f7");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 4.5;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.shadowColor = "#00e5ff";
      ctx.shadowBlur = 8;
      for (let i = 0; i < linePoints.length; i++) {
        const { sx, sy } = project(linePoints[i].x, linePoints[i].y, linePoints[i].z, rotation.x, rotation.y, zoom, width, height);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Draw 3D Mora Nodes (Task 225)
      const nodeCoords = morae.map((char, index) => {
        const t = total > 1 ? index / (total - 1) : 0.5;
        const xVal = -1.1 + t * 2.2;
        const yVal = pattern[index] === 'H' ? 0.35 : -0.35;
        const zVal = 0.28 * Math.sin(t * Math.PI * 2);
        const { sx, sy, depth } = project(xVal, yVal, zVal, rotation.x, rotation.y, zoom, width, height);
        return { sx, sy, depth, char, index };
      });
      nodeCoords.sort((a, b) => b.depth - a.depth);
      nodeCoords.forEach((node) => {
        const isActive = activeMoraIndex === node.index;
        if (isActive) {
          ctx.beginPath();
          ctx.arc(node.sx, node.sy, 20, 0, Math.PI * 2);
          ctx.strokeStyle = "#22d3ee";
          ctx.lineWidth = 2.5;
          ctx.stroke();
        }
        
        ctx.beginPath();
        const rad = 14;
        ctx.arc(node.sx, node.sy, rad, 0, Math.PI * 2);
        const isHigh = pattern[node.index] === 'H';
        const nodeGrad = ctx.createRadialGradient(node.sx - rad*0.3, node.sy - rad*0.3, 1, node.sx, node.sy, rad);
        nodeGrad.addColorStop(0, isHigh ? "#a2ffd0" : "#a2f0ff");
        nodeGrad.addColorStop(0.4, isHigh ? "#34d399" : "#22d3ee");
        nodeGrad.addColorStop(1, isHigh ? "#10704c" : "#0d6a80");
        ctx.fillStyle = nodeGrad;
        ctx.strokeStyle = "#080c20";
        ctx.lineWidth = 3;
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 13px Outfit, Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(node.char, node.sx, node.sy);
      });

      // Seeking pulse spark line pulse (Task 227)
      if (activeMoraIndex !== null) {
        const activeNode = nodeCoords.find(n => n.index === activeMoraIndex);
        if (activeNode) {
          ctx.beginPath();
          ctx.arc(activeNode.sx, activeNode.sy, 18 + Math.sin(Date.now() * 0.015) * 3, 0, Math.PI * 2);
          ctx.strokeStyle = "#ffd700";
          ctx.lineWidth = 3;
          ctx.shadowColor = "#ffd700";
          ctx.shadowBlur = 12;
          ctx.stroke();
          ctx.shadowBlur = 0;
        }
      }

      animId = requestAnimationFrame(render3D);
    };

    render3D();
    return () => cancelAnimationFrame(animId);
  }, [is3dMode, rotation, zoom, pattern, activeMoraIndex, shadowingScore, morae.length]);

  // Inline VOCAB rendering (inline = true)
  if (inline) {
    return (
      <div 
        style={{ 
          minWidth: '110px',
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '8px',
          background: 'rgba(255, 255, 255, 0.03)',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.06)'
        }}
      >
        <div style={{ position: 'relative', width: '100%', height: '48px', overflow: 'hidden', marginBottom: '4px' }}>
          <svg style={{ width: '100%', height: '100%' }} viewBox="0 0 100 100" preserveAspectRatio="none">
            {points.length > 1 && (
              <path
                d={getCurvePath()}
                fill="none"
                stroke="url(#inlineAccentGrad)"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            )}
            <defs>
              <linearGradient id="inlineAccentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00FF87" />
                <stop offset="100%" stopColor="#00E5FF" />
              </linearGradient>
            </defs>
            {points.map((p) => (
              <circle
                key={p.index}
                cx={p.x}
                cy={p.y}
                r="4.5"
                fill="#00E5FF"
                stroke="#0a0f25"
                strokeWidth="1.5"
              />
            ))}
          </svg>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', padding: '0 4px' }}>
          {morae.map((char, index) => (
            <span
              key={index}
              style={{
                fontSize: '12px',
                fontWeight: '900',
                transition: 'all 0.2s',
                color: pattern[index] === 'H' ? '#00E5FF' : '#64748b'
              }}
            >
              {char}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 99999,
        background: 'radial-gradient(circle at top, #0d1527 0%, #030712 100%)',
        backdropFilter: 'blur(24px)',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: '32px 16px',
        color: '#ffffff',
        fontFamily: '"Outfit", "Inter", sans-serif',
        userSelect: 'none'
      }}
    >
      {/* Container */}
      <div 
        style={{
          width: '100%',
          maxWidth: '680px',
          background: 'rgba(255, 255, 255, 0.02)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '24px',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
          marginTop: '20px'
        }}
      >
        
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '16px', marginBottom: '24px' }}>
          <div>
            <span style={{
              background: 'rgba(16, 185, 129, 0.1)',
              color: '#34d399',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              fontSize: '11px',
              padding: '4px 12px',
              borderRadius: '20px',
              fontWeight: '800',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              {courseId === 'jlpt_n3' ? '⛩️ N3 Premium Academy' : courseId === 'jlpt_n4' ? '⛩️ N4 Premium Academy' : '⛩️ N5 Premium Academy'}
            </span>
            <h1 style={{
              fontSize: '22px',
              fontWeight: '900',
              background: 'linear-gradient(135deg, #34d399 0%, #22d3ee 50%, #818cf8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginTop: '8px',
              marginBottom: 0
            }}>
              Pitch Accent Lab (ピッチアクセント研究室)
            </h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {/* 3D Mode toggle switcher (Task 222) */}
            <button
              onClick={() => setIs3dMode(!is3dMode)}
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '8px',
                color: is3dMode ? '#00ffcc' : '#fff',
                padding: '4px 10px',
                fontSize: '11px',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.2s',
                marginRight: '8px'
              }}
              onMouseOver={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.08)'}
              onMouseOut={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.04)'}
            >
              {is3dMode ? '📊 2D表示' : '🌌 3D表示 (XR)'}
            </button>
            <button
              onClick={onClose}
              disabled={isRecording}
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                color: '#ffffff',
                cursor: isRecording ? 'not-allowed' : 'pointer',
                opacity: isRecording ? 0.4 : 1,
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '900',
                fontSize: '14px',
                transition: 'all 0.2s',
              }}
            >
              ✕
            </button>
          </div>
        </div>

        {/* Dynamic Pitch Accent Line Visualizer Card */}
        <div style={{
          background: '#0a0f24',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '16px',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          position: 'relative',
          overflow: 'hidden',
          marginBottom: '24px'
        }}>
          <div style={{ position: 'absolute', top: '8px', right: '12px', fontSize: '9px', color: '#64748b', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', zIndex: 10 }}>
            {is3dMode ? 'Live WebGL-3D Spatial Contours' : 'Vector 2D Wave Overlay Model'}
          </div>

          {/* Glassmorphic border gradient frame (Task 229) */}
          <div style={{ 
            width: '100%', 
            height: '240px', 
            position: 'relative', 
            marginBottom: '16px',
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.01) 100%)',
            border: is3dMode ? '2px solid rgba(0, 255, 204, 0.25)' : '1px solid rgba(255, 255, 255, 0.06)',
            boxShadow: is3dMode ? '0 0 25px rgba(0, 255, 204, 0.15), inset 0 0 15px rgba(255, 255, 255, 0.05)' : 'none',
            borderRadius: '20px',
            overflow: 'hidden',
            transition: 'all 0.4s ease'
          }}>
            {is3dMode ? (
              <canvas
                ref={canvas3DRef}
                width={630}
                height={240}
                onMouseDown={handleCanvasMouseDown}
                onMouseMove={handleCanvasMouseMove}
                onMouseUp={handleCanvasMouseUp}
                onMouseLeave={handleCanvasMouseUp}
                onClick={handleCanvasClick}
                onWheel={handleCanvasWheel}
                style={{
                  width: '100%',
                  height: '100%',
                  cursor: 'grab',
                  background: 'radial-gradient(circle at center, #070b16 0%, #03050b 100%)'
                }}
              />
            ) : (
              <svg style={{ width: '100%', height: '100%' }} viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Grid guide lines */}
                <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(255,255,255,0.06)" strokeDasharray="5,5" />
                <line x1="0" y1="25" x2="100" y2="25" stroke="rgba(255,255,255,0.02)" strokeDasharray="3,3" />
                <line x1="0" y1="75" x2="100" y2="75" stroke="rgba(255,255,255,0.02)" strokeDasharray="3,3" />
                
                {/* なだらかな山脈エリア (Task 121) */}
                {points.length > 1 && (
                  <motion.path
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.15 }}
                    transition={{ duration: 0.8 }}
                    d={getAreaPath()}
                    fill="url(#labAccentAreaGrad)"
                  />
                )}

                {/* Smooth Spline Accent Path (Native Model) */}
                {points.length > 1 && (
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    d={getCurvePath()}
                    fill="none"
                    stroke="url(#labAccentGrad)"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    style={{ opacity: 0.8 }}
                  />
                )}

                {/* User Voice Pitch Curve */}
                {userPitches.length > 1 && !isRecording && (
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.6, ease: 'easeInOut' }}
                    d={getUserCurvePath()}
                    fill="none"
                    stroke="#FF6B4B"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="4,4"
                    style={{ filter: 'drop-shadow(0 0 5px rgba(255,107,75,0.8))' }}
                  />
                )}

                {/* Gradient definitions */}
                <defs>
                  <linearGradient id="labAccentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00FF87" />
                    <stop offset="50%" stopColor="#00E5FF" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                  <linearGradient id="labAccentAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#0a0f24" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Native Model Interaction Nodes */}
                {points.map((p) => {
                  const isActive = activeMoraIndex === p.index;
                  return (
                    <g key={p.index} onClick={() => togglePitch(p.index)} style={{ cursor: 'pointer' }}>
                      {isActive && (
                        <circle
                          cx={p.x}
                          cy={p.y}
                          r="12"
                          fill="none"
                          stroke="#22d3ee"
                          strokeWidth="1.5"
                          style={{ opacity: 0.8 }}
                        />
                      )}
                      
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r="8.5"
                        fill={p.y === 25 ? '#34d399' : '#22d3ee'}
                        stroke="#0b0f24"
                        strokeWidth="3.5"
                        style={{
                          filter: p.y === 25 
                            ? 'drop-shadow(0 0 8px rgba(52,211,153,0.7))'
                            : 'drop-shadow(0 0 8px rgba(34,211,238,0.7))',
                          transition: 'all 0.3s'
                        }}
                      />
                    </g>
                  );
                })}

                {/* User Voice Raw Pitch Sample Points */}
                {userPitches.map((p, idx) => (
                  <circle
                    key={idx}
                    cx={p.x}
                    cy={p.y}
                    r="2.5"
                    fill="#FF6B4B"
                    style={{ opacity: 0.9 }}
                  />
                ))}

                {/* 手動ストレスポイントエディタ透明タップエリア (Task 123) */}
                {points.map((p) => (
                  <g key={`hit_${p.index}`} onClick={() => togglePitch(p.index)}>
                    <rect x={p.x - 7} y={15} width={14} height={20} fill="transparent" style={{ cursor: 'pointer' }} />
                    <rect x={p.x - 7} y={65} width={14} height={20} fill="transparent" style={{ cursor: 'pointer' }} />
                  </g>
                ))}
              </svg>
            )}
          </div>

          {/* Characters Container (Flex Row) */}
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', padding: '0 12px', marginBottom: '8px', marginTop: '16px' }}>
            {morae.map((char, index) => {
              const isActive = activeMoraIndex === index;
              return (
                <div
                  key={index}
                  onClick={() => togglePitch(index)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    cursor: 'pointer',
                    padding: '8px',
                    borderRadius: '12px',
                    width: '60px',
                    background: isActive ? 'rgba(34, 211, 238, 0.15)' : 'transparent',
                    border: isActive ? '1px solid rgba(34, 211, 238, 0.4)' : '1px solid transparent',
                    transform: isActive ? 'scale(1.08)' : 'scale(1)',
                    boxShadow: isActive ? '0 8px 16px rgba(0,0,0,0.3)' : 'none',
                    transition: 'all 0.3s'
                  }}
                >
                  <span style={{
                    fontSize: '24px',
                    fontWeight: '900',
                    color: isActive ? '#22d3ee' : pattern[index] === 'H' ? '#34d399' : '#94a3b8'
                  }}>
                    {char}
                  </span>
                  {/* Stress Point Indicators [H] and [L] (Task 123) */}
                  <div style={{
                    fontSize: '8px',
                    fontWeight: '900',
                    padding: '2px 4px',
                    borderRadius: '4px',
                    marginTop: '4px',
                    background: pattern[index] === 'H' ? 'rgba(52,211,153,0.15)' : 'rgba(34,211,238,0.15)',
                    color: pattern[index] === 'H' ? '#34d399' : '#22d3ee',
                    border: `1px solid ${pattern[index] === 'H' ? '#34d39944' : '#22d3ee44'}`
                  }}>
                    {pattern[index] === 'H' ? 'HIGH ⬆️' : 'LOW ⬇️'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Accent Type Color Code Card (Task 124) */}
        {pattern && (
          <div style={{
            background: `linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)`,
            borderLeft: `5px solid ${getAccentType(pattern).color}`,
            borderTop: '1px solid rgba(255,255,255,0.06)',
            borderRight: '1px solid rgba(255,255,255,0.06)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '24px',
            textAlign: 'left',
            boxShadow: '0 8px 16px rgba(0,0,0,0.15)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
              <span style={{
                fontSize: '11px',
                fontWeight: '900',
                padding: '3px 8px',
                borderRadius: '10px',
                background: `${getAccentType(pattern).color}22`,
                color: getAccentType(pattern).color,
                border: `1px solid ${getAccentType(pattern).color}44`
              }}>
                {getAccentType(pattern).code}
              </span>
              <span style={{ fontSize: '15px', fontWeight: '900', color: '#fff' }}>
                {getAccentType(pattern).name}
              </span>
            </div>
            <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0, lineHeight: '1.5' }}>
              {getAccentType(pattern).desc}
            </p>
          </div>
        )}

        {/* Dynamic Voice Recording Wave Visualizer Panel */}
        <AnimatePresence>
          {isRecording && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              style={{
                background: 'rgba(34, 211, 238, 0.04)',
                border: '1px solid rgba(34, 211, 238, 0.15)',
                borderRadius: '16px',
                padding: '16px',
                marginBottom: '24px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
              }}
            >
              <span style={{ color: '#22d3ee', fontWeight: '800', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                🎙️ Analyzing Live Frequency Spectrum (自己相関 & FFT解析)
              </span>
              
              {/* FFT 28-Bar Spectrum Dynamic Visualizer (Task 122) */}
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: '3px', height: '50px', width: '100%', padding: '4px 0', background: 'rgba(0,0,0,0.2)', borderRadius: '12px' }}>
                {realtimeFFTData.map((val, i) => {
                  const barHeight = Math.max(4, (val / 255) * 42);
                  return (
                    <div
                      key={i}
                      style={{
                        width: '6px',
                        height: `${barHeight}px`,
                        borderRadius: '3px 3px 0 0',
                        background: `linear-gradient(to top, #00FF87 0%, hsl(${i * 12}, 85%, 55%) 100%)`,
                        transition: 'height 0.05s ease'
                      }}
                    />
                  );
                })}
              </div>

              {/* Progress Bar */}
              <div style={{ width: '100%', background: 'rgba(255, 255, 255, 0.05)', height: '6px', borderRadius: '20px', overflow: 'hidden', marginTop: '12px' }}>
                <div 
                  style={{
                    background: '#22d3ee',
                    height: '100%',
                    width: `${recProgress}%`,
                    transition: 'width 0.075s linear'
                  }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Premium Shadowing Score Panel */}
        <AnimatePresence>
          {shadowingScore !== null && !isRecording && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{
                borderRadius: '16px',
                padding: '20px',
                marginBottom: '24px',
                display: 'flex',
                alignItems: 'center',
                boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
                background: shadowingScore >= 80 ? 'rgba(16, 185, 129, 0.08)' : 'rgba(245, 158, 11, 0.08)',
                border: shadowingScore >= 80 ? '1px solid rgba(16, 185, 129, 0.2)' : '1px solid rgba(245, 158, 11, 0.2)',
                color: shadowingScore >= 80 ? '#34d399' : '#fbbf24',
                justifyContent: 'space-between',
                width: '100%'
              }}
            >
              <div style={{ textAlign: 'left' }}>
                <h4 style={{ fontSize: '13px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 4px 0' }}>
                  {shadowingScore >= 80 ? '👑 Excellent Pitch Accuracy!' : '🌱 Getting Closer!'}
                </h4>
                <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0, lineHeight: 1.4 }}>
                  {shadowingScore >= 80 
                    ? 'Your pitch contour matches native speakers almost perfectly.'
                    : 'Try to align your voice rise and fall closer to the neon model line.'}
                </p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '80px' }}>
                <span style={{ fontSize: '32px', fontWeight: '900', color: shadowingScore >= 80 ? '#34d399' : '#fbbf24' }}>{shadowingScore}%</span>
                <span style={{ fontSize: '9px', fontWeight: '800', textTransform: 'uppercase', color: '#64748b' }}>Match Score</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Searchable Accent Mini-Dictionary Panel (Task 127) */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid rgba(255, 255, 255, 0.06)',
          borderRadius: '16px',
          padding: '16px',
          marginBottom: '24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          gap: '12px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '11px', fontWeight: '900', color: '#22d3ee', textTransform: 'uppercase', letterSpacing: '0.5px', textAlign: 'left' }}>
              📚 ACCENT MINI-DICTIONARY (50品選アクセント辞書)
            </span>
            <button
              onClick={() => setShowTipsModal(true)}
              style={{
                background: 'rgba(34, 211, 238, 0.1)',
                border: '1px solid rgba(34, 211, 238, 0.3)',
                borderRadius: '8px',
                color: '#22d3ee',
                padding: '4px 10px',
                fontSize: '11px',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => e.target.style.background = 'rgba(34, 211, 238, 0.2)'}
              onMouseOut={(e) => e.target.style.background = 'rgba(34, 211, 238, 0.1)'}
            >
              💡 特殊発音解説 (Tips)
            </button>
          </div>
          
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              placeholder="🔍 単語や意味で検索..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                flex: 1,
                background: '#0a0f24',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '8px',
                padding: '8px 12px',
                fontSize: '13px',
                color: '#fff',
                outline: 'none'
              }}
            />
            <select
              value={dictFilterLevel}
              onChange={(e) => setDictFilterLevel(e.target.value)}
              style={{
                background: '#0a0f24',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '8px',
                padding: '8px',
                fontSize: '13px',
                color: '#fff',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="All">All Levels</option>
              <option value="N5">N5</option>
              <option value="N4">N4</option>
              <option value="N3">N3</option>
              <option value="N2">N2</option>
              <option value="N1">N1</option>
            </select>
          </div>

          {/* Dictionary Grid List */}
          <div style={{
            display: 'flex',
            gap: '8px',
            overflowX: 'auto',
            paddingBottom: '6px',
            maxHeight: '120px',
            flexWrap: 'wrap'
          }}>
            {PITCH_DICTIONARY.filter(item => {
              const matchesSearch = item.word.includes(searchQuery) || 
                                    item.kanji.includes(searchQuery) || 
                                    item.meaning.toLowerCase().includes(searchQuery.toLowerCase());
              const matchesLevel = dictFilterLevel === 'All' || item.level === dictFilterLevel;
              return matchesSearch && matchesLevel;
            }).slice(0, 15).map(item => (
              <button
                key={`${item.word}_${item.kanji}_${item.level}`}
                onClick={() => {
                  setKanaInput(item.word);
                  setPattern(item.pattern);
                  setUserPitches([]);
                  setShadowingScore(null);
                }}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '10px',
                  padding: '6px 12px',
                  color: '#fff',
                  cursor: 'pointer',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2px',
                  transition: 'all 0.2s',
                  fontSize: '12px'
                }}
                onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
                onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <strong style={{ fontSize: '13px', color: '#34d399' }}>{item.kanji}</strong>
                  <span style={{ fontSize: '9px', color: 'rgba(255,255,255,0.4)', fontWeight: 'bold' }}>{item.level}</span>
                </div>
                <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)' }}>{item.word} - {item.meaning}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Input & Controllers Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: '16px', padding: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '11px', fontWeight: '800', color: '#34d399', textTransform: 'uppercase', letterSpacing: '1px', textAlign: 'left' }}>
              1. Type Japanese Hiragana Word
            </label>
            <input
              type="text"
              value={kanaInput}
              disabled={isRecording}
              onChange={(e) => {
                const val = e.target.value.replace(/[^ぁ-んァ-ンー]/g, '');
                setKanaInput(val);
                setUserPitches([]);
                setShadowingScore(null);
              }}
              placeholder="e.g. さくら, にほんご..."
              maxLength={8}
              style={{
                background: '#0a0f24',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '12px 16px',
                fontSize: '18px',
                fontWeight: '900',
                color: '#a7f3d0',
                outline: 'none',
                transition: 'all 0.3s',
                opacity: isRecording ? 0.5 : 1
              }}
            />
          </div>

          <div style={{ fontSize: '11px', color: '#94a3b8', background: 'rgba(255, 255, 255, 0.01)', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)', lineHeight: 1.6, textAlign: 'left' }}>
            <span style={{ fontWeight: '800', color: '#34d399', display: 'block', marginBottom: '4px' }}>💡 Sandbox & Shadowing Controls:</span>
            {is3dMode ? '- Left click and drag to ROTATE the 3D visual field.' : '- Tap accent nodes or text boxes to invert the pitch levels.'}
            <br />
            {is3dMode ? '- Scroll/pinch to ZOOM the camera.' : '- Click 🎤 Voice Shadowing to overlay your voice.'}
            <br />
            - Click/tap **3D Mora Nodes** directly inside the space to toggle their pitch levels!
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px', paddingTop: '8px' }}>
            <button
              onClick={playSynthesizedPitch}
              disabled={isRecording || !kanaInput}
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                color: '#ffffff',
                fontWeight: 'bold',
                padding: '12px',
                borderRadius: '12px',
                cursor: (isRecording || !kanaInput) ? 'not-allowed' : 'pointer',
                opacity: (isRecording || !kanaInput) ? 0.4 : 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all 0.2s',
                fontSize: '13px'
              }}
              onMouseOver={(e) => { if(!isRecording && kanaInput) e.target.style.background = 'rgba(255, 255, 255, 0.08)'; }}
              onMouseOut={(e) => { if(!isRecording && kanaInput) e.target.style.background = 'rgba(255, 255, 255, 0.04)'; }}
            >
              🔊 Model Audio
            </button>

            <button
              onClick={startShadowing}
              disabled={isRecording || !kanaInput}
              style={{
                background: 'linear-gradient(135deg, #ef4444 0%, #f97316 100%)',
                border: 'none',
                color: '#ffffff',
                fontWeight: '900',
                padding: '12px',
                borderRadius: '12px',
                cursor: (isRecording || !kanaInput) ? 'not-allowed' : 'pointer',
                opacity: (isRecording || !kanaInput) ? 0.4 : 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all 0.2s',
                boxShadow: '0 4px 12px rgba(239, 68, 68, 0.25)',
                fontSize: '13px'
              }}
            >
              🎤 Voice Shadowing
            </button>

            <button
              onClick={() => {
                const presets = courseId === 'jlpt_n3'
                  ? [
                      { kana: 'かんきょう', pattern: 'LHHLL' },
                      { kana: 'けいけん', pattern: 'LHHH' },
                      { kana: 'じゅんび', pattern: 'LHHH' },
                      { kana: 'そうだん', pattern: 'LHHH' },
                      { kana: 'れんしゅう', pattern: 'LHHHH' },
                      { kana: 'しぜん', pattern: 'LHH' },
                      { kana: 'かいぎ', pattern: 'HLL' }
                    ]
                  : courseId === 'jlpt_n4'
                  ? [
                      { kana: 'れきし', pattern: 'LHH' },
                      { kana: 'へいわ', pattern: 'LHH' },
                      { kana: 'きせつ', pattern: 'HLL' },
                      { kana: 'つごう', pattern: 'LHH' },
                      { kana: 'のうぎょう', pattern: 'LHHHH' },
                      { kana: 'かいがん', pattern: 'LHHH' },
                      { kana: 'おにいさん', pattern: 'LHLLL' }
                    ]
                  : [
                      { kana: 'はし', pattern: 'HL' },
                      { kana: 'はし', pattern: 'LH' },
                      { kana: 'あめ', pattern: 'HL' },
                      { kana: 'あめ', pattern: 'LH' },
                      { kana: 'さくら', pattern: 'LHH' },
                      { kana: 'にほんご', pattern: 'LHHH' }
                    ];
                const next = presets[Math.floor(Math.random() * presets.length)];
                setKanaInput(next.kana);
                setPattern(next.pattern);
                setUserPitches([]);
                setShadowingScore(null);
              }}
              disabled={isRecording}
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                color: '#ffffff',
                fontWeight: 'bold',
                padding: '12px',
                borderRadius: '12px',
                cursor: isRecording ? 'not-allowed' : 'pointer',
                opacity: isRecording ? 0.4 : 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all 0.2s',
                fontSize: '13px'
              }}
              onMouseOver={(e) => { if(!isRecording) e.target.style.background = 'rgba(255, 255, 255, 0.08)'; }}
              onMouseOut={(e) => { if(!isRecording) e.target.style.background = 'rgba(255, 255, 255, 0.04)'; }}
            >
              🎲 Random Preset
            </button>
          </div>
        </div>

        {/* Dialect / Lesson Info Block */}
        <div style={{
          background: 'rgba(16, 185, 129, 0.02)',
          border: '1px solid rgba(16, 185, 129, 0.08)',
          borderRadius: '16px',
          padding: '16px',
          marginTop: '24px',
          textAlign: 'left'
        }}>
          <h4 style={{ fontSize: '12px', fontWeight: '900', color: '#34d399', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 6px 0', display: 'flex', alignItems: 'center', gap: '6px' }}>
            🎓 Tokyo Dialect Pitch Accent Rule
          </h4>
          <p style={{ fontSize: '11px', color: '#64748b', margin: 0, lineHeight: 1.6 }}>
            Standard Tokyo Japanese follows strict accent rules: 
            (1) The 1st and 2nd morae must ALWAYS have opposite pitch levels (L-H or H-L). 
            (2) There is at most one pitch drop (peak) per word. Once the pitch drops to LOW, it can NEVER rise back to HIGH within the same word.
          </p>
        </div>

        <button
          onClick={onClose}
          disabled={isRecording}
          style={{
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            color: '#ffffff',
            cursor: isRecording ? 'not-allowed' : 'pointer',
            opacity: isRecording ? 0.4 : 1,
            padding: '14px',
            borderRadius: '12px',
            fontWeight: 'bold',
            fontSize: '12px',
            marginTop: '24px',
            transition: 'all 0.2s',
          }}
          onMouseOver={(e) => { if(!isRecording) e.target.style.background = 'rgba(255, 255, 255, 0.06)'; }}
          onMouseOut={(e) => { if(!isRecording) e.target.style.background = 'rgba(255, 255, 255, 0.03)'; }}
        >
          Close Lab Studio
        </button>

        {/* Pronunciation Special Tips Glassmorphic Modal (Task 129) */}
        <AnimatePresence>
          {showTipsModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                position: 'fixed',
                top: 0, left: 0, right: 0, bottom: 0,
                zIndex: 999999,
                background: 'rgba(3, 7, 18, 0.85)',
                backdropFilter: 'blur(16px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px'
              }}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                style={{
                  width: '100%',
                  maxWidth: '520px',
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '24px',
                  padding: '30px',
                  color: '#fff',
                  boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
                  textAlign: 'left'
                }}
              >
                <h3 style={{ fontSize: '20px', fontWeight: '900', margin: '0 0 16px 0', color: '#22d3ee', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  🔊 特殊な日本語発音のコツ
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxHeight: '360px', overflowY: 'auto', paddingRight: '8px' }}>
                  <div>
                    <h4 style={{ color: '#00ff87', fontSize: '14px', fontWeight: 'bold', margin: '0 0 6px 0' }}>
                      1. 母音の無声化 (Vowel Devoicing)
                    </h4>
                    <p style={{ fontSize: '12px', color: '#cbd5e1', lineHeight: '1.6', margin: 0 }}>
                      「し・す・き・く・ち・つ」などの音が、無声音（か・さ・た・は・ぱ行の音）の前に来るとき、または文の最後に来るときに、母音の「i」や「u」の音が脱落して息だけの音になります。<br />
                      <strong>例：</strong>「すき」は「s(u)ki」、「した」は「sh(i)ta」のように発音します。
                    </p>
                  </div>

                  <div>
                    <h4 style={{ color: '#00ff87', fontSize: '14px', fontWeight: 'bold', margin: '0 0 6px 0' }}>
                      2. 鼻濁音 (Nasal G-sound)
                    </h4>
                    <p style={{ fontSize: '12px', color: '#cbd5e1', lineHeight: '1.6', margin: 0 }}>
                      単語の途中や最後、あるいは助詞の「が」などにおいて、「が行」の音が鼻に抜ける「か゚・き゚・く゚・け゚・こ゚ (ng)」の音（鼻濁音）に変化します。美しく滑らかな標準語のひびきを作るための重要な要素です。<br />
                      <strong>例：</strong>「えいが」は「ei-nga」のように鼻から抜いて発音します。
                    </p>
                  </div>

                  <div>
                    <h4 style={{ color: '#00ff87', fontSize: '14px', fontWeight: 'bold', margin: '0 0 6px 0' }}>
                      3. 促音(っ)と撥音(ん)の長さ
                    </h4>
                    <p style={{ fontSize: '12px', color: '#cbd5e1', lineHeight: '1.6', margin: 0 }}>
                      詰まる音の「っ」や、はねる音の「ん」も、通常の平仮名1文字（1拍・1モーラ）とまったく同じ時間的長さ（約0.3秒）を持っています。ピッチアクセントの波形でも、これらの音の拍を意識してスペースを空けることが大切です。
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setShowTipsModal(false)}
                  style={{
                    width: '100%',
                    background: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    color: '#fff',
                    padding: '12px',
                    borderRadius: '12px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    marginTop: '24px',
                    transition: 'all 0.2s'
                  }}
                  onMouseOver={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.15)'}
                  onMouseOut={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.08)'}
                >
                  了解しました
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
}
