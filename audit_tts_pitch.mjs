import fs from 'fs';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config({ path: 'frontend/.env' });

const readJSArray = (filePath, arrayName) => {
    let content = fs.readFileSync(filePath, 'utf-8');
    content = content.replace(new RegExp(`export\\s+const\\s+${arrayName}\\s*=\\s*`), '');
    content = content.replace(/;\s*$/, '');
    return eval(content);
};

const n3_s_1 = readJSArray('frontend/src/data/questions_n3_syntax_1.js', 'n3_s_1');
const n3_s_2 = readJSArray('frontend/src/data/questions_n3_syntax_2.js', 'n3_s_2');
const all_n3 = [...n3_s_1, ...n3_s_2];

const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const run = async () => {
    console.log(`Checking ${all_n3.length} items for TTS pitch-accent/homophone ambiguity...`);
    const flagged = [];

    const batchSize = 25;
    for (let i = 0; i < all_n3.length; i += batchSize) {
        const batch = all_n3.slice(i, i + batchSize);
        console.log(`Processing batch ${i/batchSize + 1}...`);
        
        const prompts = batch.map(q => {
            const audioSrc = q.audio_pronunciation || q.hiragana;
            return `ID: ${q.id} | Kanji English: ${q.english} | TTS Input: ${audioSrc}`;
        }).join('\n');

        const prompt = `You are a Japanese linguistics expert evaluating strings sent to a standard Google TTS engine.
Below are TTS input strings (mostly in pure hiragana/spaces) along with their intended exact English meaning.

Your task is to identify ANY TTS input where sending the pure hiragana string is HIGHLY LIKELY to cause the TTS engine to use the completely wrong pitch accent (because it assumes a different homophone). 
For example, "かわって" without kanji is often misread. "かえって" can be misread.
If the TTS Input already contains Kanji (e.g., "彼が社長に代わって..."), it is SAFE because Kanji guides the pitch accent.
If the pure hiragana string has NO major homophone/pitch-accent ambiguity and will sound completely natural, mark it SAFE.

${prompts}

Output as a pure JSON object mapping ID to either "SAFE" or "AMBIGUOUS".
If AMBIGUOUS, provide the specific word that will be mispronounced and a proposed Kanji-inclusive fix for the TTS input.
Example: {"n3_s_28": {"status": "AMBIGUOUS", "word": "かわって", "fix": "彼が社長に代わって今回の会議に出席した。"}}
`;
        try {
            const result = await model.generateContent(prompt);
            let text = result.response.text();
            text = text.replace(/```json/g, '').replace(/```/g, '').trim();
            const parsed = JSON.parse(text);
            
            for (const [id, data] of Object.entries(parsed)) {
                if (data.status === "AMBIGUOUS") {
                    const q = batch.find(b => b.id === id);
                    flagged.push({q, data});
                    console.log(`🚨 [AMBIGUOUS] ${id} - Word: ${data.word} -> Fix: ${data.fix}`);
                }
            }
        } catch (e) {
            console.error('Error on batch', e);
        }
    }
    
    console.log(`Total TTS Ambiguous Found: ${flagged.length}`);
    fs.writeFileSync('tts_ambiguous_log.json', JSON.stringify(flagged, null, 2));
};

run();
