import dotenv from 'dotenv';
dotenv.config();

const key = process.env.GOOGLE_API_KEY;

async function test(modelName, apiVersion) {
  if (!key) {
    console.error("GOOGLE_API_KEY is not defined in .env");
    return;
  }
  console.log(`--- Testing ${modelName} on ${apiVersion} without generationConfig ---`);
  const url = `https://generativelanguage.googleapis.com/${apiVersion}/models/${modelName}:generateContent?key=${key}`;
  const payload = {
    contents: [{ parts: [{ text: "Hello! Respond with a simple greeting." }] }]
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    if (response.ok) {
      console.log(`✅ [SUCCESS]! Response:`, JSON.stringify(data.candidates?.[0]?.content?.parts?.[0]?.text));
      return true;
    } else {
      console.log(`❌ [FAILED] Status ${response.status}:`, JSON.stringify(data.error?.message || data));
      if (data.error?.details) {
        console.log(`   Details:`, JSON.stringify(data.error.details, null, 2));
      }
      return false;
    }
  } catch (e) {
    console.log(`❌ [ERROR] - ${e.message}`);
    return false;
  }
}

async function run() {
  await test('gemini-1.5-flash', 'v1');
  await test('gemini-1.5-pro', 'v1');
}

run();
