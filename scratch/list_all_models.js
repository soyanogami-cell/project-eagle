require('dotenv').config();
const apiKey = process.env.GOOGLE_API_KEY;

async function run() {
  let url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
  const response = await fetch(url);
  if (response.ok) {
    const data = await response.json();
    const list = data.models.filter(m => m.supportedGenerationMethods.includes('generateContent'));
    console.log('Page 1 models:', list.map(m => m.name));
    if (data.nextPageToken) {
      const url2 = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}&pageToken=${data.nextPageToken}`;
      const res2 = await fetch(url2);
      if (res2.ok) {
        const data2 = await res2.json();
        const list2 = data2.models.filter(m => m.supportedGenerationMethods.includes('generateContent'));
        console.log('Page 2 models:', list2.map(m => m.name));
      }
    }
  } else {
    console.error('Failed:', response.status, await response.text());
  }
}

run();
