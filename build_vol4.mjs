import fs from 'fs';

const vol4A = JSON.parse(fs.readFileSync('./extra_50_n2_vol4_A.json', 'utf8'));
const vol4B = JSON.parse(fs.readFileSync('./extra_50_n2_vol4_B.json', 'utf8'));

const combined = [...vol4A, ...vol4B];

// We started at 200 for vol3, so vol4 starts at 301
for (let i = 0; i < combined.length; i++) {
    const item = combined[i];
    item.id = `n2_k_${String(i + 301).padStart(3, '0')}`;
    item.tags = ["n2", "kanji", "daily_master"];
}

const content = `// Auto-generated Vol.4 Kanji
export const n2_kanji_vol4 = ${JSON.stringify(combined, null, 4)};
`;

fs.writeFileSync('./frontend/src/data/questions_n2_kanji_vol4.js', content, 'utf8');
console.log(`Successfully merged ${vol4A.length} + ${vol4B.length} = ${combined.length} Kanji into Vol.4`);
