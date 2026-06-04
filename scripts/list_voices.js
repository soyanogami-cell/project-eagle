const fs = require('fs');

async function listVoices() {
    const envFile = fs.readFileSync('frontend/.env', 'utf8');
    const apiKeyMatch = envFile.match(/REACT_APP_GOOGLE_API_KEY=([^\s]+)/);
    if (!apiKeyMatch) {
        console.error("API Key not found");
        return;
    }
    const apiKey = apiKeyMatch[1];

    const url = `https://texttospeech.googleapis.com/v1/voices`;
    const resp = await fetch(url, {
        headers: {
            'x-goog-api-key': apiKey
        }
    });
    const data = await resp.json();
    
    if (data.voices) {
        data.voices.forEach(v => {
            if (v.name.includes("ja-JP") || v.name.includes("en-US")) {
                if (v.name.includes("Chirp") || v.name.includes("Journey") || v.name.includes("Studio")) {
                    console.log(v.name);
                }
            }
        });
    } else {
        console.log(data);
    }
}
listVoices();
