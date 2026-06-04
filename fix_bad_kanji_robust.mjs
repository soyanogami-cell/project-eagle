import fs from 'fs';

const fileMods = {
    './frontend/src/data/questions_n2_kanji_vol1.js': [
        { id: 'n2_k_052', fix: (q) => q.meaning_options[0] = "to give" },
        { id: 'n2_k_053', fix: (q) => q.meaning_options[0] = "measure" },
        { id: 'n2_k_055', fix: (q) => q.meaning_options[0] = "purpose" },
        { id: 'n2_k_057', fix: (q) => q.meaning_options[0] = "steady" },
        { id: 'n2_k_058', fix: (q) => q.meaning_options[0] = "prejudice" },
        { id: 'n2_k_060', fix: (q) => q.meaning_options[0] = "customary" },
    ],
    './frontend/src/data/questions_n2_kanji_vol2.js': [
        { id: 'n2_k_120', fix: (q) => q.reading_options[3] = "してぎ" },
    ],
    './frontend/src/data/questions_n2_kanji_vol3.js': [
        { id: 'n2_k_206', fix: (q) => q.meaning_options[0] = "commuting to work" },
        { id: 'n2_k_267', fix: (q) => q.english = ["elderly person", "elderly"] },
        { id: 'n2_k_296', fix: (q) => q.english = ["innocent", "not guilty"] },
    ],
    './frontend/src/data/questions_n2_kanji_vol4.js': [
        { id: 'n2_k_311', fix: (q) => q.meaning_options[0] = "getting off (a train/bus)" },
        { id: 'n2_k_312', fix: (q) => q.meaning_options[0] = "full (of people)" },
        { id: 'n2_k_365', fix: (q) => q.meaning_options[0] = "medical treatment" },
        { id: 'n2_k_387', fix: (q) => q.meaning_options[0] = "appreciation (of art/music)" },
        { id: 'n2_k_395', fix: (q) => q.meaning_options[0] = "audio recording" },
        { id: 'n2_k_397', fix: (q) => q.meaning_options[0] = "television/radio program" },
    ]
};

for (const [file, mods] of Object.entries(fileMods)) {
    const raw = fs.readFileSync(file, 'utf8');
    const match = raw.match(/(export const \w+\s*=\s*)(\[.*\]);/s);
    if (match) {
        let prefix = match[1];
        let data = JSON.parse(match[2]);
        
        for (const mod of mods) {
            let q = data.find(item => item.id === mod.id);
            if (q) {
                mod.fix(q);
                console.log(`Fixed ${q.id}: ${q.kanji[0]}`);
            }
        }
        
        const content = `// Auto-generated Vol Kanji\n${prefix}${JSON.stringify(data, null, 4)};\n`;
        fs.writeFileSync(file, content, 'utf8');
    }
}
