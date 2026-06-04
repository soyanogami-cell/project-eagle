import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { SEO_VOCAB_MTFUJI } from '../frontend/src/data/seo_vocab_mtfuji.js';
import { SEO_VOCAB_WAGASHI } from '../frontend/src/data/seo_vocab_wagashi.js';
import { SEO_VOCAB_KIMONO } from '../frontend/src/data/seo_vocab_kimono.js';

// Initialize Firebase Admin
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

async function uploadCultureCollection() {
    console.log('🚀 Starting Culture SEO Upload to Firestore (seo_vocab_jlpt)...');
    
    const themes = [
        { name: '🗻 Mount Fuji', data: SEO_VOCAB_MTFUJI },
        { name: '🍡 Wagashi', data: SEO_VOCAB_WAGASHI },
        { name: '👘 Kimono', data: SEO_VOCAB_KIMONO }
    ];

    let totalUploaded = 0;

    for (const theme of themes) {
        console.log(`\n📄 Processing theme: ${theme.name}`);
        const vocabData = theme.data;
        const keys = Object.keys(vocabData);
        console.log(`Found ${keys.length} items for ${theme.name}.`);

        // Batch upload
        let batch = db.batch();
        let batchCount = 0;
        
        for (const key of keys) {
            const data = vocabData[key];
            // Sanitize key for document ID
            const docId = encodeURIComponent(key);
            const docRef = db.collection('seo_vocab_jlpt').doc(docId);
            batch.set(docRef, data);
            batchCount++;

            if (batchCount === 500) {
                await batch.commit();
                totalUploaded += batchCount;
                console.log(`  ✅ Uploaded ${totalUploaded} items...`);
                batch = db.batch();
                batchCount = 0;
            }
        }
        
        if (batchCount > 0) {
            await batch.commit();
            totalUploaded += batchCount;
            console.log(`  ✅ Uploaded ${totalUploaded} items...`);
        }
    }

    console.log(`\n🎉 FINISHED! Total culture items uploaded to Firestore: ${totalUploaded}`);
}

uploadCultureCollection().catch(console.error);
