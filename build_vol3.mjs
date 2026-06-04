import fs from 'fs';

const vol3A = JSON.parse(fs.readFileSync('./extra_50_n2_vol3_A.json', 'utf8'));
const vol3B = JSON.parse(fs.readFileSync('./extra_50_n2_vol3_B.json', 'utf8'));

const combined = [...vol3A, ...vol3B];

for (let i = 0; i < combined.length; i++) {
    const item = combined[i];
    item.id = `n2_k_${String(i + 201).padStart(3, '0')}`;
    item.tags = ["n2", "kanji", "business_basic"];
}

const content = `// Auto-generated Vol.3 Kanji
export const n2_kanji_vol3 = ${JSON.stringify(combined, null, 4)};
`;

fs.writeFileSync('./frontend/src/data/questions_n2_kanji_vol3.js', content, 'utf8');
console.log(`Successfully merged ${vol3A.length} + ${vol3B.length} = ${combined.length} Kanji into Vol.3`);
