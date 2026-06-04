import dotenv from 'dotenv';
dotenv.config();

const key = process.env.REACT_APP_GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

const models = [
  "gemini-flash-latest",
  "gemini-pro-latest",
  "gemini-2.5-flash-lite",
  "gemini-2.0-flash-lite",
  "gemini-3.1-flash-lite"
];

async function test(model) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;
  const payload = {
    contents: [{ parts: [{ text: "Hello! Reply with 'Hi' if you work." }] }]
  };
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (res.ok) {
      console.log(`✅ [${model}] SUCCESS! Response:`, data.candidates?.[0]?.content?.parts?.[0]?.text?.trim());
      return true;
    } else {
      console.log(`❌ [${model}] FAILED: Status ${res.status}:`, data.error?.message);
      return false;
    }
  } catch (e) {
    console.log(`❌ [${model}] ERROR:`, e.message);
    return false;
  }
}

async function run() {
  for (const m of models) {
    const ok = await test(m);
    if (ok) {
      console.log(`🌟 WORKING MODEL FOUND: ${m}`);
      break;
    }
    await new Promise(r => setTimeout(r, 1000));
  }
}

run();
