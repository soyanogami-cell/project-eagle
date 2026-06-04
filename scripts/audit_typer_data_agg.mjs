import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '..', 'frontend', 'src', 'data', 'typer');
const FILES = [
    'a1_vocab.js', 'a2_vocab.js', 'b1_vocab.js', 
    'b2_vocab.js', 'c1_vocab.js', 'c2_vocab.js', 'c2plus_vocab.js'
];

let totalWords = 0;
let errors = [];

function addError(taskObj, msg) {
    errors.push(`[${taskObj}] ${msg}`);
}

FILES.forEach(filename => {
    const filepath = path.join(DATA_DIR, filename);
    if (!fs.existsSync(filepath)) {
        addError('Task 1-7', `File missing: ${filename}`);
        return;
    }

    const content = fs.readFileSync(filepath, 'utf8');
    const arrayMatch = content.match(/export const \w+ = (\[[\s\S]*\]);/);
    
    if (!arrayMatch) {
        addError('Task 8-9', `Could not parse array from ${filename}`);
        return;
    }

    let vocab;
    try {
        vocab = eval(`(${arrayMatch[1]})`);
    } catch (e) {
        addError('Task 9', `Eval failed for ${filename}: ${e.message}`);
        return;
    }

    totalWords += vocab.length;
    
    vocab.forEach((word, index) => {
        const lineStr = `${filename} index ${index} (ID: ${word.id})`;
        
        // Task 11-20: Missing fields
        if (!word.id) addError('Task 11', `${lineStr} Missing id`);
        if (!word.japanese) addError('Task 12', `${lineStr} Missing japanese`);
        if (!word.english) addError('Task 13', `${lineStr} Missing english`);
        if (!word.romaji && filename !== 'c2plus_vocab.js') addError('Task 14', `${lineStr} Missing romaji`);
        
        // Task 31-45: Romaji validation
        if (word.romaji) {
            if (/[A-Z]/.test(word.romaji)) addError('Task 32', `${lineStr} Romaji contains uppercase`);
            if (word.romaji.includes(' ')) addError('Task 34', `${lineStr} Romaji contains space`);
            if (!/^[a-z0-9\-\,\.\?\!]+$/.test(word.romaji)) addError('Task 31', `${lineStr} Romaji contains invalid characters`);
        }
        
        // Task 46-60: Japanese validation
        if (word.japanese) {
            if (word.japanese.includes('（') || word.japanese.includes('）')) {
                addError('Task 47', `${lineStr} Japanese contains full-width parentheses`);
            }
            if (word.japanese.split('(').length !== word.japanese.split(')').length) {
                addError('Task 59-60', `${lineStr} Japanese has mismatched parentheses`);
            }
        }
        
        // Task 71-85: Example sentences
        if (word.example) {
            if (!word.example_romaji) addError('Task 73', `${lineStr} Has example but missing example_romaji`);
            if (!word.example_english) addError('Task 76', `${lineStr} Has example but missing example_english`);
            if (word.example_romaji && word.example_romaji.includes(' ')) {
                addError('Task 74', `${lineStr} Example romaji contains space`);
            }
        }
    });
});

console.log(`\n=== タイピング問題 データ監査レポート ===`);
console.log(`チェック対象ファイル: ${FILES.length}ファイル`);
console.log(`総単語数: ${totalWords} 語`);
console.log(`発見されたエラー数: ${errors.length} 件\n`);

if (errors.length > 0) {
    const displayLimit = 0; const counts = {}; errors.forEach(e => { const parts = e.split(') '); if(parts.length > 1) { counts[parts[1]] = (counts[parts[1]] || 0) + 1; } else { counts[e] = 1; } }); Object.keys(counts).forEach(k => console.log(k + ': ' + counts[k]));
    console.log(`--- エラー詳細 (最初の${displayLimit}件) ---`);
    for (let i = 0; i < displayLimit; i++) {
        console.log(errors[i]);
    }
} else {
    console.log(`🎉 バグ・不整合は見つかりませんでした！データは完璧です。`);
}
