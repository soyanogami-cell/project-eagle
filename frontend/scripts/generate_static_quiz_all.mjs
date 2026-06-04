import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// SEO Master Lists for Cross-Linking
import { JLPT_WORDS, KANJI_LIST, GRAMMAR_LIST } from '../src/data/seoMasterList.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '../src/data');
const PUBLIC_DIR = path.join(__dirname, '../public');
const QUIZ_DATA_DIR = path.join(PUBLIC_DIR, 'guide/quiz-data');

// Base styling variables matching vocab & kanji & grammar style
const COMMON_CSS_VARS = `
    :root {
      --bg-gradient: linear-gradient(135deg, #0f1019 0%, #151725 50%, #1a1d30 100%);
      --bg-mesh: radial-gradient(ellipse at 20% 50%, rgba(100, 108, 255, 0.08) 0%, transparent 50%),
                 radial-gradient(ellipse at 80% 20%, rgba(255, 154, 139, 0.04) 0%, transparent 50%);
      --panel-bg: rgba(30, 33, 50, 0.85);
      --card-bg: rgba(35, 38, 58, 0.7);
      --card-border: rgba(255, 255, 255, 0.06);
      --text-primary: #e8eaf0;
      --text-secondary: #9098b1;
      --text-muted: #5c6178;
      --primary: #646cff;
      --success: #10b981;
      --danger: #ef4444;
      --radius-md: 14px;
      --radius-lg: 20px;
      --shadow-md: 0 4px 16px rgba(0, 0, 0, 0.15);
      --shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.25);
      --font-display: 'Outfit', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      --font-body: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }
`;

const slugifyGrammar = (str) => {
  if (str === undefined || str === null) return '';
  const stringified = typeof str === 'string' ? str : String(str);
  return stringified.replace(/〜/g, '').replace(/\//g, '-').replace(/（/g, '').replace(/）/g, '').replace(/\(/g, '').replace(/\)/g, '').trim();
};

function getCrossLinksHtml(level, isEn, currentItemBase, themeColor) {
  const cleanLevel = level ? level.toLowerCase().replace(/grade|pre/g, '') : 'n5';
  const levelKey = cleanLevel === 'n1' ? 'n1' : cleanLevel === 'n2' ? 'n2' : cleanLevel === 'n3' ? 'n3' : cleanLevel === 'n4' ? 'n4' : 'n5';

  const vocabList = JLPT_WORDS[levelKey] || JLPT_WORDS.n5;
  const kanjiList = KANJI_LIST[levelKey] || KANJI_LIST.n5;
  const grammarList = GRAMMAR_LIST[levelKey] || GRAMMAR_LIST.n5;

  const links = [];

  // Pick 1 Vocab
  const vocabs = vocabList.filter(v => v !== currentItemBase);
  if (vocabs.length > 0) {
    const v = vocabs[Math.floor(Math.random() * vocabs.length)];
    const enc = encodeURIComponent(v.toLowerCase());
    links.push({
      title: v,
      path: `/guide/jlpt/vocab/${enc}`,
      subtitle: isEn ? "Vocab Lesson" : "重要単語"
    });
  }

  // Pick 1 Kanji
  const kanjis = kanjiList.filter(k => k !== currentItemBase);
  if (kanjis.length > 0) {
    const k = kanjis[Math.floor(Math.random() * kanjis.length)];
    const enc = encodeURIComponent(k.toLowerCase());
    links.push({
      title: k,
      path: `/guide/kanji/${levelKey}/${enc}`,
      subtitle: isEn ? "Kanji Lesson" : "漢字解説"
    });
  }

  // Pick 1 Grammar
  const grammars = grammarList.filter(g => g !== currentItemBase);
  if (grammars.length > 0) {
    const g = grammars[Math.floor(Math.random() * grammars.length)];
    const enc = encodeURIComponent(slugifyGrammar(g).toLowerCase());
    links.push({
      title: g,
      path: `/guide/grammar/${levelKey}/${enc}`,
      subtitle: isEn ? "Grammar Lesson" : "文法解説"
    });
  }

  if (links.length === 0) return '';

  const sectionTitle = isEn ? 'Recommended Cross-Study' : 'おすすめの関連学習群（横断SEOリンク）';
  const labelText = isEn ? 'View Lesson ➔' : '解説ページを見る ➔';

  const linkCards = links.map(link => {
    return `<a
      href="${link.path}${isEn ? '-en' : ''}"
      class="seo-internal-link-card"
      style="display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 20px; background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 16px; text-decoration: none; transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1); cursor: pointer; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);"
      onmouseenter="this.style.transform='translateY(-4px)'; this.style.borderColor='${themeColor}60'; this.style.boxShadow='0 8px 24px ${themeColor}15';"
      onmouseleave="this.style.transform='none'; this.style.borderColor='var(--card-border)'; this.style.boxShadow='0 4px 12px rgba(0, 0, 0, 0.1)';"
    >
      <span style="font-size: 0.75rem; color: var(--text-muted); font-weight: bold; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px;">
        ${link.subtitle}
      </span>
      <span style="font-size: 1.4rem; font-weight: 800; color: ${themeColor}; margin-bottom: 8px; text-shadow: 0 0 10px ${themeColor}20;">
        ${link.title}
      </span>
      <span style="font-size: 0.85rem; color: var(--text-muted); font-weight: bold; letter-spacing: 0.05rem;">
        ${labelText}
      </span>
    </a>`;
  }).join('\n');

  return `
    <div class="cross-study-section" style="margin: 40px 0 20px; padding: 24px; background: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.06); box-shadow: inset 0 0 15px rgba(255, 255, 255, 0.01); border-radius: 20px; backdrop-filter: blur(10px);">
      <h3 style="font-size: 1.2rem; font-weight: 800; color: var(--text-primary); margin-bottom: 20px; text-align: left; border-left: 4px solid ${themeColor}; padding-left: 12px;">
        ${sectionTitle}
      </h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; width: 100%;">
        ${linkCards}
      </div>
    </div>`;
}

function getLevelAndCategory(fileName, item) {
  let level = 'n5';
  let category = 'general';

  const lowerFile = fileName.toLowerCase();
  
  // Eiken levels check
  if (lowerFile.includes('eiken_pre1') || lowerFile.includes('eiken-pre1')) level = 'eiken-pre1';
  else if (lowerFile.includes('eiken_2') || lowerFile.includes('eiken-2')) level = 'eiken-2';
  else if (lowerFile.includes('eiken_pre2') || lowerFile.includes('eiken-pre2')) level = 'eiken-pre2';
  else if (lowerFile.includes('eiken_3') || lowerFile.includes('eiken-3')) level = 'eiken-3';
  else if (lowerFile.includes('eiken_4') || lowerFile.includes('eiken-4')) level = 'eiken-4';
  else if (lowerFile.includes('eiken_5') || lowerFile.includes('eiken-5')) level = 'eiken-5';
  // JLPT levels & others
  else if (lowerFile.includes('n5')) level = 'n5';
  else if (lowerFile.includes('n4')) level = 'n4';
  else if (lowerFile.includes('n3')) level = 'n3';
  else if (lowerFile.includes('n2')) level = 'n2';
  else if (lowerFile.includes('n1')) level = 'n1';
  else if (lowerFile.includes('grade1')) level = 'grade1';
  else if (lowerFile.includes('grade2')) level = 'grade2';
  else if (lowerFile.includes('positive_japanese')) level = 'positive';
  else if (lowerFile.includes('english')) level = 'english';

  if (lowerFile.includes('nouns')) category = 'nouns';
  else if (lowerFile.includes('verbs')) category = 'verbs';
  else if (lowerFile.includes('adjectives')) category = 'adjectives';
  else if (lowerFile.includes('particles')) category = 'particles';
  else if (lowerFile.includes('conjugations')) category = 'conjugations';
  else if (lowerFile.includes('greetings')) category = 'greetings';
  else if (lowerFile.includes('kanji')) category = 'kanji';
  else if (lowerFile.includes('counters')) category = 'counters';
  else if (lowerFile.includes('syntax')) category = 'syntax';
  else if (lowerFile.includes('reading')) category = 'reading';
  else if (lowerFile.includes('speaking')) category = 'speaking';
  else if (lowerFile.includes('listening')) category = 'listening';
  else if (lowerFile.includes('yojijukugo')) category = 'yojijukugo';
  else if (lowerFile.includes('adverbs')) category = 'adverbs';
  else if (lowerFile.includes('business')) category = 'business';
  else if (lowerFile.includes('idioms')) category = 'idioms';
  else if (lowerFile.includes('conversation')) category = 'conversation';
  else if (lowerFile.includes('grammar')) category = 'grammar';
  else if (lowerFile.includes('fill_in')) category = 'fill_in';
  else if (lowerFile.includes('vocabulary') || lowerFile.includes('vocab')) category = 'vocab'; // eiken uses 'vocab'

  return { level, category };
}

function generateQuizHtml(quizData, isEn, quizId, level, category) {
  const rawBase = quizData.baseGrammar || quizData.correct || (quizData.answers && quizData.answers[0]) || '';
  const baseKeyword = String(rawBase);
  const wordKey = quizId.toLowerCase();
  const upperLevel = level.toUpperCase();
  
  // Decide theme color
  const color = level.startsWith('eiken') ? '#2ecc71' // Premium Eiken Green
              : level === 'n1' ? '#e74c3c' 
              : level === 'n2' ? '#e67e22' 
              : level === 'n3' ? '#f1c40f' 
              : level === 'n4' ? '#2ecc71' 
              : level === 'n5' ? '#3498db' 
              : '#646cff'; // Default purple for non-JLPT

  const canonicalUrl = `https://soya-eagle-online.com/guide/quiz/${level}/${category}/${wordKey}${isEn ? '-en' : ''}`;
  const alternateUrl = `https://soya-eagle-online.com/guide/quiz/${level}/${category}/${wordKey}${isEn ? '' : '-en'}`;

  const title = isEn
    ? `JLPT ${upperLevel} ${category.toUpperCase()} Quiz: "${baseKeyword}" | Interactive Japanese Practice`
    : `JLPT ${upperLevel} ${category}確認クイズ: 「${baseKeyword}」 | 意味・例文・詳細解説`;

  const desc = isEn
    ? `Practice dynamic JLPT ${upperLevel} ${category} quiz for "${baseKeyword}". Includes interactive正誤判定, pronunciation audio, detailed explanation, and memory mnemonics.`
    : `JLPT ${upperLevel}レベルの${category}問題「${baseKeyword}」の確認クイズ。リアルタイム正誤判定、ネイティブ音声読み上げ、詳細なニュアンス解説・例文を完備！`;

  // Schemas
  const resourceSchema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": title,
    "description": desc,
    "educationalLevel": upperLevel,
    "inLanguage": ["ja", "en"],
    "educationalAlignment": {
      "@type": "AlignmentObject",
      "alignmentType": "educationalLevel",
      "educationalFramework": "JLPT",
      "targetName": upperLevel
    },
    "teaches": `Japanese ${category}`,
    "provider": {
      "@type": "Organization",
      "name": "Project Eagle",
      "sameAs": "https://soya-eagle-online.com"
    },
    "url": canonicalUrl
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
        "name": isEn ? `JLPT ${upperLevel} Guide` : `JLPT ${upperLevel} ガイド`,
        "item": `https://soya-eagle-online.com/guide/jlpt${isEn ? '-en' : ''}`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": isEn ? `${category.toUpperCase()} Quiz` : `${category} クイズ`,
        "item": canonicalUrl
      }
    ]
  };

  // Explanation blocks
  const rawExplanationJa = typeof quizData.explanation?.ja === 'object' 
    ? (quizData.explanation.ja.explanation || quizData.explanation.ja.correct_answer_explanation || '')
    : (quizData.explanation?.ja || '');
  const rawExplanationEn = typeof quizData.explanation?.en === 'object'
    ? (quizData.explanation.en.explanation || quizData.explanation.en.correct_answer_explanation || '')
    : (quizData.explanation?.en || '');

  let distractorsText = '';
  const distList = quizData.explanation?.en?.distractor_explanations || quizData.explanation?.ja?.distractor_explanations;
  if (distList) {
    const distArray = Array.isArray(distList) ? distList : Object.values(distList);
    if (distArray && distArray.length > 0) {
      distractorsText = "\n\nCommon Mistakes / Nuances:\n" + distArray.map(d => `❌ ${d.choice || d.option || ''}: ${d.reason || d.explanation || ''}`).join('\n');
    }
  }

  const explanationJa = (rawExplanationJa + distractorsText).trim();
  const explanationEn = (rawExplanationEn + distractorsText).trim();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": isEn 
          ? `How do I use "${baseKeyword}" in a Japanese sentence?`
          : `日本語で「${baseKeyword}」をどのように使いますか？`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? `Our practice question demonstrates it in action: "${quizData.japanese || quizData.display || ''}". Take the free interactive quiz to see details.`
            : `実際の確認クイズ問題「${quizData.japanese || quizData.display || ''}」で文脈を確認できます。オンラインクイズで詳細な解説をチェックしましょう。`
        }
      }
    ]
  };

  const quizQuestionText = quizData.japanese || quizData.display || '';
  const quizChoices = quizData.choices || quizData.options || [];
  const correctAnswer = String(
    (Array.isArray(quizData.correct) ? quizData.correct[0] : quizData.correct) || 
    (Array.isArray(quizData.answers) ? quizData.answers[0] : quizData.answers) || 
    ''
  );

  let quizSchema = '';
  if (quizChoices.length > 0) {
    const quizObj = {
      "@context": "https://schema.org",
      "@type": "Quiz",
      "name": isEn ? `${baseKeyword} Japanese Quiz` : `「${baseKeyword}」確認テスト`,
      "about": {
        "@type": "Thing",
        "name": baseKeyword
      },
      "hasPart": [
        {
          "@type": "Question",
          "name": "Practice Question 1",
          "eduQuestionType": "Multiple choice",
          "text": quizQuestionText,
          "suggestedAnswer": quizChoices.map(c => ({
            "@type": "Answer",
            "text": c,
            "value": c === correctAnswer
          }))
        }
      ]
    };
    quizSchema = JSON.stringify(quizObj, null, 2);
  }

  const clientExplanationJa = explanationJa.replace(/"/g, '\\"').replace(/\n/g, '\\n');
  const clientExplanationEn = explanationEn.replace(/"/g, '\\"').replace(/\n/g, '\\n');

  // Highlighted display (replace blanks)
  let sentenceDisplay = quizQuestionText;
  if (sentenceDisplay.includes('（　　　）')) {
    sentenceDisplay = sentenceDisplay.replace('（　　　）', `「${correctAnswer}」`);
  } else if (sentenceDisplay.includes('＿＿')) {
    sentenceDisplay = quizData.hiragana || sentenceDisplay;
  }

  const choicesHtml = quizChoices.map((choice, idx) => {
    return `<button 
      class="choice-btn" 
      onclick="handleSelectAnswer('${choice.replace(/'/g, "\\'")}')"
      data-choice="${choice}"
    >
      ${choice}
    </button>`;
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'ja'}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="${isEn ? 'ja' : 'en'}" href="${alternateUrl}">
  <link rel="alternate" hreflang="x-default" href="https://soya-eagle-online.com/guide/quiz/${level}/${category}/${wordKey}">
  
  <!-- Preconnect and Preload Assets for Millisecond-level Speed -->
  <link rel="preconnect" href="https://soya-eagle-online.com">
  <link rel="modulepreload" href="/src/main.jsx">
  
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
  <script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>
  ${quizSchema ? `<script type="application/ld+json">${quizSchema}</script>` : ''}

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
      font-weight: bold;
    }

    .breadcrumb a {
      color: var(--text-secondary);
      text-decoration: underline;
    }

    .hero {
      text-align: center;
      margin-bottom: 50px;
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 40px 30px;
      box-shadow: var(--shadow-lg);
    }

    .level-badge {
      display: inline-block;
      padding: 6px 16px;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 900;
      background: ${color}20;
      color: ${color};
      border: 1px solid ${color}40;
      letter-spacing: 1px;
      text-transform: uppercase;
      margin-bottom: 16px;
    }

    .hero h1 {
      font-family: var(--font-display);
      font-size: 3.6rem;
      font-weight: 900;
      line-height: 1.1;
      margin: 0 0 12px;
      letter-spacing: -2px;
      text-shadow: 0 0 40px ${color}40;
    }

    .listen-btn {
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.1);
      color: #fff;
      width: 42px;
      height: 42px;
      border-radius: 50%;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 1.1rem;
      margin-left: 12px;
      vertical-align: middle;
      transition: all 0.2s;
    }

    .listen-btn:hover {
      background: rgba(255,255,255,0.12);
      transform: scale(1.05);
    }

    .translation {
      font-size: 1.5rem;
      font-weight: 800;
      color: ${color};
      margin-bottom: 12px;
    }

    .quiz-section {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      padding: 30px;
      box-shadow: var(--shadow-md);
      margin-bottom: 40px;
    }

    .quiz-title {
      font-size: 1.6rem;
      font-weight: 900;
      margin: 0 0 20px 0;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .question-box {
      font-size: 1.45rem;
      font-weight: 800;
      margin: 0 0 25px 0;
      line-height: 1.6;
      color: #fff;
      text-align: left;
    }

    .choices-container {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .choice-btn {
      background: rgba(255,255,255,0.02);
      border: 1px solid var(--card-border);
      color: var(--text-primary);
      padding: 16px 24px;
      border-radius: var(--radius-md);
      font-size: 1.1rem;
      font-weight: 700;
      text-align: left;
      cursor: pointer;
      transition: all 0.2s cubic-bezier(0.25, 0.8, 0.25, 1);
    }

    .choice-btn:hover {
      background: rgba(255,255,255,0.06);
      transform: translateY(-2px);
    }

    .explanation-card {
      margin-top: 30px;
      padding: 24px;
      border-radius: var(--radius-md);
      background: rgba(16, 185, 129, 0.05);
      border: 1px solid rgba(16, 185, 129, 0.2);
      text-align: left;
      display: none;
    }

    .explanation-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15px;
    }

    .explanation-status {
      color: #10b981;
      font-size: 1.25rem;
      font-weight: 800;
    }

    .sentence-display {
      margin: 0 0 15px 0;
      font-size: 1.2rem;
      color: #fff;
      font-weight: 800;
      line-height: 1.5;
      border-bottom: 1px dashed rgba(255,255,255,0.08);
      padding-bottom: 15px;
    }

    .explanation-title {
      font-size: 0.8rem;
      color: ${color};
      font-weight: 900;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      margin-bottom: 6px;
    }

    .explanation-text {
      margin: 0 0 20px 0;
      color: var(--text-secondary);
      font-size: 1rem;
      line-height: 1.7;
      white-space: pre-wrap;
    }

    .cta-card {
      background: linear-gradient(135deg, ${color}18, rgba(20,23,37,0.7));
      border: 1px solid ${color}35;
      border-radius: var(--radius-lg);
      padding: 45px 30px;
      text-align: center;
      box-shadow: var(--shadow-lg);
      margin-top: 60px;
    }

    .cta-icon {
      font-size: 3.5rem;
      margin-bottom: 16px;
    }

    .cta-title {
      font-size: 1.8rem;
      font-weight: 900;
      margin-bottom: 12px;
      color: #fff;
    }

    .cta-desc {
      color: var(--text-secondary);
      margin: 0 auto 30px;
      font-size: 1.05rem;
      line-height: 1.7;
      max-width: 580px;
    }

    .cta-btn {
      background: linear-gradient(135deg, ${color}, ${color}cc);
      color: #fff;
      border: none;
      padding: 16px 40px;
      font-size: 1.2rem;
      font-weight: 900;
      border-radius: 30px;
      cursor: pointer;
      box-shadow: 0 10px 24px ${color}50;
      transition: all 0.3s;
    }

    .cta-btn:hover {
      transform: scale(1.05);
      box-shadow: 0 12px 28px ${color}70;
    }

    .main-logo {
      font-size: 1.4rem;
      font-weight: 900;
      letter-spacing: -1px;
      cursor: pointer;
      text-decoration: none;
      color: var(--text-primary);
    }
  </style>
</head>
<body>

  <!-- React mounting point. Before hydration, the pre-rendered HTML is displayed. -->
  <div id="root">
    <header>
      <a href="/" class="main-logo">
        <span style="text-shadow: 0 0 15px ${color};">🦅</span> Project Eagle
      </a>
      <button class="cta-btn" style="padding: 10px 24px; font-size: 0.95rem; box-shadow: none;" onclick="location.href='/app'">
        ${isEn ? "Start Free" : "無料で始める"}
      </button>
    </header>

    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="/guide/jlpt">${isEn ? "🏠 JLPT Guide" : "🏠 JLPT ガイド"}</a> 
        <span>/</span>
        <span>${isEn ? `${category.toUpperCase()} Quiz` : `${category} クイズ`}</span>
        <span>/</span>
        <span style="color: ${color};">${baseKeyword}</span>
      </nav>

      <div class="hero">
        <div>
          <span class="level-badge">JLPT ${upperLevel} • ${category.toUpperCase()}</span>
        </div>
        <div style="display: flex; align-items: center; justify-content: center; margin-bottom: 12px;">
          <h1>${baseKeyword}</h1>
          <button class="listen-btn" onclick="speakText('${baseKeyword.replace(/'/g, "\\'")}', 'ja-JP')" aria-label="Listen">🔊</button>
        </div>
        <div class="translation">
          ${quizData.english && (Array.isArray(quizData.english) ? quizData.english[0] : quizData.english)}
        </div>
      </div>

      <section class="quiz-section" aria-label="Practice Quiz">
        <h2 class="quiz-title">
          <span style="color: ${color};">❓</span> ${isEn ? "Practice Question" : "確認クイズ問題"}
        </h2>
        <div class="question-box">
          ${quizQuestionText}
        </div>

        <div class="choices-container">
          ${choicesHtml}
        </div>

        <!-- Explanation target -->
        <div class="explanation-card" id="explanation-area">
          <div class="explanation-header">
            <strong class="explanation-status" id="explanation-status">
              ${isEn ? "🎉 Explanation" : "🎉 クイズ解説"}
            </strong>
            <button class="listen-btn" style="width: auto; height: auto; border-radius: 8px; padding: 4px 10px; font-size: 0.85rem;" onclick="speakText('${sentenceDisplay.replace(/'/g, "\\'")}', 'ja-JP')">
              🔊 ${isEn ? "Speak Full" : "全文読み上げ"}
            </button>
          </div>
          <p class="sentence-display">${sentenceDisplay}</p>
          
          ${explanationEn ? `
          <div class="explanation-title">English Explanation</div>
          <p class="explanation-text">${explanationEn}</p>
          ` : ''}

          ${explanationJa ? `
          <div class="explanation-title">日本語解説</div>
          <p class="explanation-text" style="color: var(--text-muted);">${explanationJa}</p>
          ` : ''}
        </div>
      </section>

      <!-- Cross-study horizontal links injection -->
      ${getCrossLinksHtml(level, isEn, quizId, color)}

      <section class="cta-card" aria-label="Call to Action">
        <div class="cta-icon">🦅</div>
        <h2 class="cta-title">
          ${isEn ? "Master Japanese Free?" : "日本語の学習を爆速化したい？"}
        </h2>
        <p class="cta-desc">
          ${isEn 
            ? "Project Eagle analyzes your vulnerabilities using AI. Play thousands of interactive quizzes and mock exams completely free!"
            : "Project Eagleなら、AIがあなたの弱点を一瞬で検知。豊富なクイズ・模擬試験・音声読み上げトレーニングで日本語を完全攻略！"
          }
        </p>
        <button class="cta-btn" onclick="location.href='/app'">
          ${isEn ? "Start Free Learning Now ➔" : "今すぐ無料で学習を始める ➔"}
        </button>
      </section>
    </div>
  </div>

  <!-- Dynamic Logic for Static Pre-rendered Experience -->
  <script>
    const correctAnswer = "${correctAnswer.replace(/'/g, "\\'")}";
    let isAnswered = false;

    function speakText(text, lang) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang || 'ja-JP';
        
        // Select natural voices
        const voices = window.speechSynthesis.getVoices();
        let preferredVoice = null;
        if (lang && lang.startsWith('en')) {
          preferredVoice = voices.find(v => v.name.includes('Google US English') || v.name.includes('Samantha') || v.lang.startsWith('en'));
        } else {
          preferredVoice = voices.find(v => v.name.includes('Kyoko') || v.name.includes('Google 日本語') || v.lang.startsWith('ja'));
        }
        if (preferredVoice) utterance.voice = preferredVoice;

        utterance.pitch = 1.2;
        utterance.rate = 0.95;
        window.speechSynthesis.speak(utterance);
      }
    }

    // High performance pure JavaScript Confetti system
    function launchConfetti() {
      const canvas = document.createElement('canvas');
      canvas.style.position = 'fixed';
      canvas.style.top = '0';
      canvas.style.left = '0';
      canvas.style.width = '100vw';
      canvas.style.height = '100vh';
      canvas.style.pointerEvents = 'none';
      canvas.style.zIndex = '9999';
      document.body.appendChild(canvas);

      const ctx = canvas.getContext('2d');
      let width = canvas.width = window.innerWidth;
      let height = canvas.height = window.innerHeight;

      window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      });

      const colors = ['#f1c40f', '#e74c3c', '#3498db', '#2ecc71', '#9b59b6', '#e67e22', '#ff007f'];
      const particles = [];

      for (let i = 0; i < 120; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height - height,
          r: Math.random() * 6 + 4,
          d: Math.random() * width,
          color: colors[Math.floor(Math.random() * colors.length)],
          tilt: Math.random() * 10 - 5,
          tiltAngleIncremental: Math.random() * 0.07 + 0.02,
          tiltAngle: 0
        });
      }

      let animationFrameId;
      function draw() {
        ctx.clearRect(0, 0, width, height);
        let active = false;

        particles.forEach((p, idx) => {
          p.tiltAngle += p.tiltAngleIncremental;
          p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
          p.x += Math.sin(p.tiltAngle);
          p.tilt = Math.sin(p.tiltAngle - idx / 3) * 15;

          if (p.y <= height) {
            active = true;
          }

          ctx.beginPath();
          ctx.lineWidth = p.r;
          ctx.strokeStyle = p.color;
          ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
          ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
          ctx.stroke();
        });

        if (active) {
          animationFrameId = requestAnimationFrame(draw);
        } else {
          canvas.remove();
        }
      }
      draw();
      setTimeout(() => {
        cancelAnimationFrame(animationFrameId);
        canvas.remove();
      }, 5000);
    }

    function handleSelectAnswer(choice) {
      if (isAnswered) return;
      isAnswered = true;
      
      const buttons = document.querySelectorAll('.choice-btn');
      buttons.forEach(btn => {
        const btnChoice = btn.getAttribute('data-choice');
        if (btnChoice === correctAnswer) {
          btn.style.background = 'rgba(16, 185, 129, 0.15)';
          btn.style.borderColor = 'rgba(16, 185, 129, 0.5)';
          btn.style.color = '#10b981';
        } else if (btnChoice === choice) {
          btn.style.background = 'rgba(239, 68, 68, 0.15)';
          btn.style.borderColor = 'rgba(239, 68, 68, 0.5)';
          btn.style.color = '#ef4444';
        }
        btn.disabled = true;
        btn.style.cursor = 'default';
      });

      // Show explanation
      const expArea = document.getElementById('explanation-area');
      if (expArea) {
        expArea.style.display = 'block';
      }

      if (choice === correctAnswer) {
        launchConfetti();
        speakText('Correct!', 'en-US');
      } else {
        speakText('Incorrect!', 'en-US');
      }
    }
  </script>

  <!-- Mount React app chunks dynamically -->
  <script type="module" src="/src/main.jsx"></script>
</body>
</html>`;
}

async function run() {
  console.log('🚀 Starting Multilingual Quiz Static SEO Page Generation...');
  
  if (!fs.existsSync(QUIZ_DATA_DIR)) {
    fs.mkdirSync(QUIZ_DATA_DIR, { recursive: true });
  }

  const files = fs.readdirSync(DATA_DIR);
  let totalGenerated = 0;
  const seenIds = new Set();

  // 1. Scan src/data/questions_*.js
  const targetFiles = [];
  for (const file of files) {
    if (file.startsWith('questions_') && file.endsWith('.js')) {
      targetFiles.push({ name: file, path: path.join(DATA_DIR, file) });
    }
  }

  // 2. Scan src/data/courses/eiken_* directories for vocab_units.js, mock1_*.js, etc.
  const coursesDir = path.join(DATA_DIR, 'courses');
  if (fs.existsSync(coursesDir)) {
    const courses = fs.readdirSync(coursesDir);
    for (const c of courses) {
      if (c.startsWith('eiken_')) {
        const fullCourseDir = path.join(coursesDir, c);
        if (fs.statSync(fullCourseDir).isDirectory()) {
          const cFiles = fs.readdirSync(fullCourseDir);
          for (const cf of cFiles) {
            // vocab_units.js, mock1_vocab.js, etc. (we skip mock_test_no1.js as it is handled by another generator)
            if (cf.endsWith('.js') && !cf.startsWith('mock_test')) {
              targetFiles.push({ name: `${c}_${cf}`, path: path.join(fullCourseDir, cf) });
            }
          }
        }
      }
    }
  }

  for (const fileObj of targetFiles) {
    const file = fileObj.name;
    const filePath = fileObj.path;
    try {
      const fileUri = `file://${filePath}`;
      const module = await import(fileUri);
      
      for (const key of Object.keys(module)) {
        const exportData = module[key];
        if (Array.isArray(exportData)) {
          const validItems = exportData.filter(item => item && item.id);
          
          for (const item of validItems) {
            const quizId = String(item.id || '').trim().toLowerCase();
            if (!quizId) continue;

            // De-duplicate in case of duplicate IDs
            if (seenIds.has(quizId)) {
              continue;
            }
            seenIds.add(quizId);

            // Auto-determine level and category
            const { level, category } = getLevelAndCategory(file, item);

            // 1. Output dynamic hydration JSON
            const jsonPath = path.join(QUIZ_DATA_DIR, `${quizId}.json`);
            fs.writeFileSync(jsonPath, JSON.stringify(item, null, 2));

            // Ensure public/guide/quiz/:level/:category dirs exist
            const htmlDir = path.join(PUBLIC_DIR, `guide/quiz/${level}/${category}`);
            if (!fs.existsSync(htmlDir)) {
              fs.mkdirSync(htmlDir, { recursive: true });
            }

            // 2. Generate and write Japanese HTML
            const htmlJa = generateQuizHtml(item, false, quizId, level, category);
            const htmlJaPath = path.join(htmlDir, `${quizId}.html`);
            fs.writeFileSync(htmlJaPath, htmlJa);

            // 3. Generate and write English HTML
            const htmlEn = generateQuizHtml(item, true, quizId, level, category);
            const htmlEnPath = path.join(htmlDir, `${quizId}-en.html`);
            fs.writeFileSync(htmlEnPath, htmlEn);

            totalGenerated++;
          }
        }
      }
    } catch (err) {
      console.error(`⚠️ Failed to parse/generate file ${file} (${filePath}):`, err);
    }
  }

  console.log(`\n🎉 Quiz Static Pre-rendering Complete!`);
  console.log(` - Total Unique Questions Processed: ${totalGenerated}`);
  console.log(` - Hydration JSON files output to: ${QUIZ_DATA_DIR}`);
  console.log(` - Japanese HTML files: ${totalGenerated}`);
  console.log(` - English HTML files: ${totalGenerated}`);
  console.log(` - Total Output HTML Pages: ${totalGenerated * 2}`);
  console.log(` - Total Static SEO Assets Created: ${totalGenerated * 3} files`);
}

run().catch(err => {
  console.error('❌ Critical Error during quiz SEO generation:', err);
  process.exit(1);
});
