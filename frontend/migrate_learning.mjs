import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, doc, setDoc, deleteDoc } from 'firebase/firestore';
import dotenv from 'dotenv';
dotenv.config({ path: './.env' });
dotenv.config();

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function migrate() {
    try {
        console.log("Fetching global_learned_answers...");
        const querySnapshot = await getDocs(collection(db, "global_learned_answers"));
        let count = 0;
        for (const docSnap of querySnapshot.docs) {
            const data = docSnap.data();
            const id = docSnap.id;
            if (id.startsWith('eng_') && id.includes('_en-to-ja') && data.direction === 'en-to-ja') {
                const newId = id.replace('_en-to-ja', '') + '_ja-to-en';
                console.log(`Migrating ${id} -> ${newId}`);
                await setDoc(doc(db, "global_learned_answers", newId), { ...data, direction: 'ja-to-en' });
                await deleteDoc(doc(db, "global_learned_answers", id));
                count++;
            }
        }
        console.log(`Successfully migrated ${count} documents.`);
        process.exit(0);
    } catch(e) {
        console.error(e);
        process.exit(1);
    }
}
migrate();
