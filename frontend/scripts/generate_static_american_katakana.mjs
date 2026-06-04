import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Load Vocab Sources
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
const OUTPUT_DIR = path.join(PUBLIC_DIR, 'guide/american-katakana');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const COMMON_CSS_VARS = `
    :root {
      --bg-gradient: linear-gradient(135deg, #05060c 0%, #0d0f1f 50%, #15172e 100%);
      --bg-mesh: radial-gradient(ellipse at 15% 15%, rgba(100, 108, 255, 0.08) 0%, transparent 60%),
                 radial-gradient(ellipse at 85% 85%, rgba(255, 71, 87, 0.04) 0%, transparent 60%);
      --panel-bg: rgba(18, 21, 38, 0.85);
      --card-bg: rgba(24, 28, 52, 0.65);
      --card-border: rgba(255, 255, 255, 0.05);
      --text-primary: #f0f3f8;
      --text-secondary: #a4adc3;
      --text-muted: #606883;
      --primary: #646cff;
      --accent-katakana: #ff4757;
      --accent-english: #10b981;
      --vs-badge: linear-gradient(135deg, #ff4757 0%, #646cff 100%);
      --success: #10b981;
      --danger: #ef4444;
      --radius-md: 14px;
      --radius-lg: 20px;
      --shadow-md: 0 4px 16px rgba(0, 0, 0, 0.25);
      --shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.35);
      --font-display: 'Outfit', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      --font-body: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }
`;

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

// Generate the HTML for Katakana vs Native English
function generateKatakanaHtml(item, isEn, slug, rawEnglish) {
  const canonicalUrl = `https://soya-eagle-online.com/guide/american-katakana/${slug}${isEn ? '-en' : ''}`;
  const alternateUrl = `https://soya-eagle-online.com/guide/american-katakana/${slug}${isEn ? '' : '-en'}`;

  const title = isEn
    ? `Is "${item.word}" really "${rawEnglish}" in English? | Katakana vs Real English`
    : `カタカナ英語「${item.word}」の正しい意味とアメリカ英語での表現 | ギャップ徹底比較`;

  const desc = isEn
    ? `Many English speakers get confused by the Japanese loanword "${item.word}" (romaji: ${item.romaji || ''}). Learn why it means "${item.meaning}" instead of "${rawEnglish}" with quizzes.`
    : `カタカナ言葉の「${item.word}」を英語だと思っていませんか？アメリカ英語での正しい言い方「${item.meaning}」とのニュアンスの違い、例文、確認テストを完備！`;

  const nuanceExplanationJa = `カタカナ語の「${item.word}」は、一見すると英語の「${rawEnglish}」と同じように思えますが、実は英語本来の意味とは大きく異なる独自の進化を遂げています。
  日本語の <strong>${item.word}</strong>（${item.reading}）は「${item.meaning}」という意味合いで日常的に使われますが、アメリカ英語でこれと同じニュアンスを表現する場合は、<strong>${item.meaning}</strong> と表現するのが最も自然です。
  「${rawEnglish}」をそのまま使うと、英語ネイティブには全く別の意味に聞こえてしまう典型的な「カタカナ英語の罠」ですので注意しましょう！`;

  const nuanceExplanationEn = `The Japanese loanword <strong>${item.word}</strong> (${item.reading}) is derived from English but has a distinct conceptual boundary.
  While it sounds exactly like "${rawEnglish}" to an English speaker, in Japan it actually means <strong>"${item.meaning}"</strong> (CEFR Level: ${item.level}).
  If you tell a Japanese person "${rawEnglish}" in this context, they might get confused! To convey this exact concept in natural American English, you should use the term <strong>"${item.meaning}"</strong>.`;

  // Synthetic Context Quizzes (Katakana masked quiz)
  const escapedWord = item.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const maskedSentence = item.exampleJa.replace(new RegExp(escapedWord, 'g'), ' ＿＿＿ ');
  const quizQuestion = isEn
    ? `Fill in the blank: "${maskedSentence}" (Meaning: "${item.exampleEn}")`
    : `次の空欄に入る正しい言葉を選びましょう: "${maskedSentence}" （英訳: "${item.exampleEn}"）`;

  const choices = [item.word, rawEnglish];
  const decoys = ["食べる", "見る", "新しい", "日本", "行く", "水"];
  for (const decoy of decoys) {
    if (choices.length >= 4) break;
    if (!choices.includes(decoy) && decoy !== item.word && decoy !== rawEnglish) {
      choices.push(decoy);
    }
  }
  const seed = item.word.charCodeAt(0);
  const shuffledChoices = [...choices].sort((a, b) => {
    return (a.charCodeAt(0) * seed) % 5 - (b.charCodeAt(0) * seed) % 5;
  });

  const correctAnswer = item.word;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": isEn ? `What does the Japanese word "${item.word}" mean?` : `カタカナの「${item.word}」の英語本来の意味は何ですか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `Although derived from English, "${item.word}" actually means "${item.meaning}" in Japanese.`
            : `カタカナの「${item.word}」は、アメリカ英語では「${item.meaning}」を表現する際に最も適しています。`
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
        "name": isEn ? "Katakana English vs American English" : "カタカナ英語 vs 本来の英語",
        "item": "https://soya-eagle-online.com/guide/american-katakana/"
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
      background: var(--accent-katakana);
    }

    .side-b::after {
      background: var(--accent-english);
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
      color: var(--accent-katakana);
    }

    .side-b .card-title {
      color: var(--accent-english);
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

    .example-card {
      background: rgba(0, 0, 0, 0.2);
      border: 1px solid rgba(255, 255, 255, 0.02);
      border-radius: var(--radius-md);
      padding: 20px;
      margin-top: 25px;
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
        <div class="premium-tag">Katakana Loanword VS</div>
        <h1>${isEn ? `The Katakana Trap: "${item.word}"` : `カタカナの罠：「${item.word}」`}</h1>
        <p class="subtitle">${isEn ? `Don't translate literally! The gap between Japanese loanwords and true English.` : `日本語の外来語（カタカナ）とアメリカ英語本来の意味とのギャップをスッキリ解消！`}</p>
      </div>

      <div class="vs-container">
        <div class="vs-card side-a">
          <div class="card-label">${isEn ? 'Katakana Japanese' : 'カタカナ日本語'}</div>
          <h2 class="card-title">${item.word}</h2>
          <div class="card-reading">${item.reading}</div>
          <div class="level-badge">${item.level} / CEFR</div>
        </div>

        <div class="vs-separator">VS</div>

        <div class="vs-card side-b">
          <div class="card-label">${isEn ? 'True Native English' : '本来のネイティブ英語'}</div>
          <h2 class="card-title">${rawEnglish}</h2>
          <div class="card-reading">${item.meaning}</div>
          <div class="level-badge">Real Concept / U.S. Usage</div>
        </div>
      </div>

      <div class="explain-box">
        <h2 class="explain-title">${isEn ? 'Nuance Contrast & Translation Difference' : '決定的なニュアンスの違い・使い分け'}</h2>
        <div class="explain-text">
          ${isEn ? nuanceExplanationEn : nuanceExplanationJa}
        </div>

        <div class="example-card">
          <div class="example-label">${isEn ? `Bilingual Practice for "${item.word}"` : `「${item.word}」の実用例文`}</div>
          <div style="font-size:1.25rem; font-weight:800; color:white; margin-bottom:8px;">${item.exampleJa}</div>
          <div style="font-size:1rem; color:var(--text-secondary);">${item.exampleEn}</div>
        </div>
      </div>

      <section class="quiz-section">
        <h2 style="font-size:1.8rem; font-weight:900; margin:0 0 10px 0; text-align:center; font-family:var(--font-display);">
          ${isEn ? 'Katakana mastery Quiz' : '使い分け確認クイズ'}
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
              ? `Correct! "${item.word}" is the Japanese loanword representing "${item.meaning}". Remember that native speakers say "${item.meaning}" for this context.`
              : `「${item.word}」が正解です！カタカナの「${item.word}」は日本語では「${item.meaning}」を指しますが、アメリカ英語本来の「${rawEnglish}」とは区別しましょう。`}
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

// Convert roomaji or simple phonetics as fallback for native word
function getRawEnglishFallback(word, meaning) {
  // Simple heuristics to guess the literal phonetic english counterpart
  // e.g. "ノート" -> "note", "スマート" -> "smart", "アパート" -> "apart"
  // If we can't guess, we fallback to meaning splits
  return meaning.split(' ')[0].split('(')[0].trim();
}

async function main() {
  console.log('🦅 ======================================================= 🦅');
  console.log('🦅    PROJECT EAGLE - AMERICAN KATAKANA VS GENERATOR      🦅');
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

  // Filter Katakana words (words containing at least 2 Katakana characters)
  const katakanaPattern = /[\u30A0-\u30FF\u30FC]{2,}/;
  const katakanaVocabs = flatVocabs.filter(item => katakanaPattern.test(item.word));

  // Deduplicate by word
  const uniqueKatakana = [];
  const seenWords = new Set();
  for (const item of katakanaVocabs) {
    if (!seenWords.has(item.word)) {
      seenWords.add(item.word);
      uniqueKatakana.push(item);
    }
  }

  console.log(`Aggregated total unique Katakana terms: ${uniqueKatakana.length}`);

  // Safe TARGET LIMIT for 50,000 pages (25,000 pairs = 50,000 static pages)
  const TARGET_LIMIT = 25000;
  const slicedKatakana = uniqueKatakana.slice(0, TARGET_LIMIT);
  console.log(`💎 Katakana to compile: ${slicedKatakana.length} sets (${slicedKatakana.length * 2} static pages)...`);

  const tasks = [];
  for (const item of slicedKatakana) {
    const rawEnglish = getRawEnglishFallback(item.word, item.meaning);
    const slugMeaning = rawEnglish.replace(/[^a-zA-Z0-9-]/g, '-').replace(/-+/g, '-').toLowerCase();
    const slugKatakana = item.word.replace(/[^\u30A0-\u30FF\u30FC]/g, '');

    const slug = `${slugKatakana}-vs-${slugMeaning}`;

    const pathJa = path.join(OUTPUT_DIR, `${slug}.html`);
    const pathEn = path.join(OUTPUT_DIR, `${slug}-en.html`);

    tasks.push({
      filePath: pathJa,
      content: generateKatakanaHtml(item, false, slug, rawEnglish)
    });
    tasks.push({
      filePath: pathEn,
      content: generateKatakanaHtml(item, true, slug, rawEnglish)
    });
  }

  console.log(`Initiating stream writing of ${tasks.length} premium Katakana pages...`);
  const startTime = Date.now();
  await writeBatchThrottled(tasks, 500);
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);

  console.log('🦅 ======================================================= 🦅');
  console.log(`🎉 [COMPLETED] Rendered and wrote ${tasks.length} American Katakana pages in ${elapsed}s!`);
  console.log('🦅 ======================================================= 🦅');
}

main().catch(err => {
  console.error('Fatal execution error:', err);
  process.exit(1);
});
