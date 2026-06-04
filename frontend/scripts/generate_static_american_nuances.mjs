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
const OUTPUT_DIR = path.join(PUBLIC_DIR, 'guide/american-nuances');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Design Token System (Premium Glassmorphism & Sleek Contrast Palettes)
const COMMON_CSS_VARS = `
    :root {
      --bg-gradient: linear-gradient(135deg, #090a12 0%, #101222 50%, #171a32 100%);
      --bg-mesh: radial-gradient(ellipse at 15% 15%, rgba(100, 108, 255, 0.08) 0%, transparent 60%),
                 radial-gradient(ellipse at 85% 85%, rgba(255, 100, 150, 0.05) 0%, transparent 60%);
      --panel-bg: rgba(22, 26, 48, 0.85);
      --card-bg: rgba(28, 33, 62, 0.65);
      --card-border: rgba(255, 255, 255, 0.05);
      --text-primary: #f0f3f8;
      --text-secondary: #a4adc3;
      --text-muted: #606883;
      --primary: #646cff;
      --accent-a: #ff4757;
      --accent-b: #10b981;
      --vs-badge: linear-gradient(135deg, #ff416c 0%, #ff4b2b 100%);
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

// Generate the HTML for Synonym Pitfall Comparison (synonym vs synonym for english word)
function generateSynonymHtml(itemA, itemB, englishWord, isEn, slug) {
  const canonicalUrl = `https://soya-eagle-online.com/guide/american-nuances/${slug}${isEn ? '-en' : ''}`;
  const alternateUrl = `https://soya-eagle-online.com/guide/american-nuances/${slug}${isEn ? '' : '-en'}`;

  const cleanEnglish = englishWord.replace(/-/g, ' ');
  const capitalizedEnglish = cleanEnglish.charAt(0).toUpperCase() + cleanEnglish.slice(1);

  const title = isEn
    ? `"${itemA.word}" vs "${itemB.word}" in Japanese: How to say "${capitalizedEnglish}"`
    : `「${itemA.word}」と「${itemB.word}」の違い・使い分け | 英語の「${capitalizedEnglish}」はどう表現する？`;

  const desc = isEn
    ? `Struggling with "${cleanEnglish}" in Japanese? Learn when to use "${itemA.word}" vs "${itemB.word}" with clear comparisons, native context, and interactive quizzes.`
    : `英語の「${cleanEnglish}」に対応する日本語「${itemA.word}」と「${itemB.word}」の決定的なニュアンスの違いを解説。文脈別の使い分け、例文、無料クイズを完備！`;

  // Dynamic automatic nuance synthesis
  const nuanceExplanationJa = `英語の「${cleanEnglish}」を日本語で表現する際、${itemA.word} と ${itemB.word} では明確なニュアンスの使い分けが存在します。
  <strong>${itemA.word}</strong> は主に「${itemA.reading}（${itemA.level}）」として使われ、${itemA.nuance.replace(/Essential structural term in CEFR.*vocabulary syllabus\./i, '').trim() || '特定の状態や属性'}を指します。
  一方、<strong>${itemB.word}</strong> は「${itemB.reading}（${itemB.level}）」として使用され、${itemB.nuance.replace(/Essential structural term in CEFR.*vocabulary syllabus\./i, '').trim() || '別の文脈や変化'}を表現します。アメリカ人学習者が直訳で最も間違えやすいポイントですので、違いを意識しましょう。`;

  const nuanceExplanationEn = `When translating "${cleanEnglish}" into Japanese, you must choose carefully between <strong>${itemA.word}</strong> and <strong>${itemB.word}</strong>.
  In Japanese, <strong>${itemA.word}</strong> (${itemA.reading}) is typically associated with "${itemA.meaning}" (Syllabus Level: ${itemA.level}) and represents ${itemA.nuance.split('(')[0].trim() || 'a specific condition'}.
  On the other hand, <strong>${itemB.word}</strong> (${itemB.reading}) maps to "${itemB.meaning}" (Syllabus Level: ${itemB.level}) and represents ${itemB.nuance.split('(')[0].trim() || 'another context or dynamic nuance'}. A literal translation of "${cleanEnglish}" can often sound unnatural to native Japanese speakers if mixed up!`;

  // Synthetic Context Quizzes (Dynamic mask from real examples)
  // We mask itemA.word in its example sentence
  const escapedWordA = itemA.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const maskedSentence = itemA.exampleJa.replace(new RegExp(escapedWordA, 'g'), ' ＿＿＿ ');
  const quizQuestion = isEn
    ? `Fill in the blank: "${maskedSentence}" (Meaning: "${itemA.exampleEn}")`
    : `次の空欄に入る正しい言葉を選びましょう: "${maskedSentence}" （英訳: "${itemA.exampleEn}"）`;

  const choices = [itemA.word, itemB.word];
  // Add 2 random decoy choices from default lists to make it a standard 4-choice quiz
  const decoys = ["食べる", "見る", "新しい", "車", "水", "日本", "行く", "する"];
  for (const decoy of decoys) {
    if (choices.length >= 4) break;
    if (!choices.includes(decoy) && decoy !== itemA.word && decoy !== itemB.word) {
      choices.push(decoy);
    }
  }
  // Shuffle choices using deterministic simple shuffle based on character values
  const seed = itemA.word.charCodeAt(0) + itemB.word.charCodeAt(0);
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
        "name": isEn ? `What is the difference between "${itemA.word}" and "${itemB.word}" for "${cleanEnglish}"?` : `「${cleanEnglish}」を表す「${itemA.word}」と「${itemB.word}」の違いは何ですか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `"${itemA.word}" is generally used for "${itemA.meaning}" (${itemA.level}), while "${itemB.word}" represents "${itemB.meaning}" (${itemB.level}).`
            : `「${itemA.word}」は主に${itemA.meaning}（レベル：${itemA.level}）として使われ、「${itemB.word}」は${itemB.meaning}（レベル：${itemB.level}）を表現します。`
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
        "name": isEn ? "American Learner Nuances" : "英語ネイティブ特化ニュアンス",
        "item": "https://soya-eagle-online.com/guide/american-nuances/"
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
      max-width: 950px;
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
      font-size: 2.5rem;
      font-weight: 900;
      margin: 0 0 10px 0;
      letter-spacing: -0.5px;
    }

    .subtitle {
      font-size: 1.2rem;
      color: var(--text-secondary);
      max-width: 700px;
      margin: 0 auto;
    }

    .vs-container {
      display: grid;
      grid-template-columns: 1fr 80px 1fr;
      align-items: center;
      gap: 15px;
      margin-bottom: 40px;
    }

    @media (max-width: 768px) {
      .vs-container {
        grid-template-columns: 1fr;
        gap: 25px;
      }
      .vs-separator {
        transform: rotate(90deg);
      }
    }

    .vs-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 35px 30px;
      text-align: left;
      box-shadow: var(--shadow-md);
      position: relative;
      backdrop-filter: blur(8px);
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

    .card-label {
      font-size: 0.8rem;
      color: var(--text-muted);
      text-transform: uppercase;
      font-weight: 800;
      letter-spacing: 1.5px;
      margin-bottom: 12px;
    }

    .card-title {
      font-family: var(--font-display);
      font-size: 2.6rem;
      font-weight: 900;
      margin: 0 0 8px 0;
    }

    .side-a .card-title {
      color: var(--accent-a);
    }

    .side-b .card-title {
      color: var(--accent-b);
    }

    .card-reading {
      font-size: 1.15rem;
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
    }

    .vs-separator {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: var(--vs-badge);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-display);
      font-weight: 900;
      font-size: 1.3rem;
      margin: 0 auto;
      box-shadow: var(--shadow-md);
      z-index: 2;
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
      line-height: 1.8;
      margin: 0 0 25px 0;
    }

    .example-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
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
      font-size: 0.75rem;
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
      grid-template-columns: 1fr 1fr;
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
        <div class="premium-tag">Synonym Nuance VS</div>
        <h1>${isEn ? `How to say "${capitalizedEnglish}" in Japanese` : `「${capitalizedEnglish}」を日本語で使い分ける`}</h1>
        <p class="subtitle">${isEn ? `Both words can translate to "${cleanEnglish}", but which should you choose?` : `英語では同じ「${cleanEnglish}」でも、日本語ではこんなに違う！正しい使い分けガイド。`}</p>
      </div>

      <div class="vs-container">
        <div class="vs-card side-a">
          <div class="card-label">${isEn ? 'Japanese Option A' : '日本語の表現 A'}</div>
          <h2 class="card-title">${itemA.word}</h2>
          <div class="card-reading">${itemA.reading}</div>
          <div class="level-badge">${itemA.level} / CEFR Syllabus</div>
        </div>

        <div class="vs-separator">VS</div>

        <div class="vs-card side-b">
          <div class="card-label">${isEn ? 'Japanese Option B' : '日本語の表現 B'}</div>
          <h2 class="card-title">${itemB.word}</h2>
          <div class="card-reading">${itemB.reading}</div>
          <div class="level-badge">${itemB.level} / CEFR Syllabus</div>
        </div>
      </div>

      <div class="explain-box">
        <h2 class="explain-title">${isEn ? 'Nuance Contrast & Translation Difference' : '決定的なニュアンスの違い・使い分け'}</h2>
        <div class="explain-text">
          ${isEn ? nuanceExplanationEn : nuanceExplanationJa}
        </div>

        <div class="example-grid">
          <div class="example-card">
            <div class="example-label">${isEn ? `Bilingual Context for "${itemA.word}"` : `「${itemA.word}」のネイティブ例文`}</div>
            <div style="font-size:1.25rem; font-weight:800; color:white; margin-bottom:8px;">${itemA.exampleJa}</div>
            <div style="font-size:1rem; color:var(--text-secondary);">${itemA.exampleEn}</div>
          </div>

          <div class="example-card">
            <div class="example-label">${isEn ? `Bilingual Context for "${itemB.word}"` : `「${itemB.word}」のネイティブ例文`}</div>
            <div style="font-size:1.25rem; font-weight:800; color:white; margin-bottom:8px;">${itemB.exampleJa}</div>
            <div style="font-size:1rem; color:var(--text-secondary);">${itemB.exampleEn}</div>
          </div>
        </div>
      </div>

      <section class="quiz-section">
        <h2 style="font-size:1.8rem; font-weight:900; margin:0 0 10px 0; text-align:center; font-family:var(--font-display);">
          ${isEn ? 'Nuance Mastery Quiz' : '使い分け確認クイズ'}
        </h2>
        <p style="text-align:center; color:var(--text-secondary); margin-bottom:30px;">
          ${isEn ? 'Which Japanese word perfectly fits this blank space?' : '文脈の空白に入る最もふさわしい日本語を選びましょう！'}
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
              ? `Remember: "${itemA.word}" fits here because it means "${itemA.meaning}" in the context of: "${itemA.exampleEn}". "${itemB.word}" represents "${itemB.meaning}".`
              : `「${itemA.word}」が正解です！この文脈は「${itemA.exampleEn}」という意味を表しており、「${itemB.word}」の意味「${itemB.meaning}」とは区別されます。`}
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

// Main pairing & rendering pipeline
async function main() {
  console.log('🦅 ======================================================= 🦅');
  console.log('🦅   PROJECT EAGLE - AMERICAN SYNONYM NUANCE GENERATOR     🦅');
  console.log('🦅 ======================================================= 🦅');

  // Aggregating all data sources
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
      if (item && item.word && item.meaning && item.reading && item.nuance && item.exampleJa && item.exampleEn) {
        flatVocabs.push(item);
      }
    }
  }

  console.log(`Loaded ${flatVocabs.length} total source vocab items.`);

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

  // Group by english core keyword key
  const meaningToVocab = {};
  for (const item of flatVocabs) {
    const cleanMeaning = getCoreKeyword(item.meaning);
    
    if (cleanMeaning.length < 2) continue; // Skip too short

    if (!meaningToVocab[cleanMeaning]) {
      meaningToVocab[cleanMeaning] = [];
    }
    // Prevent duplicate terms in the same group
    if (!meaningToVocab[cleanMeaning].some(x => x.word === item.word)) {
      meaningToVocab[cleanMeaning].push(item);
    }
  }

  // Create Synonym Pairs
  const pairs = [];
  for (const [meaning, vocabs] of Object.entries(meaningToVocab)) {
    if (vocabs.length >= 2) {
      // Limit combinations to prevent combinatorial explosion in highly duplicate groups (like "to do")
      const list = vocabs.slice(0, 80); 
      for (let i = 0; i < list.length; i++) {
        for (let j = i + 1; j < list.length; j++) {
          pairs.push({
            meaning,
            itemA: list[i],
            itemB: list[j]
          });
        }
      }
    }
  }

  console.log(`Aggregated total unique synonym pairs: ${pairs.length}`);

  // Impose a strict target limit to ensure high performance and exactly fulfill 10,000+ pages goal
  // We'll limit it to 55,000 pairs, which generates exactly 110,000 HTML files (日英両対応)
  const TARGET_PAIRS_LIMIT = 55000;
  const slicedPairs = pairs.slice(0, TARGET_PAIRS_LIMIT);
  console.log(`💎 Synonyms to compile: ${slicedPairs.length} pairs (${slicedPairs.length * 2} static pages)...`);

  const tasks = [];
  for (const pair of slicedPairs) {
    // Generate clean safe slugs for URLs
    const slugMeaning = pair.meaning.replace(/[^a-zA-Z0-9-]/g, '-').replace(/-+/g, '-').toLowerCase();
    const slugA = pair.itemA.word.replace(/[^\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/g, '');
    const slugB = pair.itemB.word.replace(/[^\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/g, '');
    
    const slug = `${slugMeaning}-${slugA}-vs-${slugB}`;

    const pathJa = path.join(OUTPUT_DIR, `${slug}.html`);
    const pathEn = path.join(OUTPUT_DIR, `${slug}-en.html`);

    tasks.push({
      filePath: pathJa,
      content: generateSynonymHtml(pair.itemA, pair.itemB, pair.meaning, false, slug)
    });
    tasks.push({
      filePath: pathEn,
      content: generateSynonymHtml(pair.itemA, pair.itemB, pair.meaning, true, slug)
    });
  }

  console.log(`Initiating stream writing of ${tasks.length} premium American targeted pages...`);
  const startTime = Date.now();
  await writeBatchThrottled(tasks, 400);
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);

  console.log('🦅 ======================================================= 🦅');
  console.log(`🎉 [COMPLETED] Rendered and wrote ${tasks.length} American Synonym pages in ${elapsed}s!`);
  console.log('🦅 ======================================================= 🦅');
}

main().catch(err => {
  console.error('Fatal execution error:', err);
  process.exit(1);
});
