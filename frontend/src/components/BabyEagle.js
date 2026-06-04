import React, { useContext, useState, useEffect, useRef } from 'react';
import { AppContext } from '../contexts/AppContext';
import { ACCESSORIES } from '../constants/shopItems';

import CanvasEagle from './CanvasEagle';
import ShibaAvatar from './ShibaAvatar';
import NekoAvatar from './NekoAvatar';
import KaomojiAvatar from './KaomojiAvatar';
import { useSmiley } from '../contexts/SmileyContext';

// Self-contained smiley avatar with idle timer + hover wink + combo escalation
const FACE_CONFIG = {
    ':)':      { color: '#1abc9c', scale: 1.0,  anim: '' },
    ':D':      { color: '#2ecc71', scale: 1.05, anim: '' },
    'xD':      { color: '#f39c12', scale: 1.1,  anim: '' },
    'XD!':     { color: '#f39c12', scale: 1.1,  anim: 'smiley-shake 0.4s infinite' },
    'XD!!':    { color: '#e67e22', scale: 1.2,  anim: 'smiley-hype 0.3s infinite' },
    'XD!!!':   { color: '#e74c3c', scale: 1.3,  anim: 'smiley-hype 0.25s infinite' },
    'XD!!!!!': { color: '#9b59b6', scale: 1.4,  anim: 'smiley-legendary 1s infinite' },
    ':(':      { color: '#e74c3c', scale: 1.0,  anim: '' },
    ';(':      { color: '#e74c3c', scale: 1.0,  anim: 'smiley-shrink 0.5s ease-out' },
    'Zzz':     { color: '#95a5a6', scale: 1.0,  anim: '' },
    ';)':      { color: '#1abc9c', scale: 1.0,  anim: '' },
    ':o':      { color: '#f39c12', scale: 1.0,  anim: '' },
};

const SMILEY_KEYFRAMES = `
@keyframes smiley-shake {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(-3deg); }
  75% { transform: rotate(3deg); }
}
@keyframes smiley-hype {
  0%, 100% { transform: rotate(0deg) scale(1); }
  25% { transform: rotate(-5deg) scale(1.05); }
  75% { transform: rotate(5deg) scale(1.05); }
}
@keyframes smiley-legendary {
  0%, 100% { opacity: 1; text-shadow: 0 0 10px currentColor; }
  50% { opacity: 0.85; text-shadow: 0 0 30px currentColor, 0 0 60px currentColor; }
}
@keyframes smiley-shrink {
  0% { transform: scale(1.3); }
  50% { transform: scale(0.7); }
  100% { transform: scale(1); }
}
`;

const SmileyAvatar = ({ size, isPetting }) => {
    const { face, triggerEmotion } = useSmiley();
    const [isHovering, setIsHovering] = useState(false);
    const idleTimerRef = useRef(null);

    // Idle timer: 60s no interaction → Zzz
    useEffect(() => {
        const resetIdle = () => {
            if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
            if (face === 'Zzz') triggerEmotion('IDLE');
            idleTimerRef.current = setTimeout(() => triggerEmotion('SLEEPY'), 60000);
        };
        const events = ['mousemove', 'keydown', 'click', 'touchstart'];
        events.forEach(ev => window.addEventListener(ev, resetIdle, { passive: true }));
        resetIdle();
        return () => {
            if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
            events.forEach(ev => window.removeEventListener(ev, resetIdle));
        };
    }, [face, triggerEmotion]);

    const displayFace = isHovering ? ';)' : face;
    const config = FACE_CONFIG[displayFace] || FACE_CONFIG[':)'];
    const baseFontSize = size === 'large' ? 4 : (size === 'standard' ? 3 : 2);
    const scaledSize = baseFontSize * config.scale;

    return (
        <>
            <style>{SMILEY_KEYFRAMES}</style>
            <div
                className={isPetting ? 'pet-jump' : 'eagleBounceAnim'}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                style={{
                    position: 'relative', zIndex: 5,
                    fontSize: `${scaledSize}rem`,
                    fontWeight: '900', color: config.color,
                    textShadow: `0px 0px 10px ${config.color}40`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'default',
                    transition: 'font-size 0.3s ease, color 0.3s ease',
                    opacity: displayFace === 'Zzz' ? 0.5 : 1,
                    animation: config.anim || 'none',
                }}
            >
                {displayFace}
            </div>
        </>
    );
};


export default function BabyEagle({
    partnerClass = 'pixel-eagle',
    companion = 'baby',
    equippedAccessories = {},
    size = 'medium', // 'standard', 'large', 'icon'
    isPetting = false,
    mood = 'idle',
    overrideOffsets = null,
    style = {} // Keep style prop for container
}) {
    const { globalAccessoryOffsets, harukaAffectionLevel } = useContext(AppContext);

    // If it's just meant to be a standalone icon for the closet
    if (size === 'icon') {
        let accId = null;
        if (Array.isArray(equippedAccessories) && equippedAccessories.length > 0) accId = equippedAccessories[0];
        else if (typeof equippedAccessories === 'object') accId = Object.values(equippedAccessories)[0];

        if (accId) {
            const accData = ACCESSORIES.find(a => a.id === accId);
            const imageUrl = accData ? accData.imageUrl : null;
            return (
                <div className="item-preview-container" style={style}>
                    {imageUrl && <img src={imageUrl} alt={accData?.name || ''} className={`eagle-accessory accessory-${accId} preview-mode`} />}
                </div>
            );
        }
        return null;
    }

    // Determine Cute 8-Bit State Class for outer wrappers keeping old system compatible
    let eagleStateClass = companion === 'baby' ? `baby-is-${mood}` : `${companion}-is-${mood}`;
    if (isPetting) eagleStateClass = ''; // Handle by container class 'pet-jump'

    // Helper to extract equipped IDs into an array for rendering
    let equippedList = [];
    if (Array.isArray(equippedAccessories)) {
        equippedList = equippedAccessories.filter(id => id);
    } else if (equippedAccessories && typeof equippedAccessories === 'object') {
        equippedList = Object.values(equippedAccessories).filter(id => id);
    }

    // Ultimate Precision Offset Dictionary (Y-coordinates) for 11x11 scale
    // Because the new Canvas is ~20x26 (roughly 1.8x taller/wider), we wrap accessories in a scale(1.8) div
    // so we don't have to change these old 11x11 coordinate definitions!
    const baseAccessoryOffsets = {
        'pixel-eagle': {
            'hat': { x: 0, y: -24 },
            'crown': { x: 0, y: -24 },
            'ninja': { x: 0, y: -24 },
            'headphones': { x: 0, y: -24 },
            'pomade-hair': { x: 0, y: -24 },
            'ribbon': { x: 0, y: -24 },
            'glasses': { x: 0, y: 6 },
            'monocle': { x: 0, y: 6 },
            'round-glasses': { x: 0, y: 6 },
            'mustache': { x: 0, y: 12 },
            'franklin-key': { x: 0, y: 18 },
            'kite': { x: 0, y: 18 },
            'philosopher-book': { x: 0, y: 18 },
            'pocket-watch': { x: 0, y: 18 },
            'glasses_learn': { x: 0, y: 6 },
            'crown_royal': { x: 0, y: -24 },
            'bowtie_red': { x: 0, y: 18 },
            'hat_explorer': { x: 0, y: -24 },
            'scarf_rainbow': { x: 0, y: 18 },
            'ears_cat': { x: 0, y: -24 },
            'hat_pirate': { x: 0, y: -24 },
            'hat_wizard': { x: 0, y: -24 },
            'hood_dinosaur': { x: 0, y: -24 },
            'horn_unicorn': { x: 0, y: -24 }
        }
    };

    ['pixel-egg', 'pixel-chick', 'pixel-owl', 'pixel-phoenix', 'default'].forEach(c => {
        baseAccessoryOffsets[c] = { ...baseAccessoryOffsets['pixel-eagle'] };
    });
    // Shiba's 32x32 head requires custom accessory offsets
    baseAccessoryOffsets['shiba'] = { ...baseAccessoryOffsets['pixel-eagle'] };
    Object.keys(baseAccessoryOffsets['shiba']).forEach(k => baseAccessoryOffsets['shiba'][k].y += 10);

    const getAccessoryCoords = (accId) => {
        const fallbacks = baseAccessoryOffsets[partnerClass] || baseAccessoryOffsets['default'];
        let coords = fallbacks[accId] || { x: 0, y: -12 }; 
        if (globalAccessoryOffsets && globalAccessoryOffsets[partnerClass] && globalAccessoryOffsets[partnerClass][accId]) {
            coords = { ...coords, ...globalAccessoryOffsets[partnerClass][accId] };
        }
        if (overrideOffsets && overrideOffsets[partnerClass] && overrideOffsets[partnerClass][accId]) {
            coords = { ...coords, ...overrideOffsets[partnerClass][accId] };
        }
        return coords;
    };

    const headEyesFaceBody = (companion === 'kaomoji' || companion === 'smiley') ? [] : equippedList.filter(id => !id.startsWith('aura-') && !id.startsWith('pet-'));
    const auraId = equippedList.find(id => id.startsWith('aura-'));
    const petId = equippedList.find(id => id.startsWith('pet-'));

    // Magic Scaling Factor to match the true 12x20 eagle
    const accessoryScale = size === 'large' ? 1.5 : (size === 'icon' ? 0.6 : 1.0);

    return (
        <div 
            className={`pixel-eagle-container ${size === 'large' ? 'large' : ''} ${isPetting ? 'pet-jump' : ''}`} 
            style={{...style, position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center'}}
        >
            {auraId && <div className={`premium-aura aura-${auraId}`}></div>}
            
            {/* Render specialized avatars, otherwise use default Canvas Engine */}
            {companion === 'kaomoji' ? (
                <KaomojiAvatar
                    size={size}
                    className={isPetting ? 'pet-jump' : 'eagleBounceAnim'}
                    mood={mood}
                    style={{ position: 'relative', zIndex: 5 }}
                />
            ) : companion === 'shiba' ? (
                <ShibaAvatar 
                    size={size === 'large' ? 'lg' : (size === 'icon' ? 'sm' : 'md')} 
                    className={isPetting ? 'pet-jump' : 'eagleBounceAnim'} 
                    mood={mood}
                    isCombo={false} // Would ideally be passed from higher up
                    style={{ position: 'relative', zIndex: 5 }} 
                />
            ) : companion === 'neko' ? (
                <NekoAvatar 
                    size={size} 
                    className={isPetting ? 'pet-jump' : 'eagleBounceAnim'} 
                    mood={mood}
                    isCombo={false}
                />
            ) : companion === 'smiley' ? (
                <SmileyAvatar size={size} isPetting={isPetting} />
            ) : companion === 'haruka' ? (
                (() => {
                    let harukaSrc = harukaAffectionLevel === 3 ? '/images/haruka_blushing.png' : '/images/haruka_tsundere.png';
                    if (mood === 'happy' || mood === 'excited') {
                        harukaSrc = '/images/haruka_happy.png';
                    } else if (mood === 'sad' || mood === 'angry' || mood === 'incorrect') {
                        harukaSrc = '/images/haruka_angry.png';
                    }

                    // ハルカ部長専用の極上イージングアニメーション
                    let animName = 'haruka-avatar-float 3.5s ease-in-out infinite';
                    if (mood === 'happy' || mood === 'excited') {
                        animName = 'haruka-avatar-happy 0.8s cubic-bezier(0.25, 0.8, 0.25, 1)';
                    } else if (mood === 'sad' || mood === 'angry' || mood === 'incorrect') {
                        animName = 'haruka-avatar-sad 0.6s ease-in-out';
                    }
                    if (isPetting) {
                        animName = 'haruka-avatar-happy 0.8s cubic-bezier(0.25, 0.8, 0.25, 1) infinite';
                    }

                    return (
                        <>
                            <style>{`
                                @keyframes haruka-avatar-float {
                                    0% { transform: translateY(0); }
                                    50% { transform: translateY(-6px); }
                                    100% { transform: translateY(0); }
                                }
                                @keyframes haruka-avatar-happy {
                                    0%, 100% { transform: scale(1) translateY(0); }
                                    25% { transform: scale(1.08, 0.9) translateY(0); }
                                    50% { transform: scale(0.93, 1.07) translateY(-14px); }
                                    75% { transform: scale(1.03, 0.97) translateY(-2px); }
                                }
                                @keyframes haruka-avatar-sad {
                                    0%, 100% { transform: translateX(0) translateY(0); }
                                    15%, 55%, 85% { transform: translateX(-4px) translateY(2px) rotate(-1.5deg); }
                                    35%, 75% { transform: translateX(4px) translateY(2px) rotate(1.5deg); }
                                }
                            `}</style>
                            <div 
                                style={{ 
                                    position: 'relative', 
                                    zIndex: 5, 
                                    width: size === 'large' ? '120px' : (size === 'icon' ? '40px' : '80px'), 
                                    height: size === 'large' ? '120px' : (size === 'icon' ? '40px' : '80px'), 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    justifyContent: 'center',
                                    animation: animName
                                }}
                            >
                                <img 
                                    src={harukaSrc} 
                                    alt="Haruka" 
                                    style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 0 8px rgba(255, 0, 128, 0.25))' }}
                                />
                            </div>
                        </>
                    );
                })()
            ) : (
                <CanvasEagle form={companion} mood={mood} size={size} isPetting={isPetting} />
            )}

            {/* Accessory Layer (Scaled up dynamically to match the HD Canvas Eagle) */}
            <div style={{ position: 'absolute', transform: `scale(${accessoryScale})`, transformOrigin: 'center center', width: '100%', height: '100%', pointerEvents: 'none' }}>
                <div className="canvas-accessory-layer" style={{ position: 'absolute', width: '100%', height: '100%', display: 'flex', justifyContent: 'center' }}>
                    {headEyesFaceBody.map(accId => {
                        const coords = getAccessoryCoords(accId);
                        
                        // Center anchor dynamically adapts to eagle height!
                        let basePathTop = '50%';
                        if (companion === 'teen') basePathTop = '33%';
                        else if (companion === 'eagle') basePathTop = '29%';
                        else if (companion === 'shiba') basePathTop = '15%'; // Adjusted for Pure HD model

                        const adjustedY = coords.y - 8; 
                        const accData = ACCESSORIES.find(a => a.id === accId);
                        const imageUrl = accData ? accData.imageUrl : null;
                        
                        if (!imageUrl) return null;

                        return (
                            <img 
                                key={accId} 
                                src={imageUrl}
                                alt={accData?.name || ''}
                                className={`eagle-accessory accessory-${accId}`}
                                style={{ 
                                    top: `calc(${basePathTop} + ${adjustedY}px)`, 
                                    left: `calc(50% + ${coords.x}px)`,
                                    transform: `translate(-50%, -50%) scale(${coords.scale !== undefined ? coords.scale : 1.0})`
                                }}
                            />
                        );
                    })}
                </div>
            </div>
            
            {petId && <div className={`premium-pet pet-${petId}`}></div>}
        </div>
    );
}
