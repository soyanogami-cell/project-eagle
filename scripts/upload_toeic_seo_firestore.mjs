import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import fs from 'fs';
import path from 'path';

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

async function uploadCollection() {
    console.log('🚀 Starting TOEIC SEO Upload to Firestore...');
    const seoDir = path.join(process.cwd(), 'frontend', 'src', 'data', 'toeic_seo');
    const files = fs.readdirSync(seoDir).filter(f => f.startsWith('seo_vocab_toeic_') && f.endsWith('.js'));
    
    let totalUploaded = 0;

    for (const file of files) {
        console.log(`\n📄 Processing file: ${file}`);
        const filePath = path.join(seoDir, file);
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Find the first '{' which starts the JSON object
        const startIndex = content.indexOf('{');
        // Remove trailing ';' if exists
        const jsonStr = content.substring(startIndex).replace(/;\s*$/, '');
        
        let vocabData;
        try {
            vocabData = JSON.parse(jsonStr);
        } catch (e) {
            console.error(`❌ Failed to parse JSON in ${file}`, e.message);
            continue;
        }

        const words = Object.keys(vocabData);
        console.log(`Found ${words.length} words in ${file}.`);

        // Batch upload
        let batch = db.batch();
        let batchCount = 0;
        
        for (const word of words) {
            const data = vocabData[word];
            // Sanitize word for document ID (Firestore doc IDs cannot contain '/')
            const docId = encodeURIComponent(word);
            const docRef = db.collection('seo_vocab_toeic').doc(docId);
            batch.set(docRef, data);
            batchCount++;

            if (batchCount === 500) {
                await batch.commit();
                totalUploaded += batchCount;
                console.log(`  ✅ Uploaded ${totalUploaded} words...`);
                batch = db.batch();
                batchCount = 0;
            }
        }
        
        if (batchCount > 0) {
            await batch.commit();
            totalUploaded += batchCount;
            console.log(`  ✅ Uploaded ${totalUploaded} words...`);
        }
    }

    console.log(`\n🎉 FINISHED! Total words uploaded: ${totalUploaded}`);
}

uploadCollection().catch(console.error);
