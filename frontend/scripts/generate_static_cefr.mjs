import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Dynamic ES Imports
import { SEO_VOCAB_CEFR_A1 } from '../src/data/cefr_seo/seo_vocab_cefr_a1.js';
import { SEO_VOCAB_CEFR_A2 } from '../src/data/cefr_seo/seo_vocab_cefr_a2.js';
import { SEO_VOCAB_CEFR_B1 } from '../src/data/cefr_seo/seo_vocab_cefr_b1.js';
import { SEO_VOCAB_CEFR_B2 } from '../src/data/cefr_seo/seo_vocab_cefr_b2.js';
import { SEO_VOCAB_CEFR_C1 } from '../src/data/cefr_seo/seo_vocab_cefr_c1.js';
import { SEO_VOCAB_CEFR_C2 } from '../src/data/cefr_seo/seo_vocab_cefr_c2.js';
import { SEO_VOCAB_CEFR_C2PLUS } from '../src/data/cefr_seo/seo_vocab_cefr_c2plus.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PUBLIC_DIR = path.join(__dirname, '../public');
const OUTPUT_DIR = path.join(PUBLIC_DIR, 'guide/cefr/vocab');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const CEFR_LEVELS = [
  { level: 'A1', data: SEO_VOCAB_CEFR_A1, color: '#3498db' },
  { level: 'A2', data: SEO_VOCAB_CEFR_A2, color: '#2ecc71' },
  { level: 'B1', data: SEO_VOCAB_CEFR_B1, color: '#f1c40f' },
  { level: 'B2', data: SEO_VOCAB_CEFR_B2, color: '#e67e22' },
  { level: 'C1', data: SEO_VOCAB_CEFR_C1, color: '#e74c3c' },
  { level: 'C2', data: SEO_VOCAB_CEFR_C2, color: '#9b59b6' },
  { level: 'C2PLUS', data: SEO_VOCAB_CEFR_C2PLUS, color: '#8e44ad' }
];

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

function getCrossLinksHtml(level, isEn, currentWord, levelData, themeColor) {
  const allKeys = Object.keys(levelData).filter(k => k !== currentWord);
  if (allKeys.length === 0) return '';
  
  // Pick 3 random words for cross-linking
  const shuffled = allKeys.sort(() => 0.5 - Math.random()).slice(0, 3);
  
  const labelText = isEn ? 'View Lesson ➔' : '解説ページを見る ➔';
  const subtitleText = isEn ? `CEFR ${level} Vocab` : `CEFR ${level} 単語`;
  
  const linkCards = shuffled.map(key => {
    const item = levelData[key];
    const targetPath = `/guide/cefr/vocab/${item.romaji}${isEn ? '-en' : ''}`;
    
    return `<a
      href="${targetPath}"
      class="seo-internal-link-card"
      style="display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 20px; background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 16px; text-decoration: none; transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1); cursor: pointer; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);"
      onmouseenter="this.style.transform='translateY(-4px)'; this.style.borderColor='${themeColor}60'; this.style.boxShadow='0 8px 24px ${themeColor}15';"
      onmouseleave="this.style.transform='none'; this.style.borderColor='var(--card-border)'; this.style.boxShadow='0 4px 12px rgba(0, 0, 0, 0.1)';"
    >
      <span style="font-size: 0.75rem; color: var(--text-muted); font-weight: bold; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px;">
        ${subtitleText}
      </span>
      <span style="font-size: 1.4rem; font-weight: 800; color: ${themeColor}; margin-bottom: 8px; text-shadow: 0 0 10px ${themeColor}20;">
        ${key}
      </span>
      <span style="font-size: 0.85rem; color: var(--text-muted); font-weight: bold; letter-spacing: 0.05rem;">
        ${labelText}
      </span>
    </a>`;
  }).join('\n');

  const sectionTitle = isEn ? 'Recommended Lessons' : 'おすすめの関連学習群（横断SEOリンク）';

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

function generateCefrHtml(vocab, isEn, levelData, themeColor, slug) {
  const { word, reading, meaning, level, nuance, exampleEn, exampleJa, demoQuestions } = vocab;
  const canonicalUrl = `https://soya-eagle-online.com/guide/cefr/vocab/${slug}${isEn ? '-en' : ''}`;
  const alternateUrl = `https://soya-eagle-online.com/guide/cefr/vocab/${slug}${isEn ? '' : '-en'}`;
  
  const title = isEn 
    ? `CEFR ${level} Vocabulary: "${word}" (${reading}) | Japanese Meaning & Examples`
    : `CEFR ${level} 英単語・日本語学習: 「${word}」 (${reading}) | 意味と例文・クイズ`;
  
  const desc = isEn
    ? `Learn the CEFR ${level} definition and usage of "${word}" (${reading}: ${meaning}). Nuance, practical examples, and interactive quiz included.`
    : `CEFR ${level} レベル重要単語「${word}」（読み方・英語：${meaning}）の日本語・英語解説。細かいニュアンス、実用的な例文、無料の練習問題クイズを完備！`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": isEn ? `What does the CEFR ${level} word "${word}" mean?` : `CEFR ${level}単語「${word}」の意味は何ですか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `The CEFR ${level} word "${word}" (${reading}) translates to "${meaning}" in English and represents a foundational term in this proficiency bracket.`
            : `「${word}」（読み・英語：${meaning}）はCEFR ${level}レベルの語彙項目であり、日本語学習や英単語の修得に不可欠です。`
        }
      },
      {
        "@type": "Question",
        "name": isEn ? `Can you give an example sentence for "${word}"?` : `「${word}」の例文はありますか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `Yes, here is a practical example: "${exampleJa}" which translates to "${exampleEn}".`
            : `はい、実用的な例文として「${exampleJa}」（英語訳：${exampleEn}）があります。`
        }
      }
    ]
  };

  const resourceSchema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": `CEFR ${level} Vocabulary: ${word}`,
    "description": desc,
    "educationalLevel": level,
    "inLanguage": ["ja", "en"],
    "teaches": "Japanese & English Vocabulary",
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
  <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/cefr/vocab/${slug}">
  
  <link rel="preconnect" href="https://soya-eagle-online.com">
  <link rel="modulepreload" href="/src/main.jsx">
  
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="https://soya-eagle-online.com/logo512.png">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ja_JP'}">
  <meta name="twitter:card" content="summary_large_image">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">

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
      color: ${themeColor};
      text-shadow: 0 10px 30px ${themeColor}40;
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
      border-bottom: 3px solid ${themeColor};
      display: inline-block;
      padding-bottom: 6px;
    }

    .example-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-md);
      padding: 24px;
      box-shadow: var(--shadow-md);
      margin-bottom: 30px;
    }

    .example-ja {
      font-size: 1.4rem;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .example-en {
      font-size: 1.1rem;
      color: var(--text-secondary);
    }

    .quiz-container {
      background: var(--panel-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 30px;
      box-shadow: var(--shadow-lg);
      margin-top: 20px;
    }

    .quiz-question {
      font-size: 1.25rem;
      font-weight: 700;
      margin-bottom: 20px;
    }

    .choices-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-bottom: 20px;
    }

    .choice-btn {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      padding: 16px;
      border-radius: var(--radius-md);
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      color: var(--text-primary);
    }

    .choice-btn:hover {
      background: rgba(255, 255, 255, 0.9);
      border-color: ${themeColor};
      transform: translateY(-2px);
    }

    .choice-btn:active {
      transform: none;
    }

    .correct-choice {
      background: var(--success) !important;
      color: white !important;
      border-color: var(--success) !important;
    }

    .incorrect-choice {
      background: var(--danger) !important;
      color: white !important;
      border-color: var(--danger) !important;
    }

    .explanation-box {
      background: rgba(16, 185, 129, 0.08);
      border: 1px solid rgba(16, 185, 129, 0.2);
      border-radius: var(--radius-md);
      padding: 20px;
      display: none;
      text-align: left;
    }

    .explanation-title {
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--success);
      margin-bottom: 8px;
    }

    .cta-card {
      background: linear-gradient(135deg, ${themeColor}15 0%, ${themeColor}05 100%);
      border: 1px solid ${themeColor}30;
      border-radius: var(--radius-lg);
      padding: 40px;
      text-align: center;
      margin-top: 60px;
      box-shadow: var(--shadow-lg);
    }

    .cta-btn {
      background: ${themeColor};
      color: white;
      border: none;
      padding: 14px 28px;
      font-size: 1.1rem;
      font-weight: 700;
      border-radius: var(--radius-md);
      cursor: pointer;
      transition: all 0.3s;
      box-shadow: 0 4px 14px ${themeColor}40;
    }

    .cta-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px ${themeColor}60;
    }

    @media (max-width: 600px) {
      .choices-grid {
        grid-template-columns: 1fr;
      }
      .word-display {
        font-size: 3rem;
      }
    }
  </style>
</head>
<body>
  <header>
    <a href="/" style="font-family: var(--font-display); font-weight:900; font-size:1.3rem; color:var(--text-primary); text-decoration:none;">
      🦅 Project Eagle
    </a>
    <div style="font-size: 0.95rem; font-weight:bold; color:var(--text-secondary);">
      CEFR ${level}
    </div>
  </header>

  <div class="container">
    <div class="breadcrumb">
      <a href="/">${isEn ? 'Home' : 'ホーム'}</a> ➔ 
      <a href="/guide/cefr">${isEn ? 'CEFR Guide' : 'CEFR英単語・日本語学習'}</a> ➔ 
      <span>${level}</span> ➔ 
      <strong>${word}</strong>
    </div>

    <main>
      <div class="hero">
        <div class="level-badge" style="color: ${themeColor};">${isEn ? `CEFR ${level} Tier` : `CEFR ${level} 等級単語`}</div>
        <div class="reading">${reading}</div>
        <div class="word-display">
          <span>${word}</span>
          <button class="speak-btn" onclick="speakText('${word.replace(/'/g, "\\'")}', 'ja-JP')">🔊</button>
        </div>
        <h1>${isEn ? `Study Japanese "${word}"` : `英単語・日本語学習「${word}」の重要ポイント`}</h1>
      </div>

      <section>
        <div class="nuance-box">
          <strong style="color: ${themeColor};">${isEn ? '💡 Usage & Nuance:' : '💡 用法・ニュアンス：'}</strong>
          ${nuance}
        </div>
      </section>

      <section>
        <h2 class="section-title" style="border-bottom-color: ${themeColor};">${isEn ? '📖 Definition & Meaning' : '📖 意味 (Definition)'}</h2>
        <p style="font-size: 1.25rem; font-weight: 700; margin-bottom: 24px;">
          ${isEn 
            ? `The word <strong style="color:${themeColor}">${word}</strong> translates to: <strong style="color:${themeColor}">${meaning}</strong>` 
            : `「${word}」の意味・翻訳は：<strong style="color:${themeColor}">${meaning}</strong>`}
        </p>
      </section>

      <section>
        <h2 class="section-title" style="border-bottom-color: ${themeColor};">${isEn ? '📝 Practical Examples' : '📝 実用例文 (Examples)'}</h2>
        <div class="example-card">
          <div class="example-ja">
            <span>${exampleJa}</span>
            <button class="speak-btn" style="font-size:1.1rem; padding:6px 10px;" onclick="speakText('${exampleJa.replace(/'/g, "\\'")}', 'ja-JP')">🔊</button>
          </div>
          <div class="example-en">
            <span>${exampleEn}</span>
          </div>
        </div>
      </section>

      <!-- Quiz Section -->
      ${demoQuestions && demoQuestions.length > 0 ? `
      <section style="margin-top: 50px;">
        <h2 id="quiz-heading" style="text-align: center; font-size: 2rem; font-weight: 900; margin-bottom: 8px; font-family: var(--font-display);">
          ${isEn ? 'Practice Quiz' : '定着確認クイズ (Practice)'}
        </h2>
        <p style="text-align: center; color: var(--text-secondary); margin-bottom: 30px;">
          ${isEn ? `Verify your vocabulary strength for "${word}"` : `本番形式の問題で「${word}」の定着度を確認しよう`}
        </p>

        <div class="quiz-container">
          <div class="quiz-question" id="q-text">${demoQuestions[0].question}</div>
          <div class="choices-grid" id="q-choices">
            ${demoQuestions[0].choices.map(c => `
              <button class="choice-btn" onclick="checkAnswer(this, '${c.replace(/'/g, "\\'")}')">${c}</button>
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
      <section class="cta-card" style="border-color: ${themeColor}30; background: linear-gradient(135deg, ${themeColor}12 0%, ${themeColor}04 100%);">
        <div style="font-size: 3rem; margin-bottom: 16px;">🦅</div>
        <h2 style="font-size: 1.6rem; font-weight: 800; margin-top: 0; margin-bottom: 16px;">
          ${isEn ? 'Want to master Japanese or English vocabulary?' : 'もっと語彙力を劇的に引き上げたいですか？'}
        </h2>
        <p style="color: var(--text-secondary); font-size: 1.05rem; margin-bottom: 24px; max-width: 600px; margin-left: auto; margin-right: auto;">
          ${isEn 
            ? 'Project Eagle analyzes your skill weaknesses automatically using AI. Practice thousands of real exam patterns completely for free!'
            : 'Project Eagleでは、最新のAIがあなたの語彙力を自動分析。大人気の「AI英会話ロールプレイ」と、膨大な試験対策模試クイズが完全無料で使い放題です。'}
        </p>
        <button class="cta-btn" style="background: ${themeColor}; box-shadow: 0 4px 14px ${themeColor}40;" onclick="window.location.href='https://soya-eagle-online.com/app?vocab_ref=${encodeURIComponent(word)}&ref_level=${encodeURIComponent(level)}&ref_type=cefr'">
          ${isEn ? 'Start Free Training ➔' : '今すぐ無料で語彙力を鍛える ➔'}
        </button>
      </section>

      <!-- Cross-study horizontal links injection -->
      ${getCrossLinksHtml(level, isEn, word, levelData, themeColor)}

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

async function main() {
  console.log('🦅 ==================================================== 🦅');
  console.log('🦅       PROJECT EAGLE - CEFR STATIC SEO PAGE GENERATOR  🦅');
  console.log('🦅 ==================================================== 🦅');
  
  const startTime = Date.now();
  let generatedCount = 0;
  const seenRomaji = new Set();

  for (const item of CEFR_LEVELS) {
    const keys = Object.keys(item.data);
    console.log(`\n⏳ Generating static pages for Level ${item.level} (${keys.length} items)...`);
    
    for (const key of keys) {
      const vocab = item.data[key];
      if (!vocab || !vocab.romaji) continue;
      
      // Determine unique slug for collision resolution
      let slug = vocab.romaji;
      if (seenRomaji.has(slug)) {
        slug = `${vocab.romaji}-${vocab.id}`;
      }
      seenRomaji.add(slug);
      
      try {
        const htmlJa = generateCefrHtml(vocab, false, item.data, item.color, slug);
        const htmlEn = generateCefrHtml(vocab, true, item.data, item.color, slug);
        
        const filenameJa = `${slug}.html`;
        const filenameEn = `${slug}-en.html`;
        
        fs.writeFileSync(path.join(OUTPUT_DIR, filenameJa), htmlJa, 'utf-8');
        fs.writeFileSync(path.join(OUTPUT_DIR, filenameEn), htmlEn, 'utf-8');
        
        generatedCount += 2;
      } catch (err) {
        console.error(`❌ Failed to write static file for ${key} in ${item.level}:`, err);
      }
    }
    console.log(`✅ Completed Level ${item.level}!`);
  }

  const duration = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log('\n🦅 ==================================================== 🦅');
  console.log(`🎉 [COMPLETED] generated ${generatedCount} CEFR static pages in ${duration}s!`);
  console.log('🦅 ==================================================== 🦅');
}

main().catch(err => {
  console.error('Fatal error in CEFR page generator:', err);
  process.exit(1);
});
