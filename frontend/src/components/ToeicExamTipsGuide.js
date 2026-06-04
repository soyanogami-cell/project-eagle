import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const INITIAL_ITEMS = {
  ja: [
    { id: 'ticket', text: '受験票（証明写真をのり貼りした有効なもの）', category: 'must', required: true },
    { id: 'id', text: '本人確認書類（運転免許証、パスポート、マイナンバーカード等）', category: 'must', required: true },
    { id: 'pencil', text: 'HBの鉛筆またはマークシート用シャープペンシル（芯が太い1.3mmが時短に超強力）', category: 'must', required: true },
    { id: 'eraser', text: 'よく消える消しゴム（マークシートの幅に合わせた角があるものが便利）', category: 'must', required: true },
    { id: 'watch', text: '腕時計（アナログ推奨。スマートウォッチ不可）', category: 'must', required: true },
    { id: 'jacket', text: '調整用の上着（会場によって冷房・暖房の風が直撃するため必須）', category: 'comfort', required: false },
    { id: 'snack', text: 'ラムネ・ブドウ糖チョコ（リスニング終了後に食べることでリーディングの集中力を維持）', category: 'comfort', required: false },
    { id: 'drink', text: 'ペットボトルの飲み物（試験中の水分補給用）', category: 'comfort', required: false }
  ],
  en: [
    { id: 'ticket', text: 'Admission Ticket (Valid with photo pasted securely)', category: 'must', required: true },
    { id: 'id', text: 'Identification (Driver\'s License, Passport, My Number Card, etc.)', category: 'must', required: true },
    { id: 'pencil', text: 'HB Pencils or Marking Sheet Mechanical Pencil (1.3mm thick lead saves massive time)', category: 'must', required: true },
    { id: 'eraser', text: 'High-quality Eraser (Preferably with sharp corners to erase single bubbles)', category: 'must', required: true },
    { id: 'watch', text: 'Wristwatch (Analog recommended to grasp remaining time intuitively. No smartwatches)', category: 'must', required: true },
    { id: 'jacket', text: 'Extra Layer / Jacket (AC and heating vary drastically by venue)', category: 'comfort', required: false },
    { id: 'snack', text: 'Glucose Candy / Chocolates (Eat right after Listening to fuel Reading focus)', category: 'comfort', required: false },
    { id: 'drink', text: 'Bottled Drink (Keep hydrated during breaks before the test starts)', category: 'comfort', required: false }
  ]
};

const TRAPS_BY_PART = {
  LISTENING: {
    nameJa: '🎧 リスニングセクション (Part 1 - 4)',
    nameEn: '🎧 Listening Section (Part 1 - 4)',
    trapsJa: [
      { id: 'toeic_l1', text: '【Part 1】「音声の主語」と「写真の人物」が一致しているか？ 動作を表す現在進行形（is being done / されている最中）の罠にひっかからない。', checked: false },
      { id: 'toeic_l2', text: '【Part 2】最初の3語（特に Who / When / Where / Why / How）を聞き逃さない。Yes/Noで答えられない間接的・ひねった回答を常に疑う。', checked: false },
      { id: 'toeic_l3', text: '【Part 3 & 4】絶対に「設問の先読み（3つの問い）」を死守する。会話・説明文が始まったら設問用紙に目は落とさず、音声のストーリーに100%集中する。', checked: false },
      { id: 'toeic_l4', text: '【Part 3 & 4】会話が終わったら、次の会話が始まる前にマークシートを瞬時に塗り終え、ただちに次の先読みを開始する。', checked: false }
    ],
    trapsEn: [
      { id: 'toeic_l1', text: '[Part 1] Check if the subject match the photo. Watch out for "is being done" (action in progress) when no one is performing it.', checked: false },
      { id: 'toeic_l2', text: '[Part 2] Focus heavily on the first 3 words (Who/When/Where/Why/How). Be ready for indirect answers ("Ask the manager", "Not decided yet").', checked: false },
      { id: 'toeic_l3', text: '[Part 3 & 4] Strictly pre-read the 3 questions before the passage starts. Once the audio plays, look away from the text and focus 100% on listening.', checked: false },
      { id: 'toeic_l4', text: '[Part 3 & 4] Right as the dialogue ends, bubble the answers instantly and pre-read the next set of questions immediately. Never fall behind.', checked: false }
    ]
  },
  READING: {
    nameJa: '📚 リーディングセクション (Part 5 - 7)',
    nameEn: '📚 Reading Section (Part 5 - 7)',
    trapsJa: [
      { id: 'toeic_r1', text: '【Part 5】1問あたり「平均20秒」の鉄則を守る。選択肢を見て品詞か語彙かを瞬時に見極める。分からない問題は悩まず「C」などを塗って次へ行く。', checked: false },
      { id: 'toeic_r2', text: '【Part 6】文脈挿入問題は、空所の前後だけでなく「パラグラフ全体のテーマ・時制・接続詞」に注目する。', checked: false },
      { id: 'toeic_r3', text: '【Part 7】長文読解は「大問ごとの時間配分（シングルは1問1分、マルチは1.5分）」を厳守。時計を頻繁に見る。', checked: false },
      { id: 'toeic_r4', text: '【Part 7】マルチパッセージでは、2〜3つの文書をまたぐクロスリファレンス情報が必ず出題されることを意識する。', checked: false }
    ],
    trapsEn: [
      { id: 'toeic_r1', text: '[Part 5] Adhere to the "20s per question" rule. Identify instantly if it is a parts-of-speech or vocabulary issue. If stuck, guess and move on.', checked: false },
      { id: 'toeic_r2', text: '[Part 6] In sentence insertion, look beyond the blank. Connect it to paragraph themes, tenses, and logical transitions (Therefore, However).', checked: false },
      { id: 'toeic_r3', text: '[Part 7] Enforce strict pacing (1m per Q for single, 1.5m per Q for multi-passages). Glancing at your watch frequently prevents time-collapse.', checked: false },
      { id: 'toeic_r4', text: '[Part 7] In double/triple passages, look out for cross-document links (e.g. sender of email matching the name on a schedule exception list).', checked: false }
    ]
  }
};

const EXAM_STORIES = [
  { quote: '「マークシートの塗りつぶしだけで合計3分以上失っていました。1.3mm極太マークペンに変えた瞬間、腕の疲れもなくなりスコアも急上昇！」', author: 'TOEIC 855点取得生' },
  { quote: '「Part 5でこだわって3分粘った結果、最後のダブル・トリプルが丸々塗り絵になりました。20秒損切りは絶対法則です！」', author: 'TOEIC 780点取得生' }
];

export default function ToeicExamTipsGuide() {
  const navigate = useNavigate();
  const location = useLocation();
  const isEn = location.pathname.endsWith('-en');

  const [activeTab, setActiveTab] = useState('LISTENING');
  const [items, setItems] = useState([]);
  const [trapsListening, setTrapsListening] = useState([]);
  const [trapsReading, setTrapsReading] = useState([]);

  // Task 61: Schedule planner starting point
  const [examStartTime, setExamStartTime] = useState('13:00');

  // Task 66: Mindfulness breathe widget
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathePhase, setBreathePhase] = useState('Inhale (吸う)');
  const [breatheSeconds, setBreatheSeconds] = useState(4);

  // Task 67: Silent Clock face state
  const [clockDegrees, setClockDegrees] = useState({ hour: 0, minute: 0, second: 0 });

  useEffect(() => {
    // Clock tick
    const clockInterval = setInterval(() => {
      const now = new Date();
      const s = now.getSeconds();
      const m = now.getMinutes();
      const h = now.getHours();
      setClockDegrees({
        second: s * 6,
        minute: m * 6 + s * 0.1,
        hour: (h % 12) * 30 + m * 0.5
      });
    }, 1000);
    return () => clearInterval(clockInterval);
  }, []);

  // Load state or initial
  useEffect(() => {
    const langKey = isEn ? 'en' : 'ja';
    setItems(INITIAL_ITEMS[langKey].map(i => ({ ...i, checked: false })));
    setTrapsListening(TRAPS_BY_PART.LISTENING[langKey === 'en' ? 'trapsEn' : 'trapsJa'].map(t => ({ ...t, checked: false })));
    setTrapsReading(TRAPS_BY_PART.READING[langKey === 'en' ? 'trapsEn' : 'trapsJa'].map(t => ({ ...t, checked: false })));
  }, [isEn]);

  useEffect(() => {
    document.title = isEn ? 'TOEIC Exam Day Strategy & Checklist | Project Eagle' : 'TOEIC 凡ミス回避＆直前対策チェックリスト | Project Eagle';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', isEn ? 'Boost your TOEIC score by avoiding critical pitfalls. Interactive checklist for test day gear and strategies.' : 'TOEIC試験当日にスコアを30点アップさせるための直前準備。リスニング先読みペースの死守、Part 5での30秒損切りルール、マークシート時短ツール等の持ち物チェックリスト。');
  }, [isEn]);

  // Breathing timer
  useEffect(() => {
    let interval = null;
    if (breathingActive) {
      interval = setInterval(() => {
        setBreatheSeconds(prev => {
          if (prev <= 1) {
            setBreathePhase(current => {
              if (current === 'Inhale (吸う)') return 'Hold (止める)';
              if (current === 'Hold (止める)') return 'Exhale (吐く)';
              return 'Inhale (吸う)';
            });
            return 4;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [breathingActive]);

  // Task 62: Sort items array: unchecked first, checked at bottom
  const toggleItem = (id) => {
    setItems(prev => {
      const updated = prev.map(i => i.id === id ? { ...i, checked: !i.checked } : i);
      return updated.sort((a, b) => (a.checked === b.checked ? 0 : a.checked ? 1 : -1));
    });
  };

  const toggleTrapListening = (id) => {
    setTrapsListening(prev => {
      const updated = prev.map(t => t.id === id ? { ...t, checked: !t.checked } : t);
      return updated.sort((a, b) => (a.checked === b.checked ? 0 : a.checked ? 1 : -1));
    });
  };

  const toggleTrapReading = (id) => {
    setTrapsReading(prev => {
      const updated = prev.map(t => t.id === id ? { ...t, checked: !t.checked } : t);
      return updated.sort((a, b) => (a.checked === b.checked ? 0 : a.checked ? 1 : -1));
    });
  };

  // Task 64: Reset checklist
  const resetChecklist = () => {
    const langKey = isEn ? 'en' : 'ja';
    setItems(INITIAL_ITEMS[langKey].map(i => ({ ...i, checked: false })));
    setTrapsListening(TRAPS_BY_PART.LISTENING[langKey === 'en' ? 'trapsEn' : 'trapsJa'].map(t => ({ ...t, checked: false })));
    setTrapsReading(TRAPS_BY_PART.READING[langKey === 'en' ? 'trapsEn' : 'trapsJa'].map(t => ({ ...t, checked: false })));
  };

  // Task 63: Critical missing alert
  const hasCriticalMissing = () => {
    const criticalIds = ['ticket', 'pencil', 'watch', 'id'];
    const criticalItems = items.filter(i => criticalIds.includes(i.id));
    if (criticalItems.length === 0) return false;
    return criticalItems.some(i => !i.checked);
  };

  // Task 61 & 70: Perfect Morning Routine timeline calculator
  const getTimelineSchedule = () => {
    const [h, m] = examStartTime.split(':').map(Number);
    const getFormattedTimeDiff = (mins) => {
      let totalMins = h * 60 + m + mins;
      if (totalMins < 0) totalMins += 1440;
      const scheduledH = Math.floor(totalMins / 60) % 24;
      const scheduledM = totalMins % 60;
      return `${scheduledH.toString().padStart(2, '0')}:${scheduledM.toString().padStart(2, '0')}`;
    };

    return [
      { time: getFormattedTimeDiff(-240), text: isEn ? 'Wake up, take a shower to wake language centers' : '起床。熱めのシャワーで言語脳を完全起動' },
      { time: getFormattedTimeDiff(-180), text: isEn ? 'Glucose study warm up (Solve 5 simple Part 5 Qs)' : 'ブドウ糖チャージ＆Part 5の基礎問題を5問だけ解いて脳内暖機運転' },
      { time: getFormattedTimeDiff(-90), text: isEn ? 'Light carb lunch (Energy boost, avoid sleeping)' : '軽めの高糖質ランチ（眠気を防ぐため炭水化物は少量）' },
      { time: getFormattedTimeDiff(-45), text: isEn ? 'Arrive at venue station (Huge restroom lines!)' : '最寄り駅到着（会場トイレは猛烈な行列のため、駅で必ず済ませる）' },
      { time: getFormattedTimeDiff(-15), text: isEn ? 'Take seat, jiggle 1.3mm pencil, set silent analog watch' : '着席。1.3mm極太ペンシルのグリップ感を確かめ、アナログ時計をセット' },
      { time: getFormattedTimeDiff(0), text: isEn ? 'Exam Starts! Focus 100% on Part 1' : '試験開始！Part 1の最初の写真に意識を極限集中' }
    ];
  };

  const checkedItemsCount = items.filter(i => i.checked).length;
  const checkedListeningCount = trapsListening.filter(t => t.checked).length;
  const checkedReadingCount = trapsReading.filter(t => t.checked).length;

  const totalCount = items.length + trapsListening.length + trapsReading.length;
  const totalChecked = checkedItemsCount + checkedListeningCount + checkedReadingCount;
  const percent = totalCount > 0 ? Math.round((totalChecked / totalCount) * 100) : 0;

  const currentTraps = activeTab === 'LISTENING' ? trapsListening : trapsReading;
  const toggleCurrentTrap = activeTab === 'LISTENING' ? toggleTrapListening : toggleTrapReading;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)', fontFamily: '"Inter", Arial, sans-serif' }}>
      
      {/* Header */}
      <header style={{ padding: '16px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--card-border)', background: 'var(--card-bg)' }}>
        <div style={{ fontSize: '1.4rem', fontWeight: '900', cursor: 'pointer' }} onClick={() => navigate('/')}>🦅 Project Eagle</div>
        <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: 'linear-gradient(135deg, var(--primary), #00A6DF)', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '20px', fontWeight: '800', cursor: 'pointer' }}>
          {isEn ? 'Practice Free →' : '無料で練習する →'}
        </button>
      </header>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '50px 20px 80px' }}>
        
        {/* Breadcrumb & Switcher */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '35px', fontSize: '0.9rem', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>🏠 Home</span>
            <span>/</span>
            <span style={{ cursor: 'pointer' }} onClick={() => navigate(isEn ? '/guide/toeic-en' : '/guide/toeic')}>{isEn ? 'TOEIC Guide' : 'TOEIC総合ガイド'}</span>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{isEn ? 'Exam Day Prep' : '直前チェックリスト'}</span>
          </div>

          <button
            onClick={() => navigate(isEn ? '/guide/toeic-exam-tips' : '/guide/toeic-exam-tips-en')}
            style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer' }}
          >
            🌐 {isEn ? '日本語版を読む' : 'Read in English'}
          </button>
        </div>

        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: '45px' }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '15px' }}>📈</div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '16px', background: 'linear-gradient(135deg, var(--text-primary), var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {isEn ? 'TOEIC Exam Day Strategy & Checklist' : 'TOEIC 凡ミス回避＆直前対策チェックリスト'}
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
            {isEn ? 'Every second counts in TOEIC. Tap each gear item and critical strategy before the test starts to stay calm and claim your extra 30+ points!' : 'TOEICは1秒の遅れが致命傷になります。試験当日の朝や会場に向かう途中で、万全の持ち物と各大問の「プロ直伝ミス回避戦略」をタップして最終確認しましょう！'}
          </p>
        </div>

        {/* Task 63 Warning Alert */}
        {hasCriticalMissing() && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ background: 'linear-gradient(135deg, rgba(230,126,34,0.15), rgba(230,126,34,0.03))', border: '1px solid rgba(230,126,34,0.3)', borderRadius: '20px', padding: '18px 24px', marginBottom: '35px', borderLeft: '6px solid #e67e22' }}>
            <span style={{ fontWeight: '800', color: '#e67e22', display: 'block', fontSize: '0.95rem', marginBottom: '4px' }}>
              ⚠️ {isEn ? 'REQUIRED GEAR MISSING WARNING' : '【警告】TOEIC必須装備の未チェックアラート'}
            </span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              {isEn 
                ? 'Your Admission Ticket, 1.3mm Pencils, wristwatch or ID is not checked yet! Packing these is an absolute priority.'
                : '受験票、筆記用具、腕時計、本人確認書類のいずれかが未チェックです！これらは一つでも忘れると受験できません。必ずカバンに入れましょう。'}
            </span>
          </motion.div>
        )}

        {/* Task 69: 1.3mm Mechanical Pencil Pro Recommendation Card */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(52,152,219,0.15) 0%, rgba(52,152,219,0.02) 100%)',
          border: '1px solid rgba(52,152,219,0.3)',
          borderRadius: '24px', padding: '25px', marginBottom: '35px',
          display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap'
        }}>
          <div style={{ fontSize: '3rem' }}>✏️</div>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <h3 style={{ margin: '0 0 5px 0', fontSize: '1.1rem', fontWeight: '900', color: 'var(--primary)' }}>
              🔥 {isEn ? 'TOEIC Secret Hack: The 1.3mm Marking Pencil' : 'スコア直撃！マークシート専用「1.3mm極太シャープ」のススメ'}
            </h3>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {isEn 
                ? 'Standard 0.5mm pencils take 4 to 5 strokes to bubble a single circle. A 1.3mm lead takes exactly 1.5 strokes! Across 200 questions, this tiny difference saves over 3.5 minutes of pure bubbling time—giving you enough margin to read 2 more entire articles in Part 7!'
                : '一般的な0.5mmのシャーペンは1つの丸を塗るのに4〜5往復かかりますが、マークシート専用の1.3mm極太芯なら「たったの1.5往復」で塗り潰し完了。200問全体で約3.5分以上の純粋な時短効果があり、Part 7の長文をもう2本丸ごと精読する時間を生み出します！'}
            </p>
          </div>
        </div>

        {/* Task 66 & 67: Mindfulness Breathing & Clock widgets */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px', marginBottom: '35px' }}>
          
          {/* Breathing */}
          <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 15px 0', fontSize: '1.05rem', fontWeight: '800' }}>
              🧘 {isEn ? 'Pre-Exam Mindfulness breathing' : '超高速度戦 直前マインドフルネス呼吸'}
            </h3>
            
            <div style={{ position: 'relative', width: '120px', height: '120px', marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <motion.div 
                animate={{ scale: breathingActive ? (breathePhase === 'Inhale (吸う)' ? 1.3 : breathePhase === 'Hold (止める)' ? 1.3 : 0.85) : 1 }}
                transition={{ duration: 4, ease: "easeInOut" }}
                style={{
                  position: 'absolute', width: '90px', height: '90px', borderRadius: '45px',
                  border: '3px solid #2ecc71', boxShadow: '0 0 15px rgba(46,204,113,0.4)',
                  background: 'rgba(46,204,113,0.06)'
                }}
              />
              <div style={{ zIndex: 2, fontWeight: '900', color: 'var(--text-primary)' }}>
                {breathingActive ? breathePhase : (isEn ? 'Idle' : '未起動')}
                <div style={{ fontSize: '0.8rem', fontWeight: 'normal', color: 'var(--text-muted)' }}>
                  {breathingActive ? `${breatheSeconds}s` : ''}
                </div>
              </div>
            </div>

            <button 
              onClick={() => {
                setBreathingActive(!breathingActive);
                setBreathePhase('Inhale (吸う)');
                setBreatheSeconds(4);
              }}
              style={{ background: 'var(--primary)', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '15px', fontWeight: '800', cursor: 'pointer' }}
            >
              {breathingActive ? (isEn ? 'Stop Routine' : '呼吸を終了') : (isEn ? 'Start 4-4-4 Breath' : '呼吸法を開始')}
            </button>
          </div>

          {/* Clock */}
          <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '25px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '1.05rem', fontWeight: '800', textAlign: 'center' }}>
              🕒 {isEn ? 'Silent Analog Clock Simulation' : '本番想定「無音アナログ時計」'}
            </h3>
            <p style={{ margin: '0 0 15px 0', fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'center' }}>
              {isEn ? 'Get used to tracking remaining time without ticking or digital hints.' : '残り時間が感覚的に分かりやすいアナログ盤に目を慣らしておきましょう。'}
            </p>
            {/* Clock body */}
            <div style={{
              width: '100px', height: '100px', borderRadius: '50px',
              border: '4px solid var(--text-primary)', position: 'relative',
              background: 'var(--bg-color)', boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
            }}>
              {/* Hour hand */}
              <div style={{
                position: 'absolute', width: '4px', height: '28px', background: 'var(--text-primary)',
                top: '22px', left: '48px', transformOrigin: 'bottom center',
                transform: `rotate(${clockDegrees.hour}deg)`
              }} />
              {/* Minute hand */}
              <div style={{
                position: 'absolute', width: '2.5px', height: '40px', background: '#3498db',
                top: '10px', left: '48.75px', transformOrigin: 'bottom center',
                transform: `rotate(${clockDegrees.minute}deg)`
              }} />
              {/* Second hand */}
              <div style={{
                position: 'absolute', width: '1px', height: '44px', background: '#e74c3c',
                top: '6px', left: '49.5px', transformOrigin: 'bottom center',
                transform: `rotate(${clockDegrees.second}deg)`
              }} />
              {/* Center */}
              <div style={{ position: 'absolute', width: '6px', height: '6px', borderRadius: '3px', background: 'var(--text-primary)', top: '47px', left: '47px' }} />
            </div>
          </div>

        </div>

        {/* Task 61 & 70: Venue schedule planner timeline with Morning Routine */}
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '30px', marginBottom: '35px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
            <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '900' }}>
              📍 {isEn ? 'TOEIC Perfect Exam-Day Timeline' : 'TOEIC 試験会場入り・当日朝最強ルーティン'}
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{isEn ? 'Test Start Time:' : '試験開始時刻:'}</span>
              <input 
                type="time" 
                value={examStartTime} 
                onChange={(e) => setExamStartTime(e.target.value)}
                style={{
                  background: 'var(--bg-color)', border: '1px solid var(--card-border)', color: 'var(--text-primary)',
                  padding: '5px 10px', borderRadius: '10px', fontWeight: '800', cursor: 'pointer'
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', borderLeft: '3px solid var(--primary)', paddingLeft: '20px', marginLeft: '10px' }}>
            {getTimelineSchedule().map((item, idx) => (
              <div key={idx} style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '-27px', top: '4px', width: '12px', height: '12px', borderRadius: '6px', background: 'var(--primary)' }} />
                <span style={{ fontSize: '0.95rem', fontWeight: '800', color: 'var(--primary)' }}>{item.time}</span>
                <p style={{ margin: '3px 0 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: '600' }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Progress Gauge */}
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '24px 30px', boxShadow: '0 8px 32px rgba(0,0,0,0.05)', marginBottom: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ fontWeight: '800', fontSize: '1rem', color: 'var(--text-primary)' }}>
              🎯 {isEn ? 'TOEIC Preparation Score' : 'TOEIC 直前仕上がり度'}
            </span>
            <span style={{ fontWeight: '900', fontSize: '1.3rem', color: 'var(--primary)' }}>{percent}%</span>
          </div>
          <div style={{ width: '100%', height: '14px', backgroundColor: 'var(--bg-color)', borderRadius: '7px', overflow: 'hidden', border: '1px solid var(--card-border)' }}>
            <motion.div
              style={{ height: '100%', background: 'linear-gradient(90deg, var(--primary), #00D2FF)' }}
              animate={{ width: `${percent}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', alignItems: 'center' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
              {isEn ? `Cleared ${totalChecked} out of ${totalCount} critical tasks.` : `全 ${totalCount} 項目中、 ${totalChecked} 項目を確認しました。`}
            </p>
            <button 
              onClick={resetChecklist} 
              style={{ background: 'transparent', border: 'none', color: '#e74c3c', fontSize: '0.82rem', fontWeight: '800', cursor: 'pointer' }}
            >
              🔄 {isEn ? 'Reset Checklist' : 'チェックリストの初期化'}
            </button>
          </div>
        </div>

        {/* Printable Grid (Task 68) */}
        <div className="print-grid" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          {/* Section 1: Must-have items */}
          <div style={{ pageBreakInside: 'avoid' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '18px', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
              🎒 {isEn ? '1. Hardware & Gear Checklist' : '1. 持ち物・最強装備チェック'}
            </h2>
            <div style={{ display: 'grid', gap: '12px' }}>
              {items.map(item => (
                <div
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '15px', background: 'var(--card-bg)', border: '1px solid var(--card-border)',
                    borderRadius: '16px', padding: '16px 20px', cursor: 'pointer', transition: 'all 0.2s',
                    borderColor: item.checked ? 'var(--primary)' : 'var(--card-border)',
                    opacity: item.checked ? 0.75 : 1
                  }}
                >
                  <div style={{
                    width: '24px', height: '24px', borderRadius: '6px', border: '2px solid var(--card-border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    backgroundColor: item.checked ? 'var(--primary)' : 'transparent',
                    borderColor: item.checked ? 'var(--primary)' : 'var(--card-border)',
                    color: '#fff', fontSize: '0.9rem', fontWeight: 'bold'
                  }}>
                    {item.checked && '✓'}
                  </div>
                  <div style={{ flex: 1, textDecoration: item.checked ? 'line-through' : 'none', color: item.checked ? 'var(--text-muted)' : 'var(--text-primary)', fontSize: '0.98rem', fontWeight: '600' }}>
                    {item.text}
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: '800', padding: '4px 10px', borderRadius: '10px', background: item.category === 'must' ? 'rgba(231,76,60,0.1)' : 'rgba(52,152,219,0.1)', color: item.category === 'must' ? '#e74c3c' : '#3498db' }}>
                    {item.category === 'must' ? (isEn ? 'REQUIRED' : '必須') : (isEn ? 'RECOMMENDED' : '推奨')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Strategy by Level */}
          <div style={{ pageBreakInside: 'avoid' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '10px' }}>
              <h2 style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px', margin: 0 }}>
                ⚠️ {isEn ? '2. Score-Maximizing Strategies' : '2. 失点回避・即効スコアUP戦略'}
              </h2>
              <div style={{ display: 'flex', gap: '4px', background: 'var(--card-bg)', border: '1px solid var(--card-border)', padding: '4px', borderRadius: '12px' }}>
                {Object.keys(TRAPS_BY_PART).map(partKey => (
                  <button
                    key={partKey}
                    onClick={() => setActiveTab(partKey)}
                    style={{
                      border: 'none', background: activeTab === partKey ? 'var(--primary)' : 'transparent',
                      color: activeTab === partKey ? '#fff' : 'var(--text-secondary)',
                      padding: '6px 12px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: '800', cursor: 'pointer', transition: 'all 0.15s'
                    }}
                  >
                    {isEn ? TRAPS_BY_PART[partKey].nameEn : TRAPS_BY_PART[partKey].nameJa}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '24px 30px', marginBottom: '20px' }}>
              <p style={{ margin: '0 0 20px 0', fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5, fontWeight: '700' }}>
                ⚡ {isEn ? `Focus points for TOEIC ${activeTab}. Make sure you enforce these rules!` : `TOEIC ${activeTab === 'LISTENING' ? 'リスニング' : 'リーディング'}で絶対に死守すべき実戦ルールです。`}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <AnimatePresence mode="popLayout">
                  {currentTraps.map(trap => (
                    <motion.div
                      key={trap.id}
                      onClick={() => toggleCurrentTrap(trap.id)}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        display: 'flex', alignItems: 'flex-start', gap: '15px', background: 'var(--bg-color)', border: '1px solid var(--card-border)',
                        borderRadius: '16px', padding: '16px 20px', cursor: 'pointer', transition: 'all 0.2s',
                        borderColor: trap.checked ? 'var(--primary)' : 'var(--card-border)',
                        opacity: trap.checked ? 0.75 : 1
                      }}
                    >
                      <div style={{
                        width: '24px', height: '24px', borderRadius: '6px', border: '2px solid var(--card-border)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '2px',
                        backgroundColor: trap.checked ? 'var(--primary)' : 'transparent',
                        borderColor: trap.checked ? 'var(--primary)' : 'var(--card-border)',
                        color: '#fff', fontSize: '0.9rem', fontWeight: 'bold', flexShrink: 0
                      }}>
                        {trap.checked && '✓'}
                      </div>
                      <div style={{ flex: 1, textDecoration: trap.checked ? 'line-through' : 'none', color: trap.checked ? 'var(--text-muted)' : 'var(--text-primary)', fontSize: '0.96rem', lineHeight: 1.5, fontWeight: '600' }}>
                        {trap.text}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>

        </div>

        {/* Task 65 Quotes */}
        <div style={{ marginBottom: '35px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '900', color: 'var(--text-primary)', marginBottom: '15px' }}>
            💬 {isEn ? 'Exam Day Real-Life Pacing Lessons' : 'TOEIC先輩受験生の戦術的アドバイス'}
          </h3>
          <div style={{ display: 'grid', gap: '15px' }}>
            {EXAM_STORIES.map((st, idx) => (
              <div key={idx} style={{
                background: 'rgba(52,152,219,0.06)', border: '1px solid rgba(52,152,219,0.15)',
                borderRadius: '20px', padding: '18px 22px'
              }}>
                <p style={{ margin: '0 0 8px 0', fontSize: '0.92rem', color: 'var(--text-primary)', fontStyle: 'italic', lineHeight: 1.5, fontWeight: '600' }}>{st.quote}</p>
                <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '800', display: 'block', textAlign: 'right' }}>— {st.author}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Mental Strategy Block */}
        <div style={{ background: 'linear-gradient(135deg, rgba(52,152,219,0.1), rgba(52,152,219,0.02))', border: '1px solid rgba(52,152,219,0.2)', borderRadius: '24px', padding: '24px 28px', borderLeft: '6px solid var(--primary)', marginTop: '35px' }}>
          <h3 style={{ margin: '0 0 10px 0', fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            ⏱️ {isEn ? 'The Golden Rules of Pacing' : 'スコア崩壊を必ず防ぐ「損切り」と「先読み」のルール'}
          </h3>
          <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.96rem' }}>
            {isEn ? (
              '1. Don\'t linger: in Reading, if a grammar question takes more than 30 seconds, pick a choice instantly and MOVE ON. 2. Listening: if you miss a word, let it go immediately. Do not keep thinking about the past question while the next audio starts. 3. Ensure you have at least 50 minutes for Part 7!'
            ) : (
              '1. 立ち止まらない勇気（損切りルール）：リーディングセクション（Part 5 & 6）で分からない問題は30秒以内に必ずどれか一つマークして諦め、ただちに次へ進みましょう。 2. リスニングでの忘却ルール：聞き取れなかった単語があったら、その瞬間にその問題は諦めてください。次の問題が流れている時に未練を残すと、雪崩式に全滅します。 3. Part 7の開始時には「残り50分以上」を何があっても確保しましょう！'
            )}
          </p>
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: '60px' }}>
          <button 
            onClick={() => window.print()}
            style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', padding: '14px 30px', borderRadius: '25px', fontWeight: '800', cursor: 'pointer', marginRight: '10px' }}
          >
            🖨️ {isEn ? 'Print Checklist (A4 1-Page)' : 'チェックリストをA4印刷する'}
          </button>
          <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: 'linear-gradient(135deg, var(--primary), #00A6DF)', color: '#fff', border: 'none', padding: '14px 45px', borderRadius: '28px', fontWeight: '900', fontSize: '1.15rem', cursor: 'pointer', boxShadow: '0 8px 25px rgba(0,118,255,0.4)' }}>
            🦅 {isEn ? 'Start Free Speed Practice Now' : '無料で今すぐタイム練習を始める'}
          </button>
        </div>
      </div>

      {/* Task 68 Printing Styles */}
      <style>{`
        @media print {
          body { background: #fff !important; color: #000 !important; font-size: 11pt !important; }
          header, button, input, select, .btn-scale, nav, a, hr { display: none !important; }
          .print-grid { display: grid !important; grid-template-columns: 1fr 1fr !important; gap: 20px !important; }
          .var-card-bg { background: #fff !important; border: 1px solid #000 !important; }
          @page { size: A4; margin: 10mm 15mm; }
        }
      `}</style>
    </div>
  );
}
