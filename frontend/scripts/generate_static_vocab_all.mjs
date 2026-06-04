import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// JLPT Imports
import { SEO_VOCAB_N5 } from '../src/data/jlpt_seo/seo_vocab_n5.js';
import { SEO_VOCAB_N4 } from '../src/data/jlpt_seo/seo_vocab_n4.js';
import { SEO_VOCAB_N3 } from '../src/data/jlpt_seo/seo_vocab_n3.js';
import { SEO_VOCAB_N2 } from '../src/data/jlpt_seo/seo_vocab_n2.js';
import { SEO_VOCAB_N1 } from '../src/data/jlpt_seo/seo_vocab_n1.js';

// Eiken Imports
import { SEO_VOCAB_EIKEN_GRADE5 } from '../src/data/eiken_seo/seo_vocab_eiken_grade5.js';
import { SEO_VOCAB_EIKEN_GRADE4 } from '../src/data/eiken_seo/seo_vocab_eiken_grade4.js';
import { SEO_VOCAB_EIKEN_GRADE3 } from '../src/data/eiken_seo/seo_vocab_eiken_grade3.js';
import { SEO_VOCAB_EIKEN_PRE2 } from '../src/data/eiken_seo/seo_vocab_eiken_pre2.js';
import { SEO_VOCAB_EIKEN_GRADE2 } from '../src/data/eiken_seo/seo_vocab_eiken_grade2.js';
import { SEO_VOCAB_EIKEN_PRE1 } from '../src/data/eiken_seo/seo_vocab_eiken_pre1.js';

// TOEIC Imports
import { SEO_VOCAB_TOEIC_LEVEL500 } from '../src/data/toeic_seo/seo_vocab_toeic_level500.js';
import { SEO_VOCAB_TOEIC_LEVEL600 } from '../src/data/toeic_seo/seo_vocab_toeic_level600.js';
import { SEO_VOCAB_TOEIC_LEVEL700 } from '../src/data/toeic_seo/seo_vocab_toeic_level700.js';
import { SEO_VOCAB_TOEIC_LEVEL800 } from '../src/data/toeic_seo/seo_vocab_toeic_level800.js';
import { SEO_VOCAB_TOEIC_LEVEL900 } from '../src/data/toeic_seo/seo_vocab_toeic_level900.js';

// SEO Master Lists for Cross-Linking
import { KANJI_LIST, GRAMMAR_LIST, QUIZ_LIST, EIKEN_WORDS, TOEIC_WORDS } from '../src/data/seoMasterList.js';

const slugifyGrammar = (str) => {
  if (str === undefined || str === null) return '';
  const stringified = typeof str === 'string' ? str : String(str);
  return stringified.replace(/〜/g, '').replace(/\//g, '-').replace(/（/g, '').replace(/）/g, '').replace(/\(/g, '').replace(/\)/g, '').trim();
};

function getCrossLinksHtml(type, level, isEn, currentItemBase, themeColor) {
  const links = [];

  if (type === 'jlpt') {
    const cleanLevel = level ? level.toLowerCase().replace(/grade|pre/g, '') : 'n5';
    const levelKey = cleanLevel === 'n1' ? 'n1' : cleanLevel === 'n2' ? 'n2' : cleanLevel === 'n3' ? 'n3' : cleanLevel === 'n4' ? 'n4' : 'n5';

    const kanjiList = KANJI_LIST[levelKey] || KANJI_LIST.n5;
    const grammarList = GRAMMAR_LIST[levelKey] || GRAMMAR_LIST.n5;
    const quizList = QUIZ_LIST[levelKey] || QUIZ_LIST.n5;

    // Pick 1 Kanji
    const kanjis = kanjiList.filter(k => k !== currentItemBase);
    if (kanjis.length > 0) {
      const k = kanjis[Math.floor(Math.random() * kanjis.length)];
      const enc = encodeURIComponent(k.toLowerCase());
      links.push({
        title: k,
        path: `/guide/kanji/${levelKey}/${enc}`,
        subtitle: isEn ? "Kanji Lesson" : "漢字解説"
      });
    }

    // Pick 1 Grammar
    const grammars = grammarList.filter(g => g !== currentItemBase);
    if (grammars.length > 0) {
      const g = grammars[Math.floor(Math.random() * grammars.length)];
      const enc = encodeURIComponent(slugifyGrammar(g).toLowerCase());
      links.push({
        title: g,
        path: `/guide/grammar/${levelKey}/${enc}`,
        subtitle: isEn ? "Grammar Lesson" : "文法解説"
      });
    }

    // Pick 1 Quiz
    const quizzes = quizList.filter(q => q.base !== currentItemBase && q.id !== currentItemBase);
    if (quizzes.length > 0) {
      const q = quizzes[Math.floor(Math.random() * quizzes.length)];
      links.push({
        title: q.base,
        path: `/guide/quiz/${levelKey}/${q.category}/${q.id.toLowerCase()}`,
        subtitle: isEn ? "Practice Quiz" : "確認テスト"
      });
    }
  } else if (type === 'eiken') {
    const listToUse = EIKEN_WORDS[level] || EIKEN_WORDS.Grade3;
    // Pick 3 random Eiken words
    const filtered = listToUse.filter(w => w.toLowerCase() !== currentItemBase.toLowerCase());
    const shuffled = [...filtered].sort(() => 0.5 - Math.random()).slice(0, 3);
    shuffled.forEach(w => {
      links.push({
        title: w,
        path: `/guide/eiken/vocab/${encodeURIComponent(w.toLowerCase())}`,
        subtitle: isEn ? "Eiken Vocab" : "英検単語"
      });
    });
  } else if (type === 'toeic') {
    const listToUse = TOEIC_WORDS;
    // Pick 3 random TOEIC words
    const filtered = listToUse.filter(w => w.toLowerCase() !== currentItemBase.toLowerCase());
    const shuffled = [...filtered].sort(() => 0.5 - Math.random()).slice(0, 3);
    shuffled.forEach(w => {
      links.push({
        title: w,
        path: `/guide/toeic/vocab/${encodeURIComponent(w.toLowerCase())}`,
        subtitle: isEn ? "TOEIC Vocab" : "TOEIC単語"
      });
    });
  }

  if (links.length === 0) return '';

  const sectionTitle = isEn ? 'Recommended Lessons' : 'おすすめの関連学習群（横断SEOリンク）';
  const labelText = isEn ? 'View Lesson ➔' : '解説ページを見る ➔';

  const linkCards = links.map(link => {
    return `<a
      href="${link.path}${isEn ? '-en' : ''}"
      class="seo-internal-link-card"
      style="display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 20px; background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 16px; text-decoration: none; transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1); cursor: pointer; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);"
      onmouseenter="this.style.transform='translateY(-4px)'; this.style.borderColor='${themeColor}60'; this.style.boxShadow='0 8px 24px ${themeColor}15';"
      onmouseleave="this.style.transform='none'; this.style.borderColor='var(--card-border)'; this.style.boxShadow='0 4px 12px rgba(0, 0, 0, 0.1)';"
    >
      <span style="font-size: 0.75rem; color: var(--text-muted); font-weight: bold; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px;">
        ${link.subtitle}
      </span>
      <span style="font-size: 1.4rem; font-weight: 800; color: ${themeColor}; margin-bottom: 8px; text-shadow: 0 0 10px ${themeColor}20;">
        ${link.title}
      </span>
      <span style="font-size: 0.85rem; color: var(--text-muted); font-weight: bold; letter-spacing: 0.05rem;">
        ${labelText}
      </span>
    </a>`;
  }).join('\n');

  return `
    <div class="cross-study-section" style="margin: 40px 0 20px; padding: 24px; background: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.06); box-shadow: inset 0 0 15px rgba(255, 255, 255, 0.01); border-radius: 20px; backdrop-filter: blur(10px);">
      <h3 style="font-size: 1.2rem; font-weight: 800; color: var(--text-primary); margin-bottom: 20px; text-align: left; border-left: 4px solid ${themeColor}; padding-left: 12px;">
        ${sectionTitle}
      </h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; width: 100%;">
        ${linkCards}
      </div>
    </div>`;
}


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PUBLIC_DIR = path.join(__dirname, '../public');

// Ensure output directories exist
const OUTPUT_JLPT = path.join(PUBLIC_DIR, 'guide/jlpt/vocab');
const OUTPUT_EIKEN = path.join(PUBLIC_DIR, 'guide/eiken/vocab');
const OUTPUT_TOEIC = path.join(PUBLIC_DIR, 'guide/toeic/vocab');

[OUTPUT_JLPT, OUTPUT_EIKEN, OUTPUT_TOEIC].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Common styling styles
const COMMON_CSS_VARS = `
    :root {
      --bg-gradient: linear-gradient(135deg, #f5f7fb 0%, #e8ecf4 50%, #dce3f0 100%);
      --bg-mesh: radial-gradient(ellipse at 20% 50%, rgba(120, 119, 255, 0.05) 0%, transparent 50%),
                 radial-gradient(ellipse at 80% 20%, rgba(255, 154, 139, 0.04) 0%, transparent 50%);
      --panel-bg: rgba(255, 255, 255, 0.85);
      --card-bg: rgba(255, 255, 255, 0.72);
      --card-border: rgba(0, 0, 0, 0.06);
      --text-primary: #1a1d2e;
      --text-secondary: #5c6178;
      --text-muted: #9098b1;
      --primary: #646cff;
      --success: #10b981;
      --danger: #ef4444;
      --radius-md: 14px;
      --radius-lg: 20px;
      --shadow-md: 0 4px 16px rgba(0, 0, 0, 0.06);
      --shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.08);
      --font-display: 'Outfit', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      --font-body: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    @media (prefers-color-scheme: dark) {
      :root {
        --bg-gradient: linear-gradient(135deg, #0f1019 0%, #151725 50%, #1a1d30 100%);
        --bg-mesh: radial-gradient(ellipse at 20% 50%, rgba(100, 108, 255, 0.08) 0%, transparent 50%);
        --panel-bg: rgba(30, 33, 50, 0.85);
        --card-bg: rgba(35, 38, 58, 0.7);
        --card-border: rgba(255, 255, 255, 0.06);
        --text-primary: #e8eaf0;
        --text-secondary: #9098b1;
        --text-muted: #5c6178;
      }
    }
`;

// ==========================================
// 1. JLPT HTML Generator
// ==========================================
function generateJlptHtml(vocab, isEn, key) {
  const { word, reading, meaning, level, nuance, exampleEn, exampleJa, demoQuestions, color = '#3498db' } = vocab;
  const wordKey = (key || word).toLowerCase();
  const canonicalUrl = `https://soya-eagle-online.com/guide/jlpt/vocab/${encodeURIComponent(wordKey)}${isEn ? '-en' : ''}`;
  const alternateUrl = `https://soya-eagle-online.com/guide/jlpt/vocab/${encodeURIComponent(wordKey)}${isEn ? '' : '-en'}`;
  
  const title = isEn 
    ? `JLPT ${level} Vocabulary: ${word} (${reading}) | Meaning & Examples`
    : `JLPT ${level} 単語解説: ${word} (${reading}) | 意味と例文・クイズ`;
  
  const desc = isEn
    ? `Learn the JLPT ${level} meaning of "${word}" (${reading}: ${meaning}). Nuance, practical examples, and interactive practice quiz included.`
    : `JLPT ${level}単語「${word}」（読み：${reading}、意味：${meaning}）の重要解説。細かいニュアンス、実用的な例文、無料の練習問題クイズを完備！`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": isEn ? `What does the JLPT ${level} word "${word}" mean?` : `JLPT ${level}単語「${word}」の意味は何ですか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `The ${level} word "${word}" (${reading}) means "${meaning}". It is an essential vocabulary item for the JLPT exam.`
            : `「${word}」（読み：${reading}）の意味は「${meaning}」です。日本語能力試験（JLPT）${level}の必須単語です。`
        }
      },
      {
        "@type": "Question",
        "name": isEn ? `Can you give an example sentence for "${word}"?` : `「${word}」の例文はありますか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `Yes, a common example is: "${exampleJa}" which translates to "${exampleEn}".`
            : `はい、実用的な例文として「${exampleJa}」（英語訳：${exampleEn}）があります。`
        }
      }
    ]
  };

  const resourceSchema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": `${level} Vocabulary: ${word}`,
    "description": desc,
    "educationalLevel": level,
    "inLanguage": ["ja", "en"],
    "teaches": "Japanese Vocabulary",
    "provider": {
      "@type": "Organization",
      "name": "Project Eagle",
      "sameAs": "https://soya-eagle-online.com"
    },
    "url": canonicalUrl
  };

  let quizSchema = '';
  if (demoQuestions && demoQuestions.length > 0) {
    const questions = demoQuestions.map((q, idx) => ({
      "@type": "Question",
      "name": `Practice Question ${idx + 1}`,
      "eduQuestionType": "Multiple choice",
      "text": q.question,
      "suggestedAnswer": q.choices.map(c => ({
        "@type": "Answer",
        "text": c,
        "value": q.answers.includes(c)
      }))
    }));
    quizSchema = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Quiz",
      "name": `${word} Quiz`,
      "hasPart": questions
    }, null, 2);
  }

  const quizJson = JSON.stringify(demoQuestions || []);

  return `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'ja'}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="${isEn ? 'ja' : 'en'}" href="${alternateUrl}">
  <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/jlpt/vocab/${encodeURIComponent(wordKey)}">
  
  <!-- Preconnect and Preload Assets for Millisecond-level Speed -->
  <link rel="preconnect" href="https://soya-eagle-online.com">
  <link rel="modulepreload" href="/src/main.jsx">
  
  <!-- Open Graph -->
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="https://soya-eagle-online.com/logo512.png">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ja_JP'}">
  <meta name="twitter:card" content="summary_large_image">

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">

  <!-- Schemas -->
  <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>
  <script type="application/ld+json">${JSON.stringify(resourceSchema)}</script>
  ${quizSchema ? `<script type="application/ld+json">${quizSchema}</script>` : ''}

  <style>
    ${COMMON_CSS_VARS}

    body {
      background: var(--bg-gradient);
      background-attachment: fixed;
      color: var(--text-primary);
      margin: 0;
      font-family: var(--font-body);
      line-height: 1.6;
      position: relative;
    }

    body::before {
      content: '';
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: var(--bg-mesh);
      pointer-events: none;
      z-index: 0;
    }

    header {
      padding: 16px 30px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid var(--card-border);
      background: var(--panel-bg);
      backdrop-filter: blur(10px);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 40px 20px 80px;
      position: relative;
      z-index: 1;
    }

    .breadcrumb {
      color: var(--text-muted);
      font-size: 0.9rem;
      margin-bottom: 24px;
    }

    .breadcrumb a {
      color: var(--text-secondary);
      text-decoration: underline;
    }

    .hero {
      text-align: center;
      margin-bottom: 50px;
    }

    .level-badge {
      font-size: 1.2rem;
      color: var(--text-secondary);
      font-weight: 800;
      margin-bottom: 8px;
    }

    .reading {
      font-size: 1.5rem;
      color: var(--text-muted);
      margin-bottom: 8px;
    }

    .word-display {
      font-family: var(--font-display);
      font-size: 4.5rem;
      font-weight: 900;
      line-height: 1.2;
      color: ${color};
      text-shadow: 0 10px 30px ${color}40;
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 15px;
    }

    .speak-btn {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      font-size: 1.5rem;
      padding: 8px 14px;
      border-radius: 50%;
      cursor: pointer;
      box-shadow: var(--shadow-md);
      transition: transform 0.2s;
    }

    .speak-btn:hover {
      transform: scale(1.1);
    }

    h1 {
      font-family: var(--font-display);
      font-size: 2.2rem;
      font-weight: 800;
      margin-top: 0;
      margin-bottom: 20px;
    }

    .nuance-box {
      font-size: 1.05rem;
      color: var(--text-secondary);
      background: var(--card-bg);
      padding: 20px;
      border-radius: var(--radius-md);
      border: 1px solid var(--card-border);
      text-align: left;
      line-height: 1.7;
      box-shadow: var(--shadow-md);
    }

    .section-title {
      font-family: var(--font-display);
      font-size: 1.5rem;
      font-weight: 800;
      margin-top: 40px;
      margin-bottom: 16px;
      border-bottom: 3px solid ${color};
      display: inline-block;
      padding-bottom: 6px;
    }

    .example-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-md);
      padding: 24px;
      box-shadow: var(--shadow-md);
    }

    .example-ja {
      font-size: 1.3rem;
      font-weight: 600;
      margin: 0 0 10px 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .example-en {
      font-size: 1.05rem;
      color: var(--text-secondary);
      margin: 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .quiz-container {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 30px;
      margin-top: 30px;
      box-shadow: var(--shadow-lg);
    }

    .quiz-question {
      font-size: 1.25rem;
      font-weight: 700;
      margin-bottom: 20px;
    }

    .choices-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 12px;
    }

    @media (min-width: 600px) {
      .choices-grid {
        grid-template-columns: 1fr 1fr;
      }
    }

    .choice-btn {
      background: var(--panel-bg);
      border: 1px solid var(--card-border);
      padding: 16px 20px;
      border-radius: var(--radius-md);
      font-size: 1.05rem;
      font-weight: 600;
      color: var(--text-primary);
      cursor: pointer;
      transition: all 0.2s;
      text-align: left;
    }

    .choice-btn:hover {
      background: var(--primary);
      color: white;
      transform: translateY(-2px);
    }

    .choice-btn.correct-choice {
      background: var(--success) !important;
      color: white !important;
      border-color: var(--success) !important;
    }

    .choice-btn.incorrect-choice {
      background: var(--danger) !important;
      color: white !important;
      border-color: var(--danger) !important;
    }

    .explanation-box {
      margin-top: 20px;
      padding: 20px;
      border-radius: var(--radius-md);
      background: rgba(16, 185, 129, 0.08);
      border: 1px solid rgba(16, 185, 129, 0.2);
      display: none;
    }

    .explanation-title {
      font-weight: 800;
      color: var(--success);
      margin-bottom: 8px;
    }

    .cta-card {
      background: linear-gradient(135deg, ${color}15, ${color}08);
      border: 1px solid ${color}30;
      border-radius: var(--radius-lg);
      padding: 40px 30px;
      text-align: center;
      margin-top: 60px;
      box-shadow: var(--shadow-lg);
    }

    .cta-btn {
      background: ${color};
      color: white;
      border: none;
      padding: 16px 36px;
      font-size: 1.2rem;
      font-weight: 700;
      border-radius: 30px;
      cursor: pointer;
      box-shadow: 0 10px 20px ${color}40;
      transition: transform 0.2s, box-shadow 0.2s;
      margin-top: 20px;
    }

    .cta-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 24px ${color}60;
    }
  </style>
</head>
<body>

  <header>
    <div style="font-size: 1.4rem; font-weight: 900; letter-spacing: -1px; cursor: pointer;" onclick="window.location.href='/'">
      🦅 Project Eagle
    </div>
    <button onclick="window.location.href='https://soya-eagle-online.com/app'" style="background: var(--primary); color: white; border: none; padding: 8px 20px; border-radius: 20px; font-weight: bold; cursor: pointer;">
      ${isEn ? 'Start Free' : '無料で始める'}
    </button>
  </header>

  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="https://soya-eagle-online.com/guide/jlpt">${isEn ? 'JLPT Guide' : 'JLPT ガイド'}</a> &gt; 
      <span>${isEn ? 'Vocabulary' : '単語解説'}</span> &gt; 
      <span>${word}</span>
    </nav>

    <main>
      <div class="hero">
        <div class="level-badge">${level}</div>
        <div class="reading">${reading || ''}</div>
        <div class="word-display">
          <span>${word || ''}</span>
          <button class="speak-btn" onclick="speakText('${(word || '').replace(/'/g, "\\'")}', 'ja-JP')" aria-label="発音を再生">🔊</button>
        </div>
        <h1>${meaning || ''}</h1>
        <div class="nuance-box">
          <strong>${isEn ? '💡 Nuance & Usage:' : '💡 ポイント (Nuance)：'}</strong>
          ${nuance || ''}
        </div>
      </div>

      <section>
        <h2 class="section-title">${isEn ? '📝 Example Sentences' : '📝 例文 (Example)'}</h2>
        <div class="example-card">
          <div class="example-ja">
            <span>${exampleJa || ''}</span>
            <button class="speak-btn" style="font-size:1.1rem; padding:6px 10px;" onclick="speakText('${(exampleJa || '').replace(/'/g, "\\'")}', 'ja-JP')">🔊</button>
          </div>
          <div class="example-en">
            <span>${exampleEn || ''}</span>
            <button class="speak-btn" style="font-size:1rem; padding:4px 8px; opacity:0.6;" onclick="speakText('${(exampleEn || '').replace(/'/g, "\\'")}', 'en-US')">🔊</button>
          </div>
        </div>
      </section>

      <!-- Quiz Section -->
      ${demoQuestions && demoQuestions.length > 0 ? `
      <section style="margin-top: 50px;">
        <h2 id="quiz-heading" style="text-align: center; font-size: 2rem; font-weight: 900; margin-bottom: 8px; font-family: var(--font-display);">
          ${isEn ? 'Practice Quiz' : '確認クイズ (Practice)'}
        </h2>
        <p style="text-align: center; color: var(--text-secondary); margin-bottom: 30px;">
          ${isEn ? `Test your understanding of "${word}"!` : `JLPT本番形式の問題で「${word}」の使い方を確認！`}
        </p>

        <div class="quiz-container">
          <div class="quiz-question" id="q-text">${demoQuestions[0].question || ''}</div>
          <div class="choices-grid" id="q-choices">
            ${demoQuestions[0].choices.map(c => `
              <button class="choice-btn" onclick="checkAnswer(this, '${(c || '').replace(/'/g, "\\'")}')">${c || ''}</button>
            `).join('')}
          </div>
          <div class="explanation-box" id="q-explanation">
            <div class="explanation-title">🎉 正解 / Correct!</div>
            <div style="color: var(--text-secondary); line-height: 1.6;">
              <strong>日本語:</strong> <span id="exp-ja">${demoQuestions[0].explanation.ja}</span><br/>
              <strong>English:</strong> <span id="exp-en">${demoQuestions[0].explanation.en}</span>
            </div>
          </div>
        </div>
      </section>
      ` : ''}

      <!-- CTA -->
      <section class="cta-card">
        <div style="font-size: 3rem; margin-bottom: 16px;">🦅</div>
        <h2 style="font-size: 1.6rem; font-weight: 800; margin-top: 0; margin-bottom: 16px;">
          ${isEn ? 'Want to pass the JLPT exam?' : 'JLPTに合格したいですか？'}
        </h2>
        <p style="color: var(--text-secondary); font-size: 1.05rem; margin-bottom: 24px; max-width: 600px; margin-left: auto; margin-right: auto;">
          ${isEn 
            ? 'Project Eagle analyzes your personal weaknesses using advanced AI. Practice thousands of N5 to N1 questions completely for free!'
            : 'Project Eagleでは、最新のAIがあなたの弱点を自動分析。N5〜N1の膨大な実践問題が完全無料で学べます。'}
        </p>
        <button class="cta-btn" onclick="window.location.href='https://soya-eagle-online.com/app?vocab_ref=${encodeURIComponent(word)}&ref_level=${encodeURIComponent(level)}'">
          ${isEn ? 'Start Free Practice Now ➔' : '今すぐ無料で始める ➔'}
        </button>
      </section>

      <!-- Cross-study horizontal links injection -->
      ${getCrossLinksHtml('jlpt', level, isEn, word, color)}

    </main>

    <footer style="text-align: center; margin-top: 80px; padding-top: 20px; border-top: 1px solid var(--card-border); color: var(--text-muted); font-size: 0.85rem;">
      © ${new Date().getFullYear()} Project Eagle. All rights reserved.
    </footer>
  </div>

  <script>
    function speakText(text, lang) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        utterance.pitch = 1.2;
        utterance.rate = 0.95;
        window.speechSynthesis.speak(utterance);
      }
    }

    // Client-Side Quiz Logic
    const questions = ${quizJson};
    const correctAnswers = ${JSON.stringify((demoQuestions || []).map(q => q.answers[0]))};
    
    function checkAnswer(btn, selectedChoice) {
      if (correctAnswers.length === 0) return;
      const correct = correctAnswers[0];
      const buttons = document.querySelectorAll('.choice-btn');
      
      buttons.forEach(b => b.disabled = true);
      
      if (selectedChoice === correct) {
        btn.classList.add('correct-choice');
        speakText('正解です！', 'ja-JP');
      } else {
        btn.classList.add('incorrect-choice');
        buttons.forEach(b => {
          if (b.innerText === correct) b.classList.add('correct-choice');
        });
        speakText('違います。', 'ja-JP');
      }
      
      document.getElementById('q-explanation').style.display = 'block';
    }
  </script>
</body>
</html>`;
}

// ==========================================
// 2. Eiken HTML Generator
// ==========================================
function getEikenLevelDisplay(lvl, isEn) {
  if (lvl === 'Grade5') return isEn ? 'Eiken Grade 5' : '英検5級';
  if (lvl === 'Grade4') return isEn ? 'Eiken Grade 4' : '英検4級';
  if (lvl === 'Grade3') return isEn ? 'Eiken Grade 3' : '英検3級';
  if (lvl === 'Pre2') return isEn ? 'Eiken Grade Pre-2' : '英検準2級';
  if (lvl === 'Grade2') return isEn ? 'Eiken Grade 2' : '英検2級';
  if (lvl === 'Pre1') return isEn ? 'Eiken Grade Pre-1' : '英検準1級';
  return lvl;
}

function generateEikenHtml(vocab, isEn, key) {
  const { word, partOfSpeech, meaning, level, nuance, exampleEn, exampleJa, demoQuestions, color = '#2ecc71' } = vocab;
  const wordKey = (key || word).toLowerCase();
  const canonicalUrl = `https://soya-eagle-online.com/guide/eiken/vocab/${encodeURIComponent(wordKey)}${isEn ? '-en' : ''}`;
  const alternateUrl = `https://soya-eagle-online.com/guide/eiken/vocab/${encodeURIComponent(wordKey)}${isEn ? '' : '-en'}`;
  
  const levelText = getEikenLevelDisplay(level, isEn);
  const title = isEn 
    ? `Eiken Vocabulary: ${word} (${meaning}) | Eiken Exam Study`
    : `英検 単語解説: ${word} (${meaning}) | 品詞・例文・クイズ`;
  
  const desc = isEn
    ? `Master the Eiken ${levelText} word "${word}" (${partOfSpeech}: ${meaning}). Nuance, examples, and practice quiz included.`
    : `英検（実用英語技能検定）${getEikenLevelDisplay(level, false)}の重要単語「${word}」（品詞：${partOfSpeech}、意味：${meaning}）の重要解説。細かいニュアンス、実践的な例文、対策クイズを完備！`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": isEn ? `What does the Eiken word "${word}" mean?` : `英検単語「${word}」の意味は何ですか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `The Eiken word "${word}" (${partOfSpeech}) means "${meaning}". It is an essential term for the Eiken exam.`
            : `「${word}」（品詞：${partOfSpeech}）の意味は「${meaning}」です。英検突破に向けた重要単語です。`
        }
      },
      {
        "@type": "Question",
        "name": isEn ? `Can you give a practice example for "${word}"?` : `「${word}」を使った例文はありますか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `Yes, a practical example is: "${exampleEn}" which translates in Japanese as "${exampleJa}".`
            : `はい、実践的な例文として「${exampleEn}」（日本語訳：${exampleJa}）があります。`
        }
      }
    ]
  };

  const resourceSchema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": `${levelText} Vocabulary: ${word}`,
    "description": desc,
    "educationalLevel": level,
    "inLanguage": ["ja", "en"],
    "teaches": "English Vocabulary",
    "provider": {
      "@type": "Organization",
      "name": "Project Eagle",
      "sameAs": "https://soya-eagle-online.com"
    },
    "url": canonicalUrl
  };

  let quizSchema = '';
  if (demoQuestions && demoQuestions.length > 0) {
    const questions = demoQuestions.map((q, idx) => ({
      "@type": "Question",
      "name": `Practice Question ${idx + 1}`,
      "eduQuestionType": "Multiple choice",
      "text": q.question || q.english || '',
      "suggestedAnswer": (q.options || q.choices || []).map(c => ({
        "@type": "Answer",
        "text": c,
        "value": c === (q.correct || q.answers[0])
      }))
    }));
    quizSchema = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Quiz",
      "name": `${word} Quiz`,
      "hasPart": questions
    }, null, 2);
  }

  const quizJson = JSON.stringify(demoQuestions || []);

  return `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'ja'}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="${isEn ? 'ja' : 'en'}" href="${alternateUrl}">
  <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/eiken/vocab/${encodeURIComponent(wordKey)}">
  
  <!-- Preconnect and Preload Assets for Millisecond-level Speed -->
  <link rel="preconnect" href="https://soya-eagle-online.com">
  <link rel="modulepreload" href="/src/main.jsx">
  
  <!-- Open Graph -->
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="https://soya-eagle-online.com/logo512.png">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ja_JP'}">
  <meta name="twitter:card" content="summary_large_image">

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">

  <!-- Schemas -->
  <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>
  <script type="application/ld+json">${JSON.stringify(resourceSchema)}</script>
  ${quizSchema ? `<script type="application/ld+json">${quizSchema}</script>` : ''}

  <style>
    ${COMMON_CSS_VARS}

    body {
      background: var(--bg-gradient);
      background-attachment: fixed;
      color: var(--text-primary);
      margin: 0;
      font-family: var(--font-body);
      line-height: 1.6;
      position: relative;
    }

    body::before {
      content: '';
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: var(--bg-mesh);
      pointer-events: none;
      z-index: 0;
    }

    header {
      padding: 16px 30px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid var(--card-border);
      background: var(--panel-bg);
      backdrop-filter: blur(10px);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 40px 20px 80px;
      position: relative;
      z-index: 1;
    }

    .breadcrumb {
      color: var(--text-muted);
      font-size: 0.9rem;
      margin-bottom: 24px;
    }

    .breadcrumb a {
      color: var(--text-secondary);
      text-decoration: underline;
    }

    .hero {
      text-align: center;
      margin-bottom: 50px;
    }

    .level-badge {
      display: inline-block;
      padding: 6px 16px;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 900;
      background: ${color}20;
      color: ${color};
      border: 1px solid ${color}40;
      letter-spacing: 1px;
      text-transform: uppercase;
      margin-bottom: 15px;
    }

    .part-of-speech {
      font-size: 1.1rem;
      color: var(--text-muted);
      margin-bottom: 8px;
    }

    .word-display {
      font-family: var(--font-display);
      font-size: 4.8rem;
      font-weight: 900;
      line-height: 1.1;
      color: #fff;
      text-shadow: 0 10px 40px ${color}50;
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 15px;
    }

    .speak-btn {
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.1);
      color: #fff;
      font-size: 1.2rem;
      width: 46px;
      height: 46px;
      border-radius: 50%;
      cursor: pointer;
      box-shadow: var(--shadow-md);
      transition: transform 0.2s, background 0.2s;
    }

    .speak-btn:hover {
      transform: scale(1.1);
      background: rgba(255,255,255,0.15);
    }

    h1 {
      font-family: var(--font-display);
      font-size: 2.2rem;
      font-weight: 800;
      margin-top: 0;
      margin-bottom: 20px;
      color: ${color};
    }

    .nuance-box {
      font-size: 1.05rem;
      color: var(--text-secondary);
      background: rgba(0, 0, 0, 0.2);
      padding: 24px;
      border-radius: var(--radius-md);
      border: 1px solid rgba(255,255,255,0.05);
      text-align: left;
      line-height: 1.7;
    }

    .section-title {
      font-family: var(--font-display);
      font-size: 1.5rem;
      font-weight: 800;
      margin-top: 40px;
      margin-bottom: 16px;
      border-bottom: 3px solid ${color};
      display: inline-block;
      padding-bottom: 6px;
    }

    .example-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-md);
      padding: 28px;
      box-shadow: var(--shadow-md);
    }

    .example-ja {
      font-size: 1.35rem;
      font-weight: 800;
      margin: 0 0 10px 0;
      color: #fff;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .example-en {
      font-size: 1.1rem;
      color: var(--text-secondary);
      margin: 0;
    }

    .quiz-container {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 30px;
      margin-top: 30px;
      box-shadow: var(--shadow-lg);
    }

    .quiz-question {
      font-size: 1.25rem;
      font-weight: 700;
      margin-bottom: 20px;
    }

    .choices-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 12px;
    }

    @media (min-width: 600px) {
      .choices-grid {
        grid-template-columns: 1fr 1fr;
      }
    }

    .choice-btn {
      background: var(--panel-bg);
      border: 1px solid var(--card-border);
      padding: 16px 20px;
      border-radius: var(--radius-md);
      font-size: 1.05rem;
      font-weight: 600;
      color: var(--text-primary);
      cursor: pointer;
      transition: all 0.2s;
      text-align: left;
    }

    .choice-btn:hover {
      background: var(--primary);
      color: white;
      transform: translateY(-2px);
    }

    .choice-btn.correct-choice {
      background: var(--success) !important;
      color: white !important;
      border-color: var(--success) !important;
    }

    .choice-btn.incorrect-choice {
      background: var(--danger) !important;
      color: white !important;
      border-color: var(--danger) !important;
    }

    .explanation-box {
      margin-top: 20px;
      padding: 20px;
      border-radius: var(--radius-md);
      background: rgba(16, 185, 129, 0.08);
      border: 1px solid rgba(16, 185, 129, 0.2);
      display: none;
    }

    .explanation-title {
      font-weight: 800;
      color: var(--success);
      margin-bottom: 8px;
    }

    .cta-card {
      background: linear-gradient(135deg, ${color}18, rgba(20,23,37,0.7));
      border: 1px solid ${color}35;
      border-radius: var(--radius-lg);
      padding: 45px 30px;
      text-align: center;
      margin-top: 60px;
      box-shadow: var(--shadow-lg);
    }

    .cta-btn {
      background: ${color};
      color: white;
      border: none;
      padding: 16px 36px;
      font-size: 1.2rem;
      font-weight: 700;
      border-radius: 30px;
      cursor: pointer;
      box-shadow: 0 10px 20px ${color}40;
      transition: transform 0.2s, box-shadow 0.2s;
      margin-top: 20px;
    }

    .cta-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 24px ${color}60;
    }
  </style>
</head>
<body>

  <header>
    <div style="font-size: 1.4rem; font-weight: 900; letter-spacing: -1px; cursor: pointer;" onclick="window.location.href='/'">
      🦅 Project Eagle
    </div>
    <button onclick="window.location.href='https://soya-eagle-online.com/app'" style="background: var(--primary); color: white; border: none; padding: 8px 20px; border-radius: 20px; font-weight: bold; cursor: pointer;">
      ${isEn ? 'Start Free' : '無料で始める'}
    </button>
  </header>

  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="https://soya-eagle-online.com/guide/eiken">${isEn ? 'Eiken Guide' : '英検 ガイド'}</a> &gt; 
      <span>${isEn ? 'Vocabulary' : '単語解説'}</span> &gt; 
      <span>${word}</span>
    </nav>

    <main>
      <div class="hero">
        <div class="level-badge">${levelText}</div>
        <div class="part-of-speech">${partOfSpeech || ''}</div>
        <div class="word-display">
          <span>${word || ''}</span>
          <button class="speak-btn" onclick="speakText('${(word || '').replace(/'/g, "\\'")}', 'en-US')" aria-label="Play Pronunciation">🔊</button>
        </div>
        <h1>${meaning || ''}</h1>
        <div class="nuance-box">
          <strong>${isEn ? '💡 Usage & Nuance:' : '💡 ニュアンス・使い方：'}</strong>
          ${nuance || ''}
        </div>
      </div>

      <section>
        <h2 class="section-title">${isEn ? '📝 Practical Examples' : '📝 実践例文 (Examples)'}</h2>
        <div class="example-card">
          <div class="example-ja">
            <span>${exampleEn || ''}</span>
            <button class="speak-btn" style="font-size:1.1rem; padding:6px 10px;" onclick="speakText('${(exampleEn || '').replace(/'/g, "\\'")}', 'en-US')">🔊</button>
          </div>
          <div class="example-en">
            <span>${exampleJa || ''}</span>
          </div>
        </div>
      </section>

      <!-- Quiz Section -->
      ${demoQuestions && demoQuestions.length > 0 ? `
      <section style="margin-top: 50px;">
        <h2 id="quiz-heading" style="text-align: center; font-size: 2rem; font-weight: 900; margin-bottom: 8px; font-family: var(--font-display);">
          ${isEn ? 'Practice Quiz' : '確認クイズ (Practice)'}
        </h2>
        <p style="text-align: center; color: var(--text-secondary); margin-bottom: 30px;">
          ${isEn ? `Verify your vocabulary strength for "${word}"` : `本番形式の問題で「${word}」の定着度を確認しよう`}
        </p>

        <div class="quiz-container">
          <div class="quiz-question" id="q-text">${demoQuestions[0].question || demoQuestions[0].english || ''}</div>
          <div class="choices-grid" id="q-choices">
            ${(demoQuestions[0].choices || demoQuestions[0].options || []).map(c => `
              <button class="choice-btn" onclick="checkAnswer(this, '${(c || '').replace(/'/g, "\\'")}')">${c || ''}</button>
            `).join('')}
          </div>
          <div class="explanation-box" id="q-explanation">
            <div class="explanation-title">🎉 正解 / Correct!</div>
            <div style="color: var(--text-secondary); line-height: 1.6;">
              <strong>解説:</strong> <span id="exp-ja">${demoQuestions[0].explanation.ja}</span><br/>
              <strong>English:</strong> <span id="exp-en">${demoQuestions[0].explanation.en}</span>
            </div>
          </div>
        </div>
      </section>
      ` : ''}

      <!-- CTA -->
      <section class="cta-card">
        <div style="font-size: 3rem; margin-bottom: 16px;">🦅</div>
        <h2 style="font-size: 1.6rem; font-weight: 800; margin-top: 0; margin-bottom: 16px;">
          ${isEn ? 'Want to pass the Eiken exam?' : '英検に確実に合格したいですか？'}
        </h2>
        <p style="color: var(--text-secondary); font-size: 1.05rem; margin-bottom: 24px; max-width: 600px; margin-left: auto; margin-right: auto;">
          ${isEn 
            ? 'Project Eagle analyzes your skill weaknesses automatically using AI. Practice thousands of Eiken mock questions completely for free!'
            : 'Project Eagleでは、最新のAIがあなたの弱点を自動分析。英検対策の単語・長文読解問題が完全無料でいつでも学習できます。'}
        </p>
        <button class="cta-btn" onclick="window.location.href='https://soya-eagle-online.com/app?vocab_ref=${encodeURIComponent(word)}&ref_level=${encodeURIComponent(level)}&ref_type=eiken'">
          ${isEn ? 'Start Free Prep Now ➔' : '今すぐ無料で始める ➔'}
        </button>
      </section>

      <!-- Cross-study horizontal links injection -->
      ${getCrossLinksHtml('eiken', level, isEn, word, color)}

    </main>

    <footer style="text-align: center; margin-top: 80px; padding-top: 20px; border-top: 1px solid var(--card-border); color: var(--text-muted); font-size: 0.85rem;">
      © ${new Date().getFullYear()} Project Eagle. All rights reserved.
    </footer>
  </div>

  <script>
    function speakText(text, lang) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        utterance.pitch = 1.1;
        utterance.rate = 0.95;
        window.speechSynthesis.speak(utterance);
      }
    }

    // Client-Side Quiz Logic
    const questions = ${quizJson};
    const correctAnswers = ${JSON.stringify((demoQuestions || []).map(q => q.correct || q.answers[0]))};
    
    function checkAnswer(btn, selectedChoice) {
      if (correctAnswers.length === 0) return;
      const correct = correctAnswers[0];
      const buttons = document.querySelectorAll('.choice-btn');
      
      buttons.forEach(b => b.disabled = true);
      
      if (selectedChoice === correct) {
        btn.classList.add('correct-choice');
        speakText('Correct!', 'en-US');
      } else {
        btn.classList.add('incorrect-choice');
        buttons.forEach(b => {
          if (b.innerText === correct) b.classList.add('correct-choice');
        });
        speakText('Incorrect!', 'en-US');
      }
      
      document.getElementById('q-explanation').style.display = 'block';
    }
  </script>
</body>
</html>`;
}

// ==========================================
// 3. TOEIC HTML Generator
// ==========================================
function generateToeicHtml(vocab, isEn, key) {
  const { word, partOfSpeech, meaning, level, nuance, synonyms = [], exampleEn, exampleJa, demoQuestions, color = '#f39c12' } = vocab;
  const wordKey = (key || word).toLowerCase();
  const canonicalUrl = `https://soya-eagle-online.com/guide/toeic/vocab/${encodeURIComponent(wordKey)}${isEn ? '-en' : ''}`;
  const alternateUrl = `https://soya-eagle-online.com/guide/toeic/vocab/${encodeURIComponent(wordKey)}${isEn ? '' : '-en'}`;
  
  const title = isEn 
    ? `TOEIC Vocabulary: ${word} (${meaning}) | Business English & Synonyms`
    : `TOEIC 重要単語解説: ${word} (${meaning}) | 言い換え・ビジネス例文・クイズ`;
  
  const desc = isEn
    ? `Learn the TOEIC meaning of "${word}" (${partOfSpeech}: ${meaning}). Synonyms, business examples, and interactive Part 5 practice quiz included.`
    : `TOEIC頻出単語「${word}」（品詞：${partOfSpeech}、意味：${meaning}）の重要解説。言い換え（類義語）、ビジネス例文、Part5対策無料クイズを完備！`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": isEn ? `What does the TOEIC word "${word}" mean?` : `TOEIC重要単語「${word}」の意味は何ですか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `The TOEIC word "${word}" (${partOfSpeech}) means "${meaning}" in Japanese, widely used in business contexts.`
            : `「${word}」（品詞：${partOfSpeech}）の意味は「${meaning}」です。ビジネスシーンやTOEICテストで極めて頻出する単語です。`
        }
      },
      {
        "@type": "Question",
        "name": isEn ? `Can you give a business example for "${word}"?` : `「${word}」を使ったビジネス例文はありますか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `Yes, a typical business example is: "${exampleEn}" which translates to "${exampleJa}".`
            : `はい、ビジネスでの典型的な用例として「${exampleEn}」（日本語訳：${exampleJa}）があります。`
        }
      }
    ]
  };

  const resourceSchema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": `TOEIC Vocabulary: ${word}`,
    "description": desc,
    "educationalLevel": level,
    "inLanguage": ["ja", "en"],
    "teaches": "TOEIC English Vocabulary",
    "provider": {
      "@type": "Organization",
      "name": "Project Eagle",
      "sameAs": "https://soya-eagle-online.com"
    },
    "url": canonicalUrl
  };

  let quizSchema = '';
  if (demoQuestions && demoQuestions.length > 0) {
    const questions = demoQuestions.map((q, idx) => ({
      "@type": "Question",
      "name": `Practice Question ${idx + 1}`,
      "eduQuestionType": "Multiple choice",
      "text": q.question || q.english || '',
      "suggestedAnswer": (q.options || q.choices || []).map(c => ({
        "@type": "Answer",
        "text": c,
        "value": c === (q.correct || q.answers[0])
      }))
    }));
    quizSchema = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Quiz",
      "name": `${word} Quiz`,
      "hasPart": questions
    }, null, 2);
  }

  const quizJson = JSON.stringify(demoQuestions || []);

  return `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'ja'}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="${isEn ? 'ja' : 'en'}" href="${alternateUrl}">
  <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/toeic/vocab/${encodeURIComponent(wordKey)}">
  
  <!-- Preconnect and Preload Assets for Millisecond-level Speed -->
  <link rel="preconnect" href="https://soya-eagle-online.com">
  <link rel="modulepreload" href="/src/main.jsx">
  
  <!-- Open Graph -->
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="https://soya-eagle-online.com/logo512.png">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ja_JP'}">
  <meta name="twitter:card" content="summary_large_image">

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">

  <!-- Schemas -->
  <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>
  <script type="application/ld+json">${JSON.stringify(resourceSchema)}</script>
  ${quizSchema ? `<script type="application/ld+json">${quizSchema}</script>` : ''}

  <style>
    ${COMMON_CSS_VARS}

    body {
      background: var(--bg-gradient);
      background-attachment: fixed;
      color: var(--text-primary);
      margin: 0;
      font-family: var(--font-body);
      line-height: 1.6;
      position: relative;
    }

    body::before {
      content: '';
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: var(--bg-mesh);
      pointer-events: none;
      z-index: 0;
    }

    header {
      padding: 16px 30px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid var(--card-border);
      background: var(--panel-bg);
      backdrop-filter: blur(10px);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 40px 20px 80px;
      position: relative;
      z-index: 1;
    }

    .breadcrumb {
      color: var(--text-muted);
      font-size: 0.9rem;
      margin-bottom: 24px;
    }

    .breadcrumb a {
      color: var(--text-secondary);
      text-decoration: underline;
    }

    .hero {
      text-align: center;
      margin-bottom: 50px;
    }

    .level-badge {
      display: inline-block;
      padding: 6px 16px;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 900;
      background: ${color}20;
      color: ${color};
      border: 1px solid ${color}40;
      letter-spacing: 1px;
      text-transform: uppercase;
      margin-bottom: 15px;
    }

    .part-of-speech {
      font-size: 1.1rem;
      color: var(--text-muted);
      margin-bottom: 8px;
    }

    .word-display {
      font-family: var(--font-display);
      font-size: 5rem;
      font-weight: 900;
      line-height: 1.1;
      color: #fff;
      text-shadow: 0 10px 40px ${color}50;
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 15px;
    }

    .speak-btn {
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.1);
      color: #fff;
      font-size: 1.2rem;
      width: 46px;
      height: 46px;
      border-radius: 50%;
      cursor: pointer;
      box-shadow: var(--shadow-md);
      transition: transform 0.2s, background 0.2s;
    }

    .speak-btn:hover {
      transform: scale(1.1);
      background: rgba(255,255,255,0.15);
    }

    h1 {
      font-family: var(--font-display);
      font-size: 2.2rem;
      font-weight: 800;
      margin-top: 0;
      margin-bottom: 20px;
      color: ${color};
    }

    .nuance-box {
      font-size: 1.05rem;
      color: var(--text-secondary);
      background: rgba(0, 0, 0, 0.2);
      padding: 24px;
      border-radius: var(--radius-md);
      border: 1px solid rgba(255,255,255,0.05);
      text-align: left;
      line-height: 1.7;
    }

    .section-title {
      font-family: var(--font-display);
      font-size: 1.5rem;
      font-weight: 800;
      margin-top: 40px;
      margin-bottom: 16px;
      border-bottom: 3px solid ${color};
      display: inline-block;
      padding-bottom: 6px;
    }

    .synonyms-container {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 30px;
    }

    .synonym-tag {
      background: rgba(255,255,255,0.03);
      border: 1.5px solid ${color}35;
      color: ${color};
      padding: 8px 20px;
      border-radius: 24px;
      font-weight: 900;
      font-size: 1.1rem;
      transition: all 0.2s ease;
    }

    .synonym-tag:hover {
      transform: translateY(-2px);
      background: rgba(255,255,255,0.06);
      border-color: ${color};
    }

    .example-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-md);
      padding: 28px;
      box-shadow: var(--shadow-md);
    }

    .example-ja {
      font-size: 1.25rem;
      font-weight: 700;
      margin: 0 0 16px 0;
      color: #fff;
      border-bottom: 1px dashed rgba(255,255,255,0.06);
      padding-bottom: 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .example-en {
      font-size: 1.05rem;
      color: var(--text-secondary);
      margin: 0;
    }

    .quiz-container {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 30px;
      margin-top: 30px;
      box-shadow: var(--shadow-lg);
    }

    .quiz-question {
      font-size: 1.25rem;
      font-weight: 700;
      margin-bottom: 20px;
    }

    .choices-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 12px;
    }

    @media (min-width: 600px) {
      .choices-grid {
        grid-template-columns: 1fr 1fr;
      }
    }

    .choice-btn {
      background: var(--panel-bg);
      border: 1px solid var(--card-border);
      padding: 16px 20px;
      border-radius: var(--radius-md);
      font-size: 1.05rem;
      font-weight: 600;
      color: var(--text-primary);
      cursor: pointer;
      transition: all 0.2s;
      text-align: left;
    }

    .choice-btn:hover {
      background: var(--primary);
      color: white;
      transform: translateY(-2px);
    }

    .choice-btn.correct-choice {
      background: var(--success) !important;
      color: white !important;
      border-color: var(--success) !important;
    }

    .choice-btn.incorrect-choice {
      background: var(--danger) !important;
      color: white !important;
      border-color: var(--danger) !important;
    }

    .explanation-box {
      margin-top: 20px;
      padding: 20px;
      border-radius: var(--radius-md);
      background: rgba(16, 185, 129, 0.08);
      border: 1px solid rgba(16, 185, 129, 0.2);
      display: none;
    }

    .explanation-title {
      font-weight: 800;
      color: var(--success);
      margin-bottom: 8px;
    }

    .cta-card {
      background: linear-gradient(135deg, ${color}18, rgba(20,23,37,0.7));
      border: 1px solid ${color}35;
      border-radius: var(--radius-lg);
      padding: 45px 30px;
      text-align: center;
      margin-top: 60px;
      box-shadow: var(--shadow-lg);
    }

    .cta-btn {
      background: ${color};
      color: white;
      border: none;
      padding: 16px 36px;
      font-size: 1.2rem;
      font-weight: 700;
      border-radius: 30px;
      cursor: pointer;
      box-shadow: 0 10px 20px ${color}40;
      transition: transform 0.2s, box-shadow 0.2s;
      margin-top: 20px;
    }

    .cta-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 24px ${color}60;
    }
  </style>
</head>
<body>

  <header>
    <div style="font-size: 1.4rem; font-weight: 900; letter-spacing: -1px; cursor: pointer;" onclick="window.location.href='/'">
      🦅 Project Eagle
    </div>
    <button onclick="window.location.href='https://soya-eagle-online.com/app'" style="background: var(--primary); color: white; border: none; padding: 8px 20px; border-radius: 20px; font-weight: bold; cursor: pointer;">
      ${isEn ? 'Start Free' : '無料で始める'}
    </button>
  </header>

  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="https://soya-eagle-online.com/guide/toeic">${isEn ? 'TOEIC Guide' : 'TOEIC ガイド'}</a> &gt; 
      <span>${isEn ? 'Vocabulary' : '単語解説'}</span> &gt; 
      <span>${word}</span>
    </nav>

    <main>
      <div class="hero">
        <div class="level-badge">${level || 'TOEIC'}</div>
        <div class="part-of-speech">${partOfSpeech || ''}</div>
        <div class="word-display">
          <span>${word || ''}</span>
          <button class="speak-btn" onclick="speakText('${(word || '').replace(/'/g, "\\'")}', 'en-US')" aria-label="Play Pronunciation">🔊</button>
        </div>
        <h1>${meaning || ''}</h1>
        <div class="nuance-box">
          <strong>${isEn ? '💡 Usage & Nuance:' : '💡 TOEICでのポイント：'}</strong>
          ${nuance || ''}
        </div>
      </div>

      <!-- Synonyms Section -->
      ${synonyms && synonyms.length > 0 ? `
      <section>
        <h2 class="section-title">${isEn ? '🔄 Paraphrase & Synonyms' : '🔄 言い換え（類義語）'}</h2>
        <div class="synonyms-container">
          ${synonyms.map(syn => `
            <div class="synonym-tag">${syn || ''}</div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <section>
        <h2 class="section-title">${isEn ? '📝 Business Examples' : '📝 ビジネス例文 (Business Examples)'}</h2>
        <div class="example-card">
          <div class="example-ja">
            <span>${exampleEn || ''}</span>
            <button class="speak-btn" style="font-size:1.1rem; padding:6px 10px;" onclick="speakText('${(exampleEn || '').replace(/'/g, "\\'")}', 'en-US')">🔊</button>
          </div>
          <div class="example-en">
            <span>${exampleJa || ''}</span>
          </div>
        </div>
      </section>

      <!-- Quiz Section -->
      ${demoQuestions && demoQuestions.length > 0 ? `
      <section style="margin-top: 50px;">
        <h2 id="quiz-heading" style="text-align: center; font-size: 2rem; font-weight: 900; margin-bottom: 8px; font-family: var(--font-display);">
          ${isEn ? 'Part 5 Practice Quiz' : 'Part 5 挑戦クイズ (Practice)'}
        </h2>
        <p style="text-align: center; color: var(--text-secondary); margin-bottom: 30px;">
          ${isEn ? `Verify your vocabulary strength for "${word}"` : `本番形式の問題で「${word}」の定着度を確認しよう`}
        </p>

        <div class="quiz-container">
          <div class="quiz-question" id="q-text">${demoQuestions[0].question || demoQuestions[0].english || ''}</div>
          <div class="choices-grid" id="q-choices">
            ${(demoQuestions[0].choices || demoQuestions[0].options || []).map(c => `
              <button class="choice-btn" onclick="checkAnswer(this, '${(c || '').replace(/'/g, "\\'")}')">${c || ''}</button>
            `).join('')}
          </div>
          <div class="explanation-box" id="q-explanation">
            <div class="explanation-title">🎉 正解 / Correct!</div>
            <div style="color: var(--text-secondary); line-height: 1.6;">
              <strong>解説:</strong> <span id="exp-ja">${demoQuestions[0].explanation.ja}</span><br/>
              <strong>English:</strong> <span id="exp-en">${demoQuestions[0].explanation.en}</span>
            </div>
          </div>
        </div>
      </section>
      ` : ''}

      <!-- CTA -->
      <section class="cta-card">
        <div style="font-size: 3rem; margin-bottom: 16px;">🦅</div>
        <h2 style="font-size: 1.6rem; font-weight: 800; margin-top: 0; margin-bottom: 16px;">
          ${isEn ? 'Want to boost your TOEIC score?' : 'もっとTOEICスコアを上げたいですか？'}
        </h2>
        <p style="color: var(--text-secondary); font-size: 1.05rem; margin-bottom: 24px; max-width: 600px; margin-left: auto; margin-right: auto;">
          ${isEn 
            ? 'Project Eagle analyzes your skill weaknesses automatically using AI. Practice thousands of real Part 5 to 7 mock exams completely for free!'
            : 'Project Eagleでは、最新のAIがあなたのスコアを自動分析。Part 5〜7の膨大な実践問題と、大人気の「AI英会話ロールプレイ」が完全無料で使えます。'}
        </p>
        <button class="cta-btn" onclick="window.location.href='https://soya-eagle-online.com/app?vocab_ref=${encodeURIComponent(word)}&ref_level=${encodeURIComponent(level || 'TOEIC')}&ref_type=toeic'">
          ${isEn ? 'Start Free Score Boost Now ➔' : '今すぐ無料でスコアを上げる ➔'}
        </button>
      </section>

      <!-- Cross-study horizontal links injection -->
      ${getCrossLinksHtml('toeic', level, isEn, word, color)}

    </main>

    <footer style="text-align: center; margin-top: 80px; padding-top: 20px; border-top: 1px solid var(--card-border); color: var(--text-muted); font-size: 0.85rem;">
      © ${new Date().getFullYear()} Project Eagle. All rights reserved.
    </footer>
  </div>

  <script>
    function speakText(text, lang) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        utterance.pitch = 1.1;
        utterance.rate = 0.95;
        window.speechSynthesis.speak(utterance);
      }
    }

    // Client-Side Quiz Logic
    const questions = ${quizJson};
    const correctAnswers = ${JSON.stringify((demoQuestions || []).map(q => q.correct || q.answers[0]))};
    
    function checkAnswer(btn, selectedChoice) {
      if (correctAnswers.length === 0) return;
      const correct = correctAnswers[0];
      const buttons = document.querySelectorAll('.choice-btn');
      
      buttons.forEach(b => b.disabled = true);
      
      if (selectedChoice === correct) {
        btn.classList.add('correct-choice');
        speakText('Correct!', 'en-US');
      } else {
        btn.classList.add('incorrect-choice');
        buttons.forEach(b => {
          if (b.innerText === correct) b.classList.add('correct-choice');
        });
        speakText('Incorrect!', 'en-US');
      }
      
      document.getElementById('q-explanation').style.display = 'block';
    }
  </script>
</body>
</html>`;
}

// ==========================================
// 4. Loop Logic & Collision Handling
// ==========================================

// Loop order: High difficulty down to Low difficulty to ensure low difficulty takes precedence
const JLPT_SOURCES = [
  { level: 'N1', data: SEO_VOCAB_N1 },
  { level: 'N2', data: SEO_VOCAB_N2 },
  { level: 'N3', data: SEO_VOCAB_N3 },
  { level: 'N4', data: SEO_VOCAB_N4 },
  { level: 'N5', data: SEO_VOCAB_N5 }
];

const EIKEN_SOURCES = [
  { level: 'Pre1', data: SEO_VOCAB_EIKEN_PRE1 },
  { level: 'Grade2', data: SEO_VOCAB_EIKEN_GRADE2 },
  { level: 'Pre2', data: SEO_VOCAB_EIKEN_PRE2 },
  { level: 'Grade3', data: SEO_VOCAB_EIKEN_GRADE3 },
  { level: 'Grade4', data: SEO_VOCAB_EIKEN_GRADE4 },
  { level: 'Grade5', data: SEO_VOCAB_EIKEN_GRADE5 }
];

const TOEIC_SOURCES = [
  { level: 'Level900', data: SEO_VOCAB_TOEIC_LEVEL900 },
  { level: 'Level800', data: SEO_VOCAB_TOEIC_LEVEL800 },
  { level: 'Level700', data: SEO_VOCAB_TOEIC_LEVEL700 },
  { level: 'Level600', data: SEO_VOCAB_TOEIC_LEVEL600 },
  { level: 'Level500', data: SEO_VOCAB_TOEIC_LEVEL500 }
];

let totalCount = 0;

// Helper to write files flatly and safely
function generateFiles(sources, outputDir, generatorFunc) {
  let count = 0;
  // We process from highest index (hardest) down to 0 (easiest)
  for (const src of sources) {
    const entries = Object.entries(src.data);
    console.log(`Processing ${src.level} (${entries.length} entries)...`);
    for (const [key, vocab] of entries) {
      if (key.match(/^\d+$/) || !vocab || typeof vocab !== 'object' || !vocab.word) {
        continue;
      }
      try {
        const lowerKey = key.toLowerCase();
        const filenameJa = `${lowerKey}.html`;
        const filenameEn = `${lowerKey}-en.html`;
        
        // Ensure color and level fields exist
        if (!vocab.level) vocab.level = src.level;
        
        const htmlJa = generatorFunc(vocab, false, key);
        const htmlEn = generatorFunc(vocab, true, key);
        
        fs.writeFileSync(path.join(outputDir, filenameJa), htmlJa, 'utf-8');
        fs.writeFileSync(path.join(outputDir, filenameEn), htmlEn, 'utf-8');
        count += 2;
      } catch (error) {
        console.error(`❌ Failed to generate pages for ${key} in ${src.level}:`, error);
      }
    }
  }
  return count;
}

console.log('🚀 Initiating Complete Static SEO Page Generation...');

console.log('\n--- Generating JLPT SEO Pages ---');
const jlptCount = generateFiles(JLPT_SOURCES, OUTPUT_JLPT, generateJlptHtml);
console.log(`🎉 Finished JLPT! Created ${jlptCount} HTML files.`);

console.log('\n--- Generating EIKEN SEO Pages ---');
const eikenCount = generateFiles(EIKEN_SOURCES, OUTPUT_EIKEN, generateEikenHtml);
console.log(`🎉 Finished EIKEN! Created ${eikenCount} HTML files.`);

console.log('\n--- Generating TOEIC SEO Pages ---');
const toeicCount = generateFiles(TOEIC_SOURCES, OUTPUT_TOEIC, generateToeicHtml);
console.log(`🎉 Finished TOEIC! Created ${toeicCount} HTML files.`);

totalCount = jlptCount + eikenCount + toeicCount;
console.log(`\n🌟 ALL PAGES GENERATION COMPLETE! Total created HTML files: ${totalCount}`);
