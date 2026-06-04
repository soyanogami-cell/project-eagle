import React, { useState, useEffect, useRef } from 'react';
import './NekoAvatar.css';

// 7 AI-generated sprite poses
import nekoIdle from '../assets/neko_idle.png';
import nekoHappy from '../assets/neko_happy.png';
import nekoSad from '../assets/neko_sad.png';
import nekoBlink from '../assets/neko_blink.png';
import nekoSleep from '../assets/neko_sleep.png';
import nekoStretch from '../assets/neko_stretch.png';
import nekoPetting from '../assets/neko_petting.png';

// Load realistic cat audio samples
const sfxCache = {};
if (typeof window !== 'undefined') {
    sfxCache.meow_happy = new Audio('/assets/audio/meow_happy.mp3?v=6');
    sfxCache.meow_sad = new Audio('/assets/audio/meow_sad.mp3?v=6');
    sfxCache.purr = new Audio('/assets/audio/neko_purr.mp3?v=6');
    
    // Set volumes appropriately
    sfxCache.meow_happy.volume = 0.6;
    sfxCache.meow_sad.volume = 0.6;
    sfxCache.purr.volume = 0.5;
}

const playNekoSFX = (type) => {
    try {
        if (sfxCache[type]) {
            // Reset to beginning so it can play repeatedly
            sfxCache[type].currentTime = 0;
            const playPromise = sfxCache[type].play();
            // Handle browser autoplay policies safely
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.warn(`Audio playback for ${type} prevented by browser policy:`, error);
                });
            }
        }
    } catch (e) {
        console.warn("SFX failed", e);
    }
};

const NekoAvatar = ({ size = 'md', className = '', mood = 'idle', isCombo = false }) => {
    const [currentSprite, setCurrentSprite] = useState(nekoIdle);
    const [isHappyAnimating, setIsHappyAnimating] = useState(false);
    const [showEmote, setShowEmote] = useState(false);
    const [isPetting, setIsPetting] = useState(false);
    const blinkTimerRef = useRef(null);
    const idleCycleRef = useRef(0);
    const idleTimerRef = useRef(null);

    // Preload all sprites so there's no flicker on first swap
    useEffect(() => {
        const spritesToPreload = [nekoHappy, nekoSad, nekoBlink, nekoSleep, nekoStretch, nekoPetting];
        spritesToPreload.forEach(src => {
            const img = new Image();
            img.src = src;
        });
    }, []);

    // Auto-blink + idle variety (stretch randomly)
    useEffect(() => {
        if (mood !== 'idle' || isPetting) {
            if (blinkTimerRef.current) clearInterval(blinkTimerRef.current);
            if (idleTimerRef.current) clearInterval(idleTimerRef.current);
            return;
        }
        // Blink every ~2.5s
        blinkTimerRef.current = setInterval(() => {
            if (Math.random() > 0.4) {
                setCurrentSprite(nekoBlink);
                setTimeout(() => setCurrentSprite(nekoIdle), 200);
            }
        }, 2500);
        // Stretch every ~15s
        idleTimerRef.current = setInterval(() => {
            idleCycleRef.current += 1;
            if (idleCycleRef.current % 3 === 0) {
                setCurrentSprite(nekoStretch);
                setTimeout(() => setCurrentSprite(nekoIdle), 2000);
            }
        }, 15000);
        return () => {
            if (blinkTimerRef.current) clearInterval(blinkTimerRef.current);
            if (idleTimerRef.current) clearInterval(idleTimerRef.current);
        };
    }, [mood, isPetting]);

    // Mood-based sprite changes
    useEffect(() => {
        if (mood === 'happy') {
            playNekoSFX('meow_happy');
            setCurrentSprite(nekoHappy);
            setIsHappyAnimating(true);
            setShowEmote(true);
            const t1 = setTimeout(() => { setIsHappyAnimating(false); setCurrentSprite(nekoIdle); }, 1500);
            const t2 = setTimeout(() => setShowEmote(false), 1800);
            return () => { clearTimeout(t1); clearTimeout(t2); };
        } else if (mood === 'sad') {
            playNekoSFX('meow_sad');
            setCurrentSprite(nekoSad);
            const t = setTimeout(() => setCurrentSprite(nekoIdle), 3000);
            return () => clearTimeout(t);
        } else if (mood === 'blink') {
            setCurrentSprite(nekoBlink);
        } else {
            setCurrentSprite(nekoIdle);
        }
    }, [mood]);

    // Petting detection
    useEffect(() => {
        if (className === 'pet-jump') {
            playNekoSFX('purr');
            setIsPetting(true);
            setCurrentSprite(nekoPetting);
            setShowEmote(true);
            const t = setTimeout(() => {
                setIsPetting(false);
                setCurrentSprite(nekoIdle);
                setShowEmote(false);
            }, 1500);
            return () => clearTimeout(t);
        }
    }, [className]);

    // Idle timeout → sleep (60s no mood change)
    const sleepTimerRef = useRef(null);
    useEffect(() => {
        if (sleepTimerRef.current) clearTimeout(sleepTimerRef.current);
        if (mood === 'idle' && !isPetting) {
            sleepTimerRef.current = setTimeout(() => {
                setCurrentSprite(nekoSleep);
            }, 60000);
        }
        return () => { if (sleepTimerRef.current) clearTimeout(sleepTimerRef.current); };
    }, [mood, isPetting, isHappyAnimating]);

    const sizeMap = { sm: 48, md: 80, lg: 140, small: 48, medium: 80, standard: 80, large: 140, icon: 36 };
    const pixelSize = sizeMap[size] || 80;

    // CSS animation class (subtle movement on top of sprite swaps)
    let animClass = '';
    if (isHappyAnimating) {
        animClass = isCombo ? 'neko-tail-chase' : 'neko-pounce';
    } else if (isPetting) {
        animClass = 'neko-pet-purr';
    } else if (mood === 'sad') {
        animClass = 'neko-sad';
    } else if (currentSprite === nekoSleep) {
        animClass = 'neko-sleep';
    } else {
        animClass = 'neko-idle-sway';
    }

    const emoteIcon = isPetting ? '❤️' : (isCombo ? '🐾' : '🐟');

    return (
        <div className="shiba-avatar-wrapper" style={{ position: 'relative', display: 'inline-block' }}>
            {showEmote && (
                <div className="neko-emote" key={`emote-${Date.now()}`}>
                    {emoteIcon}
                </div>
            )}

            <div className={`shiba-avatar-inner ${animClass}`} style={{ position: 'relative', width: pixelSize, height: pixelSize }}>
                <img
                    key={currentSprite} // Forces remount and triggers animation on sprite change
                    src={currentSprite}
                    alt="Neko Character"
                    style={{
                        width: '100%',
                        height: '100%',
                        display: 'block',
                        imageRendering: 'pixelated',
                        objectFit: 'contain',
                        animation: 'nekoSpriteSwap 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275)', // Bouncy pop transition
                    }}
                />
            </div>
        </div>
    );
};

export default NekoAvatar;
