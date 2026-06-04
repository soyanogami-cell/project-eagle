const fs = require('fs');

async function testGeminiTTS() {
    const envFile = fs.readFileSync('frontend/.env', 'utf8');
    const apiKeyMatch = envFile.match(/REACT_APP_GEMINI_API_KEY=([^\s]+)/);
    if (!apiKeyMatch) {
        console.error("API Key not found");
        return;
    }
    const apiKey = apiKeyMatch[1];

    const model = 'gemini-3.1-flash-tts-preview';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    
    const payload = {
        contents: [{
            parts: [{text: "Say 'こんにちは、AI先生です' in a strict teacher voice, and also output the following JSON: {'status': 'success'}"}]
        }],
        generationConfig: {
            responseModalities: ["TEXT", "AUDIO"],
            speechConfig: {
                voiceConfig: {
                    prebuiltVoiceConfig: {
                        voiceName: "Aoede" // Puck, Charon, Kore, Fenrir, Aoede
                    }
                }
            }
        }
    };
    
    console.log(`Sending request to ${model}...`);
    try {
        const resp = await fetch(url, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(payload)
        });
        
        if (!resp.ok) {
            const errorText = await resp.text();
            console.error(`Error: ${resp.status}`);
            console.error(errorText);
            return;
        }
            
        const data = await resp.json();
        
        let hasAudio = false;
        const parts = data.candidates[0].content.parts;
        for (const part of parts) {
            if (part.text) {
                console.log("TEXT received:", part.text);
            }
            if (part.inlineData && part.inlineData.mimeType.startsWith('audio/')) {
                hasAudio = true;
                console.log(`Audio received! MIME type: ${part.inlineData.mimeType}`);
                const audioBuffer = Buffer.from(part.inlineData.data, 'base64');
                fs.writeFileSync("test_gemini_tts.wav", audioBuffer);
                console.log("Saved to test_gemini_tts.wav");
            }
        }
    } catch (e) {
        console.error("Request failed:", e);
    }
}
testGeminiTTS();
