// src/firebase.js
import { initializeApp } from "firebase/app";
import { initializeAuth, browserLocalPersistence } from "firebase/auth"; // getAuth の代わりに initializeAuth と browserLocalPersistence をインポート
import { getFirestore } from "firebase/firestore"; // ★追加
import { getAI, GoogleAIBackend } from "firebase/ai"; // ★追加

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

// iOS WKWebView における IndexedDB のハングアップを防ぐため、永続性を localStorage に明示的に固定
export const auth = initializeAuth(app, {
  persistence: browserLocalPersistence
});

export const db = getFirestore(app); // ★追加（これをApp.jsで使います）
export const ai = getAI(app, { backend: new GoogleAIBackend() }); // ★追加（これをAIエージェントで使います）