require('dotenv').config();
const apiKey = process.env.GOOGLE_API_KEY;

async function run() {
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
  const response = await fetch(url);
  if (response.ok) {
    const data = await response.json();
    console.log(JSON.stringify(data, null, 2));
  } else {
    console.error('Failed to list models:', response.status, await response.text());
  }
}

run();
