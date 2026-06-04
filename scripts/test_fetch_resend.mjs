import fetch from 'node-fetch'; // Just in case, but global fetch is in Node 24

const API_KEY = 're_V9WmKUUX_BgLSnC3ojMY9RR19zqXtKVuD';
const SENDER_EMAIL = 'soya@soya-eagle-online.com';
const TEST_RECIPIENT = 'nnno1999@gmail.com';

async function testFetch() {
    console.log('🧪 Testing Resend API with direct fetch...');
    try {
        const response = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                from: `Soya (Project Eagle) <${SENDER_EMAIL}>`,
                to: [TEST_RECIPIENT],
                subject: `[TEST FETCH] Connection & Timeout Verification`,
                html: `<p>This is a direct fetch test to verify that the API connection works and does not hang.</p>`
            }),
            signal: AbortSignal.timeout(8000)
        });

        console.log(`📡 HTTP Status: ${response.status} ${response.statusText}`);
        const data = await response.json();
        console.log('📦 Response JSON:', data);
    } catch (err) {
        console.error('❌ Error during fetch test:', err.message);
    }
}

testFetch();
