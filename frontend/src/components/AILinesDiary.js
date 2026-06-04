import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { db, ai } from '../firebase';
import { getGenerativeModel } from 'firebase/ai';
import { doc, setDoc, collection, addDoc, getDocs, query, orderBy } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';

// 30 N5 Daily Diary Prompts
const DIARY_PROMPTS = [
  { day: 1, topic: '自己紹介 (Self Introduction)', prompt: 'Introduce yourself. Write your name, age, or where you are from in Japanese.', example: '私の名前はソヤです。カナダから来ました。' },
  { day: 2, topic: '私の家族 (My Family)', prompt: 'Write a sentence about your family. How many people, or who are they?', example: '家族は三人です。父と母がいます。' },
  { day: 3, topic: '好きな食べ物 (Favorite Food)', prompt: 'What is your favorite food? Why do you like it?', example: '私はお寿司が一番好きです。とても美味しいです。' },
  { day: 4, topic: '今日の天気 (Today\'s Weather)', prompt: 'How is the weather today? Is it warm, cold, sunny, or raining?', example: '今日は晴れです。少し暑いです。' },
  { day: 5, topic: '週末の予定 (Weekend Plans)', prompt: 'What will you do this weekend? Who will you go with?', example: '土曜日に友達と映画を見に行きます。' },
  { day: 6, topic: '私の趣味 (My Hobby)', prompt: 'What is your favorite hobby or what do you like to do in your free time?', example: '私の趣味は本を読むことです。' },
  { day: 7, topic: '朝ごはん (Breakfast)', prompt: 'What did you eat for breakfast today? What did you drink?', example: '朝ごhaんにパンと卵を食べました。コーヒーも飲みました。' },
  { day: 8, topic: '私の部屋 (My Room)', prompt: 'Describe your bedroom. What items are inside?', example: '私の部屋に大きい机とベッドがあります。' },
  { day: 9, topic: '好きな音楽 (Favorite Music)', prompt: 'What kind of music or band do you listen to?', example: '私は日本のポップスがとても好きです。' },
  { day: 10, topic: '昨日の出来事 (Yesterday\'s Events)', prompt: 'What did you do yesterday evening?', example: '昨日の夜は日本語を三時間勉強しました。' }
];

export default function AILinesDiary({ onClose }) {
  const { user, coins, setCoins, uiLang } = useContext(AppContext);
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [userText, setUserText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [diaryHistory, setDiaryHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('write'); // 'write' or 'history'
  
  // Confidence & Click-Dictionary tooltip states (Task 152, 158)
  const [confidence, setConfidence] = useState(80);
  const [selectedPosWord, setSelectedPosWord] = useState(null);
  const [copiedShareLink, setCopiedShareLink] = useState(false);

  const activePrompt = DIARY_PROMPTS[selectedDayIdx];

  // Fetch past diary history from Firestore
  const fetchDiaryHistory = async () => {
    if (!user) return;
    try {
      const q = query(collection(db, 'users', user.uid, 'diaries'), orderBy('timestamp', 'desc'));
      const querySnapshot = await getDocs(q);
      const items = [];
      querySnapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() });
      });
      setDiaryHistory(items);
    } catch (err) {
      console.error('Error fetching diary history:', err);
    }
  };

  useEffect(() => {
    fetchDiaryHistory();
  }, [user, activeTab]);

  const handleSubmitDiary = async () => {
    if (!userText.trim()) {
      alert('Please write something first!');
      return;
    }

    const key = process.env.REACT_APP_GEMINI_API_KEY;
    if (!key) {
      alert('Gemini API key is missing. Please check your configuration.');
      return;
    }

    setIsSubmitting(true);
    setResult(null);

    // Advanced prompt request parts_of_speech & character diff matching (Task 151, 155)
    const promptStr = `You are a supportive Japanese N5 teacher. The user is a beginner learning Japanese. 
They were asked to write a single N5-level sentence about the topic: "${activePrompt.topic}" (Prompt: ${activePrompt.prompt}).
User's submitted Japanese sentence: "${userText}"

Evaluate the sentence. 
1. Is it mostly correct? (is_correct: true/false)
2. Provide a grammatically correct, natural Japanese version at an N5/beginner level. (corrected_sentence: string)
3. Provide a clear bilingual explanation (in English and Japanese) of any particle errors, verb conjugations, vocabulary suggestions, or why it was already perfect. (explanation: string)
4. Provide the English translation of the corrected Japanese sentence. (translation: string)
5. Award a score from 0 to 100 based on grammatical correctness, spelling, and relevance to the topic. (score: number)
6. Parse each word/element in the CORRECTED sentence into parts of speech. Color-coding details:
   - pos options: "noun" | "particle" | "verb" | "adjective" | "auxiliary"
   - meaning: direct English meaning of that segment
   - jlpt: target JLPT level (e.g. N5, N4)
7. Create character-by-character diff chunks comparing draft (original) and corrected sentence:
   - type options: "common" (unchanged) | "added" (in corrected but not original) | "deleted" (in original but not corrected)

You MUST respond in EXACTLY this JSON format:
{
  "is_correct": boolean,
  "corrected_sentence": "string",
  "explanation": "string",
  "translation": "string",
  "score": number,
  "parts_of_speech": [
    { "word": "string", "pos": "string", "meaning": "string", "jlpt": "string" }
  ],
  "diff_chunks": [
    { "text": "string", "type": "string" }
  ]
}`;

    try {
      const model = getGenerativeModel(ai, {
        model: "gemini-3.5-flash",
        generationConfig: { responseMimeType: 'application/json' }
      });
      const result = await model.generateContent(promptStr);
      let text = result.response.text().trim();
      
      if (text.includes('```json')) text = text.split('```json')[1].split('```')[0].trim();
      else if (text.includes('```')) text = text.split('```')[1].split('```')[0].trim();

      const parsedResult = JSON.parse(text);
      setResult(parsedResult);

      // Save to Firestore history
      if (user) {
        const diaryData = {
          dayNum: activePrompt.day,
          topic: activePrompt.topic,
          prompt: activePrompt.prompt,
          userInput: userText,
          correctedText: parsedResult.corrected_sentence,
          explanation: parsedResult.explanation,
          translation: parsedResult.translation,
          score: parsedResult.score,
          isCorrect: parsedResult.is_correct,
          confidence: confidence, // Saved Task 158
          partsOfSpeech: parsedResult.parts_of_speech || [], // Saved Task 151
          diffChunks: parsedResult.diff_chunks || [], // Saved Task 155
          timestamp: Date.now()
        };
        await addDoc(collection(db, 'users', user.uid, 'diaries'), diaryData);

        // Award premium bonus coins: 8 coins for writing a diary entry!
        const reward = 8;
        const newGlobalCoins = (coins || 0) + reward;
        setCoins(newGlobalCoins);
        await setDoc(doc(db, "users", user.uid), { coins: newGlobalCoins }, { merge: true });
      }

    } catch (e) {
      console.error('AI Diary Correction failed:', e);
      alert('AI Correction encountered an error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyShareText = () => {
    if (!result) return;
    const shareStr = `📝 【AI作文合格カード】
Topic: ${activePrompt.topic}
My Draft: "${userText}"
AI N5 Corrected: "${result.corrected_sentence}"
AI Score: 🌟 ${result.score}%
Learn Japanese online with Project Eagle! 🦅`;
    navigator.clipboard.writeText(shareStr);
    setCopiedShareLink(true);
    setTimeout(() => setCopiedShareLink(false), 2500);
  };

  const diaryStyles = `
    .diary-backdrop {
      background: radial-gradient(circle at top, #0f172a 0%, #060919 100%) !important;
      backdrop-filter: blur(20px) !important;
      font-family: 'Outfit', 'Inter', sans-serif !important;
    }
    .diary-panel {
      background: rgba(16, 22, 48, 0.65) !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      border-radius: 24px !important;
      padding: 24px !important;
      box-shadow: 0 25px 50px rgba(0,0,0,0.4) !important;
      backdrop-filter: blur(20px) !important;
      width: 100% !important;
      max-width: 768px !important;
      box-sizing: border-box !important;
    }
    .diary-tab-bar {
      display: flex !important;
      background: rgba(255, 255, 255, 0.03) !important;
      border: 1px solid rgba(255, 255, 255, 0.05) !important;
      border-radius: 12px !important;
      padding: 6px !important;
      margin-bottom: 24px !important;
    }
    .diary-tab-btn {
      flex: 1 !important;
      font-weight: 800 !important;
      font-size: 0.85rem !important;
      padding: 10px 0 !important;
      border-radius: 8px !important;
      border: none !important;
      cursor: pointer !important;
      transition: all 0.25s ease !important;
      background: transparent !important;
      color: #94a3b8 !important;
    }
    .diary-tab-btn:hover {
      color: #fff !important;
    }
    .diary-tab-btn-active {
      background: linear-gradient(135deg, #fbbf24, #f97316) !important;
      color: #0f172a !important;
      box-shadow: 0 4px 12px rgba(245, 158, 11, 0.25) !important;
    }
    .diary-card {
      background: rgba(12, 16, 36, 0.6) !important;
      border: 1px solid rgba(255, 255, 255, 0.05) !important;
      border-radius: 16px !important;
      padding: 20px !important;
      position: relative !important;
      overflow: hidden !important;
      box-sizing: border-box !important;
    }
    .diary-textarea {
      width: 100% !important;
      background: rgba(12, 16, 36, 0.6) !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      border-radius: 16px !important;
      padding: 16px !important;
      font-size: 1.05rem !important;
      font-weight: 700 !important;
      color: #00FF87 !important;
      outline: none !important;
      transition: all 0.25s ease !important;
      resize: none !important;
      box-sizing: border-box !important;
    }
    .diary-textarea:focus {
      border-color: rgba(245, 158, 11, 0.5) !important;
      box-shadow: 0 0 12px rgba(245, 158, 11, 0.2) !important;
    }
    .diary-textarea::placeholder {
      color: #4b5563 !important;
    }
    .diary-btn-submit {
      background: linear-gradient(to right, #fbbf24, #f97316) !important;
      border: none !important;
      color: #0f172a !important;
      font-weight: 900 !important;
      padding: 14px 0 !important;
      border-radius: 12px !important;
      cursor: pointer !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 8px !important;
      box-shadow: 0 4px 15px rgba(245, 158, 11, 0.2) !important;
      transition: all 0.2s ease !important;
    }
    .diary-btn-submit:hover:not(:disabled) {
      transform: translateY(-2px) !important;
      box-shadow: 0 6px 20px rgba(245, 158, 11, 0.3) !important;
    }
    .diary-btn-secondary {
      background: rgba(255, 255, 255, 0.03) !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      color: #fff !important;
      font-weight: 700 !important;
      padding: 14px 0 !important;
      border-radius: 12px !important;
      cursor: pointer !important;
      transition: all 0.2s ease !important;
    }
    .diary-btn-secondary:hover {
      background: rgba(255, 255, 255, 0.08) !important;
      border-color: rgba(255, 255, 255, 0.15) !important;
    }
    .diary-result-panel {
      background: rgba(12, 16, 36, 0.6) !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      border-radius: 16px !important;
      padding: 20px !important;
      display: flex !important;
      flex-direction: column !important;
      gap: 16px !important;
      box-sizing: border-box !important;
    }
    .diary-badge {
      background: rgba(245, 158, 11, 0.15) !important;
      color: #fbbf24 !important;
      font-weight: 900 !important;
      font-size: 0.75rem !important;
      padding: 4px 10px !important;
      border-radius: 6px !important;
      border: 1px solid rgba(245, 158, 11, 0.3) !important;
    }
    .diary-slider-btn {
      font-size: 10px !important;
      width: 24px !important;
      height: 24px !important;
      border-radius: 6px !important;
      font-weight: 700 !important;
      border: none !important;
      cursor: pointer !important;
      transition: all 0.2s ease !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      flex-shrink: 0 !important;
      background: rgba(255, 255, 255, 0.03) !important;
      color: #9ca3af !important;
    }
    .diary-slider-btn:hover {
      background: rgba(255, 255, 255, 0.08) !important;
      color: #fff !important;
    }
    .diary-slider-btn-active {
      background: #fbbf24 !important;
      color: #0f172a !important;
      font-weight: 900 !important;
    }
    .diary-scrollbar::-webkit-scrollbar {
      width: 6px !important;
      height: 6px !important;
    }
    .diary-scrollbar::-webkit-scrollbar-track {
      background: transparent !important;
    }
    .diary-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.1) !important;
      border-radius: 10px !important;
    }
  `;

  // Draw Confidence Graph Line Chart (Task 158)
  const renderConfidenceChart = () => {
    const historicalData = [...diaryHistory].reverse();
    if (historicalData.length < 2) return null;

    const width = 640;
    const height = 120;
    const padding = 20;

    const points = historicalData.map((d, index) => {
      const x = padding + (index / (historicalData.length - 1)) * (width - 2 * padding);
      const conf = d.confidence !== undefined ? d.confidence : 50;
      const y = height - padding - (conf / 100) * (height - 2 * padding);
      return { x, y, conf, day: d.dayNum };
    });

    const pathData = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

    return (
      <div style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.05)',
        borderRadius: '16px',
        padding: '16px',
        marginBottom: '20px'
      }}>
        <div style={{ fontSize: '0.8rem', fontWeight: '900', color: '#fbbf24', marginBottom: '8px', letterSpacing: '0.5px' }}>
          📈 CONFIDENCE GROWTH CURVE (自己自信度推移グラフ)
        </div>
        <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} style={{ overflow: 'visible' }}>
          {/* Grid lines */}
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          
          {/* Path Line */}
          <path d={pathData} fill="none" stroke="url(#conf-grad)" strokeWidth="3" style={{ filter: 'drop-shadow(0 2px 5px rgba(251,191,36,0.3))' }} />
          
          {/* Gradient Def */}
          <defs>
            <linearGradient id="conf-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="50%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#00FF87" />
            </linearGradient>
          </defs>

          {/* Dots */}
          {points.map((p, idx) => (
            <g key={idx}>
              <circle cx={p.x} cy={p.y} r="5" fill="#fff" stroke="#fbbf24" strokeWidth="2" />
              <text x={p.x} y={p.y - 8} fontSize="9" fontWeight="bold" fill="#ffd700" textAnchor="middle">
                {p.conf}%
              </text>
              <text x={p.x} y={height - 4} fontSize="8" fill="rgba(255,255,255,0.4)" textAnchor="middle">
                D{p.day}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 diary-backdrop z-[9999] flex flex-col items-center justify-start overflow-y-auto px-4 py-8 text-white select-none"
      style={{ zIndex: 9999 }}
    >
      <style>{diaryStyles}</style>

      {/* Container */}
      <div className="diary-panel">
        
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', paddingBottom: '16px', marginBottom: '24px' }}>
          <div>
            <span style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', color: '#fbbf24', border: '1px solid rgba(245, 158, 11, 0.3)', fontSize: '0.75rem', padding: '4px 12px', borderRadius: '9999px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              ⛩️ N5 Premium Academy
            </span>
            <h1 style={{ fontSize: '1.6rem', fontWeight: '900', background: 'linear-gradient(to right, #fbbf24, #f43f5e, #60efff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginTop: '6px', marginBottom: 0 }}>
              AI Sentence Diary (AI 1行日記・添削アリーナ)
            </h1>
          </div>
          <button
            onClick={onClose}
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '1.125rem',
              color: '#fff',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            ✕
          </button>
        </div>

        {/* Tab switchers */}
        <div className="diary-tab-bar">
          <button
            onClick={() => {
              setActiveTab('write');
              setResult(null);
            }}
            className={`diary-tab-btn ${activeTab === 'write' ? 'diary-tab-btn-active' : ''}`}
          >
            ✍️ Write Daily Entry
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`diary-tab-btn ${activeTab === 'history' ? 'diary-tab-btn-active' : ''}`}
          >
            📚 Diary Archive ({diaryHistory.length})
          </button>
        </div>

        {activeTab === 'write' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Prompt Card Selector */}
            <div className="diary-card">
              <div style={{ position: 'absolute', top: '8px', right: '12px', fontSize: '9px', color: '#6b7280', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Active Topic Slot
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <span className="diary-badge">
                  DAY {activePrompt.day}
                </span>
                <h3 style={{ fontSize: '1rem', fontWeight: '900', color: '#fde047', margin: 0 }}>{activePrompt.topic}</h3>
              </div>

              <p style={{ fontSize: '0.75rem', color: '#e5e7eb', fontWeight: '600', marginBottom: '16px', lineHeight: '1.6', margin: '0 0 16px 0' }}>
                📢 {activePrompt.prompt}
              </p>

              <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', padding: '12px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)', fontSize: '11px', color: '#9ca3af', fontStyle: 'italic' }}>
                <span style={{ fontWeight: '800', color: '#fbbf24', display: 'block', fontStyle: 'normal', marginBottom: '2px' }}>💡 Writing Example:</span>
                "{activePrompt.example}"
              </div>

              {/* Day selection slider */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '16px', paddingTop: '12px', borderTop: '1px solid rgba(255, 255, 255, 0.05)', gap: '8px' }}>
                <span style={{ fontSize: '10px', color: '#6b7280', fontWeight: '900', textTransform: 'uppercase' }}>Change Day:</span>
                <div className="diary-scrollbar" style={{ display: 'flex', gap: '6px', overflowX: 'auto', maxWidth: '360px', paddingBottom: '4px' }}>
                  {DIARY_PROMPTS.map((p, idx) => (
                    <button
                      key={p.day}
                      onClick={() => {
                        setSelectedDayIdx(idx);
                        setUserText('');
                        setResult(null);
                      }}
                      className={`diary-slider-btn ${selectedDayIdx === idx ? 'diary-slider-btn-active' : ''}`}
                    >
                      {p.day}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Input Form */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: '900', color: '#fbbf24', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                ✍️ Write your Japanese sentence below (Hiragana/Kanji allowed):
              </label>
              <textarea
                value={userText}
                onChange={(e) => setUserText(e.target.value)}
                placeholder="e.g. 私の名前はソヤです。日本語がすきです。"
                maxLength={120}
                rows={3}
                className="diary-textarea"
              />
              
              {/* Confidence Level Slider (Task 158) */}
              <div style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '12px',
                padding: '12px 16px',
                marginTop: '5px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#fbbf24', fontWeight: 'bold' }}>
                  <span>自己評価自信度 (Confidence level):</span>
                  <span>{confidence}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={confidence}
                  onChange={(e) => setConfidence(parseInt(e.target.value))}
                  style={{
                    width: '100%',
                    accentColor: '#fbbf24',
                    marginTop: '8px',
                    cursor: 'pointer'
                  }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '10px', color: '#6b7280', fontWeight: '600' }}>
                <span>Try to use particles like は, が, を, に correctly!</span>
                <span>{userText.length}/120 characters</span>
              </div>
            </div>

            {/* Action buttons */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', paddingTop: '8px' }}>
              <button
                onClick={handleSubmitDiary}
                disabled={isSubmitting || !userText.trim()}
                className="diary-btn-submit"
              >
                {isSubmitting ? (
                  <>
                    <span style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid #0f172a', borderTopColor: 'transparent', animation: 'spin 1s linear infinite' }} />
                    AI Analyzing Grammar...
                  </>
                ) : (
                  '🤖 Submit to AI Teacher'
                )}
              </button>
              <button
                onClick={() => setUserText(activePrompt.example)}
                className="diary-btn-secondary"
              >
                📋 Load Writing Prompt Hint
              </button>
            </div>

            {/* Correction Result Board */}
            <AnimatePresence>
              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="diary-result-panel"
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', paddingBottom: '8px' }}>
                    <span style={{ fontSize: '10px', fontWeight: '900', color: '#fbbf24', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                      📝 AI Grading Assessment Report
                    </span>
                    <span style={{ fontSize: '12px', fontWeight: '900', color: '#00FF87', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      🪙 +8G Writing Bonus Claimed!
                    </span>
                  </div>

                  {/* Score circle / Banner */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', backgroundColor: 'rgba(255, 255, 255, 0.03)', padding: '12px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                    <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'linear-gradient(135deg, #fbbf24, #f97316)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', color: '#0f172a', fontSize: '1.125rem', boxShadow: '0 4px 12px rgba(245,158,11,0.2)' }}>
                      {result.score}%
                    </div>
                    <div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#9ca3af', display: 'block' }}>Grammar Score Match</span>
                      <h4 style={{ fontSize: '0.875rem', fontWeight: '900', color: '#fff', margin: '2px 0 0 0' }}>
                        {result.is_correct ? '👑 EXCELLENT STRUCTURAL WRITING!' : '👍 GREAT TRY! SEE AI FEEDBACK'}
                      </h4>
                    </div>
                  </div>

                  {/* Character Diff visualizer (Task 155) */}
                  {result.diff_chunks && (
                    <div style={{
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      borderRadius: '14px',
                      padding: '14px 16px',
                      textAlign: 'left'
                    }}>
                      <span style={{ fontSize: '9px', fontWeight: '900', color: '#fbbf24', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>
                        ⚖️ DIFFERENCE GRAPH COMPARISON (差分対比比較)
                      </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2px', fontSize: '1.1rem', fontWeight: 'bold' }}>
                        {result.diff_chunks.map((chunk, idx) => {
                          let color = '#fff';
                          let bg = 'transparent';
                          let decoration = 'none';

                          if (chunk.type === 'added') {
                            color = '#10b981';
                            bg = 'rgba(16,185,129,0.12)';
                          } else if (chunk.type === 'deleted') {
                            color = '#f43f5e';
                            bg = 'rgba(244,63,94,0.12)';
                            decoration = 'line-through';
                          }

                          return (
                            <span
                              key={idx}
                              style={{
                                color,
                                backgroundColor: bg,
                                textDecoration: decoration,
                                padding: '2px 4px',
                                borderRadius: '4px',
                                transition: 'all 0.2s'
                              }}
                            >
                              {chunk.text}
                            </span>
                          );
                        })}
                      </div>
                      <div style={{ display: 'flex', gap: '15px', marginTop: '10px', fontSize: '10px', color: 'rgba(255,255,255,0.4)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: '8px', height: '8px', background: '#10b981', borderRadius: '50%' }} /> 追加 (Added)</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: '8px', height: '8px', background: '#f43f5e', borderRadius: '50%' }} /> 削除 (Deleted)</span>
                      </div>
                    </div>
                  )}

                  {/* NLP highlighted parts of speech (Task 151) with clicked popups (Task 152) */}
                  {result.parts_of_speech && (
                    <div style={{
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      borderRadius: '14px',
                      padding: '14px 16px',
                      textAlign: 'left'
                    }}>
                      <span style={{ fontSize: '9px', fontWeight: '900', color: '#60efff', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>
                        🏷️ INTERACTIVE PARTS OF SPEECH (品詞分解・クリック辞書連携)
                      </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {result.parts_of_speech.map((item, idx) => {
                          let posColor = 'rgba(255, 255, 255, 0.05)';
                          let border = 'rgba(255, 255, 255, 0.15)';
                          let text = '#fff';

                          if (item.pos.includes('noun') || item.pos.includes('名詞')) {
                            posColor = 'rgba(56, 189, 248, 0.12)';
                            border = 'rgba(56, 189, 248, 0.4)';
                            text = '#38bdf8';
                          } else if (item.pos.includes('particle') || item.pos.includes('助詞')) {
                            posColor = 'rgba(244, 63, 94, 0.12)';
                            border = 'rgba(244, 63, 94, 0.4)';
                            text = '#f43f5e';
                          } else if (item.pos.includes('verb') || item.pos.includes('動詞')) {
                            posColor = 'rgba(168, 85, 247, 0.12)';
                            border = 'rgba(168, 85, 247, 0.4)';
                            text = '#a855f7';
                          } else if (item.pos.includes('adj') || item.pos.includes('形容詞')) {
                            posColor = 'rgba(16, 185, 129, 0.12)';
                            border = 'rgba(16, 185, 129, 0.4)';
                            text = '#10b981';
                          }

                          return (
                            <div key={idx} style={{ position: 'relative' }}>
                              <button
                                onClick={() => setSelectedPosWord(selectedPosWord === idx ? null : idx)}
                                style={{
                                  background: posColor,
                                  border: `1.5px solid ${border}`,
                                  color: text,
                                  padding: '6px 12px',
                                  borderRadius: '10px',
                                  fontSize: '0.85rem',
                                  fontWeight: 'bold',
                                  cursor: 'pointer',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '4px'
                                }}
                              >
                                <span>{item.word}</span>
                                <span style={{ fontSize: '0.62rem', opacity: 0.6 }}>({item.pos})</span>
                              </button>

                              {/* Quick Dict Popup Ballon */}
                              {selectedPosWord === idx && (
                                <div style={{
                                  position: 'absolute',
                                  bottom: '100%',
                                  left: '50%',
                                  transform: 'translateX(-50%) translateY(-8px)',
                                  background: 'rgba(16, 22, 48, 0.98)',
                                  border: '1.5px solid rgba(96, 239, 255, 0.4)',
                                  borderRadius: '12px',
                                  padding: '10px 14px',
                                  width: '180px',
                                  boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                                  zIndex: 100,
                                  fontSize: '0.8rem',
                                  textAlign: 'left',
                                  color: '#fff'
                                }}>
                                  <div style={{ fontWeight: '900', color: '#60efff', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '3px', marginBottom: '5px' }}>
                                    {item.word}
                                  </div>
                                  <div style={{ color: '#e2e8f0', marginBottom: '3px' }}><strong>Def:</strong> {item.meaning}</div>
                                  <div style={{ color: '#94a3b8' }}><strong>Level:</strong> {item.jlpt || 'N5'}</div>
                                  
                                  {/* Arrow */}
                                  <div style={{
                                    position: 'absolute',
                                    top: '100%',
                                    left: '50%',
                                    marginLeft: '-6px',
                                    borderWidth: '6px',
                                    borderStyle: 'solid',
                                    borderColor: 'rgba(16, 22, 48, 0.98) transparent transparent transparent'
                                  }} />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Translation */}
                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', padding: '12px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                    <span style={{ fontSize: '9px', fontWeight: '900', color: '#6b7280', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>Translation</span>
                    <p style={{ fontSize: '0.75rem', color: '#d1d5db', fontStyle: 'italic', margin: 0 }}>"{result.translation}"</p>
                  </div>

                  {/* Explanation markup */}
                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span style={{ fontSize: '10px', fontWeight: '900', color: '#fbbf24', textTransform: 'uppercase' }}>
                      🎓 Grammar, Particles & Spelling Explanation:
                    </span>
                    <p style={{ fontSize: '0.75rem', color: '#d1d5db', lineHeight: '1.6', margin: 0, whiteSpace: 'pre-wrap' }}>
                      {result.explanation}
                    </p>
                  </div>

                  {/* Dynamic SNS Certificate graduation banner (Task 160) */}
                  <div style={{
                    marginTop: '10px',
                    background: 'linear-gradient(135deg, rgba(251,191,36,0.06), rgba(96,239,255,0.06))',
                    border: '2px solid rgba(251,191,36,0.3)',
                    borderRadius: '20px',
                    padding: '24px',
                    textAlign: 'center',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                    {/* Stamp overlay */}
                    <div style={{
                      position: 'absolute',
                      right: '15px',
                      bottom: '15px',
                      width: '80px',
                      height: '80px',
                      borderRadius: '50%',
                      border: '3px double rgba(251,191,36,0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      color: 'rgba(251,191,36,0.6)',
                      fontWeight: 'bold',
                      transform: 'rotate(-15deg)',
                      pointerEvents: 'none'
                    }}>
                      AI APPROVED
                    </div>

                    <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>📜</div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#fbbf24', margin: '0 0 4px 0' }}>
                      N5 COMPOSITION GRADUATION CERTIFICATE
                    </h3>
                    <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', margin: '0 0 16px 0' }}>
                      AI Sentence Diary - Day {activePrompt.day} Topic Completed
                    </p>

                    <div style={{
                      background: 'rgba(255,255,255,0.03)',
                      borderRadius: '12px',
                      padding: '12px 16px',
                      fontSize: '0.88rem',
                      fontStyle: 'italic',
                      lineHeight: '1.5',
                      marginBottom: '20px',
                      color: '#00FF87'
                    }}>
                      "{result.corrected_sentence}"
                    </div>

                    <button
                      onClick={copyShareText}
                      style={{
                        background: 'linear-gradient(45deg, #fbbf24, #f97316)',
                        border: 'none',
                        color: '#0f172a',
                        padding: '10px 24px',
                        borderRadius: '30px',
                        fontSize: '0.85rem',
                        fontWeight: '900',
                        cursor: 'pointer',
                        boxShadow: '0 5px 15px rgba(245,158,11,0.3)',
                        transition: 'all 0.2s'
                      }}
                    >
                      {copiedShareLink ? '✅ Invitation Copied!' : '🦋 Share Graduation Stamp Card'}
                    </button>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>

          </div>
        ) : (
          /* HISTORY TAB */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Confidence Graph (Task 158) */}
            {renderConfidenceChart()}

            <div className="diary-scrollbar" style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxHeight: '400px', overflowY: 'auto', paddingRight: '4px' }}>
              {diaryHistory.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '48px 0', color: '#6b7280', display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
                  <span style={{ fontSize: '3rem' }}>📖</span>
                  <h3 style={{ fontSize: '1rem', fontWeight: '800', color: '#9ca3af', margin: 0 }}>No diaries saved yet</h3>
                  <p style={{ fontSize: '0.75rem', color: '#4b5563', maxWidth: '320px', margin: '0 auto', lineHeight: '1.6' }}>
                    Write your first 1-sentence Japanese daily diary in the "Write Daily Entry" tab, and submit it to the AI for grading!
                  </p>
                </div>
              ) : (
                diaryHistory.map((item) => (
                  <div key={item.id} className="diary-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '18px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', paddingBottom: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span className="diary-badge" style={{ fontSize: '10px', padding: '2px 8px' }}>
                          DAY {item.dayNum}
                        </span>
                        <h4 style={{ fontSize: '0.75rem', fontWeight: '900', color: '#fff', margin: 0 }}>{item.topic}</h4>
                      </div>
                      <span style={{ fontSize: '10px', color: '#6b7280' }}>
                        {new Date(item.timestamp).toLocaleDateString()}
                      </span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                      <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', padding: '10px', borderRadius: '8px', fontSize: '0.75rem' }}>
                        <span style={{ fontSize: '8px', fontWeight: '900', color: '#6b7280', display: 'block', marginBottom: '2px' }}>My Draft</span>
                        <p style={{ color: '#d1d5db', fontWeight: '600', margin: 0 }}>{item.userInput}</p>
                      </div>
                      <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.03)', padding: '10px', borderRadius: '8px', fontSize: '0.75rem', border: '1px solid rgba(16, 185, 129, 0.05)' }}>
                        <span style={{ fontSize: '8px', fontWeight: '900', color: '#34d399', display: 'block', marginBottom: '2px' }}>Corrected N5</span>
                        <p style={{ color: '#6ee7b7', fontWeight: '900', margin: 0 }}>{item.correctedText}</p>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', paddingTop: '4px' }}>
                      <span style={{ fontSize: '10px', color: '#9ca3af', fontStyle: 'italic' }}>"{item.translation}"</span>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <span style={{ fontSize: '9px', fontWeight: '900', color: '#60efff', backgroundColor: 'rgba(96,239,255,0.1)', padding: '2px 8px', borderRadius: '4px' }}>
                          Confidence: {item.confidence !== undefined ? item.confidence : 50}%
                        </span>
                        <span style={{ fontSize: '9px', fontWeight: '900', color: '#fbbf24', backgroundColor: 'rgba(245, 158, 11, 0.1)', padding: '2px 8px', borderRadius: '4px' }}>
                          Score: {item.score}%
                        </span>
                      </div>
                    </div>

                    <details className="group" style={{ cursor: 'pointer', paddingTop: '4px' }}>
                      <summary style={{ fontSize: '10px', fontWeight: '900', color: '#38bdf8', outline: 'none', selectNone: 'none', listStyle: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <span>▶ View Explanation Breakdown</span>
                      </summary>
                      <p style={{ fontSize: '10px', color: '#9ca3af', lineHeight: '1.6', backgroundColor: 'rgba(255, 255, 255, 0.03)', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.05)', marginTop: '8px', margin: '8px 0 0 0', whiteSpace: 'pre-wrap' }}>
                        {item.explanation}
                      </p>
                    </details>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        <button
          onClick={onClose}
          className="diary-btn-secondary"
          style={{ width: '100%', marginTop: '24px' }}
        >
          Back to Academy Dashboard
        </button>

      </div>
    </motion.div>
  );
}
