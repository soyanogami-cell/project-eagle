import fs from 'fs';

const patchFile = (filePath, patchFn) => {
    let content = fs.readFileSync(filePath, 'utf-8');
    const match = content.match(/export const (n3_s_\d) = (\[[\s\S]+\]);/);
    if (!match) return;
    const arrayName = match[1];
    const data = eval(match[2]);
    
    let changed = false;
    for (let q of data) {
        if (patchFn(q)) changed = true;
    }
    
    if (changed) {
        const newContent = `export const ${arrayName} = ${JSON.stringify(data, null, 4)};\n`;
        fs.writeFileSync(filePath, newContent, 'utf-8');
    }
};

// Patch question 47
patchFile('frontend/src/data/questions_n3_syntax_1.js', (q) => {
    if (q.id === 'n3_s_47') {
        q.choices = [
            "絶対(ぜったい)に",
            "犯人(はんにん)",
            "に",
            "違(ちが)い"
        ];
        q.answers = ["に"];
        q.hiragana = "かれが ぜったいに はんにん に ちがい ない。";
        // To be safe, clear old audio_pronunciation if any
        delete q.audio_pronunciation;
        return true;
    }
    return false;
});

// Patch question 69
patchFile('frontend/src/data/questions_n3_syntax_2.js', (q) => {
    if (q.id === 'n3_s_69') {
        q.choices = [
            "待(ま)つ",
            "しか",
            "他(ほか)に",
            "方法(ほうほう)が"
        ];
        q.answers = ["他(ほか)に"];
        q.hiragana = "もう まつ しか ほかに ほうほうが ない。";
        delete q.audio_pronunciation;
        return true;
    }
    return false;
});

// Clear old audio generated
if (fs.existsSync('frontend/public/sounds/n3/n3_s_47_q.mp3')) fs.unlinkSync('frontend/public/sounds/n3/n3_s_47_q.mp3');
if (fs.existsSync('frontend/public/sounds/n3/n3_s_69_q.mp3')) fs.unlinkSync('frontend/public/sounds/n3/n3_s_69_q.mp3');

console.log("Patched 47 and 69! Deleted old MP3s.");
