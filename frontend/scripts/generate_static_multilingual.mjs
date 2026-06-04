import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Translator helper
import { translate } from './multilingual_translator.mjs';

// Core Imports for Datasets
import { SEO_VOCAB_N5 } from '../src/data/jlpt_seo/seo_vocab_n5.js';
import { SEO_VOCAB_N4 } from '../src/data/jlpt_seo/seo_vocab_n4.js';
import { SEO_VOCAB_N3 } from '../src/data/jlpt_seo/seo_vocab_n3.js';
import { SEO_VOCAB_N2 } from '../src/data/jlpt_seo/seo_vocab_n2.js';
import { SEO_VOCAB_N1 } from '../src/data/jlpt_seo/seo_vocab_n1.js';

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

// Global design tokens matching main style
const COMMON_CSS_VARS = `
    :root {
      --bg-gradient: linear-gradient(135deg, #090a10 0%, #101221 50%, #181c33 100%);
      --bg-mesh: radial-gradient(ellipse at 10% 20%, rgba(100, 108, 255, 0.07) 0%, transparent 50%),
                 radial-gradient(ellipse at 90% 80%, rgba(16, 185, 129, 0.04) 0%, transparent 50%);
      --panel-bg: rgba(22, 26, 46, 0.85);
      --card-bg: rgba(28, 33, 58, 0.65);
      --card-border: rgba(255, 255, 255, 0.05);
      --text-primary: #f0f2f8;
      --text-secondary: #a2abbf;
      --text-muted: #5e6680;
      --primary: #646cff;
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

// Helper to write static pages asynchronously in batches to prevent heap out-of-memory
async function writeBatchThrottled(tasks, batchSize = 1000) {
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

// 1. Generate Multilingual Comparison Page HTML
function generateMultilingualComparisonHtml(itemA, itemB, lang, type, slug) {
  const trTitle = translate('Differences Between', lang);
  const trAnd = translate('and', lang);
  const trHeader = translate('Vocabulary Comparison', lang);
  const trBadge = translate(`${type} Comparative`, lang);
  const trCta = translate('Start Free Training Now', lang);
  const trQuiz = translate('Select the correct Japanese word for this context', lang);
  const trChoices = [itemA.word, itemB.word];

  const canonicalUrl = `https://soya-eagle-online.com/guide/${lang}/comparison/${slug}`;

  const title = `"${itemA.word}" vs "${itemB.word}" in Japanese | ${trTitle} | Soya Eagle`;
  const desc = `Understand the difference between "${itemA.word}" and "${itemB.word}" in Japanese (${lang.toUpperCase()} version). Interactive example sentences and quizzes included.`;

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <link rel="canonical" href="${canonicalUrl}">
  
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">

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
      background: var(--primary);
      color: white;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 20px;
      box-shadow: 0 4px 10px rgba(100, 108, 255, 0.3);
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
      font-size: 3.2rem;
      font-weight: 900;
      padding: 10px 20px;
      border-radius: var(--radius-md);
      background: rgba(255,255,255,0.02);
      border: 1px solid var(--card-border);
      color: var(--primary);
      text-shadow: 0 0 30px rgba(100, 108, 255, 0.3);
    }

    .vs-badge {
      font-size: 1.8rem;
      font-weight: 900;
      color: var(--text-secondary);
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
      font-size: 2rem;
      font-weight: 900;
      margin: 0 0 16px 0;
      color: white;
    }

    .panel-item {
      margin-bottom: 20px;
    }

    .panel-item-val {
      font-size: 1.1rem;
      font-weight: 700;
      color: white;
    }

    .example-box {
      background: rgba(0,0,0,0.15);
      border-radius: var(--radius-md);
      padding: 16px;
      border: 1px solid rgba(255,255,255,0.03);
    }

    .example-ja {
      font-size: 1.1rem;
      font-weight: 700;
      color: white;
      margin-bottom: 8px;
    }

    .example-en {
      font-size: 0.9rem;
      color: var(--text-secondary);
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
      font-size: 1.2rem;
      font-weight: bold;
      cursor: pointer;
      transition: all 0.2s;
    }

    .choice-btn:hover {
      transform: translateY(-3px);
      background: rgba(255,255,255,0.05);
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

    .cta-card {
      background: linear-gradient(135deg, rgba(100, 108, 255, 0.1) 0%, rgba(0,0,0,0.5) 100%);
      border: 1px solid rgba(100, 108, 255, 0.2);
      border-radius: var(--radius-lg);
      padding: 45px 30px;
      text-align: center;
      box-shadow: var(--shadow-lg);
    }

    .cta-btn {
      background: var(--primary);
      color: white;
      border: none;
      padding: 16px 36px;
      font-size: 1.15rem;
      font-weight: bold;
      border-radius: 30px;
      cursor: pointer;
      box-shadow: 0 10px 20px rgba(100, 108, 255, 0.3);
      transition: all 0.3s;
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
      <div class="vs-header">
        <div class="vs-tag">${trBadge}</div>
        <div class="vs-title-container">
          <div class="word-card">${itemA.word}</div>
          <div class="vs-badge">VS</div>
          <div class="word-card">${itemB.word}</div>
        </div>
        <h1>${trTitle} "${itemA.word}" ${trAnd} "${itemB.word}"</h1>
      </div>

      <div class="split-layout">
        <div class="compare-panel">
          <div class="panel-label">${translate('Option A', lang)}</div>
          <div class="panel-word">${itemA.word}</div>
          <div class="panel-item">
            <div class="panel-label">${translate('Meaning', lang)}</div>
            <div class="panel-item-val">${itemA.meaning}</div>
          </div>
          <div class="panel-item">
            <div class="panel-label">${translate('Reading', lang)}</div>
            <div class="panel-item-val">${itemA.reading}</div>
          </div>
          <div class="panel-item">
            <div class="panel-label">${translate('Syllabus Level', lang)}</div>
            <div class="panel-item-val">${itemA.level}</div>
          </div>
          <div class="panel-item">
            <div class="panel-label">${translate('Practical Example', lang)}</div>
            <div class="example-box">
              <div class="example-ja">${itemA.exampleJa}</div>
              <div class="example-en">${itemA.exampleEn}</div>
            </div>
          </div>
        </div>

        <div class="compare-panel">
          <div class="panel-label">${translate('Option B', lang)}</div>
          <div class="panel-word">${itemB.word}</div>
          <div class="panel-item">
            <div class="panel-label">${translate('Meaning', lang)}</div>
            <div class="panel-item-val">${itemB.meaning}</div>
          </div>
          <div class="panel-item">
            <div class="panel-label">${translate('Reading', lang)}</div>
            <div class="panel-item-val">${itemB.reading}</div>
          </div>
          <div class="panel-item">
            <div class="panel-label">${translate('Syllabus Level', lang)}</div>
            <div class="panel-item-val">${itemB.level}</div>
          </div>
          <div class="panel-item">
            <div class="panel-label">${translate('Practical Example', lang)}</div>
            <div class="example-box">
              <div class="example-ja">${itemB.exampleJa}</div>
              <div class="example-en">${itemB.exampleEn}</div>
            </div>
          </div>
        </div>
      </div>

      <section class="quiz-section">
        <h2 style="font-size:1.8rem; font-weight:900; margin:0 0 10px 0; text-align:center; font-family:var(--font-display);">
          ${translate('Which one to use?', lang)}
        </h2>
        <p style="text-align:center; color:var(--text-secondary); margin-bottom:30px;">
          ${trQuiz}
        </p>
        
        <div style="font-size:1.3rem; font-weight:800; color:white; margin-bottom:20px; text-align:center; background:rgba(0,0,0,0.2); padding:20px; border-radius:var(--radius-md);">
          ${itemA.meaning}
        </div>

        <div class="choices-grid">
          ${trChoices.map(c => `
            <button class="choice-btn" data-choice="${c}" onclick="checkAnswer(this, '${c}')">${c}</button>
          `).join('')}
        </div>

        <div class="explanation-box" id="q-explanation">
          <div style="font-size:1.15rem; font-weight:800; color:var(--success); margin-bottom:10px;">🎉 Correct!</div>
          <div style="color: var(--text-secondary); line-height:1.7;">
            <strong>${translate('Context Nuance:', lang)}</strong><br/>
            - <strong>${itemA.word}</strong>: ${itemA.nuance || 'Standard usage.'}<br/>
            - <strong>${itemB.word}</strong>: ${itemB.nuance || 'Standard usage.'}
          </div>
        </div>
      </section>

      <section class="cta-card">
        <h2>Learning Japanese with AI</h2>
        <p style="color:var(--text-secondary); margin-bottom:24px;">Practice grammar, vocabulary and listening with game-like spaced repetition completely for free.</p>
        <button class="cta-btn">${trCta}</button>
      </section>
    </main>
  </div>

  <script>
    const correctAnswer = "${itemA.word}";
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

// 2. Generate Multilingual Reverse Vocabulary Page HTML
function generateMultilingualReverseHtml(concept, translations, lang) {
  const cleanConcept = concept.replace(/-/g, ' ');
  const capitalizedConcept = cleanConcept.charAt(0).toUpperCase() + cleanConcept.slice(1);
  
  const trHeader = translate('Bilingual Guide', lang);
  const trTitle = translate('How to say in Japanese', lang);
  const trDesc = translate('Japanese translation guide for the word', lang);

  const canonicalUrl = `https://soya-eagle-online.com/guide/${lang}/english-to-japanese/${concept}`;

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>How to say "${capitalizedConcept}" in Japanese | Soya Eagle</title>
  <meta name="description" content="Discover how to say "${cleanConcept}" in Japanese. Learn the exact words, levels, and pronunciation.">
  <link rel="canonical" href="${canonicalUrl}">
  
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">

  <style>
    ${COMMON_CSS_VARS}

    body {
      background: var(--bg-gradient);
      background-attachment: fixed;
      color: var(--text-primary);
      margin: 0;
      font-family: var(--font-body);
      line-height: 1.6;
    }

    .container {
      max-width: 900px;
      margin: 0 auto;
      padding: 40px 20px 80px;
    }

    .concept-hero {
      text-align: center;
      margin-bottom: 50px;
      background: var(--panel-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 50px 30px;
      box-shadow: var(--shadow-lg);
    }

    .concept-tag {
      display: inline-block;
      padding: 6px 18px;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 800;
      background: var(--primary);
      color: white;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 20px;
    }

    h1 {
      font-family: var(--font-display);
      font-size: 3.2rem;
      font-weight: 900;
      margin: 0 0 10px 0;
    }

    .subtitle {
      font-size: 1.15rem;
      color: var(--text-secondary);
    }

    .translations-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
      margin-bottom: 50px;
    }

    @media(min-width: 768px) {
      .translations-grid {
        grid-template-columns: 1fr 1fr;
      }
    }

    .translation-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 30px;
      box-shadow: var(--shadow-md);
      text-align: left;
    }

    .card-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 15px;
    }

    .card-word {
      font-family: var(--font-display);
      font-size: 2.2rem;
      font-weight: 900;
      color: #fff;
    }

    .card-reading {
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--primary);
      margin-bottom: 12px;
    }

    .level-badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: 800;
      background: rgba(100, 108, 255, 0.15);
      color: var(--primary);
    }

    .example-box {
      margin-top: 15px;
      padding: 14px;
      border-radius: var(--radius-md);
      background: rgba(0, 0, 0, 0.2);
    }

    .example-ja {
      font-size: 1rem;
      font-weight: 700;
      color: white;
      margin-bottom: 4px;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="concept-hero">
      <div class="concept-tag">${trHeader}</div>
      <h1>${capitalizedConcept}</h1>
      <div class="subtitle">${trDesc} "${cleanConcept}"</div>
    </div>

    <section>
      <h2 style="font-family: var(--font-display); font-size: 1.8rem; font-weight: 800; margin-bottom: 25px;">${trTitle}</h2>
      <div class="translations-grid">
        ${translations.map(t => `
          <div class="translation-card">
            <div class="card-top">
              <div>
                <div class="card-word">${t.word}</div>
                <div class="card-reading">${t.reading}</div>
              </div>
              <div class="level-badge">${t.level}</div>
            </div>
            <div style="margin-bottom:12px;">${t.meaning}</div>
            <div class="example-box">
              <div class="example-ja">${t.exampleJa}</div>
              <div style="font-size:0.85rem; color:var(--text-secondary);">${t.exampleEn}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  </div>
</body>
</html>`;
}

// 3. Generate Multilingual CEFR Vocabulary Page HTML
function generateMultilingualCefrHtml(item, lang) {
  const canonicalUrl = `https://soya-eagle-online.com/guide/${lang}/cefr/vocab/${item.romaji}`;

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Japanese word "${item.word}" (${item.meaning}) | CEFR ${item.level} | Soya Eagle</title>
  <meta name="description" content="Learn how to read and write the CEFR ${item.level} Japanese word "${item.word}" (${item.meaning}).">
  <link rel="canonical" href="${canonicalUrl}">
  
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">

  <style>
    ${COMMON_CSS_VARS}

    body {
      background: var(--bg-gradient);
      background-attachment: fixed;
      color: var(--text-primary);
      margin: 0;
      font-family: var(--font-body);
      line-height: 1.6;
    }

    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 40px 20px 80px;
    }

    .hero-card {
      text-align: center;
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 50px 30px;
      box-shadow: var(--shadow-lg);
    }

    .level-badge {
      display: inline-block;
      padding: 6px 16px;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 800;
      background: rgba(100, 108, 255, 0.15);
      color: var(--primary);
      border: 1px solid rgba(100, 108, 255, 0.25);
      margin-bottom: 20px;
      text-transform: uppercase;
    }

    .word-display {
      font-family: var(--font-display);
      font-size: 6rem;
      font-weight: 900;
      color: white;
      margin-bottom: 12px;
    }

    h1 {
      font-family: var(--font-display);
      font-size: 2.2rem;
      font-weight: 900;
      color: var(--primary);
      margin: 0 0 10px 0;
    }

    .reading-display {
      font-size: 1.3rem;
      font-weight: 700;
      color: var(--text-secondary);
      margin-bottom: 30px;
    }

    .example-box {
      text-align: left;
      background: rgba(0,0,0,0.2);
      border-radius: var(--radius-md);
      padding: 24px;
      border: 1px solid rgba(255,255,255,0.03);
      margin-top: 40px;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="hero-card">
      <div class="level-badge">CEFR ${item.level}</div>
      <div class="word-display">${item.word}</div>
      <div class="reading-display">${item.reading}</div>
      <h1>${item.meaning}</h1>
      
      <div class="example-box">
        <div style="font-size:0.8rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:1px; margin-bottom:8px; font-weight:bold;">Example Sentence</div>
        <div style="font-size:1.25rem; font-weight:700; color:white; margin-bottom:6px;">${item.exampleJa}</div>
        <div style="font-size:1rem; color:var(--text-secondary);">${item.exampleEn}</div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

// Global pipeline runner
async function main() {
  console.log('🦅 ==================================================== 🦅');
  console.log('🦅    PROJECT EAGLE - SCALABLE MULTILINGUAL GENERATOR   🦅');
  console.log('🦅 ==================================================== 🦅');

  const startTime = Date.now();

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
          level: vocab.level || sourceTag,
          nuance: vocab.nuance || 'Standard Japanese term.',
          exampleJa: vocab.exampleJa || `これは${vocab.word}です。`,
          exampleEn: vocab.exampleEn || `This is ${vocab.meaning}.`,
          romaji: romaji.toLowerCase().replace(/\s+/g, '-').replace(/\//g, '-').replace(/\\/g, '-'),
          id: vocab.id || key,
          source: sourceTag,
        });
      }
    });
  };

  console.log('Loading vocabulary databases...');
  addVocabSource(SEO_VOCAB_N5, 'JLPT-N5');
  addVocabSource(SEO_VOCAB_N4, 'JLPT-N4');
  addVocabSource(SEO_VOCAB_N3, 'JLPT-N3');
  addVocabSource(SEO_VOCAB_N2, 'JLPT-N2');
  addVocabSource(SEO_VOCAB_N1, 'JLPT-N1');

  addVocabSource(SEO_VOCAB_CEFR_A1, 'CEFR-A1');
  addVocabSource(SEO_VOCAB_CEFR_A2, 'CEFR-A2');
  addVocabSource(SEO_VOCAB_CEFR_B1, 'CEFR-B1');
  addVocabSource(SEO_VOCAB_CEFR_B2, 'CEFR-B2');
  addVocabSource(SEO_VOCAB_CEFR_C1, 'CEFR-C1');
  addVocabSource(SEO_VOCAB_CEFR_C2, 'CEFR-C2');
  addVocabSource(SEO_VOCAB_CEFR_C2PLUS, 'CEFR-C2PLUS');

  console.log(`Loaded ${allVocabs.length} vocabulary terms.`);

  const languages = ['es', 'zh-tw', 'zh-cn', 'ko', 'fr'];
  const tasks = [];

  // A. Generate Multilingual Comparison (VS) Pages
  // Selecting the top 8,000 comparison pairs
  console.log('Forming Multilingual Comparison Pairs...');
  const romajiGroups = new Map();
  allVocabs.forEach(v => {
    if (!romajiGroups.has(v.romaji)) romajiGroups.set(v.romaji, []);
    romajiGroups.get(v.romaji).push(v);
  });

  const rawPairs = [];
  romajiGroups.forEach((group) => {
    if (group.length >= 2) {
      for (let i = 0; i < group.length; i++) {
        for (let j = i + 1; j < Math.min(group.length, i + 3); j++) {
          if (group[i].word !== group[j].word) {
            rawPairs.push({ itemA: group[i], itemB: group[j], type: 'homonym' });
          }
        }
      }
    }
  });

  const uniquePairs = [];
  const seenPairs = new Set();
  for (const p of rawPairs) {
    const idPair = `${p.itemA.romaji}-vs-${p.itemB.romaji}`;
    if (!seenPairs.has(idPair)) {
      seenPairs.add(idPair);
      uniquePairs.push(p);
    }
  }

  const topPairs = uniquePairs.slice(0, 8000);
  console.log(`Selected ${topPairs.length} top-intent comparison pairs for multilingual scaling.`);

  topPairs.forEach(p => {
    const slug = `${p.itemA.romaji}-vs-${p.itemB.romaji}`;
    languages.forEach(lang => {
      const html = generateMultilingualComparisonHtml(p.itemA, p.itemB, lang, p.type, slug);
      tasks.push({
        filePath: path.join(PUBLIC_DIR, `guide/${lang}/comparison/${slug}.html`),
        content: html
      });
    });
  });

  // B. Generate Multilingual Reverse Vocabulary Pages
  // Selecting the top 4,000 English concepts
  console.log('Forming Multilingual Reverse Concepts...');
  const reverseMap = new Map();
  allVocabs.forEach(item => {
    const tokens = item.meaning.toLowerCase().split(/,\s*|;\s*|\/\s*/).map(t => t.trim());
    tokens.forEach(token => {
      const slug = token.replace(/\s+/g, '-');
      if (slug.length > 2) {
        if (!reverseMap.has(slug)) reverseMap.set(slug, []);
        reverseMap.get(slug).push(item);
      }
    });
  });

  const activeConcepts = [];
  reverseMap.forEach((list, concept) => {
    if (list.length >= 1 && list.length <= 15) {
      activeConcepts.push({ concept, translations: list });
    }
  });

  const topConcepts = activeConcepts.slice(0, 4000);
  console.log(`Selected ${topConcepts.length} top-intent reverse concepts for multilingual scaling.`);

  topConcepts.forEach(c => {
    languages.forEach(lang => {
      const html = generateMultilingualReverseHtml(c.concept, c.translations, lang);
      tasks.push({
        filePath: path.join(PUBLIC_DIR, `guide/${lang}/english-to-japanese/${c.concept}.html`),
        content: html
      });
    });
  });

  // C. Generate Multilingual CEFR Vocabulary Pages
  // Selecting the top 4,000 CEFR terms (mostly B1-B2 intermediate terms)
  console.log('Forming Multilingual CEFR Pages...');
  const cefrItems = allVocabs.filter(v => v.source.startsWith('CEFR'));
  const topCefr = cefrItems.slice(0, 4000);
  console.log(`Selected ${topCefr.length} top CEFR terms for multilingual scaling.`);

  topCefr.forEach(item => {
    languages.forEach(lang => {
      const html = generateMultilingualCefrHtml(item, lang);
      tasks.push({
        filePath: path.join(PUBLIC_DIR, `guide/${lang}/cefr/vocab/${item.romaji}.html`),
        content: html
      });
    });
  });

  console.log(`\n💎 Total Multilingual Static Pages to write in safe async batches: ${tasks.length}`);
  
  // Write everything cleanly using throttled promise batch writes
  console.log('Initiating throttled async disk write streams...');
  await writeBatchThrottled(tasks, 2000);

  const duration = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log('\n🦅 ==================================================== 🦅');
  console.log(`🎉 [COMPLETED] Rendered and wrote ${tasks.length} Multilingual SEO files in ${duration}s!`);
  console.log('🦅 ==================================================== 🦅');
}

main().catch(err => {
  console.error('Fatal error in multilingual builder:', err);
  process.exit(1);
});
