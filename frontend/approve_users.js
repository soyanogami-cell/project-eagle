const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs, doc, updateDoc } = require('firebase/firestore');

// We need the config from your frontend environment
require('dotenv').config({ path: './.env.local' });
require('dotenv').config();

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function approveAll() {
    try {
        console.log("Fetching users...");
        const querySnapshot = await getDocs(collection(db, "users"));
        let count = 0;
        for (const userDoc of querySnapshot.docs) {
            const data = userDoc.data();
            if (data.status === 'pending') {
                console.log(`Approving user: ${data.email} (${userDoc.id})`);
                await updateDoc(doc(db, "users", userDoc.id), { status: 'approved' });
                count++;
            }
        }
        console.log(`Successfully approved ${count} pending users.`);
        process.exit(0);
    } catch(e) {
        console.error("Error approving users:", e);
        process.exit(1);
    }
}
approveAll();
