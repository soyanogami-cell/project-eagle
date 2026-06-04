const fs = require('fs');

async function testEmotion() {
    const envFile = fs.readFileSync('frontend/.env', 'utf8');
    const apiKey = envFile.match(/REACT_APP_GEMINI_API_KEY=([^\s]+)/)[1];

    const model = 'gemini-3.1-flash-tts-preview';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    
    // Test 1: Cheerful
    const payload1 = {
        contents: [{ parts: [{ text: "Say this cheerfully: 'あー！もう！本当に信じられない！'" }] }],
        generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Aoede" } } } }
    };
    
    // Test 2: Angry
    const payload2 = {
        contents: [{ parts: [{ text: "Say this angrily: 'あー！もう！本当に信じられない！'" }] }],
        generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Aoede" } } } }
    };
    
    const res1 = await fetch(url, { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(payload1) });
    const data1 = await res1.json();
    fs.writeFileSync("test_cheerful.wav", Buffer.from(data1.candidates[0].content.parts[0].inlineData.data, 'base64'));

    const res2 = await fetch(url, { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(payload2) });
    const data2 = await res2.json();
    fs.writeFileSync("test_angry.wav", Buffer.from(data2.candidates[0].content.parts[0].inlineData.data, 'base64'));
    
    console.log("Saved both emotion tests");
}
testEmotion();
