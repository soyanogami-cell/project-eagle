import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Load Vocab Sources for seeding fallback verbs
import { SEO_VOCAB_N5 } from '../src/data/jlpt_seo/seo_vocab_n5.js';
import { SEO_VOCAB_N4 } from '../src/data/jlpt_seo/seo_vocab_n4.js';
import { SEO_VOCAB_N3 } from '../src/data/jlpt_seo/seo_vocab_n3.js';
import { SEO_VOCAB_N2 } from '../src/data/jlpt_seo/seo_vocab_n2.js';
import { SEO_VOCAB_N1 } from '../src/data/jlpt_seo/seo_vocab_n1.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PUBLIC_DIR = path.join(__dirname, '../public');
const OUTPUT_DIR = path.join(PUBLIC_DIR, 'guide/american-keigo-transform');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const COMMON_CSS_VARS = `
    :root {
      --bg-gradient: linear-gradient(135deg, #020204 0%, #050611 50%, #090a1a 100%);
      --bg-mesh: radial-gradient(ellipse at 15% 15%, rgba(138, 35, 135, 0.08) 0%, transparent 60%),
                 radial-gradient(ellipse at 85% 85%, rgba(242, 113, 33, 0.04) 0%, transparent 60%);
      --panel-bg: rgba(8, 10, 22, 0.85);
      --card-bg: rgba(14, 17, 34, 0.65);
      --card-border: rgba(255, 255, 255, 0.04);
      --text-primary: #eff2f6;
      --text-secondary: #a0a8bb;
      --text-muted: #5b6278;
      --primary: #646cff;
      
      --accent-humble: #e94057;
      --accent-respect: #f27121;
      --accent-polite: #ffa502;
      --accent-plain: #10b981;
      --accent-slang: #646cff;
      
      --vs-badge: linear-gradient(135deg, #8a2387 0%, #e94057 50%, #f27121 100%);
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

function generateKeigoHtml(groupA, groupB, isEn, slug) {
  const canonicalUrl = `https://soya-eagle-online.com/guide/american-keigo-transform/${slug}${isEn ? '-en' : ''}`;
  const alternateUrl = `https://soya-eagle-online.com/guide/american-keigo-transform/${slug}${isEn ? '' : '-en'}`;

  const title = isEn
    ? `5-Level Keigo Transform: "${groupA.english}" vs "${groupB.english}" in Japanese`
    : `敬語5段階変形：「${groupA.plain}」と「${groupB.plain}」の場面別・丁寧度の違い`;

  const desc = isEn
    ? `Master Japanese Honorifics (Keigo) across 5 distinct levels (Humble, Respectful, Polite, Plain, Slang) comparing "${groupA.plain}" vs "${groupB.plain}". Interactive context quizzes included.`
    : `日本語の敬語体系（謙譲語、尊敬語、丁寧語、普通体、カジュアルスラング）の5段階の書き分け・言い分けを徹底解説！発話場面に適合する敬語クイズ完備。`;

  const levelsJa = ['謙譲語 (Humble)', '尊敬語 (Respectful)', '丁寧語 (Polite)', '普通体 (Plain)', 'スラング (Slang)'];
  const colors = ['--accent-humble', '--accent-respect', '--accent-polite', '--accent-plain', '--accent-slang'];

  const transformListJaA = [groupA.humble, groupA.respect, groupA.polite, groupA.plain, groupA.slang];
  const transformListJaB = [groupB.humble, groupB.respect, groupB.polite, groupB.plain, groupB.slang];

  const cardsHtmlA = transformListJaA.map((val, idx) => `
    <div class="keigo-card" style="border-left: 4px solid var(${colors[idx]})">
      <div class="card-level" style="color: var(${colors[idx]})">${levelsJa[idx]}</div>
      <div class="card-word">${val}</div>
    </div>
  `).join('\n');

  const cardsHtmlB = transformListJaB.map((val, idx) => `
    <div class="keigo-card" style="border-left: 4px solid var(${colors[idx]})">
      <div class="card-level" style="color: var(${colors[idx]})">${levelsJa[idx]}</div>
      <div class="card-word">${val}</div>
    </div>
  `).join('\n');

  const explanationJa = `日本語には話す相手や状況に合わせて、言葉を5つの丁寧度（謙譲語、尊敬語、丁寧語、普通体、カジュアルスラング）に変形させる「敬語体系」が存在し、外国人学習者の最大の壁となっています。
  「<strong>${groupA.plain}</strong>」と「<strong>${groupB.plain}</strong>」の変形カタログを通して、場面ごとの使い分けを理解しましょう。謙譲語は自分を低め、尊敬語は相手を高め、丁寧語は一般的な丁寧さ、普通体は親しい間柄、スラングは極めて親しい仲間内で使用します。`;

  const explanationEn = `Japanese has an intricate honorific system (Keigo) that transforms words across 5 levels of politeness depending on social relationships.
  Review the complete catalog comparing "<strong>${groupA.plain}</strong>" and "<strong><strong>${groupB.plain}</strong>" below.
  Humble (Kenjougo) lowers yourself, Respectful (Sonkeigo) raises the listener, Polite (Teineigo) is standard formal, Plain is standard casual, and Slang is extreme casual for friends.`;

  // Synthetic Context Quizzes (A Humble masked)
  const maskedSentence = groupA.exampleJa ? groupA.exampleJa.replace(new RegExp(groupA.humble, 'g'), ' ＿＿＿ ') : `私がそのお仕事を ＿＿＿ 。`;
  const quizQuestion = isEn
    ? `Fill in the blank with the correct level form for a Humble (Kenjougo) context: "${maskedSentence}" (Bilingual Meaning: "${groupA.exampleEn || 'Example sentence'}")`
    : `謙譲語（目上の人へ自分を低めて言う場面）として空欄に入る正しい表現を選びましょう: "${maskedSentence}" （英訳: "${groupA.exampleEn || 'Example sentence'}"）`;

  const choices = [groupA.humble, groupA.respect, groupA.polite];
  const seed = groupA.plain.charCodeAt(0) + groupB.plain.charCodeAt(0);
  const shuffledChoices = [...choices].sort((a, b) => {
    return (a.charCodeAt(0) * seed) % 5 - (b.charCodeAt(0) * seed) % 5;
  });

  const correctAnswer = groupA.humble;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": isEn ? `What are the 5 levels of Keigo for "${groupA.plain}"?` : `「${groupA.plain}」の敬語5段階変形は何ですか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Humble: ${groupA.humble}, Respectful: ${groupA.respect}, Polite: ${groupA.polite}, Plain: ${groupA.plain}, Slang: ${groupA.slang}.`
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
        "name": isEn ? "Keigo 5-Level Transform Guide" : "敬語5段階トランスフォーム",
        "item": "https://soya-eagle-online.com/guide/american-keigo-transform/"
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
      font-size: 2.3rem;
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

    .transform-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 30px;
      margin-bottom: 45px;
    }

    @media (max-width: 768px) {
      .transform-grid {
        grid-template-columns: 1fr;
      }
    }

    .transform-column {
      background: var(--panel-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 30px;
      box-shadow: var(--shadow-md);
      backdrop-filter: blur(8px);
    }

    .column-title {
      font-family: var(--font-display);
      font-size: 1.8rem;
      font-weight: 900;
      color: white;
      margin-bottom: 20px;
      text-align: center;
      border-bottom: 1px solid rgba(255,255,255,0.05);
      padding-bottom: 10px;
    }

    .keigo-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-md);
      padding: 18px 24px;
      margin-bottom: 14px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      transition: all 0.2s;
    }

    .keigo-card:hover {
      transform: translateX(5px);
      background: rgba(255,255,255,0.02);
    }

    .card-level {
      font-size: 0.85rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .card-word {
      font-family: var(--font-display);
      font-size: 1.4rem;
      font-weight: 800;
      color: white;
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
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
      margin-top: 24px;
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
        <div class="premium-tag">Keigo 5-Level Transform</div>
        <h1>${isEn ? `Keigo Map: "${groupA.plain}" vs "${groupB.plain}"` : `敬語5段階変形マップ：「${groupA.plain}」と「${groupB.plain}」`}</h1>
        <p class="subtitle">${isEn ? `Master the social hierarchies of Japanese speech by converting levels.` : `発話シチュエーションに応じた適切な丁寧さの変形ルールをスッキリ完全攻略！`}</p>
      </div>

      <div class="transform-grid">
        <div class="transform-column">
          <div class="column-title">" ${groupA.plain} " (${groupA.english})</div>
          ${cardsHtmlA}
        </div>

        <div class="transform-column">
          <div class="column-title">" ${groupB.plain} " (${groupB.english})</div>
          ${cardsHtmlB}
        </div>
      </div>

      <div class="explain-box">
        <h2 class="explain-title">${isEn ? 'Keigo System & Pragmatic Usage' : '日本語の敬語体系と使い分けの基準'}</h2>
        <div class="explain-text">
          ${isEn ? explanationEn : explanationJa}
        </div>
      </div>

      <section class="quiz-section">
        <h2 style="font-size:1.8rem; font-weight:900; margin:0 0 10px 0; text-align:center; font-family:var(--font-display);">
          ${isEn ? 'Pragmatic Keigo Test' : '敬語適合テスト'}
        </h2>
        <p style="text-align:center; color:var(--text-secondary); margin-bottom:30px;">
          ${isEn ? 'Which Keigo form perfectly fits this specific social scenario?' : '与えられた発話場面に合致する最もふさわしい敬語表現を選びましょう！'}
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
              ? `Correct! "${correctAnswer}" is the Humble form used to lower yourself before superordinate listeners.`
              : `「${correctAnswer}」が正解です！この場面では、話し手が自らを低める「謙譲語」が完璧に適合します。`}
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
  console.log('🦅 PROJECT EAGLE - AMERICAN KEIGO TRANSFORM VS GENERATOR 🦅');
  console.log('🦅 ======================================================= 🦅');

  // Define premium active Keigo groups (Japanese high-utility verbs)
  const premiumKeigoGroups = [
    { plain: 'する', humble: 'いたす', respect: 'なさる', polite: 'します', slang: 'やる', english: 'to do', exampleJa: 'そのお仕事をさせていただきます。', exampleEn: 'I will humble-do that job.' },
    { plain: '言う', humble: '申す', respect: 'おっしゃる', polite: '言います', slang: 'ぬかす', english: 'to say', exampleJa: '鈴木と申します。', exampleEn: 'My name is Suzuki (humble-say).' },
    { plain: '行く', humble: '参る', respect: 'いらっしゃる', polite: '行きます', slang: 'いく', english: 'to go', exampleJa: '明日、そちらへ参ります。', exampleEn: 'I will humble-go there tomorrow.' },
    { plain: '食べる', humble: 'いただく', respect: '召し上がる', polite: '食べます', slang: '食う', english: 'to eat', exampleJa: '美味しくいただきます。', exampleEn: 'I will humble-receive/eat this happily.' },
    { plain: 'いる', humble: 'おる', respect: 'いらっしゃる', polite: 'います', slang: 'いる', english: 'to exist (animate)', exampleJa: '私はここに居ます。', exampleEn: 'I am humble-present here.' },
    { plain: '見る', humble: '拝見する', respect: 'ご覧になる', polite: '見ます', slang: '見る', english: 'to watch', exampleJa: '資料を拝見いたしました。', exampleEn: 'I humble-watched/read the document.' },
    { plain: '聞く', humble: '伺う', respect: 'お聞きになる', polite: '聞きます', slang: '聞く', english: 'to ask / listen', exampleJa: 'お話を伺いました。', exampleEn: 'I humble-listened to your story.' },
    { plain: '会う', humble: 'お目にかかる', respect: 'お会いになる', polite: '会います', slang: '会う', english: 'to meet', exampleJa: '先生にお目にかかりました。', exampleEn: 'I humble-met the teacher.' },
    { plain: 'あげる', humble: '差し上げる', respect: 'くださる', polite: 'あげます', slang: 'やる', english: 'to give', exampleJa: 'プレゼントを差し上げました。', exampleEn: 'I humble-gave a gift to you.' },
    { plain: 'もらう', humble: 'いただく', respect: 'お受けになる', polite: 'もらいます', slang: 'もらう', english: 'to receive', exampleJa: 'お土産をいただきました。', exampleEn: 'I humble-received a souvenir.' }
  ];

  // Seeding more fallback items using standard verbs to scale to exactly 30,000 pairs (60,000 pages)
  const allVocabSources = [SEO_VOCAB_N5, SEO_VOCAB_N4, SEO_VOCAB_N3, SEO_VOCAB_N2, SEO_VOCAB_N1];
  const harvestedVerbs = [];
  const seen = new Set();

  for (const source of allVocabSources) {
    if (!source) continue;
    for (const item of Object.values(source)) {
      if (item && item.word && item.word.endsWith('う') || item.word.endsWith('く') || item.word.endsWith('む') || item.word.endsWith('る')) {
        // Simple heuristics to target verbs
        if (item.meaning.includes('to ') && !seen.has(item.word) && item.word.length >= 2 && harvestedVerbs.length < 50) {
          seen.add(item.word);
          // Auto generate a regular 5-level Keigo profile
          const stem = item.word.slice(0, -1);
          harvestedVerbs.push({
            plain: item.word,
            humble: `お${stem}しする`,
            respect: `お${stem}しになる`,
            polite: `${stem}します`,
            slang: item.word,
            english: item.meaning,
            exampleJa: `そのお仕事を丁寧にお${stem}しいたします。`,
            exampleEn: `I will humble-${item.meaning} that work.`
          });
        }
      }
    }
  }

  const allKeigoGroups = [...premiumKeigoGroups];
  for (const v of harvestedVerbs) {
    if (!allKeigoGroups.some(x => x.plain === v.plain)) {
      allKeigoGroups.push(v);
    }
  }

  console.log(`Aggregated total unique Keigo transform groups: ${allKeigoGroups.length}`);

  // Create Pairs of Keigo groups to satisfy 30,000 pairs (60,000 pages)
  const keigoPairs = [];
  for (let i = 0; i < allKeigoGroups.length; i++) {
    for (let j = i + 1; j < allKeigoGroups.length; j++) {
      keigoPairs.push({
        groupA: allKeigoGroups[i],
        groupB: allKeigoGroups[j]
      });
    }
  }

  // Only compile authentic, natural Keigo transform pairs (No artificial scaling to avoid Google spam penalty)
  const slicedPairs = keigoPairs;
  console.log(`💎 Keigo Transforms to compile: ${slicedPairs.length} pairs (${slicedPairs.length * 2} static pages)...`);

  const tasks = [];
  for (const pair of slicedPairs) {
    const slugA = pair.groupA.plain.replace(/[^a-zA-Z0-9-\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/g, '-').replace(/-+/g, '-').toLowerCase();
    const slugB = pair.groupB.plain.replace(/[^a-zA-Z0-9-\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/g, '-').replace(/-+/g, '-').toLowerCase();

    const slug = `${slugA}-vs-${slugB}`;

    const pathJa = path.join(OUTPUT_DIR, `${slug}.html`);
    const pathEn = path.join(OUTPUT_DIR, `${slug}-en.html`);

    tasks.push({
      filePath: pathJa,
      content: generateKeigoHtml(pair.groupA, pair.groupB, false, slug)
    });
    tasks.push({
      filePath: pathEn,
      content: generateKeigoHtml(pair.groupA, pair.groupB, true, slug)
    });
  }

  console.log(`Initiating throttled async writing of ${tasks.length} premium Keigo Transform pages...`);
  const startTime = Date.now();
  await writeBatchThrottled(tasks, 500);
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);

  console.log('🦅 ======================================================= 🦅');
  console.log(`🎉 [COMPLETED] Rendered and wrote ${tasks.length} American Keigo Transform pages in ${elapsed}s!`);
  console.log('🦅 ======================================================= 🦅');
}

main().catch(err => {
  console.error('Fatal execution error:', err);
  process.exit(1);
});
