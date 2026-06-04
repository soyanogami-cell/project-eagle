import fs from 'fs';

const dataPath = './frontend/src/data/questions_graded_readers.js';
console.log(`Loading compiled data pool from: ${dataPath}`);

if (!fs.existsSync(dataPath)) {
    console.error("Data file does not exist!");
    process.exit(1);
}

const content = fs.readFileSync(dataPath, 'utf8');
const scriptToEval = content.replace(/export const /g, 'global.');
eval(scriptToEval);

let modifiedCount = 0;
let prefixRemovedCount = 0;

const levels = ['n5', 'n4', 'n3', 'n2', 'n1'];

levels.forEach(level => {
    const arr = global[`${level}_graded_reader`];
    if (!arr) return;

    arr.forEach(ch => {
        // 1. Fix gr_n5_15 Urashima Taro Chapter 5 bug
        if (ch.id === 'gr_n5_15') {
            console.log(`Fixing gr_n5_15 content mismatch...`);
            ch.english = "When Taro returned to the surface, the village had completely changed, and there was no one he knew. A few days in the Dragon Palace had been hundreds of years on the surface. Grieving, Taro forgot his promise and opened the Tamatebako. White smoke came out, and Taro instantly turned into an old man.";
            ch.japanese = "浦島太郎が約束を破って玉手箱を開けると、白い煙が出て、一瞬でお爺さんになってしまいました。";
            ch.explanation = {
                en: "When Taro broke his promise and opened the Tamatebako, white smoke came out and he instantly turned into an old man.",
                ja: "乙姫様との約束を破って玉手箱を開けたため、中から白い煙が出て、太郎は一瞬でお爺さんになってしまいました。"
            };
            modifiedCount++;
        }

        // 2. Clean English prefixes "Title - Chapter X: Subtitle. "
        if (ch.english) {
            // Match pattern like "Momotaro - Chapter 1: The Giant Peach. Once upon a time..."
            const prefixMatch = ch.english.match(/^(.*?)\s*-\s*Chapter\s*\d+\s*:\s*(.*?)\.\s*(.*)$/i);
            if (prefixMatch) {
                const title = prefixMatch[1].trim();
                const subtitle = prefixMatch[2].trim();
                const rest = prefixMatch[3].trim();
                
                ch.english = rest;
                prefixRemovedCount++;
            }
        }
    });
});

const outputContent = `// Level-Specific Japanese Graded Readers (多読・名作読書) Data Pool
// Tailored for JLPT N5 to N1 courses.
// Each story contains exactly 5 chapters, utilizing bracketed furigana syntax "漢字(かんじ)".
// Total 250 stories (1250 chapters/questions) - 50 distinct stories per JLPT level.

export const n5_graded_reader = ${JSON.stringify(global.n5_graded_reader, null, 2)};

export const n4_graded_reader = ${JSON.stringify(global.n4_graded_reader, null, 2)};

export const n3_graded_reader = ${JSON.stringify(global.n3_graded_reader, null, 2)};

export const n2_graded_reader = ${JSON.stringify(global.n2_graded_reader, null, 2)};

export const n1_graded_reader = ${JSON.stringify(global.n1_graded_reader, null, 2)};
`;

fs.writeFileSync(dataPath, outputContent, 'utf8');
console.log(`\nMaster Data Pool Cleaned.`);
console.log(`- Hard-fixed bugs: ${modifiedCount}`);
console.log(`- Cleaned English prefixes: ${prefixRemovedCount}`);
console.log(`Saved updated master database to: ${dataPath}`);
