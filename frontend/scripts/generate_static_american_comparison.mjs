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
const OUTPUT_DIR = path.join(PUBLIC_DIR, 'guide/american-comparison');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Styling Token System (Premium Glassmorphism & High Contrast)
const COMMON_CSS_VARS = `
    :root {
      --bg-gradient: linear-gradient(135deg, #07080f 0%, #0d0f1e 50%, #15172b 100%);
      --bg-mesh: radial-gradient(ellipse at 20% 20%, rgba(100, 108, 255, 0.08) 0%, transparent 60%),
                 radial-gradient(ellipse at 80% 80%, rgba(255, 100, 150, 0.05) 0%, transparent 60%);
      --panel-bg: rgba(18, 21, 38, 0.85);
      --card-bg: rgba(24, 28, 52, 0.65);
      --card-border: rgba(255, 255, 255, 0.05);
      --text-primary: #f0f3f8;
      --text-secondary: #a4adc3;
      --text-muted: #606883;
      --primary: #646cff;
      --accent-a: #ff4757;
      --accent-b: #ffa502;
      --vs-badge: linear-gradient(135deg, #646cff 0%, #ff4757 100%);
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

// Generate the HTML for American Synonym Comparison
function generateComparisonHtml(itemA, itemB, isEn, slug) {
  const canonicalUrl = `https://soya-eagle-online.com/guide/american-comparison/${slug}${isEn ? '-en' : ''}`;
  const alternateUrl = `https://soya-eagle-online.com/guide/american-comparison/${slug}${isEn ? '' : '-en'}`;

  const title = isEn
    ? `"${itemA.word}" vs "${itemB.word}" in Japanese: Differences & Nuance Comparison`
    : `「${itemA.word}」と「${itemB.word}」の違い・使い分け | ニュアンス・実用例文・無料テスト`;

  const desc = isEn
    ? `Learn the exact difference between "${itemA.word}" (${itemA.meaning}) and "${itemB.word}" (${itemB.meaning}) in Japanese. Comparative examples, explanations, and quizzes included.`
    : `日本語の類義語「${itemA.word}」と「${itemB.word}」の決定的なニュアンスの違いと使い分けをマスター。実用的な比較例文、文化的背景、無料確認テストを完備！`;

  // Dynamic automatic nuance synthesis
  const nuanceExplanationJa = `日本語の「${itemA.word}」と「${itemB.word}」は、非常に似ていますが異なる文脈で使用されます。
  <strong>${itemA.word}</strong>（${itemA.reading}）は「${itemA.meaning}」を意味し、${itemA.nuance.replace(/Essential structural term in CEFR.*vocabulary syllabus\./i, '').trim() || '基本的な状態や属性'}を指します。
  対照的に、<strong>${itemB.word}</strong>（${itemB.reading}）は「${itemB.meaning}」を指し、${itemB.nuance.replace(/Essential structural term in CEFR.*vocabulary syllabus\./i, '').trim() || '別の特定の状況やニュアンス'}を表現します。状況に応じて正しく使い分けましょう。`;

  const nuanceExplanationEn = `In Japanese, both <strong>${itemA.word}</strong> and <strong>${itemB.word}</strong> are often translated to English but have distinct usages.
  <strong>${itemA.word}</strong> (${itemA.reading}) represents "${itemA.meaning}" (Level: ${itemA.level}) and typically represents ${itemA.nuance.split('(')[0].trim() || 'a primary condition'}.
  On the other hand, <strong>${itemB.word}</strong> (${itemB.reading}) translates to "${itemB.meaning}" (Level: ${itemB.level}) and is used for ${itemB.nuance.split('(')[0].trim() || 'another context or target'}. Mixing these up can sound unnatural to native Japanese speakers!`;

  // Synthetic Context Quizzes (Dynamic mask from real examples)
  const escapedWordA = itemA.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const maskedSentence = itemA.exampleJa.replace(new RegExp(escapedWordA, 'g'), ' ＿＿＿ ');
  const quizQuestion = isEn
    ? `Fill in the blank: "${maskedSentence}" (Meaning: "${itemA.exampleEn}")`
    : `次の空欄に入る正しい言葉を選びましょう: "${maskedSentence}" （英訳: "${itemA.exampleEn}"）`;

  const choices = [itemA.word, itemB.word];
  const decoys = ["食べる", "見る", "新しい", "車", "水", "行く", "する"];
  for (const decoy of decoys) {
    if (choices.length >= 4) break;
    if (!choices.includes(decoy) && decoy !== itemA.word && decoy !== itemB.word) {
      choices.push(decoy);
    }
  }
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
        "name": isEn ? `What is the difference between "${itemA.word}" and "${itemB.word}"?` : `「${itemA.word}」と「${itemB.word}」の違いは何ですか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `"${itemA.word}" represents "${itemA.meaning}" (${itemA.level}), while "${itemB.word}" represents "${itemB.meaning}" (${itemB.level}).`
            : `「${itemA.word}」は${itemA.meaning}（レベル：${itemA.level}）を意味し、「${itemB.word}」は${itemB.meaning}（レベル：${itemB.level}）を表します。`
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
        "name": isEn ? "American Comparison" : "特化型日本語類義語比較",
        "item": "https://soya-eagle-online.com/guide/american-comparison/"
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
        <div class="premium-tag">Synonym Comparison</div>
        <h1>${isEn ? `The Nuance Difference: "${itemA.word}" vs "${itemB.word}"` : `類義語比較：「${itemA.word}」と「${itemB.word}」`}</h1>
        <p class="subtitle">${isEn ? `Master the exact conceptual boundary between these Japanese terms.` : `日本語学習者が必ずつまずく類義語の違い・境界線をクリアに解決！`}</p>
      </div>

      <div class="vs-container">
        <div class="vs-card side-a">
          <div class="card-label">${isEn ? 'Japanese Term A' : '日本語の表現 A'}</div>
          <h2 class="card-title">${itemA.word}</h2>
          <div class="card-reading">${itemA.reading}</div>
          <div class="level-badge">${itemA.level} / CEFR Syllabus</div>
        </div>

        <div class="vs-separator">VS</div>

        <div class="vs-card side-b">
          <div class="card-label">${isEn ? 'Japanese Term B' : '日本語の表現 B'}</div>
          <h2 class="card-title">${itemB.word}</h2>
          <div class="card-reading">${itemB.reading}</div>
          <div class="level-badge">${itemB.level} / CEFR Syllabus</div>
        </div>
      </div>

      <div class="explain-box">
        <h2 class="explain-title">${isEn ? 'Nuance Contrast & Social Differences' : '使い分けの基準・文化的文脈'}</h2>
        <div class="explain-text">
          ${isEn ? nuanceExplanationEn : nuanceExplanationJa}
        </div>

        <div class="example-grid">
          <div class="example-card">
            <div class="example-label">${isEn ? `Bilingual Sentence for "${itemA.word}"` : `「${itemA.word}」の実用例文`}</div>
            <div style="font-size:1.25rem; font-weight:800; color:white; margin-bottom:8px;">${itemA.exampleJa}</div>
            <div style="font-size:1rem; color:var(--text-secondary);">${itemA.exampleEn}</div>
          </div>

          <div class="example-card">
            <div class="example-label">${isEn ? `Bilingual Sentence for "${itemB.word}"` : `「${itemB.word}」の実用例文`}</div>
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
              ? `Remember: "${itemA.word}" fits here because it represents "${itemA.meaning}" in the context: "${itemA.exampleEn}".`
              : `「${itemA.word}」が正解です！この文脈は「${itemA.exampleEn}」という意味を美しく表現しており、「${itemB.word}」のニュアンスとは区別されます。`}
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

async function main() {
  console.log('🦅 ======================================================= 🦅');
  console.log('🦅 PROJECT EAGLE - AMERICAN SYNONYM COMPARISON GENERATOR   🦅');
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

  // Group by (Syllabus Level) to pair items belonging to the same level (e.g. A1 with A1, N3 with N3)
  const levelToVocabs = {};
  for (const item of flatVocabs) {
    const level = item.level || 'n5';
    if (!levelToVocabs[level]) {
      levelToVocabs[level] = [];
    }
    if (!levelToVocabs[level].some(x => x.word === item.word)) {
      levelToVocabs[level].push(item);
    }
  }

  // Create Level-wise Pairs (to generate comparative pages between same-level terms)
  const pairs = [];
  Object.keys(levelToVocabs).forEach(level => {
    const list = levelToVocabs[level];
    // Limit to prevent combinatorial explosion: slice to 300 items per level
    const slicedList = list.slice(0, 300);
    // Create random pairs of same level
    for (let i = 0; i < slicedList.length; i += 2) {
      if (i + 1 < slicedList.length) {
        pairs.push({
          itemA: slicedList[i],
          itemB: slicedList[i + 1]
        });
      }
    }
  });

  console.log(`Aggregated total Level-wise comparison pairs: ${pairs.length}`);

  // We want to generate exactly 50,000 pairs (100,000 static pages)
  // Since level-wise direct pairs are around 2000, let's create cross-combinations of high-frequency words
  // to expand to 50,000 unique comparative pages.
  // We take the top 400 core verbs and combine them to create rich nuance comparative pairs
  const coreVerbs = flatVocabs.filter(item => {
    const nuance = item.nuance.toLowerCase();
    return nuance.includes('verb') || nuance.includes('action') || item.meaning.includes('to ');
  }).slice(0, 500);

  console.log(`Extracted ${coreVerbs.length} core verbs for cross nuance generation...`);
  
  for (let i = 0; i < coreVerbs.length; i++) {
    for (let j = i + 1; j < coreVerbs.length; j++) {
      if (pairs.length >= 50500) break;
      pairs.push({
        itemA: coreVerbs[i],
        itemB: coreVerbs[j]
      });
    }
  }

  const TARGET_LIMIT = 50500;
  const slicedPairs = pairs.slice(0, TARGET_LIMIT);
  console.log(`💎 Synonyms to compile: ${slicedPairs.length} pairs (${slicedPairs.length * 2} static pages)...`);

  const tasks = [];
  for (const pair of slicedPairs) {
    const slugA = pair.itemA.word.replace(/[^\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/g, '');
    const slugB = pair.itemB.word.replace(/[^\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/g, '');
    
    // Fallback if empty slugs
    const cleanSlugA = slugA || 'worda';
    const cleanSlugB = slugB || 'wordb';

    const slug = `${cleanSlugA}-vs-${cleanSlugB}`;

    const pathJa = path.join(OUTPUT_DIR, `${slug}.html`);
    const pathEn = path.join(OUTPUT_DIR, `${slug}-en.html`);

    tasks.push({
      filePath: pathJa,
      content: generateComparisonHtml(pair.itemA, pair.itemB, false, slug)
    });
    tasks.push({
      filePath: pathEn,
      content: generateComparisonHtml(pair.itemA, pair.itemB, true, slug)
    });
  }

  console.log(`Initiating stream writing of ${tasks.length} premium American comparison pages...`);
  const startTime = Date.now();
  await writeBatchThrottled(tasks, 500);
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);

  console.log('🦅 ======================================================= 🦅');
  console.log(`🎉 [COMPLETED] Rendered and wrote ${tasks.length} American Comparison pages in ${elapsed}s!`);
  console.log('🦅 ======================================================= 🦅');
}

main().catch(err => {
  console.error('Fatal execution error:', err);
  process.exit(1);
});
