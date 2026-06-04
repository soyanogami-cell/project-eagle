import { getDisplayText } from './src/utils/textUtils.js';

const q = { 
  id: 'eng_l2_u3_4', 
  english: ["[Do](V) [you](S) [accept](V) [credit cards](O)?", "[Can](V) [I](S) [pay](V) [by](P) [credit card](O)?"], 
  kanji: ["クレジットカードは使えますか？"], 
  hiragana: ["くれじっとかーどはつかえますか？"], 
  type: 'sentence', 
  mode: 'JP_TO_EN',
  direction: 'ja-to-en' // what qDirection gives
};

console.log("With direction ja-to-en:", getDisplayText(q));

const q2 = { ...q, direction: 'en-to-ja' };
console.log("With direction en-to-ja:", getDisplayText(q2));

const q3 = { ...q, direction: undefined };
console.log("With direction undefined:", getDisplayText(q3));
