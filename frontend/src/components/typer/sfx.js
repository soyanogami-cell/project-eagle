import { FINGER_MAP } from './VirtualKeyboard';

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

export const playTypeSound = (combo, key = '') => {
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    // Determine pan based on left/right hand
    let panValue = 0;
    if (key) {
        const finger = FINGER_MAP[key.toLowerCase()];
        if (finger && finger.endsWith('-l')) panValue = -0.6; // Left hand
        if (finger && finger.endsWith('-r')) panValue = 0.6;  // Right hand
    }
    
    // Pitch goes up with combo, giving a satisfying rising tone
    const pitch = 300 + Math.min(combo, 50) * 15;
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
    
    gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
    
    if (audioCtx.createStereoPanner) {
        const panner = audioCtx.createStereoPanner();
        panner.pan.value = panValue;
        osc.connect(gain);
        gain.connect(panner);
        panner.connect(audioCtx.destination);
    } else {
        osc.connect(gain);
        gain.connect(audioCtx.destination);
    }
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.1);
};

export const playErrorSound = () => {
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'square';
    // Dull thud
    osc.frequency.setValueAtTime(150, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.15);
    
    gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.15);
};
