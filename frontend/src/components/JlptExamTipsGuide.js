import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const INITIAL_ITEMS = {
  ja: [
    { id: 'ticket', text: '受験票（写真を貼ったもの、または指定のもの）', category: 'must', required: true },
    { id: 'writing', text: 'HBかBの鉛筆数本、またはシャープペンシル（芯の予備も）', category: 'must', required: true },
    { id: 'watch', text: '腕時計（アラーム無音、スマートウォッチ不可）', category: 'must', required: true },
    { id: 'id', text: '身分証明書（在留カード、パスポート、免許証等）', category: 'must', required: true },
    { id: 'eraser', text: 'よく消えるプラスチック消しゴム（2個以上）', category: 'must', required: false },
    { id: 'mask', text: 'マスク（必要に応じて予備も持参）', category: 'comfort', required: false },
    { id: 'water', text: 'ペットボトルの水（試験室で飲めるようラベルを剥がす）', category: 'comfort', required: false },
    { id: 'jacket', text: '上着・カーディガン（室温調整が激しいため必須）', category: 'comfort', required: false },
    { id: 'snack', text: 'ラムネやチョコレート（休み時間の脳への糖分補給用）', category: 'comfort', required: false }
  ],
  en: [
    { id: 'ticket', text: 'Exam Voucher (Voucher with photo or designated format)', category: 'must', required: true },
    { id: 'writing', text: 'HB or B Pencils, or Mechanical Pencils (with spare leads)', category: 'must', required: true },
    { id: 'watch', text: 'Wristwatch (No alarms, Smartwatches strictly prohibited)', category: 'must', required: true },
    { id: 'id', text: 'Identification (Residence card, Passport, Driver\'s license, etc.)', category: 'must', required: true },
    { id: 'eraser', text: 'High-quality Plastic Erasers (2 or more recommended)', category: 'must', required: false },
    { id: 'mask', text: 'Face Mask (Prepare spares just in case)', category: 'comfort', required: false },
    { id: 'water', text: 'Bottled Water (Remove label to avoid warnings in exam room)', category: 'comfort', required: false },
    { id: 'jacket', text: 'Jacket or Cardigan (Crucial due to strong AC temperature changes)', category: 'comfort', required: false },
    { id: 'snack', text: 'Sugary Snacks/Chocolate (For glucose boost during breaks)', category: 'comfort', required: false }
  ]
};

const TRAPS_BY_LEVEL = {
  N1: {
    ja: [
      { id: 'n1_t1', text: '【言語知識】第1問からこだわりすぎない。分からない単語は30秒で見切りをつけて「星マーク並び替え」や「読解」に時間を割く。', checked: false },
      { id: 'n1_t2', text: '【文法】「星マーク並び替え」は、まず選択肢の修飾関係（助詞と名詞の結合など）をメモ用紙に小さくグループ化してから並べる。', checked: false },
      { id: 'n1_t3', text: '【読解】長文問題（大問12〜13）は問いを先に読んで「何を問われているか」を明確にしてから本文をスキャンする。', checked: false },
      { id: 'n1_t4', text: '【読解】「統合理解（複数テキスト比較）」では、2つの文章の「共通点」と「対立点」に二重線を引いて識別する。', checked: false },
      { id: 'n1_t5', text: '【聴解】即時応答（短いセリフへの応答）は、頭の中で状況（敬語の関係性、丁寧さの度合い）を瞬時にシミュレーションする。', checked: false }
    ],
    en: [
      { id: 'n1_t1', text: '[Language Knowledge] Don\'t obsess over Q1. Give up on unknown words within 30s to secure time for "Star Scrambles" and "Reading".', checked: false },
      { id: 'n1_t2', text: '[Grammar] In "Star Scrambles", group connected particles/nouns first before fitting the entire line.', checked: false },
      { id: 'n1_t3', text: '[Reading] For long passages, read questions first to know exactly what keywords/claims to scan for.', checked: false },
      { id: 'n1_t4', text: '[Reading] In "Integrated Comprehension", mark the common points and opposing claims clearly with different symbols.', checked: false },
      { id: 'n1_t5', text: '[Listening] In Quick Response, immediately simulate the social relationship (Keigo, hierarchy) in your head.', checked: false }
    ]
  },
  N2: {
    ja: [
      { id: 'n2_t1', text: '【言語知識】文字・語彙を25分、文法を15分で素早く終わらせ、読解に必ず65分を残す。', checked: false },
      { id: 'n2_t2', text: '【文法】似たような機能語（「〜に際して」「〜にあたって」等）の微妙なニュアンスの違い（フォーマル度、後件の制限）を直前にチェックする。', checked: false },
      { id: 'n2_t3', text: '【読解】「指示語（これ・それ・あれ）」が指す内容は、原則として「その指示語の直前の文」に隠されている。', checked: false },
      { id: 'n2_t4', text: '【読解】最後の「情報検索」は、問題文の条件（料金、時間、例外規定）を先に読み、チラシや案内文の該当箇所だけを狙い撃ちする。', checked: false },
      { id: 'n2_t5', text: '【聴解】「課題理解」では、会話の最初のアナウンスで「誰が・何をしなければならないか」のタスクを絶対に聞き漏らさない。', checked: false }
    ],
    en: [
      { id: 'n2_t1', text: '[Language Knowledge] Speed through Vocab in 25m and Grammar in 15m to guarantee 65m for the Reading section.', checked: false },
      { id: 'n2_t2', text: '[Grammar] Keep the subtle nuances of functional grammar (e.g., formal levels, negative endings) fresh in your mind.', checked: false },
      { id: 'n2_t3', text: '[Reading] The targets of demonstrative pronouns (Kore, Sore, Are) are almost always hidden in the immediate preceding sentence.', checked: false },
      { id: 'n2_t4', text: '[Reading] In "Information Retrieval", read conditions (price, rules, exceptions) first, then pinpoint the flyer text.', checked: false },
      { id: 'n2_t5', text: '[Listening] In Task Comprehension, pay 100% attention to the first line stating who must do what.', checked: false }
    ]
  },
  N3: {
    ja: [
      { id: 'n3_t1', text: '【言語知識】漢字問題は、送り仮名の形（「表す」と「現れる」など）や濁点の有無に細心の注意を払う。', checked: false },
      { id: 'n3_t2', text: '【文法】「は・が・を・に」などの基本助詞の組み合わせ、および「〜てみる」「〜ておく」等の補助動詞の基本を押さえる。', checked: false },
      { id: 'n3_t3', text: '【読解】文章が急に長くなるため、段落ごとの中心文（たいてい最初か最後の文）に線を引いて話の道筋を見失わないようにする。', checked: false },
      { id: 'n3_t4', text: '【読解】「なぜ」を問われたら、その文の直前・直後にある「から」「ため」「のだ」などの理由表現を探す。', checked: false },
      { id: 'n3_t5', text: '【聴解】「発話表現」では、イラストの中の人物の矢印を見て、「誰が誰に向かって言うセリフか」を瞬時に見極める。', checked: false }
    ],
    en: [
      { id: 'n3_t1', text: '[Language Knowledge] In Kanji questions, look closely at Okurigana (kana suffixes) and Voiced mark (dakuten) differences.', checked: false },
      { id: 'n3_t2', text: '[Grammar] Review basic particle combinations (wa/ga/o/ni) and auxiliary verbs like "te-miru" and "te-oku".', checked: false },
      { id: 'n3_t3', text: '[Reading] Since texts get longer, underline key topic sentences (usually at the start or end of paragraphs) to trace the plot.', checked: false },
      { id: 'n3_t4', text: '[Reading] When asked "Why?", search for reason indicators like "kara", "tame", or "noda" right before or after the phrase.', checked: false },
      { id: 'n3_t5', text: '[Listening] In Verbal Expressions, check the arrow on the illustration to understand who is speaking to whom.', checked: false }
    ]
  },
  N4: {
    ja: [
      { id: 'n4_t1', text: '【言語知識】動詞の活用形（可能動詞、使役形、受身形、使役受身形）の形を頭の中で整理しておく。', checked: false },
      { id: 'n4_t2', text: '【文法】「〜そうだ（伝聞・様態）」「〜ようだ（推量・比喩）」などの重要文法の違いを再確認する。', checked: false },
      { id: 'n4_t3', text: '【読解】主語（誰が行動したか）が途中で省略されるので常に補いながら読む。', checked: false },
      { id: 'n4_t4', text: '【読解】問題文の「正しいものはどれか」と「正しくないものはどれか」を読み間違えないよう問題に印をつける。', checked: false },
      { id: 'n4_t5', text: '【聴解】数字、曜日、時間、順番を問う問題が多いため、聞き取った数字をメモに書き留める。', checked: false }
    ],
    en: [
      { id: 'n4_t1', text: '[Language Knowledge] Clarify verb conjugations (Potential, Causative, Passive, and Causative-Passive) before the exam.', checked: false },
      { id: 'n4_t2', text: '[Grammar] Double-check high-frequency grammar differences like "souda" (hearsay/appearance) and "youda" (looks like/conjecture).', checked: false },
      { id: 'n4_t3', text: '[Reading] Pay close attention to omitted subjects. Japanese frequently drops subjects mid-paragraph.', checked: false },
      { id: 'n4_t4', text: '[Reading] Don\'t mix up "Which is correct?" and "Which is NOT correct?". Write big O or X on your paper.', checked: false },
      { id: 'n4_t5', text: '[Listening] Numbers, days, times, and order are tested heavily. Jot down a timeline.', checked: false }
    ]
  },
  N5: {
    ja: [
      { id: 'n5_t1', text: '【言語知識】ひらがなから漢字、漢字からひらがなへの変換。「て形」や「た形」の基本ルールを思い出す。', checked: false },
      { id: 'n5_t2', text: '【文法】「〜てください」「〜てはいけません」「〜てもいいです」などの超基本文法パターンの意味を再点検。', checked: false },
      { id: 'n5_t3', text: '【読解】非常に短い文章。答えは必ず文中にそのままの言葉で書いてあるので、焦らず探す。', checked: false },
      { id: 'n5_t4', text: '【読解】「〜は」「〜が」「〜も」などの助詞一つで意味が大きく変わるため、引っ掛けに注意する。', checked: false },
      { id: 'n5_t5', text: '【聴解】問題用紙に描かれたイラスト（カバン、コップなど）の「違い」を、音が流れる前に確認する。', checked: false }
    ],
    en: [
      { id: 'n5_t1', text: '[Language Knowledge] Practice shifting Hiragana/Kanji and double-check basic "-te" and "-ta" verb conjugation rules.', checked: false },
      { id: 'n5_t2', text: '[Grammar] Review absolute basic patterns like "-te kudasai", "-te wa ikemasen", and "-te mo ii desu".', checked: false },
      { id: 'n5_t3', text: '[Reading] Short passages. Answers are written verbatim in the text. Do not guess; find the exact sentence matches.', checked: false },
      { id: 'n5_t4', text: '[Reading] Particles (wa, ga, mo, ni, de) change meanings entirely. Watch out for simple particle swaps.', checked: false },
      { id: 'n5_t5', text: '[Listening] Scan illustration differences (bag shapes, cup designs) before the voice track starts.', checked: false }
    ]
  }
};

// Task 65: Experiential Quotes
const EXAM_STORIES = [
  { quote: '「時計の無音アラームを切り忘れ、試験中にピピッとなり即刻一発退場になりました。アナログ時計を絶対買うべき！」', author: 'N2受験生(22歳)' },
  { quote: '「受験票に写真を貼り忘れ、当日の朝にコンビニに駆け込んで大パニックに。前日夜の確認を舐めてはいけません。」', author: 'N1受験生(26歳)' },
  { quote: '「読解の最中に急激な便意が。駅のトイレも会場のトイレも信じられない行列なので、1時間前の到着が超おすすめ。」', author: 'N3受験生(30歳)' }
];

export default function JlptExamTipsGuide() {
  const navigate = useNavigate();
  const location = useLocation();
  const isEn = location.pathname.endsWith('-en');

  const [level, setLevel] = useState('N2');
  const [items, setItems] = useState([]);
  const [traps, setTraps] = useState([]);

  // Task 61: Exam day scheduler planner state
  const [examStartTime, setExamStartTime] = useState('13:30');

  // Task 66: Mindfulness breathing guide states
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathePhase, setBreathePhase] = useState('Hold'); // Inhale, Hold, Exhale
  const [breatheSeconds, setBreatheSeconds] = useState(4);

  // Task 67: Mute Analog Clock simulation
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
  }, [isEn]);

  useEffect(() => {
    const langKey = isEn ? 'en' : 'ja';
    setTraps(TRAPS_BY_LEVEL[level][langKey].map(t => ({ ...t, checked: false })));
  }, [level, isEn]);

  useEffect(() => {
    document.title = isEn ? 'JLPT Exam Day Tips & Prep Checklist | Project Eagle' : 'JLPT 試験直前チェックリスト＆凡ミス回避攻略ガイド | Project Eagle';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', isEn ? 'The ultimate interactive checklist and pitfall-avoidance guide for JLPT test day. Stay calm and secure your score.' : 'JLPT試験前夜〜当日にスマホで使える持ち物チェックリストと、N5〜N1のレベル別「絶対にやってはいけないケアレスミス回避集」を完全統合。');
  }, [isEn]);

  // Task 66: Breathing cycle timer
  useEffect(() => {
    let interval = null;
    if (breathingActive) {
      interval = setInterval(() => {
        setBreatheSeconds(prev => {
          if (prev <= 1) {
            setBreathePhase(current => {
              if (current === 'Inhale (吸う)') {
                return 'Hold (止める)';
              } else if (current === 'Hold (止める)') {
                return 'Exhale (吐く)';
              } else {
                return 'Inhale (吸う)';
              }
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

  const toggleTrap = (id) => {
    setTraps(prev => {
      const updated = prev.map(t => t.id === id ? { ...t, checked: !t.checked } : t);
      return updated.sort((a, b) => (a.checked === b.checked ? 0 : a.checked ? 1 : -1));
    });
  };

  // Task 64: Reset checklist
  const resetChecklist = () => {
    const langKey = isEn ? 'en' : 'ja';
    setItems(INITIAL_ITEMS[langKey].map(i => ({ ...i, checked: false })));
    setTraps(TRAPS_BY_LEVEL[level][langKey].map(t => ({ ...t, checked: false })));
  };

  // Task 63: Critical checklist missing warning trigger
  const hasCriticalMissing = () => {
    const criticalIds = ['ticket', 'writing', 'watch', 'id'];
    const criticalItems = items.filter(i => criticalIds.includes(i.id));
    if (criticalItems.length === 0) return false;
    return criticalItems.some(i => !i.checked);
  };

  // Timeline Planner reverse calculation (Task 61)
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
      { time: getFormattedTimeDiff(-180), text: isEn ? 'Wake up, trigger language neurons' : '起床。シャワーを浴びて言語中枢を刺激' },
      { time: getFormattedTimeDiff(-120), text: isEn ? 'Light carbs & sugar boost lunch' : 'ブドウ糖を補給する軽めの昼食（炭水化物は控える）' },
      { time: getFormattedTimeDiff(-60), text: isEn ? 'Arrive at local station (Avoid venue toilet lines!)' : '会場の最寄り駅に到着（会場内トイレの劇的な混雑を避けるため駅で済ませる）' },
      { time: getFormattedTimeDiff(-30), text: isEn ? 'Take seat, mute alarm, verify watch face' : '着席。スマホの電源を切り、腕時計の無音設定を確認' },
      { time: getFormattedTimeDiff(0), text: isEn ? 'Exam Starts! Take a deep breath' : '筆記試験スタート！深呼吸を1回' }
    ];
  };

  const totalCount = items.length + traps.length;
  const totalChecked = items.filter(i => i.checked).length + traps.filter(t => t.checked).length;
  const percent = totalCount > 0 ? Math.round((totalChecked / totalCount) * 100) : 0;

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
            <span style={{ cursor: 'pointer' }} onClick={() => navigate(isEn ? '/guide/jlpt-en' : '/guide/jlpt')}>{isEn ? 'JLPT Guide' : 'JLPT総合ガイド'}</span>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{isEn ? 'Exam Day Tips' : '試験直前対策'}</span>
          </div>

          <button
            onClick={() => navigate(isEn ? '/guide/jlpt-exam-tips' : '/guide/jlpt-exam-tips-en')}
            style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer' }}
          >
            🌐 {isEn ? '日本語版を読む' : 'Read in English'}
          </button>
        </div>

        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: '45px' }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '15px' }}>📋</div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '16px', background: 'linear-gradient(135deg, var(--text-primary), var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {isEn ? 'JLPT Exam Day Prep & Checklist' : 'JLPT 試験直前チェックリスト＆凡ミス回避攻略'}
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
            {isEn ? 'Don\'t let silly mistakes ruin months of study. Use this dynamic interactive checklist on your way to the venue to stay 100% prepared!' : '数ヶ月の努力を凡ミスで台無しにしないために。試験会場に向かう電車の中や前夜に、必須の持ち物と各大問の「超実戦的トラップ回避法」を一つずつ確認しましょう！'}
          </p>
        </div>

        {/* Task 63: Critical item missing warning box */}
        {hasCriticalMissing() && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ background: 'linear-gradient(135deg, rgba(230,126,34,0.15), rgba(230,126,34,0.03))', border: '1px solid rgba(230,126,34,0.3)', borderRadius: '20px', padding: '18px 24px', marginBottom: '35px', borderLeft: '6px solid #e67e22' }}>
            <span style={{ fontWeight: '800', color: '#e67e22', display: 'block', fontSize: '0.95rem', marginBottom: '4px' }}>
              ⚠️ {isEn ? 'CRITICAL GEAR MISSING ALERTS' : '【警告】必須持ち物の未チェックアラート'}
            </span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              {isEn 
                ? 'Make sure to confirm your Exam Voucher, Pencils, and wristwatch. Forgetting these may result in instant disqualification!'
                : '受験票、筆記用具、身分証明書、腕時計が未チェックです！これらは一つでも忘れると試験室に入れない、もしくは即失格になる恐れがあります。'}
            </span>
          </motion.div>
        )}

        {/* Task 66 & 67 Mindfulness Breathing & Clock widgets */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px', marginBottom: '35px' }}>
          
          {/* Mindfulness breathing ring */}
          <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 15px 0', fontSize: '1.05rem', fontWeight: '800' }}>
              🧘 {isEn ? 'Mindfulness Breathing Ring' : '試験直前マインドフルネス呼吸法'}
            </h3>
            
            <div style={{ position: 'relative', width: '120px', height: '120px', marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {/* Outer pulsing ring */}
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

          {/* Task 67 Visual Muted Clock */}
          <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '25px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '1.05rem', fontWeight: '800', textAlign: 'center' }}>
              🕒 {isEn ? 'Silent Analog Clock Simulation' : '本番想定「無音アナログ時計」'}
            </h3>
            <p style={{ margin: '0 0 15px 0', fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'center' }}>
              {isEn ? 'Practice reading times without ticking sounds or digital popups.' : 'カチカチ音もデジタル数字もない「時間盤」に今から目を慣らしておきましょう。'}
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
              {/* Center point */}
              <div style={{ position: 'absolute', width: '6px', height: '6px', borderRadius: '3px', background: 'var(--text-primary)', top: '47px', left: '47px' }} />
            </div>
          </div>

        </div>

        {/* Task 61 Venue Arrival Schedule Planner */}
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '30px', marginBottom: '35px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
            <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '900' }}>
              📍 {isEn ? 'Exam Day Schedule Planner' : '試験会場入り・当日朝スケジュールプランナー'}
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
                {/* Node circle */}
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
              🔥 {isEn ? 'Exam Readiness Score' : '試験当日・合格準備完了度'}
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
              {isEn ? `Checked ${totalChecked} out of ${totalCount} prep tasks.` : `全 ${totalCount} 項目中、 ${totalChecked} 項目をクリアしました。`}
            </p>
            {/* Task 64: Reset button */}
            <button 
              onClick={resetChecklist} 
              style={{ background: 'transparent', border: 'none', color: '#e74c3c', fontSize: '0.82rem', fontWeight: '800', cursor: 'pointer' }}
            >
              🔄 {isEn ? 'Reset All Checklist' : 'チェックリストの初期化'}
            </button>
          </div>
        </div>

        {/* Interactive Lists */}
        <div className="print-grid" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          {/* Section 1: Must-have items */}
          <div style={{ pageBreakInside: 'avoid' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '18px', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
              🎒 {isEn ? '1. Bag Check: Items & Gear' : '1. 持ち物・装備チェックリスト'}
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
                ⚠️ {isEn ? '2. Careless Mistakes Prevention' : '2. ケアレスミス＆ひっかけ回避リスト'}
              </h2>
              {/* Level Tab Selectors */}
              <div style={{ display: 'flex', gap: '4px', background: 'var(--card-bg)', border: '1px solid var(--card-border)', padding: '4px', borderRadius: '12px' }}>
                {['N5', 'N4', 'N3', 'N2', 'N1'].map(lvl => (
                  <button
                    key={lvl}
                    onClick={() => setLevel(lvl)}
                    style={{
                      border: 'none', background: level === lvl ? 'var(--primary)' : 'transparent',
                      color: level === lvl ? '#fff' : 'var(--text-secondary)',
                      padding: '6px 12px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: '800', cursor: 'pointer', transition: 'all 0.15s'
                    }}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '24px 30px', marginBottom: '20px' }}>
              <p style={{ margin: '0 0 20px 0', fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5, fontWeight: '700' }}>
                💡 {isEn ? `Expert level-specific traps for JLPT ${level}. Check each before the bell rings!` : `JLPT ${level} 特有の落とし穴リスト。試験直前の着席時までに全て確認し、脳に叩き込みましょう。`}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <AnimatePresence mode="popLayout">
                  {traps.map(trap => (
                    <motion.div
                      key={trap.id}
                      onClick={() => toggleTrap(trap.id)}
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

        {/* Task 65 quotes Experiential Bubble Cards UI */}
        <div style={{ marginBottom: '35px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '900', color: 'var(--text-primary)', marginBottom: '15px' }}>
            💬 {isEn ? 'Exam Day Real-Life Horror Stories' : '受験生リアル失敗談（他山の石）'}
          </h3>
          <div style={{ display: 'grid', gap: '15px' }}>
            {EXAM_STORIES.map((st, idx) => (
              <div key={idx} style={{
                background: 'rgba(52,152,219,0.06)', border: '1px solid rgba(52,152,219,0.15)',
                borderRadius: '20px', padding: '18px 22px', position: 'relative'
              }}>
                <p style={{ margin: '0 0 8px 0', fontSize: '0.92rem', color: 'var(--text-primary)', fontStyle: 'italic', lineHeight: 1.5, fontWeight: '600' }}>{st.quote}</p>
                <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '800', display: 'block', textAlign: 'right' }}>— {st.author}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Mental Pacing Box */}
        <div style={{ background: 'linear-gradient(135deg, rgba(46,204,113,0.1), rgba(46,204,113,0.02))', border: '1px solid rgba(46,204,113,0.2)', borderRadius: '24px', padding: '24px 28px', borderLeft: '6px solid #2ecc71', marginTop: '35px' }}>
          <h3 style={{ margin: '0 0 10px 0', fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            🧘 {isEn ? 'Ultimate Mindset Routine' : '合格を引き寄せるマインドセット・ルーティン'}
          </h3>
          <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.96rem' }}>
            {isEn ? (
              '1. Breathe deeply when the exam begins. 2. If you meet an impossible question, spend at most 3 minutes, bubble a random guess, and MOVE ON immediately. 3. Listening section has NO extra buffering time at the end: bubble your answer sheet immediately as each question finishes!'
            ) : (
              '1. 試験開始の合図があったら、焦らずにまず深呼吸を1回しましょう。 2. 見た瞬間に分からない難問は、最大3分で諦め、何か1つの選択肢を塗って即座に次の問題へ進む（後で戻れば十分です）。 3. 聴解試験では「最後にマークシートを塗るための余分な時間」はありません。問題音声の終了と同時に回収されるため、1問終わるごとにその場で必ずマークしてください！'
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
            🦅 {isEn ? 'Practice Free Simulated Exams' : '無料で最終仕上げ問題を解く'}
          </button>
        </div>
      </div>

      {/* Task 68 A4 Printing clean layout styles */}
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
