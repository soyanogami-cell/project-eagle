const { getDisplayText } = require('./src/utils/textUtils');
const q = { id: 'eng_l2_u3_4', english: ["[Do](V) [you](S) [accept](V) [credit cards](O)?", "[Can](V) [I](S) [pay](V) [by](P) [credit card](O)?"], kanji: ["クレジットカードは使えますか？"], hiragana: ["くれじっとかーどはつかえますか？"], type: 'sentence', mode: 'JP_TO_EN' };
console.log(getDisplayText(q));
