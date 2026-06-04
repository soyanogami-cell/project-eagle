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
const OUTPUT_DIR = path.join(PUBLIC_DIR, 'guide/english-to-japanese');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Global Design Styling (Glassmorphism & Harmonious Palettes)
const COMMON_CSS_VARS = `
    :root {
      --bg-gradient: linear-gradient(135deg, #0a0b12 0%, #111424 50%, #1a1e36 100%);
      --bg-mesh: radial-gradient(ellipse at 15% 15%, rgba(100, 108, 255, 0.08) 0%, transparent 60%),
                 radial-gradient(ellipse at 85% 85%, rgba(16, 185, 129, 0.05) 0%, transparent 60%);
      --panel-bg: rgba(22, 26, 46, 0.85);
      --card-bg: rgba(28, 33, 58, 0.65);
      --card-border: rgba(255, 255, 255, 0.05);
      --text-primary: #f0f2f8;
      --text-secondary: #a2abbf;
      --text-muted: #5e6680;
      --primary: #646cff;
      --accent: #10b981;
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

function generateReverseVocabHtml(concept, translations, isEn) {
  const cleanConcept = concept.replace(/-/g, ' ');
  const capitalizedConcept = cleanConcept.charAt(0).toUpperCase() + cleanConcept.slice(1);
  const slug = concept.toLowerCase();

  const canonicalUrl = `https://soya-eagle-online.com/guide/english-to-japanese/${slug}${isEn ? '-en' : ''}`;
  const alternateUrl = `https://soya-eagle-online.com/guide/english-to-japanese/${slug}${isEn ? '' : '-en'}`;

  const title = isEn
    ? `How to say "${capitalizedConcept}" in Japanese: Translations & Meanings`
    : `「${capitalizedConcept}」の日本語訳・言い方まとめ | レベル別対訳・音声・使い分けクイズ`;

  const desc = isEn
    ? `Discover how to translate "${cleanConcept}" into Japanese. Learn the exact words, kana, and syllabus levels (JLPT & CEFR) with interactive examples and quizzes.`
    : `英語表現「${cleanConcept}」の日本語訳と言い方の決定版ガイド。「食べる」「召し上がる」などレベル（JLPT / CEFR）ごとの適切な使い分け、例文、無料の定着クイズ完備！`;

  // FAQ Schema listing translations
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": isEn ? `How do you say "${cleanConcept}" in Japanese?` : `「${cleanConcept}」は日本語でどのように言いますか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `Common translations for "${cleanConcept}" include: ${translations.map(t => `${t.word} (${t.reading})`).join(', ')}.`
            : `「${cleanConcept}」の代表的な日本語訳には、${translations.map(t => `${t.word}（読み：${t.reading}）`).join('、')} などがあります。`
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
        "name": isEn ? "English to Japanese Guide" : "英和逆引き学習ガイド",
        "item": "https://soya-eagle-online.com/guide/english-to-japanese"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": capitalizedConcept,
        "item": canonicalUrl
      }
    ]
  };

  // Setup interactive quiz
  const topItem = translations[0];
  const incorrectChoices = translations.length > 1 
    ? [translations[1].word] 
    : ['する', 'やる'];
  if (incorrectChoices.length < 2) incorrectChoices.push('なる');

  const quizChoices = [topItem.word, ...incorrectChoices.slice(0, 2)].sort(() => 0.5 - Math.random());
  const correctAnswer = topItem.word;

  const quizJson = JSON.stringify([
    {
      question: isEn 
        ? `Which Japanese word represents "${cleanConcept}" in this context?`
        : `「${cleanConcept}」を表現するのに最適な日本語の単語を選びましょう。`,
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
  <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/english-to-japanese/${slug}">
  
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

    .concept-hero {
      text-align: center;
      margin-bottom: 50px;
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 50px 30px;
      box-shadow: var(--shadow-lg);
      backdrop-filter: blur(10px);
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
      box-shadow: 0 4px 12px rgba(100, 108, 255, 0.3);
    }

    h1 {
      font-family: var(--font-display);
      font-size: 3.5rem;
      font-weight: 900;
      margin: 0 0 10px 0;
      color: #fff;
    }

    .subtitle {
      font-size: 1.25rem;
      color: var(--text-secondary);
      margin-bottom: 30px;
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
      transition: transform 0.2s, border-color 0.2s;
      text-align: left;
    }

    .translation-card:hover {
      transform: translateY(-4px);
      border-color: rgba(100, 108, 255, 0.3);
    }

    .card-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 15px;
    }

    .level-badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: 800;
      background: rgba(100, 108, 255, 0.15);
      color: var(--primary);
      border: 1px solid rgba(100, 108, 255, 0.25);
    }

    .card-word {
      font-family: var(--font-display);
      font-size: 2.2rem;
      font-weight: 900;
      color: #fff;
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 6px;
    }

    .card-reading {
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--accent);
      margin-bottom: 12px;
    }

    .card-meaning {
      font-size: 1rem;
      color: var(--text-secondary);
      line-height: 1.5;
    }

    .speak-btn {
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.1);
      color: white;
      font-size: 1.1rem;
      width: 40px;
      height: 40px;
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

    .example-box {
      margin-top: 15px;
      padding: 14px;
      border-radius: var(--radius-md);
      background: rgba(0, 0, 0, 0.2);
      border: 1px solid rgba(255, 255, 255, 0.03);
    }

    .example-ja {
      font-size: 1rem;
      font-weight: 700;
      color: white;
      margin-bottom: 4px;
    }

    .example-en {
      font-size: 0.85rem;
      color: var(--text-secondary);
    }

    .quiz-section {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 40px;
      box-shadow: var(--shadow-lg);
      margin-bottom: 50px;
      backdrop-filter: blur(10px);
    }

    .choices-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 16px;
      margin-top: 24px;
    }

    @media(min-width: 500px) {
      .choices-grid {
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      }
    }

    .choice-btn {
      background: rgba(255,255,255,0.02);
      border: 1px solid var(--card-border);
      color: var(--text-primary);
      padding: 18px;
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
      backdrop-filter: blur(10px);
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
      box-shadow: 0 10px 20px rgba(100, 108, 255, 0.4);
      transition: all 0.3s;
    }

    .cta-btn:hover {
      transform: scale(1.05);
      box-shadow: 0 12px 28px rgba(100, 108, 255, 0.6);
    }
  </style>
</head>
<body>

  <header>
    <a href="/" style="font-family: var(--font-display); font-weight:900; font-size:1.3rem; color:var(--text-primary); text-decoration:none;">
      🦅 Project Eagle
    </a>
    <button onclick="window.location.href='https://soya-eagle-online.com/app'" style="background: var(--primary); color: white; border: none; padding: 8px 20px; border-radius: 20px; font-weight: bold; cursor: pointer; box-shadow: 0 4px 10px rgba(100, 108, 255, 0.25);">
      ${isEn ? 'Start Free' : '無料で始める'}
    </button>
  </header>

  <div class="container">
    <nav class="breadcrumb">
      <a href="/">${isEn ? 'Home' : 'ホーム'}</a> ➔ 
      <span>${isEn ? 'English-to-Japanese Guides' : '英和逆引き学習ガイド'}</span> ➔ 
      <span>${capitalizedConcept}</span>
    </nav>

    <main>
      <div class="concept-hero">
        <div class="concept-tag">${isEn ? 'Bilingual Guide' : 'バイリンガル解説'}</div>
        <h1>${capitalizedConcept}</h1>
        <div class="subtitle">
          ${isEn 
            ? `Comprehensive Japanese translation guide for the word "${cleanConcept}".`
            : `英語の単語「${cleanConcept}」に相当する日本語表現の使い分けガイドです。`}
        </div>
      </div>

      <section style="margin-bottom: 50px;">
        <h2 style="font-family: var(--font-display); font-size: 1.8rem; font-weight: 800; margin-bottom: 25px; border-left: 4px solid var(--accent); padding-left: 14px;">
          ${isEn ? 'How to say in Japanese' : '日本語の適切な表現・単語一覧'}
        </h2>
        <div class="translations-grid">
          ${translations.map(t => `
            <div class="translation-card">
              <div class="card-top">
                <div>
                  <div class="card-word">
                    <span>${t.word}</span>
                    <button class="speak-btn" onclick="speakText('${t.word}')" aria-label="Speak">🔊</button>
                  </div>
                  <div class="card-reading">${t.reading}</div>
                </div>
                <div class="level-badge">${t.level}</div>
              </div>
              <div class="card-meaning">${t.meaning}</div>
              <div class="example-box">
                <div class="example-ja">${t.exampleJa}</div>
                <div class="example-en">${t.exampleEn}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Practice Quiz Section -->
      <section class="quiz-section">
        <h2 style="font-size:1.8rem; font-weight:900; margin:0 0 10px 0; text-align:center; font-family:var(--font-display);">
          ${isEn ? 'Vocabulary Practice Quiz' : '表現の使い分けクイズ'}
        </h2>
        <p style="text-align:center; color:var(--text-secondary); margin-bottom:30px;">
          ${isEn ? 'Choose the most natural Japanese translation for this context:' : '示された日本語に対訳する最も自然な表現を選択肢から選びましょう。'}
        </p>
        
        <div style="font-size:1.3rem; font-weight:800; color:white; margin-bottom:20px; text-align:center; background:rgba(0,0,0,0.25); padding:20px; border-radius:var(--radius-md); border:1px solid rgba(255,255,255,0.03);">
          ${quizChoices[0]} ... (${cleanConcept})
        </div>

        <div class="choices-grid">
          ${quizChoices.map(c => `
            <button class="choice-btn" data-choice="${c}" onclick="checkAnswer(this, '${c}')">${c}</button>
          `).join('')}
        </div>

        <div class="explanation-box" id="q-explanation">
          <div style="font-size:1.15rem; font-weight:800; color:var(--success); margin-bottom:10px;">🎉 正解 / Correct!</div>
          <div style="color: var(--text-secondary); line-height:1.7;">
            <strong>${isEn ? 'Context Nuance:' : '言い回し・ニュアンス比較:'}</strong><br/>
            ${translations.map(t => `- <strong>${t.word}</strong>: ${t.nuance || 'Standard usage.'}`).join('<br/>')}
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="cta-card">
        <div style="font-size: 3rem; margin-bottom: 16px;">🦅</div>
        <h2 style="font-size:1.8rem; font-weight:800; margin:0 0 16px 0;">
          ${isEn ? 'Want to master Japanese natural vocabulary?' : '日本語の単語や言い回しをもっと鍛えたいですか？'}
        </h2>
        <p style="color: var(--text-secondary); margin-bottom:24px; font-size:1.05rem;">
          ${isEn
            ? 'Project Eagle automatically builds optimized review schedules for you. Over 10,000 interactive exams completely for free!'
            : 'Project EagleのAI機能は、あなたが忘れかけている語彙や間違いやすい表現を追跡。大好評の合格シミュレーターが完全無料で使えます。'}
        </p>
        <button class="cta-btn" onclick="window.location.href='https://soya-eagle-online.com/app?reverse_ref=${encodeURIComponent(concept)}&ref_type=reverse'">
          ${isEn ? 'Start Training Free ➔' : '今すぐ無料でトレーニングを始める ➔'}
        </button>
      </section>
    </main>

    <footer style="text-align: center; margin-top: 80px; padding-top: 20px; border-top: 1px solid var(--card-border); color: var(--text-muted); font-size: 0.85rem;">
      © ${new Date().getFullYear()} Project Eagle. All rights reserved.
    </footer>
  </div>

  <script>
    function speakText(text) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ja-JP';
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
        speakText('Correct!');
      } else {
        btn.classList.add('incorrect-choice');
        buttons.forEach(b => {
          if (b.getAttribute('data-choice') === correctAnswer) {
            b.classList.add('correct-choice');
          }
        });
        speakText('Incorrect!');
      }

      document.getElementById('q-explanation').style.display = 'block';
    }
  </script>
</body>
</html>`;
}

// Global pipeline runner
async function run() {
  console.log('🦅 ======================================================= 🦅');
  console.log('🦅   PROJECT EAGLE - REVERSE ENGLISH-TO-JAPANESE GEN       🦅');
  console.log('🦅 ======================================================= 🦅');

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
        });
      }
    });
  };

  console.log('Loading vocabulary resources into memory...');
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

  console.log(`Successfully merged ${allVocabs.length} vocabulary terms.`);

  // 2. Tokenize and Build Reverse Map
  console.log('Tokenizing and compiling reverse index...');
  const reverseMap = new Map();

  allVocabs.forEach(item => {
    // Split the English meaning by comma, semicolon, slash, and normalize
    const tokens = item.meaning
      .toLowerCase()
      .split(/,\s*|;\s*|\/\s*/)
      .map(t => t.trim().replace(/[().]/g, ''))
      .filter(t => t.length > 2 && !['the', 'and', 'for', 'with', 'from', 'this', 'that', 'have', 'make', 'some', 'any'].includes(t));

    tokens.forEach(token => {
      // Create a URL-safe concept slug
      const slug = token.replace(/\s+/g, '-');
      if (!reverseMap.has(slug)) {
        reverseMap.set(slug, []);
      }
      // Deduplicate within the same slug
      const existing = reverseMap.get(slug);
      if (!existing.some(x => x.word === item.word)) {
        existing.push(item);
      }
    });
  });

  console.log(`Formed a reverse map containing ${reverseMap.size} English concept keys.`);

  // Filter out concepts that are too generic (e.g. mapping to 100+ items) or empty
  const activeConcepts = [];
  reverseMap.forEach((list, concept) => {
    if (list.length >= 1 && list.length <= 40) {
      activeConcepts.push({ concept, translations: list });
    }
  });

  console.log(`Filtered reverse index: ${activeConcepts.length} high-fidelity concepts to pre-render.`);

  // Safety ceiling at 15,000 concepts (generating 30,000 pages)
  const finalConcepts = activeConcepts.slice(0, 15000);
  console.log(`💎 Output cap applied: pre-rendering ${finalConcepts.length} concepts (${finalConcepts.length * 2} pages).`);

  let generatedPages = 0;
  for (let i = 0; i < finalConcepts.length; i++) {
    const item = finalConcepts[i];
    const slug = item.concept;

    try {
      const htmlJa = generateReverseVocabHtml(slug, item.translations, false);
      const htmlEn = generateReverseVocabHtml(slug, item.translations, true);

      fs.writeFileSync(path.join(OUTPUT_DIR, `${slug}.html`), htmlJa, 'utf-8');
      fs.writeFileSync(path.join(OUTPUT_DIR, `${slug}-en.html`), htmlEn, 'utf-8');

      generatedPages += 2;

      if ((i + 1) % 5000 === 0 || i === finalConcepts.length - 1) {
        console.log(`Progress: (${i + 1}/${finalConcepts.length}) - Pre-rendered ${generatedPages} static pages...`);
      }
    } catch (err) {
      console.error(`⚠️ Failed to generate reverse page for concept "${slug}":`, err);
    }
  }

  const duration = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log('\n🦅 ======================================================= 🦅');
  console.log(`🎉 [COMPLETED] Pre-rendered ${generatedPages} Reverse Guide pages in ${duration}s!`);
  console.log('🦅 ======================================================= 🦅');
}

run().catch(err => {
  console.error('Fatal error in Reverse Vocabulary Generator:', err);
  process.exit(1);
});
