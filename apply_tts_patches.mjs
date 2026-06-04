import fs from 'fs';

const patchFile = (filePath, updates) => {
    let content = fs.readFileSync(filePath, 'utf-8');
    const match = content.match(/export const (n3_s_\d) = (\[[\s\S]+\]);/);
    if (!match) return;
    const arrayName = match[1];
    const data = eval(match[2]);
    
    let changed = false;
    for (const q of data) {
        if (updates[q.id]) {
            q.audio_pronunciation = updates[q.id];
            changed = true;
            console.log(`Updated audio_pronunciation for ${q.id} answers.`);
        }
    }
    
    if (changed) {
        const newContent = `export const ${arrayName} = ${JSON.stringify(data, null, 4)};\n`;
        fs.writeFileSync(filePath, newContent, 'utf-8');
        console.log(`Saved patches for ${filePath}`);
    } else {
        console.log(`No changes made to ${filePath}`);
    }
};

const updatesVol1 = {
    "n3_s_24": "せんせいは きょう、 風邪 で おやすみだ と そうだ。",
    "n3_s_30": "ただの 風邪 でさえ ない のに、 休む のか。",
    "n3_s_33": "きょうは すこし 風邪 ぎみ で 調子 が わるい。",
    "n3_s_36": "雨 に加え て、 風 も つよくなって きた。",
    "n3_s_38": "この きょくを きく 度に、 ふるさとを おもいだす。",
    "n3_s_44": "かれは そとに でたきり、帰って こない。"
};

const updatesVol2 = {
    "n3_s_81": "にほんじん の ように 漢字を かく。",
    "n3_s_84": "つくっている さいちゅう の ケーキは 完成が まだだ。",
    "n3_s_92": "たいふうの つよい えいきょうで ひこうきが 欠航に なった。"
};

patchFile('frontend/src/data/questions_n3_syntax_1.js', updatesVol1);
patchFile('frontend/src/data/questions_n3_syntax_2.js', updatesVol2);

console.log("TTS patches completed.");
