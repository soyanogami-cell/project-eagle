const fs = require('fs');

async function testGeminiAudio() {
    // Read API key from frontend/.env
    const envFile = fs.readFileSync('frontend/.env', 'utf8');
    const apiKeyMatch = envFile.match(/REACT_APP_GEMINI_API_KEY=(.*)/);
    if (!apiKeyMatch) {
        console.error("API Key not found in frontend/.env");
        return;
    }
    const apiKey = apiKeyMatch[1].trim();

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    
    const payload = {
        contents: [{
            parts: [{text: "Say 'Hello, how are you?' and also output the following JSON: {'status': 'success'}"}]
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
    
    console.log("Sending request to Gemini API...");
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
        
        let hasText = false;
        let hasAudio = false;
        
        const parts = data.candidates[0].content.parts;
        for (const part of parts) {
            if (part.text) {
                hasText = true;
                console.log("--- TEXT OUTPUT ---");
                console.log(part.text);
            } else if (part.inlineData && part.inlineData.mimeType.startsWith('audio/')) {
                hasAudio = true;
                console.log("--- AUDIO OUTPUT ---");
                console.log(`Audio received! MIME type: ${part.inlineData.mimeType}`);
                const audioBuffer = Buffer.from(part.inlineData.data, 'base64');
                fs.writeFileSync("test_output.wav", audioBuffer);
                console.log("Saved to test_output.wav");
            }
        }
        
        if (hasText && hasAudio) {
            console.log("SUCCESS! Both Text and Audio were returned in the same response.");
        }
    } catch (e) {
        console.error("Request failed:", e);
    }
}

testGeminiAudio();
