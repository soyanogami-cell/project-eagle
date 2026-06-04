import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import InteractiveDemoQuiz from './InteractiveDemoQuiz';
import { COURSES } from '../coursesData';
import { openUrl } from '../utils/openUrl';

const demoQuestions = {
  ja: [
    {
      id: 'demo_n2_vocab',
      question: '正しいものを選んでください： 彼女は（　）が良くて、誰にでも好かれる。',
      choices: ['愛想（あいそう）', '理想（りそう）', '思想（しそう）', '空想（くうそう）'],
      answer: '愛想（あいそう）',
      explanation: {
        ja: '「愛想（あいそう）が良い」は、人に対する態度がにこやかで好感が持てる様子を表します。理想（りそう）は完全な状態、思想（しそう）は考え方、空想（くうそう）は非現実的な想像を意味します。',
        en: '"Aisou ga yoi" means to be amiable and friendly. "Risou" is ideal, "Shisou" is thought/ideology, and "Kuusou" is daydream.'
      }
    },
    {
      id: 'demo_n2_grammar',
      question: '正しいものを選んでください： 彼は諦める（　）最後まで戦い抜いた。',
      choices: ['ことなく', 'ことから', 'ことに', 'こととして'],
      answer: 'ことなく',
      explanation: {
        ja: '「〜ことなく」は「〜ないで（without doing...）」という意味の書き言葉です。「諦めることなく最後まで戦い抜いた」で「諦めずに最後まで戦った」となります。',
        en: '"~ koto naku" is a formal expression meaning "without doing ~". Here, it means "He fought to the very end without giving up".'
      }
    },
    {
      id: 'demo_toeic_grammar',
      question: 'Choose the correct answer: It is essential to ( ) this document before signing.',
      choices: ['review', 'reviews', 'reviewed', 'reviewing'],
      answer: 'review',
      explanation: {
        ja: '「It is essential to + 動詞の原形」で「〜することが不可欠である」という表現になります。toの直後なので動詞の原形である「review」が正解です。',
        en: 'The phrase "It is essential to" must be followed by the base form of the verb. Therefore, "review" is the correct choice.'
      }
    }
  ],
  en: [
    {
      id: 'demo_n2_vocab_en',
      question: 'Fill in the blank: She is very amiable ( ) and liked by everyone. 彼女は（　）が良くて、誰にでも好かれる。',
      choices: ['Aisou (amiability)', 'Risou (ideal)', 'Shisou (ideology)', 'Kuusou (daydream)'],
      answer: 'Aisou (amiability)',
      explanation: {
        en: '"Aisou ga yoi" is a common Japanese idiom meaning friendly, sociable, or amiable. "Risou" means ideal, "Shisou" means ideology, and "Kuusou" means daydream.',
        ja: '「愛想（あいそう）が良い」は、人に対する態度がにこやかで好感が持てる様子を表します。'
      }
    },
    {
      id: 'demo_n2_grammar_en',
      question: 'Fill in the blank: He fought to the very end ( ) giving up. 彼は諦める（　）最後まで戦い抜いた。',
      choices: ['koto naku (without)', 'koto kara (because)', 'koto ni (especially)', 'koto toshite (assuming)'],
      answer: 'koto naku (without)',
      explanation: {
        en: '"~ koto naku" translates to "without doing ~" or "never doing ~". In this context, it fits perfectly to describe fighting to the end without giving up.',
        ja: '「〜ことなく」は「〜ないで（without doing...）」という意味の文法表現です。'
      }
    },
    {
      id: 'demo_toeic_grammar_en',
      question: 'Choose the correct word: It is essential to ( ) this document before signing.',
      choices: ['review', 'reviews', 'reviewed', 'reviewing'],
      answer: 'review',
      explanation: {
        en: 'The structure "It is essential to" requires an infinitive verb (base form). "review" is the base form.',
        ja: '「It is essential to + 動詞の原形」の形を取るため、原形である「review」が入ります。'
      }
    }
  ]
};


// Detect browser language
const getBrowserLang = () => {
  const lang = navigator.language || navigator.languages?.[0] || 'en';
  return lang.startsWith('ja') ? 'ja' : 'en';
};

const T = {
  badge1: { en: '#1 AI Learner', ja: '#1 AI Learner' },
  badge2: { en: '☁️ Backed by Google Cloud Startup Program', ja: '☁️ Backed by Google Cloud Startup Program' },
  heroTitle: {
    en: <>Turn Learning Into a Game<br />& Make Memory Your Superpower</>,
    ja: <>学習をゲームに変え、『記憶』を資産化する<br />次世代語学プラットフォーム Project Eagle</>,
  },
  heroSub: {
    en: 'The gamified language app for Japanese, English, TOEIC & JLPT learners. Our spaced-repetition algorithm defeats the forgetting curve, turning your effort into real skills.',
    ja: '日本語、英語、TOEIC、JLPT学習者のためのゲーミフィケーション・アプリ。忘却曲線を打ち破る最適化されたレビューで、あなたの努力を確実な力に変えます。',
  },
  cta: { en: 'Start Learning — Free', ja: '無料で学習を始める' },
  login: { en: 'Login', ja: 'Login' },
  stats: [
    { emoji: '🎓', value: '12,000+', label: { en: 'Questions Answered', ja: '問題が解かれた' } },
    { emoji: '🌍', value: '15+', label: { en: 'Countries', ja: 'カ国から利用' } },
    { emoji: '🔥', value: '500+', label: { en: 'Active Learners', ja: 'アクティブ学習者' } },
  ],
  featuresTitle: {
    en: 'Why Does Project Eagle Deliver Results?',
    ja: 'なぜ Project Eagle は結果が出るのか？',
  },
  featuresSub: {
    en: 'A "sticky" learning system powered by AI & cognitive science',
    ja: 'AIと認知科学に基づいた「続く」学習システム',
  },
  features: [
    {
      emoji: '🔥',
      title: { en: 'The Ultimate Retention Engine', ja: '究極の継続エンジン' },
      desc: {
        en: 'Eliminate boring drills. Streaks, level-ups, and coin rewards keep you motivated every day — naturally.',
        ja: '退屈な反復作業を排除し、連続学習日数（Streak）とレベルアップ、コイン報酬といった強力なゲーミフィケーションで、毎日のモチベーションを自然に維持します。',
      },
    },
    {
      emoji: '🌍',
      title: { en: 'Viral & Community-Driven', ja: 'バイラル＆コミュニティ' },
      desc: {
        en: 'Share your progress with learners worldwide. Post milestones on social media and stay inspired by your peers.',
        ja: '世界中の学習者と進捗をシェアし、共に成長できる環境を提供します。マイルストーンをSNSで共有し、仲間の刺激を受けながら目標へ到達しましょう。',
      },
    },
    {
      emoji: '🧠',
      title: { en: 'Cutting-Edge Learning Experience', ja: '革新的な学習体験' },
      desc: {
        en: 'Leverage the latest technology to lock listening and grammar into long-term memory. Our personalized algorithm pinpoints and fixes your weak spots.',
        ja: '最新のテクノロジーを活用し、リスニングや文法を効率的に脳に定着させます。パーソナライズされた出題アルゴリズムが、あなたの弱点をピンポイントで補強します。',
      },
    },
  ],
  audibleTitle: {
    en: 'Level Up Your Listening — Anywhere',
    ja: '通勤中もリスニング力UP',
  },
  audibleSub: {
    en: 'Try Audible free for 30 days — perfect for language learning!',
    ja: 'Audible 30日間無料体験 — 語学学習に最適！',
  },
  audibleCta: { en: 'Free Trial →', ja: '無料体験 →' },
  footerLinks: [
    { href: '/about', label: { en: 'About Us', ja: '運営者情報 (About Us)' } },
    { href: '/terms', label: { en: 'Terms of Service', ja: '利用規約 (Terms of Service)' } },
    { href: '/privacy', label: { en: 'Privacy Policy', ja: 'プライバシーポリシー (Privacy Policy)' } },
    { href: '/contact', label: { en: 'Contact Us', ja: 'お問い合わせ (Contact Us)' } },
    { href: '/guide/jlpt', label: { en: 'JLPT Study Guide', ja: 'JLPT学習ガイド' } },
    { href: '/guide/toeic', label: { en: 'TOEIC Study Guide', ja: 'TOEIC攻略ガイド' } },
    { href: '/guide/kana', label: { en: 'Kana Study Guide', ja: 'かな学習ガイド' } },
  ],
};

const loadDuelQuestions = async (courseId, qidsArray) => {
  const courseConfig = COURSES[courseId];
  if (!courseConfig) return [];
  
  const targetQids = new Set(qidsArray);
  let loadedPool = [];
  
  const promises = [];
  for (const catKey in courseConfig.categories) {
    const cat = courseConfig.categories[catKey];
    if (cat.pool && cat.pool.length > 0) {
      loadedPool = loadedPool.concat(cat.pool);
    } else if (cat.loadPool) {
      promises.push(
        cat.loadPool().then(data => {
          cat.pool = data;
          return data;
        }).catch(err => {
          console.error(`Failed to load pool for ${catKey}:`, err);
          return [];
        })
      );
    } else if (cat.generatePool) {
      const gen = cat.generatePool([]);
      loadedPool = loadedPool.concat(gen);
    }
  }
  
  if (promises.length > 0) {
    const results = await Promise.all(promises);
    results.forEach(res => {
      if (res && Array.isArray(res)) {
        loadedPool = loadedPool.concat(res);
      }
    });
  }
  
  const filtered = loadedPool.filter(q => q && q.id && targetQids.has(q.id));
  
  const sorted = [];
  qidsArray.forEach(id => {
    const found = filtered.find(q => q.id === id);
    if (found) sorted.push(found);
  });
  
  return sorted;
};

export default function LandingPageView() {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const [lang, setLang] = useState(getBrowserLang);
  const [challengeInfo, setChallengeInfo] = useState(null);
  const [duelQuestions, setDuelQuestions] = useState([]);
  const [isLoadingDuel, setIsLoadingDuel] = useState(false);
  const [isDueling, setIsDueling] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);

    // Parse challenge parameters
    const params = new URLSearchParams(window.location.search);
    const challenge = params.get('challenge');
    if (challenge === 'true') {
      const challenger = params.get('challenger') || 'Friend';
      const course = params.get('course') || '';
      const score = parseInt(params.get('score'), 10) || 0;
      const total = parseInt(params.get('total'), 10) || 0;
      const qidsStr = params.get('qids') || '';
      const ref = params.get('ref') || '';
      
      if (ref) {
        localStorage.setItem('eagle_ref', ref);
      }
      
      setChallengeInfo({
        challenger: decodeURIComponent(challenger),
        course,
        score,
        total,
        qids: qidsStr ? qidsStr.split(',') : [],
        ref
      });
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const startDuel = async () => {
    if (!challengeInfo || challengeInfo.qids.length === 0) return;
    setIsLoadingDuel(true);
    try {
      const questions = await loadDuelQuestions(challengeInfo.course, challengeInfo.qids);
      if (questions.length > 0) {
        setDuelQuestions(questions);
        setIsDueling(true);
        // Scroll to the duel card section
        setTimeout(() => {
          const el = document.getElementById('duel-quiz-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        alert(lang === 'ja' 
          ? '対戦問題の読み込みに失敗したか、問題が見つかりませんでした。通常のミニテストを開始します。' 
          : 'Failed to load duel questions. Starting normal demo.');
        const el = document.getElementById('demo-quiz-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    } catch (err) {
      console.error("Duel start error:", err);
      alert(lang === 'ja' ? '対戦問題の読み込み中にエラーが発生しました。' : 'Error loading duel questions.');
    } finally {
      setIsLoadingDuel(false);
    }
  };

  const t = (key) => {
    const entry = T[key];
    if (!entry) return '';
    if (typeof entry === 'string') return entry;
    return entry[lang] || entry.en || '';
  };

  const themeColors = {
    primary: 'var(--primary)',
    bg: 'var(--bg-color)',
    cardBg: 'var(--card-bg)',
    text: 'var(--text-primary)',
    muted: 'var(--text-muted)'
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: themeColors.bg,
      color: themeColors.text,
      fontFamily: '"Inter", "Roboto", "Helvetica Neue", sans-serif',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Header */}
      <header style={{
        padding: '20px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: `rgba(255, 255, 255, ${Math.min(scrollY / 200, 0.1)})`,
        backdropFilter: 'blur(10px)',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        borderBottom: `1px solid rgba(0,0,0,${Math.min(scrollY / 500, 0.05)})`
      }}>
        <div style={{ fontSize: '1.5rem', fontWeight: '900', letterSpacing: '-1px' }}>
          🦅 Project Eagle
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Language Toggle */}
          <button
            onClick={() => setLang(lang === 'ja' ? 'en' : 'ja')}
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid var(--card-border)',
              borderRadius: '14px',
              padding: '6px 14px',
              cursor: 'pointer',
              fontSize: '0.85rem',
              fontWeight: '800',
              color: 'var(--text-primary)',
              display: 'flex', alignItems: 'center', gap: '5px',
              transition: 'all 0.2s',
            }}
            title={lang === 'ja' ? 'Switch to English' : '日本語に切替'}
          >
            {lang === 'ja' ? '🇬🇧 EN' : '🇯🇵 日本語'}
          </button>
          <button 
            onClick={() => navigate('/app')}
            style={{
              background: 'var(--primary)',
              color: '#fff',
              border: 'none',
              padding: '10px 24px',
              borderRadius: '20px',
              fontWeight: 'bold',
              cursor: 'pointer',
              boxShadow: '0 4px 14px 0 rgba(0, 118, 255, 0.39)',
              transition: 'background 0.2s ease, transform 0.2s ease'
            }}
            className="btn-scale"
          >
            {t('login')}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '80vh',
        textAlign: 'center',
        padding: '120px 20px 60px',
        background: 'radial-gradient(circle at center, rgba(0,118,255,0.1) 0%, transparent 60%)'
      }}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ width: '100%', maxWidth: '900px' }}
        >
          {challengeInfo && !isDueling && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              style={{
                background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.9))',
                border: '2px solid rgba(245, 158, 11, 0.5)',
                borderRadius: '24px',
                padding: '30px 24px',
                maxWidth: '650px',
                margin: '0 auto 40px',
                backdropFilter: 'blur(12px)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4), 0 0 25px rgba(245, 158, 11, 0.2)',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '4px',
                background: 'linear-gradient(90deg, #f59e0b, #ef4444, #f59e0b)'
              }} />
              <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>⚔️</div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '900', color: '#f59e0b', margin: '0 0 10px' }}>
                {lang === 'ja' ? `${challengeInfo.challenger} からの挑戦状！` : `Challenged by ${challengeInfo.challenger}!`}
              </h3>
              <p style={{ fontSize: '1.1rem', color: '#e2e8f0', margin: '0 0 20px', lineHeight: 1.6 }}>
                {lang === 'ja' 
                  ? <>相手のスコア: <strong style={{ color: '#f59e0b', fontSize: '1.3em' }}>{challengeInfo.score}/{challengeInfo.total}</strong> (コース: {COURSES[challengeInfo.course]?.name?.ja || challengeInfo.course})<br />このスコアを打ち破ることができますか？</>
                  : <>Their score: <strong style={{ color: '#f59e0b', fontSize: '1.3em' }}>{challengeInfo.score}/{challengeInfo.total}</strong> (Course: {COURSES[challengeInfo.course]?.name?.en || challengeInfo.course})<br />Can you beat their record?</>}
              </p>
              
              <button
                onClick={startDuel}
                disabled={isLoadingDuel}
                style={{
                  background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
                  color: '#fff',
                  border: 'none',
                  padding: '16px 40px',
                  fontSize: '1.15rem',
                  borderRadius: '30px',
                  fontWeight: '900',
                  cursor: isLoadingDuel ? 'wait' : 'pointer',
                  boxShadow: '0 8px 25px rgba(245, 158, 11, 0.4)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.03)';
                  e.currentTarget.style.boxShadow = '0 12px 30px rgba(245, 158, 11, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(245, 158, 11, 0.4)';
                }}
              >
                {isLoadingDuel 
                  ? (lang === 'ja' ? '⌛️ 読み込み中...' : '⌛️ Loading...') 
                  : (lang === 'ja' ? '⚔️ 対戦を開始する！' : '⚔️ Accept Challenge!')}
              </button>
            </motion.div>
          )}

          {isDueling && duelQuestions.length > 0 ? (
            <div id="duel-quiz-section" style={{
              maxWidth: '800px',
              margin: '20px auto 0',
              width: '100%',
              textAlign: 'left'
            }}>
              <div style={{
                background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(239, 68, 68, 0.08))',
                border: '1px solid rgba(245, 158, 11, 0.4)',
                borderRadius: '24px',
                padding: '20px',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '15px',
                backdropFilter: 'blur(8px)'
              }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '900', color: '#f59e0b' }}>
                    {lang === 'ja' ? '⚔️ デュエル対戦中！' : '⚔️ Duel In Progress!'}
                  </h3>
                  <p style={{ margin: '4px 0 0 0', color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: 'bold' }}>
                    {lang === 'ja' 
                      ? `${challengeInfo.challenger} の記録: ${challengeInfo.score}/${challengeInfo.total}問正解`
                      : `${challengeInfo.challenger}'s Record: ${challengeInfo.score}/${challengeInfo.total} correct`}
                  </p>
                </div>
                <button
                  onClick={() => {
                    if (window.confirm(lang === 'ja' ? '対戦を終了しますか？' : 'Do you want to exit the duel?')) {
                      setIsDueling(false);
                    }
                  }}
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid var(--card-border)',
                    color: 'var(--text-secondary)',
                    padding: '8px 16px',
                    borderRadius: '12px',
                    fontWeight: '800',
                    cursor: 'pointer'
                  }}
                >
                  {lang === 'ja' ? '🏳️ 降伏する' : '🏳️ Surrender'}
                </button>
              </div>
              <InteractiveDemoQuiz 
                questions={duelQuestions} 
                uiLang={lang} 
                color="#f59e0b" 
              />
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '20px', flexWrap: 'wrap' }}>
            <span style={{ 
              display: 'inline-block', 
              padding: '8px 16px', 
              background: 'var(--warning)', 
              color: '#111',
              borderRadius: '20px', 
              fontWeight: '800', 
              fontSize: '0.9rem',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              boxShadow: '0 4px 10px rgba(255,215,0,0.3)'
            }}>
              {t('badge1')}
            </span>
            <span style={{ 
              display: 'inline-flex', 
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px', 
              background: 'rgba(66, 133, 244, 0.1)',
              border: '1px solid rgba(66, 133, 244, 0.4)',
              color: 'var(--text-primary)',
              borderRadius: '20px', 
              fontWeight: '800', 
              fontSize: '0.9rem',
              letterSpacing: '0.5px',
              boxShadow: '0 4px 10px rgba(66,133,244,0.15)'
            }}>
              {t('badge2')}
            </span>
          </div>
          <h1 style={{
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: '900',
            lineHeight: '1.25',
            marginBottom: '20px',
            maxWidth: '850px',
            letterSpacing: '-1.2px',
            background: 'linear-gradient(135deg, var(--text-primary), var(--primary))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            {T.heroTitle[lang]}
          </h1>
          <p style={{
            fontSize: 'clamp(0.95rem, 1.5vw, 1.15rem)',
            color: themeColors.muted,
            maxWidth: '650px',
            margin: '0 auto 35px',
            lineHeight: '1.65'
          }}>
            {t('heroSub')}
          </p>
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap', margin: '0 auto 40px', maxWidth: '600px' }}>
            <button 
              onClick={() => navigate('/app')}
              style={{
                background: 'linear-gradient(135deg, var(--primary), #00A6DF)',
                color: '#fff',
                border: 'none',
                padding: '18px 40px',
                fontSize: '1.2rem',
                borderRadius: '30px',
                fontWeight: '900',
                cursor: 'pointer',
                boxShadow: '0 10px 30px -10px rgba(0, 118, 255, 0.6)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
              className="btn-scale"
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 15px 35px -10px rgba(0, 118, 255, 0.8)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 30px -10px rgba(0, 118, 255, 0.6)';
              }}
            >
              {t('cta')}
            </button>
            <button 
              onClick={() => {
                const el = document.getElementById('demo-quiz-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              style={{
                background: 'rgba(255,255,255,0.05)',
                color: 'var(--text-primary)',
                border: '2px solid var(--card-border)',
                padding: '18px 40px',
                fontSize: '1.2rem',
                borderRadius: '30px',
                fontWeight: '900',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              className="btn-scale"
              onMouseOver={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                e.currentTarget.style.borderColor = 'var(--primary)';
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                e.currentTarget.style.borderColor = 'var(--card-border)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {lang === 'ja' ? '⚡️ 30秒ミニテストに挑戦' : '⚡️ Take 30s Demo Test'}
            </button>
          </div>

          {/* Social Proof Counters */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 'clamp(20px, 4vw, 50px)', marginTop: '50px', flexWrap: 'wrap' }}>
            {T.stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.2, duration: 0.5 }}
                style={{ textAlign: 'center', minWidth: '100px' }}
              >
                <div style={{ fontSize: '1.5rem', marginBottom: '5px' }}>{s.emoji}</div>
                <div style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: '900', color: 'var(--primary)', lineHeight: 1.2 }}>{s.value}</div>
                <div style={{ fontSize: '0.85rem', color: themeColors.muted, fontWeight: '600' }}>{s.label[lang]}</div>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </motion.div>
  </section>

      {!isDueling && (
        <>
          {/* Demo Quiz Section */}
          <section id="demo-quiz-section" style={{
            padding: '60px 20px',
            maxWidth: '800px',
            margin: '0 auto',
            width: '100%',
            boxSizing: 'border-box'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '10px' }}>
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: '900', marginBottom: '12px', background: 'linear-gradient(135deg, var(--text-primary), var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {lang === 'ja' ? '⚡️ 30秒で実力試し' : '⚡️ Try the 30-Second Demo'}
              </h2>
              <p style={{ fontSize: 'clamp(1rem, 2vw, 1.15rem)', color: themeColors.muted, margin: '0 0 20px 0', fontWeight: '600' }}>
                {lang === 'ja' ? '登録不要で今すぐミニクイズに挑戦！あなたの日本語/英語力は？' : 'No registration needed! Solve the mini quiz to check your Japanese/English skill.'}
              </p>
            </div>
            <InteractiveDemoQuiz questions={demoQuestions[lang]} uiLang={lang} color="var(--primary)" />
          </section>

          {/* Features Section */}
          <section style={{
            padding: '80px 20px',
            backgroundColor: themeColors.cardBg,
            borderTop: '1px solid var(--card-border)',
            borderBottom: '1px solid var(--card-border)'
          }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
              <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '16px' }}>
                  {t('featuresTitle')}
                </h2>
                <p style={{ fontSize: '1.2rem', color: themeColors.muted }}>
                  {t('featuresSub')}
                </p>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '40px'
              }}>
                {T.features.map((f, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ y: -10 }}
                    style={{ padding: '30px', background: themeColors.bg, borderRadius: '24px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--card-border)' }}
                  >
                    <div style={{ fontSize: '3rem', marginBottom: '20px' }}>{f.emoji}</div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '16px' }}>{f.title[lang]}</h3>
                    <p style={{ fontSize: '1.05rem', color: themeColors.muted, lineHeight: '1.6' }}>
                      {f.desc[lang]}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Audible Affiliate Section */}
          <section style={{ padding: '60px 20px', textAlign: 'center' }}>
            <div style={{ maxWidth: '700px', margin: '0 auto' }}>
              <div
                onClick={() => openUrl('https://amzn.to/4tqtQhV')}
                style={{
                  display: 'flex', alignItems: 'center', gap: '20px', padding: '28px 30px',
                  borderRadius: '24px', cursor: 'pointer', flexWrap: 'wrap', justifyContent: 'center',
                  background: 'linear-gradient(135deg, rgba(255,153,0,0.1) 0%, rgba(255,200,50,0.05) 100%)',
                  border: '1px solid rgba(255,153,0,0.25)', transition: 'all 0.3s',
                  boxShadow: '0 8px 30px rgba(255,153,0,0.1)'
                }}
              >
                <span style={{ fontSize: '3rem', flexShrink: 0 }}>🎧</span>
                <div style={{ flex: 1, minWidth: '200px', textAlign: 'left' }}>
                  <p style={{ margin: 0, fontWeight: '900', fontSize: '1.15rem', color: 'var(--text-primary)' }}>
                    {t('audibleTitle')}
                  </p>
                  <p style={{ margin: '6px 0 0', fontSize: '0.95rem', color: '#FF9900', fontWeight: '700' }}>
                    {t('audibleSub')}
                  </p>
                </div>
                <span style={{ background: '#FF9900', color: '#fff', fontWeight: '900', padding: '14px 28px', borderRadius: '16px', fontSize: '1rem', flexShrink: 0, boxShadow: '0 6px 20px rgba(255,153,0,0.35)' }}>
                  {t('audibleCta')}
                </span>
              </div>
              <p style={{ fontSize: '0.7rem', color: themeColors.muted, marginTop: '10px' }}>PR</p>
            </div>
          </section>
        </>
      )}

      {/* Footer / Legal Links */}
      <footer style={{
        marginTop: 'auto',
        padding: '60px 20px 40px',
        textAlign: 'center',
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '30px', marginBottom: '30px' }}>
          {T.footerLinks.map((link, i) => (
            <a key={i} href={link.href} onClick={(e) => { e.preventDefault(); navigate(link.href); }} style={{ color: themeColors.text, textDecoration: 'none', fontWeight: '600', transition: 'color 0.2s' }}>
              {link.label[lang]}
            </a>
          ))}
        </div>
        <div style={{ color: themeColors.muted, fontSize: '0.9rem' }}>
          &copy; {new Date().getFullYear()} Project Eagle. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
