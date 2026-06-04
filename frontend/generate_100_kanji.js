const fs = require('fs');
const path = require('path');

const newKanjiData = [
  { kanji: ['世界'], hiragana: ['せかい'], english: ['world', 'society', 'universe'] },
  { kanji: ['政治'], hiragana: ['せいじ'], english: ['politics', 'government'] },
  { kanji: ['教育'], hiragana: ['きょういく'], english: ['education', 'teaching', 'schooling'] },
  { kanji: ['教室'], hiragana: ['きょうしつ'], english: ['classroom'] },
  { kanji: ['料理'], hiragana: ['りょうり'], english: ['cooking', 'cuisine', 'meal'] },
  { kanji: ['旅行'], hiragana: ['りょこう'], english: ['travel', 'trip', 'journey'] },
  { kanji: ['地理'], hiragana: ['ちり'], english: ['geography'] },
  { kanji: ['説明'], hiragana: ['せつめい'], english: ['explanation', 'description'] },
  { kanji: ['小説'], hiragana: ['しょうせつ'], english: ['novel', 'short story', 'story'] },
  { kanji: ['質問'], hiragana: ['しつもん'], english: ['question', 'inquiry'] },
  { kanji: ['問題'], hiragana: ['もんだい'], english: ['problem', 'question', 'trouble'] },
  { kanji: ['話題'], hiragana: ['わだい'], english: ['topic', 'subject', 'matter'] },
  { kanji: ['宿題'], hiragana: ['しゅくだい'], english: ['homework', 'assignment'] },
  { kanji: ['留学生'], hiragana: ['りゅうがくせい'], english: ['international student', 'foreign student'] },
  { kanji: ['生活'], hiragana: ['せいかつ'], english: ['daily life', 'living', 'livelihood'] },
  { kanji: ['活動'], hiragana: ['かつどう'], english: ['activity', 'action'] },
  { kanji: ['動物'], hiragana: ['どうぶつ'], english: ['animal', 'beast'] },
  { kanji: ['建物'], hiragana: ['たてもの'], english: ['building', 'structure'] },
  { kanji: ['荷物'], hiragana: ['にもつ'], english: ['luggage', 'baggage', 'package', 'parcel'] },
  { kanji: ['洋服'], hiragana: ['ようふく'], english: ['western clothes', 'clothes', 'clothing'] },
  { kanji: ['和服'], hiragana: ['わふく'], english: ['japanese clothes', 'traditional clothes'] },
  { kanji: ['着物'], hiragana: ['きもの'], english: ['kimono'] },
  { kanji: ['上着'], hiragana: ['うわぎ'], english: ['jacket', 'coat', 'outerwear'] },
  { kanji: ['下着'], hiragana: ['したぎ'], english: ['underwear', 'underclothes'] },
  { kanji: ['時計'], hiragana: ['とけい'], english: ['watch', 'clock', 'timepiece'] },
  { kanji: ['計画'], hiragana: ['けいかく'], english: ['plan', 'project', 'schedule'] },
  { kanji: ['運転'], hiragana: ['うんてん'], english: ['driving', 'operation'] },
  { kanji: ['自転車'], hiragana: ['じてんしゃ'], english: ['bicycle', 'bike'] },
  { kanji: ['自動車'], hiragana: ['じどうしゃ'], english: ['automobile', 'car', 'vehicle'] },
  { kanji: ['地下鉄'], hiragana: ['ちかてつ'], english: ['subway', 'underground train', 'tube'] },
  { kanji: ['住所'], hiragana: ['じゅうしょ'], english: ['address', 'residence'] },
  { kanji: ['場所'], hiragana: ['ばしょ'], english: ['place', 'location', 'spot'] },
  { kanji: ['近所'], hiragana: ['きんじょ'], english: ['neighborhood', 'vicinity'] },
  { kanji: ['台所'], hiragana: ['だいどころ'], english: ['kitchen'] },
  { kanji: ['家族'], hiragana: ['かぞく'], english: ['family', 'members of a family'] },
  { kanji: ['親族'], hiragana: ['しんぞく'], english: ['relatives', 'relations'] },
  { kanji: ['両親'], hiragana: ['りょうしん'], english: ['parents', 'both parents'] },
  { kanji: ['兄弟'], hiragana: ['きょうだい'], english: ['siblings', 'brothers and sisters', 'brothers'] },
  { kanji: ['姉妹'], hiragana: ['しまい'], english: ['sisters'] },
  { kanji: ['夫婦'], hiragana: ['ふうふ'], english: ['married couple', 'husband and wife'] },
  { kanji: ['主人'], hiragana: ['しゅじん'], english: ['husband', 'master', 'owner'] },
  { kanji: ['食事'], hiragana: ['しょくじ'], english: ['meal', 'dining'] },
  { kanji: ['朝食'], hiragana: ['ちょうしょく'], english: ['breakfast', 'morning meal'] },
  { kanji: ['昼食'], hiragana: ['ちゅうしょく'], english: ['lunch', 'midday meal'] },
  { kanji: ['夕食'], hiragana: ['ゆうしょく'], english: ['dinner', 'evening meal'] },
  { kanji: ['飲食'], hiragana: ['いんしょく'], english: ['eating and drinking', 'food and drink'] },
  { kanji: ['薬局'], hiragana: ['やっきょく'], english: ['pharmacy', 'drugstore'] },
  { kanji: ['郵便局'], hiragana: ['ゆうびんきょく'], english: ['post office'] },
  { kanji: ['放送局'], hiragana: ['ほうそうきょく'], english: ['broadcasting station', 'station'] },
  { kanji: ['銀行'], hiragana: ['ぎんこう'], english: ['bank'] },
  { kanji: ['銀メダル'], hiragana: ['ぎんめだる'], english: ['silver medal'] },
  { kanji: ['映画'], hiragana: ['えいが'], english: ['movie', 'film'] },
  { kanji: ['映画館'], hiragana: ['えいがかん'], english: ['movie theater', 'cinema'] },
  { kanji: ['旅館'], hiragana: ['りょかん'], english: ['japanese inn', 'traditional inn'] },
  { kanji: ['大使館'], hiragana: ['たいしかん'], english: ['embassy'] },
  { kanji: ['美術館'], hiragana: ['びじゅつかん'], english: ['art museum', 'art gallery'] },
  { kanji: ['博物館'], hiragana: ['はくぶつかん'], english: ['museum'] },
  { kanji: ['動物園'], hiragana: ['どうぶつえん'], english: ['zoo', 'zoological garden'] },
  { kanji: ['公園'], hiragana: ['こうえん'], english: ['park', 'public park'] },
  { kanji: ['庭園'], hiragana: ['ていえん'], english: ['garden', 'landscape garden'] },
  { kanji: ['病院'], hiragana: ['びょういん'], english: ['hospital', 'clinic'] },
  { kanji: ['病気'], hiragana: ['びょうき'], english: ['illness', 'disease', 'sickness'] },
  { kanji: ['体温'], hiragana: ['たいおん'], english: ['body temperature'] },
  { kanji: ['気温'], hiragana: ['きおん'], english: ['air temperature', 'temperature'] },
  { kanji: ['空港'], hiragana: ['くうこう'], english: ['airport'] },
  { kanji: ['港'], hiragana: ['みなと'], english: ['port', 'harbor'] },
  { kanji: ['特急'], hiragana: ['とっきゅう'], english: ['limited express', 'express'] },
  { kanji: ['交通'], hiragana: ['こうつう'], english: ['traffic', 'transportation'] },
  { kanji: ['普通'], hiragana: ['ふつう'], english: ['normal', 'ordinary', 'local train', 'regular'] },
  { kanji: ['特別'], hiragana: ['とくべつ'], english: ['special', 'particular', 'extraordinary'] },
  { kanji: ['別れる'], hiragana: ['わかれる'], english: ['to part', 'to separate', 'to break up'] },
  { kanji: ['洗濯'], hiragana: ['せんたく'], english: ['laundry', 'washing'] },
  { kanji: ['掃除'], hiragana: ['そうじ'], english: ['cleaning', 'sweeping'] },
  { kanji: ['授業'], hiragana: ['じゅぎょう'], english: ['class', 'lesson', 'lecture'] },
  { kanji: ['工業'], hiragana: ['こうぎょう'], english: ['manufacturing industry', 'industry'] },
  { kanji: ['農業'], hiragana: ['のうぎょう'], english: ['agriculture', 'farming'] },
  { kanji: ['商業'], hiragana: ['しょうぎょう'], english: ['commerce', 'trade', 'business'] },
  { kanji: ['夜行'], hiragana: ['やこう'], english: ['night train', 'night flight', 'night travel'] },
  { kanji: ['会社'], hiragana: ['かいしゃ'], english: ['company', 'corporation', 'workplace'] },
  { kanji: ['社会'], hiragana: ['しゃかい'], english: ['society', 'public', 'world'] },
  { kanji: ['社長'], hiragana: ['しゃちょう'], english: ['company president', 'president', 'manager'] },
  { kanji: ['部長'], hiragana: ['ぶちょう'], english: ['department manager', 'head of department'] },
  { kanji: ['店長'], hiragana: ['てんちょう'], english: ['store manager', 'shop manager'] },
  { kanji: ['市長'], hiragana: ['しちょう'], english: ['mayor'] },
  { kanji: ['市民'], hiragana: ['しみん'], english: ['citizen', 'public'] },
  { kanji: ['住民'], hiragana: ['じゅうみん'], english: ['resident', 'inhabitant', 'population'] },
  { kanji: ['意見'], hiragana: ['いけん'], english: ['opinion', 'view', 'comment'] },
  { kanji: ['用意'], hiragana: ['ようい'], english: ['preparation', 'arrangements', 'getting ready'] },
  { kanji: ['用事'], hiragana: ['ようじ'], english: ['errand', 'business', 'things to do'] },
  { kanji: ['工場'], hiragana: ['こうじょう'], english: ['factory', 'plant', 'mill'] },
  { kanji: ['工学'], hiragana: ['こうがく'], english: ['engineering'] },
  { kanji: ['科学'], hiragana: ['かがく'], english: ['science'] },
  { kanji: ['化学'], hiragana: ['かがく'], english: ['chemistry'] },
  { kanji: ['数学'], hiragana: ['すうがく'], english: ['mathematics', 'math'] },
  { kanji: ['算数'], hiragana: ['さんすう'], english: ['arithmetic'] },
  { kanji: ['計算'], hiragana: ['けいさん'], english: ['calculation', 'reckoning', 'count'] },
  { kanji: ['画家'], hiragana: ['がか'], english: ['painter', 'artist'] },
  { kanji: ['作家'], hiragana: ['さっか'], english: ['author', 'writer', 'novelist'] },
  { kanji: ['小説家'], hiragana: ['しょうせつか'], english: ['novelist', 'fiction writer'] },
  { kanji: ['音楽家'], hiragana: ['おんがくか'], english: ['musician'] },
  { kanji: ['写真'], hiragana: ['しゃしん'], english: ['photograph', 'photo', 'picture'] },
  { kanji: ['真ん中'], hiragana: ['まんなか'], english: ['center', 'middle', 'heart'] },
  { kanji: ['家内'], hiragana: ['かない'], english: ['one\'s own wife', 'wife'] },
  { kanji: ['以内'], hiragana: ['いない'], english: ['within', 'inside of', 'less than'] },
  { kanji: ['以外'], hiragana: ['いがい'], english: ['except', 'with the exception of', 'other than'] },
  { kanji: ['以上'], hiragana: ['いじょう'], english: ['more than', 'over', 'this is all'] },
  { kanji: ['以下'], hiragana: ['いか'], english: ['less than', 'under', 'below'] },
  { kanji: ['以前'], hiragana: ['いぜん'], english: ['previously', 'before', 'ago'] },
  { kanji: ['以後'], hiragana: ['いご'], english: ['after that', 'from now on', 'hereafter'] }
];

const filePath = path.join(__dirname, 'src', 'data', 'questions_n4_kanji.js');
let content = fs.readFileSync(filePath, 'utf-8');

// Find the last index of '}' to append before the closing "];"
const lastItemIndex = content.lastIndexOf('}');
if (lastItemIndex !== -1) {
    let startContent = content.substring(0, lastItemIndex + 1);
    
    let injectedStr = ",\n";
    let startId = 51; // Hardcoded start after n4_k_50
    
    newKanjiData.forEach((item, i) => {
        const id = `n4_k_${startId + i}`;
        
        const kanjiStr = item.kanji.map(x => `'${x}'`).join(', ');
        const hiraganaStr = item.hiragana.map(x => `'${x}'`).join(', ');
        const englishStr = item.english.map(x => `'${x.replace(/'/g, "\\'")}'`).join(', ');
        
        injectedStr += `  { id: '${id}', type: 'kanji', kanji: [${kanjiStr}], hiragana: [${hiraganaStr}], english: [${englishStr}] }`;
        if (i < newKanjiData.length - 1) {
            injectedStr += ",\n";
        }
    });
    
    injectedStr += "\n];\n";
    
    fs.writeFileSync(filePath, startContent + injectedStr, 'utf-8');
    console.log(`Successfully appended ${newKanjiData.length} items to questions_n4_kanji.js!`);
} else {
    console.error("Could not find insertion point.");
}
