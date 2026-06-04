import { formatWithFurigana } from './utils/textUtils.js';

test('formatWithFurigana handles complex Japanese particle alignment without dynamic ruby match issues', () => {
    const baseText = "最近の調査で、若者の読書量が減っていることが分かりました。";
    const kanaText = "さいきんのちょうさで、わかもののどくしょりょうがへっていることがわかりました。";
    const expected = "最近(さいきん)の調査(ちょうさ)で 、 若者(わかもの)の読書量(どくしょりょう)が減(へ)っていることが分(わ)かりました 。";
    const result = formatWithFurigana(baseText, kanaText, true);
    expect(result.trim()).toBe(expected);
});

test('formatWithFurigana handles alphanumeric characters, percents, and counter characters (ヶ/ゖ) with wildcards', () => {
    const baseText = "1ヶ月に全く本を読まないと答えた人は約50%で、その理由の多くは「スマートフォンで動画やSNSを見るのに忙しいから」でした。";
    const kanaText = "いっかげつにまったくほんをよまないとこたえたひとはやくごじゅっぱーせんとで、そのりゆうのおおくは「すまーとふぉんでどうがやえすえぬえすをみるのにいそがしいから」でした。";
    const expected = "1ヶ月(いっかげつ)に全(まった)く本(ほん)を読(よ)まないと答(こた)えた人(ひと)は約(や)50%で 、 その理由(りゆう)の多(おお)くは「スマートフォンで動画(どうが)やSNSを見(み)るのに忙(いそが)しいから」でした 。";
    const result = formatWithFurigana(baseText, kanaText, true);
    expect(result.trim()).toBe(expected);
});

