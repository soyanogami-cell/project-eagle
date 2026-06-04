import fs from 'fs';

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
    console.error("❌ PLEASE SET GEMINI_API_KEY environment variable. Example:");
    console.error("   export GEMINI_API_KEY='your-key-here'");
    console.error("   node patch_n3_metadata_gemini.mjs");
    process.exit(1);
}

const sleep = (ms) => new Promise(res => setTimeout(res, ms));

async function fetchCorrection(puzzles) {
    const prompt = `
You are an expert Japanese teacher. I will give you a list of Sentence Builder puzzles. 
Each puzzle has a Japanese 'display' (which contains ＿＿ for the blanks) and an array of 'choices' which are in the correct grammatical order.
Your job is to:
1. Understand the fully combined Japanese sentence natively.
2. Provide a precise, natural 'english' translation for this final sentence. ALWAYS append " [Syntax]" at the end of the English translation.
3. Provide a brief 'explanation' of the core JLPT N3 grammar point used, strictly in this format: "[Grammar Pattern / Form] = Meaning" (e.g., "[〜かわりに] = Instead of ~", "[動詞(どうし)辞書形(じしょけい) / Nai-form] + [ようにする] = Try to / Make an effort to ~"). Include Furigana blocks in parenthesis where kanji is used.

Return ONLY a valid JSON array of objects. Do not wrap in markdown blocks, just return raw JSON string.
Format:
[
  {
    "id": "q1",
    "english": "Translated sentence. [Syntax]",
    "explanation": "[Grammar] = Meaning"
  }
]

Puzzles:
${JSON.stringify(puzzles, null, 2)}
`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
                temperature: 0.1,
                responseMimeType: "application/json"
            }
        })
    });

    const data = await response.json();
    try {
        const textResponse = data.candidates[0].content.parts[0].text;
        return JSON.parse(textResponse);
    } catch (e) {
        console.error("Failed to parse Gemini response details:", JSON.stringify(data, null, 2));
        return null;
    }
}

async function processFile(filePath) {
    console.log(`\nProcessing ${filePath}...`);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Quick and dirty parser for {"id", "display", "choices"}
    const regex = /"id":\s*"([^"]+)"[\s\S]*?"display":\s*"([^"]+)"[\s\S]*?"choices":\s*\[([\s\S]*?)\]/g;
    let match;
    const puzzles = [];
    
    while ((match = regex.exec(content)) !== null) {
        const id = match[1];
        const display = match[2];
        const choiceStr = match[3];
        const choicesMatch = choiceStr.match(/"([^"]+)"/g);
        const choices = choicesMatch ? choicesMatch.map(c => c.slice(1, -1)) : [];
        puzzles.push({ id, display, choices });
    }
    
    console.log(`Found ${puzzles.length} questions. Sending to Gemini in batches of 20...`);
    
    const BATCH_SIZE = 20;
    for (let i = 0; i < puzzles.length; i += BATCH_SIZE) {
        const batch = puzzles.slice(i, i + BATCH_SIZE);
        console.log(`Processing batch ${Math.floor(i/BATCH_SIZE) + 1} / ${Math.ceil(puzzles.length / BATCH_SIZE)}...`);
        
        let attempts = 0;
        let corrections = null;
        while (attempts < 3) {
            corrections = await fetchCorrection(batch);
            if (corrections && Array.isArray(corrections)) break;
            attempts++;
            console.log("Retrying due to parsing failure...");
            await sleep(2000);
        }
        
        if (!corrections) {
            console.error("Skipping batch due to repeated failures.");
            continue;
        }
        
        for (const item of corrections) {
            // Inject strictly between quotation marks
            const blockRegex = new RegExp(`("id":\\s*"${item.id}"[\\s\\S]*?"english":\\s*")[^"]+("[\\s\\S]*?"explanation":\\s*")[^"]+(")`);
            content = content.replace(blockRegex, `$1${item.english}$2${item.explanation}$3`);
        }
        
        // Save incrementally
        fs.writeFileSync(filePath, content, 'utf8');
        await sleep(2500); // Rate limiting (Gemini flash allows 15 RPM for free tier generally)
    }
    console.log(`Finished patching ${filePath}`);
}

async function main() {
    await processFile('./frontend/src/data/questions_n3_syntax_1.js');
    await processFile('./frontend/src/data/questions_n3_syntax_2.js');
    console.log("\n🎉 All files processed successfully. Metadata synced with Display!");
}

main();
