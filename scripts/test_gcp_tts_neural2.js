const fs = require('fs');

async function testTTS() {
    const envFile = fs.readFileSync('frontend/.env', 'utf8');
    const apiKeyMatch = envFile.match(/REACT_APP_GOOGLE_API_KEY=([^\s]+)/);
    if (!apiKeyMatch) {
        console.error("API Key not found");
        return;
    }
    const apiKey = apiKeyMatch[1];

    const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;
    const payload = {
        input: { text: "こんにちは" },
        voice: { languageCode: "ja-JP", name: "ja-JP-Neural2-B" },
        audioConfig: { audioEncoding: "MP3" }
    };
    
    console.log("Sending TTS request...");
    const resp = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    
    if (!resp.ok) {
        console.error("Error:", resp.status);
        const err = await resp.text();
        console.error(err);
        return;
    }
    
    const data = await resp.json();
    if (data.audioContent) {
        console.log("SUCCESS! Received audioContent.");
    } else {
        console.log("No audio content?", data);
    }
}
testTTS();
