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
            console.warn(`Warning: Could not find exactly:\n${search}\n`);
        }
    }
    fs.writeFileSync(filepath, content, 'utf8');
}

const quizViewPath = path.join(__dirname, 'frontend/src/components/QuizView.js');

patchFile(quizViewPath, [
    // 1. Slots rendering logic (around line 2585)
    [
        `                                                    {slotContent ? slotContent : (isStar ? '★' : ' ')}`,
        `                                                    {slotContent ? renderGrammarColoredText(slotContent, false, typeof result !== 'undefined' && result !== null ? true : showFurigana) : (isStar ? '★' : ' ')}`
    ],
    // 2. Choice buttons logic (around line 2616)
    [
        `                                                        {choice}
                                                    </motion.button>`,
        `                                                        {renderGrammarColoredText(choice, false, typeof result !== 'undefined' && result !== null ? true : showFurigana)}
                                                    </motion.button>`
    ]
]);

console.log("✅ Choices & Slots Patched successfully!");
