const formatWithFurigana = (baseText, kanaText, showFurigana = true) => {
    if (!showFurigana || !baseText || !kanaText) return baseText;
    if (!/[\u4e00-\u9faf\u3005]/.test(baseText)) return baseText; 

    const toHira = (str) => str.replace(/[\u30a1-\u30f6]/g, m => String.fromCharCode(m.charCodeAt(0) - 0x60));
    const pad = (s) => s.replace(/([。、！？!?\n])/g, ' $1 ').replace(/\s+/g, ' ').trim();
    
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
                        let result = '';
                        for (let j = 0; j < kanjiParts.length; j++) result += nonKanjiParts[j] + `${kanjiParts[j]}(${match[j+1]})`;
                        return result + nonKanjiParts[nonKanjiParts.length - 1];
                    }
                }
            } catch(e) {}
            return `${bWord}(${kWord})`;
        });
        return mapped.join(' ');
    }
    return baseText + " (length match failed)";
};

const q1_jp = "このプロジェクトが大成功したのは、チームの皆様の協力の（　　　）。";
const q1_hi = "このプロジェクトがだいせいこうしたのは、チームのみなさまのきょうりょくの（　　　）。";
console.log("Q1:\n" + formatWithFurigana(q1_jp, q1_hi, true));

const q2_jp = "昨日、冷たいジュースをたくさん飲んだ（　　　）、今日はお腹が痛い。";
const q2_hi = "きのう、つめたいジュースをたくさんのんだ（　　　）、きょうはおなかがいたい。";
console.log("Q2:\n" + formatWithFurigana(q2_jp, q2_hi, true));
