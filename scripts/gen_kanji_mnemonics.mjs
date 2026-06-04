/**
 * Kanji Mnemonic Story Generator (WaniKani Killer Feature)
 * 
 * Adds AI-generated mnemonic stories to ALL kanji in seo_kanji_n5〜n1.js
 * Each kanji gets:
 *   - mnemonic.story_en: English memory story (visual + phonetic)
 *   - mnemonic.story_ja: Japanese memory story
 *   - mnemonic.hint: Short keyword hint
 *   - mnemonic.radical_breakdown: Component radical analysis
 */
import { GoogleGenerativeAI } from '@google/generative-ai';
import { writeFileSync, readFileSync, existsSync } from 'fs';
import 'dotenv/config';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

const PROGRESS_FILE = 'scripts/.kanji_mnemonic_progress.json';

// All kanji data files
const KANJI_FILES = [
    { path: 'frontend/src/data/seo_kanji_n5.js', exportName: 'SEO_KANJI_N5', level: 'N5' },
    { path: 'frontend/src/data/seo_kanji_n4.js', exportName: 'SEO_KANJI_N4', level: 'N4' },
    { path: 'frontend/src/data/seo_kanji_n3.js', exportName: 'SEO_KANJI_N3', level: 'N3' },
    { path: 'frontend/src/data/seo_kanji_n2.js', exportName: 'SEO_KANJI_N2', level: 'N2' },
    { path: 'frontend/src/data/seo_kanji_n1.js', exportName: 'SEO_KANJI_N1', level: 'N1' },
];

// ---------- Progress ----------
function loadProgress() {
    if (existsSync(PROGRESS_FILE)) return JSON.parse(readFileSync(PROGRESS_FILE, 'utf-8'));
    return {};
}
function saveProgress(progress) {
    writeFileSync(PROGRESS_FILE, JSON.stringify(progress, null, 2));
}

// ---------- Parse existing kanji data ----------
function parseKanjiFile(filePath) {
    const content = readFileSync(filePath, 'utf-8');
    // Use regex to extract the object after the export
    const match = content.match(/export\s+const\s+\w+\s*=\s*(\{[\s\S]*\});?\s*$/);
    if (!match) throw new Error(`Cannot parse ${filePath}`);
    
    // Use Function to safely evaluate (it's our own generated data)
    const fn = new Function(`return ${match[1]}`);
    return fn();
}

// ---------- Generate mnemonics for a batch of kanji ----------
async function generateMnemonics(kanjiList) {
    const kanjiStr = kanjiList.map(k => `${k.kanji} (${k.meaning}, ON: ${k.onyomi}, KUN: ${k.kunyomi})`).join('\n');
    
    const prompt = `You are a master of kanji mnemonics, like WaniKani but BETTER. Generate vivid, memorable mnemonic stories for these kanji.

For each kanji, provide:
1. **story_en**: A vivid English mnemonic story (2-3 sentences) that connects the kanji's SHAPE, RADICALS, and MEANING in an unforgettable way. Use humor, strong imagery, and emotional hooks. Reference the radical components visually.
2. **story_ja**: A concise Japanese 語呂合わせ (wordplay/mnemonic) that helps remember the reading (1-2 sentences).
3. **hint**: A 2-4 word English keyword/phrase that instantly triggers the memory.
4. **radical_breakdown**: Break down the kanji into its component radicals/parts with meanings.

KANJI LIST:
${kanjiStr}

Return ONLY a valid JSON object where keys are the kanji characters:
{
  "水": {
    "story_en": "Picture a person (丨) standing with arms stretched out, and water splashing on both sides (the two curved strokes). They're getting SOAKED by a waterfall!",
    "story_ja": "「水」→「すい」→「すいすい泳ぐ水の中」水の中をスイスイ泳ぐイメージで覚えよう！",
    "hint": "Person in waterfall",
    "radical_breakdown": "丨 (vertical stroke: person standing) + 水 (water flowing on both sides)"
  },
  ...
}`;

    try {
        const result = await model.generateContent(prompt);
        const text = result.response.text();
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (!jsonMatch) throw new Error('No JSON found');
        return JSON.parse(jsonMatch[0]);
    } catch (err) {
        console.error(`  ⚠️ Generation error: ${err.message}`);
        return null;
    }
}

// ---------- Write back to file ----------
function writeKanjiFile(filePath, exportName, data) {
    // Format the object keys nicely
    const entries = Object.entries(data).map(([key, value]) => {
        return `  '${key}': ${JSON.stringify(value, null, 6).replace(/^/gm, '  ').trim()}`;
    }).join(',\n');
    
    const content = `export const ${exportName} = {\n${entries}\n};\n`;
    writeFileSync(filePath, content, 'utf-8');
}

// ---------- Main Pipeline ----------
async function runPipeline() {
    console.log('\n🧠 Kanji Mnemonic Story Generator (WaniKani Killer)');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    
    const progress = loadProgress();
    
    for (const fileConfig of KANJI_FILES) {
        console.log(`\n📖 Processing ${fileConfig.level} (${fileConfig.path})...`);
        
        let kanjiData;
        try {
            kanjiData = parseKanjiFile(fileConfig.path);
        } catch (err) {
            console.error(`  ❌ Failed to parse: ${err.message}`);
            continue;
        }
        
        const entries = Object.entries(kanjiData);
        console.log(`  Found ${entries.length} kanji entries`);
        
        // Check which already have mnemonics
        const needsMnemonic = entries.filter(([key, val]) => !val.mnemonic);
        const alreadyDone = entries.length - needsMnemonic.length;
        
        if (needsMnemonic.length === 0) {
            console.log(`  ✅ All ${entries.length} kanji already have mnemonics!`);
            continue;
        }
        
        console.log(`  📝 ${alreadyDone} done, ${needsMnemonic.length} need mnemonics`);
        
        // Process in batches of 8
        const BATCH_SIZE = 8;
        for (let i = 0; i < needsMnemonic.length; i += BATCH_SIZE) {
            const batch = needsMnemonic.slice(i, i + BATCH_SIZE);
            const batchKanji = batch.map(([_, val]) => ({
                kanji: val.kanji,
                meaning: val.meaning,
                onyomi: val.onyomi,
                kunyomi: val.kunyomi
            }));
            
            console.log(`  Batch ${Math.floor(i/BATCH_SIZE)+1}: Generating mnemonics for ${batchKanji.map(k => k.kanji).join(', ')}...`);
            
            const mnemonics = await generateMnemonics(batchKanji);
            
            if (mnemonics) {
                // Apply mnemonics to data
                for (const [key, val] of batch) {
                    const m = mnemonics[val.kanji];
                    if (m) {
                        kanjiData[key].mnemonic = {
                            story_en: m.story_en || '',
                            story_ja: m.story_ja || '',
                            hint: m.hint || '',
                            radical_breakdown: m.radical_breakdown || ''
                        };
                    }
                }
                
                // Save after each batch
                writeKanjiFile(fileConfig.path, fileConfig.exportName, kanjiData);
                progress[fileConfig.level] = (progress[fileConfig.level] || 0) + batch.length;
                saveProgress(progress);
                
                console.log(`  ✅ Saved! (${alreadyDone + i + batch.length}/${entries.length})`);
            } else {
                console.log(`  ⏳ Retrying in 10s...`);
                i -= BATCH_SIZE; // Retry same batch
                await new Promise(r => setTimeout(r, 10000));
                continue;
            }
            
            await new Promise(r => setTimeout(r, 2000));
        }
        
        console.log(`  🎉 ${fileConfig.level} COMPLETE! All ${entries.length} kanji have mnemonics!`);
    }
    
    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🏆 ALL KANJI MNEMONICS GENERATED! WaniKani WHO?');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
}

runPipeline().catch(err => {
    console.error('❌ Fatal:', err);
    process.exit(1);
});
