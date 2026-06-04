import fs from 'fs';

const cachePath = './graded_readers_generated_cache.json';
console.log(`Loading database cache from: ${cachePath}`);

if (!fs.existsSync(cachePath)) {
    console.error("Cache file does not exist!");
    process.exit(1);
}

const rawData = fs.readFileSync(cachePath, 'utf8');
const data = JSON.parse(rawData);

let modifiedCount = 0;
let prefixRemovedCount = 0;

const levels = ['n5', 'n4', 'n3', 'n2', 'n1'];

levels.forEach(level => {
    const levelObj = data[level];
    if (!levelObj) return;

    Object.keys(levelObj).forEach(storyKey => {
        const arr = levelObj[storyKey];
        if (!Array.isArray(arr)) return;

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
});

fs.writeFileSync(cachePath, JSON.stringify(data, null, 2), 'utf8');
console.log(`\nCache Fix Completed.`);
console.log(`- Hard-fixed bugs: ${modifiedCount}`);
console.log(`- Cleaned English prefixes: ${prefixRemovedCount}`);
console.log(`Saved updated database cache to: ${cachePath}`);
