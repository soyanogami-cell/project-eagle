// Comprehensive bug checker for N5 course changes
const fs = require('fs');
const path = require('path');

const issues = [];
const warnings = [];

console.log('=== N5 COMPREHENSIVE BUG CHECK ===\n');

// ============================================================
// 1. Audio file existence check
// ============================================================
console.log('--- 1. Audio File Check ---');
const audioDir = path.join(__dirname, '../frontend/public/assets/audio');
const listeningData = JSON.parse(fs.readFileSync(
  path.join(__dirname, '../frontend/src/data/n5_listening.json'), 'utf-8'
));

let audioOk = 0, audioMissing = 0;
for (const q of listeningData) {
  const audioFile = path.join(audioDir, `${q.id}.mp3`);
  if (fs.existsSync(audioFile)) {
    const stats = fs.statSync(audioFile);
    if (stats.size < 1000) {
      issues.push(`❌ AUDIO ${q.id}: File exists but too small (${stats.size} bytes) — may be corrupted`);
    } else {
      audioOk++;
    }
  } else {
    // Official files may use different naming
    if (q.id.includes('official')) {
      // Check if official files exist with different naming
      const altFile = path.join(audioDir, `${q.id}.mp3`);
      if (!fs.existsSync(altFile)) {
        warnings.push(`⚠️ AUDIO ${q.id}: No audio file found (official question — may use external source)`);
      }
    } else {
      issues.push(`❌ AUDIO ${q.id}: MP3 file missing!`);
      audioMissing++;
    }
  }
}
console.log(`  Audio: ${audioOk} OK, ${audioMissing} missing\n`);

// ============================================================
// 2. Listening data integrity
// ============================================================
console.log('--- 2. Listening Data Integrity ---');
for (const q of listeningData) {
  // Check script speakers have valid voices
  if (q.script) {
    for (const line of q.script) {
      if (!line.speaker) issues.push(`❌ LISTENING ${q.id}: Script line missing speaker`);
      if (!line.text) issues.push(`❌ LISTENING ${q.id}: Script line missing text`);
    }
  }
  // Check answer consistency
  if (q.correctAnswer && q.options) {
    if (!q.options.includes(q.correctAnswer)) {
      issues.push(`❌ LISTENING ${q.id}: correctAnswer "${q.correctAnswer}" not in options ${JSON.stringify(q.options)}`);
    }
  }
  // Check for required fields
  if (!q.question) issues.push(`❌ LISTENING ${q.id}: Missing question text`);
  if (!q.options || q.options.length === 0) issues.push(`❌ LISTENING ${q.id}: Missing options`);
  if (!q.correctAnswer) issues.push(`❌ LISTENING ${q.id}: Missing correctAnswer`);
}
console.log(`  Listening: ${listeningData.length} questions checked\n`);

// ============================================================
// 3. Particles data check
// ============================================================
console.log('--- 3. Particles Data ---');
const pFile = fs.readFileSync(path.join(__dirname, '../frontend/src/data/questions_n5_particles.js'), 'utf-8');

// Check for common JS issues
const pAnswerPattern = /correctAnswer:\s*['"]([^'"]+)['"]/g;
let pMatch;
let pCorrectCount = 0;
while ((pMatch = pAnswerPattern.exec(pFile)) !== null) {
  pCorrectCount++;
  const answer = pMatch[1];
  // Check for suspiciously long answers (probably wrong)
  if (answer.length > 10) {
    warnings.push(`⚠️ PARTICLES: Suspiciously long correctAnswer: "${answer}"`);
  }
}
console.log(`  Particles: ${pCorrectCount} correctAnswer fields found\n`);

// ============================================================
// 4. Conjugations data check
// ============================================================
console.log('--- 4. Conjugations Data ---');
const cFile = fs.readFileSync(path.join(__dirname, '../frontend/src/data/questions_n5_conjugations.js'), 'utf-8');

// Check for empty arrays that would cause rendering issues
const emptyArrays = cFile.match(/(kanji|hiragana|english|romaji):\s*\[\s*\]/g);
if (emptyArrays) {
  issues.push(`❌ CONJUGATIONS: Found ${emptyArrays.length} empty field arrays: ${emptyArrays.join(', ')}`);
}

// Check conjugation types are valid
const validTypes = ['te_form', 'masu_form', 'nai_form', 'ta_form', 'dict_form', 'potential', 'causative', 'passive', 'volitional', 'imperative', 'conditional'];
const typeMatches = cFile.match(/type:\s*['"]([^'"]+)['"]/g) || [];
const types = typeMatches.map(m => m.match(/['"]([^'"]+)['"]/)[1]);
const invalidTypes = types.filter(t => !validTypes.includes(t));
if (invalidTypes.length > 0) {
  warnings.push(`⚠️ CONJUGATIONS: Potentially invalid types found: ${[...new Set(invalidTypes)].join(', ')}`);
}
console.log(`  Conjugations: ${types.length} type fields, ${invalidTypes.length} potentially invalid\n`);

// ============================================================
// 5. App.js category routing check
// ============================================================
console.log('--- 5. App.js Category Routing ---');
const appFile = fs.readFileSync(path.join(__dirname, '../frontend/src/App.js'), 'utf-8');

// Check that listening categories are properly defined
const listeningCats = ['listening', 'listening_pics', 'listening_key_points'];
for (const cat of listeningCats) {
  if (!appFile.includes(`'${cat}'`) && !appFile.includes(`"${cat}"`)) {
    issues.push(`❌ APP: Listening category '${cat}' not found in App.js`);
  }
}

// Check for adminOnly on listening categories
const adminOnlyListening = appFile.match(/listening.*adminOnly:\s*true/g);
if (adminOnlyListening) {
  warnings.push(`⚠️ APP: Some listening categories still have adminOnly: ${adminOnlyListening.join(', ')}`);
}
console.log(`  App.js routing checked\n`);

// ============================================================
// 6. QuizView category fallback check
// ============================================================
console.log('--- 6. QuizView Category Fallback ---');
const quizFile = fs.readFileSync(path.join(__dirname, '../frontend/src/components/QuizView.js'), 'utf-8');

// Check the fixed popup bug — alert should NOT be there
if (quizFile.includes('このカテゴリはアップデートされました')) {
  issues.push(`❌ QUIZVIEW: Old popup alert text still present — infinite loop bug may persist!`);
}

// Check setCategory ordering
const fallbackSection = quizFile.match(/if \(!currentCategoryInfo\)[^}]+}/s);
if (fallbackSection) {
  const section = fallbackSection[0];
  const setCatIndex = section.indexOf("setCategory('all')");
  const navIndex = section.indexOf("navigate('/app')");
  if (setCatIndex > navIndex && navIndex >= 0) {
    issues.push(`❌ QUIZVIEW: setCategory('all') comes AFTER navigate('/app') — may cause redirect loop`);
  }
}
console.log(`  QuizView fallback checked\n`);

// ============================================================
// 7. WelcomeTutorial i18n check
// ============================================================
console.log('--- 7. WelcomeTutorial i18n ---');
const tutFile = fs.readFileSync(path.join(__dirname, '../frontend/src/components/WelcomeTutorial.js'), 'utf-8');

if (!tutFile.includes('isEN')) {
  issues.push(`❌ TUTORIAL: No isEN language detection found — English support missing`);
}

// Check that all user-facing strings have isEN ternary
const jpOnlyStrings = [];
const hardcodedJP = tutFile.match(/'[ぁ-ん]+.*?'/g) || [];
// Filter out known OK patterns (in isEN ternary)
for (const s of hardcodedJP) {
  // Check if it's in a ternary
  const idx = tutFile.indexOf(s);
  const context = tutFile.substring(Math.max(0, idx - 50), idx);
  if (!context.includes('isEN') && !context.includes(':')) {
    jpOnlyStrings.push(s);
  }
}
if (jpOnlyStrings.length > 0) {
  warnings.push(`⚠️ TUTORIAL: ${jpOnlyStrings.length} possibly untranslated JP strings found`);
}
console.log(`  Tutorial i18n checked\n`);

// ============================================================
// 8. N5 listening JSON → App.js data flow
// ============================================================
console.log('--- 8. Data Flow Check ---');

// Ensure n5_listening.json is being imported somewhere
const dataDir = path.join(__dirname, '../frontend/src/data');
const dataFiles = fs.readdirSync(dataDir);
let listeningImported = false;
for (const f of dataFiles) {
  if (f.endsWith('.js')) {
    const content = fs.readFileSync(path.join(dataDir, f), 'utf-8');
    if (content.includes('n5_listening') || content.includes('n5Listening')) {
      listeningImported = true;
      break;
    }
  }
}
// Also check components
const srcFiles = ['App.js'];
for (const f of srcFiles) {
  const fp = path.join(__dirname, '../frontend/src', f);
  if (fs.existsSync(fp)) {
    const content = fs.readFileSync(fp, 'utf-8');
    if (content.includes('n5_listening') || content.includes('n5Listening')) {
      listeningImported = true;
    }
  }
}

if (!listeningImported) {
  warnings.push(`⚠️ DATA FLOW: n5_listening.json may not be imported anywhere in src/`);
}
console.log(`  Data flow checked\n`);

// ============================================================
// FINAL REPORT
// ============================================================
console.log('='.repeat(50));
console.log('=== FINAL BUG CHECK REPORT ===');
console.log('='.repeat(50));

if (issues.length === 0 && warnings.length === 0) {
  console.log('\n🎉 PERFECT — No bugs or warnings found!\n');
} else {
  if (issues.length > 0) {
    console.log(`\n🔴 BUGS (${issues.length}):`);
    issues.forEach(i => console.log(`  ${i}`));
  }
  if (warnings.length > 0) {
    console.log(`\n🟡 WARNINGS (${warnings.length}):`);
    warnings.forEach(w => console.log(`  ${w}`));
  }
}
console.log('');
