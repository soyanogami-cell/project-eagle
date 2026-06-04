import fs from 'fs';

const raw60 = JSON.parse(fs.readFileSync('./tmp_n2_kanji_raw.json', 'utf8'));
const extra40 = JSON.parse(fs.readFileSync('./extra_40_n2.json', 'utf8'));

// Take exactly 60 from raw60
const combined = [...raw60.slice(0, 60), ...extra40];

// Normalize and add IDs
for (let i = 0; i < combined.length; i++) {
    const item = combined[i];
    item.id = `n2_k_${String(i+1).padStart(3, '0')}`;
    item.tags = ["n2", "kanji", "daily_advanced"];
}

const content = `// Auto-generated Vol.1 Kanji
export const n2_kanji_vol1 = ${JSON.stringify(combined, null, 4)};
`;

fs.writeFileSync('./frontend/src/data/questions_n2_kanji_vol1.js', content, 'utf8');
console.log(`Successfully merged ${raw60.slice(0, 60).length} + ${extra40.length} = ${combined.length} Kanji into Vol.1`);
