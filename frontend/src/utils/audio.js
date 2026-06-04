import { stripTags } from './textUtils';

export const isGlobalAudioMuted = () => {
    try { return localStorage.getItem('globalAudioMuted') === 'true'; } catch(e) { return false; }
};


// Global AudioContext to prevent exhaustion limits (max 6 in some browsers)
let globalAudioCtx = null;
const getAudioContext = () => {
    if (!globalAudioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) {
            globalAudioCtx = new AudioContext();
        }
    }
    return globalAudioCtx;
};

export const playTone = (freq, type, duration, vol = 0.15) => {
    if (isGlobalAudioMuted()) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    try {
        if (ctx.state === 'suspended') ctx.resume();
        const osc = ctx.createOscillator(); 
        const gain = ctx.createGain();
        osc.type = type; 
        osc.frequency.value = freq;
        
        const t = ctx.currentTime + 0.05; // 50ms offset to guarantee future scheduling
        gain.gain.setValueAtTime(0, Math.max(0, t - 0.01)); 
        gain.gain.linearRampToValueAtTime(vol, t + 0.03); 
        gain.gain.exponentialRampToValueAtTime(0.001, t + duration); 
        
        osc.connect(gain); 
        gain.connect(ctx.destination);
        osc.start(t); 
        osc.stop(t + duration);
    } catch(e) { console.error("playTone error:", e); }
};

export const playCorrectSound = (currentStreak = 0) => {
    if (isGlobalAudioMuted()) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    try {
        if (ctx.state === 'suspended') ctx.resume();
        const speed = 0.06; 
        const pitchShift = 1 + Math.min(currentStreak, 15) * 0.02; 
        const offset = 0.05;

        const scheduleTone = (freq, startTime, dur) => {
            const osc = ctx.createOscillator();
            const gn = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.value = freq;
            const t = ctx.currentTime + startTime + offset;
            gn.gain.setValueAtTime(0, Math.max(0, t - 0.01));
            gn.gain.linearRampToValueAtTime(0.15, t + 0.03);
            gn.gain.exponentialRampToValueAtTime(0.001, t + dur);
            osc.connect(gn); gn.connect(ctx.destination);
            osc.start(t); osc.stop(t + dur);
        };

        scheduleTone(523.25 * pitchShift, 0, 0.3);
        scheduleTone(659.25 * pitchShift, speed * 1, 0.3);
        scheduleTone(783.99 * pitchShift, speed * 2, 0.3);
        scheduleTone(1046.50 * pitchShift, speed * 3, 0.8);
    } catch(e) {}
};

export const playClearSound = () => {
    if (isGlobalAudioMuted()) return;
    const speed = 100;
    setTimeout(() => playTone(523.25, 'square', 0.4), 0);
    setTimeout(() => playTone(659.25, 'square', 0.4), speed);
    setTimeout(() => playTone(783.99, 'square', 0.4), speed*2);
    setTimeout(() => playTone(1046.50, 'square', 1.0), speed*3);
    setTimeout(() => playTone(1567.98, 'square', 1.5), speed*4);
};

export const playSchoolBell = () => {
    if (isGlobalAudioMuted()) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    
    try {
        // Force resume for browser autoplay policies
        if (ctx.state === 'suspended') {
            ctx.resume();
        }
        
        // E5, C5, D5, G4 | G4, D5, E5, C5
        const E5 = 659.25, C5 = 523.25, D5 = 587.33, G4 = 392.00;
        const speed = 0.6; // seconds
        const dur = 1.5; // seconds
        const type = 'sine';
        const offset = 0.05; // Safe scheduling offset

        const playNote = (freq, startTime) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = type;
            osc.frequency.value = freq;
            
            const time = ctx.currentTime + startTime + offset;
            
            // To prevent clicks and guarantee scheduling, always set value explicitly at start time
            gain.gain.setValueAtTime(0, Math.max(0, time - 0.01));
            gain.gain.linearRampToValueAtTime(0.3, time + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(time);
            osc.stop(time + dur);
        };

        playNote(E5, 0);
        playNote(C5, speed * 1);
        playNote(D5, speed * 2);
        playNote(G4, speed * 3);
        
        playNote(G4, speed * 5); // Pause before 2nd phrase
        playNote(D5, speed * 6);
        playNote(E5, speed * 7);
        playNote(C5, speed * 8);
    } catch(e) {
        console.warn("Failed to play school bell:", e);
    }
};

export const speak = (txt, lang, rate = 0.85) => {
    if (isGlobalAudioMuted()) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(txt); u.lang = lang; u.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    if (voices && voices.length > 0) {
        if (lang === 'en-US') {
            const foundVoice = voices.find(v => v.name === 'Google US English') || voices.find(v => v.lang.startsWith('en'));
            if (foundVoice) u.voice = foundVoice;
        } else if (lang === 'ja-JP') {
            const foundVoice = voices.find(v => v.name === 'Google 日本語' || v.name === 'Google Japanese') || voices.find(v => v.lang.startsWith('ja'));
            if (foundVoice) u.voice = foundVoice;
        }
    }
    window.speechSynthesis.speak(u);
};

let currentSchoolAudio = null;

export const playSchoolTTS = (filePath, fallbackText, lang = 'ja-JP', rate = 0.85) => {
    if (isGlobalAudioMuted()) return;
    window.speechSynthesis.cancel();
    
    if (currentSchoolAudio) {
        currentSchoolAudio.pause();
        currentSchoolAudio.currentTime = 0;
    }
    
    currentSchoolAudio = new Audio(filePath);
    currentSchoolAudio.play().catch(e => {
        console.warn("Failed to play MP3, falling back to synthesis:", e);
        if (fallbackText) {
            speak(fallbackText, lang, rate);
        }
    });
};

const fallbackTTSForQuestion = (q, playbackRate = 0.85) => {
    if (!q) return;

    // High-quality static MP3 injection for minimal pairs
    if (q.type === 'minimal_pairs') {
        // Only generated minimal pairs have pre-generated static MP3 files
        const hasStaticAudio = q.id && q.id.match(/^eng_l1_u1_mp\d+$/);
        
        if (hasStaticAudio) {
            // Added ?v=2 to bypass potential 404 caches from before the MP3s were generated
            const audio = new window.Audio(`/assets/audio/${q.id}.mp3?v=2`);
            audio.playbackRate = playbackRate;
            audio.play().catch(e => {
                console.warn("Could not play MP3, falling back to TTS", e);
                const textToSpeak = Array.isArray(q.english) ? q.english[0] : q.english;
                if (textToSpeak) speak(textToSpeak, 'en-US', playbackRate);
            });
            return;
        } else {
            // Synchronous fallback (essential for iOS Safari auto-play policies)
            const textToSpeak = Array.isArray(q.english) ? q.english[0] : q.english;
            if (textToSpeak) speak(textToSpeak, 'en-US', playbackRate);
            return;
        }
    }
    
    // Explicit TTS override
    if (q.tts) {
        speak(q.tts, /[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]/.test(q.tts) ? 'ja-JP' : 'en-US', playbackRate);
        return;
    }

    let rawText = "";
    if (q.explicitAudioText) rawText = q.explicitAudioText;
    else if (q.audioText) rawText = q.audioText;
    else if (q.type && q.type.startsWith('listening') && Array.isArray(q.script)) {
        rawText = q.script.map(s => s.text).join(' ');
    }
    else if (q.type && q.type.startsWith('listening') && q.question) {
        rawText = q.question;
    }
    else if (q.type === 'syntax') rawText = q.hiragana; 
    else if (q.type === 'counter') rawText = Array.isArray(q.english) ? q.english[0] : q.english;
    else if (q.type === 'kanji') rawText = Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana;
    else if (q.type === 'ad') rawText = Array.isArray(q.english) ? q.english[0] : q.english;
    else if (q.type === 'reading') rawText = (q.pronunciation || q.passage) + "。もんだい。" + (q.question || "");
    else if (q.type === 'minimal_pairs' || q.type === 'phonics') rawText = Array.isArray(q.english) ? q.english[0] : q.english;
    else if (q.direction === 'ja-to-en') rawText = q.pronunciation || (Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana) || (Array.isArray(q.kanji) ? q.kanji[0] : q.kanji);
    else if (q.direction === 'en-to-ja') rawText = Array.isArray(q.english) ? q.english[0] : q.english;
    else if (q.mode === 'JP_TO_EN') rawText = Array.isArray(q.hiragana) ? q.hiragana[0] : q.hiragana || q.passage;
    else if (q.type === 'grammar_adaptive' || q.type === 'grammar_recovery') rawText = q.japanese || q.hiragana || q.english;
    else if (q.type === 'kana') rawText = q.pronunciation || q.japanese;
    else rawText = q.display || (Array.isArray(q.english) ? q.english[0] : q.english);

    if (q.pronunciation && !q.direction && (q.mode === 'JP_TO_EN' || q.type === 'particle' || q.type === 'sentence' || q.type === 'greeting')) {
        rawText = q.pronunciation;
    }

    if (rawText) {
        rawText = stripTags(rawText);
        const isJapanese = /[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]/.test(rawText);
        let cleanText = rawText.replace(/_+|＿+/g, isJapanese ? "、、、" : " , , , ");
        
        if (q.type === 'reading') {
            window.speechSynthesis.cancel();
            const sentences = cleanText.replace(/([。！？!?\n])/g, "$1|").split("|").filter(s => s.trim() !== "");
            sentences.forEach(sentence => {
                const speakText = sentence.trim();
                if (!speakText) return;
                const u = new SpeechSynthesisUtterance(speakText);
                u.lang = isJapanese ? 'ja-JP' : 'en-US';
                u.rate = playbackRate;
                const voices = window.speechSynthesis.getVoices();
                if (voices && voices.length > 0) {
                    const foundVoice = isJapanese 
                        ? (voices.find(v => v.name.includes('Google 日本語') || v.name.includes('Japanese')) || voices.find(v => v.lang.startsWith('ja'))) 
                        : (voices.find(v => v.name.includes('Google US English')) || voices.find(v => v.lang.startsWith('en')));
                    if (foundVoice) u.voice = foundVoice;
                }
                window.speechSynthesis.speak(u);
            });
        } else {
            speak(cleanText, isJapanese ? 'ja-JP' : 'en-US', playbackRate);
        }
    }
};

let currentNativeAudio = null;

export const trackAudio = (audioObj) => {
    currentNativeAudio = audioObj;
};

export const stopAllAudio = () => {
    if (currentNativeAudio) {
        currentNativeAudio.pause();
        currentNativeAudio.currentTime = 0;
        currentNativeAudio = null;
    }
    if (currentHarukaAudio) {
        currentHarukaAudio.pause();
        currentHarukaAudio.currentTime = 0;
        currentHarukaAudio = null;
    }
    if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
    }
};

export const playAudioForQuestion = (q, playbackRate = 0.85, suffix = '') => {
    if (!q || isGlobalAudioMuted()) return;

    // --- Special override for N3 Grammar & Business (Adaptive Dual Audio) ---
    // These courses use our dual-generation dual-file system (_q.mp3, _a.mp3)
    let nativeAudioSrc = null;
    if (q.id && (q.id.startsWith('n3_g1_') || q.id.startsWith('n3_g2_') || q.id.startsWith('n3_hono_'))) {
        let dir = 'n3_grammar_v2';
        if (q.id.startsWith('n3_g1_')) dir = 'n3_grammar_v1';
        if (q.id.startsWith('n3_hono_')) dir = 'n3_business';
        const targetSuffix = suffix || '_q'; // Default to question mode
        nativeAudioSrc = `/assets/audio/${dir}/${q.id}${targetSuffix}.mp3?v=1.5`;
    } else if (q.id && (q.id.startsWith('k_') || q.id.startsWith('n2_k_'))) {
        // N3 & N2 Kanji Reading/Meaning audio files: voice_{id}_reading.mp3 / voice_{id}_meaning.mp3
        // App.js appends '_reading' to the ID for reading mode, so strip it to get the base ID
        const baseId = q.id.replace(/_reading$/, '').replace(/_meaning$/, '');
        const kanjiSuffix = q.type === 'kanji' ? '_meaning' : '_reading';
        nativeAudioSrc = `/assets/audio/voice_${baseId}${kanjiSuffix}.mp3`;
    } else {
        // Legacy fallback for other courses
        if (q.id && (String(q.id).startsWith('n3_listen_') || String(q.id).startsWith('n3_r_'))) {
            nativeAudioSrc = `/assets/audio/${q.id}.mp3`;
        } else if (q.audioFile) {
            // Static audio file (e.g., N5 mock listening)
            nativeAudioSrc = `${q.audioFile}?v=6.0`;
        } else {
            let rawPath = (typeof q.audio === 'string' ? q.audio : null) || q.audioUrl || q.audioPath;
            if (rawPath) {
                if (!rawPath.startsWith('/') && !rawPath.startsWith('http')) {
                    if (rawPath.startsWith('assets/')) {
                        rawPath = '/' + rawPath;
                    } else {
                        rawPath = '/assets/audio/' + rawPath;
                    }
                }
                nativeAudioSrc = `${rawPath}?v=6.0`;
            } else {
                nativeAudioSrc = (q.audioKey ? `/assets/audio/${q.audioKey}.mp3` : null) || (q.id && (q.id.startsWith('n4_listen_') || q.id.startsWith('n5_listen_')) ? `/assets/audio/voice_${q.id}.mp3` : null);
            }
        }
    }
    
    // Explicitly bypass TTS and force native playback if a valid audio source exists
    if (nativeAudioSrc && q.type !== 'minimal_pairs') {
        stopAllAudio(); // 既存の音声をすべて強制停止 (Idea 1 & 2)

        const audio = new window.Audio(nativeAudioSrc);
        audio.playbackRate = playbackRate;
        currentNativeAudio = audio; // シングルトンとして追跡

        audio.play().catch(e => {
            console.warn(`Could not play MP3 (${nativeAudioSrc}), falling back to TTS`, e);
            fallbackTTSForQuestion(q, playbackRate);
        });
        return;
    }

    // Call legacy fallback if no native audio exists
    fallbackTTSForQuestion(q, playbackRate);
};

export const playEquippedSound = (audioId, currentStreak = 0) => {
    if (isGlobalAudioMuted()) return;

    if (!audioId || audioId === 'default') {
        playCorrectSound(currentStreak);
        return;
    }

    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    try {
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gn = ctx.createGain();
        osc.connect(gn); gn.connect(ctx.destination);
        
        const pitchShift = 1 + Math.min(currentStreak, 15) * 0.02;

        if (audioId === 'fanfare') {
            osc.type = 'sawtooth'; // Idea 1: Brass feel
            osc.frequency.setValueAtTime(523.25 * pitchShift, ctx.currentTime);
            osc.frequency.setValueAtTime(659.25 * pitchShift, ctx.currentTime + 0.15);
            osc.frequency.setValueAtTime(783.99 * pitchShift, ctx.currentTime + 0.3);
            gn.gain.setValueAtTime(0, ctx.currentTime);
            gn.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.1); // slightly lower peak volume for sawtooth
            gn.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.8);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 0.8);
        } else if (audioId === 'heavy-synth') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(130.81 * pitchShift, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(65.41 * pitchShift, ctx.currentTime + 0.4);
            gn.gain.setValueAtTime(0, ctx.currentTime);
            gn.gain.linearRampToValueAtTime(0.6, ctx.currentTime + 0.05);
            gn.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 0.5);
        } else if (audioId === 'boss-clear') {
            osc.type = 'square';
            osc.frequency.setValueAtTime(440 * pitchShift, ctx.currentTime);
            osc.frequency.setValueAtTime(554.37 * pitchShift, ctx.currentTime + 0.2);
            osc.frequency.setValueAtTime(659.25 * pitchShift, ctx.currentTime + 0.4);
            gn.gain.setValueAtTime(0, ctx.currentTime);
            gn.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.1);
            gn.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.9);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 0.9);
        }
    } catch(e) {}
};

let currentHarukaAudio = null;

export const isHarukaVoiceEnabled = () => {
    try {
        const val = localStorage.getItem('harukaVoiceEnabled');
        return val === null ? true : val === 'true'; // キャッシュクリア時や初回アクセス時でもデフォルトでON！
    } catch (e) {
        return true;
    }
};

export const playHarukaVoice = (type, affectionLevel = 1, forceIndex = null) => {
    if (isGlobalAudioMuted() || !isHarukaVoiceEnabled()) return;

    try {
        if (currentHarukaAudio) {
            currentHarukaAudio.pause();
            currentHarukaAudio.currentTime = 0;
        }

        let filename = '';
        if (type === 'correct') {
            let idx;
            if (forceIndex !== null) {
                const baseIdx = Number(forceIndex);
                idx = baseIdx < 1 ? baseIdx + 1 : baseIdx;
                if (idx > 2) idx = 2;
            } else {
                idx = Math.random() > 0.5 ? 1 : 2;
            }
            filename = `haruka_correct_lvl${affectionLevel}_${idx}.mp3`;
        } else if (type === 'incorrect') {
            let idx;
            if (affectionLevel === 3) {
                idx = 1;
            } else if (forceIndex !== null) {
                const baseIdx = Number(forceIndex);
                idx = baseIdx < 1 ? baseIdx + 1 : baseIdx;
                if (idx > 2) idx = 2;
            } else {
                idx = Math.random() > 0.5 ? 1 : 2;
            }
            filename = `haruka_incorrect_lvl${affectionLevel}_${idx}.mp3`;
        } else if (type === 'tap') {
            filename = `haruka_tap_lvl${affectionLevel}.mp3`;
        } else if (type === 'levelup') {
            filename = 'haruka_levelup.mp3';
        } else if (type === 'promotion') {
            filename = 'haruka_promotion.mp3';
        }

        if (!filename) return;

        // Add ?v=2.5 version parameter to force bust browser and CDN caches
        const src = `/assets/audio/haruka/${filename}?v=2.5`;
        const audio = new window.Audio(src);
        audio.volume = 0.95;

        currentHarukaAudio = audio;
        audio.play().catch(e => console.warn("Failed to play Haruka voice:", e));
    } catch (e) {
        console.error("playHarukaVoice error:", e);
    }
};
