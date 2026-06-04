import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const TOEIC_TARGETS = {
  500: {
    targetCorrect: 110, // out of 200
    listeningCorrect: 58,
    readingCorrect: 52,
    pacing: { part5: 15, part6: 10, part7: 50 },
    part7StrategyJa: 'Part 7は最後まで解き切る必要はありません。シングルパッセージ（最初の長文）の簡単な問題だけを確実に解き、残りは一番多い記号にマークして、Part 5・6の基礎問題で得点を稼ぎましょう。',
    part7StrategyEn: 'No need to finish Part 7. Focus entirely on the easier single passages. Leave complex triple passages blank/guessed, and maximize scores in Part 5 & 6.',
    pacingSecJa: 'Part 5: 30秒/問 | Part 6: 37秒/問 | Part 7: 1問あたり解き易いものだけ精読'
  },
  600: {
    targetCorrect: 130,
    listeningCorrect: 68,
    readingCorrect: 62,
    pacing: { part5: 12, part6: 10, part7: 53 },
    part7StrategyJa: 'Part 7のシングルパッセージ（大問54問中、前半30問程度）を確実に正解し、ダブル・トリプルパッセージは手早く解ける部分（メールや通知）だけを拾い読みして解答します。',
    part7StrategyEn: 'Secure correct answers in the Single Passages of Part 7. For Double/Triple passages, read only high-speed elements like emails or notices.',
    pacingSecJa: 'Part 5: 24秒/問 | Part 6: 37秒/問 | Part 7: 75秒/問（前半重点）'
  },
  730: {
    targetCorrect: 155,
    listeningCorrect: 80,
    readingCorrect: 75,
    pacing: { part5: 10, part6: 8, part7: 57 },
    part7StrategyJa: 'ここからPart 7の完答（または塗り絵を数問に抑えること）が視野に入ります。Part 5・6を計18分で高速処理し、Part 7にたっぷり57分を確保してマルチプルパッセージの中盤まで解き切ります。',
    part7StrategyEn: 'A complete run through Part 7 comes in sight. Speed through Parts 5 & 6 in 18 mins to allocate a huge 57-min block for Reading.',
    pacingSecJa: 'Part 5: 20秒/問 | Part 6: 30秒/問 | Part 7: 75秒/問（ほぼ全問）'
  },
  860: {
    targetCorrect: 176,
    listeningCorrect: 90,
    readingCorrect: 86,
    pacing: { part5: 8, part6: 8, part7: 59 },
    part7StrategyJa: '高得点（860点）達成には、Part 7を「完全に解き切る」ことが必須です。Part 5は1問あたり16秒ペース（計8分）で瞬間解答し、Part 7の複数文書問題（マルチプルパッセージ）にたっぷり59分を充てます。',
    part7StrategyEn: 'To hit 860, finishing Part 7 is a must. Spend only 16s per question in Part 5 (8 mins total) to secure 59 mins for the complex multi-passages.',
    pacingSecJa: 'Part 5: 16秒/問 | Part 6: 30秒/問 | Part 7: 65秒/問（完全完答）'
  },
  990: {
    targetCorrect: 195,
    listeningCorrect: 98,
    readingCorrect: 97,
    pacing: { part5: 7, part6: 6, part7: 62 },
    part7StrategyJa: '満点を狙う究極のペース配分です。Part 5とPart 6をわずか13分で終わらせ、Part 7に62分を確保。見直し時間を5分以上残して全問を完璧に仕留めるプロのスピードです。',
    part7StrategyEn: 'The ultimate pace for a perfect score. Crush Part 5 and 6 in just 13 mins, leaving a massive 62 mins for Part 7. Aim for at least 5 mins of review time.',
    pacingSecJa: 'Part 5: 14秒/問 | Part 6: 22秒/問 | Part 7: 60秒/問（見直し5分残し）'
  }
};

export default function ToeicTimeCalculator() {
  const navigate = useNavigate();
  const location = useLocation();
  const isEn = location.pathname.endsWith('-en');

  const [score, setScore] = useState(730);

  // Task 55 & 56: Customized timing values (My Pace)
  const [customPace, setCustomPace] = useState({ part5: 10, part6: 8, part7: 57 });
  const [focusCoefficient, setFocusCoefficient] = useState(1.0); // Task 59

  // Task 57: Part 7 Cross-Reference Sacrifice (全捨て) Switch
  const [sacrificeCrossRef, setSacrificeCrossRef] = useState(false);

  // Task 52: Active timer/stopwatch state
  const [timerSection, setTimerSection] = useState(null);
  const [timerValue, setTimerValue] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const stopWatchRef = useRef(null);

  const data = TOEIC_TARGETS[score];

  // Load custom pace on score selection change
  useEffect(() => {
    const saved = localStorage.getItem(`toeic_custom_pace_${score}`);
    if (saved) {
      setCustomPace(JSON.parse(saved));
    } else {
      setCustomPace({
        part5: data.pacing.part5,
        part6: data.pacing.part6,
        part7: data.pacing.part7
      });
    }
  }, [score, data]);

  useEffect(() => {
    document.title = isEn ? 'TOEIC Target Score & Pacing Calculator | Project Eagle' : 'TOEIC 目標スコア別・時間配分＆回答ペースシミュレーター | Project Eagle';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', isEn ? 'Calculate your ideal TOEIC Reading section pacing and target correct answers.' : 'あなたのTOEIC目標スコアに応じて、Part 1〜Part 7の目標正解数と、特に時間が足りなくなるリーディングセクション（75分）の回答ペース配分を自動計算します。');
  }, [isEn]);

  // Task 52: Timer TICK
  useEffect(() => {
    if (timerRunning) {
      stopWatchRef.current = setInterval(() => {
        setTimerValue(prev => {
          if (prev <= 1) {
            clearInterval(stopWatchRef.current);
            setTimerRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(stopWatchRef.current);
    }
    return () => clearInterval(stopWatchRef.current);
  }, [timerRunning]);

  // Adjust section time manually (Task 55)
  const handlePaceChange = (partKey, delta) => {
    setCustomPace(prev => {
      const current = prev[partKey];
      const maxVal = partKey === 'part7' ? 70 : 30;
      const updatedValue = Math.max(3, Math.min(maxVal, current + delta));
      return { ...prev, [partKey]: updatedValue };
    });
  };

  // Task 56: Save My Pace
  const saveMyPace = () => {
    localStorage.setItem(`toeic_custom_pace_${score}`, JSON.stringify(customPace));
    if (navigator.vibrate) navigator.vibrate(10);
    alert(isEn ? 'Custom TOEIC pacing saved to My Pace!' : '微調整した時間配分を「マイペース」として保存しました！');
  };

  const resetMyPace = () => {
    setCustomPace({
      part5: data.pacing.part5,
      part6: data.pacing.part6,
      part7: data.pacing.part7
    });
    localStorage.removeItem(`toeic_custom_pace_${score}`);
    if (navigator.vibrate) navigator.vibrate(10);
  };

  // Task 52: Start Stopwatch Timer
  const startSectionTimer = (partName, minutes) => {
    setTimerSection(partName);
    setTimerValue(minutes * 60);
    setTimerRunning(true);
  };

  const getFormattedTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Task 57: Apply Part 7 Cross-Ref Sacrifice Strategy logic adjustments
  const getPacingWithSacrifice = () => {
    const p5 = customPace.part5;
    const p6 = customPace.part6;
    let p7 = customPace.part7;
    let reviewBuffer = 75 - (p5 + p6 + p7);

    if (sacrificeCrossRef) {
      // Reduce Part 7 by 15m (sacrificing triple passages)
      p7 = Math.max(25, p7 - 15);
      reviewBuffer += 15;
    }

    return { p5, p6, p7, reviewBuffer };
  };

  const { p5, p6, p7, reviewBuffer } = getPacingWithSacrifice();

  // Task 53: Google Calendar Quick URL generator
  const getGoogleCalendarUrl = () => {
    const title = encodeURIComponent(`TOEIC ${score} Time Management Practice`);
    const details = encodeURIComponent(
      `Pacing breakdown calculated by Project Eagle:\n` +
      `- Part 5: ${p5} min\n` +
      `- Part 6: ${p6} min\n` +
      `- Part 7: ${p7} min\n` +
      `- Review / Buffer: ${reviewBuffer} min\n` +
      `Sacrifice Strategy Mode: ${sacrificeCrossRef ? 'ACTIVE' : 'INACTIVE'}\n` +
      `Estimated study focus scale: ${focusCoefficient}x`
    );
    const startIso = new Date(Date.now() + 86400000 * 3).toISOString().replace(/-|:|\.\d\d\d/g, ""); // 3 days later
    const endIso = new Date(Date.now() + 86400000 * 3 + 7200000).toISOString().replace(/-|:|\.\d\d\d/g, ""); // + 2 hours
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startIso}/${endIso}&details=${details}&location=TOEIC%20Lab&sf=true&output=xml`;
  };

  // Task 54: Full ICS export with Outlook/Google color configuration & 15m alarm reminder
  const handleIcsExport = () => {
    const nowStr = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Project Eagle//TOEIC Pacing//EN',
      'BEGIN:VEVENT',
      `UID:toeic-pace-${score}-${Date.now()}@projecteagle.com`,
      `DTSTAMP:${nowStr}`,
      `DTSTART:${nowStr}`,
      `SUMMARY:TOEIC L&R ${score} Time Strategy Plan`,
      `DESCRIPTION:Pacing: Part 5: ${p5}m, Part 6: ${p6}m, Part 7: ${p7}m. Buffer: ${reviewBuffer}m`,
      'CATEGORIES:Education,Exam Prep',
      'COLOR:5', // ICS Standard Green Tag Color
      'BEGIN:VALARM',
      'TRIGGER:-PT15M', // Task 7 alarm prior 15 mins
      'ACTION:DISPLAY',
      'DESCRIPTION:TOEIC 75-Minute Reading sprint begins in 15 minutes! Ready your timer.',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `toeic_${score}_time_strategy.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Task 60: Twitter Share text
  const shareOnX = () => {
    const text = isEn
      ? `TOEIC ${score} Pacing Plan set up via Project Eagle! Part 5: ${p5}m, Part 6: ${p6}m, Part 7: ${p7}m. Sacrifice Strategy: ${sacrificeCrossRef ? 'ON' : 'OFF'}. Build your own high-speed exam strategy!`
      : `Project EagleでTOEIC ${score}点目標の時間戦略をシミュレート！Part 5: ${p5}分、Part 6: ${p6}分、Part 7: ${p7}分（バッファー: ${reviewBuffer}分）。全捨て戦略: ${sacrificeCrossRef ? '発動中' : '通常'}`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent('https://soya-eagle-online.web.app/guide/toeic-time-calculator')}`;
    window.open(url, '_blank');
  };

  // Task 51: SVG Pie Donut Chart calculations
  const renderDonutChart = () => {
    const totalReadingTime = p5 + p6 + p7 + reviewBuffer;
    const slices = [
      { name: 'Part 5', val: p5, color: '#3498db' },
      { name: 'Part 6', val: p6, color: '#e74c3c' },
      { name: 'Part 7', val: p7, color: '#2ecc71' },
      { name: 'Buffer', val: reviewBuffer, color: '#f1c40f' }
    ];

    let currentAngle = 0;
    return (
      <svg width="240" height="240" viewBox="0 0 32 32" style={{ transform: 'rotate(-90deg)', borderRadius: '50%' }}>
        {slices.map((slice, idx) => {
          if (slice.val <= 0) return null;
          const percentage = (slice.val / totalReadingTime) * 100;
          const strokeDash = `${percentage} ${100 - percentage}`;
          const strokeOffset = 100 - currentAngle + 25; // 25 is offset
          currentAngle += percentage;

          return (
            <circle
              key={idx}
              r="15.915"
              cx="16"
              cy="16"
              fill="transparent"
              stroke={slice.color}
              strokeWidth="4"
              strokeDasharray={strokeDash}
              strokeDashoffset={strokeOffset}
            />
          );
        })}
        <circle r="12" cx="16" cy="16" fill="var(--card-bg)" />
      </svg>
    );
  };

  // Task 59: Concentration slider adjustments
  const getRequiredStudyDays = () => {
    const baseDays = score === 990 ? 120 : score === 860 ? 90 : score === 730 ? 60 : 45;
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
            <span style={{ cursor: 'pointer' }} onClick={() => navigate(isEn ? '/guide/toeic-en' : '/guide/toeic')}>{isEn ? 'TOEIC Guide' : 'TOEIC総合ガイド'}</span>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{isEn ? 'Pacing Calculator' : '回答ペースシミュレーター'}</span>
          </div>

          <button
            onClick={() => navigate(isEn ? '/guide/toeic-time-calculator' : '/guide/toeic-time-calculator-en')}
            style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer' }}
          >
            🌐 {isEn ? '日本語版を読む' : 'Read in English'}
          </button>
        </div>

        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: '45px' }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '15px' }}>⏱️</div>
          <h1 style={{ fontSize: '2.3rem', fontWeight: '900', marginBottom: '16px', background: 'linear-gradient(135deg, var(--text-primary), var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {isEn ? 'TOEIC Pace & Target Score Calculator' : 'TOEIC 目標スコア別・時間配分シミュレーター'}
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
            {isEn ? 'Select your target TOEIC score to dynamically calculate your required correct answers and ideal Reading section pacing.' : '目標のTOEICスコア（500〜990点）を選択すると、必要な正解数（L/R別）と、鬼門となるリーディングの「Part別時間配分」を動的にシミュレートします。'}
          </p>
        </div>

        {/* Configuration Board */}
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '30px', boxShadow: '0 8px 32px rgba(0,0,0,0.05)', marginBottom: '40px' }}>
          <label style={{ display: 'block', fontWeight: '800', fontSize: '1rem', marginBottom: '15px', color: 'var(--text-muted)', textAlign: 'center' }}>
            🎯 {isEn ? 'Select Your Target Score' : '目標スコアの選択'}
          </label>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {[500, 600, 730, 860, 990].map(sc => (
              <button
                key={sc}
                onClick={() => setScore(sc)}
                style={{
                  padding: '14px 28px', borderRadius: '16px',
                  border: score === sc ? 'none' : '1px solid var(--card-border)',
                  background: score === sc ? 'var(--primary)' : 'var(--bg-color)',
                  color: score === sc ? '#fff' : 'var(--text-primary)',
                  fontWeight: '900', fontSize: '1.2rem', cursor: 'pointer', transition: 'all 0.2s',
                  boxShadow: score === sc ? '0 8px 20px rgba(0,118,255,0.3)' : 'none'
                }}
              >
                {sc}
              </button>
            ))}
          </div>
        </div>

        {/* Stopwatch Practice Box (Task 52) */}
        {timerSection && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ background: 'rgba(15, 23, 42, 0.98)', border: '2px solid var(--primary)', borderRadius: '24px', padding: '25px', marginBottom: '35px', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '1.2rem', color: '#fff', fontWeight: '900' }}>
              ⏱️ {isEn ? `TOEIC Practice Timer: ${timerSection}` : `秒単位実戦タイマー練習: ${timerSection}`}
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

        {/* Task 57: Part 7 Cross-Reference Sacrifice Strategy Toggle Switch */}
        <div style={{ 
          background: 'linear-gradient(135deg, rgba(231,76,60,0.1) 0%, rgba(231,76,60,0.02) 100%)', 
          border: '1px solid rgba(231,76,60,0.25)', 
          borderRadius: '24px', 
          padding: '25px', 
          marginBottom: '35px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '15px'
        }}>
          <div>
            <h3 style={{ margin: '0 0 5px 0', fontSize: '1.1rem', fontWeight: '900', color: '#e74c3c' }}>
              ⚠️ {isEn ? 'Part 7 Cross-Ref Sacrifice Strategy' : 'Part 7 複数文書(クロスリファレンス)全捨て戦略'}
            </h3>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', maxWidth: '500px', lineHeight: 1.5 }}>
              {isEn 
                ? 'Discard difficult multi-document questions instantly. Save 15 mins of reading to secure flawless focus on Part 5, Part 6, and simple Part 7 single messages.'
                : '最難関のトリプルパッセージ（複数クロス問題）を最初から全捨てし、一律「塗り絵（Cマーク等）」とすることで、Part 5・Part 6・Part 7シングルの解答精度を100%に引き上げる超実戦的スコア防衛術。'}
            </p>
          </div>
          <button 
            onClick={() => {
              setSacrificeCrossRef(!sacrificeCrossRef);
              if (navigator.vibrate) navigator.vibrate(10);
            }} 
            style={{
              padding: '10px 24px',
              borderRadius: '20px',
              border: 'none',
              background: sacrificeCrossRef ? '#e74c3c' : 'var(--bg-color)',
              color: sacrificeCrossRef ? '#fff' : 'var(--text-primary)',
              fontWeight: '900',
              cursor: 'pointer',
              boxShadow: sacrificeCrossRef ? '0 4px 15px rgba(231,76,60,0.4)' : 'none'
            }}
          >
            {sacrificeCrossRef ? (isEn ? 'Sacrifice Mode ON' : '全捨てモード稼働中') : (isEn ? 'Normal Mode' : '通常モード')}
          </button>
        </div>

        {/* Task 59 focus coefficient slider */}
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '30px', marginBottom: '35px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '800' }}>
              🧠 {isEn ? 'Concentration & Focus Slider' : '集中力・学習効率 逆算スライダー'}
            </h3>
            <span style={{ background: 'rgba(52,152,219,0.15)', color: 'var(--primary)', fontWeight: '900', padding: '4px 12px', borderRadius: '10px', fontSize: '0.85rem' }}>
              {focusCoefficient}x {focusCoefficient >= 1.3 ? (isEn ? 'Hyper Focus' : '限界集中') : focusCoefficient <= 0.8 ? (isEn ? 'Chill' : 'ゆったり') : (isEn ? 'Normal' : '標準')}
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
            <span>{isEn ? 'Standard' : 'のんびり (0.7倍)'}</span>
            <span>{isEn ? 'Target Study Prep Days:' : '目標合格までの目安学習期間:'} <strong>{getRequiredStudyDays()} {isEn ? 'Days' : '日間'}</strong></span>
            <span>{isEn ? 'Maximum (1.6x)' : '限界集中 (1.6倍)'}</span>
          </div>
        </div>

        {/* Printable Card Area */}
        <div className="print-area">
          <motion.div key={score} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            
            {/* Executive Summary */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '35px' }}>
              <div style={{ background: 'linear-gradient(135deg, rgba(230,126,34,0.1), rgba(230,126,34,0.02))', border: '1px solid rgba(230,126,34,0.25)', borderRadius: '20px', padding: '24px', textAlign: 'center' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: '800', color: '#e67e22', display: 'block', marginBottom: '8px' }}>
                  {isEn ? 'LISTENING TARGET' : 'リスニング必要正解数'}
                </span>
                <span style={{ fontSize: '2.2rem', fontWeight: '900', color: 'var(--text-primary)' }}>
                  {data.listeningCorrect} <span style={{ fontSize: '1.1rem' }}>/ 100</span>
                </span>
              </div>

              <div style={{ background: 'linear-gradient(135deg, rgba(46,204,113,0.1), rgba(46,204,113,0.02))', border: '1px solid rgba(46,204,113,0.25)', borderRadius: '20px', padding: '24px', textAlign: 'center' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: '800', color: '#2ecc71', display: 'block', marginBottom: '8px' }}>
                  {isEn ? 'READING TARGET' : 'リーディング必要正解数'}
                </span>
                <span style={{ fontSize: '2.2rem', fontWeight: '900', color: 'var(--text-primary)' }}>
                  {data.readingCorrect} <span style={{ fontSize: '1.1rem' }}>/ 100</span>
                </span>
              </div>
            </div>

            {/* Dynamic Pie Chart Section (Task 51) along with sliders */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', marginBottom: '35px', alignItems: 'center' }}>
              
              {/* Pie chart */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '15px', display: 'block' }}>
                  📊 {isEn ? '75-MIN READING DONUT RATIO' : 'リーディング75分の配分比率（動的グラフ）'}
                </span>
                {renderDonutChart()}
                <div style={{ display: 'flex', gap: '10px', marginTop: '15px', flexWrap: 'wrap', justifyContent: 'center', fontSize: '0.75rem' }}>
                  <span style={{ color: '#3498db' }}>■ Part 5</span>
                  <span style={{ color: '#e74c3c' }}>■ Part 6</span>
                  <span style={{ color: '#2ecc71' }}>■ Part 7</span>
                  <span style={{ color: '#f1c40f' }}>■ Buffer</span>
                </div>
              </div>

              {/* Sliders (Task 55) */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '25px' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '15px', display: 'block' }}>
                  🛠️ {isEn ? 'MANUALLY ADJUST TIME (DRAG)' : '各大問の時間配分手動微調整スライダー'}
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '700', marginBottom: '3px' }}>
                      <span>Part 5</span>
                      <span style={{ color: 'var(--primary)' }}>{p5} m</span>
                    </div>
                    <input 
                      type="range" min="3" max="25" step="1" value={p5} 
                      onChange={(e) => handlePaceChange('part5', parseInt(e.target.value) - p5)}
                      style={{ width: '100%', accentColor: '#3498db', cursor: 'pointer' }}
                    />
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '700', marginBottom: '3px' }}>
                      <span>Part 6</span>
                      <span style={{ color: 'var(--primary)' }}>{p6} m</span>
                    </div>
                    <input 
                      type="range" min="3" max="20" step="1" value={p6} 
                      onChange={(e) => handlePaceChange('part6', parseInt(e.target.value) - p6)}
                      style={{ width: '100%', accentColor: '#e74c3c', cursor: 'pointer' }}
                    />
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '700', marginBottom: '3px' }}>
                      <span>Part 7</span>
                      <span style={{ color: 'var(--primary)' }}>{p7} m</span>
                    </div>
                    <input 
                      type="range" min="20" max="70" step="1" value={p7} 
                      onChange={(e) => handlePaceChange('part7', parseInt(e.target.value) - p7)}
                      style={{ width: '100%', accentColor: '#2ecc71', cursor: 'pointer' }}
                    />
                  </div>

                </div>

                <div style={{ display: 'flex', gap: '8px', marginTop: '15px' }}>
                  <button onClick={saveMyPace} style={{ flex: 1, padding: '10px', background: 'var(--primary)', color: '#fff', border: 'none', borderRadius: '12px', fontWeight: '800', fontSize: '0.85rem', cursor: 'pointer' }}>
                    💾 {isEn ? 'Save Pace' : 'マイペースとして保存'}
                  </button>
                  <button onClick={resetMyPace} style={{ padding: '10px', background: 'rgba(231,76,60,0.1)', color: '#e74c3c', border: '1px solid rgba(231,76,60,0.2)', borderRadius: '12px', fontWeight: '800', fontSize: '0.85rem', cursor: 'pointer' }}>
                    {isEn ? 'Reset' : 'リセット'}
                  </button>
                </div>
              </div>

            </div>

            {/* Reading Section Pacing Guide */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-primary)', margin: 0 }}>
                ⏱️ {isEn ? 'Reading Section Pacing (75 Minutes Total)' : 'リーディングセクション時間配分（計75分間）'}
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
              {[
                { name: 'Part 5 (短文穴埋め問題 - 30問)', time: p5, key: 'Part 5', desc: isEn ? 'Sentence completion grammar & vocab' : '短文の文法・語彙穴埋め問題' },
                { name: 'Part 6 (長文穴埋め問題 - 16問)', time: p6, key: 'Part 6', desc: isEn ? 'Text completion coherence' : '長文内の文法・文挿入問題' },
                { name: 'Part 7 (長文読解問題 - 54問)', time: p7, key: 'Part 7', desc: isEn ? 'Single, double, & triple passages' : 'シングル・マルチプル長文読解' },
                { name: 'Review / Buffer (見直し・余力バッファー時間)', time: reviewBuffer, key: 'Buffer', desc: isEn ? 'Review difficult items or double check' : 'マーク漏れ、未マーク難問の最終点検時間' }
              ].map((part, idx) => (
                <div key={idx} style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '16px', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
                  <div style={{ flex: 1, minWidth: '200px' }}>
                    <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '4px' }}>{part.name}</h3>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{part.desc}</span>
                  </div>

                  {part.key !== 'Buffer' && (
                    <button 
                      onClick={() => startSectionTimer(part.key, part.time)}
                      style={{ background: 'rgba(52,152,219,0.1)', color: 'var(--primary)', border: '1px solid rgba(52,152,219,0.2)', padding: '8px 14px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: '800', cursor: 'pointer' }}
                    >
                      ⏱️ {isEn ? 'Practice Timer' : 'タイマー練習'}
                    </button>
                  )}

                  <div style={{ textAlign: 'center', background: 'var(--bg-color)', padding: '10px 18px', borderRadius: '12px', border: '1px solid var(--card-border)', minWidth: '110px' }}>
                    <span style={{ display: 'block', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '2px' }}>
                      {isEn ? 'PACING TIME' : '推奨配分時間'}
                    </span>
                    <span style={{ fontSize: '1.25rem', fontWeight: '900', color: 'var(--primary)' }}>
                      {part.time} <span style={{ fontSize: '0.85rem' }}>{isEn ? 'min' : '分'}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Target Speed Badge */}
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '16px', padding: '18px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '35px', gap: '15px' }}>
              <span style={{ fontWeight: '800', fontSize: '1rem', color: 'var(--text-primary)' }}>
                ⚡ {isEn ? 'Required Pacing Speed' : '目標回答ペース目安'}
              </span>
              <span style={{ fontSize: '1.1rem', fontWeight: '900', color: 'var(--primary)' }}>
                {data.pacingSecJa}
              </span>
            </div>

            {/* Expert Strategy Column */}
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '20px', padding: '24px 28px', borderLeft: `6px solid var(--primary)` }}>
              <h3 style={{ margin: '0 0 10px 0', fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                💡 {isEn ? 'Part 7 Strategy' : 'プロ直伝！Part 7 長文読解戦略'}
              </h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.98rem' }}>
                {isEn ? data.part7StrategyEn : data.part7StrategyJa}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Actions Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginTop: '30px' }}>
          
          <button onClick={handleIcsExport} style={{ padding: '14px', background: 'var(--card-bg)', color: 'var(--text-primary)', border: '1px solid var(--card-border)', borderRadius: '16px', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            📅 {isEn ? 'Export ICS (with Alert)' : 'ICSカレンダー出力（15分前アラーム）'}
          </button>
          
          {/* Task 53: Google Calendar Quick Add */}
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

        {/* Footer print brand */}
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
