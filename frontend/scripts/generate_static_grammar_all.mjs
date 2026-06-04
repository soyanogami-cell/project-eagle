import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Grammar Imports
import { n5_syntax } from '../src/data/questions_n5_syntax.js';
import { n5_particles } from '../src/data/questions_n5_particles.js';
import { n4_syntax } from '../src/data/questions_n4_syntax.js';
import { n4_particles } from '../src/data/questions_n4_particles.js';
import { n3_grammar_v1 } from '../src/data/questions_n3_grammar_v1.js';
import { n3_grammar_v2 } from '../src/data/questions_n3_grammar_v2.js';
import { n2_grammar_distinction_v2 } from '../src/data/questions_n2_grammar_distinction_v2.js';
import { n1_grammar_dist_v2 } from '../src/data/questions_n1_grammar_dist_v2.js';

// SEO Master Lists for Cross-Linking
import { JLPT_WORDS, KANJI_LIST, QUIZ_LIST } from '../src/data/seoMasterList.js';

function getCrossLinksHtml(level, isEn, currentItemBase, themeColor) {
  const cleanLevel = level ? level.toLowerCase().replace(/grade|pre/g, '') : 'n5';
  const levelKey = cleanLevel === 'n1' ? 'n1' : cleanLevel === 'n2' ? 'n2' : cleanLevel === 'n3' ? 'n3' : cleanLevel === 'n4' ? 'n4' : 'n5';

  const vocabList = JLPT_WORDS[levelKey] || JLPT_WORDS.n5;
  const kanjiList = KANJI_LIST[levelKey] || KANJI_LIST.n5;
  const quizList = QUIZ_LIST[levelKey] || QUIZ_LIST.n5;

  const links = [];

  // Pick 1 Vocab
  const vocabs = vocabList.filter(v => v !== currentItemBase);
  if (vocabs.length > 0) {
    const v = vocabs[Math.floor(Math.random() * vocabs.length)];
    const enc = encodeURIComponent(v.toLowerCase());
    links.push({
      title: v,
      path: `/guide/jlpt/vocab/${enc}`,
      subtitle: isEn ? "Vocab Lesson" : "重要単語"
    });
  }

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

  if (links.length === 0) return '';

  const sectionTitle = isEn ? 'Recommended Cross-Study' : 'おすすめの関連学習群（横断SEOリンク）';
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

// Base styling variables matching vocab & kanji style
const COMMON_CSS_VARS = `
    :root {
      --bg-gradient: linear-gradient(135deg, #0f1019 0%, #151725 50%, #1a1d30 100%);
      --bg-mesh: radial-gradient(ellipse at 20% 50%, rgba(100, 108, 255, 0.08) 0%, transparent 50%),
                 radial-gradient(ellipse at 80% 20%, rgba(255, 154, 139, 0.04) 0%, transparent 50%);
      --panel-bg: rgba(30, 33, 50, 0.85);
      --card-bg: rgba(35, 38, 58, 0.7);
      --card-border: rgba(255, 255, 255, 0.06);
      --text-primary: #e8eaf0;
      --text-secondary: #9098b1;
      --text-muted: #5c6178;
      --primary: #646cff;
      --success: #10b981;
      --danger: #ef4444;
      --radius-md: 14px;
      --radius-lg: 20px;
      --shadow-md: 0 4px 16px rgba(0, 0, 0, 0.15);
      --shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.25);
      --font-display: 'Outfit', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      --font-body: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }
`;

export const slugifyGrammar = (str) => {
  if (str === undefined || str === null) return '';
  const stringified = typeof str === 'string' ? str : String(str);
  return stringified.replace(/〜/g, '').replace(/\//g, '-').replace(/（/g, '').replace(/）/g, '').replace(/\(/g, '').replace(/\)/g, '').trim();
};

function generateGrammarHtml(grammarData, isEn, grammarId, level) {
  const rawBase = grammarData.baseGrammar || grammarData.correct || (grammarData.answers && grammarData.answers[0]) || '';
  const baseGrammar = rawBase;
  const wordKey = grammarId.toLowerCase();
  const upperLevel = level.toUpperCase();
  
  // Decide theme color
  const color = level === 'n1' ? '#e74c3c' : (level === 'n2' ? '#e67e22' : (level === 'n3' ? '#f1c40f' : (level === 'n4' ? '#2ecc71' : '#3498db')));

  const canonicalUrl = `https://soya-eagle-online.com/guide/grammar/${level}/${wordKey}${isEn ? '-en' : ''}`;
  const alternateUrl = `https://soya-eagle-online.com/guide/grammar/${level}/${wordKey}${isEn ? '' : '-en'}`;

  const title = isEn
    ? `JLPT ${upperLevel} Grammar: ${baseGrammar} | Meaning & Quiz`
    : `JLPT ${upperLevel} 文法解説: ${baseGrammar} | 意味・クイズ`;

  const desc = isEn
    ? `Learn the Japanese JLPT ${upperLevel} grammar pattern "${baseGrammar}". Detailed explanation, example sentences, and a free interactive practice quiz.`
    : `日本語のJLPT ${upperLevel}文法項目「${baseGrammar}」の解説。詳しい意味、細かいニュアンス、例文、練習問題クイズを完備！`;

  // Schemas
  const resourceSchema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": title,
    "description": desc,
    "educationalLevel": upperLevel,
    "inLanguage": ["ja", "en"],
    "educationalAlignment": {
      "@type": "AlignmentObject",
      "alignmentType": "educationalLevel",
      "educationalFramework": "JLPT",
      "targetName": upperLevel
    },
    "teaches": "Japanese Grammar",
    "provider": {
      "@type": "Organization",
      "name": "Project Eagle",
      "sameAs": "https://soya-eagle-online.com"
    },
    "url": canonicalUrl
  };

  const breadcrumbSchema = {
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
        "name": isEn ? `JLPT ${upperLevel} Grammar` : `JLPT ${upperLevel} 文法`,
        "item": `https://soya-eagle-online.com/guide/jlpt${isEn ? '-en' : ''}`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": baseGrammar,
        "item": canonicalUrl
      }
    ]
  };

  const explanationJa = grammarData.explanation?.ja || '';
  const explanationEn = grammarData.explanation?.en || '';

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": isEn 
          ? `What does the JLPT grammar pattern "${baseGrammar}" mean?`
          : `JLPT文法「${baseGrammar}」の意味は何ですか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `The grammar pattern "${baseGrammar}" means "${grammarData.english}" in English. It is a vital syntax point for the JLPT ${upperLevel} level.`
            : `「${baseGrammar}」の意味は「${grammarData.english}」です。JLPT（日本語能力試験）の${upperLevel}レベルで出題される重要文法パターンです。`
        }
      }
    ]
  };

  const quizQuestionText = grammarData.japanese || grammarData.display || '';
  const quizChoices = grammarData.choices || grammarData.options || [];
  const quizAnswers = grammarData.answers || [grammarData.correct];
  const correctAnswer = String(quizAnswers[0] || grammarData.correct || '');

  let quizSchema = '';
  if (quizChoices.length > 0) {
    const quizObj = {
      "@context": "https://schema.org",
      "@type": "Quiz",
      "name": isEn ? `${baseGrammar} Grammar Quiz` : `${baseGrammar} の文法クイズ`,
      "about": {
        "@type": "Thing",
        "name": baseGrammar
      },
      "hasPart": [
        {
          "@type": "Question",
          "name": "Practice Question 1",
          "eduQuestionType": "Multiple choice",
          "text": quizQuestionText,
          "suggestedAnswer": quizChoices.map(c => ({
            "@type": "Answer",
            "text": c,
            "value": c === correctAnswer
          }))
        }
      ]
    };
    quizSchema = JSON.stringify(quizObj, null, 2);
  }

  // Nuance & distractors
  let extraExplanation = '';
  if (grammarData.distractors) {
    let nuances = [];
    for (const [choice, dist] of Object.entries(grammarData.distractors)) {
      if (dist.nuanceExplanation) {
        nuances.push(`❌ ${choice}: ${dist.nuanceExplanation.replace('💡', '')}`);
      }
    }
    if (nuances.length > 0) {
      extraExplanation = "\\n\\nCommon Mistakes:\\n" + nuances.join('\\n');
    }
  }

  const clientExplanationJa = (explanationJa + extraExplanation).replace(/"/g, '\\"').replace(/\n/g, '\\n');
  const clientExplanationEn = (explanationEn + extraExplanation).replace(/"/g, '\\"').replace(/\n/g, '\\n');

  // Parse example (replace blank with correct answer if N5/N4/N3 blanks exist)
  let parsedExample = quizQuestionText;
  if (parsedExample.includes('（　　　）')) {
    parsedExample = parsedExample.replace('（　　　）', `「${correctAnswer}」`);
  } else if (parsedExample.includes('＿＿')) {
    // For structure display with multiple blanks, we can show hiragana if available
    parsedExample = grammarData.hiragana || parsedExample;
  }

  return `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'ja'}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="${isEn ? 'ja' : 'en'}" href="${alternateUrl}">
  <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/grammar/${level}/${wordKey}">
  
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
  <script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>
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
      font-weight: bold;
    }

    .breadcrumb a {
      color: var(--text-secondary);
      text-decoration: underline;
    }

    .hero {
      text-align: center;
      margin-bottom: 50px;
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 40px 30px;
      box-shadow: var(--shadow-lg);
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

    .word-display {
      font-family: var(--font-display);
      font-size: 3.8rem;
      font-weight: 900;
      line-height: 1.1;
      color: #fff;
      text-shadow: 0 0 40px ${color}50;
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 15px;
      flex-wrap: wrap;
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
      font-weight: 900;
      margin-top: 0;
      margin-bottom: 25px;
      color: ${color};
    }

    .section-title {
      font-family: var(--font-display);
      font-size: 1.5rem;
      font-weight: 800;
      margin-top: 40px;
      margin-bottom: 20px;
      border-bottom: 3px solid ${color};
      display: inline-block;
      padding-bottom: 6px;
    }

    .explanation-card {
      background: rgba(255,255,255,0.02);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 28px;
      margin-bottom: 30px;
      line-height: 1.8;
      font-size: 1.05rem;
    }

    .explanation-label {
      font-size: 0.85rem;
      color: ${color};
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 10px;
      font-weight: 700;
    }

    .example-box {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 30px;
      margin-bottom: 40px;
      box-shadow: var(--shadow-md);
    }

    .example-jp {
      font-size: 1.45rem;
      font-weight: 800;
      margin: 0 0 15px 0;
      line-height: 1.5;
      color: #fff;
    }

    .example-en {
      font-size: 1.1rem;
      color: var(--text-secondary);
      margin: 0;
      line-height: 1.6;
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
      <a href="https://soya-eagle-online.com/guide/jlpt">${isEn ? 'JLPT Guide' : 'JLPT ガイド'}</a> &gt; 
      <span>${isEn ? `JLPT ${upperLevel} Grammar` : `JLPT ${upperLevel} 文法`}</span> &gt; 
      <span>${baseGrammar}</span>
    </nav>

    <main>
      <div class="hero">
        <div class="level-badge">JLPT ${upperLevel}</div>
        
        <div class="word-display">
          <span>${baseGrammar}</span>
          <button class="speak-btn" onclick="speakText('${baseGrammar}', 'ja-JP')" aria-label="Play Pronunciation">🔊</button>
        </div>
        
        <h1>${grammarData.english}</h1>
      </div>

      <!-- Explanation Section -->
      ${grammarData.explanation ? `
      <section style="margin-bottom: 40px;">
        <h2 class="section-title">📖 ${isEn ? 'Explanation & Nuance' : '解説とニュアンス'}</h2>
        <div class="explanation-card">
          <div class="explanation-label">${isEn ? 'ENGLISH EXPLANATION' : '英語の解説'}</div>
          <p style="margin: 0 0 20px 0; color: var(--text-secondary);">${explanationEn || 'No English explanation available.'}</p>
          
          ${explanationJa ? `
          <div class="explanation-label" style="border-top: 1px dashed rgba(255,255,255,0.08); paddingTop: 20px; margin-top: 20px;">
            ${isEn ? 'JAPANESE EXPLANATION' : '日本語の解説'}
          </div>
          <p style="margin: 0; color: var(--text-muted); font-size: 0.95rem;">${explanationJa}</p>
          ` : ''}
        </div>
      </section>
      ` : ''}

      <!-- Example Section -->
      ${parsedExample ? `
      <section style="margin-bottom: 40px;">
        <h2 class="section-title">📝 ${isEn ? 'Example Sentence' : '実践例文'}</h2>
        <div class="example-box">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 15px;">
            <p class="example-jp">${parsedExample}</p>
            <button class="speak-btn" style="width: 38px; height: 38px; font-size: 1rem; flex-shrink: 0;" onclick="speakText('${parsedExample.replace(/'/g, "\\'")}', 'ja-JP')">🔊</button>
          </div>
          <p class="example-en">${grammarData.english}</p>
        </div>
      </section>
      ` : ''}

      <!-- Quiz Section -->
      ${quizChoices.length > 0 ? `
      <section style="margin-top: 50px;">
        <h2 style="text-align: center; font-size: 2rem; font-weight: 900; margin-bottom: 8px; font-family: var(--font-display);">
          ${isEn ? 'Practice Quiz' : '理解度テスト'}
        </h2>
        <p style="text-align: center; color: var(--text-secondary); margin-bottom: 30px;">
          ${isEn ? `Verify your grammar strength for "${baseGrammar}"` : `本番レベルの問題で「${baseGrammar}」の定着度を確認しよう`}
        </p>

        <div class="quiz-container">
          <div class="quiz-question">${quizQuestionText}</div>
          <div class="choices-grid">
            ${quizChoices.map(c => `
              <button class="choice-btn" onclick="checkAnswer(this, '${c.replace(/'/g, "\\'")}')">${c}</button>
            `).join('')}
          </div>
          <div class="explanation-box" id="q-explanation">
            <div class="explanation-title">🎉 正解 / Correct!</div>
            <div style="color: var(--text-secondary); line-height: 1.6;">
              <strong>解説 (JP):</strong> <span id="exp-ja">${clientExplanationJa || 'なし'}</span><br/>
              <strong>Explanation (EN):</strong> <span id="exp-en">${clientExplanationEn || 'N/A'}</span>
            </div>
          </div>
        </div>
      </section>
      ` : ''}

      <!-- CTA Card -->
      <section class="cta-card">
        <div style="font-size: 3rem; margin-bottom: 16px;">🦅</div>
        <h2 style="font-size: 1.6rem; font-weight: 800; margin-top: 0; margin-bottom: 16px;">
          ${isEn ? `Want to master all JLPT ${upperLevel} Grammar?` : `もっと多くの JLPT ${upperLevel} 文法をマスターしたいですか？`}
        </h2>
        <p style="color: var(--text-secondary); font-size: 1.05rem; margin-bottom: 24px; max-width: 600px; margin-left: auto; margin-right: auto; line-height:1.7;">
          ${isEn 
            ? `Project Eagle offers thousands of gamified, AI-powered JLPT practice problems completely for free. Master Grammar, Kanji, and listening with adaptive spacing!`
            : `Project Eagleでは、最新のAIを搭載した1万問以上の文法・漢字・語彙クイズが完全無料で使い放題。あなたの苦手な弱点を分析し、最短で合格へ伴走します。`}
        </p>
        <button class="cta-btn" onclick="window.location.href='https://soya-eagle-online.com/app?vocab_ref=${encodeURIComponent(baseGrammar)}&ref_level=${encodeURIComponent(level)}&ref_type=grammar'">
          ${isEn ? 'Start Free Practice Now ➔' : '今すぐ無料で始める ➔'}
        </button>
      </section>

      <!-- Cross-study horizontal links injection -->
      ${getCrossLinksHtml(level, isEn, baseGrammar, color)}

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
    const correct = '${correctAnswer.replace(/'/g, "\\'")}';
    
    function checkAnswer(btn, selectedChoice) {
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

const GRAMMAR_SOURCES = [
  { level: 'n5', data: [...n5_syntax, ...n5_particles] },
  { level: 'n4', data: [...n4_syntax, ...n4_particles] },
  { level: 'n3', data: [...n3_grammar_v1, ...n3_grammar_v2] },
  { level: 'n2', data: n2_grammar_distinction_v2 },
  { level: 'n1', data: n1_grammar_dist_v2 }
];

console.log('🚀 Initiating Complete Pre-rendered Grammar SEO Page Generation (N5-N1)...');

let grandTotalCount = 0;
const uniqueKeysGlobal = new Set();

for (const src of GRAMMAR_SOURCES) {
  const OUTPUT_DIR = path.join(PUBLIC_DIR, `guide/grammar/${src.level}`);
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  let levelCount = 0;
  console.log(`Processing ${src.level.toUpperCase()} Grammar (${src.data.length} items)...`);

  for (const item of src.data) {
    if (!item || !item.id || (!item.baseGrammar && !item.correct && !(item.answers && item.answers[0]))) {
      continue;
    }

    try {
      const rawBase = item.baseGrammar || item.correct || item.answers[0];
      const grammarId = slugifyGrammar(rawBase);
      if (!grammarId) continue;

      const lowerKey = grammarId.toLowerCase();
      const uniqueGlobalKey = `${src.level}:${lowerKey}`;

      // Avoid absolute duplicates within the same level
      if (uniqueKeysGlobal.has(uniqueGlobalKey)) {
        continue;
      }
      uniqueKeysGlobal.add(uniqueGlobalKey);

      const filenameJa = `${lowerKey}.html`;
      const filenameEn = `${lowerKey}-en.html`;

      const htmlJa = generateGrammarHtml(item, false, grammarId, src.level);
      const htmlEn = generateGrammarHtml(item, true, grammarId, src.level);

      fs.writeFileSync(path.join(OUTPUT_DIR, filenameJa), htmlJa, 'utf-8');
      fs.writeFileSync(path.join(OUTPUT_DIR, filenameEn), htmlEn, 'utf-8');
      
      levelCount += 2;
    } catch (error) {
      console.error(`❌ Failed to generate grammar pages for ${item.id} in ${src.level.toUpperCase()}:`, error);
    }
  }

  console.log(`🎉 Finished ${src.level.toUpperCase()}! Created ${levelCount} HTML files.`);
  grandTotalCount += levelCount;
}

console.log(`\n🌟 ALL GRAMMAR SEO PAGES GENERATION COMPLETE! Total created HTML files: ${grandTotalCount}`);
