import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log("=== Running Upgraded Eiken 1 Synonym Enrichment ===");

const filePath = path.join(__dirname, 'frontend', 'src', 'data', 'courses', 'eiken_1', 'vocab_units.js');
if (!fs.existsSync(filePath)) {
    console.error(`❌ vocab_units.js not found at ${filePath}!`);
    process.exit(1);
}

// Helper to generate robust synonyms
function generateSynonyms(correct) {
    if (!correct || typeof correct !== 'string') return [];
    
    const synonyms = new Set();
    
    // Always add the original string
    synonyms.add(correct.trim());
    
    // Helper to clean and add
    const addClean = (str) => {
        if (!str) return;
        let s = str.trim();
        if (!s) return;
        synonyms.add(s);
        
        // Remove leading/trailing tildes
        let cleanTilde = s.replace(/^[〜～~\-ー]+|[〜～~\-ー]+$/g, '').trim();
        if (cleanTilde && cleanTilde !== s) {
            synonyms.add(cleanTilde);
            s = cleanTilde; // continue processing with stripped tilde
        }

        // Strip leading Japanese particles (e.g. "を和らげる" -> "和らげる", "に耐える" -> "耐える")
        const leadingParticles = ['を', 'に', 'が', 'と', 'へ'];
        leadingParticles.forEach(p => {
            if (s.startsWith(p) && s.length > 1) {
                let noP = s.slice(1).trim();
                synonyms.add(noP);
                let noPClean = noP.replace(/^[〜～~\-ー]+|[〜～~\-ー]+$/g, '').trim();
                if (noPClean) synonyms.add(noPClean);
            }
        });
        
        // Handle parentheses: e.g. "(名詞) 犯罪者" or "～を好む (動詞)" or "（面会の）約束"
        // 1. Version with text outside parentheses
        let noParens = s.replace(/\([^)]+\)/g, '').replace(/（[^）]+）/g, '').trim();
        if (noParens && noParens !== s) {
            synonyms.add(noParens);
            let noParensClean = noParens.replace(/^[〜～~\-ー]+|[〜～~\-ー]+$/g, '').trim();
            if (noParensClean) synonyms.add(noParensClean);
        }
        
        // 2. Version with text inside parentheses extracted/cleaned
        let insideParens = [];
        let match;
        const pRegex = /\(([^)]+)\)|（([^）]+)）/g;
        while ((match = pRegex.exec(s)) !== null) {
            const inner = (match[1] || match[2] || '').trim();
            if (inner && !['名詞', '動詞', '形容詞', '副詞', '接頭辞', '接尾辞', 'n', 'v', 'adj', 'adv', 'あるいは', 'の'].includes(inner)) {
                insideParens.push(inner);
            }
        }
        insideParens.forEach(pText => {
            synonyms.add(pText);
            const pClean = pText.replace(/^[〜～~\-ー]+|[〜～~\-ー]+$/g, '').trim();
            if (pClean) synonyms.add(pClean);
        });
    };
    
    // Split by common separators
    // Separators: Japanese comma (、), full-width/half-width comma, slashes, semicolons, middle dot
    const parts = correct.split(/[、，,／\/；;・\s]+/);
    
    parts.forEach(part => {
        addClean(part);
        
        // --- Verb & Verb Phrase Strippings ---
        
        // 1. Strip trailing する / させる / づける / せる / れる / る (if remaining length >= 2)
        if (part.endsWith('する') && part.length > 2) {
            addClean(part.slice(0, -2));
        } else if (part.endsWith('させる') && part.length > 3) {
            addClean(part.slice(0, -3));
        } else if (part.endsWith('づける') && part.length > 3) {
            addClean(part.slice(0, -3));
        } else if (part.endsWith('せる') && part.length > 2) {
            addClean(part.slice(0, -2));
        } else if (part.endsWith('れる') && part.length > 2) {
            addClean(part.slice(0, -2));
        } else if (part.endsWith('る') && part.length > 2) {
            addClean(part.slice(0, -1)); // E.g. 成し遂げる -> 成し遂げ, 避ける -> 避け
        }
        
        // 2. Strip trailing を言う / を述べる / を行う / を～する (e.g. 不平を言う -> 不平, 文句を言う -> 文句)
        const woIndex = part.indexOf('を');
        if (woIndex > 0 && woIndex >= 2) {
            addClean(part.slice(0, woIndex)); // Strip everything from "を" onwards
            const afterWo = part.slice(woIndex + 1).replace(/^[〜～~\-ー\s]+/g, '').trim();
            if (afterWo && afterWo.length >= 2) {
                addClean(afterWo);
            }
        }
        
        // 3. Strip trailing できる / できた / ができる (e.g. 利用できる -> 利用, 入手できる -> 入手)
        if (part.endsWith('できる') && part.length > 3) {
            addClean(part.slice(0, -3));
        } else if (part.endsWith('ができる') && part.length > 4) {
            addClean(part.slice(0, -4));
        }
        
        // --- Adjective & Adverb Strippings ---
        
        // 4. Strip trailing 的な / 的 / な / しい
        if (part.endsWith('的な') && part.length > 2) {
            addClean(part.slice(0, -2));
            addClean(part.slice(0, -1)); // 的
        } else if (part.endsWith('的') && part.length > 1) {
            addClean(part.slice(0, -1));
        } else if (part.endsWith('な') && part.length > 2) {
            addClean(part.slice(0, -1));
        } else if (part.endsWith('しい') && part.length > 3) {
            addClean(part.slice(0, -2));
        }
        
        // 5. Strip trailing に / と (adverbs)
        if (part.endsWith('に') && part.length > 2) {
            addClean(part.slice(0, -1));
        } else if (part.endsWith('と') && part.length > 2) {
            addClean(part.slice(0, -1));
        }
    });
    
    // Also add combinations without punctuation
    const cleanCorrect = correct.replace(/[、，,／\/；;・\s]/g, '').trim();
    if (cleanCorrect && cleanCorrect !== correct) {
        addClean(cleanCorrect);
    }
    
    // Convert Set back to Array
    return Array.from(synonyms).filter(s => s.length > 0);
}

try {
    // We dynamically import vocab_units.js by absolute file path URL
    const fileUrl = `file://${filePath}`;
    const module = await import(fileUrl);
    
    const vocabQuestions = module.eiken_1_vocab_questions;
    const fillInQuestions = module.eiken_1_fill_in_blank_questions;
    
    if (!vocabQuestions || !fillInQuestions) {
        throw new Error("Failed to load eiken_1_vocab_questions or eiken_1_fill_in_blank_questions from module!");
    }
    
    console.log(`Loaded ${vocabQuestions.length} vocabulary questions.`);
    console.log(`Loaded ${fillInQuestions.length} fill-in-the-blank questions.`);
    
    // Enrich vocab questions with synonyms
    const enrichedVocab = vocabQuestions.map(q => {
        const synonyms = generateSynonyms(q.correct);
        return {
            ...q,
            synonyms
        };
    });
    
    console.log(`Successfully enriched all ${enrichedVocab.length} vocabulary questions with synonyms.`);
    
    // Generate new file content
    const newContent = `// Auto-generated Eiken Grade 1 question pools
// Generated from Eiken Grade 1 SEO Vocabulary Dataset

export const eiken_1_vocab_questions = ${JSON.stringify(enrichedVocab, null, 4)};

export const eiken_1_fill_in_blank_questions = ${JSON.stringify(fillInQuestions, null, 4)};

export const eiken_1_all_questions = [
    ...eiken_1_vocab_questions,
    ...eiken_1_fill_in_blank_questions
];
`;
    
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log(`🎉 Successfully wrote enriched data back to ${filePath}!`);
    process.exit(0);
} catch (err) {
    console.error("❌ Failed to enrich synonyms:", err);
    process.exit(1);
}
