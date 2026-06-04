import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import InteractiveDemoQuiz from './InteractiveDemoQuiz';
import SeoInternalLinks from './SeoInternalLinks';
import HarukaScrollWidget from './HarukaScrollWidget';

// Local vocabulary source imports for fallback
import { SEO_VOCAB_TOEIC_LEVEL500 } from '../data/toeic_seo/seo_vocab_toeic_level500.js';
import { SEO_VOCAB_TOEIC_LEVEL600 } from '../data/toeic_seo/seo_vocab_toeic_level600.js';
import { SEO_VOCAB_TOEIC_LEVEL700 } from '../data/toeic_seo/seo_vocab_toeic_level700.js';
import { SEO_VOCAB_TOEIC_LEVEL800 } from '../data/toeic_seo/seo_vocab_toeic_level800.js';
import { SEO_VOCAB_TOEIC_LEVEL900 } from '../data/toeic_seo/seo_vocab_toeic_level900.js';

function StructuredData({ vocabData, wordId, isEn }) {
  const providerData = {
    "@type": "Organization",
    "name": "Project Eagle",
    "sameAs": "https://soya-eagle-online.com"
  };

  const resourceData = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": `TOEIC Vocabulary: ${vocabData.word} - Meaning and Examples`,
    "description": `Learn the meaning of ${vocabData.word} (${vocabData.meaning}) for the TOEIC test. Includes synonyms, business examples, and a free Part 5 practice quiz.`,
    "educationalLevel": "Intermediate",
    "inLanguage": ["ja", "en"],
    "educationalAlignment": {
      "@type": "AlignmentObject",
      "alignmentType": "educationalLevel",
      "educationalFramework": "TOEIC",
      "targetName": "Business English"
    },
    "teaches": "TOEIC English Vocabulary",
    "provider": providerData,
    "url": `https://soya-eagle-online.com/guide/toeic/vocab/${wordId}${isEn ? '-en' : ''}`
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
        "name": isEn ? "TOEIC Guide" : "TOEIC ガイド",
        "item": `https://soya-eagle-online.com/guide/toeic${isEn ? '-en' : ''}`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": vocabData.word,
        "item": `https://soya-eagle-online.com/guide/toeic/vocab/${wordId}${isEn ? '-en' : ''}`
      }
    ]
  };

  let quizData = null;
  if (vocabData.demoQuestions && vocabData.demoQuestions.length > 0) {
    const questions = vocabData.demoQuestions.map((q, idx) => {
      const answers = (q.options || []).map(opt => ({
        "@type": "Answer",
        "text": opt,
        "value": opt === q.correct
      }));
      return {
        "@type": "Question",
        "name": `Practice Question ${idx + 1}`,
        "eduQuestionType": "Multiple choice",
        "text": q.question || q.english || '',
        "suggestedAnswer": answers
      };
    });

    quizData = {
      "@context": "https://schema.org",
      "@type": "Quiz",
      "name": `${vocabData.word} のTOEIC Practice Quiz`,
      "about": {
        "@type": "Thing",
        "name": vocabData.word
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
          ? `What does the TOEIC word "${vocabData.word}" mean?`
          : `TOEIC重要単語「${vocabData.word}」の意味は何ですか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `The word "${vocabData.word}" (${vocabData.partOfSpeech || 'vocabulary'}) means "${vocabData.meaning}" in Japanese, widely used in business context for the TOEIC exam.`
            : `「${vocabData.word}」（品詞：${vocabData.partOfSpeech || '名詞'}）の意味は「${vocabData.meaning}」です。ビジネスシーンやTOEICテストで極めて頻出する重要単語です。`
        }
      },
      {
        "@type": "Question",
        "name": isEn
          ? `Can you give a business example sentence for "${vocabData.word}"?`
          : `「${vocabData.word}」を使ったビジネス向けの例文はありますか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `Yes, a typical business example is: "${vocabData.exampleEn}" which translates in Japanese as: "${vocabData.exampleJa}".`
            : `はい、ビジネス例文として「${vocabData.exampleEn}」（日本語訳：「${vocabData.exampleJa}」）があります。`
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

export default function ToeicVocabSeoPage() {
  const navigate = useNavigate();
  const { wordId } = useParams();
  const isEn = wordId?.endsWith('-en');
  const cleanWordId = isEn ? wordId.slice(0, -3) : wordId;

  const [vocabData, setVocabData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [heroTilt, setHeroTilt] = useState({ x: 0, y: 0 });
  const [isHeroHovered, setIsHeroHovered] = useState(false);

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5
    setHeroTilt({ x, y });
  };

  useEffect(() => {
    const fetchVocab = async () => {
      try {
        const decodedWord = decodeURIComponent(cleanWordId);
        const searchKey = decodedWord.toLowerCase();
        
        // Fetch from Firestore (try with exact decodedWord first, then try with lowercase)
        let docSnap = await getDoc(doc(db, 'seo_vocab_toeic', decodedWord));
        if (!docSnap.exists() && decodedWord !== searchKey) {
          docSnap = await getDoc(doc(db, 'seo_vocab_toeic', searchKey));
        }
        
        if (docSnap.exists()) {
          setVocabData(docSnap.data());
        } else {
          // Local fallback logic (crucial for local dev and high-performance SEO fallback)
          let localData = null;
          const toeicSources = [
            SEO_VOCAB_TOEIC_LEVEL900,
            SEO_VOCAB_TOEIC_LEVEL800,
            SEO_VOCAB_TOEIC_LEVEL700,
            SEO_VOCAB_TOEIC_LEVEL600,
            SEO_VOCAB_TOEIC_LEVEL500
          ];
          
          for (const src of toeicSources) {
            const foundKey = Object.keys(src).find(k => k.toLowerCase() === searchKey);
            if (foundKey) {
              localData = src[foundKey];
              break;
            }
          }

          if (localData) {
            setVocabData(localData);
          } else {
            setVocabData(null);
          }
        }
      } catch (error) {
        console.error("Error fetching vocab data:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchVocab();
  }, [wordId, cleanWordId]);

  useEffect(() => {
    if (vocabData) {
      document.title = isEn 
        ? `TOEIC Vocabulary: ${vocabData.word} (${vocabData.meaning}) | Project Eagle`
        : `TOEIC 単語解説: ${vocabData.word} (${vocabData.meaning}) | Project Eagle`;
      
      // Dynamic HTML lang optimization
      document.documentElement.lang = isEn ? 'en' : 'ja';
      
      const descText = isEn 
        ? `Learn the TOEIC meaning of ${vocabData.word} (${vocabData.meaning}). Essential synonyms, business example sentences, and interactive Part 5 practice quiz included.`
        : `TOEIC頻出単語「${vocabData.word}」（意味：${vocabData.meaning}）の重要解説。言い換え、ビジネス例文、Part5対策クイズを完備！`;
        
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

      setMetaTag('og:title', isEn ? `TOEIC Vocabulary: ${vocabData.word} (${vocabData.meaning})` : `TOEIC 単語解説: ${vocabData.word} (${vocabData.meaning})`);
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

      const canonicalBase = `https://soya-eagle-online.com/guide/toeic/vocab/${cleanWordId}`;
      setLinkTag('alternate', 'ja', canonicalBase);
      setLinkTag('alternate', 'en', `${canonicalBase}-en`);
      setLinkTag('alternate', 'x-default', canonicalBase);

      const canonicalUrl = `${canonicalBase}${isEn ? '-en' : ''}`;
      setLinkTag('canonical', null, canonicalUrl);
    }
  }, [vocabData, isEn, cleanWordId]);

  if (loading) {
    return <div style={{ padding: '60px', textAlign: 'center', minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)' }}>Loading vocabulary data...</div>;
  }
  return (
    <div 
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
      <StructuredData vocabData={vocabData} wordId={cleanWordId} isEn={isEn} />
      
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
          onClick={() => navigate(`/app?vocab_ref=${encodeURIComponent(word)}&ref_level=${encodeURIComponent(vocabData.level || 'TOEIC')}&ref_type=toeic`)} 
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
        <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' }}>
          <span style={{ cursor: 'pointer', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e)=>e.currentTarget.style.color='#fff'} onMouseLeave={(e)=>e.currentTarget.style.color=''} onClick={() => navigate(isEn ? '/guide/toeic-en' : '/guide/toeic')}>{isEn ? "🏠 TOEIC Guide" : "🏠 TOEIC ガイド"}</span> 
          <span>/</span>
          <span>{isEn ? "Vocabulary" : "単語一覧"}</span>
          <span>/</span>
          <span style={{ color: color }}>{word}</span>
        </div>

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
            overflow: 'hidden',
            cursor: 'default'
          }}
        >
          {/* Subtle mouse-linked neon aura reflection */}
          <div 
            style={{ 
              position: 'absolute', 
              inset: 0, 
              background: `radial-gradient(circle at ${(heroTilt.x + 0.5)*100}% ${(heroTilt.y + 0.5)*100}%, ${color}18, transparent 65%)`, 
              pointerEvents: 'none', 
              transition: 'all 0.15s ease-out' 
            }} 
          />

          <div style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '8px', fontStyle: 'italic', fontWeight: '900', letterSpacing: '2px', textTransform: 'uppercase', transform: 'translateZ(20px)' }}>
            {partOfSpeech}
          </div>
          <div style={{ fontSize: '5rem', fontWeight: '950', lineHeight: 1.1, color: color, textShadow: `0 10px 40px ${color}45`, marginBottom: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', transform: 'translateZ(45px)' }}>
            <span>{word}</span>
          </div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '20px', transform: 'translateZ(30px)', color: '#fff', letterSpacing: '-0.5px' }}>
            {meaning}
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', background: 'rgba(255, 255, 255, 0.02)', padding: '20px', borderRadius: '18px', border: '1px solid rgba(255, 255, 255, 0.06)', textAlign: 'left', lineHeight: 1.7, transform: 'translateZ(20px)', boxShadow: 'inset 0 0 20px rgba(0,0,0,0.2)' }}>
            <span style={{ fontWeight: 'black', color: color }}>{isEn ? "💡 Key TOEIC Point:" : "💡 TOEICでのポイント："}</span> {nuance}
          </p>
        </motion.div>

        {/* Synonyms */}
        <section style={{ marginBottom: '40px' }}>
          <h2 
            style={{ 
              fontSize: '1.6rem', 
              fontWeight: '900', 
              marginBottom: '20px', 
              borderBottom: `3px solid ${color}`, 
              display: 'inline-block', 
              paddingBottom: '8px',
              textShadow: `0 0 10px ${color}20`
            }}
          >
            {isEn ? "🔄 Paraphrase & Synonyms" : "🔄 パラフレーズ（言い換え）"}
          </h2>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', width: '100%' }}>
            {synonyms.map((syn, i) => (
              <div 
                key={i} 
                style={{ 
                  background: 'rgba(255,255,255,0.03)', 
                  border: `1.5px solid ${color}35`, 
                  color: color, 
                  padding: '8px 20px', 
                  borderRadius: '24px', 
                  fontWeight: '900', 
                  fontSize: '1.1rem',
                  boxShadow: `0 4px 15px ${color}10`,
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e)=>{e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.background='rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor=color;}}
                onMouseLeave={(e)=>{e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.background='rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor=color+'35';}}
              >
                {syn}
              </div>
            ))}
          </div>
        </section>

        {/* Example */}
        <section aria-labelledby="example-heading" style={{ marginBottom: '50px' }}>
          <h2 
            id="example-heading" 
            style={{ 
              fontSize: '1.6rem', 
              fontWeight: '900', 
              marginBottom: '20px', 
              borderBottom: `3px solid ${color}`, 
              display: 'inline-block', 
              paddingBottom: '8px',
              textShadow: `0 0 10px ${color}20`
            }}
          >
            {isEn ? "📝 Business Examples" : "📝 ビジネス例文"}
          </h2>
          <div 
            style={{ 
              background: 'rgba(255, 255, 255, 0.02)', 
              border: '1px solid rgba(255, 255, 255, 0.06)', 
              backdropFilter: 'blur(12px)',
              borderRadius: '20px', 
              padding: '28px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.15)'
            }}
          >
            <p style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '16px', lineHeight: 1.6, color: '#fff', borderBottom: '1px dashed rgba(255,255,255,0.06)', paddingBottom: '16px' }}>{exampleEn}</p>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>{exampleJa}</p>
          </div>
        </section>

        {/* Quiz Section */}
        {demoQuestions && demoQuestions.length > 0 && (
          <section aria-labelledby="quiz-heading" style={{ background: 'rgba(255, 255, 255, 0.01)', border: '1px solid rgba(255, 255, 255, 0.04)', borderRadius: '24px', padding: '30px 20px 40px', boxShadow: 'inset 0 0 30px rgba(0,0,0,0.2)', marginBottom: '50px' }}>
            <h2 id="quiz-heading" style={{ textAlign: 'center', fontSize: '2rem', fontWeight: '950', marginBottom: '8px', color: '#fff', letterSpacing: '-0.5px' }}>
              {isEn ? "Part 5 Practice Quiz" : "Part 5 挑戦クイズ"}
            </h2>
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '30px', fontSize: '0.95rem' }}>
              {isEn ? `Test your understanding of "${word}" with this exam-style Part 5 practice question!` : `本番形式の問題で「${word}」の使い方を確認しましょう！`}
            </p>
            <InteractiveDemoQuiz questions={demoQuestions} uiLang={isEn ? "en" : "ja"} color={color} />
          </section>
        )}

        {/* Dynamic Related Internal Links for SEO Optimization with Core Web Vitals optimization */}
        <aside style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 300px', margin: '40px 0' }}>
          <SeoInternalLinks type="toeic" currentWord={word} isEn={isEn} color={color} />
        </aside>

        {/* CTA */}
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
            {isEn ? "Want to boost your TOEIC score?" : "もっとTOEICスコアを上げたいですか？"}
          </p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: '580px', margin: '0 auto 30px' }}>
            {isEn ? (
              <>
                Project Eagle analyzes your skill weaknesses automatically using AI.<br/>
                Practice thousands of real Part 5 to 7 mock exams completely for free!
              </>
            ) : (
              <>
                Project Eagleでは、最新のAIがあなたのスコアを自動分析。<br/>
                Part 5〜7の膨大な実践問題と、大人気の「AI英会話ロールプレイ」が完全無料で使えます。
              </>
            )}
          </p>
          <button 
            onClick={() => navigate(`/app?vocab_ref=${encodeURIComponent(word)}&ref_level=${encodeURIComponent(vocabData.level || 'TOEIC')}&ref_type=toeic`)} 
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
            {isEn ? "Start Free Score Boost Now ➔" : "今すぐ無料でスコアを上げる ➔"}
          </button>
        </section>
        
        {/* Scroll-Linked Mascot Guide for CVR optimization */}
        <aside>
          <HarukaScrollWidget type="toeic" level={vocabData.level || 'TOEIC'} word={word} isEn={isEn} />
        </aside>
      </div>
    </div>
  );
}
