const fs = require('fs');
const path = require('path');
const https = require('https');

const BUCKET = 'soya-eagle-online.firebasestorage.app';
const PROJECT_DIR = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)';
const SOURCE_DIR = path.join(PROJECT_DIR, 'frontend/temp_public_heavy/guide');
const CONCURRENCY = 100; // Adjust based on network throughput

// Keep-Alive agent to avoid TCP handshake overhead on every file
const agent = new https.Agent({
    keepAlive: true,
    maxSockets: CONCURRENCY
});

async function getAccessToken() {
    const configPath = path.join(process.env.HOME, '.config/configstore/firebase-tools.json');
    if (!fs.existsSync(configPath)) {
        throw new Error("Firebase CLI is not logged in. Please run 'npx firebase login' first.");
    }
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    return config.tokens.access_token;
}

function getAllFiles(dir, filesList = []) {
    if (!fs.existsSync(dir)) return filesList;
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const name = path.join(dir, file);
        if (fs.statSync(name).isDirectory()) {
            getAllFiles(name, filesList);
        } else {
            filesList.push(name);
        }
    }
    return filesList;
}

function checkFileExists(relativePath, accessToken) {
    return new Promise((resolve) => {
        const nameInBucket = `guide/${relativePath}`;
        const options = {
            hostname: 'storage.googleapis.com',
            path: `/storage/v1/b/${BUCKET}/o/${encodeURIComponent(nameInBucket)}`,
            method: 'GET',
            agent: agent,
            headers: {
                'Authorization': `Bearer ${accessToken}`
            }
        };

        const req = https.request(options, (res) => {
            res.on('data', () => {});
            res.on('end', () => {
                resolve(res.statusCode === 200);
            });
        });

        req.on('error', () => resolve(false));
        req.end();
    });
}

function uploadFile(localPath, relativePath, accessToken) {
    return new Promise((resolve, reject) => {
        const fileContent = fs.readFileSync(localPath);
        const nameInBucket = `guide/${relativePath}`;
        
        let contentType = 'text/html; charset=utf-8';
        if (localPath.endsWith('.css')) contentType = 'text/css';
        else if (localPath.endsWith('.js')) contentType = 'application/javascript';
        else if (localPath.endsWith('.json')) contentType = 'application/json';
        else if (localPath.endsWith('.png')) contentType = 'image/png';
        else if (localPath.endsWith('.svg')) contentType = 'image/svg+xml';

        const options = {
            hostname: 'storage.googleapis.com',
            path: `/upload/storage/v1/b/${BUCKET}/o?uploadType=media&name=${encodeURIComponent(nameInBucket)}`,
            method: 'POST',
            agent: agent,
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': contentType,
                'Content-Length': fileContent.length
            }
        };

        const req = https.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                if (res.statusCode === 200 || res.statusCode === 201) {
                    resolve();
                } else {
                    reject(new Error(`Status ${res.statusCode}: ${body}`));
                }
            });
        });

        req.on('error', (e) => reject(e));
        req.write(fileContent);
        req.end();
    });
}

async function run() {
    try {
        console.log("🔑 Fetching Firebase access token...");
        const accessToken = await getAccessToken();

        console.log(`📂 Scanning local files under ${SOURCE_DIR}...`);
        const files = getAllFiles(SOURCE_DIR);
        const totalFiles = files.length;
        console.log(`📋 Found ${totalFiles} files to sync.`);

        if (totalFiles === 0) {
            console.log("🎉 No files found to upload. Sync complete.");
            return;
        }

        console.log(`⚡️ Starting upload to GCS bucket ${BUCKET} (Concurrency: ${CONCURRENCY})...`);
        let completed = 0;
        let active = 0;
        let index = 0;
        let errors = 0;

        const startTime = Date.now();

        return new Promise((resolve) => {
            function next() {
                if (index >= totalFiles) {
                    if (active === 0) {
                        const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
                        console.log(`\n🎉 Upload Complete! Successfully synced ${completed}/${totalFiles} files in ${elapsed}s (Errors: ${errors}).`);
                        resolve();
                    }
                    return;
                }

                const localPath = files[index++];
                const relativePath = path.relative(SOURCE_DIR, localPath);
                active++;

                // First check if the file is already uploaded to avoid re-uploading
                checkFileExists(relativePath, accessToken)
                    .then((exists) => {
                        if (exists) {
                            completed++;
                            active--;
                            // Throttle progress log slightly
                            if (completed % 10 === 0 || completed === totalFiles) {
                                const pct = ((completed / totalFiles) * 100).toFixed(1);
                                const elapsed = (Date.now() - startTime) / 1000;
                                const rate = (completed / elapsed).toFixed(1);
                                process.stdout.write(`\r🚀 Progress: ${completed}/${totalFiles} (${pct}%) | Skip-rate: ${rate} files/s | Active: ${active} `);
                            }
                            next();
                            return;
                        }

                        // File does not exist, upload it
                        uploadFile(localPath, relativePath, accessToken)
                            .then(() => {
                                completed++;
                                active--;
                                
                                const pct = ((completed / totalFiles) * 100).toFixed(1);
                                const elapsed = (Date.now() - startTime) / 1000;
                                const rate = (completed / elapsed).toFixed(1);
                                process.stdout.write(`\r🚀 Progress: ${completed}/${totalFiles} (${pct}%) | Sync-rate: ${rate} files/s | Active: ${active} `);
                                
                                next();
                            })
                            .catch((err) => {
                                errors++;
                                active--;
                                console.error(`\n❌ Error uploading ${relativePath}:`, err.message);
                                
                                // Simple retry once after 1s
                                setTimeout(() => {
                                    active++;
                                    uploadFile(localPath, relativePath, accessToken)
                                        .then(() => {
                                            completed++;
                                            active--;
                                            next();
                                        })
                                        .catch((retryErr) => {
                                            active--;
                                            console.error(`\n❌ Retry failed for ${relativePath}:`, retryErr.message);
                                            next();
                                        });
                                }, 1000);
                            });
                    });
            }

            // Fill up pool
            for (let i = 0; i < Math.min(CONCURRENCY, totalFiles); i++) {
                next();
            }
        });
    } catch (e) {
        console.error("Fatal Error:", e.message);
    }
}

run();
