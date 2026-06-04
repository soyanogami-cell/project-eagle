import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function patchFile(filepath, replaces) {
    let content = fs.readFileSync(filepath, 'utf8');
    for (const [search, replace] of replaces) {
        if (content.includes(search)) {
            content = content.split(search).join(replace);
        } else {
            console.warn(`Warning: Could not find exactly:\n${search}\nin ${filepath}`);
        }
    }
    fs.writeFileSync(filepath, content, 'utf8');
}

// 1. Patch textUtils.js to accept showFurigana inside renderSyntaxExplanation
patchFile(path.join(__dirname, 'frontend/src/utils/textUtils.js'), [
    [
        'export const renderSyntaxExplanation = (text) => {',
        'export const renderSyntaxExplanation = (text, showFurigana = true) => {'
    ],
    [
        '{innerText}',
        '{renderGrammarColoredText(innerText, false, showFurigana)}'
    ],
    [
        'return part;',
        `return <span key={i}>{renderGrammarColoredText(part, false, showFurigana)}</span>;`
    ]
]);

// 2. Patch QuizView.js to enforce Idea 2 & Idea 4 toggling
patchFile(path.join(__dirname, 'frontend/src/components/QuizView.js'), [
    // 2206: Context parts rendering
    [
        '{renderGrammarColoredText(part, showGrammarColor, showFurigana)}',
        '{renderGrammarColoredText(part, showGrammarColor, result ? true : showFurigana)}'
    ],
    // 2215: Render raw question if no parts
    [
        ') : renderGrammarColoredText(question.question, showGrammarColor, showFurigana)}',
        ') : renderGrammarColoredText(question.question, showGrammarColor, result ? true : showFurigana)}'
    ],
    // 2990: Choices rendering
    [
        '{renderGrammarColoredText(displayChoiceText, showGrammarColor, result ? showFurigana : false)}',
        '{renderGrammarColoredText(displayChoiceText, showGrammarColor, result ? true : showFurigana)}'
    ],
    // 3091: Explanation rendering
    [
        'renderSyntaxExplanation(question.explanation) : renderGrammarColoredText(question.explanation, showGrammarColor, showFurigana)}',
        'renderSyntaxExplanation(question.explanation, result ? true : showFurigana) : renderGrammarColoredText(question.explanation, showGrammarColor, result ? true : showFurigana)}'
    ]
]);

console.log("✅ QuizView and textUtils patched successfully!");
