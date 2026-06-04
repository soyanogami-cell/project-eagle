const fs = require('fs');
const path = require('path');
const nlp = require('compromise');

const directoryPath = path.join(__dirname, 'src', 'data');
const files = fs.readdirSync(directoryPath).filter(f => f.startsWith('n3_kanji_') && f.endsWith('.js'));

function generateVariations(word) {
    word = word.trim().replace(/^['"]|['"]$/g, '');
    const set = new Set();
    set.add(word);

    try {
        let doc = nlp(word);
        
        // Handle Verbs
        if (doc.has('#Verb')) {
            const v = nlp(word).verbs();
            set.add(v.toGerund().text());
            set.add(v.toPastTense().text());
            set.add(v.toPresentTense().text());
            
            // Also add standard -ing if simple matching fails (sometimes NLP returns empty)
            if (word.endsWith('e')) set.add(word.slice(0, -1) + 'ing');
            else set.add(word + 'ing');
            
            set.add(word + 'ed');
        } 
        
        // Handle Nouns
        if (doc.has('#Noun')) {
            const n = nlp(word).nouns();
            set.add(n.toPlural().text());
            set.add(word + 's');
        }

    } catch (e) {
        console.log("Error processing word:", word);
    }
    
    // Clean up results
    const results = [];
    for (let w of set) {
        if (!w || typeof w !== 'string') continue;
        const clean = w.toLowerCase().replace(/['"]/g, '').trim();
        // Skip obvious bad NLP outputs (if compromise fails and returns huge weird object)
        if (clean.length > 0 && clean.length < 30) {
            results.push(clean);
        }
    }
    return results;
}

files.forEach(file => {
    const filePath = path.join(directoryPath, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    let modifications = 0;
    
    content = content.replace(/english:\s*\[(.*?)\]/g, (match, arrayContent) => {
        const words = arrayContent.split(',').map(s => s.trim().replace(/^['"]|['"]$/g, '')).filter(s => s.length > 0);
        let finalSet = new Set(words);
        
        words.forEach(w => {
            const variations = generateVariations(w);
            variations.forEach(v => finalSet.add(v));
        });
        
        modifications++;
        const newArrayStr = Array.from(finalSet).map(w => `"${w}"`).join(', ');
        return `english: [${newArrayStr}]`;
    });
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${file} (${modifications} items)`);
});
