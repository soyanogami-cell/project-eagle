import { formatWithFurigana } from './utils/textUtils.js';

const baseText = "この文章によると、来月から何が変わるか。";
const kanaText = "この文章(ぶんしょう)によると、来月(らいげつ)から何(なに)が変(か)わるか。";

console.log(formatWithFurigana(baseText, kanaText, true));
