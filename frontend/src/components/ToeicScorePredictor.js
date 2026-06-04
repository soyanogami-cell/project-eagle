import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function ToeicScorePredictor() {
  const navigate = useNavigate();
  const location = useLocation();
  const isEn = location.pathname.endsWith('-en');

  // Input States (0 to 100 questions correct)
  const [correctListening, setCorrectListening] = useState(75);
  const [correctReading, setCorrectReading] = useState(68);

  const [history, setHistory] = useState([]);

  useEffect(() => {
    document.title = isEn ? 'TOEIC Score & Pass Predictor | Project Eagle' : 'TOEIC 予想スコア＆自己採点メーター | Project Eagle';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', isEn ? 'Estimate your TOEIC L&R score instantly. Dynamic interactive grid and personalized weakness analysis.' : 'TOEIC自己採点最速判定！リスニングとリーディングの正答数から、本番公式換算基準に準拠した予想スコア範囲（最大990点満点）をメーターで動的逆算。');
  }, [isEn]);

  // Load history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('toeic_predictor_history');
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

  // Scaled Score Calculations (Approximate TOEIC L&R official score curves)
  const getListeningScore = (correct) => {
    if (correct === 0) return 5;
    if (correct >= 96) return 495;
    if (correct >= 90) return 495 - (95 - correct) * 5;
    
    // Normal Range Linear Approximation
    const score = Math.round((correct - 25) * 5.6 + 100);
    return Math.min(490, Math.max(5, Math.round(score / 5) * 5));
  };

  const getReadingScore = (correct) => {
    if (correct === 0) return 5;
    if (correct >= 97) return 495;
    if (correct >= 90) return 495 - (96 - correct) * 5;

    // Normal Range Linear Approximation (Reading is historically slightly harsher than listening)
    const score = Math.round((correct - 28) * 5.7 + 90);
    return Math.min(490, Math.max(5, Math.round(score / 5) * 5));
  };

  const scoreListening = getListeningScore(correctListening);
  const scoreReading = getReadingScore(correctReading);
  const totalScore = scoreListening + scoreReading;

  // Predict score range (statistical deviation of +/- 25 points)
  const minScore = Math.max(10, totalScore - 25);
  const maxScore = Math.min(990, totalScore + 25);

  const averageBenchmark = 585; // Standard TOEIC average benchmark score

  // Score levels determination
  let scoreColor = '#3498db';
  let tier = 'Intermediate';
  let descJa = '基礎力を固め、長文精読とリスニング先読みのリズムを磨くことでさらなる伸び代があります。';
  let descEn = 'Solid foundation. Boost your pace in reading and keep the flow in listening to secure higher tiers.';

  if (totalScore >= 860) {
    scoreColor = '#2ecc71';
    tier = 'Advanced / High Scorer (Gold)';
    descJa = '極めて高い英語力。Part 7のトリプルパッセージでの複数文書をまたぐクロスリファレンスの罠を回避し、990点満点を目指しましょう。';
    descEn = 'Exceptional command. Focus on eliminating rare slip-ups in Part 7 triple passages to secure the ultimate 990 score.';
  } else if (totalScore >= 730) {
    scoreColor = '#00A6DF';
    tier = 'Upper Intermediate (Blue)';
    descJa = 'ビジネス実務で英語を使えるレベル。リーディングPart 5＆6での損切りペースを20秒に固定し、Part 7に時間をしっかり割くのが鍵。';
    descEn = 'Highly professional. Solidify your Part 5/6 pacing to 20s per question to release maximum time for Part 7 passages.';
  } else if (totalScore >= 470) {
    scoreColor = '#f1c40f';
    tier = 'Intermediate (Green)';
    descJa = '一般的なやり取りができるレベル。Part 2の最初の疑問詞聞き取りと、Part 5の基本文法品詞問題の処理スピードを最優先で強化。';
    descEn = 'Functional English. Focus heavily on grasping first 3 words in Part 2 and mastering core grammar patterns in Part 5.';
  } else {
    scoreColor = '#e74c3c';
    tier = 'Beginner (Orange)';
    descJa = '英語の基礎構築フェーズ。中学レベルの英単語・基本文法（品詞、時制、能動・受動）を徹底的に復習することからスタートしましょう。';
    descEn = 'Foundation building phase. Begin by thoroughly reviewing middle-school level vocabulary and absolute core grammar constructs.';
  }

  // Find worst area
  const isListeningWeaker = scoreListening < scoreReading;
  const worstPart = isListeningWeaker ? 'listening' : 'reading';

  const getCtaLink = () => isListeningWeaker ? '/guide/toeic-part2' : '/guide/toeic-part7';
  const getWorstPartName = () => {
    return isListeningWeaker 
      ? (isEn ? 'Listening (Part 2 - 4)' : 'リスニングセクション (Part 2-4)') 
      : (isEn ? 'Reading (Part 5 - 7)' : 'リーディングセクション (Part 5-7)');
  };

  // Task 36: Save prediction history
  const saveToHistory = () => {
    const newEntry = {
      id: Date.now(),
      score: totalScore,
      listening: scoreListening,
      reading: scoreReading,
      tier,
      date: new Date().toLocaleDateString(isEn ? 'en-US' : 'ja-JP', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
    };
    const updated = [newEntry, ...history].slice(0, 5);
    setHistory(updated);
    localStorage.setItem('toeic_predictor_history', JSON.stringify(updated));
    handleVibrate();
  };

  // Task 37: Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('toeic_predictor_history');
    handleVibrate();
  };

  // Task 38: X Share integration
  const shareOnX = () => {
    const text = isEn 
      ? `I predicted my TOEIC L&R score on Project Eagle! Estimated score: ${minScore}-${maxScore} (Tier: ${tier}). Weakness: ${getWorstPartName()}. Test your score now!`
      : `Project EagleのTOEIC自己採点シミュレーターで、予想スコア判定を行いました！推定スコア: ${minScore}〜${maxScore}点 (レベル: ${tier})。私の弱点は【${getWorstPartName()}】でした！`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent('https://soya-eagle-online.web.app/guide/toeic-score-predictor')}`;
    window.open(url, '_blank');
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
            <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{isEn ? 'Score Predictor' : 'スコア予測シミュレーター'}</span>
          </div>

          <button
            onClick={() => navigate(isEn ? '/guide/toeic-score-predictor' : '/guide/toeic-score-predictor-en')}
            style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer' }}
          >
            🌐 {isEn ? '日本語版を読む' : 'Read in English'}
          </button>
        </div>

        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: '45px' }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '15px' }}>📈</div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '16px', background: 'linear-gradient(135deg, var(--text-primary), var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {isEn ? 'TOEIC L&R Estimated Score Predictor' : 'TOEIC 予想スコア＆自己採点シミュレーター'}
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
            {isEn ? 'Quickly calculate your estimated standard TOEIC L&R score by entering your correct listening and reading counts.' : '本番試験が終わったら即座にスコア逆算！リスニングとリーディングの正答数から、本番標準化スケールに沿った予想スコア幅を美麗メーターで描画。'}
          </p>
        </div>

        {/* Configuration Panel and Results Board */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginBottom: '40px' }}>
          {/* Sliders Panel */}
          <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '25px 30px' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '35px', color: 'var(--text-primary)' }}>
              ✍️ {isEn ? 'Estimated Correct Answers' : 'セクション別正答数自己申告'}
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '35px' }}>
              {/* Listening Slider */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.95rem', fontWeight: '800' }}>
                  <span style={{ color: 'var(--text-primary)' }}>🎧 {isEn ? 'Listening Section' : 'リスニングセクション'}</span>
                  <span style={{ color: 'var(--primary)', fontSize: '1.05rem' }}>{correctListening} / 100 Qs</span>
                </div>
                <div style={{ position: 'relative', width: '100%' }}>
                  <input
                    type="range" min="0" max="100" value={correctListening}
                    onChange={(e) => { setCorrectListening(Number(e.target.value)); handleVibrate(); }}
                    style={{ width: '100%', accentColor: 'var(--primary)' }}
                  />
                  {/* Task 39: Tooltip */}
                  <div style={{
                    position: 'absolute',
                    left: `${correctListening}%`,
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
                    {correctListening} Qs ({scoreListening}pts)
                  </div>
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginTop: '6px' }}>
                  {isEn ? `Estimated L-Score: ${scoreListening} pts` : `予測Lスコア: ${scoreListening} 点`}
                </span>
              </div>

              {/* Reading Slider */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.95rem', fontWeight: '800' }}>
                  <span style={{ color: 'var(--text-primary)' }}>📚 {isEn ? 'Reading Section' : 'リーディングセクション'}</span>
                  <span style={{ color: 'var(--primary)', fontSize: '1.05rem' }}>{correctReading} / 100 Qs</span>
                </div>
                <div style={{ position: 'relative', width: '100%' }}>
                  <input
                    type="range" min="0" max="100" value={correctReading}
                    onChange={(e) => { setCorrectReading(Number(e.target.value)); handleVibrate(); }}
                    style={{ width: '100%', accentColor: 'var(--primary)' }}
                  />
                  {/* Task 39: Tooltip */}
                  <div style={{
                    position: 'absolute',
                    left: `${correctReading}%`,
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
                    {correctReading} Qs ({scoreReading}pts)
                  </div>
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginTop: '6px' }}>
                  {isEn ? `Estimated R-Score: ${scoreReading} pts` : `予測Rスコア: ${scoreReading} 点`}
                </span>
              </div>
            </div>
          </div>

          {/* Graphical Output Board */}
          <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '25px 30px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '22px', color: 'var(--text-primary)' }}>
                📊 {isEn ? 'Estimated Score Metrics' : '予測スコア＆ランク判定'}
              </h2>

              <div style={{ textAlign: 'center', background: 'var(--bg-color)', border: '1px solid var(--card-border)', borderRadius: '20px', padding: '22px 20px', marginBottom: '20px' }}>
                <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '8px' }}>
                  {isEn ? 'PREDICTED SCORE RANGE' : '標準誤差つき・予測トータルスコア範囲'}
                </span>
                <span style={{ fontSize: '2.5rem', fontWeight: '900', color: scoreColor, background: `linear-gradient(135deg, ${scoreColor}, #00A6DF)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  {minScore} 〜 {maxScore}
                </span>
                
                {/* Task 33: SVG score range bar representation */}
                <div style={{ width: '100%', padding: '0 10px', boxSizing: 'border-box' }}>
                  <svg width="100%" height="30" style={{ overflow: 'visible', marginTop: '15px' }}>
                    <rect x="0" y="10" width="100%" height="8" rx="4" fill="var(--card-border)" />
                    <rect
                      x={`${(minScore / 990) * 100}%`}
                      y="8"
                      width={`${((maxScore - minScore) / 990) * 100}%`}
                      height="12"
                      rx="6"
                      fill="url(#rangeGrad)"
                      style={{ opacity: 0.85 }}
                    />
                    <circle cx={`${(totalScore / 990) * 100}%`} cy="14" r="8" fill="var(--primary)" stroke="#fff" strokeWidth="2" />
                    <defs>
                      <linearGradient id="rangeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3498db" />
                        <stop offset="100%" stopColor="#2ecc71" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '8px', fontWeight: 'bold' }}>
                  {isEn ? `Average score point: ${totalScore} / 990` : `平均推定スコア中心点: ${totalScore} 点 / 990点満点`}
                </span>
                {/* Task 35: Average benchmark */}
                <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  {isEn ? `Standard Global Average: ~${averageBenchmark} pts` : `全日本受験生平均: 約${averageBenchmark}点`}
                </span>
              </div>

              {/* Sub-scores details */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                <div style={{ background: 'var(--bg-color)', border: '1px solid var(--card-border)', borderRadius: '14px', padding: '12px', textAlign: 'center' }}>
                  <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--text-muted)' }}>Listening</span>
                  <span style={{ fontSize: '1.25rem', fontWeight: '900', color: 'var(--text-primary)' }}>{scoreListening} pts</span>
                </div>
                <div style={{ background: 'var(--bg-color)', border: '1px solid var(--card-border)', borderRadius: '14px', padding: '12px', textAlign: 'center' }}>
                  <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--text-muted)' }}>Reading</span>
                  <span style={{ fontSize: '1.25rem', fontWeight: '900', color: 'var(--text-primary)' }}>{scoreReading} pts</span>
                </div>
              </div>
            </div>

            {/* Level Verdict Badge */}
            <div style={{ padding: '14px 18px', borderRadius: '16px', background: 'var(--bg-color)', border: '1px solid var(--card-border)', marginBottom: '15px' }}>
              <span style={{ display: 'block', fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '4px' }}>
                🏆 {isEn ? 'ESTIMATED PROFICIENCY TIER' : '目標・推定到達レベル帯'}
              </span>
              <span style={{ fontSize: '1.05rem', fontWeight: '900', color: scoreColor, display: 'block', marginBottom: '4px' }}>
                {tier}
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, display: 'block' }}>
                {isEn ? descEn : descJa}
              </span>
            </div>

            {/* History Save & X Share Row */}
            <div style={{ display: 'flex', gap: '10px' }}>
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
                <div key={h.id} style={{ background: 'var(--bg-color)', border: '1px solid var(--card-border)', borderRadius: '16px', padding: '12px', textAlign: 'center' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                    {h.date}
                  </span>
                  <span style={{ fontSize: '1.25rem', fontWeight: '900', color: 'var(--primary)', display: 'block' }}>
                    {h.score} pts
                  </span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginTop: '2px' }}>
                    L: {h.listening} / R: {h.reading}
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
                    const y = 70 - ((h.score / 990) * 60);
                    return `${x},${y}`;
                  }).reverse().join(' ')}
                />
                {history.map((h, idx) => {
                  const x = 50 + ((history.length - 1 - idx) * 100);
                  const y = 70 - ((h.score / 990) * 60);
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

        {/* Personalized Coach recommendation (Task 34) */}
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '30px', borderLeft: '6px solid var(--primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px', marginBottom: '35px' }}>
          <div style={{ flex: 1, minWidth: '280px' }}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              🎯 {isEn ? 'AI Weakness Recovery Strategy' : 'AI弱点抽出＆最優先スコア獲得ルート'}
            </h3>
            <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.95rem' }}>
              {isEn ? (
                `Your standard score shows slightly more losses in the [${getWorstPartName()}] division. Secure those points immediately by taking our free practice tests and custom tutorials for ${getWorstPartName()}!`
              ) : (
                `自己採点データの分析結果、あなたの得点ロスは【${getWorstPartName()}】に顕著です。本アプリの特設「${isListeningWeaker ? 'Part 2間接応答対策' : 'Part 7読解スピード強化'}」の無料トレーニングを今すぐ試してみましょう！`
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
            ⚡ {isEn ? 'Start Weakness Prep' : '弱点補強トレーニング ➔'}
          </button>
        </div>

        {/* Disclaimer Warning */}
        <div style={{ textAlign: 'center', opacity: 0.6, fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
          <p>
            {isEn ? (
              '*Disclaimer: This score estimator uses standard statistics to approximate standard scaled scores from raw correct answers. Actual official TOEIC scores are standard-scaled based on stats from each exam administration and may have up to +/- 30pts deviation.'
            ) : (
              '※免責事項：本ツールは受験生が入力した正答数から、標準的な統計データを適用して算出した予測スコア（5点刻み）です。実際のTOEIC公式スコアは全受験者の統計値を基に同一試験内のスケール計算を行うため、本結果とは最大±30点程度の標準誤差が生じる可能性があります。'
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
