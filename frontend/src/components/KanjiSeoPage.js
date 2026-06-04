import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SEO_KANJI_N5 } from '../data/seo_kanji_n5';
import { SEO_KANJI_N4 } from '../data/seo_kanji_n4';
import { SEO_KANJI_N3 } from '../data/seo_kanji_n3';
import { SEO_KANJI_N2 } from '../data/seo_kanji_n2';
import { SEO_KANJI_N1 } from '../data/seo_kanji_n1';
import InteractiveDemoQuiz from './InteractiveDemoQuiz';
import SeoInternalLinks from './SeoInternalLinks';
import HarukaScrollWidget from './HarukaScrollWidget';

function StructuredData({ kanjiData, kanjiId, level, isEn }) {
  const providerData = {
    "@type": "Organization",
    "name": "Project Eagle",
    "sameAs": "https://soya-eagle-online.com"
  };

  const title = `JLPT ${level.toUpperCase()} Kanji: ${kanjiData.kanji}`;
  const description = `Learn how to read the Japanese kanji ${kanjiData.kanji} (${kanjiData.meaning}) for the JLPT test. Detailed stroke order, mnemonic stories, vocabulary, and interactive quizzes.`;

  const resourceData = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": title,
    "description": description,
    "educationalLevel": level.toUpperCase(),
    "inLanguage": ["ja", "en"],
    "educationalAlignment": {
      "@type": "AlignmentObject",
      "alignmentType": "educationalLevel",
      "educationalFramework": "JLPT",
      "targetName": level.toUpperCase()
    },
    "teaches": "Japanese Kanji",
    "provider": providerData,
    "url": `https://soya-eagle-online.com/guide/kanji/${level}/${kanjiId}${isEn ? '-en' : ''}`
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
        "name": isEn ? `JLPT ${level.toUpperCase()} Kanji` : `JLPT ${level.toUpperCase()} 漢字`,
        "item": `https://soya-eagle-online.com/guide/jlpt${isEn ? '-en' : ''}`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": kanjiData.kanji,
        "item": `https://soya-eagle-online.com/guide/kanji/${level}/${kanjiId}${isEn ? '-en' : ''}`
      }
    ]
  };

  let quizData = null;
  if (kanjiData.demoQuestions && kanjiData.demoQuestions.length > 0) {
    const questions = kanjiData.demoQuestions.map((q, idx) => {
      const answers = (q.options || []).map(opt => ({
        "@type": "Answer",
        "text": opt,
        "value": opt === q.correct
      }));
      return {
        "@type": "Question",
        "name": `Practice Question ${idx + 1}`,
        "eduQuestionType": "Multiple choice",
        "text": q.question || '',
        "suggestedAnswer": answers
      };
    });

    quizData = {
      "@context": "https://schema.org",
      "@type": "Quiz",
      "name": `${kanjiData.kanji} の漢字クイズ`,
      "about": {
        "@type": "Thing",
        "name": kanjiData.kanji
      },
      "provider": providerData,
      "hasPart": questions
    };
  }

  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": isEn 
          ? `What is the meaning and reading of the kanji "${kanjiData.kanji}"?`
          : `漢字「${kanjiData.kanji}」の意味と読み方は何ですか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `The kanji "${kanjiData.kanji}" means "${kanjiData.meaning}". Onyomi reading is "${kanjiData.onyomi}" and Kunyomi reading is "${kanjiData.kunyomi}". It belongs to JLPT ${level.toUpperCase()} level.`
            : `漢字「${kanjiData.kanji}」の意味は「${kanjiData.meaning}」です。音読みは「${kanjiData.onyomi}」、訓読みは「${kanjiData.kunyomi}」で、JLPT ${level.toUpperCase()}レベルの漢字です。`
        }
      },
      {
        "@type": "Question",
        "name": isEn
          ? `Is there a memory mnemonic for "${kanjiData.kanji}"?`
          : `「${kanjiData.kanji}」の覚え方（ストーリー）はありますか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `Yes, the mnemonic breakdown is: "${kanjiData.mnemonic?.radical_breakdown || 'N/A'}" and the story is: "${kanjiData.mnemonic?.story_en || 'N/A'}"`
            : `はい、部首構成パーツは「${kanjiData.mnemonic?.radical_breakdown || 'なし'}」で、記憶ストーリーは「${kanjiData.mnemonic?.story_ja || kanjiData.mnemonic?.story_en || 'なし'}」です。`
        }
      }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(resourceData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      {quizData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(quizData) }} />}
    </>
  );
}

export default function KanjiSeoPage() {
  const navigate = useNavigate();
  const { level, kanjiId } = useParams();
  
  const isEn = kanjiId?.endsWith('-en');
  const baseId = isEn ? kanjiId.replace('-en', '') : kanjiId;
  const searchKey = baseId ? baseId.toLowerCase() : '';
  
  const KANJI_DB = level === 'n1' ? SEO_KANJI_N1 : (level === 'n2' ? SEO_KANJI_N2 : (level === 'n3' ? SEO_KANJI_N3 : (level === 'n4' ? SEO_KANJI_N4 : SEO_KANJI_N5)));
  
  let kanjiData = null;
  if (KANJI_DB) {
    const foundKey = Object.keys(KANJI_DB).find(k => k.toLowerCase() === searchKey || KANJI_DB[k].kanji === baseId);
    if (foundKey) {
      kanjiData = KANJI_DB[foundKey];
    }
  }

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
      utterance.pitch = 1.25;
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    } else {
      console.warn("Speech synthesis not supported in this browser.");
    }
  };

  useEffect(() => {
    if (kanjiData) {
      document.title = isEn 
        ? `JLPT ${level.toUpperCase()} Kanji: ${kanjiData.kanji} (${kanjiData.meaning}) | Project Eagle`
        : `JLPT ${level.toUpperCase()} 漢字解説: ${kanjiData.kanji} (${kanjiData.meaning}) | Project Eagle`;
      
      document.documentElement.lang = isEn ? 'en' : 'ja';
      
      const descText = isEn 
        ? `Learn how to read the Japanese kanji ${kanjiData.kanji} (${kanjiData.meaning}). Essential vocabulary and interactive ${level.toUpperCase()} practice quiz included.`
        : `JLPT ${level.toUpperCase()} 漢字「${kanjiData.kanji}」（意味：${kanjiData.meaning}）の重要解説。音読み、訓読み、記憶ストーリー、テストクイズを完備！`;
        
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', descText);

      const setMetaTag = (property, content) => {
        let element = document.querySelector(`meta[property="${property}"]`) || document.querySelector(`meta[name="${property}"]`);
        if (!element) {
          element = document.createElement('meta');
          if (property.startsWith('og:')) {
            element.setAttribute('property', property);
          } else {
            element.setAttribute('name', property);
          }
          document.head.appendChild(element);
        }
        element.setAttribute('content', content);
      };

      setMetaTag('og:title', `JLPT ${level.toUpperCase()} Kanji: ${kanjiData.kanji} (${kanjiData.meaning}) | Project Eagle`);
      setMetaTag('og:description', descText);
      setMetaTag('og:type', 'article');
      setMetaTag('og:image', 'https://soya-eagle-online.com/images/og-image.png');
      setMetaTag('og:url', window.location.href);
      setMetaTag('og:locale', isEn ? 'en_US' : 'ja_JP');
      setMetaTag('twitter:card', 'summary_large_image');

      const setLinkTag = (rel, hreflang, href) => {
        let selector = `link[rel="${rel}"]`;
        if (hreflang) {
          selector += `[hreflang="${hreflang}"]`;
        }
        let element = document.querySelector(selector);
        if (!element) {
          element = document.createElement('link');
          element.setAttribute('rel', rel);
          if (hreflang) {
            element.setAttribute('hreflang', hreflang);
          }
          document.head.appendChild(element);
        }
        element.setAttribute('href', href);
      };

      const canonicalBase = `https://soya-eagle-online.com/guide/kanji/${level}/${baseId}`;
      setLinkTag('alternate', 'ja', canonicalBase);
      setLinkTag('alternate', 'en', `${canonicalBase}-en`);
      setLinkTag('alternate', 'x-default', canonicalBase);

      const canonicalUrl = `${canonicalBase}${isEn ? '-en' : ''}`;
      setLinkTag('canonical', null, canonicalUrl);
    }
  }, [kanjiData, level, isEn, baseId]);

  if (!kanjiData) {
    return <div style={{ padding: '60px', textAlign: 'center', minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)' }}>Kanji not found.</div>;
  }

  const { kanji, meaning, onyomi, kunyomi, vocab, demoQuestions, color = '#3498db' } = kanjiData;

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
      <StructuredData kanjiData={kanjiData} kanjiId={baseId} level={level} isEn={isEn} />
      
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
          onClick={() => navigate(`/app?vocab_ref=${encodeURIComponent(kanji)}&ref_level=${encodeURIComponent(level)}&ref_type=kanji`)} 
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
          {isEn ? "Free Practice →" : "無料で始める →"}
        </button>
      </header>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '50px 20px 80px' }}>
        
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' }}>
          <span style={{ cursor: 'pointer', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e)=>e.currentTarget.style.color='#fff'} onMouseLeave={(e)=>e.currentTarget.style.color=''} onClick={() => navigate(isEn ? '/guide/jlpt-en' : '/guide/jlpt')}>{isEn ? "🏠 JLPT Guide" : "🏠 JLPT ガイド"}</span> 
          <span>/</span>
          <span>{isEn ? `JLPT ${level.toUpperCase()} Kanji` : `JLPT ${level.toUpperCase()} 漢字`}</span>
          <span>/</span>
          <span style={{ color: color }}>{kanji}</span>
        </nav>

        {/* Hero Section with Interactive 3D Parallax Tilt */}
        <motion.div 
          onMouseEnter={() => setIsHeroHovered(true)}
          onMouseLeave={() => {
            setIsHeroHovered(false);
            setHeroTilt({ x: 0, y: 0 });
          }}
          onMouseMove={handleHeroMouseMove}
          animate={isHeroHovered ? {
            rotateY: heroTilt.x * 30,
            rotateX: -heroTilt.y * 30,
            scale: 1.02,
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
            marginBottom: '50px',
            position: 'relative',
            boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
            boxShadowInner: 'inset 0 0 20px rgba(0,0,0,0.2)'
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
              JLPT {level.toUpperCase()} KANJI
            </span>
          </div>

          {/* Kanji character with audio button */}
          <div style={{ transform: 'translateZ(60px)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', marginBottom: '12px' }}>
            <h1 style={{ 
              fontSize: '7.2rem', 
              fontWeight: '900', 
              lineHeight: 1.1, 
              color: '#fff', 
              margin: 0,
              textShadow: `0 0 40px ${color}50`
            }}>
              {kanji}
            </h1>
            <button 
              onClick={() => handleSpeak(kanji, 'ja-JP')}
              className="speak-btn btn-scale"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#fff',
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
                transition: 'all 0.2s ease'
              }}
              aria-label="Listen Pronunciation"
            >
              🔊
            </button>
          </div>

          <div style={{ transform: 'translateZ(40px)' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: color, margin: '0 0 25px 0' }}>
              {meaning}
            </h2>
          </div>

          <div style={{ transform: 'translateZ(35px)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', textAlign: 'left', marginBottom: '25px' }}>
            <div style={{ background: 'rgba(0,0,0,0.15)', padding: '16px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.04)' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px', fontWeight: 'bold' }}>{isEn ? "Onyomi" : "音読み"}</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff' }}>{onyomi}</div>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.15)', padding: '16px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.04)' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px', fontWeight: 'bold' }}>{isEn ? "Kunyomi" : "訓読み"}</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff' }}>{kunyomi}</div>
            </div>
          </div>
        </motion.div>

        {/* Memory Mnemonics */}
        {kanjiData.mnemonic && (
          <section aria-label="Mnemonic Story" style={{ marginBottom: '50px' }}>
            <h2 style={{ fontSize: '1.6rem', fontWeight: '900', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ color: color }}>🧠</span> {isEn ? "Memory Mnemonic" : "記憶法（ニーモニクス）"}
            </h2>
            
            {kanjiData.mnemonic.radical_breakdown && (
              <div style={{ background: `linear-gradient(135deg, ${color}12, ${color}06)`, border: `1px solid ${color}25`, borderRadius: '16px', padding: '20px', marginBottom: '16px' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px', fontWeight: '700' }}>{isEn ? "🔍 Radical Breakdown" : "🔍 部首・構成パーツ"}</div>
                <div style={{ fontSize: '1.1rem', lineHeight: 1.6, color: '#fff' }}>{kanjiData.mnemonic.radical_breakdown}</div>
              </div>
            )}

            <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '28px', marginBottom: '16px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', bottom: '-40px', right: '-15px', fontSize: '9rem', opacity: 0.03, pointerEvents: 'none' }}>{kanji}</div>
              <div style={{ fontSize: '0.85rem', color: color, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px', fontWeight: '700' }}>{isEn ? "📖 Mnemonic Story" : "📖 英語記憶ストーリー"}</div>
              <div style={{ fontSize: '1.15rem', lineHeight: 1.8, color: 'var(--text-secondary)' }}>{kanjiData.mnemonic.story_en}</div>
            </div>

            {kanjiData.mnemonic.story_ja && !isEn && (
              <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '28px', marginBottom: '16px' }}>
                <div style={{ fontSize: '0.85rem', color: color, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px', fontWeight: '700' }}>🇯🇵 日本語ストーリー</div>
                <div style={{ fontSize: '1.15rem', lineHeight: 1.8, color: 'var(--text-secondary)' }}>{kanjiData.mnemonic.story_ja}</div>
              </div>
            )}

            {kanjiData.mnemonic.hint && (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: `${color}18`, border: `1px solid ${color}35`, borderRadius: '30px', padding: '10px 24px' }}>
                <span style={{ fontSize: '1.1rem' }}>💡</span>
                <span style={{ fontWeight: '700', color: color, fontSize: '1rem' }}>{isEn ? "Quick Hint:" : "クイックヒント:"} </span>
                <span style={{ fontWeight: '600', fontSize: '1rem', color: '#fff' }}>{kanjiData.mnemonic.hint}</span>
              </div>
            )}
          </section>
        )}

        {/* Vocabulary */}
        {vocab && vocab.length > 0 && (
          <section aria-label="Vocabulary" style={{ marginBottom: '50px' }}>
            <h2 style={{ fontSize: '1.6rem', fontWeight: '900', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ color: color }}>📝</span> {isEn ? `Essential JLPT ${level.toUpperCase()} Vocabulary` : `JLPT ${level.toUpperCase()} 必須語彙`}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {vocab.map((v, i) => (
                <div 
                  key={i} 
                  style={{ 
                    background: 'rgba(255, 255, 255, 0.02)', 
                    border: '1px solid rgba(255, 255, 255, 0.06)', 
                    borderRadius: '18px', 
                    padding: '20px 24px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '1.8rem', fontWeight: '900', marginBottom: '4px', color: '#fff', display: 'flex', alignItems: 'center', gap: '10px' }}>
                      {v.word}
                      <button 
                        onClick={() => handleSpeak(v.word, 'ja-JP')}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: '1rem',
                          color: 'var(--text-muted)',
                          padding: 0
                        }}
                      >
                        🔊
                      </button>
                    </div>
                    <div style={{ color: color, fontWeight: '700', fontSize: '1rem' }}>{v.reading}</div>
                  </div>
                  <div style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>
                    {v.meaning}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* AdSense Slot */}
        <div style={{ minHeight: '90px', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '30px 0', width: '100%', overflow: 'hidden' }}>
          <ins className="adsbygoogle"
               style={{ display: 'block', width: '100%' }}
               data-ad-client="ca-pub-3694808392279984"
               data-ad-slot="5395228297"
               data-ad-format="auto"
               data-full-width-responsive="true"></ins>
        </div>

        {/* Interactive Practice Quiz */}
        {demoQuestions && demoQuestions.length > 0 && (
          <section aria-label="Practice Quiz" style={{ marginBottom: '60px' }}>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
              <h2 style={{ fontSize: '2.2rem', fontWeight: '900', margin: '0 0 8px 0', textShadow: `0 0 20px ${color}30` }}>
                {isEn ? "Practice Quiz" : "漢字確認クイズ"}
              </h2>
              <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '1.05rem' }}>
                {isEn ? `Verify your memory for "${kanji}" readings` : `JLPT形式の問題で「${kanji}」の使い方をチェックしよう`}
              </p>
            </div>
            <div style={{
              background: 'rgba(255,255,255,0.01)',
              border: '1px solid rgba(255,255,255,0.05)',
              borderRadius: '24px',
              padding: '24px 10px',
              boxShadow: '0 15px 40px rgba(0,0,0,0.1)'
            }}>
              <InteractiveDemoQuiz questions={demoQuestions} uiLang={isEn ? "en" : "ja"} color={color} />
            </div>
          </section>
        )}

        {/* Related Internal Links */}
        <section aria-label="Related Links" style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 300px' }}>
          <SeoInternalLinks type="kanji" level={level} currentWord={kanji} isEn={isEn} color={color} />
        </section>

        {/* Strong CTA */}
        <section 
          aria-label="Call to Action" 
          style={{ 
            background: `linear-gradient(135deg, ${color}18, rgba(20,23,37,0.7))`, 
            border: `1px solid ${color}35`, 
            borderRadius: '24px', 
            padding: '45px 30px', 
            textAlign: 'center', 
            margin: '60px 0 20px',
            boxShadow: `0 15px 40px rgba(0,0,0,0.3), inset 0 0 25px ${color}08`
          }}
        >
          <div style={{ fontSize: '3.5rem', marginBottom: '16px', filter: `drop-shadow(0 0 10px ${color})` }}>🦅</div>
          <p style={{ fontSize: '1.8rem', fontWeight: '900', marginBottom: '12px', color: '#fff' }}>
            {isEn ? `Want to master all JLPT ${level.toUpperCase()} Kanji?` : `もっと多くの JLPT ${level.toUpperCase()} 漢字を覚えたいですか？`}
          </p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: '580px', margin: '0 auto 30px' }}>
            {isEn ? (
              <>
                Project Eagle offers 10,000+ free, gamified JLPT questions.<br/>
                Learn kanji, grammar, and listening with AI feedback and spaced repetition.
              </>
            ) : (
              <>
                Project Eagleでは、最新AIを搭載した1万問以上の漢字・語彙・文法クイズが使い放題。<br/>
                あなたの苦手な漢字だけをピンポイントで復習させ、合格へ最短距離で伴走します！
              </>
            )}
          </p>
          <button 
            onClick={() => navigate(`/app?vocab_ref=${encodeURIComponent(kanji)}&ref_level=${encodeURIComponent(level)}&ref_type=kanji`)} 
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
              boxShadow: `0 10px 24px ${color}50`,
              transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05) translateY(-2px)'; e.currentTarget.style.boxShadow = `0 15px 32px ${color}70`; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = `0 10px 24px ${color}50`; }}
          >
            {isEn ? "Start Free Practice Now →" : "今すぐ無料で始める ➔"}
          </button>
        </section>

        {/* Scroll-Linked Mascot Guide for CVR optimization */}
        <aside>
          <HarukaScrollWidget type="kanji" level={level} word={kanji} isEn={isEn} />
        </aside>
      </div>
    </article>
  );
}
