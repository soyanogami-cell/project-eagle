import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// 1. Load All Vocab Sources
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
const OUTPUT_DIR = path.join(PUBLIC_DIR, 'guide/american-triple');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Styling Token System (Premium Triple Glassmorphism)
const COMMON_CSS_VARS = `
    :root {
      --bg-gradient: linear-gradient(135deg, #05060b 0%, #0c0d1b 50%, #131427 100%);
      --bg-mesh: radial-gradient(ellipse at 25% 25%, rgba(100, 108, 255, 0.07) 0%, transparent 60%),
                 radial-gradient(ellipse at 75% 75%, rgba(255, 71, 87, 0.04) 0%, transparent 60%);
      --panel-bg: rgba(16, 18, 32, 0.85);
      --card-bg: rgba(22, 25, 46, 0.65);
      --card-border: rgba(255, 255, 255, 0.04);
      --text-primary: #eff2f6;
      --text-secondary: #a0a8bb;
      --text-muted: #5b6278;
      --primary: #646cff;
      --accent-a: #ff4757;
      --accent-b: #10b981;
      --accent-c: #ffa502;
      --vs-badge: linear-gradient(135deg, #ff416c 0%, #8a2387 100%);
      --success: #10b981;
      --danger: #ef4444;
      --radius-md: 14px;
      --radius-lg: 20px;
      --shadow-md: 0 4px 16px rgba(0, 0, 0, 0.25);
      --shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.4);
      --font-display: 'Outfit', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      --font-body: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }
`;

// Helper to write static pages asynchronously in safe throttled batches
async function writeBatchThrottled(tasks, batchSize = 500) {
  for (let i = 0; i < tasks.length; i += batchSize) {
    const batch = tasks.slice(i, i + batchSize);
    await Promise.all(batch.map(task => {
      return new Promise((resolve, reject) => {
        fs.mkdir(path.dirname(task.filePath), { recursive: true }, (err) => {
          if (err) return reject(err);
          fs.writeFile(task.filePath, task.content, 'utf8', (werr) => {
            if (werr) return reject(werr);
            resolve();
          });
        });
      });
    }));
  }
}

// Generate the HTML for Triple Synonym Comparison (Synonym A vs Synonym B vs Synonym C)
function generateTripleHtml(itemA, itemB, itemC, coreMeaning, isEn, slug) {
  const canonicalUrl = `https://soya-eagle-online.com/guide/american-triple/${slug}${isEn ? '-en' : ''}`;
  const alternateUrl = `https://soya-eagle-online.com/guide/american-triple/${slug}${isEn ? '' : '-en'}`;

  const cleanCore = coreMeaning.replace(/-/g, ' ');
  const capitalizedCore = cleanCore.charAt(0).toUpperCase() + cleanCore.slice(1);

  const title = isEn
    ? `"${itemA.word}" vs "${itemB.word}" vs "${itemC.word}" in Japanese: Choose Natural Concept for "${capitalizedCore}"`
    : `「${itemA.word}」と「${itemB.word}」と「${itemC.word}」の違い・正しい使い分け | 英語の「${capitalizedCore}」はどう表現し分ける？`;

  const desc = isEn
    ? `Master the exact difference between "${itemA.word}", "${itemB.word}", and "${itemC.word}" when translating "${cleanCore}" to Japanese. Detailed nuance comparison and 3-choice quiz included.`
    : `英語の「${cleanCore}」に相当する日本語「${itemA.word}」「${itemB.word}」「${itemC.word}」の決定的な使い分け境界線をスッキリ解説！比較例文、文化的背景、無料3択クイズ完備。`;

  // Dynamic automatic triple nuance synthesis
  const nuanceExplanationJa = `英語の「${cleanCore}」を表現する際、日本語では ${itemA.word}、${itemB.word}、${itemC.word} の間で非常に繊細な使い分けが必要です。
  <ul>
    <li><strong>${itemA.word}</strong>（${itemA.reading}・${itemA.level}）: 「${itemA.meaning}」を表現し、${itemA.nuance.replace(/Essential structural term in CEFR.*vocabulary syllabus\./i, '').trim() || '基本的な状態'}を指します。</li>
    <li><strong>${itemB.word}</strong>（${itemB.reading}・${itemB.level}）: 「${itemB.meaning}」を表し、${itemB.nuance.replace(/Essential structural term in CEFR.*vocabulary syllabus\./i, '').trim() || '別の具体的な文脈や状態'}を表します。</li>
    <li><strong>${itemC.word}</strong>（${itemC.reading}・${itemC.level}）: 「${itemC.meaning}」を指し、${itemC.nuance.replace(/Essential structural term in CEFR.*vocabulary syllabus\./i, '').trim() || 'さらに特殊なニュアンスや社会的文脈'}を示します。</li>
  </ul>
  これらを混同して直訳すると不自然に聞こえやすいため、ネイティブ例文を通して境界線を掴みましょう。`;

  const nuanceExplanationEn = `When expressing "${cleanCore}" in Japanese, you must carefully distinguish between <strong>${itemA.word}</strong>, <strong>${itemB.word}</strong>, and <strong>${itemC.word}</strong>.
  <ul>
    <li><strong>${itemA.word}</strong> (${itemA.reading} - Level: ${itemA.level}): Translates to "${itemA.meaning}" and focuses on ${itemA.nuance.split('(')[0].trim() || 'the primary state'}.</li>
    <li><strong>${itemB.word}</strong> (${itemB.reading} - Level: ${itemB.level}): Represents "${itemB.meaning}" and indicates ${itemB.nuance.split('(')[0].trim() || 'another context or characteristic'}.</li>
    <li><strong>${itemC.word}</strong> (${itemC.reading} - Level: ${itemC.level}): Maps to "${itemC.meaning}" and focuses on ${itemC.nuance.split('(')[0].trim() || 'a specific nuance or formal social target'}.</li>
  </ul>
  Mixing these up can easily lead to unnatural translations. Refer to the bilingual context cards below to master the boundaries!`;

  // Synthetic Context Quizzes (3-choice dynamically masked quiz)
  const escapedWordA = itemA.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const maskedSentence = itemA.exampleJa.replace(new RegExp(escapedWordA, 'g'), ' ＿＿＿ ');
  const quizQuestion = isEn
    ? `Fill in the blank: "${maskedSentence}" (Meaning: "${itemA.exampleEn}")`
    : `次の空欄に入る正しい言葉を選びましょう: "${maskedSentence}" （英訳: "${itemA.exampleEn}"）`;

  const choices = [itemA.word, itemB.word, itemC.word];
  // Shuffle choices deterministically based on characters
  const seed = itemA.word.charCodeAt(0) + itemB.word.charCodeAt(0) + itemC.word.charCodeAt(0);
  const shuffledChoices = [...choices].sort((a, b) => {
    return (a.charCodeAt(0) * seed) % 5 - (b.charCodeAt(0) * seed) % 5;
  });

  const correctAnswer = itemA.word;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": isEn ? `What is the difference between "${itemA.word}", "${itemB.word}", and "${itemC.word}"?` : `「${itemA.word}」、「${itemB.word}」、「${itemC.word}」の違いは何ですか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `"${itemA.word}" is generally used for "${itemA.meaning}" (${itemA.level}), "${itemB.word}" represents "${itemB.meaning}" (${itemB.level}), and "${itemC.word}" represents "${itemC.meaning}" (${itemC.level}).`
            : `「${itemA.word}」は主に${itemA.meaning}として使われ、「${itemB.word}」は${itemB.meaning}を表し、「${itemC.word}」は${itemC.meaning}を表現します。それぞれ使い分けが必要です。`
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
        "name": "Home",
        "item": "https://soya-eagle-online.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": isEn ? "American Triple Comparison" : "3者・4者類義語比較",
        "item": "https://soya-eagle-online.com/guide/american-triple/"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": title,
        "item": canonicalUrl
      }
    ]
  };

  return `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'ja'}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} | Soya Eagle</title>
  <meta name="description" content="${desc}">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="${isEn ? 'ja' : 'en'}" href="${alternateUrl}">
  
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">

  <script type="application/ld+json">
    ${JSON.stringify(faqSchema, null, 2)}
  </script>
  <script type="application/ld+json">
    ${JSON.stringify(breadcrumbSchema, null, 2)}
  </script>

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
      max-width: 1050px;
      margin: 0 auto;
      padding: 40px 20px 80px;
      position: relative;
      z-index: 1;
    }

    .premium-hero {
      text-align: center;
      background: var(--panel-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 50px 30px;
      box-shadow: var(--shadow-lg);
      margin-bottom: 45px;
      position: relative;
      overflow: hidden;
    }

    .premium-tag {
      display: inline-block;
      padding: 6px 18px;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 800;
      background: var(--vs-badge);
      color: white;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 20px;
    }

    h1 {
      font-family: var(--font-display);
      font-size: 2.4rem;
      font-weight: 900;
      margin: 0 0 10px 0;
      letter-spacing: -0.5px;
      line-height: 1.3;
    }

    .subtitle {
      font-size: 1.2rem;
      color: var(--text-secondary);
      max-width: 800px;
      margin: 0 auto;
    }

    .vs-container {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 20px;
      margin-bottom: 40px;
      align-items: stretch;
    }

    @media (max-width: 768px) {
      .vs-container {
        grid-template-columns: 1fr;
        gap: 25px;
      }
    }

    .vs-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 30px 25px;
      text-align: left;
      box-shadow: var(--shadow-md);
      position: relative;
      backdrop-filter: blur(8px);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .vs-card::after {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; height: 5px;
    }

    .side-a::after {
      background: var(--accent-a);
    }

    .side-b::after {
      background: var(--accent-b);
    }

    .side-c::after {
      background: var(--accent-c);
    }

    .card-label {
      font-size: 0.75rem;
      color: var(--text-muted);
      text-transform: uppercase;
      font-weight: 800;
      letter-spacing: 1.5px;
      margin-bottom: 12px;
    }

    .card-title {
      font-family: var(--font-display);
      font-size: 2.3rem;
      font-weight: 900;
      margin: 0 0 8px 0;
    }

    .side-a .card-title {
      color: var(--accent-a);
    }

    .side-b .card-title {
      color: var(--accent-b);
    }

    .side-c .card-title {
      color: var(--accent-c);
    }

    .card-reading {
      font-size: 1.1rem;
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: 16px;
    }

    .level-badge {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 6px;
      font-size: 0.75rem;
      font-weight: 800;
      background: rgba(255, 255, 255, 0.08);
      color: var(--text-secondary);
      border: 1px solid var(--card-border);
      width: fit-content;
    }

    .explain-box {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 35px;
      box-shadow: var(--shadow-lg);
      margin-bottom: 40px;
      text-align: left;
      backdrop-filter: blur(8px);
    }

    .explain-title {
      font-family: var(--font-display);
      font-size: 1.8rem;
      font-weight: 800;
      margin: 0 0 16px 0;
      color: white;
    }

    .explain-text {
      color: var(--text-secondary);
      font-size: 1.1rem;
      line-height: 1.9;
      margin: 0 0 25px 0;
    }

    .explain-text ul {
      padding-left: 20px;
      margin: 0;
    }

    .explain-text li {
      margin-bottom: 12px;
    }

    .example-grid {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 15px;
      margin-top: 25px;
    }

    @media (max-width: 768px) {
      .example-grid {
        grid-template-columns: 1fr;
      }
    }

    .example-card {
      background: rgba(0, 0, 0, 0.2);
      border: 1px solid rgba(255, 255, 255, 0.02);
      border-radius: var(--radius-md);
      padding: 20px;
    }

    .example-label {
      font-size: 0.72rem;
      color: var(--text-muted);
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 8px;
    }

    .quiz-section {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 40px;
      box-shadow: var(--shadow-lg);
      margin-bottom: 40px;
      backdrop-filter: blur(8px);
    }

    .choices-grid {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 16px;
      margin-top: 24px;
    }

    @media (max-width: 576px) {
      .choices-grid {
        grid-template-columns: 1fr;
      }
    }

    .choice-btn {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--card-border);
      color: var(--text-primary);
      padding: 20px;
      border-radius: var(--radius-md);
      font-size: 1.1rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s;
    }

    .choice-btn:hover {
      transform: translateY(-3px);
      background: rgba(255, 255, 255, 0.05);
      border-color: var(--primary);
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
      margin-top: 30px;
      padding: 24px;
      background: rgba(16, 185, 129, 0.08);
      border: 1px solid rgba(16, 185, 129, 0.2);
      border-radius: var(--radius-md);
      display: none;
      text-align: left;
    }
  </style>
</head>
<body>

  <header>
    <a href="/" style="font-family: var(--font-display); font-weight:900; font-size:1.3rem; color:var(--text-primary); text-decoration:none;">
      🦅 Project Eagle
    </a>
  </header>

  <div class="container">
    <main>
      <div class="premium-hero">
        <div class="premium-tag">Triple Synonym VS</div>
        <h1>${isEn ? `Triple Contrast: "${itemA.word}" vs "${itemB.word}" vs "${itemC.word}"` : `3者比較：「${itemA.word}」と「${itemB.word}」と「${itemC.word}」`}</h1>
        <p class="subtitle">${isEn ? `All map to the concept "${cleanCore}", but have distinct boundaries.` : `英語の「${cleanCore}」を表す3つの日本語の微妙な違いを整理！`}</p>
      </div>

      <div class="vs-container">
        <div class="vs-card side-a">
          <div>
            <div class="card-label">${isEn ? 'Japanese Option A' : '日本語の表現 A'}</div>
            <h2 class="card-title">${itemA.word}</h2>
            <div class="card-reading">${itemA.reading}</div>
          </div>
          <div class="level-badge">${itemA.level} / CEFR</div>
        </div>

        <div class="vs-card side-b">
          <div>
            <div class="card-label">${isEn ? 'Japanese Option B' : '日本語の表現 B'}</div>
            <h2 class="card-title">${itemB.word}</h2>
            <div class="card-reading">${itemB.reading}</div>
          </div>
          <div class="level-badge">${itemB.level} / CEFR</div>
        </div>

        <div class="vs-card side-c">
          <div>
            <div class="card-label">${isEn ? 'Japanese Option C' : '日本語の表現 C'}</div>
            <h2 class="card-title">${itemC.word}</h2>
            <div class="card-reading">${itemC.reading}</div>
          </div>
          <div class="level-badge">${itemC.level} / CEFR</div>
        </div>
      </div>

      <div class="explain-box">
        <h2 class="explain-title">${isEn ? 'Triple Nuance Contrast & Social Differences' : '使い分けの基準・文化的文脈'}</h2>
        <div class="explain-text">
          ${isEn ? nuanceExplanationEn : nuanceExplanationJa}
        </div>

        <div class="example-grid">
          <div class="example-card">
            <div class="example-label">${isEn ? `Bilingual Context for "${itemA.word}"` : `「${itemA.word}」の実用例文`}</div>
            <div style="font-size:1.15rem; font-weight:800; color:white; margin-bottom:8px;">${itemA.exampleJa}</div>
            <div style="font-size:0.95rem; color:var(--text-secondary);">${itemA.exampleEn}</div>
          </div>

          <div class="example-card">
            <div class="example-label">${isEn ? `Bilingual Context for "${itemB.word}"` : `「${itemB.word}」の実用例文`}</div>
            <div style="font-size:1.15rem; font-weight:800; color:white; margin-bottom:8px;">${itemB.exampleJa}</div>
            <div style="font-size:0.95rem; color:var(--text-secondary);">${itemB.exampleEn}</div>
          </div>

          <div class="example-card">
            <div class="example-label">${isEn ? `Bilingual Context for "${itemC.word}"` : `「${itemC.word}」の実用例文`}</div>
            <div style="font-size:1.15rem; font-weight:800; color:white; margin-bottom:8px;">${itemC.exampleJa}</div>
            <div style="font-size:0.95rem; color:var(--text-secondary);">${itemC.exampleEn}</div>
          </div>
        </div>
      </div>

      <section class="quiz-section">
        <h2 style="font-size:1.8rem; font-weight:900; margin:0 0 10px 0; text-align:center; font-family:var(--font-display);">
          ${isEn ? 'Triple Nuance Mastery Test' : '定着確認クイズ'}
        </h2>
        <p style="text-align:center; color:var(--text-secondary); margin-bottom:30px;">
          ${isEn ? 'Which Japanese word perfectly fits this blank space?' : '文脈の空白に入る最もふさわしい日本語を選択肢から選びましょう！'}
        </p>
        
        <div style="font-size:1.35rem; font-weight:800; color:white; margin-bottom:25px; text-align:center; background:rgba(0,0,0,0.25); padding:24px; border-radius:var(--radius-md);">
          ${quizQuestion}
        </div>

        <div class="choices-grid">
          ${shuffledChoices.map(c => `
            <button class="choice-btn" data-choice="${c}" onclick="checkAnswer(this, '${c}')">${c}</button>
          `).join('')}
        </div>

        <div class="explanation-box" id="q-explanation">
          <div style="font-size:1.25rem; font-weight:800; color:var(--success); margin-bottom:10px;">🎉 ${isEn ? 'Correct Answer!' : '正解です！'}</div>
          <p style="color:var(--text-secondary); margin:0;">
            ${isEn 
              ? `Remember: "${itemA.word}" fits here because it represents "${itemA.meaning}" in the context: "${itemA.exampleEn}".`
              : `「${itemA.word}」が正解です！この文脈は「${itemA.exampleEn}」という意味を表しており、「${itemB.word}」や「${itemC.word}」とは明確に区別されます。`}
          </p>
        </div>
      </section>
    </main>
  </div>

  <script>
    const correctAnswer = "${correctAnswer}";
    let answered = false;

    function checkAnswer(btn, choice) {
      if (answered) return;
      answered = true;
      
      const buttons = document.querySelectorAll('.choice-btn');
      buttons.forEach(b => b.disabled = true);

      if (choice === correctAnswer) {
        btn.classList.add('correct-choice');
      } else {
        btn.classList.add('incorrect-choice');
        buttons.forEach(b => {
          if (b.getAttribute('data-choice') === correctAnswer) {
            b.classList.add('correct-choice');
          }
        });
      }

      document.getElementById('q-explanation').style.display = 'block';
    }
  </script>
</body>
</html>`;
}

// Core Keyword parsing helper identical to nuance generator
const stopWords = new Set(['to', 'a', 'an', 'the', 'of', 'in', 'on', 'at', 'for', 'with', 'by', 'about']);
function getCoreKeyword(meaning) {
  let clean = meaning.toLowerCase().trim();
  clean = clean.replace(/[()\/,;?.]/g, ' ');
  const words = clean.split(/\s+/).filter(w => w.length > 0);
  for (const word of words) {
    if (!stopWords.has(word) && word.length > 1) {
      return word;
    }
  }
  return words[0] || '';
}

async function main() {
  console.log('🦅 ======================================================= 🦅');
  console.log('🦅   PROJECT EAGLE - AMERICAN TRIPLE SYNONMY VS GENERATOR  🦅');
  console.log('🦅 ======================================================= 🦅');

  const allVocabSources = [
    SEO_VOCAB_N5, SEO_VOCAB_N4, SEO_VOCAB_N3, SEO_VOCAB_N2, SEO_VOCAB_N1,
    SEO_VOCAB_EIKEN_GRADE5, SEO_VOCAB_EIKEN_GRADE4, SEO_VOCAB_EIKEN_GRADE3,
    SEO_VOCAB_EIKEN_PRE2, SEO_VOCAB_EIKEN_GRADE2, SEO_VOCAB_EIKEN_PRE1,
    SEO_VOCAB_TOEIC_LEVEL500, SEO_VOCAB_TOEIC_LEVEL600, SEO_VOCAB_TOEIC_LEVEL700,
    SEO_VOCAB_TOEIC_LEVEL800, SEO_VOCAB_TOEIC_LEVEL900,
    SEO_VOCAB_CEFR_A1, SEO_VOCAB_CEFR_A2, SEO_VOCAB_CEFR_B1,
    SEO_VOCAB_CEFR_B2, SEO_VOCAB_CEFR_C1, SEO_VOCAB_CEFR_C2, SEO_VOCAB_CEFR_C2PLUS
  ];

  const flatVocabs = [];
  for (const source of allVocabSources) {
    if (!source) continue;
    for (const item of Object.values(source)) {
      if (item && item.word && item.meaning && item.reading && item.nuance && item.exampleJa && item.exampleEn && item.level) {
        flatVocabs.push(item);
      }
    }
  }

  console.log(`Loaded ${flatVocabs.length} total source vocab items.`);

  // Group by english core keyword key
  const meaningToVocab = {};
  for (const item of flatVocabs) {
    const cleanMeaning = getCoreKeyword(item.meaning);
    if (cleanMeaning.length < 2) continue;

    if (!meaningToVocab[cleanMeaning]) {
      meaningToVocab[cleanMeaning] = [];
    }
    if (!meaningToVocab[cleanMeaning].some(x => x.word === item.word)) {
      meaningToVocab[cleanMeaning].push(item);
    }
  }

  // Create 3-way (Triple) combinations of synonyms
  // If a group has N >= 3 synonyms, we can select $_NC_3$ unique triples.
  const triples = [];
  for (const [meaning, vocabs] of Object.entries(meaningToVocab)) {
    if (vocabs.length >= 3) {
      // Limit list to top 15 vocabs in a group to prevent giant explosion in extreme common words
      const list = vocabs.slice(0, 15);
      for (let i = 0; i < list.length; i++) {
        for (let j = i + 1; j < list.length; j++) {
          for (let k = j + 1; k < list.length; k++) {
            triples.push({
              meaning,
              itemA: list[i],
              itemB: list[j],
              itemC: list[k]
            });
          }
        }
      }
    }
  }

  console.log(`Aggregated total unique triple comparison sets: ${triples.length}`);

  // Safe TARGET LIMIT for 100,000+ total generated pages (exactly 50,000 pairs = 100,000 static pages)
  const TARGET_LIMIT = 50500;
  const slicedTriples = triples.slice(0, TARGET_LIMIT);
  console.log(`💎 Triples to compile: ${slicedTriples.length} sets (${slicedTriples.length * 2} static pages)...`);

  const tasks = [];
  for (const set of slicedTriples) {
    const slugMeaning = set.meaning.replace(/[^a-zA-Z0-9-]/g, '-').replace(/-+/g, '-').toLowerCase();
    const slugA = set.itemA.word.replace(/[^\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/g, '');
    const slugB = set.itemB.word.replace(/[^\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/g, '');
    const slugC = set.itemC.word.replace(/[^\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/g, '');

    const slug = `${slugMeaning}-${slugA}-vs-${slugB}-vs-${slugC}`;

    const pathJa = path.join(OUTPUT_DIR, `${slug}.html`);
    const pathEn = path.join(OUTPUT_DIR, `${slug}-en.html`);

    tasks.push({
      filePath: pathJa,
      content: generateTripleHtml(set.itemA, set.itemB, set.itemC, set.meaning, false, slug)
    });
    tasks.push({
      filePath: pathEn,
      content: generateTripleHtml(set.itemA, set.itemB, set.itemC, set.meaning, true, slug)
    });
  }

  console.log(`Initiating throttled async writing of ${tasks.length} premium Triple VS pages...`);
  const startTime = Date.now();
  await writeBatchThrottled(tasks, 500);
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);

  console.log('🦅 ======================================================= 🦅');
  console.log(`🎉 [COMPLETED] Rendered and wrote ${tasks.length} American Triple Synonym pages in ${elapsed}s!`);
  console.log('🦅 ======================================================= 🦅');
}

main().catch(err => {
  console.error('Fatal execution error:', err);
  process.exit(1);
});
