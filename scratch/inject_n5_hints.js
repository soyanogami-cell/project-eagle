const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'frontend', 'src', 'data');

const hintMaps = {
    'n5_listening.json': {
        'n5_listening_official_001': '傘(かさ)を 持(も)っていきましょうか',
        'n5_listening_official_002': 'りんごは ４つに して ください',
        'n5_listening_official_003': '[３時半](さんじはん)に 駅(えき)の 前(まえ)で 待(ま)ちましょう',
        'n5_listening_004': 'コーヒーをください',
        'n5_listening_005': '図書館(としょかん)に本(ほん)を返(かえ)しに行(い)きます',
        'n5_listening_006': '日曜日(にちようび)はどうですか',
        'n5_listening_007': 'パンと卵(たまご)を食べました',
        'n5_listening_008': '写真(しゃしん)を撮(と)ることです',
        'n5_listening_009': '6時(ろくじ)に起きます',
        'n5_listening_010': '赤(あか)い傘(かさ)をください',
        'n5_listening_011': '4人(よにん)です',
        'n5_listening_012': '新(あたら)しいラーメン屋(や)',
        'n5_listening_013': '明日は雨(あめ)です',
        'n5_listening_014': '中国語(ちゅうごくご)を勉強しています',
        'n5_listening_015': '去年(きょねん)の4月(しがつ)に来ました',
        'n5_listening_016': '自転車(じてんしゃ)で行きます',
        'n5_listening_017': '新(あたら)しいかばんがほしいです',
        'n5_listening_018': '10時(じゅうじ)からです',
        'n5_listening_019': '映画(えいが)を見(み)ました',
        'n5_listening_020': '新宿(しんじゅく)に住んでいます',
        'n5_listening_021': '二人兄弟(ふたりきょうだい)ですね',
        'n5_listening_022': 'ミルクだけお願(ねが)いします',
        'n5_listening_023': '3時にしましょう',
        'n5_listening_024': '寿司(すし)が一番(いちばん)好きです',
        'n5_listening_025': '教科書(きょうかしょ)を忘(わす)れました'
    },
    'n5_listening_pics.json': {
        'task_comp_001': '８時半に来てください',
        'task_comp_002': '次のテストは１４日です',
        'task_comp_003': 'テーブルの下です',
        'task_comp_004': '２５０円です',
        'task_comp_005': '３つにします',
        'task_comp_006': '天気予報では雨だそうです',
        'task_comp_007': '黒いリュックサックです',
        'task_comp_008': '眼鏡をかけている人ですよ',
        'task_comp_009': '自転車で行きましょう',
        'task_comp_010': 'まず勉強をします。それからテレビを見ます',
        'task_comp_011': '１１ページの、下半分だけでいいですよ'
    },
    'n5_listening_point.json': {
        'n5_listening_point_001': '眼鏡をかけている',
        'n5_listening_point_002': 'リボンがついている白いカバンだね',
        'n5_listening_point_003': '木の下で寝ている犬です',
        'n5_listening_point_004': '四角いケーキです',
        'n5_listening_point_005': '花の絵のノートをお願いします',
        'n5_listening_point_006': '帽子をかぶっています',
        'n5_listening_point_007': '薄い辞書を読みます',
        'n5_listening_point_008': 'ドアの横がいいです',
        'n5_listening_point_009': '傘も黒にします',
        'n5_listening_point_010': '9時15分の電車に乗ります'
    }
};

Object.keys(hintMaps).forEach(file => {
    const filePath = path.join(dir, file);
    if (!fs.existsSync(filePath)) {
        console.log(`Error: File not found: ${filePath}`);
        return;
    }

    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    const map = hintMaps[file];
    let fileValid = true;

    console.log(`\nVerifying and Injecting ${file}...`);

    data.forEach(q => {
        const hint = map[q.id];
        if (!hint) {
            console.log(`[WARNING] No hint mapped for ID: ${q.id}`);
            return;
        }

        // Validate that hint is present in the script
        let found = false;
        let combinedText = "";
        q.script.forEach(line => {
            const text = line.text || line.t || "";
            combinedText += text + "\n";
            if (text.includes(hint)) {
                found = true;
            }
        });

        if (!found) {
            // Check without spacing or bounds just in case
            if (combinedText.replace(/\n/g,"").includes(hint.replace(/\s+/g,""))) {
                console.log(`[WARNING] ID: ${q.id} - Hint keyword crosses boundaries. Hint: "${hint}"`);
            } else {
                console.log(`[ERROR] ID: ${q.id} - Hint keyword NOT found in script! Hint: "${hint}"`);
                fileValid = false;
            }
        }

        // Inject hint_keyword
        q.hint_keyword = hint;
    });

    if (fileValid) {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
        console.log(`Successfully injected and verified hint_keywords for ${file}`);
    } else {
        console.log(`[FAIL] Skipped saving ${file} due to validation errors.`);
    }
});
