const fs = require('fs');
const path = require('path');

const targetPath = path.join(__dirname, 'src', 'data', 'questions_n4_listening.js');

let content = fs.readFileSync(targetPath, 'utf8');

// A map to assign a reasonable hint_keyword to each known correct answer for N4
const hintMap = {
    'n4_l_1': '3時', // 3時からです
    'n4_l_2': 'デパート', // デパートへ買い物をしに行きます
    'n4_l_3': 'コーヒー', // コーヒーをお願いします
    'n4_l_4': '宿題', // 宿題を忘れました
    'n4_l_5': 'バス', // バスで行きます
    'n4_l_6': '5月20日', // 5月20日です
    'n4_l_7': '雨', // 午後から雨が降る
    'n4_l_8': '肉と野菜', // 肉と野菜を買いました
    'n4_l_9': '図書館', // 図書館の前にしませんか
    'n4_l_10': '8人', // 2人来られなくなりました。ですから8人です
    'n4_l_11': '手を洗い', // その前に手を洗います
    'n4_l_12': '特急', // 特急に乗ります
    'n4_l_13': '7時', // 7時まで寝るつもりです
    'n4_l_14': '鍵', // 鍵をなくしてしまったんです
    'n4_l_15': '450円', // 一つ450円です
    'n4_l_16': '遅れた', // 遅れたからです
    'n4_l_17': '二つ目の角', // 二つ目の角を右に
    'n4_l_18': '野球', // 一番好きなのは野球です
    'n4_l_19': 'インターネットのニュース', // インターネットのニュースばかり読んでいます
    'n4_l_20': '家でゴロゴロ' // 一日中家でゴロゴロしていました
};

// Regex to match question blocks and inject hint_keyword before correctAnswer
Object.keys(hintMap).forEach(key => {
    const hint = hintMap[key];
    const regex = new RegExp(`("id":\\s*"${key}"[\\s\\S]*?)("correctAnswer":\\s*".*?",)`, 'g');
    content = content.replace(regex, `$1"hint_keyword": "${hint}",\n        $2`);
});

fs.writeFileSync(targetPath, content, 'utf8');
console.log('Successfully injected hint_keyword into N4 listening data.');
