import dotenv from 'dotenv';
dotenv.config();

const key = process.env.REACT_APP_GEMINI_API_KEY;

async function test(model) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;
  const payload = {
    contents: [{ parts: [{ text: "Respond with 'Hello' if you hear me." }] }]
  };
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (res.ok) {
      console.log(`✅ [${model}] SUCCESS! Response:`, data.candidates?.[0]?.content?.parts?.[0]?.text);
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
  await test('gemini-1.5-flash');
  await test('gemini-1.5-pro');
  await test('gemini-1.0-pro');
  await test('gemini-pro');
}

run();
