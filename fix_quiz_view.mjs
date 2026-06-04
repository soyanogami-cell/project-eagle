import fs from 'fs';

let raw = fs.readFileSync('./frontend/src/components/QuizView.js', 'utf8');

// 1. Change Kanban instruction for Kanji EN_TO_JP
raw = raw.replace(
    /if \(newQuestion.type === 'kanji' \|\| newQuestion.type === 'kanji_reading' \|\| course === 'english_conversation'\) \{\s+initialInputMode = 'typing';\s+\}/,
    `if (newQuestion.type === 'kanji_reading' || course === 'english_conversation') {
            initialInputMode = 'typing';
        }`
);

// 2. Fix Fast track hint to only apply when mode is typing for New word
raw = raw.replace(
    /initialInputMode = 'typing';\s+tierMultiplier = 1;\s+memoryHP = 0;\s+questionHint = '💡 First encounter! Type the answer to trigger Fast-Track Mastery!';\s+if \(newQuestion.type === 'kanji' \|\| newQuestion.type === 'kanji_reading'\) \{\s+newQuestion.fastTrackEnabled = true;\s+\}/,
    `initialInputMode = (newQuestion.type === 'kanji' && newQuestion.mode === 'JP_TO_EN') ? 'choice' : 'typing';
                tierMultiplier = 1;
                memoryHP = 0;
                questionHint = initialInputMode === 'typing' ? '💡 First encounter! Type the answer to trigger Fast-Track Mastery!' : '💡 First encounter! Choose the correct answer!';
                if (newQuestion.type === 'kanji_reading') {
                    newQuestion.fastTrackEnabled = true;
                }`
);

// 3. Fix Good guess! error response
raw = raw.replace(
    /const defaultErrMsg = isGoldenTicket \? "💡 あーあ、逃げられちゃった\.\.\.！ \\(No Penalty!\\)" : \(uiLang === 'en' \? "💡 Good guess!" : "💡 良い着眼点ですね！"\);/,
    `const defaultErrMsg = isGoldenTicket ? "💡 あーあ、逃げられちゃった...！ (No Penalty!)" : (uiLang === 'en' ? "❌ Incorrect!" : "❌ 不正解です");`
);

// 4. Also fix handleWrongAction defaults
raw = raw.replace(
    /handleWrongAction\("💡 Good guess!", question, currentObj\.correct\);/g,
    `handleWrongAction("❌ Incorrect!", question, currentObj.correct);`
);
raw = raw.replace(
    /handleWrongAction\("💡 Good guess!", question, question\.correct\);/g,
    `handleWrongAction("❌ Incorrect!", question, question.correct);`
);

fs.writeFileSync('./frontend/src/components/QuizView.js', raw, 'utf8');
