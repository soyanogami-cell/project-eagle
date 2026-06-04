import { initializeApp } from 'firebase/app';
import { getFirestore, writeBatch, doc } from 'firebase/firestore';
import fs from 'fs';
import path from 'path';

const delay = ms => new Promise(res => setTimeout(res, ms));

const firebaseConfig = {
  apiKey: "AIzaSyDFc1BbNUnrIUnlarAVQCVVX8ODyjiL2UY",
  authDomain: "soya-eagle-online.firebaseapp.com",
  projectId: "soya-eagle-online",
  storageBucket: "soya-eagle-online.firebasestorage.app",
  messagingSenderId: "74783556078",
  appId: "1:74783556078:web:6ec45d5da1327185014eff"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function uploadCollection() {
    console.log('🚀 Starting TOEIC SEO Upload to Firestore via Web SDK...');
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

        // Batch upload (max 500 per batch in Firestore)
        let batch = writeBatch(db);
        let batchCount = 0;
        
        for (const word of words) {
            const data = vocabData[word];
            // Sanitize word for document ID (Firestore doc IDs cannot contain '/')
            const docId = encodeURIComponent(word);
            const docRef = doc(db, 'seo_vocab_toeic', docId);
            batch.set(docRef, data);
            batchCount++;

            if (batchCount === 490) { // Keep slightly under 500 to be safe
                await batch.commit();
                await delay(1000); // Wait 1 second between batches to avoid RESOURCE_EXHAUSTED
                totalUploaded += batchCount;
                console.log(`  ✅ Uploaded ${totalUploaded} words...`);
                batch = writeBatch(db);
                batchCount = 0;
            }
        }
        
        if (batchCount > 0) {
            await batch.commit();
            await delay(1000); // Wait 1 second between files
            totalUploaded += batchCount;
            console.log(`  ✅ Uploaded ${totalUploaded} words...`);
        }
    }

    console.log(`\n🎉 FINISHED! Total words uploaded: ${totalUploaded}`);
    process.exit(0);
}

uploadCollection().catch(e => {
    console.error('Fatal error', e);
    process.exit(1);
});
