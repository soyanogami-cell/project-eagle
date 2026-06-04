const formatWithFurigana = (baseText, kanaText, showFurigana = true) => {
    if (!showFurigana || !baseText || !kanaText) return baseText;
    if (!/[\u4e00-\u9faf\u3005]/.test(baseText)) return baseText; 

    const toHira = (str) => str.replace(/[\u30a1-\u30f6]/g, m => String.fromCharCode(m.charCodeAt(0) - 0x60));
    const pad = (s) => s.replace(/([。、！？!?\n])/g, ' $1 ').replace(/[^\S\n]+/g, ' ').trim();
    
    const bWords = pad(baseText).split(' ');
    const kWords = pad(kanaText).split(' ');

    if (bWords.length === kWords.length) {
        const mapped = bWords.map((bWord, i) => {
            const kWord = kWords[i];
            if (bWord === kWord) return bWord; 
            if (bWord.includes(kWord)) return bWord; 
            if (!/[\u4e00-\u9faf\u3005]/.test(bWord)) return bWord; 

            // Skip if bWord already contains explicitly formatted ruby text like 漢字(かな)
            if (/[\u4e00-\u9faf\u3005]+\([\u3040-\u309f]+\)/.test(bWord)) return bWord;

            try {
                const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                const nonKanjiParts = bWord.split(/[\u4e00-\u9faf\u3005]+/);
                const kanjiParts = bWord.match(/[\u4e00-\u9faf\u3005]+/g);
                if (kanjiParts && nonKanjiParts.length === kanjiParts.length + 1) {
                    const regexStr = '^' + nonKanjiParts.map(p => escapeRegExp(toHira(p))).join('(.+?)') + '$';
                    const match = toHira(kWord).match(new RegExp(regexStr));
                    if (match) {
                        // Extract the matched groups into an array
                        const groups = [];
                        for (let j = 0; j < kanjiParts.length; j++) {
                            groups.push(match[j+1]);
                        }

                        // Heuristic: Resolve boundary ambiguity when a delimiter matched too early.
                        // If groups[j+1] starts with nonKanjiParts[j+1], it means the delimiter was eaten by groups[j]
                        // e.g. baseText="若者の読書量", kanaText="わかもののどくしょりょう"
                        // groups[0]="わかも", delimiter="の", groups[1]="のどくしょりょう"
                        // Since groups[1] starts with delimiter "の", we transfer "の" to groups[0].
                        for (let j = 0; j < kanjiParts.length - 1; j++) {
                            const delim = toHira(nonKanjiParts[j+1]);
                            if (delim && groups[j+1].startsWith(delim)) {
                                groups[j] = groups[j] + delim;
                                groups[j+1] = groups[j+1].slice(delim.length);
                            }
                        }

                        let result = '';
                        for (let j = 0; j < kanjiParts.length; j++) {
                            const cleanKana = groups[j].replace(/（[^）]+）/g, '').replace(/\([^)]+\)/g, '');
                            result += nonKanjiParts[j] + `${kanjiParts[j]}(${cleanKana})`;
                        }
                        return result + nonKanjiParts[nonKanjiParts.length - 1];
                    }
                }
            } catch(e) {}
            return bWord;
        });
        return mapped.join(' ');
    }
    return baseText;
};

const passage = "最近の調査で、若者の読書量が減っていることが分かりました。";
const pronunciation = "さいきんのちょうさで、わかもののどくしょりょうがへっていることがわかりました。";

const cleanedPassage = passage.replace(/[()]/g, '');
const cleanedPronunciation = pronunciation.replace(/[^\S\n]+/g, '');

const result = formatWithFurigana(cleanedPassage, cleanedPronunciation, true);
console.log("\nFormatWithFurigana Result:\n", result);
