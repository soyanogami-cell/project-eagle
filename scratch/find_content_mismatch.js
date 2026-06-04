import fs from 'fs';

const dataPath = './frontend/src/data/questions_graded_readers.js';
console.log(`Scanning for content mismatches and corrupted explanations at: ${dataPath}`);

if (!fs.existsSync(dataPath)) {
    console.error("Data file does not exist!");
    process.exit(1);
}

const content = fs.readFileSync(dataPath, 'utf8');
const scriptToEval = content.replace(/export const /g, 'global.');
eval(scriptToEval);

const levels = ['n5', 'n4', 'n3', 'n2', 'n1'];
let totalMismatches = 0;

// Character/Theme mapping for famous stories to detect cross-pollution
const storyKeywords = [
    { name: 'Momotaro', jp: ['桃太郎', 'きびだんご', '犬', '猿', 'キジ', '鬼ヶ島'], en: ['momotaro', 'dumpling', 'ogre'] },
    { name: 'Hanasaka Jiisan', jp: ['花咲か', '枯れ木', '大判小判', '臼', '灰', '桜'], en: ['hanasaka', 'mortar', 'ashes', 'cherry'] },
    { name: 'Urashima Taro', jp: ['浦島太郎', '竜宮城', '乙姫', '玉手箱', '亀'], en: ['urashima', 'taro', 'dragon palace', 'otohime', 'tamatebako', 'turtle'] },
    { name: 'Kintaro', jp: ['金太郎', 'まさかり', '足柄山', '相撲', '熊', '坂田金時'], en: ['kintaro', 'sumo', 'bear', 'sakata'] },
    { name: 'Kachi-Kachi Yama', jp: ['かちかち山', '泥の船', '火打ち石', 'カチカチ鳥', '兎', '狸'], en: ['kachi-kachi', 'raccoon', 'rabbit', 'click-clack'] },
    { name: 'Issun-boshi', jp: ['一寸法師', '打ち出の小槌', '針の刀', '鬼', '椀'], en: ['issun', 'mallet', 'needle', 'inch'] },
    { name: 'Kaguya-hime', jp: ['かぐや姫', '竹取', '月の都', '帝'], en: ['kaguya', 'bamboo', 'moon'] },
    { name: 'Tsuru no Ongaeshi', jp: ['鶴の恩返し', '機織り', '与平', 'クレーン', '羽'], en: ['crane', 'weaving', 'yohei'] }
];

let report = [];
function logError(msg) {
    console.error(msg);
    report.push('ERROR: ' + msg);
}

levels.forEach(level => {
    const arr = global[`${level}_graded_reader`];
    if (!arr) return;

    arr.forEach((ch, idx) => {
        const prefix = `[${level.toUpperCase()} - Chapter ${idx + 1} (${ch.id})]`;
        const passage = ch.passage || '';
        const english = ch.english || '';
        const japanese = ch.japanese || '';
        const explanationJa = (ch.explanation && ch.explanation.ja) || '';
        const explanationEn = (ch.explanation && ch.explanation.en) || '';

        // Cross-contamination check
        storyKeywords.forEach(story => {
            const hasJpKeyword = story.jp.some(k => passage.includes(k));
            
            if (hasJpKeyword) {
                storyKeywords.forEach(otherStory => {
                    if (otherStory.name === story.name) return;

                    const otherEnFound = otherStory.en.some(k => english.toLowerCase().includes(k) || explanationEn.toLowerCase().includes(k));
                    const otherJpFound = otherStory.jp.some(k => japanese.includes(k) || explanationJa.includes(k));
                    const otherJpInPassage = otherStory.jp.some(k => passage.includes(k));

                    if ((otherEnFound || otherJpFound) && !otherJpInPassage) {
                        logError(`${prefix} Cross-contamination suspected!`);
                        logError(`   - Passage matches story: "${story.name}"`);
                        logError(`   - But English/Explanation contains keywords from story: "${otherStory.name}"`);
                        logError(`   - English: "${english}"`);
                        logError(`   - Japanese: "${japanese}"`);
                        logError(`   - Explanation (JA): "${explanationJa}"`);
                        totalMismatches++;
                    }
                });
            }
        });

        // Basic verification that question is answered in options
        const allOptions = [ch.answers[0], ...ch.wrong_answers];
        const uniqueOptions = new Set(allOptions);
        if (uniqueOptions.size !== 4) {
            logError(`${prefix} Duplicate choices detected! Total unique choices: ${uniqueOptions.size}`);
            logError(`   - Choices: ${JSON.stringify(allOptions)}`);
            totalMismatches++;
        }

        if (!ch.answers[0] || ch.answers[0].trim() === '') {
            logError(`${prefix} Correct answer is empty!`);
            totalMismatches++;
        }

        ch.wrong_answers.forEach((wa, wIdx) => {
            if (!wa || wa.trim() === '') {
                logError(`${prefix} Wrong answer at index ${wIdx} is empty!`);
                totalMismatches++;
            }
        });
    });
});

console.log(`\nScan Finished. Total Mismatches/Bugs Found: ${totalMismatches}`);
fs.writeFileSync('./scratch/mismatch_report.txt', report.join('\n'), 'utf8');
console.log('Report saved to ./scratch/mismatch_report.txt');
