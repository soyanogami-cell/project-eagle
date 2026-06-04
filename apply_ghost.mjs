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

const textUtilsPath = path.join(__dirname, 'frontend/src/utils/textUtils.js');
patchFile(textUtilsPath, [
    // 1. Ghost Ruby implementation in renderGrammarColoredText
    [
        `        if (kanjiMatch && showFurigana) {
            if (kanjiMatch[2]) { 
                return (
                    <ruby key={i} style={{ color: color, fontWeight: fw }}>
                        {kanjiMatch[1]}
                        <rt style={{ fontSize: '0.65em', color: showGrammarColor ? '#e74c3c' : 'var(--text-muted, #7f8c8d)', fontWeight: '800' }}>
                            {kanjiMatch[2]}
                        </rt>
                    </ruby>
                );
            }
        }
        
        if (kanjiMatch && !showFurigana) {
            return <span key={i} style={{ color: color, fontWeight: fw }}>{kanjiMatch[1]}</span>;
        }`,
        `        if (kanjiMatch) {
            if (kanjiMatch[2]) { 
                return (
                    <ruby key={i} style={{ color: color, fontWeight: fw }}>
                        {kanjiMatch[1]}
                        <rt style={{ 
                            fontSize: '0.65em', 
                            color: showGrammarColor ? '#e74c3c' : 'var(--text-muted, #7f8c8d)', 
                            fontWeight: '800',
                            opacity: showFurigana ? 1 : 0,
                            userSelect: showFurigana ? 'auto' : 'none',
                            transition: 'opacity 0.3s ease-in-out'
                        }}>
                            {kanjiMatch[2]}
                        </rt>
                    </ruby>
                );
            } else {
                return <span key={i} style={{ color: color, fontWeight: fw }}>{kanjiMatch[1]}</span>;
            }
        }`
    ]
]);

const quizViewPath = path.join(__dirname, 'frontend/src/components/QuizView.js');
patchFile(quizViewPath, [
    // 1. Puzzle Phase Prefix
    [
        `                                        {prefix && <span>{prefix}</span>}`,
        `                                        {prefix && <span>{renderGrammarColoredText(prefix, false, typeof result !== 'undefined' && result !== null ? true : showFurigana)}</span>}`
    ],
    // 2. Puzzle Phase Suffix (this might be on multiple lines, let's target carefully. Wait, my grep earlier showed `{suffix && <span>{suffix}</span>}` was on 2589?)
    // Actually, suffix is rendered right after the slots. Let's find exactly what it looks like.
    [
        `                                        {suffix && <span>{suffix}</span>}`,
        `                                        {suffix && <span>{renderGrammarColoredText(suffix, false, typeof result !== 'undefined' && result !== null ? true : showFurigana)}</span>}`
    ],
    // 3. Post-Answer Highlight Prefix
    [
        `                                            <span style={{ color: 'var(--text-primary)' }}>{prefix}</span>`,
        `                                            <span style={{ color: 'var(--text-primary)' }}>{renderGrammarColoredText(prefix, false, true)}</span>`
    ],
    // 4. Post-Answer Highlight Suffix
    [
        `                                            <span style={{ color: 'var(--text-primary)' }}>{suffix}</span>`,
        `                                            <span style={{ color: 'var(--text-primary)' }}>{renderGrammarColoredText(suffix, false, true)}</span>`
    ]
]);

console.log("✅ Ghost Ruby & Prefix Patched successfully!");
