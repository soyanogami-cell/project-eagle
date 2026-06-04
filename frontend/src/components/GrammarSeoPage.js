import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import SeoInternalLinks from './SeoInternalLinks';
import HarukaScrollWidget from './HarukaScrollWidget';

import { n5_syntax } from '../data/questions_n5_syntax';
import { n5_particles } from '../data/questions_n5_particles';
import { n4_syntax } from '../data/questions_n4_syntax';
import { n4_particles } from '../data/questions_n4_particles';
import { n3_grammar_v1 } from '../data/questions_n3_grammar_v1';
import { n3_grammar_v2 } from '../data/questions_n3_grammar_v2';
import { n2_grammar_distinction_v2 } from '../data/questions_n2_grammar_distinction_v2';
import { n1_grammar_dist_v2 } from '../data/questions_n1_grammar_dist_v2';
import InteractiveDemoQuiz from './InteractiveDemoQuiz';

const ALL_GRAMMAR = [
    ...n5_syntax,
    ...n5_particles,
    ...n4_syntax,
    ...n4_particles,
    ...n3_grammar_v1,
    ...n3_grammar_v2,
    ...n2_grammar_distinction_v2,
    ...n1_grammar_dist_v2
].filter(g => g && g.id).map(g => {
    const rawBase = g.baseGrammar || g.correct || (g.answers && g.answers[0]) || '';
    return {
        ...g,
        baseGrammar: rawBase
    };
}).filter(g => g.baseGrammar);

export const slugifyGrammar = (str) => {
    if (!str) return '';
    return str.replace(/〜/g, '').replace(/\//g, '-').replace(/（/g, '').replace(/）/g, '').replace(/\(/g, '').replace(/\)/g, '').trim();
};

function StructuredData({ grammarData, level, isEn }) {
    const providerData = {
        "@type": "Organization",
        "name": "Project Eagle",
        "sameAs": "https://soya-eagle-online.com"
    };

    const title = `JLPT ${level.toUpperCase()} Grammar: ${grammarData.baseGrammar}`;
    const description = `Learn the JLPT ${level.toUpperCase()} Japanese grammar pattern ${grammarData.baseGrammar}. Meaning: ${grammarData.english}. Detailed explanations, nuances, and interactive quizzes.`;
    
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
        "teaches": "Japanese Grammar",
        "provider": providerData,
        "url": `https://soya-eagle-online.com/guide/grammar/${level}/${slugifyGrammar(grammarData.baseGrammar)}${isEn ? '-en' : ''}`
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
                "name": isEn ? `JLPT ${level.toUpperCase()} Grammar` : `JLPT ${level.toUpperCase()} 文法`,
                "item": `https://soya-eagle-online.com/guide/jlpt${isEn ? '-en' : ''}`
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": grammarData.baseGrammar,
                "item": `https://soya-eagle-online.com/guide/grammar/${level}/${slugifyGrammar(grammarData.baseGrammar)}${isEn ? '-en' : ''}`
            }
        ]
    };

    // Build Practice Problems (Quiz) Schema
    const answers = (grammarData.options || []).map(opt => ({
        "@type": "Answer",
        "text": opt,
        "value": opt === grammarData.correct
    }));

    const quizData = {
        "@context": "https://schema.org",
        "@type": "Quiz",
        "name": isEn ? `${grammarData.baseGrammar} Grammar Quiz` : `${grammarData.baseGrammar} の文法クイズ`,
        "about": {
            "@type": "Thing",
            "name": grammarData.baseGrammar
        },
        "provider": providerData,
        "hasPart": [
            {
                "@type": "Question",
                "name": "Practice Question 1",
                "eduQuestionType": "Multiple choice",
                "text": grammarData.japanese || '',
                "suggestedAnswer": answers
            }
        ]
    };

    const faqData = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": isEn 
                    ? `What does the JLPT grammar pattern "${grammarData.baseGrammar}" mean?`
                    : `JLPT文法「${grammarData.baseGrammar}」の意味は何ですか？`,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": isEn
                        ? `The grammar pattern "${grammarData.baseGrammar}" means "${grammarData.english}" in English. It is a vital syntax point for the JLPT ${level.toUpperCase()} level.`
                        : `「${grammarData.baseGrammar}」の意味は「${grammarData.english}」です。JLPT（日本語能力試験）の${level.toUpperCase()}レベルで出題される重要文法パターンです。`
                }
            },
            {
                "@type": "Question",
                "name": isEn
                    ? `Can you show an example sentence for "${grammarData.baseGrammar}"?`
                    : `「${grammarData.baseGrammar}」を使った例文はありますか？`,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": isEn
                        ? `Yes, here is a typical example sentence: "${grammarData.japanese?.replace('（　　　）', `「${grammarData.correct}」`)}" which translates to "${grammarData.english}".`
                        : `はい、例文として「${grammarData.japanese?.replace('（　　　）', `「${grammarData.correct}」`)}」（英語訳：「${grammarData.english}」）があります。`
                }
            }
        ]
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(resourceData) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(quizData) }} />
        </>
    );
}

export default function GrammarSeoPage() {
    const navigate = useNavigate();
    const { level, grammarId } = useParams();
    const isEn = grammarId?.endsWith('-en');
    const cleanGrammarId = isEn ? grammarId.slice(0, -3) : grammarId;
    const [grammarData, setGrammarData] = useState(null);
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
        } else {
            console.warn("Speech synthesis not supported in this browser.");
        }
    };

    useEffect(() => {
        // Find grammar by slug (case-insensitive)
        const found = ALL_GRAMMAR.find(g => 
            slugifyGrammar(g.baseGrammar).toLowerCase() === cleanGrammarId.toLowerCase() || 
            g.id.toLowerCase() === cleanGrammarId.toLowerCase()
        );
        if (found) {
            setGrammarData(found);
            document.title = isEn 
                ? `JLPT ${level.toUpperCase()} Grammar: ${found.baseGrammar} | Meaning & Quiz`
                : `JLPT ${level.toUpperCase()} 文法解説: ${found.baseGrammar} | 意味・クイズ`;
            
            const descText = isEn 
                ? `Learn the Japanese JLPT ${level.toUpperCase()} grammar pattern ${found.baseGrammar}. Detailed explanation, example sentences, and a free interactive practice quiz.`
                : `日本語のJLPT ${level.toUpperCase()}文法項目「${found.baseGrammar}」の解説。詳しい意味、細かいニュアンス、例文、練習問題クイズを完備！`;
            const metaDesc = document.querySelector('meta[name="description"]');
            if (metaDesc) metaDesc.setAttribute('content', descText);

            // OGP helper to set or create meta dynamically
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

            setMetaTag('og:title', isEn 
                ? `JLPT ${level.toUpperCase()} Grammar: ${found.baseGrammar} | Meaning & Quiz`
                : `JLPT ${level.toUpperCase()} 文法解説: ${found.baseGrammar} | 意味・クイズ`);
            setMetaTag('og:description', descText);
            setMetaTag('og:type', 'article');
            setMetaTag('og:image', 'https://soya-eagle-online.com/images/og-image.png');
            setMetaTag('og:url', window.location.href);
            setMetaTag('twitter:card', 'summary_large_image');
        }
    }, [cleanGrammarId, level, isEn]);

    if (!grammarData) {
        return <div style={{ padding: '60px', textAlign: 'center', minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)' }}>Grammar point not found.</div>;
    }

    const color = level === 'n1' ? '#e74c3c' : (level === 'n2' ? '#e67e22' : (level === 'n3' ? '#f1c40f' : (level === 'n4' ? '#2ecc71' : '#3498db')));

    // Build Demo Quiz from grammarData
    const demoQuestion = {
        id: grammarData.id,
        question: grammarData.japanese,
        english: grammarData.english,
        choices: grammarData.options || [],
        answers: [grammarData.correct],
        explanation: grammarData.explanation || { en: grammarData.distractors?.[grammarData.correct]?.nuanceExplanation || '' }
    };
    
    // Add distractors nuance to explanation
    if (grammarData.distractors) {
        let nuances = [];
        for (const [choice, dist] of Object.entries(grammarData.distractors)) {
            if (dist.nuanceExplanation) {
                nuances.push(`❌ ${choice}: ${dist.nuanceExplanation.replace('💡', '')}`);
            }
        }
        if (nuances.length > 0) {
            const extra = "\n\nCommon Mistakes:\n" + nuances.join('\n');
            demoQuestion.explanation = {
                en: ((demoQuestion.explanation.en || '') + extra).trim(),
                ja: ((demoQuestion.explanation.ja || '') + extra).trim()
            };
        }
    }

    const parsedExample = grammarData.japanese ? grammarData.japanese.replace('（　　　）', `「${grammarData.correct}」`) : '';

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
                <title>{isEn ? `JLPT ${level.toUpperCase()} Grammar: ${grammarData.baseGrammar} | Project Eagle` : `JLPT ${level.toUpperCase()} 文法解説: ${grammarData.baseGrammar} | Project Eagle`}</title>
                <link rel="alternate" hreflang="ja" href={`https://soya-eagle-online.com/guide/grammar/${level}/${slugifyGrammar(grammarData.baseGrammar)}`} />
                <link rel="alternate" hreflang="en" href={`https://soya-eagle-online.com/guide/grammar/${level}/${slugifyGrammar(grammarData.baseGrammar)}-en`} />
                <link rel="alternate" hreflang="x-default" href={`https://soya-eagle-online.com/guide/grammar/${level}/${slugifyGrammar(grammarData.baseGrammar)}`} />
                <link rel="canonical" href={`https://soya-eagle-online.com/guide/grammar/${level}/${slugifyGrammar(grammarData.baseGrammar)}${isEn ? '-en' : ''}`} />
                <meta property="og:locale" content={isEn ? 'en_US' : 'ja_JP'} />
            </Helmet>
            <StructuredData grammarData={grammarData} level={level} isEn={isEn} />
            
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
                    onClick={() => navigate(`/app?vocab_ref=${encodeURIComponent(grammarData.baseGrammar)}&ref_level=${encodeURIComponent(level)}&ref_type=grammar`)} 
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
                    <span>{isEn ? "Grammar" : "文法一覧"}</span>
                    <span>/</span>
                    <span style={{ color: color }}>{grammarData.baseGrammar}</span>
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
                            JLPT {level.toUpperCase()}
                        </span>
                    </div>

                    <div style={{ transform: 'translateZ(40px)', fontSize: '1.05rem', color: 'var(--text-secondary)', marginBottom: '10px', fontWeight: 'bold' }}>
                        {isEn ? "Japanese Grammar Pattern" : "日本語文法表現"}
                    </div>

                    {/* Core word heading with audio button */}
                    <div style={{ transform: 'translateZ(60px)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', marginBottom: '12px' }}>
                        <h1 style={{ 
                            fontSize: '4.5rem', 
                            fontWeight: '900', 
                            lineHeight: 1.1, 
                            color: '#fff', 
                            margin: 0,
                            letterSpacing: '-2px',
                            textShadow: `0 0 40px ${color}50`
                        }}>
                            {grammarData.baseGrammar}
                        </h1>
                        <button 
                            onClick={() => handleSpeak(grammarData.baseGrammar, 'ja-JP')}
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
                        <h2 style={{ fontSize: '2.0rem', fontWeight: '900', color: color, margin: '0 0 25px 0' }}>
                            {grammarData.english}
                        </h2>
                    </div>

                    {grammarData.explanation && (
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
                            <strong style={{ color: '#fff', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px', fontSize: '1.15rem' }}>
                                <span>📖</span> {isEn ? "Explanation & Nuance" : "解説とニュアンス"}
                            </strong>
                            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                                {grammarData.explanation.en}
                            </p>
                            {grammarData.explanation.ja && (
                                <p style={{ margin: '15px 0 0 0', color: 'var(--text-muted)', fontSize: '0.95rem', borderTop: '1px dashed rgba(255,255,255,0.08)', paddingTop: '15px' }}>
                                    {grammarData.explanation.ja}
                                </p>
                            )}
                        </div>
                    )}
                </motion.div>

                {/* Example Sentences */}
                {parsedExample && (
                    <section aria-label="Example Sentences" style={{ marginBottom: '50px' }}>
                        <h2 style={{ fontSize: '1.6rem', fontWeight: '900', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ color: color }}>📝</span> {isEn ? "Example Sentence" : "実践例文"}
                        </h2>
                        <div style={{ 
                            background: 'rgba(255, 255, 255, 0.02)', 
                            border: '1px solid rgba(255, 255, 255, 0.06)', 
                            borderRadius: '20px', 
                            padding: '30px',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.15)'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '15px', marginBottom: '15px' }}>
                                <p style={{ fontSize: '1.45rem', fontWeight: '800', margin: 0, lineHeight: 1.5, color: '#fff' }}>
                                    {parsedExample}
                                </p>
                                <button 
                                    onClick={() => handleSpeak(parsedExample, 'ja-JP')}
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
                                    🔊 {isEn ? "Listen" : "音声"}
                                </button>
                            </div>
                            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
                                {grammarData.english}
                            </p>
                        </div>
                    </section>
                )}

                {/* Interactive Practice Quiz */}
                <section aria-label="Practice Quiz" style={{ marginBottom: '60px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: '900', margin: '0 0 8px 0', textShadow: `0 0 20px ${color}30` }}>
                            {isEn ? "Practice Quiz" : "理解度テスト"}
                        </h2>
                        <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '1.05rem' }}>
                            {isEn ? `Verify your grammar strength for "${grammarData.baseGrammar}"` : `本番レベルの問題で「${grammarData.baseGrammar}」の定着度を確認しよう`}
                        </p>
                    </div>
                    <div style={{
                        background: 'rgba(255,255,255,0.01)',
                        border: '1px solid rgba(255,255,255,0.05)',
                        borderRadius: '24px',
                        padding: '24px 10px',
                        boxShadow: '0 15px 40px rgba(0,0,0,0.1)'
                    }}>
                        <InteractiveDemoQuiz questions={[demoQuestion]} uiLang={isEn ? "en" : "ja"} color={color} />
                    </div>
                </section>

                {/* Related Internal Links */}
                <section aria-label="Related Links" style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 300px' }}>
                    <SeoInternalLinks type="grammar" level={level} currentWord={grammarData.baseGrammar} isEn={isEn} color={color} />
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
                        {isEn ? "Master Japanese Grammar Fast?" : "日本語の文法を効率よくマスターしたい？"}
                    </p>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: '580px', margin: '0 auto 30px' }}>
                        {isEn ? (
                            <>
                                Project Eagle analyzes your grammar vulnerabilities using AI.<br/>
                                Play custom mock exams and master thousands of syntax patterns free!
                            </>
                        ) : (
                            <>
                                Project Eagleなら、AIがあなたの文法の弱点を一瞬で検知。<br/>
                                豊富な本番模試と「AIロールプレイ会話学習」で、どんな難関文法も完全制覇！
                            </>
                        )}
                    </p>
                    <button 
                        onClick={() => navigate(`/app?vocab_ref=${encodeURIComponent(grammarData.baseGrammar)}&ref_level=${encodeURIComponent(level)}&ref_type=grammar`)} 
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
                        {isEn ? "Start Free Learning Now ➔" : "今すぐ無料で学習を始める ➔"}
                    </button>
                </section>
                
                {/* Scroll-Linked Mascot Guide for CVR optimization */}
                <aside>
                    <HarukaScrollWidget type="grammar" level={level} word={grammarData.baseGrammar} isEn={isEn} />
                </aside>
            </div>
        </article>
    );
}
