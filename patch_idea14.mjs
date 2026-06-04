import fs from 'fs';

const filePath = './frontend/src/components/QuizView.js';
let content = fs.readFileSync(filePath, 'utf8');

// Patch 1: Idea 5 (Super Charge UX)
content = content.replace(
    /(\s*)(\} else \{)\s*(confetti\(\{ particleCount: 150, spread: 80, colors: \[prof\.color, '#fff', '#ffd700'\] \}\);)\s*(\})/,
    `$1} else if (target.type === 'syntax' && currentMistakes.current === 0) {
$1    // Idea 5: "Super Charge" UX for Flawless Syntax
$1    if (navigator.vibrate) navigator.vibrate([100, 50, 150, 50, 250, 50, 400]);
$1    confetti({
$1        particleCount: 250,
$1        spread: 120,
$1        origin: { x: 0.5, y: 0.5 },
$1        colors: ['#00FFFF', '#1E90FF', '#FFFFFF', '#FFD700'],
$1        shapes: ['star']
$1    });
$1$2
$1    $3
$1$4`
);

// Patch 2: Idea 1 & 2 (Multiplier & Flawless Bonus)
content = content.replace(
    /(\s*)(\/\/ 通常のSRS計算（Multiplierによる微増や減衰を含む）)\s*(let \{ nextReview: rawNextReview, interval: rawNewInterval \} = calculateSRS\(oldInterval\);)/,
    `$1$2
$1$3
$1
$1// Idea 1 & 2: Syntax Spaced Repetition Buff (Multiplier & Flawless Bonus)
$1if (target.type === 'syntax') {
$1    let syntaxMultiplier = 1.5;
$1    if (currentMistakes.current === 0) {
$1        syntaxMultiplier = 2.5; // Flawless Deep Processing Bonus
$1    }
$1    rawNewInterval = Math.max(oldInterval + 1, Math.round((rawNewInterval || 1) * syntaxMultiplier));
$1    const d = new Date(); d.setDate(d.getDate() + rawNewInterval);
$1    rawNextReview = d.getTime();
$1    console.log(\`[DEBUG] Syntax Multiplier Applied! Interval: \${oldInterval} -> \${rawNewInterval}\`);
$1}`
);

// Patch 3: Idea 4 (Cross-Pollination)
content = content.replace(
    /(\s*)(let newWords = \[\.\.\.masteredWords\];\s*const idx = newWords\.findIndex\(w => w\.id === target\.id\);)\s*(const updated = \{ \.\.\.target, nextReview, interval: newInterval, lastCorrect: new Date\(\)\.getTime\(\) \};)\s*(if \(idx === -1\) newWords\.push\(updated\); else newWords\[idx\] = updated;)\s*(setMasteredWords\(newWords\);\s*setScore\(score \+ 1\);)/,
    `$1$2
$1$3
$1$4
$1
$1// Idea 4: Cross-Pollination (構文からの波及回復)
$1let crossPollinated = [];
$1if (target.type === 'syntax' && target.choices && Array.isArray(target.choices)) {
$1    newWords = newWords.map(w => {
$1        if (w.id === target.id || w.type === 'syntax' || !w.interval || w.interval >= 30) return w;
$1        const wordContent = w.baseGrammar || w.word || w.kanji || w.japanese || w.content;
$1        if (wordContent && wordContent.length > 1) { // 誤爆を防ぐため2文字以上
$1            if (target.choices.some(choice => choice.includes(wordContent))) {
$1                const boostedInterval = w.interval + 1;
$1                const d = new Date(); d.setDate(d.getDate() + boostedInterval);
$1                crossPollinated.push(wordContent);
$1                return { ...w, interval: boostedInterval, nextReview: d.getTime() };
$1            }
$1        }
$1        return w;
$1    });
$1    if (crossPollinated.length > 0) {
$1        // UI上で波及が見えるようにログやメッセージを付与
$1        msg = msg + \`\\n⚡ Synapse Link: \${crossPollinated.slice(0, 3).join(', ')}\${crossPollinated.length > 3 ? '...' : ''} も強化！\`;
$1    }
$1}
$1
$1$5`
);

fs.writeFileSync(filePath, content, 'utf8');
console.log("Patched QuizView.js natively integrating Idea 1, 2, 4, 5.");
