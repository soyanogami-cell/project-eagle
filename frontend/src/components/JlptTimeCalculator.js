import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const JLPT_LEVELS = {
  N1: {
    totalTime: 170,
    testTime: 110,
    listeningTime: 60,
    sections: [
      { name: '文字・語彙 (Kanji & Vocab)', time: 25, questions: 25, id: 'vocab' },
      { name: '文法 (Grammar)', time: 20, questions: 20, id: 'grammar' },
      { name: '読解 (Reading Comprehension)', time: 65, questions: 26, id: 'reading' },
      { name: '聴解 (Listening Comprehension)', time: 60, questions: 24, id: 'listening' }
    ],
    strategyJa: '最難関のN1読解（65分）を攻略するためには、文字・語彙・文法を45分以内に解き切る必要があります。読解は長文からではなく、得意な短文・情報検索から解くのがコツです。',
    strategyEn: 'To conquer the N1 Reading (65 mins), you must clear the Kanji, Vocab, and Grammar in 45 mins. Start reading with short passages or info retrieval.'
  },
  N2: {
    totalTime: 155,
    testTime: 105,
    listeningTime: 50,
    sections: [
      { name: '文字・語彙 (Kanji & Vocab)', time: 25, questions: 30, id: 'vocab' },
      { name: '文法 (Grammar)', time: 15, questions: 24, id: 'grammar' },
      { name: '読解 (Reading)', time: 65, questions: 21, id: 'reading' },
      { name: '聴解 (Listening)', time: 50, questions: 21, id: 'listening' }
    ],
    strategyJa: 'N2読解は全21問。1問あたり平均3分のペース配分です。特に文法（15分）をスピード攻略し、読解に十分な時間（65分）を残すことが合否を分けます。',
    strategyEn: 'N2 Reading has 21 Qs. Speed through the grammar section in 15 mins to leave a massive 65-min block for Reading strategy.'
  },
  N3: {
    totalTime: 140,
    testTime: 70,
    listeningTime: 40,
    sections: [
      { name: '文字・語彙・文法 (Language Knowledge)', time: 25, questions: 35, id: 'vocab_grammar' },
      { name: '読解 (Reading Comprehension)', time: 45, questions: 16, id: 'reading' },
      { name: '聴解 (Listening)', time: 40, questions: 28, id: 'listening' }
    ],
    strategyJa: 'N3から試験時間に対する読解の文章量が急増します。知識分野を25分で解き、読解に45分を確保し、情報検索（最後の問い）は必ず5分以内に完答しましょう。',
    strategyEn: 'Text volume increases rapidly in N3. Spend only 25 mins on language knowledge to secure 45 mins for reading tasks.'
  },
  N4: {
    totalTime: 125,
    testTime: 60,
    listeningTime: 35,
    sections: [
      { name: '文字・語彙・文法 (Language Knowledge)', time: 30, questions: 40, id: 'vocab_grammar' },
      { name: '読解 (Reading)', time: 30, questions: 10, id: 'reading' },
      { name: '聴解 (Listening)', time: 35, questions: 28, id: 'listening' }
    ],
    strategyJa: 'N4では自動詞・他動詞の使い分けや敬語などの文法が鍵となります。知識問題を30分で素早く処理し、読解（10問）の精読に30分を充てましょう。',
    strategyEn: 'Focus on transitive/intransitive verbs and Keigo. Secure 30 mins for the 10 reading questions by completing vocabulary in 30 mins.'
  },
  N5: {
    totalTime: 90,
    testTime: 50,
    listeningTime: 30,
    sections: [
      { name: '文字・語彙・文法 (Language Knowledge)', time: 25, questions: 35, id: 'vocab_grammar' },
      { name: '読解 (Reading)', time: 25, questions: 6, id: 'reading' },
      { name: '聴解 (Listening)', time: 30, questions: 24, id: 'listening' }
    ],
    strategyJa: 'N5の読解は6問のみですが、初心者が丁寧に読むと時間が足りなくなります。助詞の接続に着目し、1問あたり4分ペースで落ち着いて解きましょう。',
    strategyEn: 'N5 reading has only 6 questions, but beginners can easily run out of time. Track particles closely and spend 4 mins per question.'
  }
};

const TARGETS = {
  BORDERLINE: { name: 'ギリギリ合格 (Pass)', ratio: 0.6, color: '#f1c40f' },
  SAFE: { name: '安全合格圏 (Safe)', ratio: 0.75, color: '#2ecc71' },
  HIGH: { name: '高得点合格 (High Score)', ratio: 0.9, color: '#3498db' }
 };

export default function JlptTimeCalculator() {
  const navigate = useNavigate();
  const location = useLocation();
  const isEn = location.pathname.endsWith('-en');

  const [level, setLevel] = useState('N2');
  const [targetKey, setTargetKey] = useState('SAFE');

  // Task 55 & 56: Customized timing (My Pace) local storage state
  const [customPace, setCustomPace] = useState({});
  const [focusCoefficient, setFocusCoefficient] = useState(1.0); // Task 59

  // Task 52: Active training stopwatch timer state
  const [timerSection, setTimerSection] = useState(null);
  const [timerValue, setTimerValue] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const stopWatchRef = useRef(null);

  const baseData = JLPT_LEVELS[level];
  const target = TARGETS[targetKey];

  // Load custom pace from localStorage on level change
  useEffect(() => {
    const saved = localStorage.getItem(`jlpt_custom_pace_${level}`);
    if (saved) {
      setCustomPace(JSON.parse(saved));
    } else {
      // Initialize with default pacing
      const initial = {};
      baseData.sections.forEach(s => {
        initial[s.id] = s.time;
      });
      setCustomPace(initial);
    }
  }, [level, baseData]);

  useEffect(() => {
    document.title = isEn ? 'JLPT Exam Time & Score Calculator | Project Eagle' : 'JLPT 合格時間配分＆目標正解数シミュレーター | Project Eagle';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', isEn ? 'Calculate your ideal JLPT time management and target scores based on your goal.' : 'あなたの目標スコアに応じたJLPT各大問の推奨時間配分と目標正解数を動的に算出・シミュレーションします。');
  }, [isEn]);

  // Task 52: Stopwatch Timer tick
  useEffect(() => {
    if (timerRunning) {
      stopWatchRef.current = setInterval(() => {
        setTimerValue(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(stopWatchRef.current);
    }
    return () => clearInterval(stopWatchRef.current);
  }, [timerRunning]);

  // Adjust section time manually (Task 55)
  const handlePaceChange = (sectionId, delta) => {
    setCustomPace(prev => {
      const current = prev[sectionId] || 10;
      const updatedValue = Math.max(5, Math.min(120, current + delta));
      const newPace = { ...prev, [sectionId]: updatedValue };
      return newPace;
    });
  };

  // Task 56: Save My Custom Pace
  const saveMyPace = () => {
    localStorage.setItem(`jlpt_custom_pace_${level}`, JSON.stringify(customPace));
    if (navigator.vibrate) navigator.vibrate(10);
    alert(isEn ? 'Custom pace successfully saved to My Pace!' : '微調整した時間配分を「マイペース」として保存しました！');
  };

  // Task 56: Reset My Custom Pace
  const resetMyPace = () => {
    const initial = {};
    baseData.sections.forEach(s => {
      initial[s.id] = s.time;
    });
    setCustomPace(initial);
    localStorage.removeItem(`jlpt_custom_pace_${level}`);
    if (navigator.vibrate) navigator.vibrate(10);
  };

  // Task 52: Start Section Stopwatch Timer
  const startSectionTimer = (sec) => {
    setTimerSection(sec);
    const targetSeconds = (customPace[sec.id] || sec.time) * 60;
    setTimerValue(targetSeconds);
    setTimerRunning(true);
  };

  const getFormattedTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Task 53: Google Calendar Quick Add URL Builder
  const getGoogleCalendarUrl = () => {
    const title = encodeURIComponent(`JLPT ${level} Speed Pacing Mock Exam`);
    const details = encodeURIComponent(
      `Pacing Plan calculated by Project Eagle:\n` +
      baseData.sections.map(s => `- ${s.name}: ${customPace[s.id] || s.time} min`).join('\n') +
      `\nTarget correct rate: ${target.ratio * 100}%\nConcentration Coefficient: ${focusCoefficient}x`
    );
    const startIso = new Date(Date.now() + 86400000 * 2).toISOString().replace(/-|:|\.\d\d\d/g, ""); // 2 days later
    const endIso = new Date(Date.now() + 86400000 * 2 + 10800000).toISOString().replace(/-|:|\.\d\d\d/g, ""); // + 3 hours
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startIso}/${endIso}&details=${details}&location=Exam%20Prep%20Room&sf=true&output=xml`;
  };

  // Task 54: Export ICS File with color configuration tags and notification alarm
  const handleIcsExport = () => {
    const nowStr = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Project Eagle//JLPT Calculator//EN',
      'BEGIN:VEVENT',
      `UID:jlpt-pace-${level}-${Date.now()}@projecteagle.com`,
      `DTSTAMP:${nowStr}`,
      `DTSTART:${nowStr}`,
      `SUMMARY:JLPT ${level} Mock Prep Time Strategy`,
      `DESCRIPTION:Ideal time pacing breakdown: ` + baseData.sections.map(s => `${s.name}: ${customPace[s.id] || s.time}m`).join(', '),
      'CATEGORIES:Education,Exam Prep',
      'COLOR:8', // Task 54: ICS spec standard blue color tag
      'BEGIN:VALARM',
      'TRIGGER:-PT15M', // Task 7: 15 minutes before trigger
      'ACTION:DISPLAY',
      'DESCRIPTION:Prepare your pencil! Your simulated mock exam starts in 15 minutes.',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `jlpt_${level.toLowerCase()}_time_strategy.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Task 60: Twitter Share text builder
  const shareOnX = () => {
    const text = isEn
      ? `Calculated my perfect JLPT ${level} pacing on Project Eagle! Reading: ${customPace.reading || 65} mins, Vocab: ${customPace.vocab || customPace.vocab_grammar || 25} mins. Targeted pass precision: ${target.ratio * 100}%. Calculate yours now!`
      : `Project Eagleの時間シミュレーターで、自分だけのJLPT ${level}合格時間戦略を設計しました！読解: ${customPace.reading || 65}分、語彙: ${customPace.vocab || customPace.vocab_grammar || 25}分。目標精度: ${target.ratio * 100}%！`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent('https://soya-eagle-online.web.app/guide/jlpt-time-calculator')}`;
    window.open(url, '_blank');
  };

  // Task 51: Dynamic SVG Pie Donut Chart calculations
  const renderDonutChart = () => {
    let totalCustomTime = 0;
    const slices = baseData.sections.map(s => {
      const minutes = customPace[s.id] || s.time;
      totalCustomTime += minutes;
      return { name: s.name, minutes };
    });

    let currentAngle = 0;
    const colors = ['#3498db', '#e74c3c', '#2ecc71', '#f1c40f'];

    return (
      <svg width="240" height="240" viewBox="0 0 32 32" style={{ transform: 'rotate(-90deg)', borderRadius: '50%' }}>
        {slices.map((slice, idx) => {
          const percentage = (slice.minutes / totalCustomTime) * 100;
          const strokeDash = `${percentage} ${100 - percentage}`;
          const strokeOffset = 100 - currentAngle + 25; // 25 is offset to align top
          currentAngle += percentage;

          return (
            <circle
              key={idx}
              r="15.915"
              cx="16"
              cy="16"
              fill="transparent"
              stroke={colors[idx % colors.length]}
              strokeWidth="4"
              strokeDasharray={strokeDash}
              strokeDashoffset={strokeOffset}
            />
          );
        })}
        {/* Center label */}
        <circle r="12" cx="16" cy="16" fill="var(--card-bg)" />
      </svg>
    );
  };

  // Task 59: Study days calculations with concentration coefficient
  const getRequiredStudyDays = () => {
    const baseDays = level === 'N1' ? 180 : level === 'N2' ? 120 : level === 'N3' ? 90 : 60;
    // High focus = faster, low focus = slower
    return Math.round(baseDays / focusCoefficient);
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)', fontFamily: '"Inter", Arial, sans-serif' }}>
      
      {/* Header */}
      <header style={{ padding: '16px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--card-border)', background: 'var(--card-bg)' }}>
        <div style={{ fontSize: '1.4rem', fontWeight: '900', cursor: 'pointer' }} onClick={() => navigate('/')}>🦅 Project Eagle</div>
        <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: 'linear-gradient(135deg, var(--primary), #00A6DF)', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '20px', fontWeight: '800', cursor: 'pointer' }}>
          {isEn ? 'Practice Free →' : '無料で練習する →'}
        </button>
      </header>

      <div style={{ maxWidth: '850px', margin: '0 auto', padding: '50px 20px 80px' }}>
        
        {/* Breadcrumb & Switcher */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '35px', fontSize: '0.9rem', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>🏠 Home</span>
            <span>/</span>
            <span style={{ cursor: 'pointer' }} onClick={() => navigate(isEn ? '/guide/jlpt-en' : '/guide/jlpt')}>{isEn ? 'JLPT Guide' : 'JLPT総合ガイド'}</span>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{isEn ? 'Time Calculator' : '時間配分シミュレーター'}</span>
          </div>

          <button
            onClick={() => navigate(isEn ? '/guide/jlpt-time-calculator' : '/guide/jlpt-time-calculator-en')}
            style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer' }}
          >
            🌐 {isEn ? '日本語版を読む' : 'Read in English'}
          </button>
        </div>

        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: '45px' }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '15px' }}>⏱️</div>
          <h1 style={{ fontSize: '2.3rem', fontWeight: '900', marginBottom: '16px', background: 'linear-gradient(135deg, var(--text-primary), var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {isEn ? 'JLPT Time & Score Strategy Calculator' : 'JLPT 合格時間配分＆目標正解数シミュレーター'}
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
            {isEn ? 'Select your target JLPT level and pass goal to dynamically calculate your ideal pacing and required correct answers.' : '目指すJLPTのレベルと目標合格精度を選択すると、本番試験の各大問に割くべき「推奨時間」と「目標正解数」を自動算出します。'}
          </p>
        </div>

        {/* Configuration Board */}
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '30px', boxShadow: '0 8px 32px rgba(0,0,0,0.05)', marginBottom: '40px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '25px' }}>
            {/* Level Selector */}
            <div>
              <label style={{ display: 'block', fontWeight: '800', fontSize: '0.95rem', marginBottom: '10px', color: 'var(--text-muted)' }}>
                {isEn ? '1. Select JLPT Level' : '1. 受験レベルの選択'}
              </label>
              <div style={{ display: 'flex', gap: '8px' }}>
                {['N5', 'N4', 'N3', 'N2', 'N1'].map(lvl => (
                  <button
                    key={lvl}
                    onClick={() => setLevel(lvl)}
                    style={{
                      flex: 1, padding: '12px 0', borderRadius: '12px', border: level === lvl ? 'none' : '1px solid var(--card-border)',
                      background: level === lvl ? 'var(--primary)' : 'var(--bg-color)',
                      color: level === lvl ? '#fff' : 'var(--text-primary)',
                      fontWeight: '800', cursor: 'pointer', transition: 'all 0.2s'
                    }}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Target Selector */}
            <div>
              <label style={{ display: 'block', fontWeight: '800', fontSize: '0.95rem', marginBottom: '10px', color: 'var(--text-muted)' }}>
                {isEn ? '2. Select Pass Target' : '2. 目標合格精度の選択'}
              </label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {Object.keys(TARGETS).map(key => (
                  <button
                    key={key}
                    onClick={() => setTargetKey(key)}
                    style={{
                      flex: 1, padding: '12px 10px', borderRadius: '12px',
                      border: targetKey === key ? `2px solid ${TARGETS[key].color}` : '1px solid var(--card-border)',
                      background: targetKey === key ? `${TARGETS[key].color}15` : 'var(--bg-color)',
                      color: 'var(--text-primary)',
                      fontWeight: '800', cursor: 'pointer', fontSize: '0.85rem', transition: 'all 0.2s'
                    }}
                  >
                    {isEn ? key : TARGETS[key].name} ({TARGETS[key].ratio * 100}%)
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stopwatch Active Training Overlay (Task 52) */}
        {timerSection && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ background: 'rgba(15, 23, 42, 0.98)', border: '2px solid var(--primary)', borderRadius: '24px', padding: '25px', marginBottom: '35px', position: 'relative' }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '1.2rem', color: '#fff', fontWeight: '900' }}>
              ⏱️ {isEn ? `Practice Timer: ${timerSection.name}` : `秒単位実戦タイマー練習: ${timerSection.name}`}
            </h3>
            <div style={{ fontSize: '3rem', fontWeight: '900', color: timerValue <= 120 ? '#e74c3c' : '#2ecc71', margin: '20px 0' }}>
              {getFormattedTime(timerValue)}
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button onClick={() => setTimerRunning(!timerRunning)} style={{ background: 'var(--primary)', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '15px', fontWeight: '800', cursor: 'pointer' }}>
                {timerRunning ? (isEn ? 'Pause' : '一時停止') : (isEn ? 'Start' : '再開')}
              </button>
              <button onClick={() => { setTimerRunning(false); setTimerSection(null); }} style={{ background: '#7f8c8d', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '15px', fontWeight: '800', cursor: 'pointer' }}>
                {isEn ? 'Close' : 'タイマー終了'}
              </button>
            </div>
          </motion.div>
        )}

        {/* Task 59 Focus Study Coefficient Slider */}
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '30px', marginBottom: '35px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '800' }}>
              🧠 {isEn ? 'My Focus & Concentration Coefficient' : '自身の「集中力・学習効率」逆算スライダー'}
            </h3>
            <span style={{ background: 'rgba(52,152,219,0.15)', color: 'var(--primary)', fontWeight: '900', padding: '4px 12px', borderRadius: '10px', fontSize: '0.85rem' }}>
              {focusCoefficient}x {focusCoefficient >= 1.3 ? (isEn ? 'High Focus' : '超高集中') : focusCoefficient <= 0.8 ? (isEn ? 'Low Efficiency' : 'のんびり') : (isEn ? 'Standard' : '標準')}
            </span>
          </div>
          <input 
            type="range" 
            min="0.7" 
            max="1.6" 
            step="0.1" 
            value={focusCoefficient} 
            onChange={(e) => setFocusCoefficient(parseFloat(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--primary)', cursor: 'pointer' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            <span>{isEn ? 'Chill (0.7x)' : 'マイペース (0.7倍)'}</span>
            <span>{isEn ? 'Recommended Prep Days:' : '目標合格までの目安学習期間:'} <strong>{getRequiredStudyDays()} {isEn ? 'Days' : '日間'}</strong></span>
            <span>{isEn ? 'Hyper Focus (1.6x)' : '限界集中 (1.6倍)'}</span>
          </div>
        </div>

        {/* Dynamic Calculation Board */}
        <div className="print-area">
          <motion.div key={`${level}-${targetKey}`} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            
            {/* Executive Summary */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '35px' }}>
              <div style={{ background: 'linear-gradient(135deg, rgba(52,152,219,0.1), rgba(52,152,219,0.02))', border: '1px solid rgba(52,152,219,0.2)', borderRadius: '20px', padding: '24px', textAlign: 'center' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: '800', color: 'var(--primary)', display: 'block', marginBottom: '8px' }}>
                  {isEn ? 'TOTAL EXAM TIME' : '総試験時間'}
                </span>
                <span style={{ fontSize: '2.2rem', fontWeight: '900', color: 'var(--text-primary)' }}>
                  {baseData.totalTime} <span style={{ fontSize: '1.1rem' }}>{isEn ? 'min' : '分'}</span>
                </span>
                <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '6px' }}>
                  {isEn ? `Language: ${baseData.testTime}m | Listening: ${baseData.listeningTime}m` : `筆記(語彙・読解): ${baseData.testTime}分 | 聴解: ${baseData.listeningTime}分`}
                </span>
              </div>

              <div style={{ background: `linear-gradient(135deg, ${target.color}15, ${target.color}03)`, border: `1px solid ${target.color}30`, borderRadius: '20px', padding: '24px', textAlign: 'center' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: '800', color: target.color, display: 'block', marginBottom: '8px' }}>
                  {isEn ? 'TARGET CORRECT RATE' : '必要目標正解率'}
                </span>
                <span style={{ fontSize: '2.2rem', fontWeight: '900', color: 'var(--text-primary)' }}>
                  {target.ratio * 100}%
                </span>
                <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '6px' }}>
                  {isEn ? `Goal: ${target.name}` : `目標精度：${target.name}`}
                </span>
              </div>
            </div>

            {/* Task 51: Donut Chart Section alongside interactive sliders */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', marginBottom: '35px', alignItems: 'center' }}>
              
              {/* Pie Chart Card */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '15px', display: 'block' }}>
                  📊 {isEn ? 'DYNAMIC TIME BREAKDOWN' : '各大問の配分比率（動的グラフ）'}
                </span>
                {renderDonutChart()}
                <div style={{ display: 'flex', gap: '10px', marginTop: '15px', flexWrap: 'wrap', justifyContent: 'center', fontSize: '0.75rem' }}>
                  <span style={{ color: '#3498db' }}>■ Kanji/Vocab</span>
                  <span style={{ color: '#e74c3c' }}>■ Grammar</span>
                  <span style={{ color: '#2ecc71' }}>■ Reading</span>
                  <span style={{ color: '#f1c40f' }}>■ Listening</span>
                </div>
              </div>

              {/* Task 55 Manual Drag Time Customizer */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '25px' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '15px', display: 'block' }}>
                  🛠️ {isEn ? 'MANUALLY ADJUST TIME (DRAG)' : '時間配分の手動微調整スライダー'}
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {baseData.sections.map(s => {
                    const currentSecTime = customPace[s.id] || s.time;
                    return (
                      <div key={s.id}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '700', marginBottom: '3px' }}>
                          <span>{s.name}</span>
                          <span style={{ color: 'var(--primary)' }}>{currentSecTime} m</span>
                        </div>
                        <input 
                          type="range" 
                          min="5" 
                          max="90" 
                          step="5" 
                          value={currentSecTime} 
                          onChange={(e) => {
                            setCustomPace(prev => ({ ...prev, [s.id]: parseInt(e.target.value) }));
                          }}
                          style={{ width: '100%', accentColor: '#2ecc71', cursor: 'pointer' }}
                        />
                      </div>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', gap: '8px', marginTop: '15px' }}>
                  <button onClick={saveMyPace} style={{ flex: 1, padding: '10px', background: 'var(--primary)', color: '#fff', border: 'none', borderRadius: '12px', fontWeight: '800', fontSize: '0.85rem', cursor: 'pointer' }}>
                    💾 {isEn ? 'Save My Pace' : 'マイペースとして保存'}
                  </button>
                  <button onClick={resetMyPace} style={{ padding: '10px', background: 'rgba(231,76,60,0.1)', color: '#e74c3c', border: '1px solid rgba(231,76,60,0.2)', borderRadius: '12px', fontWeight: '800', fontSize: '0.85rem', cursor: 'pointer' }}>
                    {isEn ? 'Reset' : 'リセット'}
                  </button>
                </div>
              </div>

            </div>

            {/* Sectional Pacing Grid with individual timer launchers */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-primary)', margin: 0 }}>
                ⏱️ {isEn ? 'Sectional Pacing & Target Scores' : '大問別の推奨時間と必要正解数'}
              </h2>
              
              {/* Task 58: Timing card individual print button */}
              <button 
                onClick={() => window.print()}
                className="btn-scale"
                style={{
                  background: 'linear-gradient(135deg, #00A6DF, var(--primary))',
                  color: '#fff', border: 'none', padding: '8px 18px', borderRadius: '15px',
                  fontSize: '0.8rem', fontWeight: '800', cursor: 'pointer'
                }}
              >
                🖨️ {isEn ? 'Print Card' : '時間配分カードを個別印刷'}
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '40px' }}>
              {baseData.sections.map((sec, idx) => {
                const targetCorrect = Math.ceil(sec.questions * target.ratio);
                const currentSecTime = customPace[sec.id] || sec.time;
                return (
                  <div key={idx} style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '16px', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
                    <div style={{ flex: 1, minWidth: '200px' }}>
                      <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '4px' }}>{sec.name}</h3>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        {isEn ? `Total Questions: ${sec.questions} Qs` : `総設問数: ${sec.questions}問`}
                      </span>
                    </div>

                    {/* Timer trigger launcher */}
                    <button 
                      onClick={() => startSectionTimer(sec)}
                      style={{ background: 'rgba(52,152,219,0.1)', color: 'var(--primary)', border: '1px solid rgba(52,152,219,0.2)', padding: '8px 14px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: '800', cursor: 'pointer' }}
                    >
                      ⏱️ {isEn ? 'Practice Timer' : 'タイマー練習'}
                    </button>

                    {/* Time Badge */}
                    <div style={{ textAlign: 'center', background: 'var(--bg-color)', padding: '10px 18px', borderRadius: '12px', border: '1px solid var(--card-border)', minWidth: '100px' }}>
                      <span style={{ display: 'block', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '2px' }}>
                        {isEn ? 'PACING TIME' : '推奨回答時間'}
                      </span>
                      <span style={{ fontSize: '1.2rem', fontWeight: '900', color: 'var(--primary)' }}>
                        {currentSecTime} <span style={{ fontSize: '0.85rem' }}>{isEn ? 'm' : '分'}</span>
                      </span>
                    </div>

                    {/* Score Badge */}
                    <div style={{ textAlign: 'center', background: `${target.color}10`, padding: '10px 18px', borderRadius: '12px', border: `1px solid ${target.color}35`, minWidth: '100px' }}>
                      <span style={{ display: 'block', fontSize: '0.7rem', fontWeight: '800', color: target.color, marginBottom: '2px' }}>
                        {isEn ? 'TARGET CORRECT' : '目標正解数'}
                      </span>
                      <span style={{ fontSize: '1.2rem', fontWeight: '900', color: 'var(--text-primary)' }}>
                        {targetCorrect} / {sec.questions}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Expert Strategy Column */}
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '20px', padding: '24px 28px', borderLeft: `6px solid var(--primary)` }}>
              <h3 style={{ margin: '0 0 10px 0', fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                💡 {isEn ? 'Expert Exam Strategy' : 'プロ直伝！実戦タイムマネジメント戦略'}
              </h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.98rem' }}>
                {isEn ? baseData.strategyEn : baseData.strategyJa}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Task 53 & 54 & 60 Action Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginTop: '30px' }}>
          
          <button onClick={handleIcsExport} style={{ padding: '14px', background: 'var(--card-bg)', color: 'var(--text-primary)', border: '1px solid var(--card-border)', borderRadius: '16px', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            📅 {isEn ? 'Export ICS (with Alert)' : 'ICSカレンダー出力（15分前アラーム）'}
          </button>
          
          {/* Task 53: Google Calendar quick link */}
          <a href={getGoogleCalendarUrl()} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
            <button style={{ width: '100%', padding: '14px', background: '#4285f4', color: '#fff', border: 'none', borderRadius: '16px', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              🤖 {isEn ? 'Add to Google Calendar' : 'Googleカレンダーに追加'}
            </button>
          </a>

          {/* Task 60: X Twitter Share */}
          <button onClick={shareOnX} style={{ padding: '14px', background: '#1da1f2', color: '#fff', border: 'none', borderRadius: '16px', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            🐦 {isEn ? 'Share Plan on X' : '時間戦略をXでシェア'}
          </button>

        </div>

        {/* Footer print branding */}
        <div className="print-footer" style={{ display: 'none', marginTop: '50px', textAlign: 'center', fontSize: '0.8rem', color: '#95a5a6' }}>
          Generated by Project Eagle Premium Service
        </div>
      </div>
      
      {/* Hide elements on print layout */}
      <style>{`
        @media print {
          body { background: #fff !important; color: #000 !important; }
          header, button, input, select, .btn-scale, nav, a { display: none !important; }
          .print-area { display: block !important; width: 100% !important; margin: 0 !important; padding: 0 !important; }
          .print-footer { display: block !important; }
          .var-card-bg { background: #fff !important; border: 1px solid #000 !important; }
        }
      `}</style>
    </div>
  );
}
