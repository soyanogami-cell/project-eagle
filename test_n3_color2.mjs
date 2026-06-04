const ST_COLORS = ['#FF5A5A', '#3296FF', '#FFAA00', '#32C864'];

function getMatchedColors(keyword, choices) {
    if (!choices || choices.length === 0) return [];
    
    const rawKeyword = keyword.replace(/\([^)]+\)/g, '').replace(/[、。]/g, '');
    const readingKeyword = keyword.replace(/([一-龯]+)\(([^)]+)\)/g, "$2").replace(/[、。]/g, '');
    
    const rawParts = rawKeyword.split(/[〜/／\s+＋]+/).filter(Boolean);
    const readingParts = readingKeyword.split(/[〜/／\s+＋]+/).filter(Boolean);
    const allParts = [...new Set([...rawParts, ...readingParts])];
    
    let matchedIndexes = new Set();
    
    choices.forEach((choice, index) => {
        if (!choice) return;
        const rawChoice = choice.replace(/\([^)]+\)/g, '').replace(/[、。]/g, '');
        const readingChoice = choice.replace(/([一-龯]+)\(([^)]+)\)/g, "$2").replace(/[、。]/g, '');
        
        allParts.forEach(part => {
             if (part.length === 1) {
                 if (rawChoice === part || readingChoice === part || rawChoice.endsWith(part) || readingChoice.endsWith(part)) {
                     matchedIndexes.add(index);
                 }
             } else {
                 if (rawChoice.includes(part) || readingChoice.includes(part) || part.includes(rawChoice) || part.includes(readingChoice)) {
                     matchedIndexes.add(index);
                 }
             }
        });
    });
    
    return Array.from(matchedIndexes)
        .sort((a, b) => a - b)
        .map(idx => ST_COLORS[idx % ST_COLORS.length]);
}

console.log("Colors for '[名詞(めいし)]': ", getMatchedColors("名詞(めいし)", ["加(くわ)えて、", "冷(つめ)たい", "風(かぜ)", "も"]));
console.log("Colors for '[に加(くわ)えて]': ", getMatchedColors("に加(くわ)えて", ["加(くわ)えて、", "冷(つめ)たい", "風(かぜ)", "も"]));
