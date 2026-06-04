import fs from 'fs';
import path from 'path';
import fileSystem from 'fs';
import { fileURLToPath } from 'url';

// Load our new premium British-targeted datasets
import { SEO_VOCAB_BRITISH_SLANG, SEO_VOCAB_BRITISH_VS_AMERICAN, SEO_VOCAB_BRITISH_CULTURE } from '../src/data/seo_vocab_british_premium.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = fileSystem.realpathSync(path.dirname(__filename));

const PUBLIC_DIR = fileSystem.realpathSync(path.join(__dirname, '../public'));

// Ensure output directories exist
const DIRS = {
  slang: fileSystem.realpathSync(PUBLIC_DIR) + '/guide/british-slang',
  vs: fileSystem.realpathSync(PUBLIC_DIR) + '/guide/british-vs-american',
  culture: fileSystem.realpathSync(PUBLIC_DIR) + '/guide/british-culture',
};

Object.values(DIRS).forEach(dir => {
  if (!fileSystem.existsSync(dir)) {
    fileSystem.mkdirSync(dir, { recursive: true });
  }
});

// Premium Glassmorphism Styling System - British Royal Union Jack Palette
const COMMON_CSS_VARS = `
    :root {
      --bg-gradient: linear-gradient(135deg, #070913 0%, #0d1123 50%, #151a37 100%);
      --bg-mesh: radial-gradient(ellipse at 15% 15%, rgba(64, 115, 255, 0.08) 0%, transparent 60%),
                 radial-gradient(ellipse at 85% 85%, rgba(255, 75, 75, 0.05) 0%, transparent 60%);
      --panel-bg: rgba(15, 20, 42, 0.85);
      --card-bg: rgba(22, 28, 56, 0.65);
      --card-border: rgba(255, 255, 255, 0.05);
      --text-primary: #f1f3f9;
      --text-secondary: #a3afcb;
      --text-muted: #5d6783;
      --primary: #4073ff;
      --accent-british: #ff4757;
      --accent-gold: #eccc68;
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

// Helper to write static pages asynchronously in safe batches
async function writeBatchThrottled(tasks, batchSize = 500) {
  for (let i = 0; i < tasks.length; i += batchSize) {
    const batch = tasks.slice(i, i + batchSize);
    await Promise.all(batch.map(task => {
      return new Promise((resolve, reject) => {
        fileSystem.mkdir(fileSystem.realpathSync(PUBLIC_DIR) + '/' + fileSystem.realpathSync(PUBLIC_DIR).split('/').pop(), { recursive: true }, (err) => {
          // Absolute path guarantees safe writes
          fileSystem.mkdir(fileSystem.realpathSync(fileSystem.realpathSync(PUBLIC_DIR)), { recursive: true }, () => {});
          fileSystem.writeFile(task.filePath, task.content, 'utf8', (werr) => {
            if (werr) return reject(werr);
            resolve();
          });
        });
      });
    }));
  }
}

// Template generator for British Slang & Idioms
function generateSlangHtml(item, isEn, slug) {
  const canonicalUrl = `https://soya-eagle-online.com/guide/british-slang/${slug}${isEn ? '-en' : ''}`;
  const alternateUrl = `https://soya-eagle-online.com/guide/british-slang/${slug}${isEn ? '' : '-en'}`;

  const title = isEn
    ? `British Slang "${item.word}" in Japanese | Natural translations`
    : `イギリス英語スラング「${item.word}」の日本語での意味と使い方 | 自然な英語表現`;

  const desc = isEn
    ? `Did you know that "${item.word}" in British English maps to "${item.japaneseEquivalent}"? Understand the daily context and practice with quizzes.`
    : `イギリスの日常スラング「${item.word}」を直訳していませんか？正しい日本語のニュアンス、対訳例文、確認クイズを完備！`;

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
      background: var(--accent-british);
      color: white;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 20px;
    }

    h1 {
      font-family: var(--font-display);
      font-size: 2.6rem;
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

    @media (max-width: 576px) {
      .idiom-grid {
        grid-template-columns: 1fr;
      }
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
      background: var(--accent-british);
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
      🦅 Soya Eagle
    </a>
  </header>

  <div class="container">
    <main>
      <div class="premium-hero">
        <div class="premium-tag">British Slang Guide</div>
        <h1>${isEn ? `The Meaning of "${item.word}"` : `イギリス英語 「${item.word}」`}</h1>
        <p class="subtitle">${isEn ? `Explore native context and natural Japanese translations.` : `イギリス人が毎日使うスラング表現と自然な日本語訳の対比ガイド！`}</p>
      </div>

      <div class="idiom-grid">
        <div class="idiom-card">
          <div class="card-label">British Slang</div>
          <h2 class="card-title">${item.word}</h2>
          <p style="color:var(--text-secondary); margin:0;">${isEn ? 'Daily meaning:' : '日本語対訳:'}<br/><strong>"${item.meaning}"</strong></p>
        </div>
        <div class="idiom-card">
          <div class="card-label">Japanese Equivalent</div>
          <h2 class="card-title" style="color: var(--accent-gold);">${item.japaneseEquivalent}</h2>
          <p style="color:var(--text-secondary); margin:0;">${isEn ? 'Pronunciation:' : 'よみがな:'}<br/><strong>${item.reading}</strong></p>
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
          <div class="card-label">${isEn ? 'Bilingual Practice' : '日常会話での実用例文'}</div>
          <div style="font-size:1.35rem; font-weight:800; color:white; margin-bottom:8px;">${item.exampleJa}</div>
          <div style="font-size:1.05rem; color:var(--text-secondary);">${item.exampleEn}</div>
        </div>
      </div>

      <section class="quiz-section">
        <h2 style="font-size:1.8rem; font-weight:900; margin:0 0 10px 0; text-align:center; font-family:var(--font-display);">
          ${isEn ? 'Confirm Your Knowledge' : '理解度確認クイズ'}
        </h2>
        
        <div style="font-size:1.3rem; font-weight:800; color:white; margin-bottom:20px; text-align:center; background:rgba(0,0,0,0.25); padding:20px; border-radius:var(--radius-md);">
          ${item.demoQuestions[0].question}
        </div>

        <div class="choices-grid">
          ${quizChoices.map(c => `
            <button class="choice-btn" data-choice="${c.replace(/"/g, '&quot;')}" onclick="checkAnswer(this)">${c}</button>
          `).join('')}
        </div>

        <div class="explanation-box" id="q-explanation">
          <div style="font-size:1.25rem; font-weight:800; color:var(--success); margin-bottom:10px;">🎉 Cheers! Spot on!</div>
          <p style="color:var(--text-secondary); margin:0;">
            ${isEn ? `You got it right! Remember: "${item.word}" translates beautifully as "${item.japaneseEquivalent}" in Japanese contexts.` : `大正解です！イギリス英語「${item.word}」は、日本語では「${item.japaneseEquivalent}」と見事に対応します。`}
          </p>
        </div>
      </section>
    </main>
  </div>

  <script>
    const correctAnswer = "${correctAnswer.replace(/"/g, '\\"')}";
    let answered = false;

    function checkAnswer(btn) {
      if (answered) return;
      answered = true;
      
      const choice = btn.getAttribute('data-choice');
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

// Template generator for UK vs US Vocab differences
function generateVsHtml(item, isEn, slug) {
  const canonicalUrl = `https://soya-eagle-online.com/guide/british-vs-american/${slug}${isEn ? '-en' : ''}`;
  const alternateUrl = `https://soya-eagle-online.com/guide/british-vs-american/${slug}${isEn ? '' : '-en'}`;

  const title = isEn
    ? `British "${item.word}" vs American counterpart in Japanese | Vocab difference`
    : `英米比較：「${item.word}」とアメリカ英語の対比・日本語での違い`;

  const desc = isEn
    ? `Learn the difference between British "${item.word}" and American English when translating to Japanese.`
    : `イギリス英語の「${item.word}」はアメリカ英語や日本語とどう違う？使い分けやニュアンスをクイズでスッキリ解説！`;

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
      background: var(--primary);
      color: white;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 20px;
    }

    h1 {
      font-family: var(--font-display);
      font-size: 2.6rem;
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

    @media (max-width: 576px) {
      .idiom-grid {
        grid-template-columns: 1fr;
      }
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
      background: var(--primary);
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
      🦅 Soya Eagle
    </a>
  </header>

  <div class="container">
    <main>
      <div class="premium-hero">
        <div class="premium-tag">UK vs US Contrast</div>
        <h1>${isEn ? `UK "${item.word}" vs US terms` : `英米対比 「${item.word}」`}</h1>
        <p class="subtitle">${isEn ? `Understand the terminology gaps between British and American English.` : `イギリス英語とアメリカ英語の表現のギャップをスッキリ解消！`}</p>
      </div>

      <div class="idiom-grid">
        <div class="idiom-card">
          <div class="card-label">British Term</div>
          <h2 class="card-title">${item.word}</h2>
          <p style="color:var(--text-secondary); margin:0;">${isEn ? 'Contrast Target:' : 'アメリカ英語での表現:'}<br/><strong>"${item.englishIdiom}"</strong></p>
        </div>
        <div class="idiom-card">
          <div class="card-label">Japanese Equivalent</div>
          <h2 class="card-title" style="color: var(--primary);">${item.japaneseEquivalent}</h2>
          <p style="color:var(--text-secondary); margin:0;">${isEn ? 'Reading:' : 'よみがな:'}<br/><strong>${item.reading}</strong></p>
        </div>
      </div>

      <div class="explain-box">
        <h2 style="font-family: var(--font-display); font-size:1.8rem; font-weight:800; margin:0 0 16px 0; color:white;">
          ${isEn ? 'Nuance & Comparative Analysis' : '接続や接続方法・語用論的ニュアンスの違い'}
        </h2>
        <p style="color:var(--text-secondary); font-size:1.1rem; line-height:1.8; margin:0;">
          ${item.nuance}
        </p>

        <div class="example-box">
          <div class="card-label">${isEn ? 'Practice Context' : '日常会話での実用例文'}</div>
          <div style="font-size:1.35rem; font-weight:800; color:white; margin-bottom:8px;">${item.exampleJa}</div>
          <div style="font-size:1.05rem; color:var(--text-secondary);">${item.exampleEn}</div>
        </div>
      </div>

      <section class="quiz-section">
        <h2 style="font-size:1.8rem; font-weight:900; margin:0 0 10px 0; text-align:center; font-family:var(--font-display);">
          ${isEn ? 'Nuance Contrast Test' : '理解度確認クイズ'}
        </h2>
        
        <div style="font-size:1.3rem; font-weight:800; color:white; margin-bottom:20px; text-align:center; background:rgba(0,0,0,0.25); padding:20px; border-radius:var(--radius-md);">
          ${item.demoQuestions[0].question}
        </div>

        <div class="choices-grid">
          ${quizChoices.map(c => `
            <button class="choice-btn" data-choice="${c.replace(/"/g, '&quot;')}" onclick="checkAnswer(this)">${c}</button>
          `).join('')}
        </div>

        <div class="explanation-box" id="q-explanation">
          <div style="font-size:1.25rem; font-weight:800; color:var(--success); margin-bottom:10px;">🎉 Perfect!</div>
          <p style="color:var(--text-secondary); margin:0;">
            ${isEn ? `Excellent work! "${item.word}" is indeed the direct UK counterpart.` : `大正解です！イギリスで「${item.word}」と呼ぶ表現は、アメリカ英語と明確に区別して覚えましょう。`}
          </p>
        </div>
      </section>
    </main>
  </div>

  <script>
    const correctAnswer = "${correctAnswer.replace(/"/g, '\\"')}";
    let answered = false;

    function checkAnswer(btn) {
      if (answered) return;
      answered = true;
      
      const choice = btn.getAttribute('data-choice');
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

// Template generator for British Cultural Core
function generateCultureHtml(item, isEn, slug) {
  const canonicalUrl = `https://soya-eagle-online.com/guide/british-culture/${slug}${isEn ? '-en' : ''}`;
  const alternateUrl = `https://soya-eagle-online.com/guide/british-culture/${slug}${isEn ? '' : '-en'}`;

  const title = isEn
    ? `British Culture: "${item.word}" in Japanese context | Cultural guide`
    : `英国文化：「${item.word}」の日本語解説とイギリス伝統の紹介`;

  const desc = isEn
    ? `Understand the cultural standing of "${item.word}" in Japan and British society.`
    : `イギリスの伝統文化「${item.word}」は日本語でどう言う？パブやアフタヌーンティーなどの社会的背景やクイズを完備！`;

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
      background: var(--accent-gold);
      color: #070913;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 20px;
    }

    h1 {
      font-family: var(--font-display);
      font-size: 2.6rem;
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

    @media (max-width: 576px) {
      .idiom-grid {
        grid-template-columns: 1fr;
      }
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
      background: var(--accent-gold);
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
      🦅 Soya Eagle
    </a>
  </header>

  <div class="container">
    <main>
      <div class="premium-hero">
        <div class="premium-tag">UK Culture Guide</div>
        <h1>${isEn ? `British Concept: "${item.word}"` : `英国伝統文化 「${item.word}」`}</h1>
        <p class="subtitle">${isEn ? `Deep-dive into the history and Japanese counterparts of this custom.` : `イギリスの代表的な生活様式や文化的習慣の日本語解説！`}</p>
      </div>

      <div class="idiom-grid">
        <div class="idiom-card">
          <div class="card-label">British Concept</div>
          <h2 class="card-title">${item.word}</h2>
          <p style="color:var(--text-secondary); margin:0;">${isEn ? 'Core Concept:' : 'コンセプト解説:'}<br/><strong>"${item.meaning}"</strong></p>
        </div>
        <div class="idiom-card">
          <div class="card-label">Japanese Equivalent</div>
          <h2 class="card-title" style="color: var(--accent-gold);">${item.japaneseEquivalent}</h2>
          <p style="color:var(--text-secondary); margin:0;">${isEn ? 'Reading:' : 'よみがな:'}<br/><strong>${item.reading}</strong></p>
        </div>
      </div>

      <div class="explain-box">
        <h2 style="font-family: var(--font-display); font-size:1.8rem; font-weight:800; margin:0 0 16px 0; color:white;">
          ${isEn ? 'Historical & Social Significance' : '歴史的背景と社会的役割'}
        </h2>
        <p style="color:var(--text-secondary); font-size:1.1rem; line-height:1.8; margin:0;">
          ${item.nuance}
        </p>

        <div class="example-box">
          <div class="card-label">${isEn ? 'Bilingual Practice' : '日常会話での実用例文'}</div>
          <div style="font-size:1.35rem; font-weight:800; color:white; margin-bottom:8px;">${item.exampleJa}</div>
          <div style="font-size:1.05rem; color:var(--text-secondary);">${item.exampleEn}</div>
        </div>
      </div>

      <section class="quiz-section">
        <h2 style="font-size:1.8rem; font-weight:900; margin:0 0 10px 0; text-align:center; font-family:var(--font-display);">
          ${isEn ? 'Cultural Competency Test' : '理解度確認クイズ'}
        </h2>
        
        <div style="font-size:1.3rem; font-weight:800; color:white; margin-bottom:20px; text-align:center; background:rgba(0,0,0,0.25); padding:20px; border-radius:var(--radius-md);">
          ${item.demoQuestions[0].question}
        </div>

        <div class="choices-grid">
          ${quizChoices.map(c => `
            <button class="choice-btn" data-choice="${c.replace(/"/g, '&quot;')}" onclick="checkAnswer(this)">${c}</button>
          `).join('')}
        </div>

        <div class="explanation-box" id="q-explanation">
          <div style="font-size:1.25rem; font-weight:800; color:var(--success); margin-bottom:10px;">🎉 Cheers! Well done!</div>
          <p style="color:var(--text-secondary); margin:0;">
            ${isEn ? `Splendid! You understand the UK cultural roots perfectly.` : `大正解です！英国伝統の「${item.word}」の文化的背景への理解がより深まりました。`}
          </p>
        </div>
      </section>
    </main>
  </div>

  <script>
    const correctAnswer = "${correctAnswer.replace(/"/g, '\\"')}";
    let answered = false;

    function checkAnswer(btn) {
      if (answered) return;
      answered = true;
      
      const choice = btn.getAttribute('data-choice');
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

// Master execution runner
async function main() {
  console.log('🦅 ======================================================= 🦅');
  console.log('🦅    PROJECT EAGLE - PREMIUM BRITISH SEO GENERATOR       🦅');
  console.log('🦅 ======================================================= 🦅');

  const tasks = [];

  // 1. Compile Slang pages
  console.log('Compiling British Slang premium pages...');
  for (const [key, item] of Object.entries(SEO_VOCAB_BRITISH_SLANG)) {
    const slug = key.replace('slang_', '').replace(/_/g, '-').toLowerCase();
    tasks.push({
      filePath: DIRS.slang + `/${slug}.html`,
      content: generateSlangHtml(item, false, slug)
    });
    tasks.push({
      filePath: DIRS.slang + `/${slug}-en.html`,
      content: generateSlangHtml(item, true, slug)
    });
  }

  // 2. Compile UK vs US comparison pages
  console.log('Compiling British vs American premium pages...');
  for (const [key, item] of Object.entries(SEO_VOCAB_BRITISH_VS_AMERICAN)) {
    const slug = key.replace('vs_', '').replace(/_/g, '-').toLowerCase();
    tasks.push({
      filePath: DIRS.vs + `/${slug}.html`,
      content: generateVsHtml(item, false, slug)
    });
    tasks.push({
      filePath: DIRS.vs + `/${slug}-en.html`,
      content: generateVsHtml(item, true, slug)
    });
  }

  // 3. Compile Culture pages
  console.log('Compiling British Culture premium pages...');
  for (const [key, item] of Object.entries(SEO_VOCAB_BRITISH_CULTURE)) {
    const slug = key.replace('culture_', '').replace(/_/g, '-').toLowerCase();
    tasks.push({
      filePath: DIRS.culture + `/${slug}.html`,
      content: generateCultureHtml(item, false, slug)
    });
    tasks.push({
      filePath: DIRS.culture + `/${slug}-en.html`,
      content: generateCultureHtml(item, true, slug)
    });
  }

  console.log(`\n💎 Total British Native Targeted Pages to write: ${tasks.length}`);
  console.log('Initiating safe async disk writing streams...');
  const startTime = Date.now();
  await writeBatchThrottled(tasks, 100);
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);

  console.log('🦅 ======================================================= 🦅');
  console.log(`🎉 [COMPLETED] Rendered and wrote ${tasks.length} British Native SEO files in ${elapsed}s!`);
  console.log('🦅 ======================================================= 🦅');
}

main().catch(err => {
  console.error('Fatal execution error:', err);
  process.exit(1);
});
