const fs = require('fs');
const file = '/Users/soyanogami/Desktop/project-eagle/frontend/src/components/QuizView.js';
let content = fs.readFileSync(file, 'utf8');

// 1. Update Golden Ticket trigger to enforce 2% and strictly "typing" / "hinted" modes.
// Old: 
//         if (!reviewActive && Math.random() < 0.05) {
//             setIsGoldenTicket(true);
//             initialInputMode = 'typing';
//             tierMultiplier = 1;
//             questionHint = '👑 GOLDEN TARGET! Type correctly for massive rewards! No penalty if you miss.';
//         }
//
// We will replace this section safely by capturing the bounds.
const oldTrigger = `
        // Golden Ticket Trigger (5% chance)
        // Only trigger if we actually fetched a new question and it's not a mock exam review
        if (!reviewActive && Math.random() < 0.05) {
            setIsGoldenTicket(true);
            initialInputMode = 'typing';
            tierMultiplier = 1;
            questionHint = '👑 GOLDEN TARGET! Type correctly for massive rewards! No penalty if you miss.';
        }
`;

const newTrigger = `
        // Golden Target Trigger (2% chance) STRICT MODE: Only triggers on naturally typing/hinted questions
        if (!reviewActive && Math.random() < 0.02) {
            // Filter: If the mode naturally resolved to 'choice', DO NOT promote.
            if (initialInputMode === 'typing' || initialInputMode === 'hinted') {
                setIsGoldenTicket(true);
                initialInputMode = 'typing';  // Force full typing for max reward
                tierMultiplier = 1;
                questionHint = '🌟 GOLDEN TARGET! 🌟 一発正解でXP 10倍獲得の超チャンス！ミスしてもノーリスク！';
            }
        }
`;

content = content.replace(oldTrigger.trim(), newTrigger.trim());

// 2. Add visual CSS class to the main quiz box
// Old:
// <div className={isShaking ? 'shake' : ''} style={{ position: 'relative', background: isGoldenTicket ? 'linear-gradient(135deg, #FFFDE7 0%, #FFF59D 100%)' : 'var(--card-bg)', padding: '50px', borderRadius: '40px', boxShadow: isGoldenTicket ? '0 0 40px rgba(255, 215, 0, 0.6), inset 0 0 20px rgba(255, 255, 255, 0.8)' : 'var(--shadow-lg)', borderTop: \`12px solid \${isGoldenTicket ? '#FFD700' : (isReviewMode ? 'var(--danger)' : prof.color)}\`, textAlign: 'left', transition: 'all 0.3s' }}>
const oldDiv = `className={isShaking ? 'shake' : ''} style={{ position: 'relative', background: isGoldenTicket ? 'linear-gradient(135deg, #FFFDE7 0%, #FFF59D 100%)' : 'var(--card-bg)', padding: '50px', borderRadius: '40px', boxShadow: isGoldenTicket ? '0 0 40px rgba(255, 215, 0, 0.6), inset 0 0 20px rgba(255, 255, 255, 0.8)' : 'var(--shadow-lg)', borderTop: \`12px solid \${isGoldenTicket ? '#FFD700' : (isReviewMode ? 'var(--danger)' : prof.color)}\`, textAlign: 'left', transition: 'all 0.3s' }}>`;

const newDiv = `className={\`(isShaking ? 'shake' : '') \${isGoldenTicket ? 'golden-target-active' : ''}\`} style={{ position: 'relative', background: 'var(--card-bg)', padding: '50px', borderRadius: '40px', boxShadow: 'var(--shadow-lg)', borderTop: \`12px solid \${isReviewMode ? 'var(--danger)' : prof.color}\`, textAlign: 'left', transition: 'all 0.3s' }}>`;

content = content.replace(oldDiv, newDiv);

// 3. Add glowing class to textarea
// Old:
// <textarea ref={inputRef} style={{ width: '100%', minHeight: '80px', fontSize: '1.4em', padding: ...
const oldTextarea = `<textarea ref={inputRef} style={{`;
const newTextarea = `<textarea ref={inputRef} className={isGoldenTicket ? 'golden-input' : ''} style={{`;
content = content.replace(oldTextarea, newTextarea);

// 4. Update the input element as well for short answers
// Old:
// <input ref={inputRef} style={{ width: '100%', fontSize: '1.5em', padding: '15px ...
const oldInput = `<input ref={inputRef} style={{`;
const newInput = `<input ref={inputRef} className={isGoldenTicket ? 'golden-input' : ''} style={{`;
content = content.replace(oldInput, newInput);

fs.writeFileSync(file, content);
console.log('Successfully injected exact Golden Target logic');
