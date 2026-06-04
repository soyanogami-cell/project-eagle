import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
console.log(`Fixing full-width parentheses in cache file: ${cacheFile}`);

if (!fs.existsSync(cacheFile)) {
    console.error("Cache file does not exist!");
    process.exit(1);
}

let contentStr = fs.readFileSync(cacheFile, 'utf8');

// Count how many full-width parentheses exist
const countOpen = (contentStr.match(/（/g) || []).length;
const countClose = (contentStr.match(/）/g) || []).length;
console.log(`Found ${countOpen} opening "（" and ${countClose} closing "）" full-width parentheses.`);

if (countOpen > 0 || countClose > 0) {
    // Perform replacement globally in the JSON text
    contentStr = contentStr.replace(/（/g, '(').replace(/）/g, ')');
    fs.writeFileSync(cacheFile, contentStr, 'utf8');
    console.log("Successfully replaced all full-width parentheses with half-width parentheses in the cache!");
} else {
    console.log("No full-width parentheses found in cache.");
}
