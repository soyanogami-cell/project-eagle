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

const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const patchParticles = async (dataset, name, filePath) => {
    const ghosts = [];
    for (const q of dataset) {
        if (q.type !== 'syntax' || !q.hiragana || q.audio_pronunciation) continue;
        if (q.hiragana.includes('は') || q.hiragana.includes('へ') || q.hiragana.includes('を')) {
             if (!ghosts.includes(q)) ghosts.push(q);
        }
    }
    
    if (ghosts.length === 0) return;

    console.log(`Processing ${ghosts.length} items in ${name}...`);

    for (let i = 0; i < ghosts.length; i++) {
        const q = ghosts[i];
        const prompt = `You are an expert Japanese linguist configuring purely phonetic texts for TTS engine.
Sentence Builder Display Text: ${q.display}
Hiragana String: ${q.hiragana}

Task:
Analyze the Hiragana String. We must ensure the TTS engine does not mispronounce particles when all spaces are removed.
1. Are there any "は" characters functioning as the topic particle (pronounced "wa")? If so, change ONLY the particle to "わ". Keep "は" that are part of words (e.g. はは, はしる, はやい, なにがなんでも〜は).
2. Are there any "へ" characters functioning as the direction particle (pronounced "e")? If so, change ONLY the particle to "え". Keep "へ" that are part of words (e.g. へや).
3. Do not change "を" as the TTS engine already recognizes "を" as "o". But keep it exactly as it is.
4. Output STRICTLY a JSON object with one key: "audio_pronunciation" containing the phonetically corrected string. If no particles need changing, return the exact original string.
Example: {"audio_pronunciation": "わたし わ はは に へや を そうじ させられた。"}
`;

        try {
            const result = await model.generateContent(prompt);
            let text = result.response.text();
            text = text.replace(/```json/g, '').replace(/```/g, '').trim();
            const parsed = JSON.parse(text);
            
            if (parsed.audio_pronunciation && parsed.audio_pronunciation !== q.hiragana) {
                q.audio_pronunciation = parsed.audio_pronunciation;
                console.log(`✅ Patched ${q.id}: ${q.audio_pronunciation}`);
                
                // Delete old audio file so it can be regenerated
                const audioPath = `frontend/public/sounds/n3/${q.id}_q.mp3`;
                if (fs.existsSync(audioPath)) {
                    fs.unlinkSync(audioPath);
                    console.log(`   🗑️  Deleted old mp3 for ${q.id}`);
                }
            } else {
                 console.log(`  Skipped ${q.id}: No changes needed (${q.hiragana})`);
            }
        } catch (e) {
            console.error(`Failed on ${q.id}`, e);
        }
    }

    const newContent = `export const ${name} = ${JSON.stringify(dataset, null, 4)};\n`;
    fs.writeFileSync(filePath, newContent, 'utf-8');
};

const run = async () => {
    await patchParticles(n3_s_1, 'n3_s_1', 'frontend/src/data/questions_n3_syntax_1.js');
    await patchParticles(n3_s_2, 'n3_s_2', 'frontend/src/data/questions_n3_syntax_2.js');
    console.log("Particle Patch Complete!");
};

run();
