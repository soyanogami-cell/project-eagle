import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.join(__dirname, 'frontend/src/data/questions_n4_syntax.js');

async function fixN4Syntax() {
    let rawContent = fs.readFileSync(dataPath, 'utf8');

    const tempFile = path.join(__dirname, 'temp_n4_data_fix.js');
    fs.writeFileSync(tempFile, rawContent, 'utf8');
    const moduleUrl = `file://${tempFile}?update=${Date.now()}`;
    const { n4_syntax } = await import(moduleUrl);

    for (let q of n4_syntax) {
        // Fix flexible order omissions
        if (q.id === 'n4_s_2') q.answers.push('な');
        if (q.id === 'n4_s_9') q.answers.push('が');
        if (q.id === 'n4_s_14') q.answers.push('食(た)べた');
        if (q.id === 'n4_s_21') q.answers.push('を');
        if (q.id === 'n4_s_22') q.answers.push('が');
        if (q.id === 'n4_s_23') q.answers.push('を');
        if (q.id === 'n4_s_25') { q.answers.push('昨日(きのう)'); q.answers.push('母(はは)'); }
        if (q.id === 'n4_s_26') q.answers.push('私(わたし)');
        if (q.id === 'n4_s_29') q.answers.push('よう');
        if (q.id === 'n4_s_44') q.answers.push('して');
        if (q.id === 'n4_s_48') q.answers.push('おいし');

        // Fix broken Japanese grammar
        if (q.id === 'n4_s_35') {
            q.display = '彼(かれ)は ＿＿ ＿＿ ★ ＿＿ 。';
            q.choices = ['結婚(けっこん)', 'した', 'そう', 'です'];
            q.answers = ['そう'];
            q.hiragana = '彼(かれ)は 結婚(けっこん) した そう です。';
        }
        if (q.id === 'n4_s_38') {
            q.display = '彼(かれ)は ＿＿ ＿＿ ★ ＿＿ できます。';
            q.choices = ['正(ただ)しく', '泳(およ)ぐ', 'こと', 'が'];
            q.answers = ['こと'];
            q.hiragana = '彼(かれ)は 正(ただ)しく 泳(およ)ぐ こと が できます。';
        }
        if (q.id === 'n4_s_39') {
            q.display = '日本語(にほんご)が ＿＿ ＿＿ ★ ＿＿ 毎日(まいにち)本(ほん)を読(よ)みます。';
            q.choices = ['上手(じょうず)に', '話(はな)せる', 'よう', 'に'];
            q.answers = ['よう'];
            q.hiragana = '日本語(にほんご)が 上手(じょうず)に 話(はな)せる よう に 毎日(まいにち)本(ほん)を読(よ)みます。';
        }
        if (q.id === 'n4_s_41') {
            q.display = '＿＿ ＿＿ ★ ＿＿ よ。';
            q.choices = ['行(い)かなく', 'ても', 'いい', 'です'];
            q.answers = ['いい'];
            q.hiragana = '行(い)かなく ても いい です よ。';
        }
        if (q.id === 'n4_s_47') {
            q.display = '友達(ともだち)に ＿＿ ＿＿ ★ ＿＿ 頼(たの)みました。';
            q.choices = ['手伝(てつだ)って', 'くれる', 'よう', 'に'];
            q.answers = ['よう'];
            q.hiragana = '友達(ともだち)に 手伝(てつだ)って くれる よう に 頼(たの)みました。';
        }
    }

    // Write back to file properly stringified
    let newJsContent = 'export const n4_syntax = [\n';
    n4_syntax.forEach((q, i) => {
        let qStr = '  {\n';
        qStr += `      id: ${JSON.stringify(q.id)}, type: ${JSON.stringify(q.type)}, english: ${JSON.stringify(q.english)},\n`;
        qStr += `      display: ${JSON.stringify(q.display)},\n`;
        qStr += `      choices: ${JSON.stringify(q.choices)},\n`;
        qStr += `      answers: ${JSON.stringify(q.answers)},\n`;
        qStr += `      hiragana: ${JSON.stringify(q.hiragana)}\n`;
        qStr += '  }' + (i < n4_syntax.length - 1 ? ',' : '') + '\n';
        newJsContent += qStr;
    });
    newJsContent += '];\n';

    fs.writeFileSync(dataPath, newJsContent, 'utf8');
    fs.unlinkSync(tempFile);
    console.log("N4 Syntax bad questions fixed!");
}

fixN4Syntax();
