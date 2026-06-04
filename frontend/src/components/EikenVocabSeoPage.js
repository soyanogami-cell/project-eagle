import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import InteractiveDemoQuiz from './InteractiveDemoQuiz';
import SeoInternalLinks from './SeoInternalLinks';
import HarukaScrollWidget from './HarukaScrollWidget';

// Local vocabulary source imports for fallback
import { SEO_VOCAB_EIKEN_GRADE5 } from '../data/eiken_seo/seo_vocab_eiken_grade5.js';
import { SEO_VOCAB_EIKEN_GRADE4 } from '../data/eiken_seo/seo_vocab_eiken_grade4.js';
import { SEO_VOCAB_EIKEN_GRADE3 } from '../data/eiken_seo/seo_vocab_eiken_grade3.js';
import { SEO_VOCAB_EIKEN_PRE2 } from '../data/eiken_seo/seo_vocab_eiken_pre2.js';
import { SEO_VOCAB_EIKEN_GRADE2 } from '../data/eiken_seo/seo_vocab_eiken_grade2.js';

function StructuredData({ vocabData, wordId, isEn }) {
  const providerData = {
    "@type": "Organization",
    "name": "Project Eagle",
    "sameAs": "https://soya-eagle-online.com"
  };

  const getLevelDisplay = (lvl) => {
    if(lvl === 'Grade5') return isEn ? 'Grade 5' : '5級';
    if(lvl === 'Grade4') return isEn ? 'Grade 4' : '4級';
    if(lvl === 'Grade3') return isEn ? 'Grade 3' : '3級';
    if(lvl === 'Pre2') return isEn ? 'Grade Pre-2' : '準2級';
    if(lvl === 'Grade2') return isEn ? 'Grade 2' : '2級';
    return lvl;
  };

  const resourceData = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": `Eiken ${vocabData.level || ''} Vocabulary: ${vocabData.word} - Meaning and Examples`,
    "description": `Learn the meaning of ${vocabData.word} (${vocabData.meaning}) for the Eiken test. Includes examples and practice quizzes.`,
    "educationalLevel": vocabData.level || "Grade3",
    "inLanguage": ["ja", "en"],
    "educationalAlignment": {
      "@type": "AlignmentObject",
      "alignmentType": "educationalLevel",
      "educationalFramework": "EIKEN",
      "targetName": getLevelDisplay(vocabData.level)
    },
    "teaches": "English Vocabulary",
    "provider": providerData,
    "url": `https://soya-eagle-online.com/guide/eiken/vocab/${wordId}${isEn ? '-en' : ''}`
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
        "name": isEn ? "Eiken Guide" : "英検 ガイド",
        "item": `https://soya-eagle-online.com/guide/eiken${isEn ? '-en' : ''}`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": `${vocabData.word} (${getLevelDisplay(vocabData.level)})`,
        "item": `https://soya-eagle-online.com/guide/eiken/vocab/${wordId}${isEn ? '-en' : ''}`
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
      "name": `${vocabData.word} の英検Practice Quiz`,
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
          ? `What does the Eiken word "${vocabData.word}" mean?`
          : `英検重要単語「${vocabData.word}」の意味は何ですか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `The Eiken word "${vocabData.word}" (${vocabData.partOfSpeech || 'vocabulary'}) means "${vocabData.meaning}" in Japanese, which is a vital term for the Eiken ${getLevelDisplay(vocabData.level)} exam.`
            : `「${vocabData.word}」（品詞：${vocabData.partOfSpeech || '名詞'}）の意味は「${vocabData.meaning}」です。英検（実用英語技能検定）の${getLevelDisplay(vocabData.level)}突破に向けて覚えるべき重要単語です。`
        }
      },
      {
        "@type": "Question",
        "name": isEn
          ? `Can you show an example sentence for Eiken word "${vocabData.word}"?`
          : `「${vocabData.word}」を使った英検対策用の例文はありますか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `Yes, here is a practical example: "${vocabData.exampleJa}" which translates in English as: "${vocabData.exampleEn}".`
            : `はい、実践的な例文として「${vocabData.exampleJa}」（英語訳：「${vocabData.exampleEn}」）があります。`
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

export default function EikenVocabSeoPage() {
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
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setHeroTilt({ x, y });
  };

  const handleSpeak = (textToSpeak, langCode) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = langCode || 'en-US';
      utterance.pitch = 1.1;
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    } else {
      console.warn("Speech synthesis not supported in this browser.");
    }
  };

  useEffect(() => {
    const fetchVocab = async () => {
      try {
        const decodedWord = decodeURIComponent(cleanWordId);
        const searchKey = decodedWord.toLowerCase();
        
        // Fetch from Firestore (try with exact decodedWord first, then try with lowercase)
        let docSnap = await getDoc(doc(db, 'seo_vocab_eiken', decodedWord));
        if (!docSnap.exists() && decodedWord !== searchKey) {
          docSnap = await getDoc(doc(db, 'seo_vocab_eiken', searchKey));
        }
        
        if (docSnap.exists()) {
          setVocabData(docSnap.data());
        } else {
          // Local fallback logic (crucial for local dev and high-performance SEO fallback)
          let localData = null;
          const eikenSources = [
            SEO_VOCAB_EIKEN_GRADE2,
            SEO_VOCAB_EIKEN_PRE2,
            SEO_VOCAB_EIKEN_GRADE3,
            SEO_VOCAB_EIKEN_GRADE4,
            SEO_VOCAB_EIKEN_GRADE5
          ];
          
          for (const src of eikenSources) {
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
        ? `Eiken Vocabulary: ${vocabData.word} (${vocabData.meaning}) | Project Eagle`
        : `英検 単語解説: ${vocabData.word} (${vocabData.meaning}) | Project Eagle`;
      
      document.documentElement.lang = isEn ? 'en' : 'ja';
      
      const descText = isEn 
        ? `Learn the Eiken meaning of ${vocabData.word} (${vocabData.meaning}). Essential nuances, example sentences, and interactive practice quiz included.`
        : `英検頻出単語「${vocabData.word}」（意味：${vocabData.meaning}）の重要解説。細かいニュアンス、例文、対策クイズを完備！`;
        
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

      setMetaTag('og:title', isEn ? `Eiken Vocabulary: ${vocabData.word} (${vocabData.meaning})` : `英検 単語解説: ${vocabData.word} (${vocabData.meaning})`);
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

      const canonicalBase = `https://soya-eagle-online.com/guide/eiken/vocab/${cleanWordId}`;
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
          <div style={{ width: '200px', height: '16px', borderRadius: '4px', backgroundColor: 'var(--card-border)', marginBottom: '30px', animation: 'pulse 1.5s infinite ease-in-out' }} />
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

  const { word, partOfSpeech, meaning, level, nuance, exampleEn, exampleJa, demoQuestions, color = '#2ecc71' } = vocabData;

  const getLevelName = (lvl) => {
    if(lvl === 'Grade5') return isEn ? 'Eiken Grade 5' : '英検5級';
    if(lvl === 'Grade4') return isEn ? 'Eiken Grade 4' : '英検4級';
    if(lvl === 'Grade3') return isEn ? 'Eiken Grade 3' : '英検3級';
    if(lvl === 'Pre2') return isEn ? 'Eiken Grade Pre-2' : '英検準2級';
    if(lvl === 'Grade2') return isEn ? 'Eiken Grade 2' : '英検2級';
    if(lvl === 'Pre1') return isEn ? 'Eiken Grade Pre-1' : '英検準1級';
    return lvl;
  };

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
          onClick={() => navigate(`/app?vocab_ref=${encodeURIComponent(word)}&ref_level=${encodeURIComponent(level)}&ref_type=eiken`)} 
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
          <span style={{ cursor: 'pointer', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e)=>e.currentTarget.style.color='#fff'} onMouseLeave={(e)=>e.currentTarget.style.color=''} onClick={() => navigate(isEn ? '/guide/eiken-en' : '/guide/eiken')}>{isEn ? "🏠 Eiken Guide" : "🏠 英検 ガイド"}</span> 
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
              {getLevelName(level)}
            </span>
          </div>

          <div style={{ transform: 'translateZ(40px)', fontSize: '1.05rem', color: 'var(--text-secondary)', marginBottom: '10px', fontWeight: 'bold' }}>
            {partOfSpeech}
          </div>

          {/* Core word heading with audio button */}
          <div style={{ transform: 'translateZ(60px)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', marginBottom: '12px' }}>
            <h1 style={{ 
              fontSize: '4.8rem', 
              fontWeight: '900', 
              lineHeight: 1.1, 
              color: '#fff', 
              margin: 0,
              letterSpacing: '-2px',
              textShadow: `0 0 40px ${color}50`
            }}>
              {word}
            </h1>
            <button 
              onClick={() => handleSpeak(word, 'en-US')}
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
            <h2 style={{ fontSize: '2.2rem', fontWeight: '900', color: color, margin: '0 0 25px 0' }}>
              {meaning}
            </h2>
          </div>

          <div style={{ 
            transform: 'translateZ(30px)', 
            textAlign: 'left', 
            background: 'rgba(0, 0, 0, 0.2)', 
            padding: '24px', 
            borderRadius: '18px', 
            border: '1px solid rgba(255,255,255,0.05)',
            lineHeight: 1.7,
            fontSize: '1.05rem'
          }}>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
              <strong style={{ color: '#fff', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                <span>💡</span> {isEn ? "Usage & Nuance" : "ニュアンス・使い方"}
              </strong>
              {nuance}
            </p>
          </div>
        </motion.div>

        {/* Example Sentences */}
        <section aria-label="Example Sentences" style={{ marginBottom: '50px' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '900', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ color: color }}>📝</span> {isEn ? "Example Sentences" : "実践例文"}
          </h2>
          <div style={{ 
            background: 'rgba(255, 255, 255, 0.02)', 
            border: '1px solid rgba(255, 255, 255, 0.06)', 
            borderRadius: '20px', 
            padding: '30px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.15)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '15px', marginBottom: '15px' }}>
              <p style={{ fontSize: '1.35rem', fontWeight: '800', margin: 0, lineHeight: 1.5, color: '#fff' }}>
                {exampleEn}
              </p>
              <button 
                onClick={() => handleSpeak(exampleEn, 'en-US')}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: 'none',
                  color: 'var(--text-muted)',
                  padding: '6px 12px',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                🔊 {isEn ? "Listen" : "英語音声"}
              </button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '15px' }}>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
                {exampleJa}
              </p>
              <button 
                onClick={() => handleSpeak(exampleJa, 'ja-JP')}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: 'none',
                  color: 'var(--text-muted)',
                  padding: '4px 10px',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                🔊 {isEn ? "Translation" : "日本語訳"}
              </button>
            </div>
          </div>
        </section>

        {/* Interactive Practice Quiz */}
        {demoQuestions && demoQuestions.length > 0 && (
          <section aria-label="Practice Quiz" style={{ marginBottom: '60px' }}>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
              <h2 style={{ fontSize: '2.2rem', fontWeight: '900', margin: '0 0 8px 0', textShadow: `0 0 20px ${color}30` }}>
                {isEn ? "Practice Quiz" : "確認テスト"}
              </h2>
              <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '1.05rem' }}>
                {isEn ? `Verify your vocabulary strength for "${word}"` : `本番レベルの問題で「${word}」の定着度を確認しよう`}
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
          <SeoInternalLinks type="eiken" level={level} currentWord={word} isEn={isEn} color={color} />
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
            boxShadow: `0 15px 40px rgba(0,0,0,0.3), inset 0 0 25px ${color}08`
          }}
        >
          <div style={{ fontSize: '3.5rem', marginBottom: '16px', filter: `drop-shadow(0 0 10px ${color})` }}>🦅</div>
          <p style={{ fontSize: '1.8rem', fontWeight: '900', marginBottom: '12px', color: '#fff' }}>
            {isEn ? "Want to pass the Eiken exam?" : "英検に確実に合格したいですか？"}
          </p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: '580px', margin: '0 auto 30px' }}>
            {isEn ? (
              <>
                Project Eagle analyzes your skill weaknesses automatically using AI.<br/>
                Practice thousands of real Eiken mock questions completely for free!
              </>
            ) : (
              <>
                Project Eagleでは、最新のAIがあなたの弱点を自動分析。<br/>
                英検対策の単語・長文読解問題が完全無料でいつでも学習できます。
              </>
            )}
          </p>
          <button 
            onClick={() => navigate(`/app?vocab_ref=${encodeURIComponent(word)}&ref_level=${encodeURIComponent(level)}&ref_type=eiken`)} 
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
            {isEn ? "Start Free Prep Now ➔" : "今すぐ無料で始める ➔"}
          </button>
        </section>
        
        {/* Scroll-Linked Mascot Guide for CVR optimization */}
        <aside>
          <HarukaScrollWidget type="eiken" level={level} word={word} isEn={isEn} />
        </aside>
      </div>
    </article>
  );
}
