import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

console.log("Reading generation cache...");

// Load current original data file
const originalPath = './frontend/src/data/questions_graded_readers.js';
const originalContent = fs.readFileSync(originalPath, 'utf8');

// Parse the existing objects from the file by transforming exports to global
const scriptToEval = originalContent.replace(/export const /g, 'global.');
eval(scriptToEval);

// Append the newly generated cache items to the global variables
const appendNewStories = (level) => {
    const originalArray = global[`${level}_graded_reader`] || [];
    console.log(`Level ${level.toUpperCase()} original size: ${originalArray.length}`);
    
    // Filter out any existing items that might be duplicates or old entries above story 5 (first 25 chapters)
    const baseArray = originalArray.filter(item => {
        const num = parseInt(item.id.substring(6));
        return num <= 25; // keep original stories 1-5 (first 25 chapters)
    });
    
    // Append new stories from cache (indexes 6 to 50)
    let merged = [...baseArray];
    let count = 5;
    for (let i = 6; i <= 50; i++) {
        const list = cache[level][String(i)];
        if (list) {
            merged = merged.concat(list);
            count++;
        }
    }
    
    console.log(`Level ${level.toUpperCase()} compiled size: ${merged.length} (${count} stories total)`);
    return merged;
};

const finalN5 = appendNewStories('n5');
const finalN4 = appendNewStories('n4');
const finalN3 = appendNewStories('n3');
const finalN2 = appendNewStories('n2');
const finalN1 = appendNewStories('n1');

const outputContent = `// Level-Specific Japanese Graded Readers (多読・名作読書) Data Pool
// Tailored for JLPT N5 to N1 courses.
// Each story contains exactly 5 chapters, utilizing bracketed furigana syntax "漢字(かんじ)".
// Total 250 stories (1250 chapters/questions) - 50 distinct stories per JLPT level.

export const n5_graded_reader = ${JSON.stringify(finalN5, null, 2)};

export const n4_graded_reader = ${JSON.stringify(finalN4, null, 2)};

export const n3_graded_reader = ${JSON.stringify(finalN3, null, 2)};

export const n2_graded_reader = ${JSON.stringify(finalN2, null, 2)};

export const n1_graded_reader = ${JSON.stringify(finalN1, null, 2)};
`;

fs.writeFileSync(originalPath, outputContent, 'utf8');
console.log(`\n🎉 Success! Compiled and overwrote master data pool at: ${originalPath}`);
