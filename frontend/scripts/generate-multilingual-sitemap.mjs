import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// JLPT Imports
import { SEO_VOCAB_N5 } from '../src/data/jlpt_seo/seo_vocab_n5.js';
import { SEO_VOCAB_N4 } from '../src/data/jlpt_seo/seo_vocab_n4.js';
import { SEO_VOCAB_N3 } from '../src/data/jlpt_seo/seo_vocab_n3.js';
import { SEO_VOCAB_N2 } from '../src/data/jlpt_seo/seo_vocab_n2.js';
import { SEO_VOCAB_N1 } from '../src/data/jlpt_seo/seo_vocab_n1.js';

// Eiken Imports
import { SEO_VOCAB_EIKEN_GRADE5 } from '../src/data/eiken_seo/seo_vocab_eiken_grade5.js';
import { SEO_VOCAB_EIKEN_GRADE4 } from '../src/data/eiken_seo/seo_vocab_eiken_grade4.js';
import { SEO_VOCAB_EIKEN_GRADE3 } from '../src/data/eiken_seo/seo_vocab_eiken_grade3.js';
import { SEO_VOCAB_EIKEN_PRE2 } from '../src/data/eiken_seo/seo_vocab_eiken_pre2.js';
import { SEO_VOCAB_EIKEN_GRADE2 } from '../src/data/eiken_seo/seo_vocab_eiken_grade2.js';
import { SEO_VOCAB_EIKEN_PRE1 } from '../src/data/eiken_seo/seo_vocab_eiken_pre1.js';

// TOEIC Imports
import { SEO_VOCAB_TOEIC_LEVEL500 } from '../src/data/toeic_seo/seo_vocab_toeic_level500.js';
import { SEO_VOCAB_TOEIC_LEVEL600 } from '../src/data/toeic_seo/seo_vocab_toeic_level600.js';
import { SEO_VOCAB_TOEIC_LEVEL700 } from '../src/data/toeic_seo/seo_vocab_toeic_level700.js';
import { SEO_VOCAB_TOEIC_LEVEL800 } from '../src/data/toeic_seo/seo_vocab_toeic_level800.js';
import { SEO_VOCAB_TOEIC_LEVEL900 } from '../src/data/toeic_seo/seo_vocab_toeic_level900.js';

// Kanji Imports
import { SEO_KANJI_N5 } from '../src/data/seo_kanji_n5.js';
import { SEO_KANJI_N4 } from '../src/data/seo_kanji_n4.js';
import { SEO_KANJI_N3 } from '../src/data/seo_kanji_n3.js';
import { SEO_KANJI_N2 } from '../src/data/seo_kanji_n2.js';
import { SEO_KANJI_N1 } from '../src/data/seo_kanji_n1.js';

// Grammar Imports
import { n5_syntax } from '../src/data/questions_n5_syntax.js';
import { n5_particles } from '../src/data/questions_n5_particles.js';
import { n4_syntax } from '../src/data/questions_n4_syntax.js';
import { n4_particles } from '../src/data/questions_n4_particles.js';
import { n3_grammar_v1 } from '../src/data/questions_n3_grammar_v1.js';
import { n3_grammar_v2 } from '../src/data/questions_n3_grammar_v2.js';
import { n2_grammar_distinction_v2 } from '../src/data/questions_n2_grammar_distinction_v2.js';
import { n1_grammar_dist_v2 } from '../src/data/questions_n1_grammar_dist_v2.js';

// Subculture & Kaomoji Imports
import { SEO_VOCAB_KAOMOJI } from '../src/data/seo_vocab_kaomoji.js';

// Travel Japanese Imports
import { SEO_VOCAB_TRAVEL } from '../src/data/seo_vocab_travel.js';

// Onomatopoeia Imports
import { SEO_VOCAB_ONOMATO } from '../src/data/seo_vocab_onomato.js';

// Business Keigo Imports
import { SEO_VOCAB_KEIGO } from '../src/data/seo_vocab_keigo.js';

// Casual Slang Imports
import { SEO_VOCAB_SLANG } from '../src/data/seo_vocab_slang.js';

// Traditional Culture Imports
import { SEO_VOCAB_CULTURE } from '../src/data/seo_vocab_culture.js';

// Food & Dining Imports
import { SEO_VOCAB_FOOD } from '../src/data/seo_vocab_food.js';

// Otaku & Pilgrimage Imports
import { SEO_VOCAB_OTAKU } from '../src/data/seo_vocab_otaku.js';

// New Practical Guides Imports
import { SEO_VOCAB_CONVENIENCE } from '../src/data/seo_vocab_convenience.js';
import { SEO_VOCAB_TRANSIT } from '../src/data/seo_vocab_transit.js';
import { SEO_VOCAB_SHOPPING } from '../src/data/seo_vocab_shopping.js';
import { SEO_VOCAB_RYOKAN } from '../src/data/seo_vocab_ryokan.js';

// 4 New Premium SEO Categories Imports
import { SEO_VOCAB_ANIME } from '../src/data/seo_vocab_anime.js';
import { SEO_VOCAB_MEDICAL } from '../src/data/seo_vocab_medical.js';
import { SEO_VOCAB_DIETARY } from '../src/data/seo_vocab_dietary.js';
import { SEO_VOCAB_FESTIVALS } from '../src/data/seo_vocab_festivals.js';

// 4 New Premium SEO Categories Imports (Part 2)
import { SEO_VOCAB_DINING } from '../src/data/seo_vocab_dining.js';
import { SEO_VOCAB_DRINKS } from '../src/data/seo_vocab_drinks.js';
import { SEO_VOCAB_GAMING } from '../src/data/seo_vocab_gaming.js';
import { SEO_VOCAB_HOTEL } from '../src/data/seo_vocab_hotel.js';
import { SEO_VOCAB_SHRINE } from '../src/data/seo_vocab_shrine.js';
import { SEO_VOCAB_TRAIN } from '../src/data/seo_vocab_train.js';
import { SEO_VOCAB_TRASH } from '../src/data/seo_vocab_trash.js';
import { SEO_VOCAB_ONSEN } from '../src/data/seo_vocab_onsen.js';
import { SEO_VOCAB_HANAMI } from '../src/data/seo_vocab_hanami.js';
import { SEO_VOCAB_EMERGENCY } from '../src/data/seo_vocab_emergency.js';
import { SEO_VOCAB_RAMEN } from '../src/data/seo_vocab_ramen.js';
import { SEO_VOCAB_TAXI } from '../src/data/seo_vocab_taxi.js';
import { SEO_VOCAB_IZAKAYA } from '../src/data/seo_vocab_izakaya.js';
import { SEO_VOCAB_TEA } from '../src/data/seo_vocab_tea.js';
import { SEO_VOCAB_DEPACHIKA } from '../src/data/seo_vocab_depachika.js';
import { SEO_VOCAB_UNIQUE_HOTEL } from '../src/data/seo_vocab_unique_hotel.js';
import { SEO_VOCAB_PACHINKO } from '../src/data/seo_vocab_pachinko.js';
import { SEO_VOCAB_THEMEPARK } from '../src/data/seo_vocab_themepark.js';
import { SEO_VOCAB_NOMAD } from '../src/data/seo_vocab_nomad.js';
import { SEO_VOCAB_DRUGSTORE } from '../src/data/seo_vocab_drugstore.js';
import { SEO_VOCAB_GOSHUIN } from '../src/data/seo_vocab_goshuin.js';
import { SEO_VOCAB_HOTSNACK } from '../src/data/seo_vocab_hotsnack.js';
import { SEO_VOCAB_SUSHI } from '../src/data/seo_vocab_sushi.js';
import { SEO_VOCAB_CASTLE } from '../src/data/seo_vocab_castle.js';
import { SEO_VOCAB_CASHLESS } from '../src/data/seo_vocab_cashless.js';
import { SEO_VOCAB_GREENTEA } from '../src/data/seo_vocab_greentea.js';
import { SEO_VOCAB_GARDEN } from '../src/data/seo_vocab_garden.js';
import { SEO_VOCAB_SHINKANSEN } from '../src/data/seo_vocab_shinkansen.js';
import { SEO_VOCAB_SHOGI } from '../src/data/seo_vocab_shogi.js';
import { SEO_VOCAB_SAMURAI } from '../src/data/seo_vocab_samurai.js';
import { SEO_VOCAB_SUMO } from '../src/data/seo_vocab_sumo.js';
import { SEO_VOCAB_GEISHA } from '../src/data/seo_vocab_geisha.js';
import { SEO_VOCAB_KABUKI } from '../src/data/seo_vocab_kabuki.js';
import { SEO_VOCAB_ZEN } from '../src/data/seo_vocab_zen.js';
import { SEO_VOCAB_KIMONO } from '../src/data/seo_vocab_kimono.js';
import { SEO_VOCAB_RAKUGO } from '../src/data/seo_vocab_rakugo.js';
import { SEO_VOCAB_SAKE } from '../src/data/seo_vocab_sake.js';
import { SEO_VOCAB_WAGASHI } from '../src/data/seo_vocab_wagashi.js';
import { SEO_VOCAB_BENTO } from '../src/data/seo_vocab_bento.js';
import { SEO_VOCAB_CRAFTS } from '../src/data/seo_vocab_crafts.js';
import { SEO_VOCAB_MTFUJI } from '../src/data/seo_vocab_mtfuji.js';
import { SEO_VOCAB_HASHI } from '../src/data/seo_vocab_hashi.js';
import { SEO_VOCAB_BONSAI } from '../src/data/seo_vocab_bonsai.js';
import { SEO_VOCAB_ORIGAMI } from '../src/data/seo_vocab_origami.js';
import { SEO_VOCAB_SHODO } from '../src/data/seo_vocab_shodo.js';
import { SEO_VOCAB_UKIYOE } from '../src/data/seo_vocab_ukiyoe.js';
import { SEO_VOCAB_NINJA } from '../src/data/seo_vocab_ninja.js';
import { SEO_VOCAB_TEMPLE } from '../src/data/seo_vocab_temple.js';
import { SEO_VOCAB_KAISEKI } from '../src/data/seo_vocab_kaiseki.js';
import { SEO_VOCAB_KARESANSUI } from '../src/data/seo_vocab_karesansui.js';
import { SEO_VOCAB_KATANA } from '../src/data/seo_vocab_katana.js';
import { SEO_VOCAB_SHRINE_ETIQUETTE } from '../src/data/seo_vocab_shrine_etiquette.js';
import { SEO_VOCAB_OTOSHI } from '../src/data/seo_vocab_otoshi.js';
import { SEO_VOCAB_MATCHA } from '../src/data/seo_vocab_matcha.js';
import { SEO_VOCAB_TAKOYAKI } from '../src/data/seo_vocab_takoyaki.js';
import { SEO_VOCAB_OKONOMIYAKI } from '../src/data/seo_vocab_okonomiyaki.js';
import { SEO_VOCAB_VENDING_MACHINE } from '../src/data/seo_vocab_vending_machine.js';
import { SEO_VOCAB_YAKITORI } from '../src/data/seo_vocab_yakitori.js';
import { SEO_VOCAB_SENTO } from '../src/data/seo_vocab_sento.js';
import { SEO_VOCAB_MIKOSHI } from '../src/data/seo_vocab_mikoshi.js';
import { SEO_VOCAB_STATIONERY } from '../src/data/seo_vocab_stationery.js';
import { SEO_VOCAB_DAGASHI } from '../src/data/seo_vocab_dagashi.js';
import { SEO_VOCAB_CURRY } from '../src/data/seo_vocab_curry.js';
import { SEO_VOCAB_TEMPURA } from '../src/data/seo_vocab_tempura.js';
import { SEO_VOCAB_WAGYU } from '../src/data/seo_vocab_wagyu.js';
import { SEO_VOCAB_TATAMI } from '../src/data/seo_vocab_tatami.js';
import { SEO_VOCAB_UDON } from '../src/data/seo_vocab_udon.js';
import { SEO_VOCAB_EKIBEN } from '../src/data/seo_vocab_ekiben.js';
import { SEO_VOCAB_KENDAMA } from '../src/data/seo_vocab_kendama.js';
import { SEO_VOCAB_MATCHA_CAFE } from '../src/data/seo_vocab_matcha_cafe.js';
import { SEO_VOCAB_SAMPURU } from '../src/data/seo_vocab_sampuru.js';




const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '../src/data');
const PUBLIC_DIR = path.join(__dirname, '../public');
const baseSitemapPath = path.join(PUBLIC_DIR, 'sitemap.xml');

// Official custom domain prefix
const OFFICIAL_DOMAIN = 'https://soya-eagle-online.com';
const LEGACY_DOMAIN = 'https://soya-eagle-online.web.app';

export const slugifyGrammar = (str) => {
  if (str === undefined || str === null) return '';
  const stringified = typeof str === 'string' ? str : String(str);
  return stringified.replace(/〜/g, '').replace(/\//g, '-').replace(/（/g, '').replace(/）/g, '').replace(/\(/g, '').replace(/\)/g, '').trim();
};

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
  // JLPT & others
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

// ==========================================
// 1. Parse and extract base static URLs from existing sitemap.xml
// ==========================================
function getBaseStaticUrls() {
  if (!fs.existsSync(baseSitemapPath)) {
    console.warn(`⚠️ Warning: Base sitemap.xml not found at ${baseSitemapPath}. Initializing with defaults.`);
    return [
      { loc: `${OFFICIAL_DOMAIN}/`, changefreq: 'weekly', priority: '1.0' },
      { loc: `${OFFICIAL_DOMAIN}/guide/jlpt`, changefreq: 'monthly', priority: '0.8' },
      { loc: `${OFFICIAL_DOMAIN}/guide/toeic`, changefreq: 'monthly', priority: '0.8' },
      { loc: `${OFFICIAL_DOMAIN}/guide/kana`, changefreq: 'monthly', priority: '0.8' }
    ];
  }

  const rawXml = fs.readFileSync(baseSitemapPath, 'utf8');

  if (rawXml.includes('<sitemapindex')) {
    const mainSitemapPath = path.join(PUBLIC_DIR, 'sitemap-main.xml');
    if (fs.existsSync(mainSitemapPath)) {
      console.log('📖 Sitemap Index detected. Reading base URLs from sitemap-main.xml...');
      return parseUrlsFromXml(fs.readFileSync(mainSitemapPath, 'utf8'));
    }
  }

  return parseUrlsFromXml(rawXml);
}

function parseUrlsFromXml(xmlContent) {
  const urlRegex = /<url>([\s\S]*?)<\/url>/g;
  const urls = [];
  let match;

  while ((match = urlRegex.exec(xmlContent)) !== null) {
    const content = match[1];
    const locMatch = content.match(/<loc>(.*?)<\/loc>/);
    const changefreqMatch = content.match(/<changefreq>(.*?)<\/changefreq>/);
    const priorityMatch = content.match(/<priority>(.*?)<\/priority>/);

    if (locMatch) {
      let loc = locMatch[1].trim();
      
      // Filter out dynamic subpages to prevent duplicates
      if (loc.includes('/guide/jlpt/vocab') || 
          loc.includes('/guide/eiken/vocab') || 
          loc.includes('/guide/toeic/vocab') || 
          loc.includes('/guide/kanji/') || 
          loc.includes('/guide/grammar/') ||
          loc.includes('/guide/quiz/') ||
          loc.includes('/guide/mock-test/') ||
          loc.includes('/guide/hubs/') ||
          loc.includes('/guide/special/')) {
        continue;
      }

      if (loc.startsWith(LEGACY_DOMAIN)) {
        loc = loc.replace(LEGACY_DOMAIN, OFFICIAL_DOMAIN);
      }

      urls.push({
        loc,
        changefreq: changefreqMatch ? changefreqMatch[1].trim() : 'monthly',
        priority: priorityMatch ? priorityMatch[1].trim() : '0.8'
      });
    }
  }
  return urls;
}

// ==========================================
// 2. Generate vocabulary URLs from data files
// ==========================================
function getUniqueKeys(vocabObjs) {
  const keys = new Set();
  for (const obj of vocabObjs) {
    for (const [key, vocab] of Object.entries(obj)) {
      if (key.match(/^\d+$/) || !vocab || typeof vocab !== 'object' || (!vocab.word && !vocab.kanji)) {
        continue;
      }
      keys.add(key.toLowerCase());
    }
  }
  return Array.from(keys);
}

// ==========================================
// 3. Multilingual Pair Mapping & XML Compiler
// ==========================================
function compileSitemapXml(urlObjs) {
  const locSet = new Set(urlObjs.map(u => u.loc));

  const processedUrls = urlObjs.map(urlObj => {
    const loc = urlObj.loc;
    let jaLoc = '';
    let enLoc = '';

    if (loc.endsWith('-en')) {
      enLoc = loc;
      jaLoc = loc.slice(0, -3);
    } else {
      jaLoc = loc;
      enLoc = `${loc}-en`;
    }

    const hasEnPartner = locSet.has(enLoc);
    const hasJaPartner = locSet.has(jaLoc);

    let xhtmlLinks = '';
    if (hasEnPartner && hasJaPartner) {
      xhtmlLinks = `\n    <xhtml:link rel="alternate" hreflang="ja" href="${jaLoc}" />` +
                   `\n    <xhtml:link rel="alternate" hreflang="en" href="${enLoc}" />` +
                   `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${jaLoc}" />`;
    } else {
      xhtmlLinks = `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${loc}" />`;
    }

    return `  <url>
    <loc>${urlObj.loc}</loc>${xhtmlLinks}
    <changefreq>${urlObj.changefreq}</changefreq>
    <priority>${urlObj.priority}</priority>
  </url>`;
  });

  const header = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">`;
  const footer = `\n</urlset>`;

  return header + '\n' + processedUrls.join('\n') + footer;
}

// ==========================================
// 4. Main Execution
// ==========================================
async function run() {
  console.log('🚀 Starting Sitemap Index Division and Multilingual Conversion...');

  // Extract base static URLs
  const baseUrls = getBaseStaticUrls();
  console.log(`Parsed ${baseUrls.length} baseline static URLs.`);

  // 1. JLPT vocabulary URLs
  const uniqueJlptKeys = getUniqueKeys([SEO_VOCAB_N5, SEO_VOCAB_N4, SEO_VOCAB_N3, SEO_VOCAB_N2, SEO_VOCAB_N1]);
  const jlptUrls = [];
  uniqueJlptKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    jlptUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/jlpt/vocab/${encKey}`, changefreq: 'monthly', priority: '0.8' });
    jlptUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/jlpt/vocab/${encKey}-en`, changefreq: 'monthly', priority: '0.8' });
  });
  console.log(`Generated ${jlptUrls.length} JLPT vocabulary URLs.`);

  // 2. Eiken vocabulary URLs
  const uniqueEikenKeys = getUniqueKeys([SEO_VOCAB_EIKEN_PRE1, SEO_VOCAB_EIKEN_GRADE2, SEO_VOCAB_EIKEN_PRE2, SEO_VOCAB_EIKEN_GRADE3, SEO_VOCAB_EIKEN_GRADE4, SEO_VOCAB_EIKEN_GRADE5]);
  const eikenUrls = [];
  uniqueEikenKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    eikenUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/eiken/vocab/${encKey}`, changefreq: 'monthly', priority: '0.8' });
    eikenUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/eiken/vocab/${encKey}-en`, changefreq: 'monthly', priority: '0.8' });
  });
  console.log(`Generated ${eikenUrls.length} Eiken vocabulary URLs.`);

  // 3. TOEIC vocabulary URLs
  const uniqueToeicKeys = getUniqueKeys([SEO_VOCAB_TOEIC_LEVEL900, SEO_VOCAB_TOEIC_LEVEL800, SEO_VOCAB_TOEIC_LEVEL700, SEO_VOCAB_TOEIC_LEVEL600, SEO_VOCAB_TOEIC_LEVEL500]);
  const toeicUrls = [];
  uniqueToeicKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    toeicUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/toeic/vocab/${encKey}`, changefreq: 'monthly', priority: '0.8' });
    toeicUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/toeic/vocab/${encKey}-en`, changefreq: 'monthly', priority: '0.8' });
  });
  console.log(`Generated ${toeicUrls.length} TOEIC vocabulary URLs.`);

  // 4. Kanji URLs
  const kanjiLevels = [
    { level: 'n1', data: SEO_KANJI_N1 },
    { level: 'n2', data: SEO_KANJI_N2 },
    { level: 'n3', data: SEO_KANJI_N3 },
    { level: 'n4', data: SEO_KANJI_N4 },
    { level: 'n5', data: SEO_KANJI_N5 }
  ];
  const kanjiUrls = [];
  kanjiLevels.forEach(lvl => {
    const uniqueKeys = getUniqueKeys([lvl.data]);
    uniqueKeys.forEach(key => {
      const encKey = encodeURIComponent(key.toLowerCase());
      kanjiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/kanji/${lvl.level}/${encKey}`, changefreq: 'monthly', priority: '0.8' });
      kanjiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/kanji/${lvl.level}/${encKey}-en`, changefreq: 'monthly', priority: '0.8' });
    });
  });
  console.log(`Generated ${kanjiUrls.length} Kanji URLs.`);

  // 5. Grammar URLs
  const grammarLevels = [
    { level: 'n5', data: [...n5_syntax, ...n5_particles] },
    { level: 'n4', data: [...n4_syntax, ...n4_particles] },
    { level: 'n3', data: [...n3_grammar_v1, ...n3_grammar_v2] },
    { level: 'n2', data: n2_grammar_distinction_v2 },
    { level: 'n1', data: n1_grammar_dist_v2 }
  ];
  const grammarUrls = [];
  const uniqueGrammarKeysGlobal = new Set();
  grammarLevels.forEach(lvl => {
    lvl.data.forEach(item => {
      if (!item || !item.id || (!item.baseGrammar && !item.correct && !(item.answers && item.answers[0]))) {
        return;
      }
      const rawBase = item.baseGrammar || item.correct || item.answers[0];
      const grammarId = slugifyGrammar(rawBase);
      if (!grammarId) return;

      const lowerKey = grammarId.toLowerCase();
      const uniqueGlobalKey = `${lvl.level}:${lowerKey}`;

      if (uniqueGrammarKeysGlobal.has(uniqueGlobalKey)) return;
      uniqueGrammarKeysGlobal.add(uniqueGlobalKey);

      const encKey = encodeURIComponent(lowerKey);
      grammarUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/grammar/${lvl.level}/${encKey}`, changefreq: 'monthly', priority: '0.8' });
      grammarUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/grammar/${lvl.level}/${encKey}-en`, changefreq: 'monthly', priority: '0.8' });
    });
  });
  console.log(`Generated ${grammarUrls.length} Grammar URLs.`);

  // 6. Quiz URLs (Dynamic check)
  const quizUrls = [];
  const seenQuizIds = new Set();
  const files = fs.readdirSync(DATA_DIR);
  
  // 1) Scan src/data/questions_*.js
  const targetFiles = [];
  for (const file of files) {
    if (file.startsWith('questions_') && file.endsWith('.js')) {
      targetFiles.push({ name: file, path: path.join(DATA_DIR, file) });
    }
  }

  // 2) Scan src/data/courses/eiken_*
  const coursesDir = path.join(DATA_DIR, 'courses');
  if (fs.existsSync(coursesDir)) {
    const courses = fs.readdirSync(coursesDir);
    for (const c of courses) {
      if (c.startsWith('eiken_')) {
        const fullCourseDir = path.join(coursesDir, c);
        if (fs.statSync(fullCourseDir).isDirectory()) {
          const cFiles = fs.readdirSync(fullCourseDir);
          for (const cf of cFiles) {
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
            if (seenQuizIds.has(quizId)) continue;
            seenQuizIds.add(quizId);

            const { level, category } = getLevelAndCategory(file, item);
            const encKey = encodeURIComponent(quizId);

            const relativePathJa = `guide/quiz/${level}/${category}/${quizId}.html`;
            const relativePathEn = `guide/quiz/${level}/${category}/${quizId}-en.html`;

            if (fs.existsSync(path.join(PUBLIC_DIR, relativePathJa))) {
              quizUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/quiz/${level}/${category}/${encKey}`, changefreq: 'monthly', priority: '0.8' });
            }
            if (fs.existsSync(path.join(PUBLIC_DIR, relativePathEn))) {
              quizUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/quiz/${level}/${category}/${encKey}-en`, changefreq: 'monthly', priority: '0.8' });
            }
          }
        }
      }
    } catch (err) {
      // Safe skip
    }
  }
  console.log(`Generated ${quizUrls.length} Quiz URLs.`);

  // 7. 新規 模擬試験 (Mock Tests) サイトマップスキャン 【戦略A】
  console.log('📖 Scanning public/guide/mock-test for static Mock Test pages...');
  const mockUrls = [];
  const mockTestBase = path.join(PUBLIC_DIR, 'guide/mock-test');
  if (fs.existsSync(mockTestBase)) {
    const levels = fs.readdirSync(mockTestBase);
    for (const lvl of levels) {
      const lvlPath = path.join(mockTestBase, lvl);
      if (!fs.statSync(lvlPath).isDirectory()) continue;
      const mockIds = fs.readdirSync(lvlPath);
      for (const mId of mockIds) {
        const mPath = path.join(lvlPath, mId);
        if (!fs.statSync(mPath).isDirectory()) continue;
        const htmlFiles = fs.readdirSync(mPath).filter(f => f.endsWith('.html'));
        for (const file of htmlFiles) {
          const qId = file.replace('.html', '');
          const relativePath = `guide/mock-test/${lvl}/${mId}/${qId}`;
          mockUrls.push({ loc: `${OFFICIAL_DOMAIN}/${relativePath}`, changefreq: 'monthly', priority: '0.8' });
        }
      }
    }
  }
  console.log(`Generated ${mockUrls.length} Mock Test URLs.`);

  // 8. 新規 カテゴリーハブ (Hubs) サイトマップスキャン 【戦略B】
  console.log('📖 Scanning public/guide/hubs for static Hub index pages...');
  const hubUrls = [];
  const hubsBase = path.join(PUBLIC_DIR, 'guide/hubs');
  if (fs.existsSync(hubsBase)) {
    const categories = fs.readdirSync(hubsBase);
    for (const cat of categories) {
      const catPath = path.join(hubsBase, cat);
      if (!fs.statSync(catPath).isDirectory()) continue;
      const htmlFiles = fs.readdirSync(catPath).filter(f => f.endsWith('.html'));
      for (const file of htmlFiles) {
        const hId = file.replace('.html', '');
        const relativePath = `guide/hubs/${cat}/${hId}`;
        hubUrls.push({ loc: `${OFFICIAL_DOMAIN}/${relativePath}`, changefreq: 'monthly', priority: '0.7' });
      }
    }
  }
  console.log(`Generated ${hubUrls.length} Hub index URLs.`);

  // 9. 新規 特別ニッチ (Mindfulness & Speaking) サイトマップスキャン 【戦略C】
  console.log('📖 Scanning public/guide/special for Specialized pages...');
  const specialUrls = [];
  
  // Mindfulness
  const mindfulnessBase = path.join(PUBLIC_DIR, 'guide/special/mindfulness');
  if (fs.existsSync(mindfulnessBase)) {
    const categories = fs.readdirSync(mindfulnessBase);
    for (const cat of categories) {
      const catPath = path.join(mindfulnessBase, cat);
      if (!fs.statSync(catPath).isDirectory()) continue;
      const htmlFiles = fs.readdirSync(catPath).filter(f => f.endsWith('.html'));
      for (const file of htmlFiles) {
        const qId = file.replace('.html', '');
        const relativePath = `guide/special/mindfulness/${cat}/${qId}`;
        specialUrls.push({ loc: `${OFFICIAL_DOMAIN}/${relativePath}`, changefreq: 'monthly', priority: '0.8' });
      }
    }
  }
  
  // Speaking
  const speakingBase = path.join(PUBLIC_DIR, 'guide/special/speaking');
  if (fs.existsSync(speakingBase)) {
    const htmlFiles = fs.readdirSync(speakingBase).filter(f => f.endsWith('.html'));
    for (const file of htmlFiles) {
      const sId = file.replace('.html', '');
      const relativePath = `guide/special/speaking/${sId}`;
      specialUrls.push({ loc: `${OFFICIAL_DOMAIN}/${relativePath}`, changefreq: 'monthly', priority: '0.8' });
    }
  }
  console.log(`Generated ${specialUrls.length} Specialized URLs.`);

  // 10. Subculture & Kaomoji Dictionary URLs
  console.log('📖 Scanning src/data/seo_vocab_kaomoji.js for Subculture & Kaomoji dictionary pages...');
  const subcultureUrls = [];
  const uniqueSubcultureKeys = Object.keys(SEO_VOCAB_KAOMOJI);
  uniqueSubcultureKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    subcultureUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/subculture/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    subcultureUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/subculture/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${subcultureUrls.length} Subculture URLs.`);

  // 11. Travel Japanese & Tourism URLs
  console.log('📖 Scanning src/data/seo_vocab_travel.js for Travel Japanese pages...');
  const travelUrls = [];
  const uniqueTravelKeys = Object.keys(SEO_VOCAB_TRAVEL);
  uniqueTravelKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    travelUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/travel/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    travelUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/travel/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${travelUrls.length} Travel Japanese URLs.`);

  // 12. Onomatopoeia Dictionary URLs
  console.log('📖 Scanning src/data/seo_vocab_onomato.js for Onomatopoeia pages...');
  const onomatoUrls = [];
  const uniqueOnomatoKeys = Object.keys(SEO_VOCAB_ONOMATO);
  uniqueOnomatoKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    onomatoUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/onomato/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    onomatoUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/onomato/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${onomatoUrls.length} Onomatopoeia URLs.`);

  // 13. Business Keigo & Etiquette URLs
  console.log('📖 Scanning src/data/seo_vocab_keigo.js for Business Keigo pages...');
  const keigoUrls = [];
  const uniqueKeigoKeys = Object.keys(SEO_VOCAB_KEIGO);
  uniqueKeigoKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    keigoUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/keigo/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    keigoUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/keigo/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${keigoUrls.length} Business Keigo URLs.`);

  // 14. Casual Japanese Slang & SNS Words URLs
  console.log('📖 Scanning src/data/seo_vocab_slang.js for Casual Japanese Slangs...');
  const slangUrls = [];
  const uniqueSlangKeys = Object.keys(SEO_VOCAB_SLANG);
  uniqueSlangKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    slangUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/slang/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    slangUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/slang/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${slangUrls.length} Casual Japanese Slang URLs.`);

  // 15. Traditional Japanese Events & Culture Manners URLs
  console.log('📖 Scanning src/data/seo_vocab_culture.js for Traditional Japanese Culture...');
  const cultureUrls = [];
  const uniqueCultureKeys = Object.keys(SEO_VOCAB_CULTURE);
  uniqueCultureKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    cultureUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/culture/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    cultureUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/culture/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${cultureUrls.length} Traditional Japanese Culture URLs.`);

  // 16. Japanese Food & Dining Etiquette URLs
  console.log('📖 Scanning src/data/seo_vocab_food.js for Japanese Food & Dining...');
  const foodUrls = [];
  const uniqueFoodKeys = Object.keys(SEO_VOCAB_FOOD);
  uniqueFoodKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    foodUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/food/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    foodUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/food/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${foodUrls.length} Food URLs.`);

  // 17. Otaku Culture & Anime Pilgrimage URLs
  console.log('📖 Scanning src/data/seo_vocab_otaku.js for Otaku Culture & Pilgrimage...');
  const otakuUrls = [];
  const uniqueOtakuKeys = Object.keys(SEO_VOCAB_OTAKU);
  uniqueOtakuKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    otakuUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/otaku/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    otakuUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/otaku/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${otakuUrls.length} Otaku URLs.`);

  // 18. Convenience Store & Daily Life Hacks URLs
  console.log('📖 Scanning src/data/seo_vocab_convenience.js for Convenience Store...');
  const convenienceUrls = [];
  const uniqueConvenienceKeys = Object.keys(SEO_VOCAB_CONVENIENCE);
  uniqueConvenienceKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    convenienceUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/convenience/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    convenienceUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/convenience/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${convenienceUrls.length} Convenience Store URLs.`);

  // 19. Public Transit & Navigation Survival URLs
  console.log('📖 Scanning src/data/seo_vocab_transit.js for Public Transit...');
  const transitUrls = [];
  const uniqueTransitKeys = Object.keys(SEO_VOCAB_TRANSIT);
  uniqueTransitKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    transitUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/transit/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    transitUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/transit/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${transitUrls.length} Public Transit URLs.`);

  // 20. Shopping, Tax-Free & Store Interactions URLs
  console.log('📖 Scanning src/data/seo_vocab_shopping.js for Shopping...');
  const shoppingUrls = [];
  const uniqueShoppingKeys = Object.keys(SEO_VOCAB_SHOPPING);
  uniqueShoppingKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    shoppingUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/shopping/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    shoppingUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/shopping/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${shoppingUrls.length} Shopping URLs.`);

  // 21. Ryokan & Sento Etiquette URLs
  console.log('📖 Scanning src/data/seo_vocab_ryokan.js for Ryokan...');
  const ryokanUrls = [];
  const uniqueRyokanKeys = Object.keys(SEO_VOCAB_RYOKAN);
  uniqueRyokanKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    ryokanUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/ryokan/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    ryokanUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/ryokan/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${ryokanUrls.length} Ryokan URLs.`);

  // 22. Anime & Manga Phrases URLs
  console.log('📖 Scanning src/data/seo_vocab_anime.js for Anime...');
  const animeUrls = [];
  const uniqueAnimeKeys = Object.keys(SEO_VOCAB_ANIME);
  uniqueAnimeKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    animeUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/anime/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    animeUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/anime/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${animeUrls.length} Anime URLs.`);

  // 23. Emergency Medical & Drugstore Survival URLs
  console.log('📖 Scanning src/data/seo_vocab_medical.js for Medical...');
  const medicalUrls = [];
  const uniqueMedicalKeys = Object.keys(SEO_VOCAB_MEDICAL);
  uniqueMedicalKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    medicalUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/medical/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    medicalUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/medical/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${medicalUrls.length} Medical URLs.`);

  // 24. Dietary Restrictions & Food Allergies URLs
  console.log('📖 Scanning src/data/seo_vocab_dietary.js for Dietary...');
  const dietaryUrls = [];
  const uniqueDietaryKeys = Object.keys(SEO_VOCAB_DIETARY);
  uniqueDietaryKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    dietaryUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/dietary/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    dietaryUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/dietary/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${dietaryUrls.length} Dietary URLs.`);

  // 25. Festivals & Seasonal Events URLs
  console.log('📖 Scanning src/data/seo_vocab_festivals.js for Festivals...');
  const festivalsUrls = [];
  const uniqueFestivalsKeys = Object.keys(SEO_VOCAB_FESTIVALS);
  uniqueFestivalsKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    festivalsUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/festivals/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    festivalsUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/festivals/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${festivalsUrls.length} Festivals URLs.`);

  // 26. Dining & Restaurant Manners URLs
  console.log('📖 Scanning src/data/seo_vocab_dining.js for Dining...');
  const diningUrls = [];
  const uniqueDiningKeys = Object.keys(SEO_VOCAB_DINING);
  uniqueDiningKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    diningUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/dining/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    diningUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/dining/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${diningUrls.length} Dining URLs.`);

  // 27. Vending Machine Drinks & Hacks URLs
  console.log('📖 Scanning src/data/seo_vocab_drinks.js for Drinks...');
  const drinksUrls = [];
  const uniqueDrinksKeys = Object.keys(SEO_VOCAB_DRINKS);
  uniqueDrinksKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    drinksUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/drinks/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    drinksUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/drinks/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${drinksUrls.length} Drinks URLs.`);

  // 28. Anime & Gamer Slangs URLs
  console.log('📖 Scanning src/data/seo_vocab_gaming.js for Gaming...');
  const gamingUrls = [];
  const uniqueGamingKeys = Object.keys(SEO_VOCAB_GAMING);
  uniqueGamingKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    gamingUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/gaming/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    gamingUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/gaming/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${gamingUrls.length} Gaming URLs.`);

  // 29. Hotel & Accommodation Survival URLs
  console.log('📖 Scanning src/data/seo_vocab_hotel.js for Hotel...');
  const hotelUrls = [];
  const uniqueHotelKeys = Object.keys(SEO_VOCAB_HOTEL);
  uniqueHotelKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    hotelUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/hotel/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    hotelUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/hotel/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${hotelUrls.length} Hotel URLs.`);

  // 30. Shrines & Temples Etiquette URLs
  console.log('📖 Scanning src/data/seo_vocab_shrine.js for Shrines...');
  const shrineUrls = [];
  const uniqueShrineKeys = Object.keys(SEO_VOCAB_SHRINE);
  uniqueShrineKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    shrineUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/shrine/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    shrineUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/shrine/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${shrineUrls.length} Shrine URLs.`);

  // 31. Japan Train Hacks & Etiquette URLs
  console.log('📖 Scanning src/data/seo_vocab_train.js for Train...');
  const trainUrls = [];
  const uniqueTrainKeys = Object.keys(SEO_VOCAB_TRAIN);
  uniqueTrainKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    trainUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/transit/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    trainUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/transit/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${trainUrls.length} Train URLs.`);

  // 32. Japanese Trash Separation & Hacks URLs
  console.log('📖 Scanning src/data/seo_vocab_trash.js for Trash...');
  const trashUrls = [];
  const uniqueTrashKeys = Object.keys(SEO_VOCAB_TRASH);
  uniqueTrashKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    trashUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/trash/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    trashUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/trash/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${trashUrls.length} Trash URLs.`);

  // 33. Onsen & Sento Etiquette URLs
  console.log('📖 Scanning src/data/seo_vocab_onsen.js for Onsen...');
  const onsenUrls = [];
  const uniqueOnsenKeys = Object.keys(SEO_VOCAB_ONSEN);
  uniqueOnsenKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    onsenUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/ryokan/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    onsenUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/ryokan/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${onsenUrls.length} Onsen URLs.`);

  // 34. Hanami Manners & Hacks URLs
  console.log('📖 Scanning src/data/seo_vocab_hanami.js for Hanami...');
  const hanamiUrls = [];
  const uniqueHanamiKeys = Object.keys(SEO_VOCAB_HANAMI);
  uniqueHanamiKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    hanamiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/festivals/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    hanamiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/festivals/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${hanamiUrls.length} Hanami URLs.`);

  // 35. Emergency & Disaster Survival URLs
  console.log('📖 Scanning src/data/seo_vocab_emergency.js for Emergency...');
  const emergencyUrls = [];
  const uniqueEmergencyKeys = Object.keys(SEO_VOCAB_EMERGENCY);
  uniqueEmergencyKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    emergencyUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/medical/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    emergencyUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/medical/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${emergencyUrls.length} Emergency URLs.`);

  // 36. Ramen & Noodle Dining Etiquette URLs
  console.log('📖 Scanning src/data/seo_vocab_ramen.js for Ramen...');
  const ramenUrls = [];
  const uniqueRamenKeys = Object.keys(SEO_VOCAB_RAMEN);
  uniqueRamenKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    ramenUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/dining/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    ramenUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/dining/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${ramenUrls.length} Ramen URLs.`);

  // 37. Silent Taxi & Transit Rules URLs
  console.log('📖 Scanning src/data/seo_vocab_taxi.js for Taxi...');
  const taxiUrls = [];
  const uniqueTaxiKeys = Object.keys(SEO_VOCAB_TAXI);
  uniqueTaxiKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    taxiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/transit/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    taxiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/transit/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${taxiUrls.length} Taxi URLs.`);

  // 38. Izakaya & Drinking Manners URLs
  console.log('📖 Scanning src/data/seo_vocab_izakaya.js for Izakaya...');
  const izakayaUrls = [];
  const uniqueIzakayaKeys = Object.keys(SEO_VOCAB_IZAKAYA);
  uniqueIzakayaKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    izakayaUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/dining/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    izakayaUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/dining/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${izakayaUrls.length} Izakaya URLs.`);

  // 39. Tea Ceremony & Matcha Cafe Etiquette URLs
  console.log('📖 Scanning src/data/seo_vocab_tea.js for Tea Ceremony...');
  const teaUrls = [];
  const uniqueTeaKeys = Object.keys(SEO_VOCAB_TEA);
  uniqueTeaKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    teaUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/dining/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    teaUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/dining/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${teaUrls.length} Tea URLs.`);

  // 40. Depachika & Supermarket Hacks URLs
  console.log('📖 Scanning src/data/seo_vocab_depachika.js for Depachika...');
  const depachikaUrls = [];
  const uniqueDepachikaKeys = Object.keys(SEO_VOCAB_DEPACHIKA);
  uniqueDepachikaKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    depachikaUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/shopping/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    depachikaUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/shopping/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${depachikaUrls.length} Depachika URLs.`);

  // 41. Capsule & Love Hotel Stay Etiquette URLs
  console.log('📖 Scanning src/data/seo_vocab_unique_hotel.js for Unique Hotel...');
  const uniqueHotelUrls = [];
  const uniqueUniqueHotelKeys = Object.keys(SEO_VOCAB_UNIQUE_HOTEL);
  uniqueUniqueHotelKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    uniqueHotelUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/hotel/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    uniqueHotelUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/hotel/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${uniqueHotelUrls.length} Unique Hotel URLs.`);

  // 42. Pachinko & Game Centers URLs
  console.log('📖 Scanning src/data/seo_vocab_pachinko.js for Pachinko...');
  const pachinkoUrls = [];
  const uniquePachinkoKeys = Object.keys(SEO_VOCAB_PACHINKO);
  uniquePachinkoKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    pachinkoUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/culture/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    pachinkoUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/culture/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${pachinkoUrls.length} Pachinko URLs.`);

  // 43. Theme Park Hacks & Etiquette URLs
  console.log('📖 Scanning src/data/seo_vocab_themepark.js for Theme Park...');
  const themeparkUrls = [];
  const uniqueThemeparkKeys = Object.keys(SEO_VOCAB_THEMEPARK);
  uniqueThemeparkKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    themeparkUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/travel/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    themeparkUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/travel/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${themeparkUrls.length} Theme Park URLs.`);

  // 44. Net Cafe & Nomad Living Hacks URLs
  console.log('📖 Scanning src/data/seo_vocab_nomad.js for Nomad...');
  const nomadUrls = [];
  const uniqueNomadKeys = Object.keys(SEO_VOCAB_NOMAD);
  uniqueNomadKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    nomadUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/hotel/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    nomadUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/hotel/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${nomadUrls.length} Nomad URLs.`);

  // 45. Drugstore & Cosmetics Hacks URLs
  console.log('📖 Scanning src/data/seo_vocab_drugstore.js for Drugstore...');
  const drugstoreUrls = [];
  const uniqueDrugstoreKeys = Object.keys(SEO_VOCAB_DRUGSTORE);
  uniqueDrugstoreKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    drugstoreUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/shopping/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    drugstoreUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/shopping/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${drugstoreUrls.length} Drugstore URLs.`);

  // 46. Shrine, Amulet & Goshuin Manners URLs
  console.log('📖 Scanning src/data/seo_vocab_goshuin.js for Goshuin...');
  const goshuinUrls = [];
  const uniqueGoshuinKeys = Object.keys(SEO_VOCAB_GOSHUIN);
  uniqueGoshuinKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    goshuinUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/shrine/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    goshuinUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/shrine/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${goshuinUrls.length} Goshuin URLs.`);

  // 47. Convenience Store Hot Snacks & Eat-in URLs
  console.log('📖 Scanning src/data/seo_vocab_hotsnack.js for Hot Snacking...');
  const hotsnackUrls = [];
  const uniqueHotsnackKeys = Object.keys(SEO_VOCAB_HOTSNACK);
  uniqueHotsnackKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    hotsnackUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/convenience/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    hotsnackUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/convenience/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${hotsnackUrls.length} Hot Snacking URLs.`);

  // 48. Premium Sushi Dining Etiquette URLs
  console.log('📖 Scanning src/data/seo_vocab_sushi.js for Sushi...');
  const sushiUrls = [];
  const uniqueSushiKeys = Object.keys(SEO_VOCAB_SUSHI);
  uniqueSushiKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    sushiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/dining/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    sushiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/dining/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${sushiUrls.length} Sushi URLs.`);

  // 49. Famous Castles & Historic Ruins Etiquette URLs
  console.log('📖 Scanning src/data/seo_vocab_castle.js for Castles...');
  const castleUrls = [];
  const uniqueCastleKeys = Object.keys(SEO_VOCAB_CASTLE);
  uniqueCastleKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    castleUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/culture/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    castleUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/culture/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${castleUrls.length} Castles URLs.`);

  // 50. Cashless Payments & Coin Etiquette URLs
  console.log('📖 Scanning src/data/seo_vocab_cashless.js for Cashless...');
  const cashlessUrls = [];
  const uniqueCashlessKeys = Object.keys(SEO_VOCAB_CASHLESS);
  uniqueCashlessKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    cashlessUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/shopping/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    cashlessUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/shopping/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${cashlessUrls.length} Cashless URLs.`);

  // 51. Traditional Green Tea & Matcha Hacks URLs
  console.log('📖 Scanning src/data/seo_vocab_greentea.js for Greentea...');
  const greenteaUrls = [];
  const uniqueGreenteaKeys = Object.keys(SEO_VOCAB_GREENTEA);
  uniqueGreenteaKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    greenteaUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/dining/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    greenteaUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/dining/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${greenteaUrls.length} Greentea URLs.`);

  // 52. Japanese Gardens & Bonsai Quiet Etiquette URLs
  console.log('📖 Scanning src/data/seo_vocab_garden.js for Garden...');
  const gardenUrls = [];
  const uniqueGardenKeys = Object.keys(SEO_VOCAB_GARDEN);
  uniqueGardenKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    gardenUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/culture/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    gardenUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/culture/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${gardenUrls.length} Garden URLs.`);

  // 53. Shinkansen Bullet Train Smart Travel Hacks URLs
  console.log('📖 Scanning src/data/seo_vocab_shinkansen.js for Shinkansen...');
  const shinkansenUrls = [];
  const uniqueShinkansenKeys = Object.keys(SEO_VOCAB_SHINKANSEN);
  uniqueShinkansenKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    shinkansenUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/transit/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    shinkansenUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/transit/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${shinkansenUrls.length} Shinkansen URLs.`);

  // 54. Shogi Traditional Board Game & Strategy URLs
  console.log('📖 Scanning src/data/seo_vocab_shogi.js for Shogi...');
  const shogiUrls = [];
  const uniqueShogiKeys = Object.keys(SEO_VOCAB_SHOGI);
  uniqueShogiKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    shogiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/shogi/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    shogiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/shogi/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${shogiUrls.length} Shogi URLs.`);

  // 55. Samurai History & Etiquette URLs
  console.log('📖 Scanning src/data/seo_vocab_samurai.js for Samurai...');
  const samuraiUrls = [];
  const uniqueSamuraiKeys = Object.keys(SEO_VOCAB_SAMURAI);
  uniqueSamuraiKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    samuraiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/samurai/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    samuraiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/samurai/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${samuraiUrls.length} Samurai URLs.`);

  // 56. Sumo Culture & Shinto Rules URLs
  console.log('📖 Scanning src/data/seo_vocab_sumo.js for Sumo...');
  const sumoUrls = [];
  const uniqueSumoKeys = Object.keys(SEO_VOCAB_SUMO);
  uniqueSumoKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    sumoUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/sumo/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    sumoUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/sumo/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${sumoUrls.length} Sumo URLs.`);

  // 57. Geisha Culture & History URLs
  console.log('📖 Scanning src/data/seo_vocab_geisha.js for Geisha...');
  const geishaUrls = [];
  const uniqueGeishaKeys = Object.keys(SEO_VOCAB_GEISHA);
  uniqueGeishaKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    geishaUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/geisha/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    geishaUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/geisha/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${geishaUrls.length} Geisha URLs.`);

  // 58. Kabuki Theater & Performance URLs
  console.log('📖 Scanning src/data/seo_vocab_kabuki.js for Kabuki...');
  const kabukiUrls = [];
  const uniqueKabukiKeys = Object.keys(SEO_VOCAB_KABUKI);
  uniqueKabukiKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    kabukiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/kabuki/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    kabukiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/kabuki/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${kabukiUrls.length} Kabuki URLs.`);

  // 59. Zen Buddhism & Gardens URLs
  console.log('📖 Scanning src/data/seo_vocab_zen.js for Zen...');
  const zenUrls = [];
  const uniqueZenKeys = Object.keys(SEO_VOCAB_ZEN);
  uniqueZenKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    zenUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/zen/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    zenUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/zen/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${zenUrls.length} Zen URLs.`);

  // 60. Kimono & Traditional Clothing URLs
  console.log('📖 Scanning src/data/seo_vocab_kimono.js for Kimono...');
  const kimonoUrls = [];
  const uniqueKimonoKeys = Object.keys(SEO_VOCAB_KIMONO);
  uniqueKimonoKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    kimonoUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/kimono/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    kimonoUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/kimono/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${kimonoUrls.length} Kimono URLs.`);

  // 61. Rakugo Traditional Comedy URLs
  console.log('📖 Scanning src/data/seo_vocab_rakugo.js for Rakugo...');
  const rakugoUrls = [];
  const uniqueRakugoKeys = Object.keys(SEO_VOCAB_RAKUGO);
  uniqueRakugoKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    rakugoUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/rakugo/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    rakugoUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/rakugo/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${rakugoUrls.length} Rakugo URLs.`);

  // 62. Sake Culture URLs
  console.log('📖 Scanning src/data/seo_vocab_sake.js for Sake...');
  const sakeUrls = [];
  const uniqueSakeKeys = Object.keys(SEO_VOCAB_SAKE);
  uniqueSakeKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    sakeUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/sake/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    sakeUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/sake/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${sakeUrls.length} Sake URLs.`);

  // 63. Wagashi Sweets URLs
  console.log('📖 Scanning src/data/seo_vocab_wagashi.js for Wagashi...');
  const wagashiUrls = [];
  const uniqueWagashiKeys = Object.keys(SEO_VOCAB_WAGASHI);
  uniqueWagashiKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    wagashiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/wagashi/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    wagashiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/wagashi/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${wagashiUrls.length} Wagashi URLs.`);

  // 64. Bento URLs
  console.log('📖 Scanning src/data/seo_vocab_bento.js for Bento...');
  const bentoUrls = [];
  const uniqueBentoKeys = Object.keys(SEO_VOCAB_BENTO);
  uniqueBentoKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    bentoUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/bento/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    bentoUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/bento/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${bentoUrls.length} Bento URLs.`);

  // 65. Crafts URLs
  console.log('📖 Scanning src/data/seo_vocab_crafts.js for Crafts...');
  const craftsUrls = [];
  const uniqueCraftsKeys = Object.keys(SEO_VOCAB_CRAFTS);
  uniqueCraftsKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    craftsUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/crafts/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    craftsUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/crafts/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${craftsUrls.length} Crafts URLs.`);

  // 66. Mt. Fuji URLs
  console.log('📖 Scanning src/data/seo_vocab_mtfuji.js for Mt. Fuji...');
  const mtfujiUrls = [];
  const uniqueMtfujiKeys = Object.keys(SEO_VOCAB_MTFUJI);
  uniqueMtfujiKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    mtfujiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/mtfuji/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    mtfujiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/mtfuji/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${mtfujiUrls.length} Mt. Fuji URLs.`);

  // 67. Chopsticks Etiquette URLs
  console.log('📖 Scanning src/data/seo_vocab_hashi.js for Chopsticks...');
  const hashiUrls = [];
  const uniqueHashiKeys = Object.keys(SEO_VOCAB_HASHI);
  uniqueHashiKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    hashiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/hashi/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    hashiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/hashi/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${hashiUrls.length} Chopsticks URLs.`);

  // 68. Bonsai URLs
  console.log('📖 Scanning src/data/seo_vocab_bonsai.js for Bonsai...');
  const bonsaiUrls = [];
  const uniqueBonsaiKeys = Object.keys(SEO_VOCAB_BONSAI);
  uniqueBonsaiKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    bonsaiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/bonsai/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    bonsaiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/bonsai/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${bonsaiUrls.length} Bonsai URLs.`);

  // 69. Origami URLs
  console.log('📖 Scanning src/data/seo_vocab_origami.js for Origami...');
  const origamiUrls = [];
  const uniqueOrigamiKeys = Object.keys(SEO_VOCAB_ORIGAMI);
  uniqueOrigamiKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    origamiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/origami/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    origamiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/origami/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${origamiUrls.length} Origami URLs.`);

  // 70. Shodo URLs
  console.log('📖 Scanning src/data/seo_vocab_shodo.js for Shodo...');
  const shodoUrls = [];
  const uniqueShodoKeys = Object.keys(SEO_VOCAB_SHODO);
  uniqueShodoKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    shodoUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/shodo/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    shodoUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/shodo/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${shodoUrls.length} Shodo URLs.`);

  // 71. Ukiyo-e URLs
  console.log('📖 Scanning src/data/seo_vocab_ukiyoe.js for Ukiyo-e...');
  const ukiyoeUrls = [];
  const uniqueUkiyoeKeys = Object.keys(SEO_VOCAB_UKIYOE);
  uniqueUkiyoeKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    ukiyoeUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/ukiyoe/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    ukiyoeUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/ukiyoe/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${ukiyoeUrls.length} Ukiyo-e URLs.`);

  // 72. Ninja URLs
  console.log('📖 Scanning src/data/seo_vocab_ninja.js for Ninja...');
  const ninjaUrls = [];
  const uniqueNinjaKeys = Object.keys(SEO_VOCAB_NINJA);
  uniqueNinjaKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    ninjaUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/ninja/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    ninjaUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/ninja/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${ninjaUrls.length} Ninja URLs.`);

  // 73. Temple URLs
  console.log('📖 Scanning src/data/seo_vocab_temple.js for Temple...');
  const templeUrls = [];
  const uniqueTempleKeys = Object.keys(SEO_VOCAB_TEMPLE);
  uniqueTempleKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    templeUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/temple/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    templeUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/temple/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${templeUrls.length} Temple URLs.`);

  // 74. Kaiseki URLs
  console.log('📖 Scanning src/data/seo_vocab_kaiseki.js for Kaiseki...');
  const kaisekiUrls = [];
  const uniqueKaisekiKeys = Object.keys(SEO_VOCAB_KAISEKI);
  uniqueKaisekiKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    kaisekiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/kaiseki/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    kaisekiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/kaiseki/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${kaisekiUrls.length} Kaiseki URLs.`);

  // 75. Karesansui URLs
  console.log('📖 Scanning src/data/seo_vocab_karesansui.js for Karesansui...');
  const karesansuiUrls = [];
  const uniqueKaresansuiKeys = Object.keys(SEO_VOCAB_KARESANSUI);
  uniqueKaresansuiKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    karesansuiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/karesansui/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    karesansuiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/karesansui/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${karesansuiUrls.length} Karesansui URLs.`);

  // 76. Katana URLs
  console.log('📖 Scanning src/data/seo_vocab_katana.js for Katana...');
  const katanaUrls = [];
  const uniqueKatanaKeys = Object.keys(SEO_VOCAB_KATANA);
  uniqueKatanaKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    katanaUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/katana/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    katanaUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/katana/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${katanaUrls.length} Katana URLs.`);

  // 77. Shrine Etiquette URLs
  console.log('📖 Scanning src/data/seo_vocab_shrine_etiquette.js for Shrine Etiquette...');
  const shrineEtiquetteUrls = [];
  const uniqueShrineEtiquetteKeys = Object.keys(SEO_VOCAB_SHRINE_ETIQUETTE);
  uniqueShrineEtiquetteKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    shrineEtiquetteUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/shrine_etiquette/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    shrineEtiquetteUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/shrine_etiquette/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${shrineEtiquetteUrls.length} Shrine Etiquette URLs.`);

  // 78. Otoshi URLs
  console.log('📖 Scanning src/data/seo_vocab_otoshi.js for Otoshi...');
  const otoshiUrls = [];
  const uniqueOtoshiKeys = Object.keys(SEO_VOCAB_OTOSHI);
  uniqueOtoshiKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    otoshiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/otoshi/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    otoshiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/otoshi/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${otoshiUrls.length} Otoshi URLs.`);

  // 79. Matcha URLs
  console.log('📖 Scanning src/data/seo_vocab_matcha.js for Matcha...');
  const matchaUrls = [];
  const uniqueMatchaKeys = Object.keys(SEO_VOCAB_MATCHA);
  uniqueMatchaKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    matchaUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/matcha/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    matchaUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/matcha/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${matchaUrls.length} Matcha URLs.`);

  // 80. Takoyaki URLs
  console.log('📖 Scanning src/data/seo_vocab_takoyaki.js for Takoyaki...');
  const takoyakiUrls = [];
  const uniqueTakoyakiKeys = Object.keys(SEO_VOCAB_TAKOYAKI);
  uniqueTakoyakiKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    takoyakiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/takoyaki/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    takoyakiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/takoyaki/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${takoyakiUrls.length} Takoyaki URLs.`);

  // 81. Okonomiyaki URLs
  console.log('📖 Scanning src/data/seo_vocab_okonomiyaki.js for Okonomiyaki...');
  const okonomiyakiUrls = [];
  const uniqueOkonomiyakiKeys = Object.keys(SEO_VOCAB_OKONOMIYAKI);
  uniqueOkonomiyakiKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    okonomiyakiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/okonomiyaki/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    okonomiyakiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/okonomiyaki/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${okonomiyakiUrls.length} Okonomiyaki URLs.`);

  // 82. Vending Machine URLs
  console.log('📖 Scanning src/data/seo_vocab_vending_machine.js for Vending Machine...');
  const vendingMachineUrls = [];
  const uniqueVendingMachineKeys = Object.keys(SEO_VOCAB_VENDING_MACHINE);
  uniqueVendingMachineKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    vendingMachineUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/vending_machine/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    vendingMachineUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/vending_machine/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${vendingMachineUrls.length} Vending Machine URLs.`);

  // 83. Yakitori URLs
  console.log('📖 Scanning src/data/seo_vocab_yakitori.js for Yakitori...');
  const yakitoriUrls = [];
  const uniqueYakitoriKeys = Object.keys(SEO_VOCAB_YAKITORI);
  uniqueYakitoriKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    yakitoriUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/yakitori/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    yakitoriUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/yakitori/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${yakitoriUrls.length} Yakitori URLs.`);

  // 84. Sento URLs
  console.log('📖 Scanning src/data/seo_vocab_sento.js for Sento...');
  const sentoUrls = [];
  const uniqueSentoKeys = Object.keys(SEO_VOCAB_SENTO);
  uniqueSentoKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    sentoUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/sento/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    sentoUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/sento/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${sentoUrls.length} Sento URLs.`);

  // 85. Mikoshi URLs
  console.log('📖 Scanning src/data/seo_vocab_mikoshi.js for Mikoshi...');
  const mikoshiUrls = [];
  const uniqueMikoshiKeys = Object.keys(SEO_VOCAB_MIKOSHI);
  uniqueMikoshiKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    mikoshiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/mikoshi/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    mikoshiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/mikoshi/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${mikoshiUrls.length} Mikoshi URLs.`);

  // 86. Stationery URLs
  console.log('📖 Scanning src/data/seo_vocab_stationery.js for Stationery...');
  const stationeryUrls = [];
  const uniqueStationeryKeys = Object.keys(SEO_VOCAB_STATIONERY);
  uniqueStationeryKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    stationeryUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/stationery/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    stationeryUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/stationery/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${stationeryUrls.length} Stationery URLs.`);

  // 87. Dagashi URLs
  console.log('📖 Scanning src/data/seo_vocab_dagashi.js for Dagashi...');
  const dagashiUrls = [];
  const uniqueDagashiKeys = Object.keys(SEO_VOCAB_DAGASHI);
  uniqueDagashiKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    dagashiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/dagashi/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    dagashiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/dagashi/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${dagashiUrls.length} Dagashi URLs.`);

  // 88. Curry URLs
  console.log('📖 Scanning src/data/seo_vocab_curry.js for Curry...');
  const curryUrls = [];
  const uniqueCurryKeys = Object.keys(SEO_VOCAB_CURRY);
  uniqueCurryKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    curryUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/curry/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    curryUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/curry/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${curryUrls.length} Curry URLs.`);

  // 89. Tempura URLs
  console.log('📖 Scanning src/data/seo_vocab_tempura.js for Tempura...');
  const tempuraUrls = [];
  const uniqueTempuraKeys = Object.keys(SEO_VOCAB_TEMPURA);
  uniqueTempuraKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    tempuraUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/tempura/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    tempuraUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/tempura/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${tempuraUrls.length} Tempura URLs.`);

  // 90. Wagyu URLs
  console.log('📖 Scanning src/data/seo_vocab_wagyu.js for Wagyu...');
  const wagyuUrls = [];
  const uniqueWagyuKeys = Object.keys(SEO_VOCAB_WAGYU);
  uniqueWagyuKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    wagyuUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/wagyu/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    wagyuUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/wagyu/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${wagyuUrls.length} Wagyu URLs.`);

  // 91. Tatami URLs
  console.log('📖 Scanning src/data/seo_vocab_tatami.js for Tatami...');
  const tatamiUrls = [];
  const uniqueTatamiKeys = Object.keys(SEO_VOCAB_TATAMI);
  uniqueTatamiKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    tatamiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/tatami/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    tatamiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/tatami/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${tatamiUrls.length} Tatami URLs.`);

  // 92. Udon URLs
  console.log('📖 Scanning src/data/seo_vocab_udon.js for Udon...');
  const udonUrls = [];
  const uniqueUdonKeys = Object.keys(SEO_VOCAB_UDON);
  uniqueUdonKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    udonUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/udon/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    udonUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/udon/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${udonUrls.length} Udon URLs.`);

  console.log('📖 Scanning src/data/seo_vocab_ekiben.js for Ekiben...');
  const ekibenUrls = [];
  const uniqueEkibenKeys = Object.keys(SEO_VOCAB_EKIBEN);
  uniqueEkibenKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    ekibenUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/ekiben/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    ekibenUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/ekiben/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${ekibenUrls.length} Ekiben URLs.`);

  console.log('📖 Scanning src/data/seo_vocab_kendama.js for Kendama...');
  const kendamaUrls = [];
  const uniqueKendamaKeys = Object.keys(SEO_VOCAB_KENDAMA);
  uniqueKendamaKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    kendamaUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/kendama/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    kendamaUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/kendama/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${kendamaUrls.length} Kendama URLs.`);

  console.log('📖 Scanning src/data/seo_vocab_matcha_cafe.js for Matcha Cafe...');
  const matchaCafeUrls = [];
  const uniqueMatchaCafeKeys = Object.keys(SEO_VOCAB_MATCHA_CAFE);
  uniqueMatchaCafeKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    matchaCafeUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/matcha_cafe/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    matchaCafeUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/matcha_cafe/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${matchaCafeUrls.length} Matcha Cafe URLs.`);

  console.log('📖 Scanning src/data/seo_vocab_sampuru.js for Sampuru...');
  const sampuruUrls = [];
  const uniqueSampuruKeys = Object.keys(SEO_VOCAB_SAMPURU);
  uniqueSampuruKeys.forEach(key => {
    const encKey = encodeURIComponent(key);
    sampuruUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/sampuru/${encKey}`, changefreq: 'weekly', priority: '0.8' });
    sampuruUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/sampuru/${encKey}-en`, changefreq: 'weekly', priority: '0.8' });
  });
  console.log(`Generated ${sampuruUrls.length} Sampuru URLs.`);

  console.log('📖 Scanning public/guide/cefr/vocab/ directory for CEFR Vocabulary...');
  const cefrUrls = [];
  const cefrDir = path.join(PUBLIC_DIR, 'guide/cefr/vocab');
  if (fs.existsSync(cefrDir)) {
    const files = fs.readdirSync(cefrDir);
    files.forEach(file => {
      if (file.endsWith('.html')) {
        const slug = file.replace('.html', '');
        cefrUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/cefr/vocab/${slug}`, changefreq: 'weekly', priority: '0.8' });
      }
    });
  }

  console.log('📖 Scanning public/guide/comparison/ directory for Comparative Vocabulary...');
  const comparisonUrls = [];
  const comparisonDir = path.join(PUBLIC_DIR, 'guide/comparison');
  if (fs.existsSync(comparisonDir)) {
    const files = fs.readdirSync(comparisonDir);
    files.forEach(file => {
      if (file.endsWith('.html')) {
        const slug = file.replace('.html', '');
        comparisonUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/comparison/${slug}`, changefreq: 'weekly', priority: '0.8' });
      }
    });
  }

  console.log('📖 Scanning public/guide/english-to-japanese/ directory for Reverse Vocabulary...');
  const reverseUrls = [];
  const reverseDir = path.join(PUBLIC_DIR, 'guide/english-to-japanese');
  if (fs.existsSync(reverseDir)) {
    const files = fs.readdirSync(reverseDir);
    files.forEach(file => {
      if (file.endsWith('.html')) {
        const slug = file.replace('.html', '');
        reverseUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/english-to-japanese/${slug}`, changefreq: 'weekly', priority: '0.8' });
      }
    });
  }

  // 📖 Dynamic recursive scanning for 5 global multilingual directories (es, zh-tw, zh-cn, ko, fr)
  console.log('📖 Scanning 5 global multilingual subdirectories for scaled SEO expansion...');
  const languages = ['es', 'zh-tw', 'zh-cn', 'ko', 'fr'];
  
  languages.forEach(lang => {
    // 1. Comparison
    const langCompDir = path.join(PUBLIC_DIR, `guide/${lang}/comparison`);
    if (fs.existsSync(langCompDir)) {
      const files = fs.readdirSync(langCompDir);
      files.forEach(file => {
        if (file.endsWith('.html')) {
          const slug = file.replace('.html', '');
          comparisonUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/${lang}/comparison/${slug}`, changefreq: 'weekly', priority: '0.8' });
        }
      });
    }

    // 2. Reverse Vocabulary
    const langRevDir = path.join(PUBLIC_DIR, `guide/${lang}/english-to-japanese`);
    if (fs.existsSync(langRevDir)) {
      const files = fs.readdirSync(langRevDir);
      files.forEach(file => {
        if (file.endsWith('.html')) {
          const slug = file.replace('.html', '');
          reverseUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/${lang}/english-to-japanese/${slug}`, changefreq: 'weekly', priority: '0.8' });
        }
      });
    }

    // 3. CEFR
    const langCefrDir = path.join(PUBLIC_DIR, `guide/${lang}/cefr/vocab`);
    if (fs.existsSync(langCefrDir)) {
      const files = fs.readdirSync(langCefrDir);
      files.forEach(file => {
        if (file.endsWith('.html')) {
          const slug = file.replace('.html', '');
          cefrUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/${lang}/cefr/vocab/${slug}`, changefreq: 'weekly', priority: '0.8' });
        }
      });
    }
  });

  console.log(` -> Aggregated total CEFR URLs count: ${cefrUrls.length}`);
  console.log(` -> Aggregated total Comparative URLs count: ${comparisonUrls.length}`);
  console.log(` -> Aggregated total Reverse Vocabulary URLs count: ${reverseUrls.length}`);

  console.log('📖 Scanning public/guide/wasei-eigo/ directory for Wasei-Eigo...');
  const waseiUrls = [];
  const waseiDir = path.join(PUBLIC_DIR, 'guide/wasei-eigo');
  if (fs.existsSync(waseiDir)) {
    const files = fs.readdirSync(waseiDir);
    files.forEach(file => {
      if (file.endsWith('.html')) {
        const slug = file.replace('.html', '');
        waseiUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/wasei-eigo/${slug}`, changefreq: 'weekly', priority: '0.8' });
      }
    });
  }

  console.log('📖 Scanning public/guide/idiom-to-japanese/ directory for American Idioms...');
  const AmericanIdiomUrls = [];
  const idiomDir = path.join(PUBLIC_DIR, 'guide/idiom-to-japanese');
  if (fs.existsSync(idiomDir)) {
    const files = fs.readdirSync(idiomDir);
    files.forEach(file => {
      if (file.endsWith('.html')) {
        const slug = file.replace('.html', '');
        AmericanIdiomUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/idiom-to-japanese/${slug}`, changefreq: 'weekly', priority: '0.8' });
      }
    });
  }

  console.log('📖 Scanning public/guide/native-pitfalls/ directory for Native Pitfalls...');
  const pitfallUrls = [];
  const pitfallDir = path.join(PUBLIC_DIR, 'guide/native-pitfalls');
  if (fs.existsSync(pitfallDir)) {
    const files = fs.readdirSync(pitfallDir);
    files.forEach(file => {
      if (file.endsWith('.html')) {
        const slug = file.replace('.html', '');
        pitfallUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/native-pitfalls/${slug}`, changefreq: 'weekly', priority: '0.8' });
      }
    });
  }

  console.log('📖 Scanning public/guide/american-nuances/ directory for American Learner Nuances...');
  const nuanceUrls = [];
  const nuanceDir = path.join(PUBLIC_DIR, 'guide/american-nuances');
  if (fs.existsSync(nuanceDir)) {
    const files = fs.readdirSync(nuanceDir);
    files.forEach(file => {
      if (file.endsWith('.html')) {
        const slug = file.replace('.html', '');
        nuanceUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/american-nuances/${slug}`, changefreq: 'weekly', priority: '0.8' });
      }
    });
  }

  console.log('📖 Scanning public/guide/american-comparison/ directory for American Learner Comparisons...');
  const nuanceComparisonUrls = [];
  const nuanceCompDir = path.join(PUBLIC_DIR, 'guide/american-comparison');
  if (fs.existsSync(nuanceCompDir)) {
    const files = fs.readdirSync(nuanceCompDir);
    files.forEach(file => {
      if (file.endsWith('.html')) {
        const slug = file.replace('.html', '');
        nuanceComparisonUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/american-comparison/${slug}`, changefreq: 'weekly', priority: '0.8' });
      }
    });
  }

  console.log('📖 Scanning public/guide/american-triple/ directory for American Learner Triples...');
  const nuanceTripleUrls = [];
  const nuanceTripleDir = path.join(PUBLIC_DIR, 'guide/american-triple');
  if (fs.existsSync(nuanceTripleDir)) {
    const files = fs.readdirSync(nuanceTripleDir);
    files.forEach(file => {
      if (file.endsWith('.html')) {
        const slug = file.replace('.html', '');
        nuanceTripleUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/american-triple/${slug}`, changefreq: 'weekly', priority: '0.8' });
      }
    });
  }

  console.log('📖 Scanning public/guide/american-katakana/ directory for American Katakana...');
  const americanKatakanaUrls = [];
  const americanKatakanaDir = path.join(PUBLIC_DIR, 'guide/american-katakana');
  if (fs.existsSync(americanKatakanaDir)) {
    const files = fs.readdirSync(americanKatakanaDir);
    files.forEach(file => {
      if (file.endsWith('.html')) {
        const slug = file.replace('.html', '');
        americanKatakanaUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/american-katakana/${slug}`, changefreq: 'weekly', priority: '0.8' });
      }
    });
  }

  console.log('📖 Scanning public/guide/american-onomato/ directory for American Onomato...');
  const americanOnomatoUrls = [];
  const americanOnomatoDir = path.join(PUBLIC_DIR, 'guide/american-onomato');
  if (fs.existsSync(americanOnomatoDir)) {
    const files = fs.readdirSync(americanOnomatoDir);
    files.forEach(file => {
      if (file.endsWith('.html')) {
        const slug = file.replace('.html', '');
        americanOnomatoUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/american-onomato/${slug}`, changefreq: 'weekly', priority: '0.8' });
      }
    });
  }

  console.log('📖 Scanning public/guide/american-quad-quint/ directory for American Quad/Quint...');
  const americanQuadQuintUrls = [];
  const americanQuadQuintDir = path.join(PUBLIC_DIR, 'guide/american-quad-quint');
  if (fs.existsSync(americanQuadQuintDir)) {
    const files = fs.readdirSync(americanQuadQuintDir);
    files.forEach(file => {
      if (file.endsWith('.html')) {
        const slug = file.replace('.html', '');
        americanQuadQuintUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/american-quad-quint/${slug}`, changefreq: 'weekly', priority: '0.8' });
      }
    });
  }

  console.log('📖 Scanning public/guide/american-kanji-homophones/ directory for American Kanji Homophones...');
  const americanKanjiHomophonesUrls = [];
  const americanKanjiHomophonesDir = path.join(PUBLIC_DIR, 'guide/american-kanji-homophones');
  if (fs.existsSync(americanKanjiHomophonesDir)) {
    const files = fs.readdirSync(americanKanjiHomophonesDir);
    files.forEach(file => {
      if (file.endsWith('.html')) {
        const slug = file.replace('.html', '');
        americanKanjiHomophonesUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/american-kanji-homophones/${slug}`, changefreq: 'weekly', priority: '0.8' });
      }
    });
  }

  console.log('📖 Scanning public/guide/american-grammar-vs/ directory for American Grammar VS...');
  const americanGrammarVsUrls = [];
  const americanGrammarVsDir = path.join(PUBLIC_DIR, 'guide/american-grammar-vs');
  if (fs.existsSync(americanGrammarVsDir)) {
    const files = fs.readdirSync(americanGrammarVsDir);
    files.forEach(file => {
      if (file.endsWith('.html')) {
        const slug = file.replace('.html', '');
        americanGrammarVsUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/american-grammar-vs/${slug}`, changefreq: 'weekly', priority: '0.8' });
      }
    });
  }

  console.log('📖 Scanning public/guide/american-keigo-transform/ directory for American Keigo Transform...');
  const americanKeigoTransformUrls = [];
  const americanKeigoTransformDir = path.join(PUBLIC_DIR, 'guide/american-keigo-transform');
  if (fs.existsSync(americanKeigoTransformDir)) {
    const files = fs.readdirSync(americanKeigoTransformDir);
    files.forEach(file => {
      if (file.endsWith('.html')) {
        const slug = file.replace('.html', '');
        americanKeigoTransformUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/american-keigo-transform/${slug}`, changefreq: 'weekly', priority: '0.8' });
      }
    });
  }

  console.log('📖 Scanning public/guide/british-slang/ directory for British Slang...');
  const britishSlangUrls = [];
  const britishSlangDir = path.join(PUBLIC_DIR, 'guide/british-slang');
  if (fs.existsSync(britishSlangDir)) {
    const files = fs.readdirSync(britishSlangDir);
    files.forEach(file => {
      if (file.endsWith('.html')) {
        const slug = file.replace('.html', '');
        britishSlangUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/british-slang/${slug}`, changefreq: 'weekly', priority: '0.8' });
      }
    });
  }

  console.log('📖 Scanning public/guide/british-vs-american/ directory for British vs American...');
  const britishVsAmericanUrls = [];
  const britishVsAmericanDir = path.join(PUBLIC_DIR, 'guide/british-vs-american');
  if (fs.existsSync(britishVsAmericanDir)) {
    const files = fs.readdirSync(britishVsAmericanDir);
    files.forEach(file => {
      if (file.endsWith('.html')) {
        const slug = file.replace('.html', '');
        britishVsAmericanUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/british-vs-american/${slug}`, changefreq: 'weekly', priority: '0.8' });
      }
    });
  }

  console.log('📖 Scanning public/guide/british-culture/ directory for British Culture...');
  const britishCultureUrls = [];
  const britishCultureDir = path.join(PUBLIC_DIR, 'guide/british-culture');
  if (fs.existsSync(britishCultureDir)) {
    const files = fs.readdirSync(britishCultureDir);
    files.forEach(file => {
      if (file.endsWith('.html')) {
        const slug = file.replace('.html', '');
        britishCultureUrls.push({ loc: `${OFFICIAL_DOMAIN}/guide/british-culture/${slug}`, changefreq: 'weekly', priority: '0.8' });
      }
    });
  }

  console.log(` -> Aggregated total Wasei-Eigo URLs count: ${waseiUrls.length}`);
  console.log(` -> Aggregated total American Idioms URLs count: ${AmericanIdiomUrls.length}`);
  console.log(` -> Aggregated total Native Pitfalls URLs count: ${pitfallUrls.length}`);
  console.log(` -> Aggregated total American Learner Nuances URLs count: ${nuanceUrls.length}`);
  console.log(` -> Aggregated total American Learner Comparisons URLs count: ${nuanceComparisonUrls.length}`);
  console.log(` -> Aggregated total American Learner Triples URLs count: ${nuanceTripleUrls.length}`);
  console.log(` -> Aggregated total American Katakana URLs count: ${americanKatakanaUrls.length}`);
  console.log(` -> Aggregated total American Onomato URLs count: ${americanOnomatoUrls.length}`);
  console.log(` -> Aggregated total American Quad/Quint URLs count: ${americanQuadQuintUrls.length}`);
  console.log(` -> Aggregated total American Kanji Homophones URLs count: ${americanKanjiHomophonesUrls.length}`);
  console.log(` -> Aggregated total American Grammar VS URLs count: ${americanGrammarVsUrls.length}`);
  console.log(` -> Aggregated total American Keigo Transform URLs count: ${americanKeigoTransformUrls.length}`);
  console.log(` -> Aggregated total British Slang URLs count: ${britishSlangUrls.length}`);
  console.log(` -> Aggregated total British vs American URLs count: ${britishVsAmericanUrls.length}`);
  console.log(` -> Aggregated total British Culture URLs count: ${britishCultureUrls.length}`);

  // Dynamic Sitemap Partitioning Compiler
  const allCategoriesMap = {
    'main': baseUrls,
    'jlpt': jlptUrls,
    'cefr': cefrUrls,
    'comparison': comparisonUrls,
    'reverse': reverseUrls,
    'wasei-eigo': waseiUrls,
    'idiom-to-japanese': AmericanIdiomUrls,
    'native-pitfalls': pitfallUrls,
    'american-nuances': nuanceUrls,
    'american-comparison': nuanceComparisonUrls,
    'american-triple': nuanceTripleUrls,
    'american-katakana': americanKatakanaUrls,
    'american-onomato': americanOnomatoUrls,
    'american-quad-quint': americanQuadQuintUrls,
    'american-kanji-homophones': americanKanjiHomophonesUrls,
    'american-grammar-vs': americanGrammarVsUrls,
    'american-keigo-transform': americanKeigoTransformUrls,
    'british-slang': britishSlangUrls,
    'british-vs-american': britishVsAmericanUrls,
    'british-culture': britishCultureUrls,
    'eiken': eikenUrls,
    'toeic': toeicUrls,
    'kanji': kanjiUrls,
    'grammar': grammarUrls,
    'quiz': quizUrls,
    'mock': mockUrls,
    'hubs': hubUrls,
    'special': specialUrls,
    'subculture': subcultureUrls,
    'travel': travelUrls,
    'onomato': onomatoUrls,
    'keigo': keigoUrls,
    'slang': slangUrls,
    'culture': cultureUrls,
    'food': foodUrls,
    'otaku': otakuUrls,
    'convenience': convenienceUrls,
    'transit': transitUrls,
    'shopping': shoppingUrls,
    'ryokan': ryokanUrls,
    'anime': animeUrls,
    'medical': medicalUrls,
    'dietary': dietaryUrls,
    'festivals': festivalsUrls,
    'dining': diningUrls,
    'drinks': drinksUrls,
    'gaming': gamingUrls,
    'hotel': hotelUrls,
    'shrine': shrineUrls,
    'train': trainUrls,
    'trash': trashUrls,
    'onsen': onsenUrls,
    'hanami': hanamiUrls,
    'emergency': emergencyUrls,
    'ramen': ramenUrls,
    'taxi': taxiUrls,
    'izakaya': izakayaUrls,
    'tea': teaUrls,
    'depachika': depachikaUrls,
    'unique-hotel': uniqueHotelUrls,
    'pachinko': pachinkoUrls,
    'themepark': themeparkUrls,
    'nomad': nomadUrls,
    'drugstore': drugstoreUrls,
    'goshuin': goshuinUrls,
    'hotsnack': hotsnackUrls,
    'sushi': sushiUrls,
    'castle': castleUrls,
    'cashless': cashlessUrls,
    'greentea': greenteaUrls,
    'garden': gardenUrls,
    'shinkansen': shinkansenUrls,
    'shogi': shogiUrls,
    'samurai': samuraiUrls,
    'sumo': sumoUrls,
    'geisha': geishaUrls,
    'kabuki': kabukiUrls,
    'zen': zenUrls,
    'kimono': kimonoUrls,
    'rakugo': rakugoUrls,
    'sake': sakeUrls,
    'wagashi': wagashiUrls,
    'bento': bentoUrls,
    'crafts': craftsUrls,
    'mtfuji': mtfujiUrls,
    'hashi': hashiUrls,
    'bonsai': bonsaiUrls,
    'origami': origamiUrls,
    'shodo': shodoUrls,
    'ukiyoe': ukiyoeUrls,
    'ninja': ninjaUrls,
    'temple': templeUrls,
    'kaiseki': kaisekiUrls,
    'karesansui': karesansuiUrls,
    'katana': katanaUrls,
    'shrine_etiquette': shrineEtiquetteUrls,
    'otoshi': otoshiUrls,
    'matcha': matchaUrls,
    'takoyaki': takoyakiUrls,
    'okonomiyaki': okonomiyakiUrls,
    'vending_machine': vendingMachineUrls,
    'yakitori': yakitoriUrls,
    'sento': sentoUrls,
    'mikoshi': mikoshiUrls,
    'stationery': stationeryUrls,
    'dagashi': dagashiUrls,
    'curry': curryUrls,
    'tempura': tempuraUrls,
    'tatami': tatamiUrls,
    'udon': udonUrls,
    'ekiben': ekibenUrls,
    'kendama': kendamaUrls,
    'matcha_cafe': matchaCafeUrls,
    'sampuru': sampuruUrls
  };

  const activeSitemapNames = [];
  let calculatedTotalUrls = 0;

  console.log('\nCompiling sitemap XML files with Auto-Partitioning (cap 45,000 URLs)...');
  
  Object.keys(allCategoriesMap).forEach(category => {
    const urls = allCategoriesMap[category];
    if (!urls || urls.length === 0) return;
    
    calculatedTotalUrls += urls.length;

    if (urls.length <= 45000) {
      fs.writeFileSync(path.join(PUBLIC_DIR, `sitemap-${category}.xml`), compileSitemapXml(urls), 'utf8');
      activeSitemapNames.push(category);
      console.log(` - sitemap-${category}.xml (${urls.length} URLs)`);
    } else {
      const partCount = Math.ceil(urls.length / 45000);
      for (let p = 0; p < partCount; p++) {
        const chunk = urls.slice(p * 45000, (p + 1) * 45000);
        const partName = `${category}-${p + 1}`;
        fs.writeFileSync(path.join(PUBLIC_DIR, `sitemap-${partName}.xml`), compileSitemapXml(chunk), 'utf8');
        activeSitemapNames.push(partName);
        console.log(` - sitemap-${partName}.xml (${chunk.length} URLs)`);
      }
    }
  });

  // Write Master Parent Sitemap Index
  const parentIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${activeSitemapNames.map(s => `  <sitemap>
    <loc>${OFFICIAL_DOMAIN}/sitemap-${s}.xml</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>`).join('\n')}
</sitemapindex>`;

  fs.writeFileSync(baseSitemapPath, parentIndexXml, 'utf8');

  console.log('\n🎉 ALL SITEMAPS GENERATION COMPLETE!');
  console.log(`Parent Sitemap Index written successfully to ${baseSitemapPath}`);
  console.log(`Total indexed URLs: ${calculatedTotalUrls} URLs`);
}

run().catch(err => {
  console.error('❌ Critical Error during sitemap generation:', err);
  process.exit(1);
});
