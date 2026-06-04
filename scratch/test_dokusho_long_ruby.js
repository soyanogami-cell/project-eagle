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
                        const groups = [];
                        for (let j = 0; j < kanjiParts.length; j++) {
                            groups.push(match[j+1]);
                        }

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
    return baseText + " (failed length check: " + bWords.length + " vs " + kWords.length + ")";
};

const passage = `最近の調査によると、日本人の読書量は年々減少しているという。特に若い世代では、一か月に1冊も本を読まない人が半数を超えているそうだ。忙しいから、動画のほうが楽だから、といった理由が多い。

しかし、読書には動画やSNSでは得られない効果がある。まず、本を読むことで語彙が増え、文章を書く力が向上する。また、小説を読むと、登場人物の気持ちを想像するので、人の気持ちを理解する力、つまり「共感力」が育つと言われている。さらに、読書は集中力を高める効果もある。スマートフォンの通知に邪魔されることなく、一つの物語に没頭する時間は、脳にとっても良い休息になるのだ。

もちろん、動画にも良い面はある。短時間で多くの情報を得られるし、映像で理解しやすい内容もある。しかし、深く考える力や想像力を養うためには、やはり読書が欠かせない。

忙しい毎日の中で、1日10分でも本を読む時間を作ってみてほしい。最初は短い本やエッセイから始めてもいい。読書の習慣が、きっとあなたの人生を豊かにしてくれるはずだ。`;

const pronunciation = `さいきんのちょうさによると、にほんじんのどくしょりょうはねんねんげんしょうしているという。とくにわかいせだいでは、いっかげつに1さつもほんをよまないひとがはんすうをこえているそうだ。いそがしいから、どうがのほうがらくだから、といったりゆうがおおい。

しかし、どくしょにはどうがやSNSではえられないこうかがある。まず、ほんをよむことでごいがふえ、ぶんしょうをかくちからがこうじょうする。また、しょうせつをよむと、とうじょうじんぶつのきもちをそうぞうするので、ひとのきもちをりかいするりょく、つまり「きょうかんりょく」がそだつといわれている。さらに、どくしょはしゅうちゅうりょくをたかめるこうかもある。スマートフォンのつうちにじゃまされることなく、ひとつのものがたりにぼっとうするじかんは、のうにとってもよいきゅうそくになるのだ。

もちろん、どうがにもよいめんはある。たんじかんでおおくのじょうほうをえられるし、えいぞうでりかいしやすいないようもある。しかし、ふかくかんがえるりょくやそうぞうりょくをやしなうためには、やはりどくしょがかかせない。

いそがしいまいにちのなかで、1にち10ふんでもほんをよむじかんをつくってみてほしい。さいしょはみじかいほんやエッセイからはじめてもいい。どくしょのしゅうかんが、きっとあなたのじんせいをゆたかにしてくれるはずだ。`;

const cleanedPassage = passage.replace(/[()]/g, '');
const cleanedPronunciation = pronunciation.replace(/[^\S\n]+/g, '');

const result = formatWithFurigana(cleanedPassage, cleanedPronunciation, true);
console.log("\nFormatWithFurigana Result:\n", result);
