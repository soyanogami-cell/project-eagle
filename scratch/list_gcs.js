const https = require('https');
const fs = require('fs');
const path = require('path');

const BUCKET = 'soya-eagle-online.firebasestorage.app';

async function getAccessToken() {
    const configPath = path.join(process.env.HOME, '.config/configstore/firebase-tools.json');
    if (!fs.existsSync(configPath)) {
        throw new Error("Firebase CLI token not found.");
    }
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    return config.tokens.access_token;
}

async function listFiles() {
    try {
        const token = await getAccessToken();
        const url = `https://storage.googleapis.com/storage/v1/b/${BUCKET}/o?prefix=guide/american-comparison/&maxResults=20`;
        
        https.get(url, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }, (res) => {
            let body = '';
            res.on('data', chunk => body += chunk);
            res.on('end', () => {
                if (res.statusCode === 200) {
                    const data = JSON.parse(body);
                    console.log('--- GCS Object List ---');
                    if (data.items) {
                        data.items.forEach(item => {
                            console.log(`Path: ${item.name}`);
                            console.log(`  NFC version: ${item.name.normalize('NFC')}`);
                            console.log(`  Match? ${item.name === item.name.normalize('NFC')}`);
                        });
                    } else {
                        console.log('No items found.');
                    }
                } else {
                    console.error(`Failed: ${res.statusCode} - ${body}`);
                }
            });
        }).on('error', err => {
            console.error('Network error:', err);
        });
    } catch (err) {
        console.error('Error:', err.message);
    }
}

listFiles();
