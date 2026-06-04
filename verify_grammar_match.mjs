import fs from 'fs';

const files = [
    './frontend/src/data/questions_n5_syntax.js',
    './frontend/src/data/questions_n4_syntax.js',
    './frontend/src/data/questions_n3_syntax_1.js',
    './frontend/src/data/questions_n3_syntax_2.js'
];

let totalWarnings = 0;

console.log("🔍 Running Integrity Verification on Syntax Puzzles...\n");

files.forEach(file => {
    if (!fs.existsSync(file)) return;
    const content = fs.readFileSync(file, 'utf8');
    
    // Flexible regex to grab the block
    const regex = /"id":\s*"([^"]+)"[\s\S]*?"display":\s*"([^"]+)"[\s\S]*?"choices":\s*\[([\s\S]*?)\][\s\S]*?"explanation":\s*"([^"]+)"/g;
    let match;
    
    while ((match = regex.exec(content)) !== null) {
        const id = match[1];
        const display = match[2];
        const choiceStr = match[3];
        const explanation = match[4];
        
        const choicesMatch = choiceStr.match(/"([^"]+)"/g);
        const choices = choicesMatch ? choicesMatch.map(c => c.slice(1, -1)) : [];
        
        const fullString = display + " " + choices.join("");
        
        // Extract the last grammar bracket before '=' e.g. "[かわりに] =" 
        const explMatch = explanation.match(/\[([^\]]+)\]\s*=/);
        if (explMatch) {
            let keyGrammar = explMatch[1];
            
            const strip = (s) => s.replace(/\([^)]+\)/g, '').replace(/[\s・〜~_+]/g, '');
            const strippedKey = strip(keyGrammar);
            const strippedFull = strip(fullString);
            
            // Extract meaningful Japanese chunks from the bracket
            const jRegex = /[\u3040-\u30ff\u4e00-\u9faf]+/g;
            const chunks = strippedKey.match(jRegex);
            
            if (chunks) {
                let found = true;
                let missingChunk = null;
                for (const chunk of chunks) {
                    if (!strippedFull.includes(chunk)) {
                        // Tolerate very short functional particles to reduce false positives
                        if (chunk.length > 1) {
                            found = false;
                            missingChunk = chunk;
                        }
                    }
                }
                
                if (!found) {
                    console.log(`⚠️ MISMATCH DETECTED: [${id}]`);
                    console.log(`   Puzzle (Raw): ${strippedFull}`);
                    console.log(`   Explanation:  ${explanation}`);
                    console.log(`   Missing token: '${missingChunk}' from expected grammar bracket.`);
                    console.log(`----------------------------------------------------`);
                    totalWarnings++;
                }
            }
        }
    }
});

if (totalWarnings > 0) {
    console.error(`\n❌ Failed: Found ${totalWarnings} instances where the Explanation does NOT align with the Puzzle text.`);
    console.error(`   Please run 'node patch_n3_metadata_gemini.mjs' to regenerate the metatada using AI.`);
    process.exit(1); 
} else {
    console.log("\n✅ SUCCESS: All Syntax explanations dynamically match their puzzle constituents!");
    process.exit(0);
}
