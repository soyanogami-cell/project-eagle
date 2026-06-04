import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function clean() {
    const p1 = path.join(__dirname, 'frontend', 'src', 'data', 'questions_n3_syntax_1.js');
    const p2 = path.join(__dirname, 'frontend', 'src', 'data', 'questions_n3_syntax_2.js');

    const m1 = await import(`file://${p1}?update=${Date.now()}`);
    const m2 = await import(`file://${p2}?update=${Date.now()}`);
    
    let q1 = m1[Object.keys(m1)[0]];
    let q2 = m2[Object.keys(m2)[0]];

    q1 = q1.map(q => {
        if (q.id === 'n3_s_4') {
            // Remove the duplicate 絶対(ぜったい)に from the suffix
            q.display = '＿＿ ＿＿ ★ ＿＿ あきらめない。';
        }
        return q;
    });

    q2 = q2.map(q => {
        if (q.id === 'n3_s_94') {
            q.display = '買(か)う ＿＿ ＿＿ ★ ＿＿ 忘(わす)れた。';
        }
        if (q.id === 'n3_s_96') {
            q.display = '謝(あやま)り ＿＿ ＿＿ ★ ＿＿ 許(ゆる)す。';
        }
        if (q.id === 'n3_s_97') {
            q.display = 'プロ ＿＿ ＿＿ ★ ＿＿ 難(むずか)しいだろう。';
        }
        if (q.id === 'n3_s_100') {
            q.display = '約束(やくそく) ＿＿ ＿＿ ★ ＿＿ ならない。';
        }
        return q;
    });

    const rewrite = (file, varName, data) => {
        let content = fs.readFileSync(file, 'utf8');
        const arrayRegex = new RegExp(`export const ${varName} = (\\[[\\s\\S]*\\]);`);
        const newStr = `export const ${varName} = ${JSON.stringify(data, null, 4)};`;
        content = content.replace(arrayRegex, newStr);
        fs.writeFileSync(file, content, 'utf8');
    }

    rewrite(p1, Object.keys(m1)[0], q1);
    rewrite(p2, Object.keys(m2)[0], q2);
    
    console.log("✅ Final prefixes and duplications cleaned!");
}

clean();
