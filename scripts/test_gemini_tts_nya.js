const fs = require('fs');
const path = require('path');

const envFile = fs.readFileSync(path.join(__dirname, '../frontend/.env'), 'utf8');
const GEMINI_KEY = envFile.match(/REACT_APP_GEMINI_API_KEY=([^\s]+)/)?.[1];

async function run() {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_KEY}`;
  const payload = {
    contents: [{ parts: [{ text: "テスト" }] }]
  };
  const resp = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  const text = await resp.text();
  console.log("Status:", resp.status);
  console.log(text.substring(0, 300));
}
run();
