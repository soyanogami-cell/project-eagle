import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import InteractiveDemoQuiz from './InteractiveDemoQuiz';

const grammarItems = [
  { pattern: '〜ことにする', meaning: 'Decide to do ~', example: '日本に行くことにした。', translation: 'I decided to go to Japan.', tip: 'Used for personal decisions. Compare with ことになる (external decision).' },
  { pattern: '〜ようにする', meaning: 'Try to ~, Make sure to ~', example: '毎日運動するようにしている。', translation: 'I try to exercise every day.', tip: 'Expresses habitual effort. Often used with ている for ongoing habits.' },
  { pattern: '〜ことになる', meaning: 'It has been decided that ~', example: '来月から東京で働くことになった。', translation: 'It has been decided that I will work in Tokyo from next month.', tip: 'The decision was made by someone else or by circumstances, not by you.' },
  { pattern: '〜ようになる', meaning: 'Come to ~, Reach the point where ~', example: '日本語が話せるようになった。', translation: 'I became able to speak Japanese.', tip: 'Describes a gradual change in ability or state over time.' },
  { pattern: '〜てしまう', meaning: 'End up doing ~, Unfortunately ~', example: '財布を忘れてしまった。', translation: 'I accidentally forgot my wallet.', tip: 'Casual speech: ちゃう/ちゃった (食べちゃった). Expresses regret or completion.' },
  { pattern: '〜ばよかった', meaning: 'I should have ~, I wish I had ~', example: 'もっと勉強すればよかった。', translation: 'I should have studied more.', tip: 'Expresses regret about past actions. Always used with past situations.' },
  { pattern: '〜はずだ', meaning: 'Should be ~, Expected to ~', example: '彼はもう着いたはずだ。', translation: 'He should have arrived by now.', tip: 'Based on logical reasoning or expectation, not obligation.' },
  { pattern: '〜わけだ', meaning: 'It means that ~, No wonder ~', example: '毎日練習しているわけだ。うまいね。', translation: 'No wonder you are good. You practice every day.', tip: 'Used when something makes logical sense given the context.' },
  { pattern: '〜ことがある', meaning: 'Sometimes ~, There are times when ~', example: '朝ごはんを食べないことがある。', translation: 'Sometimes I skip breakfast.', tip: 'Different from たことがある (past experience). This is about occasional occurrences.' },
  { pattern: '〜わけがない', meaning: 'There is no way that ~', example: 'そんなこと知っているわけがない。', translation: 'There is no way I would know that.', tip: 'Strong denial. Often used emotionally. Similar to はずがない but stronger.' },
  { pattern: '〜に違いない', meaning: 'Must be ~, No doubt ~', example: '彼は嘘をついているに違いない。', translation: 'He must be lying.', tip: 'Strong conviction based on evidence. More literary than きっと～だろう.' },
  { pattern: '〜おかげで', meaning: 'Thanks to ~', example: '先生のおかげで合格できた。', translation: 'I was able to pass thanks to my teacher.', tip: 'Positive result. For negative results, use せいで instead.' },
  { pattern: '〜せいで', meaning: 'Because of ~ (negative)', example: '雨のせいで試合が中止になった。', translation: 'The game was cancelled because of the rain.', tip: 'Always implies a negative outcome. Compare with おかげで (positive).' },
  { pattern: '〜ように（と）', meaning: 'So that ~, In order to ~', example: '忘れないようにメモした。', translation: 'I took notes so I wouldn\'t forget.', tip: 'Used with potential/negative forms. Different from ために (direct purpose).' },
  { pattern: '〜ところだ', meaning: 'About to ~ / In the middle of ~ / Just finished ~', example: '今から出かけるところだ。', translation: 'I am about to go out now.', tip: 'Meaning changes with tense: Vる＋ところ (about to), Vている＋ところ (in the middle), Vた＋ところ (just did).' },
  { pattern: '〜ばかり', meaning: 'Just did ~, Nothing but ~', example: '日本に来たばかりです。', translation: 'I just came to Japan.', tip: 'Vたばかり = just did. Nばかり = nothing but N (negative nuance).' },
  { pattern: '〜かどうか', meaning: 'Whether or not ~', example: '行くかどうか迷っている。', translation: 'I am wondering whether to go or not.', tip: 'Embeds a yes/no question into a sentence. Always followed by か.' },
  { pattern: '〜たびに', meaning: 'Every time ~', example: '日本に行くたびにお土産を買う。', translation: 'Every time I go to Japan, I buy souvenirs.', tip: 'More formal than ～時. Emphasizes repetition of paired events.' },
  { pattern: '〜っぽい', meaning: 'Seems like ~, -ish', example: '彼女は子供っぽい。', translation: 'She is childish.', tip: 'Casual suffix. Can attach to nouns (子供っぽい), verbs (忘れっぽい), or い-adj (安っぽい).' },
  { pattern: '〜がちだ', meaning: 'Tend to ~, Prone to ~', example: '冬は風邪をひきがちだ。', translation: 'I tend to catch colds in winter.', tip: 'Usually negative tendencies. Attaches to verb stems and some nouns.' },
  { pattern: '〜させる（使役）', meaning: 'Make/Let someone do ~', example: '先生は学生に本を読ませた。', translation: 'The teacher made the students read the book.', tip: 'に = person forced/allowed. を = direct object. させてください = Please let me.' },
  { pattern: '〜（ら）れる（受身）', meaning: 'Passive: Be done ~', example: '電車で足を踏まれた。', translation: 'My foot was stepped on in the train.', tip: 'Japanese passive often implies inconvenience (迷惑の受身). に marks the doer.' },
  { pattern: '〜てもらう', meaning: 'Have someone do ~ (for me)', example: '友達に日本語を教えてもらった。', translation: 'I had my friend teach me Japanese.', tip: 'The speaker benefits. に marks the person doing the favor. Very common in daily speech.' },
  { pattern: '〜てあげる', meaning: 'Do ~ for someone', example: '妹に料理を作ってあげた。', translation: 'I cooked for my younger sister.', tip: 'Can sound patronizing if used toward superiors. Use て差し上げる for polite.' },
  { pattern: '〜として', meaning: 'As ~, In the role of ~', example: '留学生として日本に来た。', translation: 'I came to Japan as an exchange student.', tip: 'Defines a role or capacity. Often used in formal or written contexts.' },
];

const faqItems = [
  { q: 'How many grammar points are on the JLPT N3?', a: 'The JLPT N3 tests approximately 130-150 grammar patterns. Mastering the 25 essential patterns on this page covers the most frequently tested ones, giving you a strong foundation.' },
  { q: 'What is the difference between N3 and N4 grammar?', a: 'N3 grammar introduces complex sentence structures like passive, causative, and compound expressions (〜わけだ, 〜はずだ). N4 focuses on basic conjugations like て-form and potential form.' },
  { q: 'How long does it take to prepare for JLPT N3?', a: 'With consistent daily study (30 minutes/day), most learners can prepare in 3-6 months from N4 level. Project Eagle\'s spaced repetition system optimizes your review schedule automatically.' },
  { q: 'Is Project Eagle free for N3 grammar practice?', a: 'Yes! All N3 grammar, vocabulary, kanji, reading, and listening courses are completely free. Premium removes ads and unlocks unlimited daily practice.' },
  { q: 'Can I practice N3 grammar with example sentences?', a: 'Absolutely. Project Eagle\'s Sentence Builder mode tests your understanding of grammar in context, requiring you to arrange words into correct sentences — exactly like the real JLPT.' },
];

const demoQuestions = [
  { question: '日本へ 行く＿＿＿＿＿ した。', choices: ['ことに', 'ように', 'わけに', 'はずで'], answers: ['ことに'], explanation: { ja: '「〜ことにする」で「自分の意志で決定した」ことを表します。', en: '"Koto ni suru" expresses a personal decision.' } },
  { question: 'もっと 勉強すれ＿＿＿＿＿ よかった。', choices: ['ば', 'たら', 'なら', 'と'], answers: ['ば'], explanation: { ja: '「〜ばよかった」で過去の行動に対する後悔を表します。', en: '"~ba yokatta" expresses regret about the past (I should have...).' } },
  { question: '先生のおかげ＿＿＿＿＿ 合格できた。', choices: ['で', 'に', 'が', 'を'], answers: ['で'], explanation: { ja: '「〜おかげで」は、良い結果につながった原因を表します。', en: '"Okage de" is used for a cause that led to a positive result (thanks to).' } },
];

export default function JlptN3GrammarGuide() {
  const navigate = useNavigate();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'JLPT N3 Grammar Guide — 25 Essential Patterns with Examples | Project Eagle';
    const setMeta = (name, content, prop) => {
      const attr = prop ? 'property' : 'name';
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, name); document.head.appendChild(el); }
      el.setAttribute('content', content);
    };
    setMeta('description', 'Master JLPT N3 grammar with 25 essential patterns, example sentences, and free AI-powered practice. Covers causative, passive, ことにする, はずだ, and more.');
    setMeta('keywords', 'JLPT N3, N3 grammar, Japanese grammar, JLPT study guide, N3 grammar list, Japanese language test, learn Japanese');
    setMeta('og:title', 'JLPT N3 Grammar Guide — 25 Essential Patterns | Project Eagle', true);
    setMeta('og:description', 'Free comprehensive JLPT N3 grammar guide with examples, tips, and AI-powered practice.', true);
    setMeta('og:type', 'article', true);
    setMeta('og:url', 'https://soya-eagle-online.com/guide/jlpt-n3-grammar', true);
    // JSON-LD structured data
    const addJsonLd = (id, data) => {
      let el = document.getElementById(id);
      if (!el) { el = document.createElement('script'); el.id = id; el.type = 'application/ld+json'; document.head.appendChild(el); }
      el.textContent = JSON.stringify(data);
    };
    addJsonLd('ld-article', { "@context": "https://schema.org", "@type": "Article", "headline": "JLPT N3 Grammar Guide — 25 Essential Patterns with Examples", "author": { "@type": "Organization", "name": "Soya Project Eagle" }, "publisher": { "@type": "Organization", "name": "Soya Project Eagle", "url": "https://soya-eagle-online.com" }, "datePublished": "2026-05-12" });
    addJsonLd('ld-course', { "@context": "https://schema.org", "@type": "Course", "name": "JLPT N3 Grammar Guide — 25 Essential Patterns with Examples", "description": "Master JLPT N3 grammar with 25 essential patterns, example sentences, and free AI-powered practice.", "provider": { "@type": "Organization", "name": "Project Eagle", "sameAs": "https://soya-eagle-online.com" }});
    addJsonLd('ld-faq', { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqItems.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } })) });
  }, []);

  const sectionStyle = { marginBottom: '50px' };
  const h2Style = { fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' };
  const textStyle = { lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)', fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif' }}>

      {/* Header */}
      <header style={{ padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--card-border)', background: 'var(--card-bg)' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: '900', letterSpacing: '-1px', cursor: 'pointer' }} onClick={() => navigate('/')}>🦅 Project Eagle</div>
        <button onClick={() => navigate('/app')} style={{ background: 'var(--primary)', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 14px 0 rgba(0, 118, 255, 0.39)' }} className="btn-scale">Start Free</button>
      </header>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 20px 80px' }}>
        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
            <span style={{ padding: '6px 14px', background: 'rgba(66,133,244,0.1)', border: '1px solid rgba(66,133,244,0.3)', borderRadius: '20px', fontWeight: '800', fontSize: '0.85rem', color: 'var(--text-primary)' }}>☁️ Google Cloud Startup Program</span>
            <span style={{ padding: '6px 14px', background: 'var(--warning)', color: '#111', borderRadius: '20px', fontWeight: '800', fontSize: '0.85rem' }}>FREE</span>
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: '900', marginBottom: '20px', lineHeight: 1.3, background: 'linear-gradient(135deg, var(--text-primary), var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            JLPT N3 Grammar Guide — 25 Essential Patterns You Must Know
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '40px' }}>
            The complete guide to passing JLPT N3 grammar. Every pattern includes meaning, example sentences, and practical tips. Practice for free with AI-powered quizzes on Project Eagle.
          </p>
        </motion.div>

        {/* Table of Contents */}
        <section style={sectionStyle}>
          <h2 style={h2Style}>📋 Table of Contents</h2>
          <div style={{ ...textStyle, columns: '2', columnGap: '30px' }}>
            {grammarItems.map((g, i) => (
              <p key={i} style={{ margin: '6px 0', breakInside: 'avoid' }}>
                <strong>{i + 1}.</strong> <a href={`#g${i}`} style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '600' }}>{g.pattern}</a> — {g.meaning}
              </p>
            ))}
          </div>
        </section>

        {/* Grammar Cards */}
        <section style={sectionStyle}>
          <h2 style={h2Style}>📚 25 Must-Know N3 Grammar Patterns</h2>
          {grammarItems.map((g, i) => (
            <motion.div key={i} id={`g${i}`} whileHover={{ y: -3 }} style={{ marginBottom: '25px', padding: '25px', background: 'var(--card-bg)', borderRadius: '20px', border: '1px solid var(--card-border)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', flexWrap: 'wrap' }}>
                <span style={{ background: 'var(--primary)', color: '#fff', padding: '4px 12px', borderRadius: '10px', fontWeight: '800', fontSize: '0.85rem' }}>#{i + 1}</span>
                <h3 style={{ margin: 0, fontSize: '1.4rem', fontWeight: '800' }}>{g.pattern}</h3>
                <span style={{ color: 'var(--text-muted)', fontSize: '1rem', fontWeight: '600' }}>— {g.meaning}</span>
              </div>
              <div style={{ background: 'rgba(0,118,255,0.05)', padding: '15px', borderRadius: '12px', marginBottom: '12px', borderLeft: '4px solid var(--primary)' }}>
                <p style={{ margin: '0 0 5px', fontSize: '1.15rem', fontWeight: '700' }}>📝 {g.example}</p>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.95rem', fontStyle: 'italic' }}>{g.translation}</p>
              </div>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>💡 <strong>Tip:</strong> {g.tip}</p>
            </motion.div>
          ))}
        </section>

        {/* Study Strategy */}
        <section style={sectionStyle}>
          <h2 style={h2Style}>🎯 How to Study N3 Grammar Effectively</h2>
          <div style={textStyle}>
            <ol style={{ paddingLeft: '20px' }}>
              <li style={{ marginBottom: '12px' }}><strong>Learn in Context:</strong> Don't memorize grammar in isolation. Always study with example sentences to understand nuance.</li>
              <li style={{ marginBottom: '12px' }}><strong>Compare Similar Patterns:</strong> N3 has many grammar pairs (ことにする vs ことになる, おかげで vs せいで). Study them together.</li>
              <li style={{ marginBottom: '12px' }}><strong>Practice with Sentence Building:</strong> The JLPT tests grammar through 文の組み立て (sentence ordering). Project Eagle's Sentence Builder mode replicates this exactly.</li>
              <li style={{ marginBottom: '12px' }}><strong>Use Spaced Repetition:</strong> Review grammar at increasing intervals. Project Eagle's AI automatically schedules optimal review times.</li>
              <li><strong>Take Mock Tests:</strong> Simulate real exam conditions. Project Eagle offers full N3 mock exams with AI-powered scoring.</li>
            </ol>
          </div>
        </section>

        {/* Interactive Demo Quiz */}
        <section style={sectionStyle}>
          <InteractiveDemoQuiz questions={demoQuestions} uiLang="en" color="var(--primary)" />
        </section>

        {/* CTA */}
        <section style={{ textAlign: 'center', marginBottom: '60px', padding: '40px', background: 'linear-gradient(135deg, rgba(0,118,255,0.08), rgba(0,166,223,0.08))', borderRadius: '24px', border: '1px solid rgba(0,118,255,0.2)' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '12px' }}>🦅 Ready to Master N3 Grammar?</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '25px' }}>Practice all 25 patterns with AI-powered quizzes, sentence building, and mock exams — completely free.</p>
          <button onClick={() => navigate('/app')} style={{ background: 'linear-gradient(135deg, var(--primary), #00A6DF)', color: '#fff', border: 'none', padding: '18px 45px', fontSize: '1.25rem', borderRadius: '30px', fontWeight: '900', cursor: 'pointer', boxShadow: '0 10px 30px -10px rgba(0, 118, 255, 0.6)' }} className="btn-scale">
            Start Practicing for Free
          </button>
        </section>

        {/* FAQ */}
        <section style={sectionStyle}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '30px' }}>❓ Frequently Asked Questions</h2>
          {faqItems.map((item, i) => (
            <div key={i} style={{ marginBottom: '25px', background: 'var(--card-bg)', padding: '20px 25px', borderRadius: '16px', border: '1px solid var(--card-border)' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: '800', marginBottom: '8px', color: 'var(--text-primary)' }}>Q: {item.q}</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1.05rem' }}>A: {item.a}</p>
            </div>
          ))}
        </section>

        {/* Bottom CTA */}
        <div style={{ textAlign: 'center', marginTop: '60px' }}>
          <button onClick={() => navigate('/app')} style={{ background: 'linear-gradient(135deg, var(--primary), #00A6DF)', color: '#fff', border: 'none', padding: '18px 45px', fontSize: '1.25rem', borderRadius: '30px', fontWeight: '900', cursor: 'pointer', boxShadow: '0 10px 30px -10px rgba(0, 118, 255, 0.6)' }} className="btn-scale">
            🦅 Start Learning for Free
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', textAlign: 'center', borderTop: '1px solid var(--card-border)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '30px', marginBottom: '20px' }}>
          <a href="/guide/jlpt-en" onClick={(e) => { e.preventDefault(); navigate('/guide/jlpt-en'); }} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: '600' }}>JLPT Guide</a>
          <a href="/guide/toeic-en" onClick={(e) => { e.preventDefault(); navigate('/guide/toeic-en'); }} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: '600' }}>TOEIC Guide</a>
          <a href="/guide/kana-en" onClick={(e) => { e.preventDefault(); navigate('/guide/kana-en'); }} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: '600' }}>Kana Guide</a>
          <a href="/about" onClick={(e) => { e.preventDefault(); navigate('/about'); }} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: '600' }}>About</a>
          <a href="/terms" onClick={(e) => { e.preventDefault(); navigate('/terms'); }} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: '600' }}>Terms</a>
          <a href="/privacy" onClick={(e) => { e.preventDefault(); navigate('/privacy'); }} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: '600' }}>Privacy</a>
        </div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>&copy; {new Date().getFullYear()} Project Eagle. All rights reserved.</div>
      </footer>
    </div>
  );
}
