const admin = require('firebase-admin');
// Initialize with local default credentials
admin.initializeApp({
    credential: admin.credential.applicationDefault()
});

async function run() {
    try {
        const bucket = admin.storage().bucket();
        console.log("Bucket name:", bucket.name);
        const [files] = await bucket.getFiles({ prefix: 'guide/', maxResults: 10 });
        console.log("Found files prefix guide/:", files.map(f => f.name));
    } catch (e) {
        console.error("Error:", e);
    }
}
run();
