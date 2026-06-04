import dotenv from 'dotenv';
dotenv.config();

const key = process.env.REACT_APP_GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

async function listModels() {
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    if (res.ok) {
      console.log("✅ Models found:");
      data.models.forEach(m => console.log(`  - ${m.name} (${m.displayName})`));
    } else {
      console.log("❌ Failed to list models:", res.status, data.error?.message);
    }
  } catch (e) {
    console.log("❌ Error listing models:", e.message);
  }
}

listModels();
