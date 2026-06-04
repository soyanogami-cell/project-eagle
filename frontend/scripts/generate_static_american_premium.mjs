import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Load our new premium American-targeted datasets
import { SEO_VOCAB_WASEI_EIGO } from '../src/data/seo_vocab_wasei_eigo.js';
import { SEO_VOCAB_AMERICAN_IDIOMS } from '../src/data/seo_vocab_american_idioms.js';
import { SEO_VOCAB_NATIVE_PITFALLS } from '../src/data/seo_vocab_native_pitfalls.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PUBLIC_DIR = path.join(__dirname, '../public');

// Ensure output directories exist
const DIRS = {
  wasei: path.join(PUBLIC_DIR, 'guide/wasei-eigo'),
  idiom: path.join(PUBLIC_DIR, 'guide/idiom-to-japanese'),
  pitfall: path.join(PUBLIC_DIR, 'guide/native-pitfalls'),
};

Object.values(DIRS).forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Premium Glassmorphism Styling System
const COMMON_CSS_VARS = `
    :root {
      --bg-gradient: linear-gradient(135deg, #0b0c16 0%, #121528 50%, #1b1f3c 100%);
      --bg-mesh: radial-gradient(ellipse at 10% 20%, rgba(100, 108, 255, 0.08) 0%, transparent 50%),
                 radial-gradient(ellipse at 90% 80%, rgba(255, 100, 150, 0.05) 0%, transparent 50%);
      --panel-bg: rgba(22, 26, 46, 0.85);
      --card-bg: rgba(28, 33, 58, 0.65);
      --card-border: rgba(255, 255, 255, 0.05);
      --text-primary: #f0f2f8;
      --text-secondary: #a2abbf;
      --text-muted: #5e6680;
      --primary: #646cff;
      --accent-wasei: #ff4757;
      --accent-idiom: #10b981;
      --accent-pitfall: #ffa502;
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

// Helper to write static pages asynchronously in safe batches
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

// Template generator for Wasei-Eigo (和製英語)
function generateWaseiEigoHtml(item, isEn, slug) {
  const canonicalUrl = `https://soya-eagle-online.com/guide/wasei-eigo/${slug}${isEn ? '-en' : ''}`;
  const alternateUrl = `https://soya-eagle-online.com/guide/wasei-eigo/${slug}${isEn ? '' : '-en'}`;

  const title = isEn
    ? `"${item.englishWasei}" in Japanese doesn't mean what you think! | Katakana loanwords`
    : `和製英語「${item.englishWasei}」の正しい意味と英語表現 | アメリカ英語との違いを徹底比較`;

  const desc = isEn
    ? `Did you know that "${item.englishWasei}" in Japanese actually means "${item.meaning}"? Learn why Americans get confused and how to use it correctly with quizzes.`
    : `日本人が使いがちな「${item.englishWasei}」は、アメリカ英語では「${item.englishReal}」と呼びます。決定的な意味の違いやネイティブの正しい使い方を無料クイズで解説！`;

  const quizChoices = item.demoQuestions[0].choices;
  const correctAnswer = item.demoQuestions[0].answers[0];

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

    .premium-hero {
      text-align: center;
      background: var(--panel-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 50px 30px;
      box-shadow: var(--shadow-lg);
      margin-bottom: 40px;
      position: relative;
      overflow: hidden;
    }

    .premium-tag {
      display: inline-block;
      padding: 6px 18px;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 800;
      background: var(--accent-wasei);
      color: white;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 20px;
    }

    h1 {
      font-family: var(--font-display);
      font-size: 2.8rem;
      font-weight: 900;
      margin: 0 0 10px 0;
    }

    .subtitle {
      font-size: 1.25rem;
      color: var(--text-secondary);
      max-width: 600px;
      margin: 0 auto 30px;
    }

    .vs-box {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-bottom: 40px;
    }

    .vs-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 30px;
      text-align: left;
      box-shadow: var(--shadow-md);
      position: relative;
    }

    .vs-card::after {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; height: 4px;
    }

    .wasei-side::after {
      background: var(--accent-wasei);
    }

    .real-side::after {
      background: var(--success);
    }

    .vs-label {
      font-size: 0.8rem;
      color: var(--text-muted);
      text-transform: uppercase;
      font-weight: bold;
      letter-spacing: 1px;
      margin-bottom: 8px;
    }

    .vs-title {
      font-family: var(--font-display);
      font-size: 2.2rem;
      font-weight: 900;
      margin: 0 0 12px 0;
    }

    .wasei-side .vs-title {
      color: var(--accent-wasei);
    }

    .real-side .vs-title {
      color: var(--success);
    }

    .vs-meaning {
      font-size: 1.2rem;
      font-weight: 700;
      color: white;
      margin-bottom: 16px;
    }

    .explain-box {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 30px;
      box-shadow: var(--shadow-lg);
      margin-bottom: 40px;
      text-align: left;
    }

    .example-box {
      background: rgba(0,0,0,0.2);
      border-radius: var(--radius-md);
      padding: 20px;
      margin-top: 20px;
      border: 1px solid rgba(255,255,255,0.03);
    }

    .example-title {
      font-size: 0.85rem;
      color: var(--text-muted);
      font-weight: bold;
      text-transform: uppercase;
      margin-bottom: 8px;
    }

    .quiz-section {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 40px;
      box-shadow: var(--shadow-lg);
      margin-bottom: 40px;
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
      font-size: 1.1rem;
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
        <div class="premium-tag">Wasei-Eigo Breakdown</div>
        <h1>${isEn ? `The Mystery of "${item.englishWasei}"` : `和製英語「${item.englishWasei}」`}</h1>
        <p class="subtitle">${isEn ? `Why does Japanese use this word, and what does it actually mean?` : `カタカナ英語とアメリカ英語の決定的なギャップをスッキリ解決！`}</p>
      </div>

      <div class="vs-box">
        <div class="vs-card wasei-side">
          <div class="vs-label">Katakana Japanese</div>
          <h2 class="vs-title">${item.englishWasei}</h2>
          <div class="vs-meaning">${item.word}</div>
          <p style="color: var(--text-secondary); margin:0;">${isEn ? 'Means in Japan:' : '日本での意味:'}<br/><strong>${item.meaning}</strong></p>
        </div>
        <div class="vs-card real-side">
          <div class="vs-label">Correct American English</div>
          <h2 class="vs-title">${item.englishReal}</h2>
          <div class="vs-meaning">${item.englishReal}</div>
          <p style="color: var(--text-secondary); margin:0;">${isEn ? 'Use this in America:' : 'アメリカでの表現:'}<br/><strong>${item.englishReal}</strong></p>
        </div>
      </div>

      <div class="explain-box">
        <h2 style="font-family: var(--font-display); font-size:1.8rem; font-weight:800; margin:0 0 16px 0; color:white;">
          ${isEn ? 'Cultural Nuance & Explanation' : 'ニュアンス解説と違い'}
        </h2>
        <p style="color:var(--text-secondary); font-size:1.1rem; line-height:1.8; margin:0;">
          ${item.nuance}
        </p>

        <div class="example-box">
          <div class="example-title">${isEn ? 'Bilingual Practice Sentence' : '実用例文・対訳'}</div>
          <div style="font-size:1.3rem; font-weight:800; color:white; margin-bottom:8px;">${item.exampleJa}</div>
          <div style="font-size:1.05rem; color:var(--text-secondary);">${item.exampleEn}</div>
        </div>
      </div>

      <section class="quiz-section">
        <h2 style="font-size:1.8rem; font-weight:900; margin:0 0 10px 0; text-align:center; font-family:var(--font-display);">
          ${isEn ? 'Confirm Your Knowledge' : '理解度確認クイズ'}
        </h2>
        <p style="text-align:center; color:var(--text-secondary); margin-bottom:30px;">
          ${isEn ? 'Choose the correct option representing this context:' : '文脈に最も適した選択肢を選びましょう！'}
        </p>
        
        <div style="font-size:1.35rem; font-weight:800; color:white; margin-bottom:20px; text-align:center; background:rgba(0,0,0,0.2); padding:20px; border-radius:var(--radius-md);">
          ${item.demoQuestions[0].question}
        </div>

        <div class="choices-grid">
          ${quizChoices.map(c => `
            <button class="choice-btn" data-choice="${c}" onclick="checkAnswer(this, '${c}')">${c}</button>
          `).join('')}
        </div>

        <div class="explanation-box" id="q-explanation">
          <div style="font-size:1.25rem; font-weight:800; color:var(--success); margin-bottom:10px;">🎉 Perfect!</div>
          <p style="color:var(--text-secondary); margin:0;">
            ${isEn ? `You got it right! Remember: "${item.englishWasei}" represents "${item.meaning}" in Japan, whereas native speakers use "${item.englishReal}".` : `正解です！カタカナの「${item.englishWasei}」は日本では「${item.meaning}」ですが、アメリカ英語の「${item.englishReal}」と区別して使いましょう。`}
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

// Template generator for American Idioms (イディオム)
function generateAmericanIdiomHtml(item, isEn, slug) {
  const canonicalUrl = `https://soya-eagle-online.com/guide/idiom-to-japanese/${slug}${isEn ? '-en' : ''}`;
  const alternateUrl = `https://soya-eagle-online.com/guide/idiom-to-japanese/${slug}${isEn ? '' : '-en'}`;

  const title = isEn
    ? `How to say "${item.englishIdiom}" in natural Japanese | Idiom guide`
    : `英語表現「${item.englishIdiom}」の自然な日本語訳・超訳 | 使い分け・例文`;

  const desc = isEn
    ? `Discover the perfect Japanese equivalent for the American idiom "${item.englishIdiom}". Understand the cultural translation and practice with interactive quizzes.`
    : `アメリカ英語の「${item.englishIdiom}」は日本語でどう言う？「${item.japaneseEquivalent}」などの超訳、直訳との違い、ネイティブの使い分けやクイズを完備！`;

  const quizChoices = item.demoQuestions[0].choices;
  const correctAnswer = item.demoQuestions[0].answers[0];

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

    .premium-hero {
      text-align: center;
      background: var(--panel-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 50px 30px;
      box-shadow: var(--shadow-lg);
      margin-bottom: 40px;
    }

    .premium-tag {
      display: inline-block;
      padding: 6px 18px;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 800;
      background: var(--accent-idiom);
      color: white;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 20px;
    }

    h1 {
      font-family: var(--font-display);
      font-size: 2.8rem;
      font-weight: 900;
      margin: 0 0 10px 0;
    }

    .subtitle {
      font-size: 1.25rem;
      color: var(--text-secondary);
      max-width: 600px;
      margin: 0 auto 30px;
    }

    .idiom-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      margin-bottom: 40px;
    }

    .idiom-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 30px;
      box-shadow: var(--shadow-md);
      text-align: left;
      position: relative;
    }

    .idiom-card::after {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; height: 4px;
      background: var(--accent-idiom);
    }

    .card-label {
      font-size: 0.8rem;
      color: var(--text-muted);
      text-transform: uppercase;
      font-weight: bold;
      letter-spacing: 1px;
      margin-bottom: 8px;
    }

    .card-title {
      font-family: var(--font-display);
      font-size: 2.2rem;
      font-weight: 900;
      color: white;
      margin: 0 0 12px 0;
    }

    .explain-box {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 30px;
      box-shadow: var(--shadow-lg);
      margin-bottom: 40px;
      text-align: left;
    }

    .example-box {
      background: rgba(0,0,0,0.2);
      border-radius: var(--radius-md);
      padding: 20px;
      margin-top: 20px;
      border: 1px solid rgba(255,255,255,0.03);
    }

    .quiz-section {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 40px;
      box-shadow: var(--shadow-lg);
      margin-bottom: 40px;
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
      font-size: 1.1rem;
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
        <div class="premium-tag">Idiomatic Super-Translation</div>
        <h1>${isEn ? `Translate "${item.englishIdiom}"` : `イディオム「${item.englishIdiom}」`}</h1>
        <p class="subtitle">${isEn ? `How native Americans express this concept in natural, fluent Japanese.` : `アメリカ英語の日常イディオムに対応する自然な日本語の超訳ガイド！`}</p>
      </div>

      <div class="idiom-grid">
        <div class="idiom-card">
          <div class="card-label">American Idiom</div>
          <h2 class="card-title">${item.englishIdiom}</h2>
          <p style="color:var(--text-secondary); margin:0;">${isEn ? 'Literal meaning:' : '直訳の意味:'}<br/><strong>"${item.englishIdiom}"</strong></p>
        </div>
        <div class="idiom-card">
          <div class="card-label">Natural Japanese super-translation</div>
          <h2 class="card-title" style="color: var(--accent-idiom);">${item.japaneseEquivalent}</h2>
          <p style="color:var(--text-secondary); margin:0;">${isEn ? 'Pronounced:' : 'よみがな:'}<br/><strong>${item.reading}</strong></p>
        </div>
      </div>

      <div class="explain-box">
        <h2 style="font-family: var(--font-display); font-size:1.8rem; font-weight:800; margin:0 0 16px 0; color:white;">
          ${isEn ? 'Nuance & Cultural Context' : '文化的ニュアンスと解説'}
        </h2>
        <p style="color:var(--text-secondary); font-size:1.1rem; line-height:1.8; margin:0;">
          ${item.nuance}
        </p>

        <div class="example-box">
          <div class="card-label">${isEn ? 'Practice Context' : '実用例文・対訳'}</div>
          <div style="font-size:1.3rem; font-weight:800; color:white; margin-bottom:8px;">${item.exampleJa}</div>
          <div style="font-size:1.05rem; color:var(--text-secondary);">${item.exampleEn}</div>
        </div>
      </div>

      <section class="quiz-section">
        <h2 style="font-size:1.8rem; font-weight:900; margin:0 0 10px 0; text-align:center; font-family:var(--font-display);">
          ${isEn ? 'Review Quiz' : '定着確認テスト'}
        </h2>
        <p style="text-align:center; color:var(--text-secondary); margin-bottom:30px;">
          ${isEn ? 'Choose the correct option representing this context:' : '文脈に最も適した日本語を選択しましょう！'}
        </p>
        
        <div style="font-size:1.35rem; font-weight:800; color:white; margin-bottom:20px; text-align:center; background:rgba(0,0,0,0.2); padding:20px; border-radius:var(--radius-md);">
          ${item.demoQuestions[0].question}
        </div>

        <div class="choices-grid">
          ${quizChoices.map(c => `
            <button class="choice-btn" data-choice="${c}" onclick="checkAnswer(this, '${c}')">${c}</button>
          `).join('')}
        </div>

        <div class="explanation-box" id="q-explanation">
          <div style="font-size:1.25rem; font-weight:800; color:var(--success); margin-bottom:10px;">🎉 Spot on!</div>
          <p style="color:var(--text-secondary); margin:0;">
            ${isEn ? `Excellent translation! The idiom "${item.englishIdiom}" maps beautifully to "${item.japaneseEquivalent}" in Japanese.` : `素晴らしい超訳です！イディオム「${item.englishIdiom}」は、日本語では「${item.japaneseEquivalent}」と完璧に対応します。`}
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

// Template generator for Native Pitfalls (文法対比)
function generateNativePitfallHtml(item, isEn, slug) {
  const canonicalUrl = `https://soya-eagle-online.com/guide/native-pitfalls/${slug}${isEn ? '-en' : ''}`;
  const alternateUrl = `https://soya-eagle-online.com/guide/native-pitfalls/${slug}${isEn ? '' : '-en'}`;

  const title = isEn
    ? `Avoid the "${item.englishConcept}" pitfall in Japanese grammar! | Native Guide`
    : `英語ネイティブが必ず間違える日本語表現「${item.englishConcept}」の使い分け | 決定的な違い`;

  const desc = isEn
    ? `Are you translating "${item.englishConcept}" literally into Japanese? Learn the body parts and social directions that native speakers use with quizzes.`
    : `英語の「${item.englishConcept}」を直訳していませんか？日本人特有の「${item.japaneseOptions}」などの細かい違いや正しい使い分けを無料テストで完璧にマスター！`;

  const quizChoices = item.demoQuestions[0].choices;
  const correctAnswer = item.demoQuestions[0].answers[0];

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

    .premium-hero {
      text-align: center;
      background: var(--panel-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 50px 30px;
      box-shadow: var(--shadow-lg);
      margin-bottom: 40px;
    }

    .premium-tag {
      display: inline-block;
      padding: 6px 18px;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 800;
      background: var(--accent-pitfall);
      color: white;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 20px;
    }

    h1 {
      font-family: var(--font-display);
      font-size: 2.8rem;
      font-weight: 900;
      margin: 0 0 10px 0;
    }

    .subtitle {
      font-size: 1.25rem;
      color: var(--text-secondary);
      max-width: 600px;
      margin: 0 auto 30px;
    }

    .pitfall-panel {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 35px;
      box-shadow: var(--shadow-lg);
      margin-bottom: 40px;
      text-align: left;
      position: relative;
    }

    .pitfall-panel::after {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; height: 4px;
      background: var(--accent-pitfall);
    }

    .panel-label {
      font-size: 0.8rem;
      color: var(--text-muted);
      text-transform: uppercase;
      font-weight: bold;
      letter-spacing: 1px;
      margin-bottom: 8px;
    }

    .panel-title {
      font-family: var(--font-display);
      font-size: 2.2rem;
      font-weight: 900;
      color: white;
      margin: 0 0 16px 0;
    }

    .explain-box {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 30px;
      box-shadow: var(--shadow-lg);
      margin-bottom: 40px;
      text-align: left;
    }

    .example-box {
      background: rgba(0,0,0,0.2);
      border-radius: var(--radius-md);
      padding: 20px;
      margin-top: 20px;
      border: 1px solid rgba(255,255,255,0.03);
    }

    .quiz-section {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 40px;
      box-shadow: var(--shadow-lg);
      margin-bottom: 40px;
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
      font-size: 1.1rem;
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
        <div class="premium-tag">Native Grammar Pitfalls</div>
        <h1>${isEn ? `The "${item.englishConcept}" Pitfall` : `日本語の「${item.englishConcept}」の罠`}</h1>
        <p class="subtitle">${isEn ? `Avoid the literal translation error and master natural Japanese nuances.` : `英語をそのまま直訳してはいけない！日本人が使い分ける表現の決定版。`}</p>
      </div>

      <div class="pitfall-panel">
        <div class="panel-label">English Concept</div>
        <h2 class="panel-title">To represent "${item.englishConcept}" in Japanese:</h2>
        <div style="font-size:1.35rem; font-weight:800; color:var(--accent-pitfall); margin-bottom:12px;">
          ${item.japaneseOptions}
        </div>
        <p style="color:var(--text-secondary); margin:0;">${isEn ? 'Options and readings:' : '主な表現とよみがな:'}<br/><strong>${item.reading}</strong></p>
      </div>

      <div class="explain-box">
        <h2 style="font-family: var(--font-display); font-size:1.8rem; font-weight:800; margin:0 0 16px 0; color:white;">
          ${isEn ? 'How to choose the correct verb / suffix' : '正しい使い分けとニュアンス解説'}
        </h2>
        <p style="color:var(--text-secondary); font-size:1.1rem; line-height:1.8; margin:0;">
          ${item.nuance}
        </p>

        <div class="example-box">
          <div class="panel-label">${isEn ? 'Context Scenario' : '実用例文・対訳'}</div>
          <div style="font-size:1.3rem; font-weight:800; color:white; margin-bottom:8px;">${item.exampleJa}</div>
          <div style="font-size:1.05rem; color:var(--text-secondary);">${item.exampleEn}</div>
        </div>
      </div>

      <section class="quiz-section">
        <h2 style="font-size:1.8rem; font-weight:900; margin:0 0 10px 0; text-align:center; font-family:var(--font-display);">
          ${isEn ? 'Nuance Quiz' : '定着理解テスト'}
        </h2>
        <p style="text-align:center; color:var(--text-secondary); margin-bottom:30px;">
          ${isEn ? 'Choose the correct option representing this context:' : 'この文脈に最も適した日本語を選択しましょう！'}
        </p>
        
        <div style="font-size:1.35rem; font-weight:800; color:white; margin-bottom:20px; text-align:center; background:rgba(0,0,0,0.2); padding:20px; border-radius:var(--radius-md);">
          ${item.demoQuestions[0].question}
        </div>

        <div class="choices-grid">
          ${quizChoices.map(c => `
            <button class="choice-btn" data-choice="${c}" onclick="checkAnswer(this, '${c}')">${c}</button>
          `).join('')}
        </div>

        <div class="explanation-box" id="q-explanation">
          <div style="font-size:1.25rem; font-weight:800; color:var(--success); margin-bottom:10px;">🎉 Spot on!</div>
          <p style="color:var(--text-secondary); margin:0;">
            ${isEn ? `Excellent understanding of the difference! Native speakers will be thoroughly impressed by your precise word choice.` : `素晴らしい理解です！ネイティブスピーカーも感心する正確な使い分けができています。`}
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
  console.log('🦅    PROJECT EAGLE - PREMIUM AMERICAN SEO GENERATOR      🦅');
  console.log('🦅 ======================================================= 🦅');

  const startTime = Date.now();
  const tasks = [];

  // A. Compile Wasei-Eigo tasks
  console.log('Compiling Wasei-Eigo premium pages...');
  Object.keys(SEO_VOCAB_WASEI_EIGO).forEach(key => {
    const item = SEO_VOCAB_WASEI_EIGO[key];
    const slug = key.replace('wasei_', '').toLowerCase();
    
    // Japanese version
    tasks.push({
      filePath: path.join(DIRS.wasei, `${slug}.html`),
      content: generateWaseiEigoHtml(item, false, slug)
    });
    // English version
    tasks.push({
      filePath: path.join(DIRS.wasei, `${slug}-en.html`),
      content: generateWaseiEigoHtml(item, true, slug)
    });
  });

  // B. Compile American Idioms tasks
  console.log('Compiling American Idioms premium pages...');
  Object.keys(SEO_VOCAB_AMERICAN_IDIOMS).forEach(key => {
    const item = SEO_VOCAB_AMERICAN_IDIOMS[key];
    const slug = key.replace('idiom_', '').replace(/_/g, '-').toLowerCase();

    // Japanese version
    tasks.push({
      filePath: path.join(DIRS.idiom, `${slug}.html`),
      content: generateAmericanIdiomHtml(item, false, slug)
    });
    // English version
    tasks.push({
      filePath: path.join(DIRS.idiom, `${slug}-en.html`),
      content: generateAmericanIdiomHtml(item, true, slug)
    });
  });

  // C. Compile Native Pitfalls tasks
  console.log('Compiling Native Pitfalls premium pages...');
  Object.keys(SEO_VOCAB_NATIVE_PITFALLS).forEach(key => {
    const item = SEO_VOCAB_NATIVE_PITFALLS[key];
    const slug = key.replace('pitfall_', '').replace(/_/g, '-').toLowerCase();

    // Japanese version
    tasks.push({
      filePath: path.join(DIRS.pitfall, `${slug}.html`),
      content: generateNativePitfallHtml(item, false, slug)
    });
    // English version
    tasks.push({
      filePath: path.join(DIRS.pitfall, `${slug}-en.html`),
      content: generateNativePitfallHtml(item, true, slug)
    });
  });

  console.log(`\n💎 Total American Native Targeted Pages to write: ${tasks.length}`);
  console.log('Initiating safe async disk writing streams...');
  await writeBatchThrottled(tasks, 50);

  const duration = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log('\n🦅 ======================================================= 🦅');
  console.log(`🎉 [COMPLETED] Rendered and wrote ${tasks.length} American Native SEO files in ${duration}s!`);
  console.log('🦅 ======================================================= 🦅');
}

main().catch(err => {
  console.error('Fatal error in American premium builder:', err);
  process.exit(1);
});
