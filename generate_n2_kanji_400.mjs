import fs from 'fs';

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
    console.error("❌ PLEASE SET GEMINI_API_KEY environment variable.");
    console.error("   export GEMINI_API_KEY='your-key-here'");
    process.exit(1);
}

const sleep = (ms) => new Promise(res => setTimeout(res, ms));

// To prevent duplicates
const generatedKanjiSet = new Set();
const allGeneratedItems = [];

async function fetchN2KanjiBatch(batchIndex, batchSize) {
    const prompt = `
You are an expert Japanese teacher creating a vocabulary test for JLPT N2 Kanji.
Provide a JSON array containing EXACTLY ${batchSize} N2 level Kanji vocabulary items.

CRITICAL RULES:
1. MUST BE STRICTLY N2 LEVEL KANJI/VOCABULARY. Do NOT include basic N3/N4/N5 kanji (like 食べる, 会う, 整理) and do NOT include hyper-advanced N1 kanji. Focus on abstract, business, or advanced daily-life vocabulary (e.g. 抽象的, 摩擦, 貢献, 妥協, 錯覚, etc).
2. DO NOT output any kanji that are currently in this 'already used' list: [${Array.from(generatedKanjiSet).join(', ')}]
3. NO markdown blocks. Return ONLY valid JSON.

JSON Structure for each object:
{
    "id": "n2_k_PLACEHOLDER", // I will re-id them later
    "kanji": ["漢字単語"], // Array with string, e.g. ["抽象的"]
    "hiragana": ["ちゅうしょうてき"], // Array with string
    "english": ["abstract", "abstract concept"], // Array with 2-3 valid english meanings
    "reading_options": ["ちゅうしょうてき", "ちゅうじょうてき", "しゅうしょうてき", "ちゅしょうてき"], // EXACTLY 4 hiragana strings. The first string MUST be the correct reading. The other 3 MUST be common mistakes (e.g. wrong ten-ten, wrong length). MUST BE SHUFFLED LATER BY THE APP, but provide correct as index 0 here.
    "meaning_options": ["abstract", "concrete", "absolute", "average"], // EXACTLY 4 english strings. The first MUST be the correct meaning. The other 3 MUST be plausible but incorrect meanings.
    "exampleSentence": "彼の意見は抽象的すぎて分かりにくい。", // N2 level sentence using the word
    "exampleTranslation": "His opinion is too abstract to understand." // English translation of the sentence
}
`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
                temperature: 0.7,
                responseMimeType: "application/json"
            }
        })
    });

    if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    try {
        let textResponse = data.candidates[0].content.parts[0].text;
        const parsed = JSON.parse(textResponse);
        return Array.isArray(parsed) ? parsed : null;
    } catch (e) {
        console.error("Failed to parse JSON response:", e);
        return null;
    }
}

async function startGeneration() {
    console.log("🚀 Starting N2 Kanji Generation (40 Tasks / 400 Items total) 🚀");
    
    const TOTAL_TASKS = 40;
    const ITEMS_PER_TASK = 10;
    
    for (let task = 1; task <= TOTAL_TASKS; task++) {
        console.log(`\n⏳ Running Task ${task}/${TOTAL_TASKS} (Generating ${ITEMS_PER_TASK} Kanji items)...`);
        
        let attempts = 0;
        let batchItems = null;

        while (attempts < 3) {
            try {
                batchItems = await fetchN2KanjiBatch(task, ITEMS_PER_TASK);
                if (batchItems && batchItems.length > 0) {
                    break;
                }
            } catch(e) {
                console.error("Fetch attempt failed:", e.message);
            }
            attempts++;
            console.log(`Retry attempt ${attempts}...`);
            await sleep(3000);
        }

        if (!batchItems) {
            console.error(`🚨 Task ${task} completely failed after 3 attempts. Skipping.`);
            continue;
        }

        let addedCount = 0;
        for (const item of batchItems) {
            const kanjiWord = item.kanji && item.kanji[0];
            if (kanjiWord && !generatedKanjiSet.has(kanjiWord)) {
                generatedKanjiSet.add(kanjiWord);
                allGeneratedItems.push(item);
                addedCount++;
            }
        }
        
        console.log(`✅ Task ${task} complete! Added ${addedCount} new unique items. Total generated: ${allGeneratedItems.length}/400`);
        
        // Save incremental progress just in case it crashes
        fs.writeFileSync('./tmp_n2_kanji_raw.json', JSON.stringify(allGeneratedItems, null, 2), 'utf8');
        
        // Sleep to respect rate limits (Gemini 15 RPM free tier)
        await sleep(4500);
    }

    console.log(`\n🎉 Generation complete. Formatting and exporting to 4 volumes...`);
    
    // Safety check on size
    const finalItems = allGeneratedItems.slice(0, 400); // exactly 400
    
    // Assign proper IDs to reading and meaning formats
    for (let i = 0; i < finalItems.length; i++) {
        // We will output a base list. App.js/course definitions will map these base objects into reading and meaning types.
        finalItems[i].id = `n2_k_${String(i+1).padStart(3, '0')}`;
        finalItems[i].tags = ["n2", "kanji", "daily_basic"];
    }

    const vol1 = finalItems.slice(0, 100);
    const vol2 = finalItems.slice(100, 200);
    const vol3 = finalItems.slice(200, 300);
    const vol4 = finalItems.slice(300, 400);

    const writeVol = (filename, varName, dataArray) => {
        const content = `// This file is auto-generated
export const ${varName} = ${JSON.stringify(dataArray, null, 4)};\n`;
        fs.writeFileSync(filename, content, 'utf8');
        console.log(`💾 Saved ${filename} (${dataArray.length} items)`);
    };

    writeVol('./frontend/src/data/questions_n2_kanji_vol1.js', 'n2_kanji_vol1', vol1);
    writeVol('./frontend/src/data/questions_n2_kanji_vol2.js', 'n2_kanji_vol2', vol2);
    writeVol('./frontend/src/data/questions_n2_kanji_vol3.js', 'n2_kanji_vol3', vol3);
    writeVol('./frontend/src/data/questions_n2_kanji_vol4.js', 'n2_kanji_vol4', vol4);
    
    console.log("✨ All 4 Volumes generated and saved successfully!");
}

startGeneration();
