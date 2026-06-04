import { eiken3_vocab_units } from '../frontend/src/data/courses/eiken_3/vocab_units.js';

function getProgrammaticSynonyms(meaning) {
    const syns = new Set();
    
    // 1. Clean meaning by splitting on separators
    const parts = meaning.split(/[、・,/]/);
    for (let part of parts) {
        let clean = part.trim();
        if (!clean) continue;
        
        // 2. Strip parentheses e.g. （無料で）借りる -> 借りる
        clean = clean.replace(/（[^）]*）|\([^)]*\)/g, '').trim();
        if (!clean) continue;
        
        syns.add(clean);
        
        // 3. For verbs ending with する, also accept the base noun
        if (clean.endsWith('する') && clean.length > 2) {
            syns.add(clean.slice(0, -2));
        }
    }
    
    return Array.from(syns);
}

const allWords = eiken3_vocab_units.flatMap(u => u.words);
const sample = allWords.filter(w => w.meaning.includes('する') || w.meaning.includes('、') || w.meaning.includes('（')).slice(0, 15);

sample.forEach(w => {
    console.log(`Word: ${w.word}`);
    console.log(`Meaning: ${w.meaning}`);
    console.log(`Programmatic Synonyms:`, getProgrammaticSynonyms(w.meaning));
    console.log('---');
});
