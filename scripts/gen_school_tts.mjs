import fs from 'fs';
import path from 'path';

// Create output directory
const outDir = path.resolve('frontend/public/assets/audio/school');
if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
}

const envPath = path.resolve('frontend/.env');
const envFile = fs.readFileSync(envPath, 'utf8');
const keyMatch = envFile.match(/REACT_APP_GOOGLE_API_KEY=([^\s]+)/);

if (!keyMatch) {
    console.error("API Key not found");
    process.exit(1);
}
const API_KEY = keyMatch[1];

function stripRuby(text) {
    if (!text) return text;
    return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$2');
}

async function synthesize(text, filename) {
    if (!text) return;
    const filepath = path.join(outDir, filename);
    if (fs.existsSync(filepath)) {
        console.log(`Skipping (exists): ${filename}`);
        return;
    }
    
    const cleanText = stripRuby(text);
    const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${API_KEY}`;
    
    const payload = {
        input: { text: cleanText },
        voice: { languageCode: "ja-JP", name: "ja-JP-Neural2-B" },
        audioConfig: { audioEncoding: "MP3" }
    };
    
    console.log(`Generating: ${filename} ("${text.substring(0, 20)}...")`);
    
    const resp = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    
    if (!resp.ok) {
        console.error(`Error generating ${filename}:`, resp.status, await resp.text());
        return;
    }
    
    const data = await resp.json();
    if (data.audioContent) {
        fs.writeFileSync(filepath, Buffer.from(data.audioContent, 'base64'));
    } else {
        console.error(`No audio content in response for ${filename}`);
    }
}

async function processCourse(courseData) {
    console.log(`Processing ${courseData.subject}...`);
    for (const unit of courseData.units) {
        for (const lesson of unit.lessons) {
            let stepIndex = 0;
            for (const step of lesson.steps) {
                const baseFilename = `school_${lesson.id}_s${stepIndex}`;
                
                if (step.chalkText) {
                    await synthesize(step.chalkText, `${baseFilename}_chalk.mp3`);
                }
                if (step.explanation) {
                    await synthesize(step.explanation, `${baseFilename}_exp.mp3`);
                }
                if (step.question) {
                    await synthesize(step.question, `${baseFilename}_q.mp3`);
                }
                stepIndex++;
            }
        }
    }
}

async function run() {
    try {
        const { grade1_math } = await import('../frontend/src/data/school/grade1_math.js');
        const { grade1_kokugo } = await import('../frontend/src/data/school/grade1_kokugo.js');
        const { grade1_music } = await import('../frontend/src/data/school/grade1_music.js');
        
        await processCourse(grade1_math);
        await processCourse(grade1_kokugo);
        await processCourse(grade1_music);
        
        console.log("All TTS generation complete!");
    } catch (e) {
        console.error("Error:", e);
    }
}

run();
