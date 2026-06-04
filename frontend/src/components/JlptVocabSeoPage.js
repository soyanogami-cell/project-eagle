import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import InteractiveDemoQuiz from './InteractiveDemoQuiz';
import SeoInternalLinks from './SeoInternalLinks';
import HarukaScrollWidget from './HarukaScrollWidget';
import { SEO_VOCAB_N5 } from '../data/jlpt_seo/seo_vocab_n5';
import { SEO_VOCAB_N4 } from '../data/jlpt_seo/seo_vocab_n4';
import { SEO_VOCAB_N3 } from '../data/jlpt_seo/seo_vocab_n3';
import { SEO_VOCAB_N2 } from '../data/jlpt_seo/seo_vocab_n2';
import { SEO_VOCAB_N1 } from '../data/jlpt_seo/seo_vocab_n1';
import { SEO_VOCAB_ZEN } from '../data/seo_vocab_zen';
import { SEO_VOCAB_GEISHA } from '../data/seo_vocab_geisha';
import { SEO_VOCAB_CRAFTS } from '../data/seo_vocab_crafts';

function StructuredData({ vocabData, wordId, isEn }) {
  const providerData = {
    "@type": "Organization",
    "name": "Project Eagle",
    "sameAs": "https://soya-eagle-online.com"
  };

  const resourceData = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": `JLPT ${vocabData.level || ''} Vocabulary: ${vocabData.word} - Meaning and Examples`,
    "description": `Learn the meaning of ${vocabData.word} (${vocabData.reading}: ${vocabData.meaning}) for the JLPT test. Includes examples and practice quizzes.`,
    "educationalLevel": vocabData.level || "N5",
    "inLanguage": ["ja", "en"],
    "educationalAlignment": {
      "@type": "AlignmentObject",
      "alignmentType": "educationalLevel",
      "educationalFramework": "JLPT",
      "targetName": vocabData.level || "N5"
    },
    "teaches": "Japanese Vocabulary",
    "provider": providerData,
    "url": `https://soya-eagle-online.com/guide/jlpt/vocab/${wordId}${isEn ? '-en' : ''}`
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
        "name": isEn ? "JLPT Guide" : "JLPT ガイド",
        "item": `https://soya-eagle-online.com/guide/jlpt${isEn ? '-en' : ''}`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": vocabData.word,
        "item": `https://soya-eagle-online.com/guide/jlpt/vocab/${wordId}${isEn ? '-en' : ''}`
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
        "text": q.question || q.english || q.hiragana || '',
        "suggestedAnswer": answers
      };
    });

    quizData = {
      "@context": "https://schema.org",
      "@type": "Quiz",
      "name": `${vocabData.word} (${vocabData.reading}) のJLPTクイズ`,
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
          ? `What does the JLPT word "${vocabData.word}" mean?`
          : `JLPT単語「${vocabData.word}」の意味は何ですか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `The word "${vocabData.word}" (${vocabData.reading}) means "${vocabData.meaning}" in English. It is a vocabulary item for the JLPT ${vocabData.level || 'N5'} level, commonly used in everyday conversations.`
            : `「${vocabData.word}」（読み：${vocabData.reading}）の意味は「${vocabData.meaning}」です。JLPT（日本語能力試験）の${vocabData.level || 'N5'}レベルに該当する重要単語です。`
        }
      },
      {
        "@type": "Question",
        "name": isEn
          ? `Can you show an example sentence for "${vocabData.word}"?`
          : `「${vocabData.word}」を使った例文はありますか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `Yes, here is a practical example: "${vocabData.exampleJa}" which translates to "${vocabData.exampleEn}".`
            : `はい、実用的な例文として「${vocabData.exampleJa}」（英語訳：${vocabData.exampleEn}）があります。`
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

export default function JlptVocabSeoPage() {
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

  // Web Speech APIを用いた高品位ツンデレボイス風TTS発音プレイヤー
  const handleSpeak = (textToSpeak, langCode) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // 重複再生を防止
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = langCode || (isEn ? 'en-US' : 'ja-JP');
      utterance.pitch = 1.25; // やや高めで表情豊かなピッチに調整
      utterance.rate = 0.95;  // 聞き取りやすいように若干ゆっくり
      window.speechSynthesis.speak(utterance);
    } else {
      console.warn("Speech synthesis not supported in this browser.");
    }
  };

  useEffect(() => {
    const fetchVocab = async () => {
      try {
        const decodedWord = decodeURIComponent(cleanWordId);
        const docRef = doc(db, 'seo_vocab_jlpt', decodedWord);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setVocabData(docSnap.data());
        } else {
          // Firestoreで見つからない場合のローカルフォールバック (ローカル起動及びSEO高速化)
          let localData = null;
          if (typeof SEO_VOCAB_N5 !== 'undefined' && SEO_VOCAB_N5[decodedWord]) localData = SEO_VOCAB_N5[decodedWord];
          else if (typeof SEO_VOCAB_N4 !== 'undefined' && SEO_VOCAB_N4[decodedWord]) localData = SEO_VOCAB_N4[decodedWord];
          else if (typeof SEO_VOCAB_N3 !== 'undefined' && SEO_VOCAB_N3[decodedWord]) localData = SEO_VOCAB_N3[decodedWord];
          else if (typeof SEO_VOCAB_N2 !== 'undefined' && SEO_VOCAB_N2[decodedWord]) localData = SEO_VOCAB_N2[decodedWord];
          else if (typeof SEO_VOCAB_N1 !== 'undefined' && SEO_VOCAB_N1[decodedWord]) localData = SEO_VOCAB_N1[decodedWord];
          else if (typeof SEO_VOCAB_ZEN !== 'undefined' && SEO_VOCAB_ZEN[decodedWord]) localData = SEO_VOCAB_ZEN[decodedWord];
          else if (typeof SEO_VOCAB_GEISHA !== 'undefined' && SEO_VOCAB_GEISHA[decodedWord]) localData = SEO_VOCAB_GEISHA[decodedWord];
          else if (typeof SEO_VOCAB_CRAFTS !== 'undefined' && SEO_VOCAB_CRAFTS[decodedWord]) localData = SEO_VOCAB_CRAFTS[decodedWord];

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
        ? `JLPT Vocabulary: ${vocabData.word} (${vocabData.reading}) | Project Eagle`
        : `JLPT 単語解説: ${vocabData.word} (${vocabData.reading}) | Project Eagle`;
      
      // Dynamic HTML lang optimization
      document.documentElement.lang = isEn ? 'en' : 'ja';
      
      const descText = isEn 
        ? `Learn the JLPT meaning of ${vocabData.word} (${vocabData.reading}). Essential nuances, example sentences, and interactive practice quiz included.`
        : `日本語の単語「${vocabData.word}」（読み：${vocabData.reading}、意味：${vocabData.meaning}）のJLPT対策解説。細かいニュアンス、例文、練習問題クイズを完備！`;
        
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

      setMetaTag('og:title', isEn ? `JLPT Vocabulary: ${vocabData.word} (${vocabData.reading})` : `JLPT 単語解説: ${vocabData.word} (${vocabData.reading})`);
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

      const canonicalBase = `https://soya-eagle-online.com/guide/jlpt/vocab/${cleanWordId}`;
      setLinkTag('alternate', 'ja', canonicalBase);
      setLinkTag('alternate', 'en', `${canonicalBase}-en`);
      setLinkTag('alternate', 'x-default', canonicalBase);

      const canonicalUrl = `${canonicalBase}${isEn ? '-en' : ''}`;
      setLinkTag('canonical', null, canonicalUrl);
    }
  }, [vocabData, isEn, cleanWordId]);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)', fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif' }}>
        <header style={{ padding: '16px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--card-border)', background: 'var(--card-bg)' }}>
          <div style={{ fontSize: '1.4rem', fontWeight: '900', letterSpacing: '-1px' }}>🦅 Project Eagle</div>
          <div style={{ width: '100px', height: '36px', borderRadius: '18px', backgroundColor: 'var(--card-border)', animation: 'pulse 1.5s infinite ease-in-out' }} />
        </header>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '50px 20px' }}>
          {/* Breadcrumb Skeleton */}
          <div style={{ width: '200px', height: '16px', borderRadius: '4px', backgroundColor: 'var(--card-border)', marginBottom: '30px', animation: 'pulse 1.5s infinite ease-in-out' }} />
          
          {/* Hero Skeleton */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '50px', gap: '15px' }}>
            <div style={{ width: '60px', height: '20px', borderRadius: '4px', backgroundColor: 'var(--card-border)', animation: 'pulse 1.5s infinite ease-in-out' }} />
            <div style={{ width: '120px', height: '24px', borderRadius: '4px', backgroundColor: 'var(--card-border)', animation: 'pulse 1.5s infinite ease-in-out' }} />
            <div style={{ width: '250px', height: '70px', borderRadius: '12px', backgroundColor: 'var(--card-border)', animation: 'pulse 1.5s infinite ease-in-out' }} />
            <div style={{ width: '180px', height: '30px', borderRadius: '6px', backgroundColor: 'var(--card-border)', animation: 'pulse 1.5s infinite ease-in-out' }} />
            <div style={{ width: '100%', height: '100px', borderRadius: '12px', backgroundColor: 'var(--card-border)', animation: 'pulse 1.5s infinite ease-in-out', marginTop: '20px' }} />
          </div>
        </div>
        <style>{`
          @keyframes pulse {
            0% { opacity: 0.6; }
            50% { opacity: 0.3; }
            100% { opacity: 0.6; }
          }
        `}</style>
      </div>
    );
  }

  if (!vocabData) {
    return <div style={{ padding: '60px', textAlign: 'center', minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)' }}>Vocabulary not found.</div>;
  }

  const { word, reading, meaning, level, nuance, exampleEn, exampleJa, demoQuestions, color = '#e74c3c' } = vocabData;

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
          onClick={() => navigate(`/app?vocab_ref=${encodeURIComponent(word)}&ref_level=${encodeURIComponent(level)}&ref_type=jlpt`)} 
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
          <span>{isEn ? "Vocabulary" : "単語一覧"}</span>
          <span>/</span>
          <span style={{ color: color }}>{word}</span>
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
            {level}
          </div>
          <div style={{ fontSize: '1.6rem', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 'bold', letterSpacing: '1px', transform: 'translateZ(25px)' }}>
            {reading}
          </div>
          <div style={{ fontSize: '5rem', fontWeight: '950', lineHeight: 1.1, color: color, textShadow: `0 10px 40px ${color}45`, marginBottom: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', transform: 'translateZ(45px)' }}>
            <span>{word}</span>
            <button 
              onClick={() => handleSpeak(word, 'ja-JP')} 
              aria-label="発音を再生する"
              className="btn-scale"
              style={{ 
                background: 'rgba(255,255,255,0.04)', 
                border: '1px solid rgba(255,255,255,0.08)', 
                fontSize: '1.5rem', 
                width: '56px', 
                height: '56px', 
                borderRadius: '50%', 
                cursor: 'pointer', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                transition: 'all 0.3s', 
                boxShadow: '0 4px 15px rgba(0,0,0,0.3)' 
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; e.currentTarget.style.borderColor = color; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
            >
              🔊
            </button>
          </div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '20px', transform: 'translateZ(30px)', color: '#fff', letterSpacing: '-0.5px' }}>
            {meaning}
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', background: 'rgba(255, 255, 255, 0.02)', padding: '20px', borderRadius: '18px', border: '1px solid rgba(255, 255, 255, 0.06)', textAlign: 'left', lineHeight: 1.7, transform: 'translateZ(20px)', boxShadow: 'inset 0 0 20px rgba(0,0,0,0.2)' }}>
            <span style={{ fontWeight: 'black', color: color }}>{isEn ? "💡 Nuance & Usage:" : "💡 ポイント (Nuance)："}</span> {nuance}
          </p>
        </motion.div>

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
            {isEn ? "📝 Example Sentences" : "📝 例文 (Example)"}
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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '15px', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px dashed rgba(255,255,255,0.06)' }}>
              <p style={{ fontSize: '1.25rem', fontWeight: '700', margin: 0, lineHeight: 1.6, color: '#fff' }}>{exampleJa}</p>
              <button 
                onClick={() => handleSpeak(exampleJa, 'ja-JP')} 
                aria-label="日本語例文の発音を聞く"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', fontSize: '1.2rem', width: '42px', height: '42px', borderRadius: '50%', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                className="btn-scale"
                onMouseEnter={(e)=>{e.currentTarget.style.borderColor=color; e.currentTarget.style.background='rgba(255,255,255,0.1)';}}
                onMouseLeave={(e)=>{e.currentTarget.style.borderColor='rgba(255,255,255,0.06)'; e.currentTarget.style.background='rgba(255,255,255,0.03)';}}
              >
                🔊
              </button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '15px' }}>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>{exampleEn}</p>
              <button 
                onClick={() => handleSpeak(exampleEn, 'en-US')} 
                aria-label="英語例文の発音を聞く"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', fontSize: '1.1rem', width: '42px', height: '42px', borderRadius: '50%', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                className="btn-scale"
                onMouseEnter={(e)=>{e.currentTarget.style.borderColor=color; e.currentTarget.style.background='rgba(255,255,255,0.1)';}}
                onMouseLeave={(e)=>{e.currentTarget.style.borderColor='rgba(255,255,255,0.06)'; e.currentTarget.style.background='rgba(255,255,255,0.03)';}}
              >
                🔊
              </button>
            </div>
          </div>
        </section>

        {/* Quiz Section */}
        {demoQuestions && demoQuestions.length > 0 && (
          <section aria-labelledby="quiz-heading" style={{ background: 'rgba(255, 255, 255, 0.01)', border: '1px solid rgba(255, 255, 255, 0.04)', borderRadius: '24px', padding: '30px 20px 40px', boxShadow: 'inset 0 0 30px rgba(0,0,0,0.2)', marginBottom: '50px' }}>
            <h2 id="quiz-heading" style={{ textAlign: 'center', fontSize: '2rem', fontWeight: '950', marginBottom: '8px', color: '#fff', letterSpacing: '-0.5px' }}>
              {isEn ? "Practice Quiz" : "確認クイズ (Practice)"}
            </h2>
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '30px', fontSize: '0.95rem' }}>
              {isEn ? `Test your understanding of "${word}" with this exam-style practice quiz!` : `JLPT本番形式の問題で「${word}」の使い方を確認しましょう！`}
            </p>
            <InteractiveDemoQuiz questions={demoQuestions} uiLang={isEn ? "en" : "ja"} color={color} />
          </section>
        )}

        {/* Dynamic Related Internal Links for SEO Optimization with Core Web Vitals optimization */}
        <aside style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 300px', margin: '40px 0' }}>
          <SeoInternalLinks type="jlpt" level={level} currentWord={word} isEn={isEn} color={color} />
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
            {isEn ? "Want to pass the JLPT exam?" : "JLPTに合格したいですか？"}
          </p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: '580px', margin: '0 auto 30px' }}>
            {isEn ? (
              <>
                Project Eagle analyzes your personal weaknesses using advanced AI.<br/>
                Practice thousands of real exam-style questions for N5 to N1 completely for free!
              </>
            ) : (
              <>
                Project Eagleでは、最新のAIがあなたの弱点を自動分析。<br/>
                N5〜N1の膨大な実践問題と、大人気の「AI英会話ロールプレイ」が完全無料で使えます。
              </>
            )}
          </p>
          <button 
            onClick={() => navigate(`/app?vocab_ref=${encodeURIComponent(word)}&ref_level=${encodeURIComponent(level)}&ref_type=jlpt`)} 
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
            {isEn ? "Start Free Practice Now ➔" : "今すぐ無料で始める ➔"}
          </button>
        </section>
        
        {/* Scroll-Linked Mascot Guide for CVR optimization */}
        <aside>
          <HarukaScrollWidget type="jlpt" level={level} word={word} isEn={isEn} />
        </aside>
      </div>
    </article>
  );
}
