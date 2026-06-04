import { initializeApp } from 'firebase/app';
import { getFirestore, writeBatch, doc } from 'firebase/firestore';
import { SEO_VOCAB_KABUKI } from '../frontend/src/data/seo_vocab_kabuki.js';
import { SEO_VOCAB_SUMO } from '../frontend/src/data/seo_vocab_sumo.js';
import { SEO_VOCAB_RAKUGO } from '../frontend/src/data/seo_vocab_rakugo.js';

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

async function uploadCultureCollectionPart3() {
    console.log('🚀 Starting Part 3 Culture SEO Upload to Firestore via Web SDK...');
    
    const themes = [
        { name: '🎭 Kabuki & Noh', data: SEO_VOCAB_KABUKI },
        { name: '🏆 Sumo Wrestling', data: SEO_VOCAB_SUMO },
        { name: '🗣️ Rakugo & Yose', data: SEO_VOCAB_RAKUGO }
    ];

    let totalUploaded = 0;

    for (const theme of themes) {
        console.log(`\n📄 Processing theme: ${theme.name}`);
        const vocabData = theme.data;
        const keys = Object.keys(vocabData);
        console.log(`Found ${keys.length} items for ${theme.name}.`);

        let batch = writeBatch(db);
        let batchCount = 0;
        
        for (const key of keys) {
            const data = vocabData[key];
            // Sanitize key for document ID
            const docId = encodeURIComponent(key).replace(/\./g, '%2E');
            const docRef = doc(db, 'seo_vocab_jlpt', docId);
            batch.set(docRef, data);
            batchCount++;

            if (batchCount === 490) { 
                await batch.commit();
                await delay(1000); 
                totalUploaded += batchCount;
                console.log(`  ✅ Uploaded ${totalUploaded} items...`);
                batch = writeBatch(db);
                batchCount = 0;
            }
        }
        
        if (batchCount > 0) {
            await batch.commit();
            await delay(1000); 
            totalUploaded += batchCount;
            console.log(`  ✅ Uploaded ${totalUploaded} items...`);
        }
    }

    console.log(`\n🎉 FINISHED! Total culture part 3 items uploaded to Firestore: ${totalUploaded}`);
}

uploadCultureCollectionPart3().catch(e => {
    console.error('Fatal error during culture upload part 3', e);
    process.exit(1);
});
