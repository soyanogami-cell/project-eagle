import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Kanji Imports
import { SEO_KANJI_N5 } from '../src/data/seo_kanji_n5.js';
import { SEO_KANJI_N4 } from '../src/data/seo_kanji_n4.js';
import { SEO_KANJI_N3 } from '../src/data/seo_kanji_n3.js';
import { SEO_KANJI_N2 } from '../src/data/seo_kanji_n2.js';
import { SEO_KANJI_N1 } from '../src/data/seo_kanji_n1.js';

// SEO Master Lists for Cross-Linking
import { JLPT_WORDS, GRAMMAR_LIST, QUIZ_LIST } from '../src/data/seoMasterList.js';

const slugifyGrammar = (str) => {
  if (str === undefined || str === null) return '';
  const stringified = typeof str === 'string' ? str : String(str);
  return stringified.replace(/〜/g, '').replace(/\//g, '-').replace(/（/g, '').replace(/）/g, '').replace(/\(/g, '').replace(/\)/g, '').trim();
};

function getCrossLinksHtml(level, isEn, currentItemBase, themeColor) {
  const cleanLevel = level ? level.toLowerCase().replace(/grade|pre/g, '') : 'n5';
  const levelKey = cleanLevel === 'n1' ? 'n1' : cleanLevel === 'n2' ? 'n2' : cleanLevel === 'n3' ? 'n3' : cleanLevel === 'n4' ? 'n4' : 'n5';

  const vocabList = JLPT_WORDS[levelKey] || JLPT_WORDS.n5;
  const grammarList = GRAMMAR_LIST[levelKey] || GRAMMAR_LIST.n5;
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

// Base styling variables matching vocab style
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

function generateKanjiHtml(kanjiData, isEn, kanjiId, level) {
  const { kanji, meaning, onyomi, kunyomi, vocab = [], demoQuestions = [], color = '#3498db', mnemonic } = kanjiData;
  const wordKey = kanjiId.toLowerCase();
  const upperLevel = level.toUpperCase();
  
  const canonicalUrl = `https://soya-eagle-online.com/guide/kanji/${level}/${wordKey}${isEn ? '-en' : ''}`;
  const alternateUrl = `https://soya-eagle-online.com/guide/kanji/${level}/${wordKey}${isEn ? '' : '-en'}`;

  const title = isEn
    ? `JLPT ${upperLevel} Kanji: ${kanji} (${meaning}) | Readings & Mnemonics`
    : `JLPT ${upperLevel} 漢字解説: ${kanji} (${meaning}) | 音読み・訓読み・ストーリー・クイズ`;

  const desc = isEn
    ? `Learn how to read and write the JLPT ${upperLevel} kanji "${kanji}" (${meaning}). Onyomi, Kunyomi, memory mnemonic stories, and interactive practice quiz included.`
    : `JLPT ${upperLevel}漢字「${kanji}」（意味：${meaning}）の決定版解説。音読み「${onyomi || 'なし'}」・訓読み「${kunyomi || 'なし'}」、覚え方ストーリー、無料練習クイズを完備！`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": isEn ? `What is the meaning and reading of the kanji "${kanji}"?` : `漢字「${kanji}」の意味と読み方は何ですか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `The kanji "${kanji}" belongs to JLPT ${upperLevel} and means "${meaning}". Its Onyomi is "${onyomi}" and Kunyomi is "${kunyomi}".`
            : `漢字「${kanji}」は日本語能力試験（JLPT）${upperLevel}の漢字で、意味は「${meaning}」です。音読みは「${onyomi}」、訓読みは「${kunyomi}」です。`
        }
      }
    ]
  };

  if (mnemonic && (mnemonic.story_en || mnemonic.story_ja)) {
    faqSchema.mainEntity.push({
      "@type": "Question",
      "name": isEn ? `Is there a memory mnemonic for "${kanji}"?` : `「${kanji}」の覚え方やストーリーはありますか？`,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": isEn
          ? `Yes! Radical breakdown: "${mnemonic.radical_breakdown || 'N/A'}". Mnemonic Story: "${mnemonic.story_en || 'N/A'}"`
          : `はい！構成パーツは「${mnemonic.radical_breakdown || 'なし'}」、記憶ストーリーは「${mnemonic.story_ja || mnemonic.story_en || 'なし'}」です。`
      }
    });
  }

  const resourceSchema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": `${upperLevel} Kanji: ${kanji}`,
    "description": desc,
    "educationalLevel": upperLevel,
    "inLanguage": ["ja", "en"],
    "teaches": "Japanese Kanji",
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
      "suggestedAnswer": (q.choices || []).map(c => ({
        "@type": "Answer",
        "text": c,
        "value": (q.answers || []).includes(c)
      }))
    }));
    quizSchema = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Quiz",
      "name": `${kanji} Kanji Quiz`,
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
  <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/kanji/${level}/${wordKey}">
  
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
      font-size: 7.2rem;
      font-weight: 900;
      line-height: 1.1;
      color: #fff;
      text-shadow: 0 0 40px ${color}50;
      margin-bottom: 12px;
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
      font-size: 2.5rem;
      font-weight: 900;
      margin-top: 0;
      margin-bottom: 25px;
      color: ${color};
    }

    .readings-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      text-align: left;
      margin-top: 25px;
    }

    .reading-card {
      background: rgba(0,0,0,0.15);
      padding: 16px;
      border-radius: 14px;
      border: 1px solid rgba(255,255,255,0.04);
    }

    .reading-label {
      font-size: 0.8rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 6px;
      font-weight: bold;
    }

    .reading-val {
      font-size: 1.2rem;
      font-weight: bold;
      color: #fff;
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

    .mnemonic-card {
      background: rgba(255,255,255,0.02);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 28px;
      margin-bottom: 16px;
      position: relative;
      overflow: hidden;
    }

    .mnemonic-card::after {
      content: '${kanji}';
      position: absolute;
      bottom: -40px;
      right: -15px;
      font-size: 9rem;
      opacity: 0.02;
      pointer-events: none;
      font-weight: bold;
    }

    .mnemonic-label {
      font-size: 0.85rem;
      color: ${color};
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 10px;
      font-weight: 700;
    }

    .mnemonic-text {
      font-size: 1.15rem;
      line-height: 1.8;
      color: var(--text-secondary);
    }

    .radical-box {
      background: linear-gradient(135deg, ${color}12, ${color}06);
      border: 1px solid ${color}25;
      border-radius: 16px;
      padding: 20px;
      margin-bottom: 16px;
    }

    .hint-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: ${color}18;
      border: 1px solid ${color}35;
      border-radius: 30px;
      padding: 10px 24px;
      margin-top: 10px;
    }

    .vocab-list {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .vocab-item {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--card-border);
      border-radius: 18px;
      padding: 20px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      box-shadow: var(--shadow-md);
    }

    .vocab-jp-display {
      font-size: 1.8rem;
      font-weight: 900;
      color: #fff;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .vocab-reading-display {
      color: ${color};
      font-weight: 700;
      font-size: 1rem;
    }

    .vocab-meaning-display {
      font-size: 1.25rem;
      color: var(--text-secondary);
      fontWeight: bold;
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
      <span>${isEn ? `JLPT ${upperLevel} Kanji` : `JLPT ${upperLevel} 漢字`}</span> &gt; 
      <span>${kanji}</span>
    </nav>

    <main>
      <div class="hero">
        <div class="level-badge">JLPT ${upperLevel}</div>
        
        <div class="word-display">
          <span>${kanji}</span>
          <button class="speak-btn" onclick="speakText('${kanji}', 'ja-JP')" aria-label="Play Pronunciation">🔊</button>
        </div>
        
        <h1>${meaning}</h1>

        <div class="readings-grid">
          <div class="reading-card">
            <div class="reading-label">${isEn ? 'Onyomi' : '音読み'}</div>
            <div class="reading-val">${onyomi || '—'}</div>
          </div>
          <div class="reading-card">
            <div class="reading-label">${isEn ? 'Kunyomi' : '訓読み'}</div>
            <div class="reading-val">${kunyomi || '—'}</div>
          </div>
        </div>
      </div>

      <!-- Mnemonic Section -->
      ${mnemonic ? `
      <section style="margin-bottom: 50px;">
        <h2 class="section-title">${isEn ? '🧠 Memory Mnemonic' : '🧠 漢字の覚え方'}</h2>
        
        ${mnemonic.radical_breakdown ? `
        <div class="radical-box">
          <div style="font-size: 0.85rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700;">
            ${isEn ? '🔍 Radical Breakdown' : '🔍 部首・構成パーツ'}
          </div>
          <div style="font-size: 1.1rem; color: #fff;">${mnemonic.radical_breakdown}</div>
        </div>
        ` : ''}

        ${mnemonic.story_en ? `
        <div class="mnemonic-card">
          <div class="mnemonic-label">${isEn ? '📖 Mnemonic Story' : '📖 英語記憶ストーリー'}</div>
          <div class="mnemonic-text">${mnemonic.story_en}</div>
        </div>
        ` : ''}

        ${mnemonic.story_ja && !isEn ? `
        <div class="mnemonic-card">
          <div class="mnemonic-label">🇯🇵 日本語ストーリー</div>
          <div class="mnemonic-text">${mnemonic.story_ja}</div>
        </div>
        ` : ''}

        ${mnemonic.hint ? `
        <div class="hint-pill">
          <span>💡</span>
          <span style="color: ${color}; font-weight: 700; font-size: 0.95rem;">${isEn ? 'Quick Hint:' : 'クイックヒント:'} </span>
          <span style="font-weight: 600; font-size: 0.95rem; color: #fff;">${mnemonic.hint}</span>
        </div>
        ` : ''}
      </section>
      ` : ''}

      <!-- Vocabulary Section -->
      ${vocab && vocab.length > 0 ? `
      <section style="margin-bottom: 50px;">
        <h2 class="section-title">${isEn ? `Essential ${upperLevel} Vocabulary` : `${upperLevel} 必須語彙`}</h2>
        <div class="vocab-list">
          ${vocab.map(v => `
            <div class="vocab-item">
              <div>
                <div class="vocab-jp-display">
                  <span>${v.word}</span>
                  <button onclick="speakText('${v.word}', 'ja-JP')" style="background:none; border:none; cursor:pointer; font-size:1.1rem; color:var(--text-muted); padding:0;">🔊</button>
                </div>
                <div class="vocab-reading-display">${v.reading}</div>
              </div>
              <div class="vocab-meaning-display">${v.meaning}</div>
            </div>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <!-- Quiz Section -->
      ${demoQuestions && demoQuestions.length > 0 ? `
      <section style="margin-top: 50px;">
        <h2 style="text-align: center; font-size: 2rem; font-weight: 900; margin-bottom: 8px; font-family: var(--font-display);">
          ${isEn ? 'Kanji Practice Quiz' : '漢字確認クイズ'}
        </h2>
        <p style="text-align: center; color: var(--text-secondary); margin-bottom: 30px;">
          ${isEn ? `Verify your memory for "${kanji}"` : `JLPT本番形式の問題で「${kanji}」の定着度を確認しよう`}
        </p>

        <div class="quiz-container">
          <div class="quiz-question" id="q-text">${demoQuestions[0].question || ''}</div>
          <div class="choices-grid" id="q-choices">
            ${(demoQuestions[0].choices || []).map(c => `
              <button class="choice-btn" onclick="checkAnswer(this, '${c.replace(/'/g, "\\'")}')">${c}</button>
            `).join('')}
          </div>
          <div class="explanation-box" id="q-explanation">
            <div class="explanation-title">🎉 正解 / Correct!</div>
            <div style="color: var(--text-secondary); line-height: 1.6;">
              <strong>解説:</strong> <span id="exp-ja">${demoQuestions[0].explanation?.ja || ''}</span><br/>
              <strong>English:</strong> <span id="exp-en">${demoQuestions[0].explanation?.en || ''}</span>
            </div>
          </div>
        </div>
      </section>
      ` : ''}

      <!-- CTA Card -->
      <section class="cta-card">
        <div style="font-size: 3rem; margin-bottom: 16px;">🦅</div>
        <h2 style="font-size: 1.6rem; font-weight: 800; margin-top: 0; margin-bottom: 16px;">
          ${isEn ? `Want to master all JLPT ${upperLevel} Kanji?` : `もっと多くの JLPT ${upperLevel} 漢字を覚えたいですか？`}
        </h2>
        <p style="color: var(--text-secondary); font-size: 1.05rem; margin-bottom: 24px; max-width: 600px; margin-left: auto; margin-right: auto; line-height:1.7;">
          ${isEn 
            ? `Project Eagle offers thousands of gamified, AI-powered JLPT practice problems completely for free. Master Kanji, grammar, and listening with adaptive spacing!`
            : `Project Eagleでは、最新のAIを搭載した1万問以上の漢字・語彙・文法クイズが完全無料で使い放題。あなたの苦手な弱点を分析し、最短で合格へ伴走します。`}
        </p>
        <button class="cta-btn" onclick="window.location.href='https://soya-eagle-online.com/app?vocab_ref=${encodeURIComponent(kanji)}&ref_level=${encodeURIComponent(level)}&ref_type=kanji'">
          ${isEn ? 'Start Free Practice Now ➔' : '今すぐ無料で始める ➔'}
        </button>
      </section>

      <!-- Cross-study horizontal links injection -->
      ${getCrossLinksHtml(level, isEn, kanji, color)}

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
        utterance.pitch = 1.25;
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

const KANJI_SOURCES = [
  { level: 'n1', data: SEO_KANJI_N1 },
  { level: 'n2', data: SEO_KANJI_N2 },
  { level: 'n3', data: SEO_KANJI_N3 },
  { level: 'n4', data: SEO_KANJI_N4 },
  { level: 'n5', data: SEO_KANJI_N5 }
];

console.log('🚀 Initiating Complete Pre-rendered Kanji SEO Page Generation...');

let grandTotalCount = 0;

for (const src of KANJI_SOURCES) {
  const OUTPUT_DIR = path.join(PUBLIC_DIR, `guide/kanji/${src.level}`);
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  let levelCount = 0;
  const entries = Object.entries(src.data);
  console.log(`Processing ${src.level.toUpperCase()} Kanji (${entries.length} entries)...`);

  for (const [key, kanjiData] of entries) {
    if (key.match(/^\d+$/) || !kanjiData || typeof kanjiData !== 'object' || !kanjiData.kanji) {
      continue;
    }

    try {
      const lowerKey = key.toLowerCase();
      const filenameJa = `${lowerKey}.html`;
      const filenameEn = `${lowerKey}-en.html`;

      const htmlJa = generateKanjiHtml(kanjiData, false, key, src.level);
      const htmlEn = generateKanjiHtml(kanjiData, true, key, src.level);

      fs.writeFileSync(path.join(OUTPUT_DIR, filenameJa), htmlJa, 'utf-8');
      fs.writeFileSync(path.join(OUTPUT_DIR, filenameEn), htmlEn, 'utf-8');
      
      levelCount += 2;
    } catch (error) {
      console.error(`❌ Failed to generate kanji pages for ${key} in ${src.level.toUpperCase()}:`, error);
    }
  }

  console.log(`🎉 Finished ${src.level.toUpperCase()}! Created ${levelCount} HTML files.`);
  grandTotalCount += levelCount;
}

console.log(`\n🌟 ALL KANJI PAGES GENERATION COMPLETE! Total created HTML files: ${grandTotalCount}`);
