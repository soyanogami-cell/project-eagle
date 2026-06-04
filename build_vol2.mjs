import fs from 'fs';

const vol2A = JSON.parse(fs.readFileSync('./extra_50_n2_vol2_A.json', 'utf8'));
const vol2B = JSON.parse(fs.readFileSync('./extra_50_n2_vol2_B.json', 'utf8'));

const combined = [...vol2A, ...vol2B];

// We started at 100 for vol1, so vol2 starts at 101
for (let i = 0; i < combined.length; i++) {
    const item = combined[i];
    item.id = `n2_k_${String(i + 101).padStart(3, '0')}`;
    item.tags = ["n2", "kanji", "daily_master"];
}

const content = `// Auto-generated Vol.2 Kanji
export const n2_kanji_vol2 = ${JSON.stringify(combined, null, 4)};
`;

fs.writeFileSync('./frontend/src/data/questions_n2_kanji_vol2.js', content, 'utf8');
console.log(`Successfully merged ${vol2A.length} + ${vol2B.length} = ${combined.length} Kanji into Vol.2`);
