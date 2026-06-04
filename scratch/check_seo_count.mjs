import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

try {
    initializeApp({
        credential: applicationDefault(),
        projectId: 'soya-eagle-online'
    });
} catch (e) {
    if (!/already exists/i.test(e.message)) {
        console.error('Firebase initialization error', e.stack);
    }
}

const db = getFirestore();

async function checkCounts() {
    console.log("Checking Firestore SEO collections count...");
    const collections = ['seo_vocab_jlpt', 'seo_vocab_toeic', 'seo_vocab_eiken'];
    
    for (const collName of collections) {
        try {
            const snap = await db.collection(collName).limit(5).get();
            const size = snap.size;
            console.log(`Collection '${collName}': size is at least ${size}`);
            if (size > 0) {
                const docIds = [];
                snap.forEach(doc => docIds.push(decodeURIComponent(doc.id)));
                console.log(`  Sample doc IDs: ${docIds.join(', ')}`);
            }
        } catch (error) {
            console.error(`Error querying '${collName}':`, error.message);
        }
    }
}

checkCounts().catch(console.error);
