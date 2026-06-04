const fs = require('fs');
const path = require('path');

const meaningFile = path.join(__dirname, '..', 'frontend', 'src', 'data', 'n2_kanji_daily_meaning.js');
const readingFile = path.join(__dirname, '..', 'frontend', 'src', 'data', 'n2_kanji_daily_reading.js');

const explanationMap = {
    "芝生": {
        en: "The kanji 芝生 (しばふ) means 'lawn' or 'grass'. Example: 'We sat on the lawn in the park and had a picnic.'",
        ja: "漢字「芝生（しばふ）」は「芝生、芝生のある場所」を意味します。例文：「公園の芝生に座ってピクニックをした。」"
    },
    "迷子": {
        en: "The word 迷子 (まいご) means 'lost child' or 'getting lost'. Example: 'I got lost in the department store.'",
        ja: "単語「迷子（まいご）」は「道に迷った子供、迷うこと」を意味します。例文：「デパートで迷子になってしまった。」"
    },
    "豊富": {
        en: "The word 豊富 (ほうふ) means 'abundant', 'wealthy', or 'plentiful'. Example: 'This region has abundant water resources.'",
        ja: "単語「豊富（ほうふ）」は「豊かでたくさんあること」を意味します。例文：「この地域は水資源が豊富だ。」"
    },
    "貧しい": {
        en: "The adjective 貧しい (まずしい) means 'poor', 'needy', or 'impoverished'. Example: 'He grew up in a poor family but succeeded through hard work.'",
        ja: "形容詞「貧しい（まずしい）」は「貧乏であること、恵まれていないこと」を意味します。例文：「彼は貧しい家庭で育ちましたが、努力して成功しました。」"
    },
    "拾う": {
        en: "The verb 拾う (ひろう) means 'to pick up' or 'to gather'. Example: 'I picked up a wallet on the street and handed it to the police.'",
        ja: "動詞「拾う（ひろう）」は「落ちているものを手に取る、拾得する」を意味します。例文：「道でお財布を拾ったので警察に届けた。」"
    },
    "泥棒": {
        en: "The word 泥棒 (どろぼう) means 'thief' or 'burglar'. Example: 'A thief broke in while we were not at home.'",
        ja: "単語「泥棒（どろぼう）」は「他人の物を盗む人、空き巣」を意味します。例文：「留守の間に泥棒に入られた。」"
    },
    "零れる": {
        en: "The verb 零れる (こぼれる) means 'to spill' or 'to overflow'. Example: 'Water spilled out of the cup.'",
        ja: "動詞「零れる（こぼれる）」は「液体などが容器からあふれ出る」を意味します。例文：「コップから水が零れてしまった。」"
    },
    "両替": {
        en: "The noun/verb 両替 (りょうがえ) means 'money exchange' or 'currency exchange'. Example: 'I exchanged money for dollars at the airport before the trip.'",
        ja: "名詞・動詞「両替（りょうがえ）」は「ある通貨を別の通貨に換えること」を意味します。例文：「旅行の前に空港でドルを両替した。」"
    },
    "怒り": {
        en: "The noun 怒り (いかり) means 'anger', 'rage', or 'wrath'. Example: 'I felt anger at his irresponsible attitude.'",
        ja: "名詞「怒り（いかり）」は「怒る感情、立腹」を意味します。例文：「彼の無責任な態度に怒りを感じた。」"
    },
    "順番": {
        en: "The noun 順番 (じゅんばん) means 'order' or 'turn'. Example: 'Please maintain the order and line up in a single file.'",
        ja: "名詞「順番（じゅんばん）」は「並び順、回ってくる番」を意味します。例文：「順番を守って一列に並んでください。」"
    },
    "皮膚": {
        en: "The noun 皮膚 (ひふ) means 'skin'. Example: 'In winter, it's dry and the skin tends to get itchy.'",
        ja: "名詞「皮膚（ひふ）」は「体の表面を覆う皮、肌」を意味します。例文：「冬は乾燥して皮膚が痒くなりやすい。」"
    },
    "募集": {
        en: "The noun/verb 募集 (ぼしゅう) means 'recruitment', 'hiring', or 'taking applications'. Example: 'The recruitment for new part-time jobs has been announced.'",
        ja: "名詞・動詞「募集（ぼしゅう）」は「人員や応募者を募ること」を意味します。例文：「新しいアルバイトの募集が発表された。」"
    },
    "渋滞": {
        en: "The noun/verb 渋滞 (じゅうたい) means 'traffic jam' or 'congestion'. Example: 'The highway is congested due to an accident.'",
        ja: "名詞・動詞「渋滞（じゅうたい）」は「交通が滞り、車が動かなくなること」を意味します。例文：「事故の影響で高速道路が渋滞している。」"
    },
    "清潔": {
        en: "The adjective/noun 清潔 (せいけつ) means 'clean' or 'hygienic'. Example: 'This hotel room is very clean.'",
        ja: "形容動詞「清潔（せいけつ）」は「汚れておらず、きれいで衛生的であること」を意味します。例文：「このホテルの部屋はとても清潔だ。」"
    },
    "面倒": {
        en: "The noun/adjective 面倒 (めんどう) means 'trouble', 'bother', or 'taking care of someone'. Example: 'Taking care of a dog is fun, but sometimes it is tough.'",
        ja: "名詞・形容動詞「面倒（めんどう）」は「厄介ごと、または世話をすること」を意味します。例文：「犬の面倒を見るのは楽しいが、時々大変だ。」"
    }
};

function injectExplanations(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    
    // Parse the file. We can strip imports and convert to module.exports to read, then serialize back
    let cleanCode = content.replace(/import\s+[\s\S]+?from\s+['"].+?['"];?/g, '');
    cleanCode = cleanCode
        .replace(/export const (\w+) =/g, 'const $1 =')
        .replace(/export default/g, '');

    const varMatches = content.match(/export const (\w+) =/g);
    const varName = varMatches[0].replace('export const ', '').replace(' =', '').trim();
    cleanCode += `\nmodule.exports = { ${varName} };`;

    const tempFileName = `temp_inject_${Date.now()}.cjs`;
    const tempPath = path.join(__dirname, tempFileName);
    fs.writeFileSync(tempPath, cleanCode, 'utf8');

    const dataModule = require(tempPath);
    fs.unlinkSync(tempPath);

    const questions = dataModule[varName];

    // Inject explanations
    questions.forEach(q => {
        const kanjiVal = q.kanji[0];
        const exp = explanationMap[kanjiVal];
        if (exp) {
            q.explanation = exp;
        }
    });

    // Serialize back to file matching the exact formatting
    let output = `export const ${varName} = [\n`;
    questions.forEach((q, idx) => {
        output += `    {\n`;
        output += `        id: "${q.id}", type: "${q.type}", `;
        if (q.mode) output += `mode: "${q.mode}", `;
        output += `tags: ${JSON.stringify(q.tags)},\n`;
        output += `        kanji: ${JSON.stringify(q.kanji)}, options: ${JSON.stringify(q.options)}, hiragana: ${JSON.stringify(q.hiragana)},\n`;
        output += `        english: ${JSON.stringify(q.english)},\n`;
        output += `        exampleSentence: "${q.exampleSentence}", exampleTranslation: "${q.exampleTranslation}",\n`;
        output += `        explanation: {\n`;
        output += `            en: ${JSON.stringify(q.explanation.en)},\n`;
        output += `            ja: ${JSON.stringify(q.explanation.ja)}\n`;
        output += `        }\n`;
        output += `    }${idx === questions.length - 1 ? '' : ','}\n`;
    });
    output += `];\n`;

    fs.writeFileSync(filePath, output, 'utf8');
    console.log(`✅ Successfully injected explanations into ${path.basename(filePath)}`);
}

injectExplanations(meaningFile);
injectExplanations(readingFile);
