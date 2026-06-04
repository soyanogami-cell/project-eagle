import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// 1. Core Imports for Pairing Engine
import { SEO_VOCAB_N5 } from '../src/data/jlpt_seo/seo_vocab_n5.js';
import { SEO_VOCAB_N4 } from '../src/data/jlpt_seo/seo_vocab_n4.js';
import { SEO_VOCAB_N3 } from '../src/data/jlpt_seo/seo_vocab_n3.js';
import { SEO_VOCAB_N2 } from '../src/data/jlpt_seo/seo_vocab_n2.js';
import { SEO_VOCAB_N1 } from '../src/data/jlpt_seo/seo_vocab_n1.js';

import { SEO_VOCAB_EIKEN_GRADE5 } from '../src/data/eiken_seo/seo_vocab_eiken_grade5.js';
import { SEO_VOCAB_EIKEN_GRADE4 } from '../src/data/eiken_seo/seo_vocab_eiken_grade4.js';
import { SEO_VOCAB_EIKEN_GRADE3 } from '../src/data/eiken_seo/seo_vocab_eiken_grade3.js';
import { SEO_VOCAB_EIKEN_PRE2 } from '../src/data/eiken_seo/seo_vocab_eiken_pre2.js';
import { SEO_VOCAB_EIKEN_GRADE2 } from '../src/data/eiken_seo/seo_vocab_eiken_grade2.js';
import { SEO_VOCAB_EIKEN_PRE1 } from '../src/data/eiken_seo/seo_vocab_eiken_pre1.js';

import { SEO_VOCAB_TOEIC_LEVEL500 } from '../src/data/toeic_seo/seo_vocab_toeic_level500.js';
import { SEO_VOCAB_TOEIC_LEVEL600 } from '../src/data/toeic_seo/seo_vocab_toeic_level600.js';
import { SEO_VOCAB_TOEIC_LEVEL700 } from '../src/data/toeic_seo/seo_vocab_toeic_level700.js';
import { SEO_VOCAB_TOEIC_LEVEL800 } from '../src/data/toeic_seo/seo_vocab_toeic_level800.js';
import { SEO_VOCAB_TOEIC_LEVEL900 } from '../src/data/toeic_seo/seo_vocab_toeic_level900.js';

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
const OUTPUT_DIR = path.join(PUBLIC_DIR, 'guide/comparison');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// 2. Styling System
const COMMON_CSS_VARS = `
    :root {
      --bg-gradient: linear-gradient(135deg, #090a0f 0%, #10121e 50%, #171929 100%);
      --bg-mesh: radial-gradient(circle at 10% 20%, rgba(90, 120, 255, 0.08) 0%, transparent 40%),
                 radial-gradient(circle at 90% 80%, rgba(255, 100, 150, 0.05) 0%, transparent 40%);
      --panel-bg: rgba(22, 24, 38, 0.85);
      --card-bg: rgba(28, 31, 48, 0.7);
      --card-border: rgba(255, 255, 255, 0.05);
      --text-primary: #f0f2f5;
      --text-secondary: #a0a7c4;
      --text-muted: #6b728e;
      --primary-vs: linear-gradient(135deg, #ff416c 0%, #ff4b2b 100%);
      --primary-a: #646cff;
      --primary-b: #ff4757;
      --success: #10b981;
      --danger: #ef4444;
      --radius-md: 14px;
      --radius-lg: 20px;
      --shadow-md: 0 4px 16px rgba(0, 0, 0, 0.2);
      --shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.35);
      --font-display: 'Outfit', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      --font-body: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }
`;

function generateComparisonHtml(itemA, itemB, isEn, type, slug) {
  const canonicalUrl = `https://soya-eagle-online.com/guide/comparison/${slug}${isEn ? '-en' : ''}`;
  const alternateUrl = `https://soya-eagle-online.com/guide/comparison/${slug}${isEn ? '' : '-en'}`;

  const title = isEn
    ? `"${itemA.word}" vs "${itemB.word}" in Japanese: Key Differences & Nuances`
    : `「${itemA.word}」と「${itemB.word}」の違い・使い分け解説 | ニュアンス・例文・クイズ`;

  const desc = isEn
    ? `Understand the exact difference between "${itemA.word}" (${itemA.meaning}) and "${itemB.word}" (${itemB.meaning}). Comparative examples and interactive quiz included.`
    : `日本語の「${itemA.word}」と「${itemB.word}」の決定的な違いと正しい使い分けを解説。音読み・訓読み・文脈の違い、実用的な比較例文、無料の確認テスト完備！`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": isEn ? `What is the difference between "${itemA.word}" and "${itemB.word}"?` : `「${itemA.word}」と「${itemB.word}」の違いは何ですか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `"${itemA.word}" represents "${itemA.meaning}" (Level: ${itemA.level}), while "${itemB.word}" represents "${itemB.meaning}" (Level: ${itemB.level}). They belong to the ${type} comparative set.`
            : `「${itemA.word}」の意味は「${itemA.meaning}」（レベル：${itemA.level}）であり、「${itemB.word}」の意味は「${itemB.meaning}」（レベル：${itemB.level}）です。これらは同音異義語・類義語の関係にあり、使い分けが必要です。`
        }
      }
    ]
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
        "name": isEn ? "Vocabulary Comparison" : "使い分け・比較ガイド",
        "item": "https://soya-eagle-online.com/guide/comparison"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": `${itemA.word} vs ${itemB.word}`,
        "item": canonicalUrl
      }
    ]
  };

  const quizQuestion = isEn 
    ? `Which word fits this context: "(${itemA.meaning})"?`
    : `この文脈（${itemA.meaning}）に合うのはどちらの単語ですか？`;

  const quizChoices = [itemA.word, itemB.word];
  const correctAnswer = itemA.word;

  const quizJson = JSON.stringify([
    {
      question: quizQuestion,
      choices: quizChoices,
      answers: [correctAnswer]
    }
  ]);

  return `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'ja'}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="${isEn ? 'ja' : 'en'}" href="${alternateUrl}">
  <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/comparison/${slug}">
  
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
  <script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>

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
      max-width: 900px;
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

    .vs-header {
      text-align: center;
      margin-bottom: 50px;
    }

    .vs-tag {
      display: inline-block;
      padding: 6px 16px;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 900;
      background: var(--primary-vs);
      color: white;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 20px;
      box-shadow: 0 4px 10px rgba(255, 65, 108, 0.3);
    }

    .vs-title-container {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 30px;
      margin-bottom: 20px;
    }

    .word-card {
      font-family: var(--font-display);
      font-size: 3.8rem;
      font-weight: 900;
      padding: 10px 20px;
      border-radius: var(--radius-md);
      background: rgba(255,255,255,0.02);
      border: 1px solid var(--card-border);
    }

    .word-card.a {
      color: var(--primary-a);
      text-shadow: 0 0 30px rgba(100, 108, 255, 0.4);
    }

    .word-card.b {
      color: var(--primary-b);
      text-shadow: 0 0 30px rgba(255, 71, 87, 0.4);
    }

    .vs-badge {
      font-size: 1.8rem;
      font-weight: 900;
      font-family: var(--font-display);
      background: var(--primary-vs);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    h1 {
      font-family: var(--font-display);
      font-size: 2.2rem;
      font-weight: 900;
      margin: 0;
    }

    .split-layout {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      margin-bottom: 40px;
    }

    .compare-panel {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 30px;
      box-shadow: var(--shadow-lg);
      text-align: left;
      position: relative;
    }

    .compare-panel.a {
      border-top: 4px solid var(--primary-a);
    }

    .compare-panel.b {
      border-top: 4px solid var(--primary-b);
    }

    .panel-label {
      font-size: 0.8rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 1px;
      font-weight: bold;
      margin-bottom: 8px;
    }

    .panel-word {
      font-size: 2.2rem;
      font-weight: 900;
      margin: 0 0 16px 0;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .compare-panel.a .panel-word { color: var(--primary-a); }
    .compare-panel.b .panel-word { color: var(--primary-b); }

    .speak-btn {
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.1);
      color: white;
      font-size: 1rem;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s;
    }

    .speak-btn:hover {
      transform: scale(1.1);
      background: rgba(255,255,255,0.15);
    }

    .panel-item {
      margin-bottom: 20px;
    }

    .panel-item-val {
      font-size: 1.15rem;
      font-weight: 700;
      color: white;
    }

    .example-box {
      background: rgba(0,0,0,0.15);
      border-radius: var(--radius-md);
      padding: 16px;
      border: 1px solid rgba(255,255,255,0.03);
    }

    .quiz-section {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 40px;
      box-shadow: var(--shadow-lg);
      margin-bottom: 50px;
    }

    .choices-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-top: 24px;
    }

    .choice-btn {
      background: rgba(255,255,255,0.02);
      border: 1px solid var(--card-border);
      color: var(--text-primary);
      padding: 20px;
      border-radius: var(--radius-md);
      font-size: 1.25rem;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.2s;
    }

    .choice-btn:hover {
      transform: translateY(-3px);
      background: rgba(255,255,255,0.05);
    }

    .choice-btn.a:hover { border-color: var(--primary-a); }
    .choice-btn.b:hover { border-color: var(--primary-b); }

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
      margin-top: 30px;
      padding: 24px;
      background: rgba(16, 185, 129, 0.08);
      border: 1px solid rgba(16, 185, 129, 0.2);
      border-radius: var(--radius-md);
      display: none;
      text-align: left;
    }

    .cta-card {
      background: linear-gradient(135deg, rgba(255, 65, 108, 0.1) 0%, rgba(0,0,0,0.5) 100%);
      border: 1px solid rgba(255, 65, 108, 0.2);
      border-radius: var(--radius-lg);
      padding: 45px 30px;
      text-align: center;
      box-shadow: var(--shadow-lg);
    }

    .cta-btn {
      background: var(--primary-vs);
      color: white;
      border: none;
      padding: 16px 36px;
      font-size: 1.2rem;
      font-weight: bold;
      border-radius: 30px;
      cursor: pointer;
      box-shadow: 0 10px 20px rgba(255, 65, 108, 0.4);
      transition: all 0.3s;
    }

    .cta-btn:hover {
      transform: scale(1.05);
      box-shadow: 0 12px 28px rgba(255, 65, 108, 0.6);
    }

    @media (max-width: 700px) {
      .split-layout {
        grid-template-columns: 1fr;
      }
      .vs-title-container {
        gap: 15px;
      }
      .word-card {
        font-size: 2.2rem;
      }
    }
  </style>
</head>
<body>

  <header>
    <a href="/" style="font-family: var(--font-display); font-weight:900; font-size:1.3rem; color:var(--text-primary); text-decoration:none;">
      🦅 Project Eagle
    </a>
    <button onclick="window.location.href='https://soya-eagle-online.com/app'" style="background: var(--primary-vs); color: white; border: none; padding: 8px 20px; border-radius: 20px; font-weight: bold; cursor: pointer; box-shadow: 0 4px 10px rgba(255, 65, 108, 0.25);">
      ${isEn ? 'Start Free' : '無料で始める'}
    </button>
  </header>

  <div class="container">
    <nav class="breadcrumb">
      <a href="/">${isEn ? 'Home' : 'ホーム'}</a> ➔ 
      <a href="/guide/comparison">${isEn ? 'Vocabulary Comparison' : '使い分け対比ガイド'}</a> ➔ 
      <span>${itemA.word} vs ${itemB.word}</span>
    </nav>

    <main>
      <div class="vs-header">
        <div class="vs-tag">${isEn ? `${type} Comparative` : `${type === 'homonym' ? '同音異義語' : type === 'antonym' ? '対義語' : '類義語'}対比`}</div>
        <div class="vs-title-container">
          <div class="word-card a">${itemA.word}</div>
          <div class="vs-badge">VS</div>
          <div class="word-card b">${itemB.word}</div>
        </div>
        <h1>${isEn ? `Differences Between "${itemA.word}" and "${itemB.word}"` : `「${itemA.word}」と「${itemB.word}」の違いと正しい使い分け`}</h1>
      </div>

      <div class="split-layout">
        <!-- Word A Panel -->
        <div class="compare-panel a">
          <div class="panel-label">${isEn ? 'Option A' : '単語A'}</div>
          <div class="panel-word">
            <span>${itemA.word}</span>
            <button class="speak-btn" onclick="speakText('${itemA.word}', 'ja-JP')">🔊</button>
          </div>
          
          <div class="panel-item">
            <div class="panel-label">${isEn ? 'Meaning' : '意味・対訳'}</div>
            <div class="panel-item-val" style="color: var(--primary-a);">${itemA.meaning}</div>
          </div>
          
          <div class="panel-item">
            <div class="panel-label">${isEn ? 'Reading' : '読み方'}</div>
            <div class="panel-item-val">${itemA.reading}</div>
          </div>

          <div class="panel-item">
            <div class="panel-label">${isEn ? 'Syllabus Level' : '対象レベル'}</div>
            <div class="panel-item-val">${itemA.level}</div>
          </div>

          <div class="panel-item">
            <div class="panel-label">${isEn ? 'Practical Example' : '実用例文'}</div>
            <div class="example-box">
              <div style="font-size: 1.15rem; font-weight:700; color:white; margin-bottom:8px;">
                ${itemA.exampleJa}
                <button class="speak-btn" style="width:26px; height:26px; font-size:0.75rem;" onclick="speakText('${itemA.exampleJa.replace(/'/g, "\\'")}', 'ja-JP')">🔊</button>
              </div>
              <div style="font-size:0.95rem; color:var(--text-secondary);">${itemA.exampleEn}</div>
            </div>
          </div>
        </div>

        <!-- Word B Panel -->
        <div class="compare-panel b">
          <div class="panel-label">${isEn ? 'Option B' : '単語B'}</div>
          <div class="panel-word">
            <span>${itemB.word}</span>
            <button class="speak-btn" onclick="speakText('${itemB.word}', 'ja-JP')">🔊</button>
          </div>
          
          <div class="panel-item">
            <div class="panel-label">${isEn ? 'Meaning' : '意味・対訳'}</div>
            <div class="panel-item-val" style="color: var(--primary-b);">${itemB.meaning}</div>
          </div>
          
          <div class="panel-item">
            <div class="panel-label">${isEn ? 'Reading' : '読み方'}</div>
            <div class="panel-item-val">${itemB.reading}</div>
          </div>

          <div class="panel-item">
            <div class="panel-label">${isEn ? 'Syllabus Level' : '対象レベル'}</div>
            <div class="panel-item-val">${itemB.level}</div>
          </div>

          <div class="panel-item">
            <div class="panel-label">${isEn ? 'Practical Example' : '実用例文'}</div>
            <div class="example-box">
              <div style="font-size: 1.15rem; font-weight:700; color:white; margin-bottom:8px;">
                ${itemB.exampleJa}
                <button class="speak-btn" style="width:26px; height:26px; font-size:0.75rem;" onclick="speakText('${itemB.exampleJa.replace(/'/g, "\\'")}', 'ja-JP')">🔊</button>
              </div>
              <div style="font-size:0.95rem; color:var(--text-secondary);">${itemB.exampleEn}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Comparative Quiz -->
      <section class="quiz-section">
        <h2 style="font-size:1.8rem; font-weight:900; margin:0 0 10px 0; text-align:center; font-family:var(--font-display);">
          ${isEn ? 'Which one to use?' : 'どっちを使う？使い分けクイズ'}
        </h2>
        <p style="text-align:center; color:var(--text-secondary); margin-bottom:30px;">
          ${isEn ? 'Select the correct Japanese word for this context' : '示された日本語表現（対訳）に合致する適切な単語を選んでください。'}
        </p>
        
        <div style="font-size:1.35rem; font-weight:800; color:white; margin-bottom:20px; text-align:center; background:rgba(0,0,0,0.2); padding:20px; border-radius:var(--radius-md); border:1px solid rgba(255,255,255,0.03);">
          ${quizQuestion}
        </div>

        <div class="choices-grid">
          <button class="choice-btn a" data-choice="${itemA.word}" onclick="checkAnswer(this, '${itemA.word}')">${itemA.word}</button>
          <button class="choice-btn b" data-choice="${itemB.word}" onclick="checkAnswer(this, '${itemB.word}')">${itemB.word}</button>
        </div>

        <div class="explanation-box" id="q-explanation">
          <div style="font-size:1.15rem; font-weight:800; color:var(--success); margin-bottom:10px;">🎉 正解 / Correct!</div>
          <div style="color: var(--text-secondary); line-height:1.7;">
            <strong>使い分け解説:</strong><br/>
            - <strong>${itemA.word}</strong>: ${itemA.nuance}<br/>
            - <strong>${itemB.word}</strong>: ${itemB.nuance}
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="cta-card">
        <div class="cta-icon">🦅</div>
        <h2 class="cta-title">
          ${isEn ? 'Want to boost your Japanese vocabulary?' : '日本語の語彙表現を圧倒的にマスターしたいですか？'}
        </h2>
        <p class="cta-desc">
          ${isEn
            ? 'Project Eagle automatically tracks and targets your weak words using AI. Practice thousands of operational exams completely for free!'
            : 'Project Eagleでは、最新のAIがあなたの苦手な使い分けを瞬時に検知。豊富な学習シラバスと大人気のロールプレイ機能が完全無料で使えます。'}
        </p>
        <button class="cta-btn" onclick="window.location.href='https://soya-eagle-online.com/app?vs_ref=${encodeURIComponent(itemA.word)}&vs_b=${encodeURIComponent(itemB.word)}&ref_type=comparison'">
          ${isEn ? 'Start Free Training Now ➔' : '今すぐ無料で語彙を鍛える ➔'}
        </button>
      </section>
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
        utterance.lang = lang || 'ja-JP';
        utterance.pitch = 1.15;
        utterance.rate = 0.95;
        window.speechSynthesis.speak(utterance);
      }
    }

    const correctAnswer = "${correctAnswer}";
    let answered = false;

    function checkAnswer(btn, choice) {
      if (answered) return;
      answered = true;
      
      const buttons = document.querySelectorAll('.choice-btn');
      buttons.forEach(b => b.disabled = true);

      if (choice === correctAnswer) {
        btn.classList.add('correct-choice');
        speakText('Correct!', 'en-US');
      } else {
        btn.classList.add('incorrect-choice');
        buttons.forEach(b => {
          if (b.getAttribute('data-choice') === correctAnswer) {
            b.classList.add('correct-choice');
          }
        });
        speakText('Incorrect!', 'en-US');
      }

      document.getElementById('q-explanation').style.display = 'block';
    }
  </script>
</body>
</html>`;
}

// 3. Algorithmic Pairing Logic
async function main() {
  console.log('🦅 ==================================================== 🦅');
  console.log('🦅       PROJECT EAGLE - VOCAB COMPARISON GENERATOR     🦅');
  console.log('🦅 ==================================================== 🦅');

  const startTime = Date.now();

  // Load all vocab sets into a consolidated list
  const allVocabs = [];
  const addVocabSource = (dataMap, sourceTag) => {
    Object.keys(dataMap).forEach(key => {
      const vocab = dataMap[key];
      if (vocab && vocab.word && vocab.meaning) {
        const rawReading = vocab.reading || vocab.word;
        let romaji = vocab.romaji;
        if (!romaji) {
          const match = rawReading.match(/\(([^)]+)\)/);
          if (match) {
            romaji = match[1].trim().toLowerCase().replace(/\s+/g, '-').replace(/\//g, '-');
          } else {
            romaji = key.toLowerCase().replace(/\s+/g, '-').replace(/\//g, '-');
          }
        }
        allVocabs.push({
          word: vocab.word,
          reading: rawReading,
          meaning: vocab.meaning,
          level: vocab.level || 'General',
          nuance: vocab.nuance || 'Standard Japanese vocabulary term.',
          exampleJa: vocab.exampleJa || `これは${vocab.word}です。`,
          exampleEn: vocab.exampleEn || `This is ${vocab.meaning}.`,
          romaji: romaji.toLowerCase().replace(/\s+/g, '-').replace(/\//g, '-').replace(/\\/g, '-'),
          id: vocab.id || key,
          source: sourceTag
        });
      }
    });
  };

  console.log('Loading datasets into memory...');
  addVocabSource(SEO_VOCAB_N5, 'JLPT-N5');
  addVocabSource(SEO_VOCAB_N4, 'JLPT-N4');
  addVocabSource(SEO_VOCAB_N3, 'JLPT-N3');
  addVocabSource(SEO_VOCAB_N2, 'JLPT-N2');
  addVocabSource(SEO_VOCAB_N1, 'JLPT-N1');

  addVocabSource(SEO_VOCAB_EIKEN_GRADE5, 'EIKEN-Grade5');
  addVocabSource(SEO_VOCAB_EIKEN_GRADE4, 'EIKEN-Grade4');
  addVocabSource(SEO_VOCAB_EIKEN_GRADE3, 'EIKEN-Grade3');
  addVocabSource(SEO_VOCAB_EIKEN_PRE2, 'EIKEN-Pre2');
  addVocabSource(SEO_VOCAB_EIKEN_GRADE2, 'EIKEN-Grade2');
  addVocabSource(SEO_VOCAB_EIKEN_PRE1, 'EIKEN-Pre1');

  addVocabSource(SEO_VOCAB_TOEIC_LEVEL500, 'TOEIC-Level500');
  addVocabSource(SEO_VOCAB_TOEIC_LEVEL600, 'TOEIC-Level600');
  addVocabSource(SEO_VOCAB_TOEIC_LEVEL700, 'TOEIC-Level700');
  addVocabSource(SEO_VOCAB_TOEIC_LEVEL800, 'TOEIC-Level800');
  addVocabSource(SEO_VOCAB_TOEIC_LEVEL900, 'TOEIC-Level900');

  addVocabSource(SEO_VOCAB_CEFR_A1, 'CEFR-A1');
  addVocabSource(SEO_VOCAB_CEFR_A2, 'CEFR-A2');
  addVocabSource(SEO_VOCAB_CEFR_B1, 'CEFR-B1');
  addVocabSource(SEO_VOCAB_CEFR_B2, 'CEFR-B2');
  addVocabSource(SEO_VOCAB_CEFR_C1, 'CEFR-C1');
  addVocabSource(SEO_VOCAB_CEFR_C2, 'CEFR-C2');
  addVocabSource(SEO_VOCAB_CEFR_C2PLUS, 'CEFR-C2PLUS');

  console.log(`Consolidated ${allVocabs.length} vocabulary items.`);

  const pairs = [];

  // Group by Romaji for Homonyms (同音異義語)
  console.log('Algorithmic scanner: Matching Homonyms...');
  const romajiGroups = new Map();
  allVocabs.forEach(v => {
    if (!romajiGroups.has(v.romaji)) romajiGroups.set(v.romaji, []);
    romajiGroups.get(v.romaji).push(v);
  });

  romajiGroups.forEach((group, romaji) => {
    if (group.length >= 2) {
      for (let i = 0; i < group.length; i++) {
        for (let j = i + 1; j < Math.min(group.length, i + 3); j++) { // Limit dense groupings to prevent combinatorial explosion
          if (group[i].word !== group[j].word) {
            pairs.push({ itemA: group[i], itemB: group[j], type: 'homonym' });
          }
        }
      }
    }
  });
  console.log(`Extracted ${pairs.length} Homonym comparison pairs.`);

  // Group by English keywords for Near-Synonyms (類義語)
  console.log('Algorithmic scanner: Matching Near-Synonyms...');
  const meaningGroups = new Map();
  allVocabs.forEach(v => {
    const tokens = v.meaning.toLowerCase().split(/,\s*|\/\s*|;\s*|\s+/).map(t => t.trim().replace(/[().]/g, ''));
    tokens.forEach(t => {
      // Exclude generic words to prevent noise (OOM / bad comparisons)
      if (t.length > 3 && !['with', 'from', 'this', 'that', 'have', 'make', 'take', 'some', 'good', 'essential', 'very'].includes(t)) {
        if (!meaningGroups.has(t)) meaningGroups.set(t, []);
        meaningGroups.get(t).push(v);
      }
    });
  });

  let synonymCount = 0;
  meaningGroups.forEach((group, token) => {
    if (group.length >= 2 && group.length <= 60) { // Capped at 60 to capture common words without generic noise
      for (let i = 0; i < group.length; i++) {
        for (let j = i + 1; j < Math.min(group.length, i + 8); j++) { // Increased search depth to 7 to find rich synonyms
          if (group[i].word !== group[j].word) {
            // Guardrail to prevent duplicate pairs or same romaji pairing (already homonyms)
            if (group[i].romaji !== group[j].romaji) {
              pairs.push({ itemA: group[i], itemB: group[j], type: 'synonym' });
              synonymCount++;
            }
          }
        }
      }
    }
  });
  console.log(`Extracted ${synonymCount} Near-Synonym comparison pairs.`);

  // Opposites / Antonyms (対義語)
  console.log('Algorithmic scanner: Matching Antonyms...');
  const opposities = [
    { a: 'new', b: 'old' },
    { a: 'easy', b: 'difficult' },
    { a: 'hard', b: 'easy' },
    { a: 'hot', b: 'cold' },
    { a: 'big', b: 'small' },
    { a: 'large', b: 'small' },
    { a: 'expensive', b: 'cheap' },
    { a: 'high', b: 'low' },
    { a: 'fast', b: 'slow' },
    { a: 'early', b: 'late' },
    { a: 'go', b: 'come' },
    { a: 'buy', b: 'sell' },
    { a: 'open', b: 'close' },
    { a: 'start', b: 'finish' },
    { a: 'up', b: 'down' },
    { a: 'left', b: 'right' },
    { a: 'front', b: 'back' },
    { a: 'before', b: 'after' },
    { a: 'first', b: 'last' },
    { a: 'inside', b: 'outside' },
    { a: 'long', b: 'short' },
    { a: 'tall', b: 'short' },
    { a: 'heavy', b: 'light' },
    { a: 'thick', b: 'thin' },
    { a: 'strong', b: 'weak' },
    { a: 'rich', b: 'poor' },
    { a: 'beautiful', b: 'ugly' },
    { a: 'clean', b: 'dirty' },
    { a: 'safe', b: 'dangerous' },
    { a: 'correct', b: 'incorrect' },
    { a: 'true', b: 'false' },
    { a: 'friend', b: 'enemy' },
    { a: 'love', b: 'hate' },
    { a: 'like', b: 'dislike' },
    { a: 'happy', b: 'sad' },
    { a: 'good', b: 'bad' },
    { a: 'win', b: 'lose' },
    { a: 'give', b: 'receive' },
    { a: 'give', b: 'take' },
    { a: 'ask', b: 'answer' },
    { a: 'live', b: 'die' },
    { a: 'push', b: 'pull' },
    { a: 'boy', b: 'girl' },
    { a: 'man', b: 'woman' },
    { a: 'husband', b: 'wife' },
    { a: 'father', b: 'mother' },
    { a: 'brother', b: 'sister' },
    { a: 'son', b: 'daughter' },
    { a: 'king', b: 'queen' },
    { a: 'warm', b: 'cool' },
    { a: 'dry', b: 'wet' },
    { a: 'day', b: 'night' },
    { a: 'morning', b: 'evening' },
    { a: 'afternoon', b: 'morning' },
    { a: 'summer', b: 'winter' },
    { a: 'spring', b: 'autumn' },
    { a: 'east', b: 'west' },
    { a: 'north', b: 'south' },
    { a: 'near', b: 'far' },
    { a: 'here', b: 'there' },
    { a: 'always', b: 'never' },
    { a: 'some', b: 'all' },
    { a: 'light', b: 'dark' },
    { a: 'black', b: 'white' },
    { a: 'red', b: 'blue' },
    { a: 'yes', b: 'no' },
    { a: 'sharp', b: 'dull' },
    { a: 'deep', b: 'shallow' },
    { a: 'wide', b: 'narrow' },
    { a: 'sweet', b: 'sour' },
    { a: 'sweet', b: 'bitter' },
    { a: 'loud', b: 'quiet' },
    { a: 'noisy', b: 'quiet' },
    { a: 'soft', b: 'hard' },
    { a: 'smooth', b: 'rough' },
    { a: 'tight', b: 'loose' },
    { a: 'quick', b: 'slow' },
    { a: 'clever', b: 'foolish' },
    { a: 'smart', b: 'stupid' },
    { a: 'intelligent', b: 'foolish' },
    { a: 'honest', b: 'dishonest' },
    { a: 'polite', b: 'rude' },
    { a: 'generous', b: 'stingy' }
  ];

  let antonymCount = 0;
  for (const op of opposities) {
    const listA = allVocabs.filter(v => v.meaning.toLowerCase().includes(op.a));
    const listB = allVocabs.filter(v => v.meaning.toLowerCase().includes(op.b));
    
    // Mix and match top candidates to form opposing pairs
    const sliceA = listA.slice(0, 15);
    const sliceB = listB.slice(0, 15);
    
    for (const itemA of sliceA) {
      for (const itemB of sliceB) {
        if (itemA.word !== itemB.word) {
          pairs.push({ itemA, itemB, type: 'antonym' });
          antonymCount++;
        }
      }
    }
  }
  console.log(`Extracted ${antonymCount} Antonym comparison pairs.`);

  // Deduplicate and cap the generation at 110,000 pairs (220,000 pages) to ensure absolute safety
  const seenPairs = new Set();
  const uniquePairs = [];
  
  for (const p of pairs) {
    const idPair1 = `${p.itemA.romaji}-vs-${p.itemB.romaji}`;
    const idPair2 = `${p.itemB.romaji}-vs-${p.itemA.romaji}`;
    if (!seenPairs.has(idPair1) && !seenPairs.has(idPair2)) {
      seenPairs.add(idPair1);
      uniquePairs.push(p);
    }
  }

  const finalPairs = uniquePairs.slice(0, 110000);
  console.log(`\n💎 Total Filtered and Unique Comparison Pairs to pre-render: ${finalPairs.length}`);


  let generatedCount = 0;
  
  for (let i = 0; i < finalPairs.length; i++) {
    const p = finalPairs[i];
    const slug = `${p.itemA.romaji}-vs-${p.itemB.romaji}`;
    
    try {
      const htmlJa = generateComparisonHtml(p.itemA, p.itemB, false, p.type, slug);
      const htmlEn = generateComparisonHtml(p.itemA, p.itemB, true, p.type, slug);
      
      fs.writeFileSync(path.join(OUTPUT_DIR, `${slug}.html`), htmlJa, 'utf-8');
      fs.writeFileSync(path.join(OUTPUT_DIR, `${slug}-en.html`), htmlEn, 'utf-8');
      
      generatedCount += 2;
      
      if ((i + 1) % 5000 === 0 || i === finalPairs.length - 1) {
        console.log(`Progress: (${i + 1}/${finalPairs.length}) - Pre-rendered ${generatedCount} static pages...`);
      }
    } catch (err) {
      console.error(`❌ Failed to write comparative page for ${slug}:`, err);
    }
  }

  const duration = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log('\n🦅 ==================================================== 🦅');
  console.log(`🎉 [COMPLETED] pre-rendered ${generatedCount} Comparative SEO pages in ${duration}s!`);
  console.log('🦅 ==================================================== 🦅');
}

main().catch(err => {
  console.error('Fatal error in Vocabulary Comparison Generator:', err);
  process.exit(1);
});
