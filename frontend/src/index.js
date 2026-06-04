import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import './styles/themes.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/pixel-eagles.css';
import './styles/epic-eagle.css'; // High-Res Artwork
import App from './App';
import reportWebVitals from './reportWebVitals';

// === Firebase Cloud Storage Audio Redirect Interceptors ===
const STORAGE_BASE = "https://storage.googleapis.com/soya-eagle-online.appspot.com";

const shouldRedirectToStorage = (src) => {
  if (typeof src !== 'string') return false;
  // Do not redirect new mock tests, Haruka voice, Eiken, roleplay, school, or cat sound assets.
  // These are hosted directly on Firebase Hosting under frontend/public/assets.
  const skipKeywords = ['mock', 'haruka', 'eiken', 'roleplay', 'school', 'meow', 'neko'];
  const lowerSrc = src.toLowerCase();
  if (skipKeywords.some(k => lowerSrc.includes(k))) {
    return false;
  }
  return true;
};

// 1. Hook JavaScript new Audio()
const OriginalAudio = window.Audio;
window.Audio = class PatchedAudio extends OriginalAudio {
  constructor(src) {
    let patchedSrc = src;
    if (typeof src === 'string' && shouldRedirectToStorage(src)) {
      if (src.startsWith('/assets/audio/') || src.startsWith('assets/audio/')) {
        const cleanSrc = src.startsWith('/') ? src : `/${src}`;
        patchedSrc = `${STORAGE_BASE}${cleanSrc}`;
      } else if (src.startsWith('/audio/') || src.startsWith('audio/')) {
        const cleanSrc = src.startsWith('/') ? src : `/${src}`;
        patchedSrc = `${STORAGE_BASE}${cleanSrc}`;
      }
    }
    super(patchedSrc);
  }
};

// 2. Hook HTML <audio src="..."> element descriptors
const originalSrcDescriptor = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, 'src');
if (originalSrcDescriptor) {
  Object.defineProperty(HTMLMediaElement.prototype, 'src', {
    set(val) {
      let patchedVal = val;
      if (typeof val === 'string' && shouldRedirectToStorage(val)) {
        if (val.startsWith('/assets/audio/') || val.startsWith('assets/audio/')) {
          const cleanSrc = val.startsWith('/') ? val : `/${val}`;
          patchedVal = `${STORAGE_BASE}${cleanSrc}`;
        } else if (val.startsWith('/audio/') || val.startsWith('audio/')) {
          const cleanSrc = val.startsWith('/') ? val : `/${val}`;
          patchedVal = `${STORAGE_BASE}${cleanSrc}`;
        }
      }
      originalSrcDescriptor.set.call(this, patchedVal);
    },
    get() {
      return originalSrcDescriptor.get.call(this);
    },
    configurable: true,
    enumerable: true
  });
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

// Register Service Worker for PWA (skip in Capacitor native app)
if ('serviceWorker' in navigator && !window.Capacitor) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => console.log('[SW] Registered:', reg.scope))
      .catch(err => console.log('[SW] Registration failed:', err));
  });
}
