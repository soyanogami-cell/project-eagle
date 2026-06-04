const fs = require('fs');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Read env
const env = fs.readFileSync('../.env', 'utf-8');
const keyLine = env.split('\n').find(l => l.startsWith('GEMINI_TTS_API_KEY='));
const key = keyLine.split('=')[1].trim();

const genAI = new GoogleGenerativeAI(key);
const model = genAI.getGenerativeModel({ model: "gemini-3.1-flash-lite-preview" });

const jsPath = './src/data/courses/jlpt_n3/listening_overview_custom.js';
let jsText = fs.readFileSync(jsPath, 'utf-8');

async function run() {
    const regex = /"explanation":\s*"((?:\\.|[^"\\])*)"/g;
    let match;
    const matches = [];
    while ((match = regex.exec(jsText)) !== null) {
        matches.push({
            full: match[0],
            inner: match[1],
            index: match.index,
            length: match[0].length
        });
    }

    let modifiedText = jsText;
    // Process in reverse to avoid index shifting
    for (let i = matches.length - 1; i >= 0; i--) {
        const m = matches[i];
        if (!/[あ-んア-ン一-龥]/.test(m.inner)) continue;

        console.log(`Translating item ${i}...`);
        const textUnescaped = m.inner.replace(/\\n/g, '\n');
        const prompt = `Translate the following explanation to English. Keep the format exact, just translate the Japanese text into natural, helpful English for a student studying JLPT N3. Keep the '[Part 3: Overview Comprehension]' and 'Situation 👀:' prefixes intact.\n\n${textUnescaped}`;
        
        let success = false;
        let attempts = 0;
        while (!success && attempts < 5) {
            try {
                const result = await model.generateContent({
                    contents: [{ role: 'user', parts: [{ text: prompt }] }],
                    generationConfig: { temperature: 0.1 }
                });
                let trans = result.response.text().trim();
                trans = trans.replace(/"/g, '\\"').replace(/\n/g, '\\n');
                const newString = `"explanation": "${trans}"`;
                modifiedText = modifiedText.substring(0, m.index) + newString + modifiedText.substring(m.index + m.length);
                success = true;
            } catch (e) {
                attempts++;
                console.error(`Error translating (Attempt ${attempts}):`, e.message);
                if (attempts < 5) await new Promise(r => setTimeout(r, 5000));
            }
        }
        
        // slight delay to avoid rate limits
        await new Promise(r => setTimeout(r, 1000));
    }
    
    fs.writeFileSync(jsPath, modifiedText, 'utf-8');
    console.log("Done");
}

run();
