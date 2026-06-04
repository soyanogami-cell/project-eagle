import React, { useState, useEffect, useRef, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';
import { hiragana_basic } from '../data/courses/kana/hiragana_basic';
import { katakana_basic } from '../data/courses/kana/katakana_basic';
import KanaStrokeView from './KanaStrokeView';

// 50音図を綺麗にレンダリングするためのレイアウトマップ
// あ行〜わ行の順に、グリッドを整列させるための配置データ
const FIFTY_SOUNDS_LAYOUT = [
  { rowName: 'あ行', chars: ['あ', 'い', 'う', 'え', 'お', 'ア', 'イ', 'ウ', 'エ', 'オ'] },
  { rowName: 'か行', chars: ['か', 'き', 'く', 'け', 'こ', 'カ', 'キ', 'ク', 'ケ', 'コ'] },
  { rowName: 'さ行', chars: ['さ', 'し', 'す', 'せ', 'そ', 'サ', 'シ', 'ス', 'セ', 'ソ'] },
  { rowName: 'た行', chars: ['た', 'ち', 'つ', 'て', 'と', 'タ', 'チ', 'ツ', 'テ', 'ト'] },
  { rowName: 'な行', chars: ['な', 'に', 'ぬ', 'ね', 'の', 'ナ', 'ニ', 'ヌ', 'ネ', 'ノ'] },
  { rowName: 'は行', chars: ['は', 'ひ', 'ふ', 'へ', 'ほ', 'ハ', 'ヒ', 'フ', 'ヘ', 'ホ'] },
  { rowName: 'ま行', chars: ['ま', 'み', 'む', 'め', 'も', 'マ', 'ミ', 'ム', 'メ', 'モ'] },
  { rowName: 'や行', chars: ['や', null, 'ゆ', null, 'よ', 'ヤ', null, 'ユ', null, 'ヨ'] },
  { rowName: 'ら行', chars: ['ら', 'り', 'る', 'れ', 'ろ', 'ラ', 'リ', 'ル', 'レ', 'ロ'] },
  { rowName: 'わ行', chars: ['わ', null, 'を', null, 'ん', 'ワ', null, 'ヲ', null, 'ン'] }
];

// 単語練習モード用の語彙プリセットリスト
const WORD_PRACTICE_LIST = [
  { word: 'さくら', romaji: 'sakura', translation: 'Cherry Blossom', type: 'hiragana' },
  { word: 'すし', romaji: 'sushi', translation: 'Sushi', type: 'hiragana' },
  { word: 'てんぷら', romaji: 'tenpura', translation: 'Tempura', type: 'hiragana' },
  { word: 'ねこ', romaji: 'neko', translation: 'Cat', type: 'hiragana' },
  { word: 'いぬ', romaji: 'inu', translation: 'Dog', type: 'hiragana' },
  { word: 'ともだち', romaji: 'tomodachi', translation: 'Friend', type: 'hiragana' },
  { word: 'ありがとう', romaji: 'arigatou', translation: 'Thank you', type: 'hiragana' },
  { word: 'こんにちは', romaji: 'konnichiha', translation: 'Hello', type: 'hiragana' },
  { word: 'カメラ', romaji: 'kamera', translation: 'Camera', type: 'katakana' },
  { word: 'ラーメン', romaji: 'raamen', translation: 'Ramen', type: 'katakana' },
  { word: 'テレビ', romaji: 'terebi', translation: 'Television', type: 'katakana' },
  { word: 'パソコン', romaji: 'pasokon', translation: 'PC / Laptop', type: 'katakana' }
];

export default function KanaStrokeTrainer({ onClose }) {
  const { user, coins, setCoins } = useContext(AppContext);
  const [kanaType, setKanaType] = useState('hiragana'); // 'hiragana' or 'katakana'
  
  // 発展機能用モードステート
  const [trainerMode, setTrainerMode] = useState('single'); // 'single' | 'word' | 'dictation'
  const [isShowingHeatmap, setIsShowingHeatmap] = useState(false);
  const [heatmapData, setHeatmapData] = useState(null);

  // 極限強化タスク用ステート＆リファレンス
  const [isMemoryChallenge, setIsMemoryChallenge] = useState(false);
  const [completedKanaScores, setCompletedKanaScores] = useState({});
  const lastCoordsRef = useRef(null);

  // 単語練習用ステート
  const [selectedWord, setSelectedWord] = useState(WORD_PRACTICE_LIST[0]);
  const [currentWordCharIndex, setCurrentWordCharIndex] = useState(0);
  const [wordScores, setWordScores] = useState([]);
  const [wordCompleted, setWordCompleted] = useState(false);

  // 聴解書き取り用ステート
  const [dictationTarget, setDictationTarget] = useState(null);
  const [dictationCombo, setDictationCombo] = useState(0);
  const [isHintUsed, setIsHintUsed] = useState(false);
  const [dictationStatus, setDictationStatus] = useState(null); // 'waiting' | 'correct' | 'incorrect'

  // 全文字データのマスターリストをマージして整理
  const allKanaData = [
    ...hiragana_basic.map(k => ({ ...k, char: k.japanese, romaji: k.english, type: 'hiragana' })),
    ...katakana_basic.map(k => ({ ...k, char: k.japanese, romaji: k.english, type: 'katakana' }))
  ];

  // ローカルストレージからハイスコア進捗をロード
  useEffect(() => {
    const scores = {};
    allKanaData.forEach(k => {
      const stored = localStorage.getItem(`kana_score_${k.char}`);
      if (stored) {
        scores[k.char] = parseInt(stored);
      }
    });
    setCompletedKanaScores(scores);
  }, []);

  // 選択中の文字
  const [selectedKana, setSelectedKana] = useState(allKanaData[0]);
  const [brushColor, setBrushColor] = useState('#00e5ff');
  const [brushSize, setBrushSize] = useState(12);
  const [score, setScore] = useState(null); // { rating: '極美', percentage: 95 }
  const [earnedCoins, setEarnedCoins] = useState(0);
  const [floatCoins, setFloatCoins] = useState([]);
  const [hasBeenAwarded, setHasBeenAwarded] = useState(false);
  
  const canvasRef = useRef(null);
  const contextRef = useRef(null);
  const isDrawingRef = useRef(false);

  // モードやパラメータの変化に応じて、選択文字（selectedKana）を追従させる
  useEffect(() => {
    if (trainerMode === 'single') {
      const defaultChar = kanaType === 'hiragana' ? 'あ' : 'ア';
      const found = allKanaData.find(k => k.char === defaultChar);
      if (found) {
        setSelectedKana(found);
      }
    } else if (trainerMode === 'word') {
      if (selectedWord && selectedWord.word) {
        const activeChar = selectedWord.word[currentWordCharIndex];
        const found = allKanaData.find(k => k.char === activeChar);
        if (found) {
          setSelectedKana(found);
        }
      }
    } else if (trainerMode === 'dictation') {
      if (dictationTarget) {
        const found = allKanaData.find(k => k.char === dictationTarget.char);
        if (found) {
          setSelectedKana(found);
        }
      }
    }
  }, [trainerMode, kanaType, selectedWord, currentWordCharIndex, dictationTarget]);

  // 音声読み上げヘルパー
  const speakCharacter = (char) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(char);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.75;
      window.speechSynthesis.speak(utterance);
    }
  };

  // 聴解書き取りで新しい問題をセットする
  const startNewDictation = () => {
    // 50音からランダムに抽出
    const pool = allKanaData.filter(k => k.type === kanaType);
    const randomTarget = pool[Math.floor(Math.random() * pool.length)];
    setDictationTarget(randomTarget);
    setIsHintUsed(false);
    setDictationStatus('waiting');
    setScore(null);
    setIsShowingHeatmap(false);
    setHeatmapData(null);
    
    // Canvasのリセット
    setTimeout(() => {
      drawGuideText();
      speakCharacter(randomTarget.char);
    }, 50);
  };

  // モード切り替え時の初期化
  useEffect(() => {
    setScore(null);
    setIsShowingHeatmap(false);
    setHeatmapData(null);
    
    if (trainerMode === 'word') {
      // 適切なタイプの初期単語をセット
      const matchedWord = WORD_PRACTICE_LIST.find(w => w.type === kanaType) || WORD_PRACTICE_LIST[0];
      setSelectedWord(matchedWord);
      setCurrentWordCharIndex(0);
      setWordScores([]);
      setWordCompleted(false);
    } else if (trainerMode === 'dictation') {
      startNewDictation();
    }
  }, [trainerMode, kanaType]);

  // キャンバスの初期化とイベントリスナーの登録を確実に一本化 (空配列 [] 依存でマウント時に一度だけ実行)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // 1. サイズと高DPI設定
    canvas.width = 320;
    canvas.height = 320;
    canvas.style.width = '320px';
    canvas.style.height = '320px';

    const context = canvas.getContext('2d');
    context.lineCap = 'round';
    context.lineJoin = 'round';
    contextRef.current = context;

    // 初回描画
    drawGuideText();

    // 2. ネイティブイベントバインディング (iOSのタッチスクロール競合を {passive: false} で解決)
    const handleMouseDown = (e) => {
      startDrawingRef.current(e);
    };
    const handleMouseMove = (e) => {
      drawRef.current(e);
    };
    const handleMouseUp = (e) => {
      stopDrawingRef.current(e);
    };

    const handleTouchStart = (e) => {
      if (e.cancelable) e.preventDefault();
      startDrawingRef.current(e);
    };
    const handleTouchMove = (e) => {
      if (e.cancelable) e.preventDefault();
      drawRef.current(e);
    };
    const handleTouchEnd = (e) => {
      stopDrawingRef.current(e);
    };

    // マウスリスナー
    canvas.addEventListener('mousedown', handleMouseDown);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseup', handleMouseUp);
    canvas.addEventListener('mouseleave', handleMouseUp);

    // タッチリスナー (非パッシブで確実にスクロール抑止)
    canvas.addEventListener('touchstart', handleTouchStart, { passive: false });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
    canvas.addEventListener('touchend', handleTouchEnd, { passive: false });

    return () => {
      canvas.removeEventListener('mousedown', handleMouseDown);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseup', handleMouseUp);
      canvas.removeEventListener('mouseleave', handleMouseUp);

      canvas.removeEventListener('touchstart', handleTouchStart);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  // 文字切り替えやヒント表示切り替え時にガイドテキストを再描画するリアクティブなエフェクト
  useEffect(() => {
    drawGuideText();
  }, [selectedKana, isHintUsed, isMemoryChallenge]);

  // Render the large background guide character
  const drawGuideText = () => {
    // 状態初期化はキャンバスコンテキストの有無に関わらず100%確実に実行する (早期リターンによるフリーズ防止)
    setScore(null);
    setIsShowingHeatmap(false);
    setHeatmapData(null);
    setHasBeenAwarded(false);

    const canvas = canvasRef.current;
    const ctx = contextRef.current;
    if (!canvas || !ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines (dotted & premium styling)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]); // Dotted grid line
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.moveTo(0, canvas.height / 2);
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();
    ctx.setLineDash([]); // Reset dash

    // 聴解書き取りモードでヒント未使用の場合は、文字ガイドを表示しない
    const shouldShowGuide = trainerMode !== 'dictation' || isHintUsed;
    if (shouldShowGuide && selectedKana) {
      // Draw Light grey guide character inside canvas background
      ctx.font = '900 210px "Noto Sans JP", sans-serif';
      ctx.fillStyle = isMemoryChallenge ? 'rgba(255, 255, 255, 0.005)' : 'rgba(255, 255, 255, 0.07)'; // Memory mode drops opacity to 0.005
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(selectedKana.char, canvas.width / 2, canvas.height / 2 + 10);
    }

  };

  // 安全かつ正確にデバイス非依存のタッチ/マウス座標を取得するヘルパー
  const getEventCoords = (e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    
    // タッチイベントの判定
    const touches = e.touches || (e.nativeEvent && e.nativeEvent.touches);
    const changedTouches = e.changedTouches || (e.nativeEvent && e.nativeEvent.changedTouches);
    
    if (touches && touches.length > 0) {
      return {
        x: touches[0].clientX - rect.left,
        y: touches[0].clientY - rect.top
      };
    }
    if (changedTouches && changedTouches.length > 0) {
      return {
        x: changedTouches[0].clientX - rect.left,
        y: changedTouches[0].clientY - rect.top
      };
    }
    
    // マウスイベントの判定
    const clientX = e.clientX ?? e.nativeEvent?.clientX ?? 0;
    const clientY = e.clientY ?? e.nativeEvent?.clientY ?? 0;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  // Start Drawing
  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    const ctx = contextRef.current;
    if (!canvas || !ctx) return;

    const { x, y } = getEventCoords(e, canvas);

    ctx.strokeStyle = brushColor;
    ctx.lineWidth = brushSize;
    ctx.beginPath();
    ctx.moveTo(x, y);
    isDrawingRef.current = true;
    lastCoordsRef.current = { x, y, time: Date.now() };
  };

  // Draw Line with dynamic tapering stroke width based on velocity (Task 107)
  const draw = (e) => {
    if (!isDrawingRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = contextRef.current;
    if (!canvas || !ctx) return;

    const { x, y } = getEventCoords(e, canvas);
    const last = lastCoordsRef.current;
    const now = Date.now();

    let currentWidth = brushSize;
    if (last) {
      const dist = Math.sqrt(Math.pow(x - last.x, 2) + Math.pow(y - last.y, 2));
      const timeDiff = Math.max(1, now - last.time);
      const velocity = dist / timeDiff; // pixels/ms

      // ゆっくり書くと細く、素早く書くと払い表現で太く描画 (0.6x 〜 1.6x)
      const factor = Math.min(1.6, Math.max(0.6, 0.6 + velocity * 0.4));
      currentWidth = brushSize * factor;

      // セグメント単位で描画することで太さ変化をリアルタイム適用
      ctx.beginPath();
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(x, y);
      ctx.strokeStyle = brushColor;
      ctx.lineWidth = currentWidth;
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y);
      ctx.strokeStyle = brushColor;
      ctx.lineWidth = brushSize;
      ctx.stroke();
    }

    lastCoordsRef.current = { x, y, time: now };
  };

  // Stop Drawing
  const stopDrawing = () => {
    if (!isDrawingRef.current) return;
    contextRef.current.closePath();
    isDrawingRef.current = false;
    lastCoordsRef.current = null;
  };

  // イベントハンドラ参照を常に最新に保つための refs (Stale Closure 防止)
  const startDrawingRef = useRef(startDrawing);
  const drawRef = useRef(draw);
  const stopDrawingRef = useRef(stopDrawing);

  useEffect(() => {
    startDrawingRef.current = startDrawing;
    drawRef.current = draw;
    stopDrawingRef.current = stopDrawing;
  }); // 毎レンダリング後に最新参照へ更新



  // Evaluate Accuracy using custom Offscreen Canvas Pixel Overlap Algorithm
  const checkBeautyScore = () => {
    const canvas = canvasRef.current;
    const ctx = contextRef.current;
    if (!canvas || !ctx) return;

    // 1. Get drawn pixels from the main canvas
    const userImgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const userData = userImgData.data;

    // 2. Build a hidden offscreen canvas to render the absolute perfect template character
    const offscreen = document.createElement('canvas');
    offscreen.width = canvas.width;
    offscreen.height = canvas.height;
    const offCtx = offscreen.getContext('2d');
    
    offCtx.font = '900 210px "Noto Sans JP", sans-serif';
    offCtx.fillStyle = '#ffffff'; // Solid white
    offCtx.textAlign = 'center';
    offCtx.textBaseline = 'middle';
    offCtx.fillText(selectedKana.char, offscreen.width / 2, offscreen.height / 2 + 10);

    const guideImgData = offCtx.getImageData(0, 0, offscreen.width, offscreen.height);
    const guideData = guideImgData.data;

    // 3. Scan pixels, compare, and build a beautiful transparent heatmap overlay
    let guidePixelsCount = 0;   // Perfect pixels representing the character guide
    let coveredPixelsCount = 0; // Overlapping pixels drawn correctly by user
    let userDrawnCount = 0;     // Total pixels drawn by user
    let strayPixelsCount = 0;   // Pixels drawn outside the character guide (stray strokes)

    const heatmapImg = ctx.createImageData(canvas.width, canvas.height);
    const heatmapPixels = heatmapImg.data;

    for (let i = 3; i < guideData.length; i += 4) {
      const guideAlpha = guideData[i];
      const userAlpha = userData[i];

      const isUserDrawn = userAlpha > 40;
      const isGuideArea = guideAlpha > 20;

      // Build Heatmap Colors (i is alpha channel, RGB channels are i-3, i-2, i-1)
      if (isGuideArea) {
        guidePixelsCount++;
        if (isUserDrawn) {
          coveredPixelsCount++;
          // Perfect overlay (Neon Green): rgba(0, 255, 135, 0.75)
          heatmapPixels[i - 3] = 0;
          heatmapPixels[i - 2] = 255;
          heatmapPixels[i - 1] = 135;
          heatmapPixels[i] = 190;
        } else {
          // Missing parts (Gold/Yellow): rgba(255, 215, 0, 0.4)
          heatmapPixels[i - 3] = 255;
          heatmapPixels[i - 2] = 215;
          heatmapPixels[i - 1] = 0;
          heatmapPixels[i] = 100;
        }
      } else {
        if (isUserDrawn) {
          strayPixelsCount++;
          // Outside strokes (Neon Red/Pink): rgba(255, 0, 122, 0.75)
          heatmapPixels[i - 3] = 255;
          heatmapPixels[i - 2] = 0;
          heatmapPixels[i - 1] = 122;
          heatmapPixels[i] = 190;
        } else {
          // Fully transparent
          heatmapPixels[i - 3] = 0;
          heatmapPixels[i - 2] = 0;
          heatmapPixels[i - 1] = 0;
          heatmapPixels[i] = 0;
        }
      }

      if (isUserDrawn) {
        userDrawnCount++;
      }
    }

    // Minimum drawing sanity check to prevent empty submit
    if (userDrawnCount < 300) {
      alert("文字をなぞり書きしてから、採点ボタンを押してください！");
      return;
    }

    // Calculate core accuracy metrics
    const coverage = guidePixelsCount > 0 ? (coveredPixelsCount / guidePixelsCount) : 0;
    const strayRatio = userDrawnCount > 0 ? (strayPixelsCount / userDrawnCount) : 0;

    // Beauty score = (Coverage * 105) - (Stray Penalty * 35)
    let calculatedPercentage = Math.round((coverage * 105) - (strayRatio * 35));
    if (calculatedPercentage > 100) calculatedPercentage = 100;
    if (calculatedPercentage < 10) calculatedPercentage = 10;

    // ペナルティ: 聴解書き取りでヒントを使用した場合、スコア上限を 80% に制限
    if (trainerMode === 'dictation' && isHintUsed) {
      calculatedPercentage = Math.min(calculatedPercentage, 80);
    }

    let rating = '良 (Good)';
    let goldReward = 3;

    if (calculatedPercentage >= 93) {
      rating = '極美 (Masterpiece)';
      goldReward = 8;
    } else if (calculatedPercentage >= 85) {
      rating = '美 (Excellent)';
      goldReward = 5;
    } else if (calculatedPercentage >= 70) {
      rating = '優 (Great)';
      goldReward = 4;
    } else if (calculatedPercentage >= 45) {
      rating = '良 (Good)';
      goldReward = 3;
    } else {
      rating = '精進 (Keep Practicing)';
      goldReward = 1;
    }

    setScore({ rating, percentage: calculatedPercentage });
    setHeatmapData(heatmapImg);
    setIsShowingHeatmap(true);

    // 達成度をローカルストレージへ保存しハイスコア管理 (Task 110)
    if (selectedKana) {
      const storageKey = `kana_score_${selectedKana.char}`;
      const prevBest = localStorage.getItem(storageKey) ? parseInt(localStorage.getItem(storageKey)) : 0;
      if (calculatedPercentage > prevBest) {
        localStorage.setItem(storageKey, calculatedPercentage);
        setCompletedKanaScores(prev => ({
          ...prev,
          [selectedKana.char]: calculatedPercentage
        }));
      }
    }

    // すでにこの描画でコインを獲得済みの場合は、コイン配布処理のみをスキップする
    if (hasBeenAwarded) {
      if (trainerMode === 'word') {
        const updatedScores = [...wordScores];
        updatedScores[currentWordCharIndex] = calculatedPercentage;
        setWordScores(updatedScores);
        if (currentWordCharIndex === selectedWord.word.length - 1 && calculatedPercentage >= 70) {
          setWordCompleted(true);
        }
      } else if (trainerMode === 'dictation') {
        const isCorrect = calculatedPercentage >= 65;
        if (isCorrect) {
          setDictationStatus('correct');
        } else {
          setDictationStatus('incorrect');
        }
      }
      return;
    }

    // コイン獲得ロックを有効化
    setHasBeenAwarded(true);

    let finalCoinsAwarded = goldReward;

    // --- Mode-Specific Logic ---
    if (trainerMode === 'word') {
      // 1. 単語練習の進捗更新
      const updatedScores = [...wordScores];
      updatedScores[currentWordCharIndex] = calculatedPercentage;
      setWordScores(updatedScores);

      // 最後の文字かつ合格基準（70%）に達した場合、単語全体のコンプリート処理
      if (currentWordCharIndex === selectedWord.word.length - 1 && calculatedPercentage >= 70) {
        setWordCompleted(true);
        const wordLengthBonus = selectedWord.word.length * 5; // 単語の長さボーナス
        finalCoinsAwarded += wordLengthBonus;
        
        // コインフローティングアニメーション
        const bonusId = Date.now() + 99;
        setFloatCoins(prev => [...prev, { id: bonusId, amount: wordLengthBonus }]);
        setTimeout(() => {
          setFloatCoins(prev => prev.filter(c => c.id !== bonusId));
        }, 1500);
      }
    } else if (trainerMode === 'dictation') {
      // 2. 聴解書き取り判定 (65% 以上を合格とする)
      const isCorrect = calculatedPercentage >= 65;
      if (isCorrect) {
        setDictationStatus('correct');
        const nextCombo = dictationCombo + 1;
        setDictationCombo(nextCombo);

        // コンボに応じたボーナスコイン
        const comboBonus = Math.min(nextCombo, 5); // 最大 +5 コイン
        finalCoinsAwarded += comboBonus;

        // ヒント使用時は獲得コインを半減
        if (isHintUsed) {
          finalCoinsAwarded = Math.max(1, Math.round(finalCoinsAwarded / 2));
        }

        // コインフローティングアニメーション
        if (comboBonus > 0) {
          const comboId = Date.now() + 88;
          setFloatCoins(prev => [...prev, { id: comboId, amount: comboBonus }]);
          setTimeout(() => {
            setFloatCoins(prev => prev.filter(c => c.id !== comboId));
          }, 1500);
        }
      } else {
        setDictationStatus('incorrect');
        setDictationCombo(0);
      }
    }

    // Award G-Coins
    const newGlobalCoins = (coins || 0) + finalCoinsAwarded;
    setEarnedCoins(prev => prev + finalCoinsAwarded);
    setCoins(newGlobalCoins);

    // Coin Float animation trigger
    const coinId = Date.now();
    setFloatCoins(prev => [...prev, { id: coinId, amount: finalCoinsAwarded }]);
    setTimeout(() => {
      setFloatCoins(prev => prev.filter(c => c.id !== coinId));
    }, 1500);

    if (user) {
      setDoc(doc(db, "users", user.uid), { coins: newGlobalCoins }, { merge: true });
    }
  };

  // Clear Canvas
  const handleClear = () => {
    drawGuideText();
  };

  // 50音グリッドの文字をクリックした時の処理
  const handleSelectChar = (charStr) => {
    const found = allKanaData.find(k => k.char === charStr);
    if (found) {
      setSelectedKana(found);
    }
  };

  // 単語練習モード：次の文字に進む
  const handleNextWordChar = () => {
    if (currentWordCharIndex < selectedWord.word.length - 1) {
      setCurrentWordCharIndex(prev => prev + 1);
      setScore(null);
      setIsShowingHeatmap(false);
      setHeatmapData(null);
      // 次のフレームでCanvasを描画
      setTimeout(() => {
        drawGuideText();
      }, 50);
    }
  };

  // 単語練習モード：リセット
  const handleResetWord = () => {
    setCurrentWordCharIndex(0);
    setWordScores([]);
    setWordCompleted(false);
    setScore(null);
    setIsShowingHeatmap(false);
    setHeatmapData(null);
    setTimeout(() => {
      drawGuideText();
    }, 50);
  };

  // ヒートマップImageDataの自動描画副作用
  useEffect(() => {
    if (isShowingHeatmap && heatmapData && canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        ctx.putImageData(heatmapData, 0, 0);
      }
    }
  }, [isShowingHeatmap, heatmapData]);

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
        backgroundColor: 'rgba(7, 8, 22, 0.97)',
        backdropFilter: 'blur(25px)',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        color: '#fff',
        fontFamily: '"Outfit", "Inter", "Noto Sans JP", sans-serif',
        padding: '30px 20px',
        overflowY: 'auto'
      }}
    >
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        maxWidth: '1200px',
        marginBottom: '20px'
      }}>
        <div>
          <h1 style={{
            margin: 0,
            fontSize: '1.8rem',
            fontWeight: '950',
            background: 'linear-gradient(135deg, #00FF87, #00E5FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 30px rgba(0, 229, 255, 0.2)'
          }}>
            🌸 かな Stroke Trainer Pro
          </h1>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)' }}>
            ひらがな・カタカナを極美に極めるための手書き習字＆聴解書き取り
          </p>
        </div>

        <button
          onClick={onClose}
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1.5px solid rgba(255,255,255,0.1)',
            color: '#fff',
            padding: '10px 20px',
            borderRadius: '14px',
            fontWeight: '900',
            cursor: 'pointer',
            transition: 'all 0.2s',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(255,255,255,0.15)';
            e.target.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(255,255,255,0.06)';
            e.target.style.transform = 'none';
          }}
        >
          <span>✕</span> 閉じる (Close)
        </button>
      </div>

      {/* 3モード切り替えタブ */}
      <div style={{
        display: 'flex',
        background: 'rgba(0, 0, 0, 0.4)',
        border: '1.5px solid rgba(255,255,255,0.08)',
        padding: '5px',
        borderRadius: '16px',
        marginBottom: '20px',
        width: '100%',
        maxWidth: '1200px',
        gap: '8px'
      }}>
        {[
          { id: 'single', name: '🎯 単文字なぞり書き', desc: '基本50音の書き順と美観判定' },
          { id: 'word', name: '📖 単語手書き練習', desc: '日常単語を連続で手書きする応用練習' },
          { id: 'dictation', name: '🔊 聴解かな書き取り', desc: '音声を聞いてガイド無しで自力手書き' }
        ].map(m => (
          <button
            key={m.id}
            onClick={() => setTrainerMode(m.id)}
            style={{
              flex: 1,
              background: trainerMode === m.id ? 'linear-gradient(135deg, #00FF87, #00E5FF)' : 'transparent',
              color: trainerMode === m.id ? '#070816' : '#a0aec0',
              border: 'none',
              padding: '10px 15px',
              borderRadius: '12px',
              fontWeight: '950',
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              boxShadow: trainerMode === m.id ? '0 4px 15px rgba(0, 229, 255, 0.35)' : 'none'
            }}
          >
            <span style={{ fontSize: '0.95rem', color: trainerMode === m.id ? '#070816' : '#fff' }}>{m.name}</span>
            <span style={{ fontSize: '0.72rem', marginTop: '2px', opacity: 0.85 }}>{m.desc}</span>
          </button>
        ))}
      </div>

      {/* Main Container */}
      <div style={{
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: '24px',
        width: '100%',
        maxWidth: '1200px',
        justifyContent: 'center',
        flex: 1,
        alignItems: 'flex-start',
        minHeight: '0',
        marginBottom: '20px'
      }}>
        
        {/* LEFT COLUMN: Context-dependent Controls */}
        <div style={{
          width: '360px',
          flexShrink: 0,
          background: 'rgba(16, 17, 36, 0.7)',
          border: '1.5px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '24px',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 12px 36px rgba(0, 0, 0, 0.3)'
        }}>
          
          {/* Hiragana / Katakana Toggle (Only applicable for Single & Word mode) */}
          {trainerMode !== 'dictation' && (
            <div style={{
              display: 'flex',
              background: 'rgba(0, 0, 0, 0.3)',
              padding: '4px',
              borderRadius: '14px',
              marginBottom: '16px',
              border: '1px solid rgba(255,255,255,0.06)'
            }}>
              <button
                onClick={() => setKanaType('hiragana')}
                style={{
                  flex: 1,
                  background: kanaType === 'hiragana' ? 'linear-gradient(135deg, #00FF87, #00E5FF)' : 'transparent',
                  color: kanaType === 'hiragana' ? '#000' : '#fff',
                  border: 'none',
                  padding: '8px 0',
                  borderRadius: '10px',
                  fontWeight: '900',
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  transition: 'all 0.25s'
                }}
              >
                ひらがな (Hiragana)
              </button>
              <button
                onClick={() => setKanaType('katakana')}
                style={{
                  flex: 1,
                  background: kanaType === 'katakana' ? 'linear-gradient(135deg, #00FF87, #00E5FF)' : 'transparent',
                  color: kanaType === 'katakana' ? '#000' : '#fff',
                  border: 'none',
                  padding: '8px 0',
                  borderRadius: '10px',
                  fontWeight: '900',
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  transition: 'all 0.25s'
                }}
              >
                カタカナ (Katakana)
              </button>
            </div>
          )}

          {/* Render Active Left-Column UI based on mode */}
          {trainerMode === 'single' && (
            <>
              {/* 脳内記憶筆記チャレンジモード (Task 108) */}
              <div style={{
                background: 'rgba(0, 0, 0, 0.25)',
                border: '1.5px solid rgba(255, 255, 255, 0.06)',
                padding: '12px 14px',
                borderRadius: '16px',
                marginBottom: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: isMemoryChallenge ? '0 0 15px rgba(255, 215, 0, 0.15)' : 'none',
                transition: 'all 0.3s'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: '950', color: '#ffd700', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span>🧠</span> 脳内記憶チャレンジ
                  </span>
                  <span style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.4)' }}>
                    ガイド線を極限まで消去してテスト
                  </span>
                </div>
                <label className="switch" style={{ position: 'relative', display: 'inline-block', width: '38px', height: '20px' }}>
                  <input
                    type="checkbox"
                    checked={isMemoryChallenge}
                    onChange={(e) => setIsMemoryChallenge(e.target.checked)}
                    style={{
                      opacity: 0,
                      width: 0,
                      height: 0
                    }}
                  />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: isMemoryChallenge ? '#ffd700' : 'rgba(255,255,255,0.1)',
                    borderRadius: '20px',
                    transition: '0.3s'
                  }}>
                    <span style={{
                      position: 'absolute',
                      content: '""',
                      height: '14px',
                      width: '14px',
                      left: isMemoryChallenge ? '20px' : '3px',
                      bottom: '3px',
                      backgroundColor: isMemoryChallenge ? '#070816' : '#fff',
                      borderRadius: '50%',
                      transition: '0.3s'
                    }} />
                  </span>
                </label>
              </div>

              <h3 style={{ margin: '0 0 10px 0', fontSize: '1rem', fontWeight: '900', color: '#00e5ff', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>🔤</span> 50音順グリッド
              </h3>

              <div className="custom-scrollbar" style={{
                flex: 1,
                overflowY: 'auto',
                paddingRight: '4px'
              }}>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px'
                }}>
                  {FIFTY_SOUNDS_LAYOUT.map((row) => {
                    const groupIndexOffset = kanaType === 'hiragana' ? 0 : 5;
                    const activeRowChars = row.chars.slice(groupIndexOffset, groupIndexOffset + 5);

                    const hasAnyChar = activeRowChars.some(c => c !== null);
                    if (!hasAnyChar) return null;

                    return (
                      <div key={row.rowName} style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(5, 1fr)',
                        gap: '6px',
                        alignItems: 'center'
                      }}>
                        {activeRowChars.map((charStr, index) => {
                          if (!charStr) {
                            return <div key={`empty-${row.rowName}-${index}`} style={{ width: '100%', height: '40px' }} />;
                          }

                          const isSelected = selectedKana.char === charStr;
                          const bestScore = completedKanaScores[charStr] || 0;
                          const hasPassed = bestScore >= 70;
                          const isMasterpiece = bestScore >= 93;

                          return (
                            <button
                              key={charStr}
                              className="kana-chip"
                              onClick={() => handleSelectChar(charStr)}
                              style={{
                                background: isSelected ? 'rgba(0, 229, 255, 0.2)' : 'rgba(255,255,255,0.03)',
                                border: `1.5px solid ${isSelected ? '#00e5ff' : 'rgba(255,255,255,0.06)'}`,
                                color: isSelected ? '#00e5ff' : '#fff',
                                borderRadius: '10px',
                                height: '42px',
                                fontSize: '1.15rem',
                                fontWeight: '900',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                position: 'relative',
                                transition: 'all 0.2s'
                              }}
                            >
                              {charStr}
                              {/* ゴールドスター記章で達成状況をビジュアル表示 (Task 110) */}
                              {hasPassed && (
                                <span style={{
                                  position: 'absolute',
                                  top: '2px',
                                  right: '3px',
                                  fontSize: '0.62rem',
                                  color: isMasterpiece ? '#ffd700' : '#a0aec0',
                                  filter: isMasterpiece ? 'drop-shadow(0 0 3px rgba(255, 215, 0, 0.6))' : 'none',
                                  pointerEvents: 'none'
                                }}>
                                  ⭐
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {trainerMode === 'word' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1, overflowY: 'auto' }}>
              <h3 style={{ margin: '0 0 5px 0', fontSize: '1.05rem', fontWeight: '900', color: '#00e5ff', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>📖</span> 練習単語リスト
              </h3>
              
              <div className="custom-scrollbar" style={{
                flex: 1,
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                paddingRight: '4px'
              }}>
                {WORD_PRACTICE_LIST.filter(w => w.type === kanaType).map((wordObj) => {
                  const isSelected = selectedWord.word === wordObj.word;
                  return (
                    <button
                      key={wordObj.word}
                      onClick={() => {
                        setSelectedWord(wordObj);
                        setCurrentWordCharIndex(0);
                        setWordScores([]);
                        setWordCompleted(false);
                        setScore(null);
                        setIsShowingHeatmap(false);
                        setHeatmapData(null);
                        setTimeout(() => drawGuideText(), 50);
                      }}
                      style={{
                        background: isSelected ? 'rgba(0, 229, 255, 0.08)' : 'rgba(255,255,255,0.02)',
                        border: `1.5px solid ${isSelected ? '#00e5ff' : 'rgba(255,255,255,0.06)'}`,
                        borderRadius: '16px',
                        padding: '12px 14px',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '1.15rem', fontWeight: '950', color: isSelected ? '#00e5ff' : '#fff' }}>{wordObj.word}</div>
                        <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>
                          {wordObj.romaji} • {wordObj.translation}
                        </div>
                      </div>
                      <span style={{
                        background: 'rgba(255,255,255,0.06)',
                        padding: '4px 8px',
                        borderRadius: '8px',
                        fontSize: '0.7rem',
                        fontWeight: 'bold',
                        color: '#ffd700'
                      }}>
                        {wordObj.word.length}文字
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {trainerMode === 'dictation' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', justifyContent: 'center', alignItems: 'center', flex: 1, textAlign: 'center', padding: '10px 0' }}>
              <div style={{ fontSize: '3rem', filter: 'drop-shadow(0 0 10px rgba(0, 229, 255, 0.3))' }}>🎧</div>
              
              <div>
                <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: '950', color: '#00e5ff' }}>聴解書き取り Blitz</h3>
                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', margin: '8px 0 0 0', lineHeight: 1.45 }}>
                  流れる日本語の音声を聞き取り、文字ガイドがない状態で Canvas に美しく手書きしましょう。
                </p>
              </div>

              {/* Status card */}
              <div style={{
                width: '100%',
                background: 'rgba(0, 0, 0, 0.3)',
                border: '1.5px solid rgba(255,255,255,0.06)',
                padding: '16px',
                borderRadius: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.6)', fontWeight: 'bold' }}>現在のコンボ:</span>
                  <span style={{ fontSize: '1.25rem', fontWeight: '950', color: '#00ff87', textShadow: '0 0 10px rgba(0,255,135,0.3)' }}>
                    🔥 {dictationCombo} Combo
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.6)', fontWeight: 'bold' }}>ヒント使用状況:</span>
                  <span style={{ fontSize: '0.82rem', fontWeight: 'bold', color: isHintUsed ? '#ff007a' : '#00e5ff' }}>
                    {isHintUsed ? '使用中 (得点半減)' : '未使用 (ボーナス100%)'}
                  </span>
                </div>
              </div>

              <button
                onClick={startNewDictation}
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #00FF87, #00E5FF)',
                  color: '#070816',
                  border: 'none',
                  padding: '13px 0',
                  borderRadius: '16px',
                  fontWeight: '950',
                  fontSize: '0.92rem',
                  cursor: 'pointer',
                  boxShadow: '0 4px 15px rgba(0, 255, 135, 0.3)',
                  transition: 'all 0.25s'
                }}
                onMouseEnter={(e) => e.target.style.filter = 'brightness(1.15)'}
                onMouseLeave={(e) => e.target.style.filter = 'none'}
              >
                🔊 次の文字を聴く
              </button>
            </div>
          )}

        </div>

        {/* MIDDLE COLUMN: HTML5 Drawing Canvas & Color Controls */}
        <div style={{
          width: '368px',
          flexShrink: 0,
          background: 'rgba(16, 17, 36, 0.75)',
          border: '1.5px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '28px',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          boxShadow: '0 20px 45px rgba(0, 0, 0, 0.4)',
          position: 'relative',
          justifyContent: 'center'
        }}>
          
          {/* Floating Coin Animation Container */}
          <AnimatePresence>
            {floatCoins.map(coin => (
              <span key={coin.id} className="kana-coin-float" style={{ top: '30%' }}>
                +🪙 {coin.amount} G
              </span>
            ))}
          </AnimatePresence>

          {/* Canvas Top Mode-Specific Controls */}
          {trainerMode === 'word' && selectedWord && (
            <div style={{
              width: '320px',
              marginBottom: '14px',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.06)',
              padding: '10px 16px',
              borderRadius: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#00e5ff' }}>
                  単語: <strong style={{ fontSize: '0.95rem', color: '#fff' }}>{selectedWord.word}</strong>
                </span>
                <span style={{ fontSize: '0.78rem', fontWeight: 'bold', color: 'rgba(255,255,255,0.5)' }}>
                  {currentWordCharIndex + 1} / {selectedWord.word.length} 文字目
                </span>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                {selectedWord.word.split('').map((char, idx) => {
                  const scoreForChar = wordScores[idx];
                  const isPassed = scoreForChar >= 70;
                  const isActive = idx === currentWordCharIndex;
                  return (
                    <div
                      key={idx}
                      style={{
                        flex: 1,
                        height: '7px',
                        borderRadius: '4px',
                        background: isPassed ? '#00ff87' : (isActive ? '#00e5ff' : 'rgba(255,255,255,0.1)'),
                        boxShadow: isActive ? '0 0 8px #00e5ff' : 'none',
                        transition: 'all 0.3s'
                      }}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {trainerMode === 'dictation' && dictationTarget && (
            <div style={{
              width: '320px',
              marginBottom: '14px',
              display: 'flex',
              gap: '10px'
            }}>
              <button
                onClick={() => speakCharacter(dictationTarget.char)}
                style={{
                  flex: 1,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1.5px solid rgba(255,255,255,0.1)',
                  color: '#fff',
                  padding: '9px 0',
                  borderRadius: '12px',
                  fontWeight: '900',
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.08)'}
                onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.04)'}
              >
                🔊 声を聴く
              </button>

              <button
                onClick={() => setIsHintUsed(true)}
                disabled={isHintUsed}
                style={{
                  flex: 1,
                  background: isHintUsed ? 'rgba(255,255,255,0.02)' : 'rgba(255, 215, 0, 0.1)',
                  border: `1.5px solid ${isHintUsed ? 'rgba(255,255,255,0.04)' : 'rgba(255, 215, 0, 0.3)'}`,
                  color: isHintUsed ? 'rgba(255,255,255,0.2)' : '#ffd700',
                  padding: '9px 0',
                  borderRadius: '12px',
                  fontWeight: '900',
                  fontSize: '0.84rem',
                  cursor: isHintUsed ? 'default' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  transition: 'all 0.2s'
                }}
              >
                💡 ヒント表示
              </button>
            </div>
          )}

          {/* HTML5 Canvas wrapper */}
          <div style={{
            background: 'rgba(0, 0, 0, 0.4)',
            borderRadius: '20px',
            border: '2px solid rgba(255,255,255,0.08)',
            overflow: 'hidden',
            cursor: 'crosshair',
            touchAction: 'none',
            boxShadow: 'inset 0 4px 20px rgba(0,0,0,0.5)',
            position: 'relative'
          }}>
            <canvas ref={canvasRef} />
          </div>

          {/* Color & Size Controls Tray */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '320px',
            marginTop: '16px',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.04)',
            padding: '8px 12px',
            borderRadius: '16px'
          }}>
            {/* Ink color selection */}
            <div style={{ display: 'flex', gap: '8px' }}>
              {['#00e5ff', '#00ff87', '#ff007a', '#ffd700'].map(color => (
                <div
                  key={color}
                  onClick={() => setBrushColor(color)}
                  className="brush-color-dot"
                  style={{
                    backgroundColor: color,
                    border: brushColor === color ? '2px solid #fff' : 'none',
                    boxShadow: brushColor === color ? `0 0 12px ${color}` : 'none'
                  }}
                />
              ))}
            </div>

            {/* Brush Size Slider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', fontWeight: 'bold' }}>太さ:</span>
              <input
                type="range"
                min="6"
                max="24"
                value={brushSize}
                onChange={(e) => setBrushSize(parseInt(e.target.value))}
                style={{
                  width: '80px',
                  accentColor: brushColor,
                  cursor: 'pointer'
                }}
              />
            </div>
          </div>

          {/* Heatmap Layer Toggle Indicator */}
          {isShowingHeatmap && heatmapData && (
            <div style={{
              width: '320px',
              marginTop: '10px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(0, 255, 135, 0.08)',
              border: '1px solid rgba(0, 255, 135, 0.2)',
              padding: '6px 12px',
              borderRadius: '12px',
              fontSize: '0.78rem',
              color: '#00ff87',
              fontWeight: 'bold'
            }}>
              <span>🔍 習字ヒートマップ表示中</span>
              <button 
                onClick={() => {
                  setIsShowingHeatmap(false);
                  setHeatmapData(null);
                  drawGuideText();
                }}
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: 'none',
                  color: '#fff',
                  padding: '2px 8px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '0.72rem'
                }}
              >
                隠す
              </button>
            </div>
          )}

          {/* Canvas Actions */}
          <div style={{ display: 'flex', gap: '15px', width: '320px', marginTop: '14px' }}>
            <button
              onClick={handleClear}
              style={{
                flex: 1,
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                color: '#fff',
                padding: '11px 0',
                borderRadius: '20px',
                fontWeight: '900',
                cursor: 'pointer',
                fontSize: '0.88rem',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.1)'}
              onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.05)'}
            >
              🧹 クリア
            </button>
            
            <button
              onClick={checkBeautyScore}
              style={{
                flex: 1,
                background: `linear-gradient(135deg, ${brushColor}, #7F00FF)`,
                border: 'none',
                color: '#fff',
                padding: '11px 0',
                borderRadius: '20px',
                fontWeight: '900',
                cursor: 'pointer',
                fontSize: '0.88rem',
                boxShadow: `0 4px 15px ${brushColor}30`,
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.filter = 'brightness(1.1)'}
              onMouseLeave={(e) => e.target.style.filter = 'none'}
            >
              🧐 採点する
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Guide & Interactive Info */}
        <div style={{
          width: '380px',
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          height: '100%',
          minHeight: '0'
        }}>

          {/* Context dependent masking for Dictation Mode */}
          {trainerMode === 'dictation' && dictationStatus === 'waiting' && !isHintUsed ? (
            <div style={{
              background: 'rgba(16, 17, 36, 0.6)',
              border: '1.5px dashed rgba(0, 229, 255, 0.2)',
              borderRadius: '24px',
              padding: '30px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: '15px',
              flex: 1
            }}>
              <span style={{ fontSize: '3rem' }}>🔒</span>
              <h4 style={{ margin: 0, color: '#00e5ff', fontWeight: 'bold', fontSize: '1rem' }}>書き順・コツはロック中</h4>
              <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.5, margin: 0 }}>
                音声を聞いて Canvas に文字を描きましょう。<br/>ヒントを表示するか、採点を実行すると書き順ガイドと暗記のコツがアンロックされます！
              </p>
            </div>
          ) : (
            <>
              {/* Character Main Header Info */}
              {selectedKana && (
                <div style={{
                  background: 'rgba(16, 17, 36, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '24px',
                  padding: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '15px'
                }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '16px',
                    background: 'rgba(0, 229, 255, 0.08)',
                    border: '2px solid #00e5ff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem',
                    fontWeight: '950',
                    color: '#00e5ff'
                  }}>
                    {selectedKana.char}
                  </div>

                  <div>
                    <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
                      対象キャラクター
                    </div>
                    <div style={{ fontSize: '1.25rem', fontWeight: '950', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
                      <span>"{selectedKana.char}"</span>
                      <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>/</span>
                      <span style={{ color: '#00ff87', fontSize: '1.15rem' }}>{selectedKana.romaji}</span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)', marginTop: '2px', fontWeight: 'bold' }}>
                      画数: <span style={{ color: '#ffd700' }}>{selectedKana.strokeCount}画</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Stroke View Animation Component */}
              {selectedKana && (
                <div style={{
                  background: 'rgba(16, 17, 36, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '24px',
                  padding: '16px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}>
                  <h4 style={{ margin: '0 0 12px 0', fontSize: '0.9rem', fontWeight: '900', color: '#00e5ff', alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span>✍️</span> 書き順ガイド
                  </h4>
                  
                  <KanaStrokeView character={selectedKana.char} size={180} autoPlay={true} />
                </div>
              )}

              {/* Mnemonic Memory Helper */}
              {selectedKana && selectedKana.mnemonic && (
                <div style={{
                  background: 'rgba(16, 17, 36, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '24px',
                  padding: '18px 20px'
                }}>
                  <h4 style={{ margin: '0 0 10px 0', fontSize: '0.9rem', fontWeight: '900', color: '#00e5ff', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span>💡</span> 暗記のコツ (Mnemonic)
                  </h4>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {selectedKana.mnemonic.ja && (
                      <div style={{
                        background: 'rgba(0, 255, 135, 0.04)',
                        padding: '8px 12px',
                        borderRadius: '12px',
                        fontSize: '0.8rem',
                        lineHeight: '1.45',
                        borderLeft: '3px solid #00ff87',
                        color: '#e2e8f0'
                      }}>
                        <strong>日本語:</strong> {selectedKana.mnemonic.ja}
                      </div>
                    )}
                    {selectedKana.mnemonic.en && (
                      <div style={{
                        background: 'rgba(0, 229, 255, 0.04)',
                        padding: '8px 12px',
                        borderRadius: '12px',
                        fontSize: '0.8rem',
                        lineHeight: '1.45',
                        borderLeft: '3px solid #00e5ff',
                        color: '#e2e8f0'
                      }}>
                        <strong>English:</strong> {selectedKana.mnemonic.en}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}

          {/* Dynamic Interactive Score Board Card */}
          <AnimatePresence>
            {score && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 15 }}
                transition={{ type: 'spring', damping: 15 }}
                style={{
                  background: dictationStatus === 'incorrect' ? 'rgba(255, 0, 122, 0.05)' : 'rgba(0, 255, 135, 0.05)',
                  border: `1.5px solid ${dictationStatus === 'incorrect' ? 'rgba(255, 0, 122, 0.2)' : 'rgba(0, 255, 135, 0.2)'}`,
                  borderRadius: '24px',
                  padding: '16px 20px',
                  textAlign: 'center',
                  boxShadow: `0 8px 30px ${dictationStatus === 'incorrect' ? 'rgba(255, 0, 122, 0.08)' : 'rgba(0, 255, 135, 0.08)'}`
                }}
              >
                <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1.2px', marginBottom: '4px' }}>
                  美文字判定評価
                </div>
                <div style={{ fontSize: '1.8rem', fontWeight: '950', color: dictationStatus === 'incorrect' ? '#ff007a' : '#00ff87', margin: '2px 0' }}>
                  {score.rating}
                </div>
                <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#fff' }}>
                  美観再現スコア: <span style={{ color: dictationStatus === 'incorrect' ? '#ff007a' : '#00ff87' }}>{score.percentage}%</span>
                </div>

                {/* Mode specific feedback inside result card */}
                {trainerMode === 'word' && (
                  <div style={{ marginTop: '8px', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '8px' }}>
                    {score.percentage >= 70 ? (
                      <div>
                        <div style={{ color: '#00ff87', fontWeight: 'bold', fontSize: '0.8rem' }}>合格！🎉</div>
                        {currentWordCharIndex < selectedWord.word.length - 1 ? (
                          <button
                            onClick={handleNextWordChar}
                            style={{
                              marginTop: '6px',
                              background: 'linear-gradient(135deg, #00FF87, #00E5FF)',
                              color: '#070816',
                              border: 'none',
                              padding: '5px 12px',
                              borderRadius: '8px',
                              fontWeight: '900',
                              fontSize: '0.78rem',
                              cursor: 'pointer'
                            }}
                          >
                            次の文字へ ➡️
                          </button>
                        ) : (
                          <div style={{ color: '#ffd700', fontWeight: 'black', fontSize: '0.85rem', marginTop: '4px' }}>
                            🎉 単語コンプリートボーナス！
                          </div>
                        )}
                      </div>
                    ) : (
                      <div>
                        <div style={{ color: '#ff007a', fontWeight: 'bold', fontSize: '0.8rem' }}>70%以上で合格です</div>
                        <button
                          onClick={handleClear}
                          style={{
                            marginTop: '6px',
                            background: 'rgba(255,255,255,0.08)',
                            color: '#fff',
                            border: '1px solid rgba(255,255,255,0.12)',
                            padding: '4px 10px',
                            borderRadius: '8px',
                            fontWeight: 'bold',
                            fontSize: '0.75rem',
                            cursor: 'pointer'
                          }}
                        >
                          書き直す ✍️
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {trainerMode === 'dictation' && (
                  <div style={{ marginTop: '8px', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '8px', fontSize: '0.8rem' }}>
                    {dictationStatus === 'correct' ? (
                      <div style={{ color: '#00ff87', fontWeight: 'bold' }}>
                        正解！(65%以上クリア) 🌟
                        {isHintUsed && <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.72rem', fontWeight: 'normal', marginTop: '2px' }}>※ヒント使用につきコイン半減</div>}
                      </div>
                    ) : (
                      <div style={{ color: '#ff007a', fontWeight: 'bold' }}>
                        不正解！(65%未満) 精進しましょう！
                      </div>
                    )}
                  </div>
                )}

                {(!wordCompleted || trainerMode !== 'word') && (
                  <div style={{ fontSize: '0.78rem', color: '#ffd700', fontWeight: 'bold', marginTop: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                    <span>🪙</span>
                    <span>
                      コイン獲得: +{score.percentage >= 93 ? '8' : (score.percentage >= 85 ? '5' : (score.percentage >= 70 ? '4' : (score.percentage >= 45 ? '3' : '1')))} G-Coins!
                    </span>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Word Completed Big Success Celebration Card */}
          {trainerMode === 'word' && wordCompleted && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              style={{
                background: 'linear-gradient(135deg, rgba(0, 255, 135, 0.15), rgba(0, 229, 255, 0.15))',
                border: '2.5px solid #00ff87',
                borderRadius: '24px',
                padding: '20px',
                textAlign: 'center',
                boxShadow: '0 10px 30px rgba(0, 255, 135, 0.25)'
              }}
            >
              <span style={{ fontSize: '2.5rem' }}>👑</span>
              <h3 style={{ margin: '8px 0 2px 0', fontSize: '1.25rem', fontWeight: '950', color: '#00ff87' }}>単語クリア！</h3>
              <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)', margin: '0 0 10px 0', lineHeight: 1.4 }}>
                単語「{selectedWord.word}」の全文字を美しく書き終えました！
              </p>
              
              <div style={{
                background: 'rgba(0,0,0,0.3)',
                padding: '6px 12px',
                borderRadius: '12px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.82rem',
                color: '#ffd700',
                fontWeight: 'bold',
                marginBottom: '14px'
              }}>
                <span>🪙 単語ボーナス:</span>
                <span>+{selectedWord.word.length * 5} G-Coins!</span>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={handleResetWord}
                  style={{
                    flex: 1,
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#fff',
                    padding: '8px 0',
                    borderRadius: '10px',
                    fontWeight: 'bold',
                    fontSize: '0.78rem',
                    cursor: 'pointer'
                  }}
                >
                  もう一度練習
                </button>
              </div>
            </motion.div>
          )}

        </div>

      </div>
    </motion.div>
  );
}
