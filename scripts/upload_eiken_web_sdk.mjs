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
    console.log('🚀 Starting EIKEN SEO Upload to Firestore via Web SDK...');
    const seoDir = path.join(process.cwd(), 'frontend', 'src', 'data', 'eiken_seo');
    if (!fs.existsSync(seoDir)) {
        console.log('EIKEN SEO directory not found yet.');
        return;
    }
    const files = fs.readdirSync(seoDir).filter(f => f.startsWith('seo_vocab_eiken_') && f.endsWith('.js'));
    
    let totalUploaded = 0;

    for (const file of files) {
        console.log(`\n📄 Processing file: ${file}`);
        const filePath = path.join(seoDir, file);
        let content = fs.readFileSync(filePath, 'utf8');
        
        const startIndex = content.indexOf('{');
        if (startIndex === -1) continue;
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

        let batch = writeBatch(db);
        let batchCount = 0;
        
        for (const word of words) {
            const data = vocabData[word];
            // Fix invalid document IDs
            const docId = encodeURIComponent(word).replace(/\./g, '%2E');
            const docRef = doc(db, 'seo_vocab_eiken', docId);
            batch.set(docRef, data);
            batchCount++;

            if (batchCount === 490) { 
                await batch.commit();
                await delay(1000); 
                totalUploaded += batchCount;
                console.log(`  ✅ Uploaded ${totalUploaded} words...`);
                batch = writeBatch(db);
                batchCount = 0;
            }
        }
        
        if (batchCount > 0) {
            await batch.commit();
            await delay(1000); 
            totalUploaded += batchCount;
            console.log(`  ✅ Uploaded ${totalUploaded} words...`);
        }
    }

    console.log(`\n🎉 EIKEN FINISHED! Total words uploaded: ${totalUploaded}`);
}

uploadCollection().catch(e => {
    console.error('Fatal error', e);
    process.exit(1);
});
