import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import InteractiveDemoQuiz from './InteractiveDemoQuiz';
import { PAGES } from '../data/eikenGuides';

// JSON-LD structured data for SEO
function StructuredData({ page, path }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": page.title,
    "description": page.desc,
    "author": { "@type": "Organization", "name": "Project Eagle" },
    "publisher": { "@type": "Organization", "name": "Project Eagle", "logo": { "@type": "ImageObject", "url": "https://soya-eagle-online.com/logo512.png" }},
    "url": `https://soya-eagle-online.com/guide/${path}`,
    "datePublished": new Date().toISOString().split('T')[0],
    "mainEntityOfPage": { "@type": "WebPage", "@id": `https://soya-eagle-online.com/guide/${path}` }
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

function CourseStructuredData({ page }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": page.title,
    "description": page.desc,
    "provider": {
      "@type": "Organization",
      "name": "Project Eagle",
      "sameAs": "https://soya-eagle-online.com"
    }
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

function FAQStructuredData({ faq }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faq.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a }
    }))
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function EikenGuidePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const slug = location.pathname.replace('/guide/', '');
  const isEn = slug.endsWith('-en');
  const pageKey = isEn ? slug.replace('-en', '') : slug;
  const page = PAGES[pageKey];

  useEffect(() => {
    if (page) {
      document.title = isEn ? page.titleEn : page.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', isEn ? page.descEn : page.desc);
    }
  }, [page, isEn]);

  if (!page) return <div style={{ padding: '60px', textAlign: 'center' }}>Page not found</div>;

  const sectionStyle = { marginBottom: '45px' };
  const h2Style = { fontSize: '1.6rem', fontWeight: '800', marginBottom: '16px', color: page.color, borderBottom: `3px solid ${page.color}`, paddingBottom: '8px', display: 'inline-block' };
  const textStyle = { lineHeight: 1.8, fontSize: '1.05rem', color: 'var(--text-secondary)', whiteSpace: 'pre-line' };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)', fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif' }}>
      <StructuredData page={page} path={slug} />
      <CourseStructuredData page={page} />
      <FAQStructuredData faq={isEn && page.faqEn ? page.faqEn : page.faq} />

      {/* Header */}
      <header style={{ padding: '16px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--card-border)', background: 'var(--card-bg)' }}>
        <div style={{ fontSize: '1.4rem', fontWeight: '900', cursor: 'pointer' }} onClick={() => navigate('/')}>🦅 Project Eagle</div>
        <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: `linear-gradient(135deg, ${page.color}, ${page.color}cc)`, color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '20px', fontWeight: '800', cursor: 'pointer', boxShadow: `0 4px 14px ${page.color}50` }}>
          {isEn ? 'Practice Free →' : '無料で練習する →'}
        </button>
      </header>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '50px 20px 80px' }}>
        {/* Breadcrumb & Lang Switcher Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '30px',
          fontSize: '0.9rem',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
            <span style={{ cursor: 'pointer', transition: 'color 0.2s' }} onClick={() => navigate('/')} onMouseOver={e => e.target.style.color = page.color} onMouseOut={e => e.target.style.color = ''}>🏠 Home</span>
            <span>/</span>
            <span style={{ cursor: 'pointer', transition: 'color 0.2s' }} onClick={() => navigate(isEn ? '/guide/eiken-en' : '/guide/eiken')} onMouseOver={e => e.target.style.color = page.color} onMouseOut={e => e.target.style.color = ''}>
              {isEn ? 'Eiken Guide' : '英検総合ガイド'}
            </span>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>
              {isEn ? (page.titleEn.split('—')[0] || page.titleEn).trim() : (page.title.split('—')[0] || page.title).trim()}
            </span>
          </div>

          {/* Lang Switcher Button */}
          <button
            onClick={() => {
              const newPath = isEn ? location.pathname.slice(0, -3) : `${location.pathname}-en`;
              navigate(newPath);
            }}
            style={{
              background: 'var(--card-bg)',
              border: `1px solid var(--card-border)`,
              color: 'var(--text-primary)',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '0.85rem',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              transition: 'all 0.2s'
            }}
            className="btn-scale"
          >
            🌐 {isEn ? '日本語版を読む' : 'Read in English'}
          </button>
        </div>

        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <span style={{ fontSize: '3rem' }}>{page.emoji}</span>
            <span style={{ background: `${page.color}20`, color: page.color, padding: '4px 12px', borderRadius: '12px', fontSize: '0.85rem', fontWeight: '800' }}>{page.gradeLabel}</span>
          </div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '16px', lineHeight: 1.3, background: `linear-gradient(135deg, var(--text-primary), ${page.color})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {isEn ? page.titleEn : page.title}
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '40px' }}>
            {isEn ? page.descEn : page.desc}
          </p>
        </motion.div>

        {/* Sections */}
        {(isEn && page.sectionsEn ? page.sectionsEn : page.sections).map((sec, i) => (
          <motion.section key={i} style={sectionStyle} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>
            <h2 style={h2Style}>{sec.title}</h2>
            <div style={textStyle}>{sec.content}</div>
          </motion.section>
        ))}

        {/* Interactive Demo Quiz */}
        {page.demoQuestions && (
          <InteractiveDemoQuiz questions={page.demoQuestions} uiLang={isEn ? 'en' : 'ja'} color={page.color} />
        )}

        {/* CTA mid-page */}
        <div style={{ background: `linear-gradient(135deg, ${page.color}15, ${page.color}08)`, border: `1px solid ${page.color}30`, borderRadius: '20px', padding: '30px', textAlign: 'center', margin: '40px 0' }}>
          <p style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '16px' }}>
            {isEn ? '🦅 Ready for more practice?' : '🦅 本格的な英検対策を始めよう！'}
          </p>
          <p style={{ color: 'var(--text-muted)', marginBottom: '20px', fontSize: '0.95rem' }}>
            {isEn ? 'Project Eagle offers thousands of free, interactive Eiken prep questions with AI feedback.' : 'Project Eagleなら、豊富な英検対策問題をゲーム感覚で楽しく学べます。AI解説付き。'}
          </p>
          <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: `linear-gradient(135deg, ${page.color}, ${page.color}cc)`, color: '#fff', border: 'none', padding: '15px 40px', borderRadius: '25px', fontWeight: '900', fontSize: '1.1rem', cursor: 'pointer', boxShadow: `0 8px 24px ${page.color}40` }}>
            {isEn ? 'Start Free Practice →' : '無料で練習を始める →'}
          </button>
        </div>

        {/* FAQ */}
        <section style={{ marginTop: '50px' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '24px' }}>{isEn ? '❓ FAQ' : '❓ よくある質問'}</h2>
          {(isEn && page.faqEn ? page.faqEn : page.faq).map((item, i) => (
            <div key={i} style={{ marginBottom: '20px', background: 'var(--card-bg)', padding: '18px 22px', borderRadius: '14px', border: '1px solid var(--card-border)' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '800', marginBottom: '6px' }}>Q: {item.q}</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1rem' }}>A: {item.a}</p>
            </div>
          ))}
        </section>

        {/* Bottom CTA */}
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: 'linear-gradient(135deg, var(--primary), #00A6DF)', color: '#fff', border: 'none', padding: '16px 40px', fontSize: '1.15rem', borderRadius: '28px', fontWeight: '900', cursor: 'pointer', boxShadow: '0 8px 25px rgba(0,118,255,0.5)' }}>
            🦅 {isEn ? 'Start Learning for Free' : '今すぐ無料で学習を始める'}
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ padding: '30px 20px', textAlign: 'center', borderTop: '1px solid var(--card-border)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
        © {new Date().getFullYear()} Project Eagle. All rights reserved.
      </footer>
    </div>
  );
}
