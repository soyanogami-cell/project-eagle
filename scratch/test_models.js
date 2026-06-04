require('dotenv').config();
const apiKey = process.env.GOOGLE_API_KEY;

const models = [
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
  'gemini-flash-latest',
  'gemini-pro-latest',
  'gemini-2.5-pro'
];

async function test(model) {
  console.log(`Testing model: ${model}`);
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: "Hello, say 'API works!'" }] }]
    })
  });
  
  if (response.ok) {
    const data = await response.json();
    console.log(`✅ ${model}: SUCCESS!`, data.candidates[0].content.parts[0].text.trim());
  } else {
    console.log(`❌ ${model}: FAILED with status ${response.status}`, await response.text());
  }
}

async function run() {
  for (const m of models) {
    await test(m);
  }
}

run();
