require('dotenv').config();
const apiKey = process.env.GOOGLE_API_KEY;

async function test() {
  const model = 'gemini-2.5-flash';
  console.log(`Testing model: ${model} with GOOGLE_API_KEY...`);
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: "Hello, say 'API works!' in exactly 3 words." }] }]
    })
  });
  
  if (response.ok) {
    const data = await response.json();
    console.log(`✅ SUCCESS!`, data.candidates[0].content.parts[0].text.trim());
  } else {
    console.log(`❌ FAILED with status ${response.status}`, await response.text());
  }
}

test();
