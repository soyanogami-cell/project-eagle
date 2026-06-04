import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { SEO_VOCAB_N5 } from '../src/data/jlpt_seo/seo_vocab_n5.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const OUTPUT_DIR = path.join(__dirname, '../public/guide/jlpt/vocab');

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// HTML Template Generator
function generateHtml(vocab, isEn) {
  const { word, reading, meaning, level, nuance, exampleEn, exampleJa, demoQuestions, color = '#3498db' } = vocab;
  const canonicalUrl = `https://soya-eagle-online.com/guide/jlpt/vocab/${encodeURIComponent(word)}${isEn ? '-en' : ''}`;
  const alternateUrl = `https://soya-eagle-online.com/guide/jlpt/vocab/${encodeURIComponent(word)}${isEn ? '' : '-en'}`;
  
  const title = isEn 
    ? `JLPT N5 Vocabulary: ${word} (${reading}) | Meaning & Examples`
    : `JLPT N5 単語解説: ${word} (${reading}) | 意味と例文・クイズ`;
  
  const desc = isEn
    ? `Learn the JLPT N5 meaning of "${word}" (${reading}: ${meaning}). Nuance, practical examples, and interactive practice quiz included.`
    : `JLPT N5単語「${word}」（読み：${reading}、意味：${meaning}）の重要解説。細かいニュアンス、実用的な例文、無料の練習問題クイズを完備！`;

  // FAQ Schema JSON-LD
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": isEn ? `What does the JLPT N5 word "${word}" mean?` : `JLPT N5単語「${word}」の意味は何ですか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `The N5 word "${word}" (${reading}) means "${meaning}". It is an essential vocabulary item for the JLPT exam.`
            : `「${word}」（読み：${reading}）の意味は「${meaning}」です。日本語能力試験（JLPT）N5の必須単語です。`
        }
      },
      {
        "@type": "Question",
        "name": isEn ? `Can you give an example sentence for "${word}"?` : `「${word}」の例文はありますか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `Yes, a common example is: "${exampleJa}" which translates to "${exampleEn}".`
            : `はい、実用的な例文として「${exampleJa}」（英語訳：${exampleEn}）があります。`
        }
      }
    ]
  };

  // LearningResource Schema
  const resourceSchema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": `${level} Vocabulary: ${word}`,
    "description": desc,
    "educationalLevel": level,
    "inLanguage": ["ja", "en"],
    "teaches": "Japanese Vocabulary",
    "provider": {
      "@type": "Organization",
      "name": "Project Eagle",
      "sameAs": "https://soya-eagle-online.com"
    },
    "url": canonicalUrl
  };

  // Quiz Schema if questions exist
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

  // Interactive Quiz Client-Side JS Data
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
  <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/jlpt/vocab/${encodeURIComponent(word)}">
  
  <!-- Open Graph -->
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="https://soya-eagle-online.com/logo512.png">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ja_JP'}">
  <meta name="twitter:card" content="summary_large_image">

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">

  <!-- Schemas -->
  <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>
  <script type="application/ld+json">${JSON.stringify(resourceSchema)}</script>
  ${quizSchema ? `<script type="application/ld+json">${quizSchema}</script>` : ''}

  <style>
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

    /* Dark Mode Theme */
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
      color: var(--text-secondary);
      margin-bottom: 8px;
    }

    .word-display {
      font-family: var(--font-display);
      font-size: 4.5rem;
      font-weight: 900;
      line-height: 1.2;
      color: ${color};
      text-shadow: 0 10px 30px ${color}40;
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
      border-bottom: 3px solid ${color};
      display: inline-block;
      padding-bottom: 6px;
    }

    .example-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-md);
      padding: 24px;
      box-shadow: var(--shadow-md);
    }

    .example-ja {
      font-size: 1.3rem;
      font-weight: 600;
      margin: 0 0 10px 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .example-en {
      font-size: 1.05rem;
      color: var(--text-secondary);
      margin: 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    /* Quiz Styling */
    .quiz-container {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 30px;
      margin-top: 30px;
      box-shadow: var(--shadow-lg);
    }

    .quiz-question {
      font-size: 1.25rem;
      font-weight: 700;
      margin-bottom: 20px;
    }

    .choices-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 12px;
    }

    @media (min-width: 600px) {
      .choices-grid {
        grid-template-columns: 1fr 1fr;
      }
    }

    .choice-btn {
      background: var(--panel-bg);
      border: 1px solid var(--card-border);
      padding: 16px 20px;
      border-radius: var(--radius-md);
      font-size: 1.05rem;
      font-weight: 600;
      color: var(--text-primary);
      cursor: pointer;
      transition: all 0.2s;
      text-align: left;
    }

    .choice-btn:hover {
      background: var(--primary);
      color: white;
      transform: translateY(-2px);
    }

    .choice-btn.correct-choice {
      background: var(--success) !important;
      color: white !important;
      border-color: var(--success) !important;
    }

    .choice-btn.incorrect-choice {
      background: var(--danger) !important;
      color: white !important;
      border-color: var(--danger) !important;
    }

    .explanation-box {
      margin-top: 20px;
      padding: 20px;
      border-radius: var(--radius-md);
      background: rgba(16, 185, 129, 0.08);
      border: 1px solid rgba(16, 185, 129, 0.2);
      display: none;
    }

    .explanation-title {
      font-weight: 800;
      color: var(--success);
      margin-bottom: 8px;
    }

    /* CTA Card */
    .cta-card {
      background: linear-gradient(135deg, ${color}15, ${color}08);
      border: 1px solid ${color}30;
      border-radius: var(--radius-lg);
      padding: 40px 30px;
      text-align: center;
      margin-top: 60px;
      box-shadow: var(--shadow-lg);
    }

    .cta-btn {
      background: ${color};
      color: white;
      border: none;
      padding: 16px 36px;
      font-size: 1.2rem;
      font-weight: 700;
      border-radius: 30px;
      cursor: pointer;
      box-shadow: 0 10px 20px ${color}40;
      transition: transform 0.2s, box-shadow 0.2s;
      margin-top: 20px;
    }

    .cta-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 24px ${color}60;
    }
  </style>
</head>
<body>

  <header>
    <div style="font-size: 1.4rem; font-weight: 900; letter-spacing: -1px; cursor: pointer;" onclick="window.location.href='/'">
      🦅 Project Eagle
    </div>
    <button onclick="window.location.href='https://soya-eagle-online.com/app'" style="background: var(--primary); color: white; border: none; padding: 8px 20px; border-radius: 20px; font-weight: bold; cursor: pointer;">
      ${isEn ? 'Start Free' : '無料で始める'}
    </button>
  </header>

  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="https://soya-eagle-online.com/guide/jlpt">${isEn ? 'JLPT Guide' : 'JLPT ガイド'}</a> &gt; 
      <span>${isEn ? 'Vocabulary' : '単語解説'}</span> &gt; 
      <span>${word}</span>
    </nav>

    <main>
      <div class="hero">
        <div class="level-badge">${level}</div>
        <div class="reading">${reading}</div>
        <div class="word-display">
          <span>${word}</span>
          <button class="speak-btn" onclick="speakText('${word.replace(/'/g, "\\'")}', 'ja-JP')" aria-label="発音を再生">🔊</button>
        </div>
        <h1>${meaning}</h1>
        <div class="nuance-box">
          <strong>${isEn ? '💡 Nuance & Usage:' : '💡 ポイント (Nuance)：'}</strong>
          ${nuance}
        </div>
      </div>

      <section>
        <h2 class="section-title">${isEn ? '📝 Example Sentences' : '📝 例文 (Example)'}</h2>
        <div class="example-card">
          <div class="example-ja">
            <span>${exampleJa}</span>
            <button class="speak-btn" style="font-size:1.1rem; padding:6px 10px;" onclick="speakText('${exampleJa.replace(/'/g, "\\'")}', 'ja-JP')">🔊</button>
          </div>
          <div class="example-en">
            <span>${exampleEn}</span>
            <button class="speak-btn" style="font-size:1rem; padding:4px 8px; opacity:0.6;" onclick="speakText('${exampleEn.replace(/'/g, "\\'")}', 'en-US')">🔊</button>
          </div>
        </div>
      </section>

      <!-- Quiz Section -->
      ${demoQuestions && demoQuestions.length > 0 ? `
      <section style="margin-top: 50px;">
        <h2 id="quiz-heading" style="text-align: center; font-size: 2rem; font-weight: 900; margin-bottom: 8px; font-family: var(--font-display);">
          ${isEn ? 'Practice Quiz' : '確認クイズ (Practice)'}
        </h2>
        <p style="text-align: center; color: var(--text-secondary); margin-bottom: 30px;">
          ${isEn ? `Test your understanding of "${word}"!` : `JLPT本番形式の問題で「${word}」の使い方を確認！`}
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
              <strong>日本語:</strong> <span id="exp-ja">${demoQuestions[0].explanation.ja}</span><br/>
              <strong>English:</strong> <span id="exp-en">${demoQuestions[0].explanation.en}</span>
            </div>
          </div>
        </div>
      </section>
      ` : ''}

      <!-- CTA -->
      <section class="cta-card">
        <div style="font-size: 3rem; margin-bottom: 16px;">🦅</div>
        <h2 style="font-size: 1.6rem; font-weight: 800; margin-top: 0; margin-bottom: 16px;">
          ${isEn ? 'Want to pass the JLPT exam?' : 'JLPTに合格したいですか？'}
        </h2>
        <p style="color: var(--text-secondary); font-size: 1.05rem; margin-bottom: 24px; max-width: 600px; margin-left: auto; margin-right: auto;">
          ${isEn 
            ? 'Project Eagle analyzes your personal weaknesses using advanced AI. Practice thousands of N5 to N1 questions completely for free!'
            : 'Project Eagleでは、最新のAIがあなたの弱点を自動分析。N5〜N1の膨大な実践問題が完全無料で学べます。'}
        </p>
        <button class="cta-btn" onclick="window.location.href='https://soya-eagle-online.com/app?vocab_ref=${encodeURIComponent(word)}&ref_level=N5'">
          ${isEn ? 'Start Free Practice Now ➔' : '今すぐ無料で始める ➔'}
        </button>
      </section>
    </main>

    <footer style="text-align: center; margin-top: 80px; padding-top: 20px; border-top: 1px solid var(--card-border); color: var(--text-muted); font-size: 0.85rem;">
      © ${new Date().getFullYear()} Project Eagle. All rights reserved.
    </footer>
  </div>

  <script>
    // Web Speech API Synthesis Player
    function speakText(text, lang) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        utterance.pitch = 1.2;
        utterance.rate = 0.95;
        window.speechSynthesis.speak(utterance);
      }
    }

    // Client-Side Quiz Logic
    const questions = ${quizJson};
    const correctAnswers = ${JSON.stringify((demoQuestions || []).map(q => q.answers[0]))};
    
    function checkAnswer(btn, selectedChoice) {
      const correct = correctAnswers[0];
      const buttons = document.querySelectorAll('.choice-btn');
      
      // Disable further clicks
      buttons.forEach(b => b.disabled = true);
      
      if (selectedChoice === correct) {
        btn.classList.add('correct-choice');
        speakText('正解です！', 'ja-JP');
      } else {
        btn.classList.add('incorrect-choice');
        // highlight correct choice in green
        buttons.forEach(b => {
          if (b.innerText === correct) b.classList.add('correct-choice');
        });
        speakText('違います。', 'ja-JP');
      }
      
      // Reveal explanation
      document.getElementById('q-explanation').style.display = 'block';
    }
  </script>
</body>
</html>`;
}

// Main execution script
console.log('🚀 Starting Static Page Generation for JLPT N5 Vocabulary...');

const entries = Object.entries(SEO_VOCAB_N5);
let successCount = 0;

for (const [key, vocab] of entries) {
  try {
    const filenameJa = `${key}.html`;
    const filenameEn = `${key}-en.html`;
    
    const htmlJa = generateHtml(vocab, false);
    const htmlEn = generateHtml(vocab, true);
    
    fs.writeFileSync(path.join(OUTPUT_DIR, filenameJa), htmlJa, 'utf-8');
    fs.writeFileSync(path.join(OUTPUT_DIR, filenameEn), htmlEn, 'utf-8');
    
    successCount += 2;
  } catch (error) {
    console.error(`❌ Failed to generate pages for: ${key}`, error);
  }
}

console.log(`🎉 Static generation finished! Created ${successCount} HTML files under public/guide/jlpt/vocab/`);
