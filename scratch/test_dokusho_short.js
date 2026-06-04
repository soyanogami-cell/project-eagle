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
                    const regexStr = '^' + nonKanjiParts.map(p => {
                        const hiraP = toHira(p);
                        const escaped = escapeRegExp(hiraP);
                        return escaped.replace(/[a-zA-Z0-9%ヶゖ]+/g, '.*?');
                    }).join('(.+?)') + '$';
                    
                    const match = toHira(kWord).match(new RegExp(regexStr));
                    if (match) {
                        let result = '';
                        let groups = match.slice(1);
                        for (let j = 0; j < kanjiParts.length - 1; j++) {
                            const delim = toHira(nonKanjiParts[j+1]);
                            if (delim && groups[j+1].startsWith(delim)) {
                                groups[j] = groups[j] + delim;
                                groups[j+1] = groups[j+1].slice(delim.length);
                            }
                        }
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

const passage = "最近の調査で、若者の読書量が減っていることが分かりました。1ヶ月に全く本を読まないと答えた人は約50%で、その理由の多くは「スマートフォンで動画やSNSを見るのに忙しいから」でした。しかし、電子書籍でなら読むという人も増えており、紙の本を持つ人が減っているだけで、文字を読む習慣が完全になくなったわけではありません。";
const pronunciation = "さいきんのちょうさで、わかもののどくしょりょうがへっていることがわかりました。いっかげつにまったくほんをよまないとこたえたひとはやくごじゅっぱーせんとで、そのりゆうのおおくは「すまーとふぉんでどうがやえすえぬえすをみるのにいそがしいから」でした。しかし、でんししょせきでならよむというひともふえており、かみのほんをもつひとがへっているだけで、もじをよむしゅうかんがかんぜんになくなったわけではありません。";

console.log(formatWithFurigana(passage, pronunciation, true));
