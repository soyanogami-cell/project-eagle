const ST_COLORS = ['#FF5A5A', '#3296FF', '#FFAA00', '#32C864'];

function getMatchedColors(keyword, choices) {
    if (!choices || choices.length === 0) return [];
    const parts = keyword.split(/[〜/／\s]+/).filter(Boolean);
    let matchedIndexes = new Set();
    choices.forEach((choice, index) => {
        if (!choice) return;
        const rawChoice = choice.replace(/\([^)]+\)/g, '').replace(/[、。]/g, '');
        const readingChoice = choice.replace(/([一-龯]+)\(([^)]+)\)/g, "$2").replace(/[、。]/g, '');
        parts.forEach(part => {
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

console.log("TEST 1 [〜かわりに]: ", getMatchedColors("〜かわりに", ["教(おし)える", "代(か)わり", "に、", "日本語(にほんご)を"]));
console.log("TEST 2 [〜に対して]: ", getMatchedColors("〜に対して", ["社長(しゃちょう)の意見(いけん)に", "対(たい)して", "反対(はんたい)した", "みんなは"]));
console.log("TEST 3 [〜くせに]: ", getMatchedColors("〜くせに", ["知(し)って", "いる", "くせ", "に、"]));
console.log("TEST 4 [〜ばかり]: ", getMatchedColors("〜ばかり", ["遊(あそ)んで", "ばかり", "いないで、", "勉強(べんきょう)しろ"]));
