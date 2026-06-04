import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataPath = path.join(__dirname, 'frontend/src/data/questions_n4_syntax.js');
let dataContent = fs.readFileSync(dataPath, 'utf8');

const replacements = [
    { s: 'あした', r: '明日(あした)' },
    { s: 'でかけません', r: '出(で)かけません' },
    { s: 'あめ', r: '雨(あめ)' },
    { s: 'ふる', r: '降(ふ)る' },
    { s: 'ふって', r: '降(ふ)って' },
    { s: 'かれ', r: '彼(かれ)' },
    { s: 'びょうき', r: '病気(びょうき)' },
    { s: 'かいしゃ', r: '会社(かいしゃ)' },
    { s: 'やすみました', r: '休(やす)みました' },
    { s: 'やすみのひ', r: '休(やす)みの日(ひ)' },
    { s: 'にほんご', r: '日本語(にほんご)' },
    { s: 'にほん', r: '日本(にほん)' },
    { s: 'じょうずに', r: '上手(じょうず)に' },
    { s: 'べんきょう', r: '勉強(べんきょう)' },
    { s: 'まど', r: '窓(まど)' },
    { s: 'あけた', r: '開(あ)けた' },
    { s: 'あけて', r: '開(あ)けて' },
    { s: 'ねて', r: '寝(ね)て' },
    { s: 'ねた', r: '寝(ね)た' },
    { s: 'ねむって', r: '眠(ねむ)って' },
    { s: 'ねました', r: '寝(ね)ました' },
    { s: 'かんじ', r: '漢字(かんじ)' },
    { s: 'かきかた', r: '書(か)き方(かた)' },
    { s: 'おしえて', r: '教(おし)えて' },
    { s: 'ほん', r: '本(ほん)' },
    { s: 'よんだり', r: '読(よ)んだり' },
    { s: 'よむ', r: '読(よ)む' },
    { s: 'おんがく', r: '音楽(おんがく)' },
    { s: 'きいたり', r: '聞(き)いたり' },
    { s: 'いそがしい', r: '忙(いそが)しい' },
    { s: 'いそがし', r: '忙(いそが)し' },
    { s: 'まいにち', r: '毎日(まいにち)' },
    { s: 'れんしゅう', r: '練習(れんしゅう)' },
    { s: 'はなせる', r: '話(はな)せる' },
    { s: 'すこし', r: '少(すこ)し' },
    { s: 'わたし', r: '私(わたし)' },
    { s: 'せんせい', r: '先生(せんせい)' },
    { s: 'ふくしゅう', r: '復習(ふくしゅう)' },
    { s: 'えいが', r: '映画(えいが)' },
    { s: 'あいだ', r: '間(あいだ)' },
    { s: 'ごはん', r: 'ご飯(はん)' },
    { s: 'たべた', r: '食(た)べた' },
    { s: 'たべる', r: '食(た)べる' },
    { s: 'あとで', r: '後(あと)で' },
    { s: 'くすり', r: '薬(くすり)' },
    { s: 'のみます', r: '飲(の)みます' },
    { s: 'のみ\\s', r: '飲(の)み ' },
    { s: 'えき', r: '駅(えき)' },
    { s: 'いく', r: '行(い)く' },
    { s: 'いかなく', r: '行(い)かなく' },
    { s: 'いこう', r: '行(い)こう' },
    { s: 'いった', r: '行(い)った' },
    { s: 'とちゅう', r: '途中(とちゅう)' },
    { s: 'ともだち', r: '友達(ともだち)' },
    { s: 'あった', r: '会(あ)った' },
    { s: 'ごご', r: '午後(ごご)' },
    { s: 'きみ', r: '君(きみ)' },
    { s: 'あたらしい', r: '新(あたら)しい' },
    { s: 'くるま', r: '車(くるま)' },
    { s: 'かう', r: '買(か)う' },
    { s: 'きょう\\s', r: '今日(きょう) ' },
    { s: 'きょうは', r: '今日(きょう)は' },
    { s: 'おさけ', r: 'お酒(さけ)' },
    { s: 'どあ', r: 'ドア' },
    { s: 'しゅくだい', r: '宿題(しゅくだい)' },
    { s: 'ぜんぶ', r: '全部(ぜんぶ)' },
    { s: 'りょこう', r: '旅行(りょこう)' },
    { s: 'じゅんび', r: '準備(じゅんび)' },
    { s: 'きのう', r: '昨日(きのう)' },
    { s: 'はは', r: '母(はは)' },
    { s: 'ぜったいに', r: '絶対(ぜったい)に' },
    { s: 'むり', r: '無理(むり)' },
    { s: 'おかね', r: 'お金(かね)' },
    { s: 'ためる', r: '貯(た)める' },
    { s: 'はたらきます', r: '働(はたら)きます' },
    { s: 'やくそくした', r: '約束(やくそく)した' },
    { s: 'きませんでした', r: '来(き)ませんでした' },
    { s: 'しゃしん', r: '写真(しゃしん)' },
    { s: 'とらない', r: '撮(と)らない' },
    { s: 'らいねん', r: '来年(らいねん)' },
    { s: 'おもいます', r: '思(おも)います' },
    { s: 'へや', r: '部屋(へや)' },
    { s: 'そうじ', r: '掃除(そうじ)' },
    { s: 'けっこん', r: '結婚(けっこん)' },
    { s: 'さむくなる', r: '寒(さむ)くなる' },
    { s: 'ただしく', r: '正(ただ)しく' },
    { s: 'およぐ', r: '泳(およ)ぐ' },
    { s: 'かぜ', r: '風邪(かぜ)' },
    { s: 'ひかない', r: '引(ひ)かない' },
    { s: 'ちゅうい', r: '注意(ちゅうい)' },
    { s: 'だいじょうぶ', r: '大丈夫(だいじょうぶ)' },
    { s: 'やさい', r: '野菜(やさい)' },
    { s: 'おけば', r: '置(お)けば' },
    { s: 'がくせい', r: '学生(がくせい)' },
    { s: 'じしょ', r: '辞書(じしょ)' },
    { s: 'つかって', r: '使(つか)って' },
    { s: 'てつだって', r: '手伝(てつだ)って' },
    { s: 'たのんで', r: '頼(たの)んで' },
    { s: 'はやく', r: '早(はや)く' },
    { s: 'つかれて', r: '疲(つか)れて' },
    { s: 'よてい', r: '予定(よてい)' }
];

async function applyKanji() {
    let result = dataContent;
    
    // Sort replacements by length to avoid partial matches
    replacements.sort((a, b) => b.s.length - a.s.length);

    // Apply to display, choices, and hiragana fields
    const lineRegex = /^(.*?(?:display|choices|hiragana)\s*:\s*)(.*)(,?)$/gm;
    
    result = result.replace(lineRegex, (match, prefix, content, suffix) => {
        let newContent = content;
        for (const rep of replacements) {
            const escapedS = rep.s.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
            // Match anything in parenthesis OR the target string
            const regex = new RegExp(`\\([^)]*\\)|${escapedS}`, 'g');
            newContent = newContent.replace(regex, (m) => {
                if (m.startsWith('(')) return m; // Skip anything inside parenthesis
                return rep.r;
            });
        }
        return prefix + newContent + suffix;
    });

    // Special fix for 'ださ' -> '出(だ)さ' since it's short
    result = result.replace(/'ださ'/g, "'出(だ)さ'");
    result = result.replace(/を ださ なければ/g, "を 出(だ)さ なければ");

    // Rewrite answers array to strictly match the new choices
    // This requires executing the code or simple parsing
    fs.writeFileSync(dataPath, result, 'utf8');
}

applyKanji();
console.log("Dictionary injected.");
