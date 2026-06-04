const fs = require('fs');
const path = require('path');

const syncFile = path.join(__dirname, 'synonyms_sync.json');
if (!fs.existsSync(syncFile)) {
    console.error('❌ synonyms_sync.json not found! Please create it in the project root and paste the mapped JSON from the Admin Dashboard.');
    process.exit(1);
}

const syncData = JSON.parse(fs.readFileSync(syncFile, 'utf8'));
const dataDir = path.join(__dirname, 'frontend', 'src', 'data');

let totalInjected = 0;
let missingIds = [];

const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.js') && f.startsWith('questions_'));

Object.keys(syncData).forEach(id => {
    let found = false;
    const newSynonyms = syncData[id];
    if (!newSynonyms || newSynonyms.length === 0) return;

    for (const file of files) {
        const filePath = path.join(dataDir, file);
        let content = fs.readFileSync(filePath, 'utf8');
        
        const pattern = new RegExp(`(id:\\s*['"]${id}['"])`, 'g');
        if (pattern.test(content)) {
            found = true;
            
            // Check if synonyms already exist within the SAME object block (up to the next closing } or open {)
            // By using [^{}]*? we ensure we don't accidentally match synonyms of the NEXT object
            const blockRegex = new RegExp(`(id:\\s*['"]${id}['"][^{}]*?)synonyms:\\s*\\[([^\\]]*)\\]`, 'g');
            
            if (blockRegex.test(content)) {
                content = content.replace(blockRegex, (match, beforeSyn, currentSynStr) => {
                    const currentSyns = currentSynStr.split(',').map(s => s.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
                    const merged = [...new Set([...currentSyns, ...newSynonyms])];
                    const newSynStr = merged.map(s => `'${s.replace(/'/g, "\\'")}'`).join(', ');
                    return `${beforeSyn}synonyms: [${newSynStr}]`;
                });
            } else {
                // Just inject right after the ID
                const merged = [...new Set(newSynonyms)];
                const newSynStr = merged.map(s => `'${s.replace(/'/g, "\\'")}'`).join(', ');
                content = content.replace(pattern, `$1, synonyms: [${newSynStr}]`);
            }
            
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`✅ Injected synonyms into ${id} (${file})`);
            totalInjected++;
            break;
        }
    }
    
    if (!found) missingIds.push(id);
});

console.log(`\n🎉 Done! Processed synonyms for ${totalInjected} questions.`);
if (missingIds.length > 0) {
    console.warn(`⚠️ Could not find the following IDs in data files: ${missingIds.join(', ')}`);
}
