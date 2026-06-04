import fs from 'fs';
import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = fs.readFileSync('frontend/.env', 'utf8').match(/REACT_APP_GEMINI_API_KEY=([^\s]+)/)[1];
const genAI = new GoogleGenerativeAI(apiKey);

async function main() {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const audioData = fs.readFileSync('frontend/public/assets/audio/n5_listening_004.mp3');
    
    const result = await model.generateContent([
        {
            inlineData: {
                data: audioData.toString('base64'),
                mimeType: 'audio/mp3'
            }
        },
        "Transcribe this audio exactly as you hear it. Do not add any punctuation, just the exact words spoken."
    ]);
    
    console.log(result.response.text());
}
main();
