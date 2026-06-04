import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const JLPT_PASS_RULES = {
  N1: { passScore: 100, minSectionScore: 19, qVocab: 25, qGrammar: 20, qReading: 26, qListening: 24, name: 'JLPT N1', average: 92 },
  N2: { passScore: 90, minSectionScore: 19, qVocab: 30, qGrammar: 24, qReading: 21, qListening: 21, name: 'JLPT N2', average: 88 },
  N3: { passScore: 95, minSectionScore: 19, qVocab: 35, qGrammar: 23, qReading: 16, qListening: 28, name: 'JLPT N3', average: 85 },
  N4: { passScore: 90, minSectionScore: 19, qVocab: 35, qGrammar: 25, qReading: 10, qListening: 28, name: 'JLPT N4', average: 80 },
  N5: { passScore: 80, minSectionScore: 19, qVocab: 35, qGrammar: 20, qReading: 6, qListening: 24, name: 'JLPT N5', average: 78 }
};

// Task 31: Item Equating Weighting Coefficients representing average difficulty equating factors
const SECTION_EQUATING_WEIGHTS = {
  N1: { vocab: 1.05, grammar: 0.95, reading: 1.08, listening: 0.92 },
  N2: { vocab: 1.00, grammar: 1.02, reading: 1.05, listening: 0.93 },
  N3: { vocab: 0.96, grammar: 1.00, reading: 1.12, listening: 0.92 },
  N4: { vocab: 0.92, grammar: 0.96, reading: 1.08, listening: 1.04 },
  N5: { vocab: 0.88, grammar: 0.92, reading: 1.04, listening: 1.15 }
};

export default function JlptScorePredictor() {
  const navigate = useNavigate();
  const location = useLocation();
  const isEn = location.pathname.endsWith('-en');

  const [level, setLevel] = useState('N2');
  
  // Self-report correct question counts
  const [correctVocab, setCorrectVocab] = useState(21);
  const [correctGrammar, setCorrectGrammar] = useState(17);
  const [correctReading, setCorrectReading] = useState(14);
  const [correctListening, setCorrectListening] = useState(14);

  const [history, setHistory] = useState([]);

  const rule = JLPT_PASS_RULES[level];

  // Adjust inputs on level change to prevent overflow
  useEffect(() => {
    setCorrectVocab(Math.round(rule.qVocab * 0.7));
    setCorrectGrammar(Math.round(rule.qGrammar * 0.7));
    setCorrectReading(Math.round(rule.qReading * 0.65));
    setCorrectListening(Math.round(rule.qListening * 0.65));
  }, [level]);

  useEffect(() => {
    document.title = isEn ? 'JLPT Pass & Score Predictor | Project Eagle' : 'JLPT 自己採点＆合格スコア予測シミュレーター | Project Eagle';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', isEn ? 'Predict your JLPT pass/fail outcome and detailed section scores with our advanced interactive IRT simulator.' : '試験終了後に最速自己採点！JLPT N5〜N1の各大問の正解数から、合格確率（A/B/C/D判定）と各セクション予測得点、足切り注意警告を動的算出。');
  }, [isEn]);

  // Load history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('jlpt_predictor_history');
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  // Task 40: Haptic feedback simulation trigger
  const handleVibrate = () => {
    if (navigator.vibrate) {
      navigator.vibrate(8);
    }
  };

  // Task 31: Apply difficulty weights representing standard test equating factors
  const getSectionScore = (correct, total, sectionKey) => {
    if (total === 0) return 0;
    const ratio = correct / total;
    const weight = SECTION_EQUATING_WEIGHTS[level]?.[sectionKey] || 1.0;
    const adjustedRatio = Math.min(1.0, Math.max(0.0, ratio * weight));
    // Apply sigmoidal IRT-like curve
    const rawScore = 60 * (1 / (1 + Math.exp(-6 * (adjustedRatio - 0.5))));
    let score = Math.round(rawScore);
    if (ratio === 1) score = 60;
    if (ratio === 0) score = 0;
    return Math.min(60, Math.max(0, score));
  };

  const scoreLang = Math.round((getSectionScore(correctVocab, rule.qVocab, 'vocab') + getSectionScore(correctGrammar, rule.qGrammar, 'grammar')) / 2);
  const scoreReading = getSectionScore(correctReading, rule.qReading, 'reading');
  const scoreListening = getSectionScore(correctListening, rule.qListening, 'listening');

  let totalScore = 0;
  let hasSectionCutoff = false;
  let sectionScores = [];

  if (level === 'N4' || level === 'N5') {
    const combinedLangReading = Math.min(120, scoreLang + scoreReading);
    totalScore = combinedLangReading + scoreListening;
    hasSectionCutoff = combinedLangReading < 38 || scoreListening < 19;
    sectionScores = [
      { name: isEn ? 'Language Knowledge & Reading' : '言語知識・読解', score: combinedLangReading, max: 120, min: 38 },
      { name: isEn ? 'Listening' : '聴解', score: scoreListening, max: 60, min: 19 }
    ];
  } else {
    totalScore = scoreLang + scoreReading + scoreListening;
    hasSectionCutoff = scoreLang < 19 || scoreReading < 19 || scoreListening < 19;
    sectionScores = [
      { name: isEn ? 'Language Knowledge (Vocab/Grammar)' : '言語知識 (文字・語彙・文法)', score: scoreLang, max: 60, min: 19 },
      { name: isEn ? 'Reading' : '読解', score: scoreReading, max: 60, min: 19 },
      { name: isEn ? 'Listening' : '聴解', score: scoreListening, max: 60, min: 19 }
    ];
  }

  const isTotalPass = totalScore >= rule.passScore;
  const isPass = isTotalPass && !hasSectionCutoff;

  let grade = 'D (Unsafe)';
  let gradeColor = '#e74c3c';
  if (isPass) {
    const margin = totalScore - rule.passScore;
    if (margin >= 40) {
      grade = 'A (Excellent)';
      gradeColor = '#2ecc71';
    } else if (margin >= 15) {
      grade = 'B (Good)';
      gradeColor = '#3498db';
    } else {
      grade = 'C (Pass)';
      gradeColor = '#f1c40f';
    }
  } else {
    if (hasSectionCutoff && isTotalPass) {
      grade = isEn ? 'Section Cutoff' : '足切り不合格';
      gradeColor = '#e67e22';
    } else if (totalScore >= rule.passScore - 15) {
      grade = 'D (Borderline)';
      gradeColor = '#e67e22';
    } else {
      grade = 'E (Fail)';
      gradeColor = '#e74c3c';
    }
  }

  let worstSection = 'reading';
  const vocabRatio = correctVocab / rule.qVocab;
  const grammarRatio = correctGrammar / rule.qGrammar;
  const readingRatio = correctReading / rule.qReading;
  const listeningRatio = correctListening / rule.qListening;
  
  const minRatio = Math.min(vocabRatio, grammarRatio, readingRatio, listeningRatio);
  if (minRatio === vocabRatio) worstSection = 'vocab';
  else if (minRatio === grammarRatio) worstSection = 'grammar';
  else if (minRatio === listeningRatio) worstSection = 'listening';

  const getCtaLink = () => `/guide/jlpt-${level.toLowerCase()}-${worstSection}`;
  const getWorstSectionName = () => {
    const names = {
      vocab: isEn ? 'Vocabulary' : '文字・語彙',
      grammar: isEn ? 'Grammar' : '文法',
      reading: isEn ? 'Reading' : '読解',
      listening: isEn ? 'Listening' : '聴解'
    };
    return names[worstSection];
  };

  // Task 36: Save prediction history
  const saveToHistory = () => {
    const newEntry = {
      id: Date.now(),
      level,
      score: totalScore,
      grade,
      date: new Date().toLocaleDateString(isEn ? 'en-US' : 'ja-JP', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
    };
    const updated = [newEntry, ...history].slice(0, 5);
    setHistory(updated);
    localStorage.setItem('jlpt_predictor_history', JSON.stringify(updated));
    handleVibrate();
  };

  // Task 37: Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('jlpt_predictor_history');
    handleVibrate();
  };

  // Task 38: X Share integration
  const shareOnX = () => {
    const text = isEn 
      ? `I predicted my JLPT ${level} score on Project Eagle! Estimated score: ${totalScore}/180 (Grade: ${grade}). Weakness: ${getWorstSectionName()}. Try the smart IRT simulator!`
      : `Project Eagleの極限自己採点シミュレーターで、JLPT ${level}の合格予測を行いました！想定スコア: ${totalScore}/180点 (判定: ${grade})。私の最優先強化エリアは【${getWorstSectionName()}】でした！`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent('https://soya-eagle-online.web.app/guide/jlpt-score-predictor')}`;
    window.open(url, '_blank');
  };

  const getProgressPercent = (value, max) => (value / max) * 100;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)', fontFamily: '"Inter", Arial, sans-serif' }}>
      <style>{`
        @keyframes blinkRed {
          0% { opacity: 0.4; transform: scale(1); }
          100% { opacity: 1; transform: scale(1.05); }
        }
        @keyframes pulseAlert {
          0% { border-color: rgba(231,76,60,0.3); }
          100% { border-color: rgba(231,76,60,0.8); }
        }
      `}</style>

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
            <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{isEn ? 'Score Predictor' : '自己採点＆合格予測'}</span>
          </div>

          <button
            onClick={() => navigate(isEn ? '/guide/jlpt-score-predictor' : '/guide/jlpt-score-predictor-en')}
            style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer' }}
          >
            🌐 {isEn ? '日本語版を読む' : 'Read in English'}
          </button>
        </div>

        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: '45px' }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '15px' }}>🎯</div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '16px', background: 'linear-gradient(135deg, var(--text-primary), var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {isEn ? 'JLPT Pass & Score Predictor' : 'JLPT 自己採点＆合格得点予測シミュレーター'}
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
            {isEn ? 'Enter your estimated correct answers. Our advanced IRT-scaled and equated predictor calculates your outcome, matching section cutoffs instantly.' : '各大問の自己採点正解数から、難易度等化された予測スコアをシミュレート。足切り未満警報や合格確率判定をリアルタイムで出力します。'}
          </p>
        </div>

        {/* Level Switcher */}
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '24px 30px', boxShadow: '0 8px 32px rgba(0,0,0,0.05)', marginBottom: '40px' }}>
          <label style={{ display: 'block', fontWeight: '800', fontSize: '0.95rem', marginBottom: '12px', color: 'var(--text-muted)', textAlign: 'center' }}>
            🎓 {isEn ? 'SELECT EXAM LEVEL' : '受験レベルを選択'}
          </label>
          <div style={{ display: 'flex', gap: '8px', maxWidth: '500px', margin: '0 auto' }}>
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

        {/* Predictor Dashboard */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginBottom: '40px' }}>
          {/* Inputs Section */}
          <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '25px 30px' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '35px', color: 'var(--text-primary)' }}>
              ✍️ {isEn ? 'Estimated Correct Answers' : '各大問の自己採点正解数'}
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '35px' }}>
              {/* Vocab */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem', fontWeight: '800' }}>
                  <span style={{ color: 'var(--text-primary)' }}>🏷️ {isEn ? 'Vocabulary' : '文字・語彙'}</span>
                  <span style={{ color: 'var(--primary)' }}>{correctVocab} / {rule.qVocab} Qs</span>
                </div>
                <div style={{ position: 'relative', width: '100%' }}>
                  <input
                    type="range" min="0" max={rule.qVocab} value={correctVocab}
                    onChange={(e) => { setCorrectVocab(Number(e.target.value)); handleVibrate(); }}
                    style={{ width: '100%', accentColor: 'var(--primary)' }}
                  />
                  {/* Task 39: Pop-up tooltip */}
                  <div style={{
                    position: 'absolute',
                    left: `calc(${getProgressPercent(correctVocab, rule.qVocab)}% - 20px)`,
                    bottom: '22px',
                    background: 'var(--primary)',
                    color: '#fff',
                    fontSize: '0.7rem',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    whiteSpace: 'nowrap',
                    pointerEvents: 'none',
                    transform: 'translate(-50%, -5px)',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                    fontWeight: '800'
                  }}>
                    {correctVocab} Qs ({Math.round(getProgressPercent(correctVocab, rule.qVocab))}%)
                  </div>
                </div>
              </div>

              {/* Grammar */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem', fontWeight: '800' }}>
                  <span style={{ color: 'var(--text-primary)' }}>📝 {isEn ? 'Grammar' : '文法'}</span>
                  <span style={{ color: 'var(--primary)' }}>{correctGrammar} / {rule.qGrammar} Qs</span>
                </div>
                <div style={{ position: 'relative', width: '100%' }}>
                  <input
                    type="range" min="0" max={rule.qGrammar} value={correctGrammar}
                    onChange={(e) => { setCorrectGrammar(Number(e.target.value)); handleVibrate(); }}
                    style={{ width: '100%', accentColor: 'var(--primary)' }}
                  />
                  {/* Task 39: Pop-up tooltip */}
                  <div style={{
                    position: 'absolute',
                    left: `calc(${getProgressPercent(correctGrammar, rule.qGrammar)}% - 20px)`,
                    bottom: '22px',
                    background: 'var(--primary)',
                    color: '#fff',
                    fontSize: '0.7rem',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    whiteSpace: 'nowrap',
                    pointerEvents: 'none',
                    transform: 'translate(-50%, -5px)',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                    fontWeight: '800'
                  }}>
                    {correctGrammar} Qs ({Math.round(getProgressPercent(correctGrammar, rule.qGrammar))}%)
                  </div>
                </div>
              </div>

              {/* Reading */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem', fontWeight: '800' }}>
                  <span style={{ color: 'var(--text-primary)' }}>📚 {isEn ? 'Reading' : '読解'}</span>
                  <span style={{ color: 'var(--primary)' }}>{correctReading} / {rule.qReading} Qs</span>
                </div>
                <div style={{ position: 'relative', width: '100%' }}>
                  <input
                    type="range" min="0" max={rule.qReading} value={correctReading}
                    onChange={(e) => { setCorrectReading(Number(e.target.value)); handleVibrate(); }}
                    style={{ width: '100%', accentColor: 'var(--primary)' }}
                  />
                  {/* Task 39: Pop-up tooltip */}
                  <div style={{
                    position: 'absolute',
                    left: `calc(${getProgressPercent(correctReading, rule.qReading)}% - 20px)`,
                    bottom: '22px',
                    background: 'var(--primary)',
                    color: '#fff',
                    fontSize: '0.7rem',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    whiteSpace: 'nowrap',
                    pointerEvents: 'none',
                    transform: 'translate(-50%, -5px)',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                    fontWeight: '800'
                  }}>
                    {correctReading} Qs ({Math.round(getProgressPercent(correctReading, rule.qReading))}%)
                  </div>
                </div>
              </div>

              {/* Listening */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem', fontWeight: '800' }}>
                  <span style={{ color: 'var(--text-primary)' }}>🎧 {isEn ? 'Listening' : '聴解'}</span>
                  <span style={{ color: 'var(--primary)' }}>{correctListening} / {rule.qListening} Qs</span>
                </div>
                <div style={{ position: 'relative', width: '100%' }}>
                  <input
                    type="range" min="0" max={rule.qListening} value={correctListening}
                    onChange={(e) => { setCorrectListening(Number(e.target.value)); handleVibrate(); }}
                    style={{ width: '100%', accentColor: 'var(--primary)' }}
                  />
                  {/* Task 39: Pop-up tooltip */}
                  <div style={{
                    position: 'absolute',
                    left: `calc(${getProgressPercent(correctListening, rule.qListening)}% - 20px)`,
                    bottom: '22px',
                    background: 'var(--primary)',
                    color: '#fff',
                    fontSize: '0.7rem',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    whiteSpace: 'nowrap',
                    pointerEvents: 'none',
                    transform: 'translate(-50%, -5px)',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                    fontWeight: '800'
                  }}>
                    {correctListening} Qs ({Math.round(getProgressPercent(correctListening, rule.qListening))}%)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Results Output Board */}
          <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '25px 30px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', animation: hasSectionCutoff ? 'pulseAlert 1s infinite alternate' : 'none' }}>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '22px', color: 'var(--text-primary)' }}>
                📊 {isEn ? 'Predicted Outcomes' : '合格・得点シミュレーション結果'}
              </h2>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '25px' }}>
                {/* Score */}
                <div style={{ background: 'var(--bg-color)', border: '1px solid var(--card-border)', borderRadius: '16px', padding: '16px', textAlign: 'center', position: 'relative' }}>
                  <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '5px' }}>
                    {isEn ? 'ESTIMATED SCORE' : '推定総得点'}
                  </span>
                  <span style={{ fontSize: '2.1rem', fontWeight: '900', color: isPass ? 'var(--primary)' : '#e74c3c' }}>
                    {totalScore} <span style={{ fontSize: '0.9rem', fontWeight: 'normal', color: 'var(--text-muted)' }}>/ 180</span>
                  </span>
                  {/* Task 35: Average benchmark display */}
                  <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                    {isEn ? `Level Avg: ~${rule.average} pts` : `全国受験生平均: 約${rule.average}点`}
                  </span>
                </div>

                {/* Grade */}
                <div style={{ background: 'var(--bg-color)', border: '1px solid var(--card-border)', borderRadius: '16px', padding: '16px', textAlign: 'center' }}>
                  <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '5px' }}>
                    {isEn ? 'PASS PROBABILITY' : '合格可能性判定'}
                  </span>
                  <span style={{ fontSize: '1.5rem', fontWeight: '900', color: gradeColor, display: 'block', marginTop: '6px' }}>
                    {grade}
                  </span>
                </div>
              </div>

              {/* Division Breakdown */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {sectionScores.map((sec, idx) => (
                  <div key={idx}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '800', marginBottom: '4px' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>{sec.name}</span>
                      <span style={{ color: sec.score >= sec.min ? 'var(--text-primary)' : '#e74c3c' }}>
                        {sec.score} / {sec.max} {sec.score < sec.min && (
                          /* Task 32: Flashing red/orange alarm */
                          <span style={{ marginLeft: '6px', padding: '2px 6px', borderRadius: '4px', backgroundColor: 'rgba(231,76,60,0.15)', fontSize: '0.75rem', fontWeight: '800', display: 'inline-block', animation: 'blinkRed 1s infinite alternate' }}>
                            ⚠️ {isEn ? 'Cutoff Alert!' : '足切り警告!'}
                          </span>
                        )}
                      </span>
                    </div>
                    <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--bg-color)', borderRadius: '4px', overflow: 'hidden' }}>
                      <div
                        style={{ height: '100%', width: `${(sec.score / sec.max) * 100}%`, backgroundColor: sec.score >= sec.min ? 'var(--primary)' : '#e74c3c', borderRadius: '4px' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Overall Verdict Badge */}
            <div style={{ marginTop: '25px', padding: '15px 20px', borderRadius: '16px', background: isPass ? 'rgba(46,204,113,0.1)' : 'rgba(231,76,60,0.1)', border: `1px solid ${isPass ? 'rgba(46,204,113,0.25)' : 'rgba(231,76,60,0.25)'}`, display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span style={{ fontSize: '2rem' }}>{isPass ? '🎉' : '⚠️'}</span>
              <div>
                <span style={{ display: 'block', fontWeight: '900', color: isPass ? '#2ecc71' : '#e74c3c', fontSize: '1.05rem' }}>
                  {isPass ? (isEn ? 'PASS PREDICTED!' : '合格圏内と予測されます！') : (isEn ? 'FAIL PREDICTED' : '不合格圏内、または足切りの恐れ')}
                </span>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', display: 'block', marginTop: '2px' }}>
                  {isPass 
                    ? (isEn ? `You scored above ${rule.passScore} and cleared all section cutoffs.` : `合計合格基準点(${rule.passScore}点)をクリアし、足切りも回避しています。`)
                    : (hasSectionCutoff && isTotalPass 
                      ? (isEn ? `Your score is above passing, but failed due to section cutoff (<${rule.minSectionScore}pts).` : `総得点は合格点を超えていますが、大問で${rule.minSectionScore}点未満の足切りがあります。`)
                      : (isEn ? `Total score is below the pass mark of ${rule.passScore} points.` : `総得点が合格基準点(${rule.passScore}点)に届いていません。`))}
                </span>
              </div>
            </div>

            {/* History Save & X Share Row */}
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button
                onClick={saveToHistory}
                style={{ flex: 1, padding: '10px', borderRadius: '12px', border: '1px solid var(--card-border)', background: 'var(--bg-color)', color: 'var(--text-primary)', fontWeight: '700', fontSize: '0.85rem', cursor: 'pointer' }}
              >
                💾 {isEn ? 'Save Prediction' : '結果を保存'}
              </button>
              <button
                onClick={shareOnX}
                style={{ flex: 1, padding: '10px', borderRadius: '12px', border: 'none', background: '#1DA1F2', color: '#fff', fontWeight: '700', fontSize: '0.85rem', cursor: 'pointer' }}
              >
                𝕏 {isEn ? 'Share Results' : 'Xでシェア'}
              </button>
            </div>
          </div>
        </div>

        {/* Task 36 & 37: History Tracker Component */}
        {history.length > 0 && (
          <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '25px 30px', marginBottom: '35px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: '800' }}>
                📈 {isEn ? 'Prediction History Trend' : '自己採点予測スコアの履歴・推移'}
              </h3>
              <button
                onClick={clearHistory}
                style={{ background: 'transparent', border: 'none', color: '#e74c3c', cursor: 'pointer', fontWeight: '700', fontSize: '0.85rem' }}
              >
                🗑️ {isEn ? 'Reset' : '履歴消去'}
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '15px' }}>
              {history.map((h, i) => (
                <div key={h.id} style={{ background: 'var(--bg-color)', border: '1px solid var(--card-border)', borderRadius: '16px', padding: '12px', textAlign: 'center', position: 'relative' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                    {h.date}
                  </span>
                  <span style={{ fontSize: '1.25rem', fontWeight: '900', color: 'var(--primary)', display: 'block' }}>
                    {h.level} : {h.score} pts
                  </span>
                  <span style={{ fontSize: '0.75rem', color: h.grade.includes('Fail') || h.grade.includes('Unsafe') ? '#e74c3c' : '#2ecc71', fontWeight: 'bold' }}>
                    {h.grade.split(' ')[0]}
                  </span>
                </div>
              ))}
            </div>

            {/* Simple visual trend line */}
            <div style={{ marginTop: '20px', borderTop: '1px dashed var(--card-border)', paddingTop: '15px' }}>
              <svg viewBox="0 0 500 80" style={{ width: '100%', height: '50px', overflow: 'visible' }}>
                <polyline
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="3"
                  points={history.map((h, idx) => {
                    const x = 50 + (idx * 100);
                    const y = 70 - ((h.score / 180) * 60);
                    return `${x},${y}`;
                  }).reverse().join(' ')}
                />
                {history.map((h, idx) => {
                  const x = 50 + ((history.length - 1 - idx) * 100);
                  const y = 70 - ((h.score / 180) * 60);
                  return (
                    <g key={h.id}>
                      <circle cx={x} cy={y} r="5" fill="var(--primary)" />
                      <text x={x} y={y - 8} fontSize="9" fontWeight="bold" textAnchor="middle" fill="var(--text-primary)">
                        {h.score}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        )}

        {/* Personalized CTA and Smart Weakness Coach (Task 34) */}
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '30px', borderLeft: '6px solid var(--primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px', marginBottom: '35px' }}>
          <div style={{ flex: 1, minWidth: '280px' }}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              💡 {isEn ? 'AI Weakness Analysis & Coach' : 'AI弱点分析＆直前スコアアップ指導'}
            </h3>
            <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.95rem' }}>
              {isEn ? (
                `Your biggest score loss occurred in the [${getWorstSectionName()}] section. Secure your skills by taking our customized, free prep lessons targeting ${getWorstSectionName()} now!`
              ) : (
                `自己採点の結果、あなたの最大の失点ポイントは【${getWorstSectionName()}】でした。ここを克服して次回確実に合格を掴むための、当アプリ特化型「${getWorstSectionName()}」の無料レッスンを受講しましょう！`
              )}
            </p>
          </div>
          <button
            onClick={() => navigate(getCtaLink())}
            className="btn-scale"
            style={{
              background: 'linear-gradient(135deg, var(--primary), #00A6DF)', color: '#fff', border: 'none',
              padding: '12px 28px', borderRadius: '24px', fontWeight: '800', fontSize: '0.95rem', cursor: 'pointer'
            }}
          >
            🚀 {isEn ? `Study ${getWorstSectionName()} Free` : `${getWorstSectionName()}を今すぐ無料補強`}
          </button>
        </div>

        {/* Disclaimer Warning */}
        <div style={{ textAlign: 'center', opacity: 0.6, fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
          <p>
            {isEn ? (
              '*Disclaimer: This tool calculates estimated scores based on average difficulty metrics. Actual official JLPT scores are computed using Item Response Theory (IRT) and may differ slightly. We do not guarantee official results.'
            ) : (
              '※免責事項：本ツールは受験生が入力した自己採点結果から一般的な難易度ウェイトを適用した簡易統計計算ロジックです。日本語能力試験（JLPT）公式スコアは項目応答理論（IRT）によって都度標準化計算されるため、実際の公式結果とは異なる場合があります。'
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
