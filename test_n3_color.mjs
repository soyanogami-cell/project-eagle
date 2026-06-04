const ST_COLORS = ['#FF5A5A', '#3296FF', '#FFAA00', '#32C864'];

function getMatchedColors(keyword, choices) {
    if (!choices || choices.length === 0) return [];
    
    // Extract pieces of the keyword split by / or 〜
    const parts = keyword.split(/[〜/／\s]+/).filter(Boolean);
    console.log("Parts for", keyword, ":", parts);
    
    let matchedIndexes = new Set();
    
    choices.forEach((choice, index) => {
        if (!choice) return;
        const rawChoice = choice.replace(/\([^)]+\)/g, '').replace(/[、。]/g, '');
        const readingChoice = choice.replace(/([一-龯]+)\(([^)]+)\)/g, "$2").replace(/[、。]/g, '');
        console.log(`Choice ${index}: raw='${rawChoice}', reading='${readingChoice}'`);
        
        parts.forEach(part => {
             if (part.length === 1) {
                 if (rawChoice === part || readingChoice === part || rawChoice.endsWith(part) || readingChoice.endsWith(part)) {
                     matchedIndexes.add(index);
                     console.log(`Matched part '${part}' to index ${index}`);
                 }
             } else {
                 if (rawChoice.includes(part) || readingChoice.includes(part) || part.includes(rawChoice) || part.includes(readingChoice)) {
                     matchedIndexes.add(index);
                     console.log(`Matched part '${part}' to index ${index}`);
                 }
             }
        });
    });
    
    return Array.from(matchedIndexes)
        .sort((a, b) => a - b)
        .map(idx => ST_COLORS[idx % ST_COLORS.length]);
}

console.log("Colors for 'に加えて': ", getMatchedColors("に加えて", ["加(くわ)えて、", "冷(つめ)たい", "風(かぜ)", "も"]));
console.log("Colors for '名詞': ", getMatchedColors("名詞", ["加(くわ)えて、", "冷(つめ)たい", "風(かぜ)", "も"]));

