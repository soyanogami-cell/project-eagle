import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import SeoInternalLinks from './SeoInternalLinks';
import HarukaScrollWidget from './HarukaScrollWidget';
import { QUIZ_LIST } from '../data/seoMasterList';

function StructuredData({ quizData, level, category, isEn }) {
  const providerData = {
    "@type": "Organization",
    "name": "Project Eagle",
    "sameAs": "https://soya-eagle-online.com"
  };

  const rawBase = quizData.baseGrammar || quizData.correct || (quizData.answers && quizData.answers[0]) || '';
  const quizTitle = `${level.toUpperCase()} ${category.toUpperCase()} Quiz: ${rawBase}`;
  const quizDesc = `Practice and master ${level.toUpperCase()} Japanese ${category} with our free interactive quiz. Detail explanations, correct answers, and memory mnemonics.`;

  const resourceData = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": quizTitle,
    "description": quizDesc,
    "educationalLevel": level.toUpperCase(),
    "inLanguage": ["ja", "en"],
    "teaches": "Japanese Language",
    "provider": providerData,
    "url": `https://soya-eagle-online.com/guide/quiz/${level}/${category}/${quizData.id.toLowerCase()}${isEn ? '-en' : ''}`
  };

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": isEn ? "Home" : "ホーム",
        "item": "https://soya-eagle-online.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": isEn ? `JLPT ${level.toUpperCase()} Guide` : `JLPT ${level.toUpperCase()} ガイド`,
        "item": `https://soya-eagle-online.com/guide/jlpt${isEn ? '-en' : ''}`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": isEn ? `${category.toUpperCase()} Quiz` : `${category} クイズ`,
        "item": `https://soya-eagle-online.com/guide/quiz/${level}/${category}/${quizData.id.toLowerCase()}${isEn ? '-en' : ''}`
      }
    ]
  };

  const choices = quizData.choices || quizData.options || [];
  const correctAnswer = quizData.correct || (quizData.answers && quizData.answers[0]) || '';
  
  const answers = choices.map(opt => ({
    "@type": "Answer",
    "text": opt,
    "value": opt === correctAnswer
  }));

  const quizObj = {
    "@context": "https://schema.org",
    "@type": "Quiz",
    "name": isEn ? `${quizTitle} Practice Quiz` : `${quizTitle} 確認テスト`,
    "about": {
      "@type": "Thing",
      "name": rawBase
    },
    "provider": providerData,
    "hasPart": [
      {
        "@type": "Question",
        "name": "Practice Question 1",
        "eduQuestionType": "Multiple choice",
        "text": quizData.japanese || quizData.display || '',
        "suggestedAnswer": answers
      }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(resourceData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(quizObj) }} />
    </>
  );
}

export default function QuizSeoPage() {
  const navigate = useNavigate();
  const { level, category, quizId } = useParams();
  const isEn = quizId?.endsWith('-en');
  const cleanQuizId = isEn ? quizId.slice(0, -3) : quizId;
  
  const [quizData, setQuizData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [heroTilt, setHeroTilt] = useState({ x: 0, y: 0 });
  const [isHeroHovered, setIsHeroHovered] = useState(false);

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setHeroTilt({ x, y });
  };

  const handleSpeak = (textToSpeak, langCode) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = langCode || 'ja-JP';
      utterance.pitch = 1.2;
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    setLoading(true);
    setError(false);
    setIsAnswered(false);
    setSelectedAnswer(null);

    // Dynamic resolution of old query formats (e.g. q-1) into modern asset IDs
    let targetQuizId = cleanQuizId.toLowerCase();
    const qMatch = targetQuizId.match(/^q-(\d+)$/i);
    if (qMatch) {
      const levelKey = level?.toLowerCase();
      const catKey = category?.toLowerCase();
      const quizIndex = parseInt(qMatch[1], 10) - 1;
      const levelList = QUIZ_LIST[levelKey] || [];
      const filteredList = levelList.filter(item => item.category?.toLowerCase() === catKey);
      if (filteredList[quizIndex]) {
        targetQuizId = filteredList[quizIndex].id.toLowerCase();
      }
    }

    // Fetch quiz data dynamically from static JSON asset to prevent React bundle bloating
    fetch(`/guide/quiz-data/${targetQuizId}.json`)
      .then(res => {
        if (!res.ok) throw new Error("Quiz asset not found");
        return res.json();
      })
      .then(data => {
        setQuizData(data);
        setLoading(false);

        const rawBase = data.baseGrammar || data.correct || (data.answers && data.answers[0]) || '';
        document.title = isEn 
          ? `JLPT ${level.toUpperCase()} Quiz: ${rawBase} | Project Eagle`
          : `JLPT ${level.toUpperCase()} 確認問題: ${rawBase} | 意味・解説クイズ`;
        
        const descText = isEn 
          ? `Practice the JLPT ${level.toUpperCase()} Japanese quiz on ${rawBase}. Detailed explanation, example sentences, and a free interactive practice.`
          : `日本語のJLPT ${level.toUpperCase()}「${rawBase}」の確認クイズ。詳しい意味、細かいニュアンス、例文、練習問題解説を完備！`;
        
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute('content', descText);
      })
      .catch(err => {
        console.error(err);
        setError(true);
        setLoading(false);
      });
  }, [cleanQuizId, level, category, isEn]);

  if (loading) {
    return (
      <div style={{ padding: '80px 20px', textAlign: 'center', minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)' }}>
        <div className="skeleton-wave" style={{ width: '100px', height: '30px', margin: '0 auto 20px', borderRadius: '15px', background: 'rgba(255,255,255,0.05)' }}></div>
        <div className="skeleton-wave" style={{ width: '300px', height: '80px', margin: '0 auto 40px', borderRadius: '20px', background: 'rgba(255,255,255,0.05)' }}></div>
        <div style={{ maxWidth: '600px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div className="skeleton-wave" style={{ height: '50px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)' }}></div>
          <div className="skeleton-wave" style={{ height: '50px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)' }}></div>
        </div>
      </div>
    );
  }

  if (error || !quizData) {
    return (
      <div style={{ padding: '80px 20px', textAlign: 'center', minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)' }}>
        <h2>Quiz not found.</h2>
        <button onClick={() => navigate(isEn ? '/guide/jlpt-en' : '/guide/jlpt')} style={{ marginTop: '20px', background: 'var(--primary)', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '20px', cursor: 'pointer' }}>
          Back to JLPT Guide
        </button>
      </div>
    );
  }

  const rawBase = quizData.baseGrammar || quizData.correct || (quizData.answers && quizData.answers[0]) || '';
  const choices = quizData.choices || quizData.options || [];
  const correctAnswer = String(quizData.correct || (quizData.answers && quizData.answers[0]) || '');
  const parsedQuestion = quizData.japanese || quizData.display || '';

  const color = level === 'n1' ? '#e74c3c' : (level === 'n2' ? '#e67e22' : (level === 'n3' ? '#f1c40f' : (level === 'n4' ? '#2ecc71' : '#3498db')));

  const handleSelectAnswer = (choice) => {
    if (isAnswered) return;
    setSelectedAnswer(choice);
    setIsAnswered(true);
    handleSpeak(choice === correctAnswer ? 'Correct!' : 'Incorrect!', 'en-US');
  };

  // Explanation strings
  const rawExplanationJa = typeof quizData.explanation?.ja === 'object' 
    ? (quizData.explanation.ja.explanation || quizData.explanation.ja.correct_answer_explanation || '')
    : (quizData.explanation?.ja || '');
  const rawExplanationEn = typeof quizData.explanation?.en === 'object'
    ? (quizData.explanation.en.explanation || quizData.explanation.en.correct_answer_explanation || '')
    : (quizData.explanation?.en || '');

  // Add distractors to explanation if any
  let distractorsText = '';
  if (quizData.explanation?.en?.distractor_explanations || quizData.explanation?.ja?.distractor_explanations) {
    const distList = quizData.explanation.en.distractor_explanations || quizData.explanation.ja.distractor_explanations || [];
    distractorsText = "\n\nCommon Mistakes / Nuances:\n" + distList.map(d => `❌ ${d.choice}: ${d.reason}`).join('\n');
  }

  const explanationJa = (rawExplanationJa + distractorsText).trim();
  const explanationEn = (rawExplanationEn + distractorsText).trim();

  // Highlighted display (replace blanks)
  let sentenceDisplay = parsedQuestion;
  if (sentenceDisplay.includes('（　　　）')) {
    sentenceDisplay = sentenceDisplay.replace('（　　　）', `「${correctAnswer}」`);
  } else if (sentenceDisplay.includes('＿＿')) {
    sentenceDisplay = quizData.hiragana || sentenceDisplay;
  }

  return (
    <article 
      style={{ 
        minHeight: '100vh', 
        backgroundColor: 'var(--bg-color)', 
        color: 'var(--text-primary)', 
        fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif',
        background: `radial-gradient(circle at 85% 15%, ${color}12, transparent 50%), radial-gradient(circle at 15% 75%, ${color}08, transparent 40%), var(--bg-color)`,
        overflow: 'hidden',
        position: 'relative'
      }}
    >
      <Helmet htmlAttributes={{ lang: isEn ? 'en' : 'ja' }}>
        <title>{isEn ? `JLPT ${level.toUpperCase()} Quiz: ${rawBase} | Project Eagle` : `JLPT ${level.toUpperCase()} クイズ・解説: ${rawBase} | Project Eagle`}</title>
        <link rel="alternate" hreflang="ja" href={`https://soya-eagle-online.com/guide/quiz/${level}/${category}/${quizData.id.toLowerCase()}`} />
        <link rel="alternate" hreflang="en" href={`https://soya-eagle-online.com/guide/quiz/${level}/${category}/${quizData.id.toLowerCase()}-en`} />
        <link rel="alternate" hreflang="x-default" href={`https://soya-eagle-online.com/guide/quiz/${level}/${category}/${quizData.id.toLowerCase()}`} />
        <link rel="canonical" href={`https://soya-eagle-online.com/guide/quiz/${level}/${category}/${quizData.id.toLowerCase()}${isEn ? '-en' : ''}`} />
        <meta property="og:locale" content={isEn ? 'en_US' : 'ja_JP'} />
      </Helmet>
      <StructuredData quizData={quizData} level={level} category={category} isEn={isEn} />

      {/* Header */}
      <header 
        style={{ 
          padding: '16px 30px', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          borderBottom: '1px solid rgba(255,255,255,0.06)', 
          background: 'rgba(20,23,37,0.4)',
          backdropFilter: 'blur(20px)',
          position: 'sticky',
          top: 0,
          zIndex: 100
        }}
      >
        <div 
          style={{ fontSize: '1.4rem', fontWeight: '900', letterSpacing: '-1px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }} 
          onClick={() => navigate('/')}
        >
          <span style={{ textShadow: `0 0 15px ${color}` }}>🦅</span> Project Eagle
        </div>
        <button 
          onClick={() => navigate(`/app?vocab_ref=${encodeURIComponent(rawBase)}&ref_level=${encodeURIComponent(level)}&ref_type=quiz`)} 
          style={{ 
            background: `linear-gradient(135deg, ${color}, ${color}cc)`, 
            color: '#fff', 
            border: 'none', 
            padding: '10px 24px', 
            borderRadius: '24px', 
            fontWeight: '900', 
            cursor: 'pointer',
            boxShadow: `0 8px 24px ${color}40`,
            transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.boxShadow = `0 12px 28px ${color}60`; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = `0 8px 24px ${color}40`; }}
        >
          {isEn ? "Start Free" : "無料で始める"}
        </button>
      </header>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '50px 20px 80px' }}>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' }}>
          <span style={{ cursor: 'pointer', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e)=>e.currentTarget.style.color='#fff'} onMouseLeave={(e)=>e.currentTarget.style.color=''} onClick={() => navigate(isEn ? '/guide/jlpt-en' : '/guide/jlpt')}>{isEn ? "🏠 JLPT Guide" : "🏠 JLPT ガイド"}</span> 
          <span>/</span>
          <span>{isEn ? `${category.toUpperCase()} Quiz` : `${category} クイズ`}</span>
          <span>/</span>
          <span style={{ color: color }}>{rawBase}</span>
        </nav>

        {/* Hero Card */}
        <motion.div 
          onMouseEnter={() => setIsHeroHovered(true)}
          onMouseLeave={() => {
            setIsHeroHovered(false);
            setHeroTilt({ x: 0, y: 0 });
          }}
          onMouseMove={handleHeroMouseMove}
          animate={isHeroHovered ? {
            rotateY: heroTilt.x * 20,
            rotateX: -heroTilt.y * 20,
            scale: 1.01,
            boxShadow: `0 25px 50px rgba(0,0,0,0.4), 0 0 40px ${color}15`
          } : {
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            boxShadow: '0 8px 32px rgba(0,0,0,0.25)'
          }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          style={{ 
            perspective: '1000px',
            transformStyle: 'preserve-3d',
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(16px)',
            borderRadius: '28px',
            padding: '40px 30px',
            textAlign: 'center', 
            marginBottom: '40px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.25)'
          }}
        >
          <div style={{ transform: 'translateZ(30px)' }}>
            <span style={{ 
              display: 'inline-block', 
              padding: '6px 16px', 
              borderRadius: '20px', 
              fontSize: '0.85rem', 
              fontWeight: '900', 
              background: `${color}20`, 
              color: color, 
              border: `1px solid ${color}40`,
              letterSpacing: '1px',
              textTransform: 'uppercase',
              marginBottom: '15px'
            }}>
              JLPT {level.toUpperCase()} • {category.toUpperCase()}
            </span>
          </div>

          <div style={{ transform: 'translateZ(50px)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', marginBottom: '12px' }}>
            <h1 style={{ 
              fontSize: '3.6rem', 
              fontWeight: '900', 
              lineHeight: 1.1, 
              color: '#fff', 
              margin: 0,
              letterSpacing: '-2px',
              textShadow: `0 0 40px ${color}50`
            }}>
              {rawBase}
            </h1>
            <button 
              onClick={() => handleSpeak(rawBase, 'ja-JP')}
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#fff',
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.1rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
                transition: 'all 0.2s ease'
              }}
              aria-label="Listen Pronunciation"
            >
              🔊
            </button>
          </div>

          <div style={{ transform: 'translateZ(30px)', fontSize: '1.5rem', fontWeight: '800', color: color, marginBottom: '15px' }}>
            {quizData.english && (Array.isArray(quizData.english) ? quizData.english[0] : quizData.english)}
          </div>
        </motion.div>

        {/* Quiz Question & Interactive Choices */}
        <section aria-label="Practice Quiz" style={{ marginBottom: '50px' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '900', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ color: color }}>❓</span> {isEn ? "Practice Question" : "確認クイズ問題"}
          </h2>
          <div style={{ 
            background: 'rgba(255, 255, 255, 0.02)', 
            border: '1px solid rgba(255, 255, 255, 0.06)', 
            borderRadius: '24px', 
            padding: '30px',
            boxShadow: '0 15px 40px rgba(0,0,0,0.15)'
          }}>
            <p style={{ fontSize: '1.45rem', fontWeight: '800', margin: '0 0 25px 0', lineHeight: 1.6, color: '#fff', textAlign: 'left' }}>
              {parsedQuestion}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {choices.map((choice, idx) => {
                let btnBg = 'rgba(255,255,255,0.02)';
                let btnBorder = '1px solid rgba(255,255,255,0.06)';
                let btnColor = 'var(--text-primary)';

                if (isAnswered) {
                  if (choice === correctAnswer) {
                    btnBg = 'rgba(16, 185, 129, 0.15)';
                    btnBorder = '1px solid rgba(16, 185, 129, 0.5)';
                    btnColor = '#10b981';
                  } else if (choice === selectedAnswer) {
                    btnBg = 'rgba(239, 68, 68, 0.15)';
                    btnBorder = '1px solid rgba(239, 68, 68, 0.5)';
                    btnColor = '#ef4444';
                  }
                }

                return (
                  <button 
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => handleSelectAnswer(choice)}
                    style={{
                      background: btnBg,
                      border: btnBorder,
                      color: btnColor,
                      padding: '16px 24px',
                      borderRadius: '16px',
                      fontSize: '1.1rem',
                      fontWeight: '700',
                      textAlign: 'left',
                      cursor: isAnswered ? 'default' : 'pointer',
                      transition: 'all 0.2s cubic-bezier(0.25, 0.8, 0.25, 1)'
                    }}
                    onMouseEnter={(e) => {
                      if (!isAnswered) {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isAnswered) {
                        e.currentTarget.style.background = btnBg;
                        e.currentTarget.style.transform = 'none';
                      }
                    }}
                  >
                    {choice}
                  </button>
                );
              })}
            </div>

            {/* Explanation card triggered after answering */}
            {isAnswered && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                style={{ 
                  marginTop: '30px', 
                  padding: '24px', 
                  borderRadius: '18px', 
                  background: 'rgba(16, 185, 129, 0.05)', 
                  border: '1px solid rgba(16, 185, 129, 0.2)',
                  textAlign: 'left'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                  <strong style={{ color: '#10b981', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {selectedAnswer === correctAnswer 
                      ? (isEn ? "🎉 Correct Answer!" : "🎉 正解です！") 
                      : (isEn ? "❌ Incorrect Answer" : "❌ 不正解です")}
                  </strong>
                  <button 
                    onClick={() => handleSpeak(sentenceDisplay, 'ja-JP')}
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: 'none',
                      color: 'var(--text-muted)',
                      padding: '4px 10px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '0.85rem'
                    }}
                  >
                    🔊 {isEn ? "Speak Full" : "全文読み上げ"}
                  </button>
                </div>
                
                <p style={{ margin: '0 0 15px 0', fontSize: '1.2rem', color: '#fff', fontWeight: '800', lineHeight: 1.5, borderBottom: '1px dashed rgba(255,255,255,0.08)', paddingBottom: '15px' }}>
                  {sentenceDisplay}
                </p>

                {explanationEn && (
                  <div style={{ marginBottom: '20px' }}>
                    <div style={{ fontSize: '0.8rem', color: color, fontWeight: '900', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '6px' }}>
                      English Explanation
                    </div>
                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>
                      {explanationEn}
                    </p>
                  </div>
                )}

                {explanationJa && (
                  <div>
                    <div style={{ fontSize: '0.8rem', color: color, fontWeight: '900', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '6px' }}>
                      日本語解説
                    </div>
                    <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>
                      {explanationJa}
                    </p>
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </section>

        {/* Related Internal Links */}
        <section aria-label="Related Links" style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 300px' }}>
          <SeoInternalLinks type="quiz" level={level} currentWord={quizData.id} isEn={isEn} color={color} />
        </section>

        {/* Call to Action Section */}
        <section 
          aria-label="Call to Action" 
          style={{ 
            background: `linear-gradient(135deg, ${color}18, rgba(20,23,37,0.7))`, 
            border: `1px solid ${color}35`, 
            borderRadius: '24px', 
            padding: '45px 30px', 
            textAlign: 'center', 
            margin: '60px 0 20px',
            boxShadow: `0 15px 40px rgba(0,0,0,0.3)`
          }}
        >
          <div style={{ fontSize: '3.5rem', marginBottom: '16px' }}>🦅</div>
          <p style={{ fontSize: '1.8rem', fontWeight: '900', marginBottom: '12px', color: '#fff' }}>
            {isEn ? "Master Japanese Free?" : "日本語の学習を爆速化したい？"}
          </p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: '580px', margin: '0 auto 30px' }}>
            {isEn ? (
              <>
                Project Eagle analyzes your vulnerabilities using AI.<br/>
                Play thousands of interactive quizes and mock exams completely free!
              </>
            ) : (
              <>
                Project Eagleなら、AIがあなたの弱点を一瞬で検知。<br/>
                豊富なクイズ・模擬試験・音声読み上げトレーニングで日本語を完全攻略！
              </>
            )}
          </p>
          <button 
            onClick={() => navigate(`/app?vocab_ref=${encodeURIComponent(rawBase)}&ref_level=${encodeURIComponent(level)}&ref_type=quiz`)} 
            className="btn-scale" 
            style={{ 
              background: `linear-gradient(135deg, ${color}, ${color}cc)`, 
              color: '#fff', 
              border: 'none', 
              padding: '16px 40px', 
              fontSize: '1.2rem', 
              fontWeight: '900', 
              borderRadius: '30px', 
              cursor: 'pointer', 
              boxShadow: `0 10px 24px ${color}50`
            }}
          >
            {isEn ? "Start Free Learning Now ➔" : "今すぐ無料で学習を始める ➔"}
          </button>
        </section>

        {/* Scroll-Linked Mascot Guide */}
        <aside>
          <HarukaScrollWidget type="quiz" level={level} word={rawBase} isEn={isEn} />
        </aside>
      </div>
    </article>
  );
}
