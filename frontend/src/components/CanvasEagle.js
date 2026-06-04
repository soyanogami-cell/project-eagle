import React, { useEffect, useRef, useState } from 'react';

// True Retro 16-Color HD Palettes
const PALETTES = {
    'baby': { // Yellow Chick!
        '.': 'transparent', '1': '#2d211b', '2': '#fde047', '3': '#f3f4f6', 
        '4': '#ca8a04', '5': '#eab308', '6': '#b47b49', '7': '#facc15', '8': '#d97706', '9': '#fca5a5',
        'w': '#ffffff', 's': 'rgba(0,0,0,0.15)'
    },
    'teen': { // Classic Brown
        '.': 'transparent', '1': '#2d211b', '2': '#ffffff', '3': '#f3f4f6', 
        '4': '#5c3a21', '5': '#8b5a33', '6': '#b47b49', '7': '#facc15', '8': '#d97706', '9': '#fca5a5',
        'w': '#ffffff'
    },
    'eagle': { // Majestic Gold
        '.': 'transparent', '1': '#27272a', '2': '#ffffff', '3': '#f3f4f6', 
        '4': '#78350f', '5': '#b45309', '6': '#f59e0b', '7': '#facc15', '8': '#d97706', '9': '#fca5a5'
    },
    'owl': { // Night Gray
        '.': 'transparent', '1': '#111827', '2': '#f3f4f6', '3': '#d1d5db', 
        '4': '#374151', '5': '#4b5563', '6': '#9ca3af', '7': '#facc15', '8': '#d97706', '9': '#fca5a5'
    },
    'phoenix': { // Fiery Red
        '.': 'transparent', '1': '#450a0a', '2': '#fef08a', '3': '#fde047', 
        '4': '#7f1d1d', '5': '#b91c1c', '6': '#ef4444', '7': '#f97316', '8': '#ea580c', '9': '#fca5a5'
    },
    'cyber': { // Obsidian Punk
        '.': 'transparent', '1': '#09090b', '2': '#d4d4d8', '3': '#f3f4f6', 
        '4': '#0ea5e9', // Deep Neon Blue
        '5': '#18181b', // Obsidian Black
        '6': '#06b6d4', // Neon Cyan
        '7': '#a1a1aa', // Chrome Silver Beak
        '8': '#52525b', // Dark Chrome Beak
        '9': '#f43f5e', // Visor Laser
        'w': '#ffffff', 's': 'rgba(0,0,0,0.15)',
        'R': '#ff0000', 'r': '#b91c1c'
    },
    'samurai': { // Crimson & Silver
        '.': 'transparent', '1': '#000000', '2': '#e5e5e5', '3': '#a3a3a3', 
        '4': '#450a0a', '5': '#991b1b', '6': '#dc2626', '7': '#fbbf24', '8': '#b45309', '9': '#fca5a5'
    },
    'epic': { // Legendary White/Gold
        '.': 'transparent', '1': '#0f172a', '2': '#ffffff', '3': '#f8fafc', 
        '4': '#854d0e', '5': '#ca8a04', '6': '#fef08a', '7': '#22d3ee', '8': '#0891b2', '9': '#fca5a5'
    }
};

// Multi-part Canvas Engine for Independent 'Kirby-style' limbs
const PIXEL_MAPS = {
    // === TRUE BABY CHICK (10x12) ===
    baby_idle: [
        '..111111..', // 0: Top head
        '.12222221.', // 1: Forehead
        '1222222221', // 2: Face
        '121w22w121', // 3: Eyes top + shine
        '1211221121', // 4: Eyes bot
        '1292772921', // 5: Blush + tiny beak
        '1222882221', // 6: Bot beak
        '1222222221', // 7: Smooth yellow tummy
        '1222222221', // 8: Smooth yellow tummy
        '.12444421.', // 9: Only bottom curve shaded
        '..111111..', // 10: Butt
        '...ssss...'  // 11: Floor shadow
    ],
    baby_blink: [
        '..111111..', 
        '.12222221.', 
        '1222222221', 
        '1222222221', // Eyes completely gone
        '1211221121', // Blink flat line
        '1292772921', 
        '1222882221', 
        '1222222221', 
        '1222222221', 
        '.12444421.', 
        '..111111..', 
        '...ssss...'  
    ],
    baby_happy: [
        '..111111..', 
        '.12222221.', 
        '1222222221', 
        '1211221121', // ^
        '1221221221', // ^
        '1292772921', 
        '1222882221', 
        '1222222221', 
        '1222222221', 
        '.12444421.', 
        '..111111..', 
        '...ssss...'  
    ],
    baby_wing_left: [
        '.11',
        '121',
        '141',
        '.11'
    ],
    baby_wing_right: [
        '11.',
        '121',
        '141',
        '11.'
    ],

    // === TEEN (The Original Chubby 12x17 Classic) ===
    teen_idle: [
        '....1111....', // 0
        '..12222221..', // 1: Chibi puff-out width
        '.1222222221.', // 2
        '122122212221', // 3: Eyes top + Kawaii Shine (w) -> Using `w` for white highlight!
        '122112211221', // 4: Eyes bot solid black
        '129227722921', // 5: Blush (9) + Tiny Round Beak (77)
        '122228822221', // 6: Tiny bottom beak
        '.1222222221.', // 7: Chubby cheek return
        '.1111111111.', // 8: Flat double chin
        '155666666551', // 9: Round wide belly
        '155664466551', // 10: V Shadow
        '155564465551', // 11: V Shadow point
        '155556655551', // 12: Belly bot highlight
        '.1555555551.', // 13: Belly bottom curve
        '..11111111..', // 14: Butt outline
        '...1771771..', // 15: Feet
        '...1111111..'  // 16: Feet outline
    ],
    teen_blink: [
        '....1111....', 
        '..12222221..', 
        '.1222222221.', 
        '122222222221', 
        '122112211221', // Shut eyes flat line
        '129227722921', // Blush + Beak
        '122228822221', 
        '.1222222221.', 
        '.1111111111.', 
        '155666666551', 
        '155664466551', 
        '155564465551', 
        '155556655551', 
        '.1555555551.', 
        '..11111111..', 
        '...1771771..', 
        '...1111111..'  
    ],
    teen_happy: [
        '....1111....', 
        '..12222221..', 
        '.1222222221.', 
        '122212212221', // Happy curving up outer edge
        '122122221221', // Happy curving up inner edge
        '129227722921', 
        '122228822221', 
        '.1222222221.', 
        '.1111111111.', 
        '155666666551', 
        '155664466551', 
        '155564465551', 
        '155556655551', 
        '.1555555551.', 
        '..11111111..', 
        '...1771771..', 
        '...1111111..'  
    ],
    teen_wing_left: [
        '..11.',
        '.1551',
        '15551', // Wind-cut feather 1
        '.1441', // Feather 2
        '..141', // Feather tip 3
        '...1.'  // Point
    ],
    teen_wing_right: [
        '.11..',
        '1551.',
        '15551', // Wind-cut feather 1
        '1441.', // Feather 2
        '141..', // Feather tip 3
        '.1...'  // Point
    ],
    // === EPIC EVOLUTION MATRICES (12x20) ===
    epic_idle: [
        '....1111....', // 0: Top head
        '..11222211..', // 1: Smooth
        '.1222222221.', // 2
        '122222222221', // 3
        '122122212221', // 4: Parallel eyes top + shine `w` (using 2 for shine)
        '122112211221', // 5: Eyes bot solid black
        '129227722921', // 6: Blush + Majestic Beak Top
        '122227722221', // 7: Sharp beak mid
        '122218812221', // 8: Sharp beak point
        '.1222222221.', // 9: Face curves in
        '.1111111111.', // 10: Chin
        '.1556666551.', // 11: Heroic Chest Top
        '.1556666551.', // 12: Heroic Chest Core
        '.1555665551.', // 13: Heroic V Mid
        '.1555665551.', // 14: Heroic V Core
        '.1555555551.', // 15: Belly
        '..15544551..', // 16: Butt curve V Shadow
        '..15544551..', // 17: Tall legs point
        '...1771771..', // 18: Feet
        '...1111111..'  // 19: Feet outline
    ],
    epic_blink: [
        '....1111....', 
        '..11222211..', 
        '.1222222221.', 
        '122222222221', 
        '122222222221', // Closed smooth
        '122112211221', // Blink flat line
        '129227722921', 
        '122227722221', 
        '122218812221', 
        '.1222222221.', 
        '.1111111111.', 
        '.1556666551.', 
        '.1556666551.', 
        '.1555665551.', 
        '.1555665551.', 
        '.1555555551.', 
        '..15544551..', 
        '..15544551..', 
        '...1771771..', 
        '...1111111..'  
    ],
    epic_happy: [
        '....1111....', 
        '..11222211..', 
        '.1222222221.', 
        '122222222221', 
        '122212212221', // Inner peaks
        '122122221221', // Outer drops (^ ^)
        '129227722921', 
        '122227722221', 
        '122218812221', 
        '.1222222221.', 
        '.1111111111.', 
        '.1556666551.', 
        '.1556666551.', 
        '.1555665551.', 
        '.1555665551.', 
        '.1555555551.', 
        '..15544551..', 
        '..15544551..', 
        '...1771771..', 
        '...1111111..'  
    ],
    epic_wing_left: [
        '..11.', // 0: Shoulder
        '.1551', // 1
        '15551', // 2: Broad shoulder
        '15551', // 3
        '15551', // 4
        '15551', // 5
        '15541', // 6
        '15441', // 7
        '14441', // 8
        '1441.', // 9
        '141..', // 10
        '.11..', // 11
        '.1...', // 12
        '.....', // 13
        '.....'  // 14
    ],
    epic_wing_right: [
        '.11..', // 0
        '1551.', // 1
        '15551', // 2
        '15551', // 3
        '15551', // 4
        '15551', // 5
        '14551', // 6
        '14451', // 7
        '14441', // 8
        '.1441', // 9
        '..141', // 10
        '..11.', // 11
        '...1.', // 12
        '.....', // 13
        '.....'  // 14
    ],
    // --- EPIC ACCESSORIES OVERLAYS ---
    // (Deprecated samurai and cyber overlays removed via user request to stick to 3-part evolution)
};

export default function CanvasEagle({ form = 'baby', mood = 'idle', size = 'medium', isPetting = false, style = {} }) {
    const canvasRef = useRef(null);
    const [currentMood, setCurrentMood] = useState(mood);

    // Auto-blink animation engine
    useEffect(() => {
        if (mood !== 'idle') {
            setCurrentMood(mood);
            return;
        }
        
        // Random blinking
        const blinkInterval = setInterval(() => {
            if (Math.random() > 0.6) {
                setCurrentMood('blink');
                setTimeout(() => setCurrentMood('idle'), 150);
            }
        }, 3000);

        return () => clearInterval(blinkInterval);
    }, [mood]);

    // Force happy mood if petting
    const finalMood = isPetting ? 'happy' : currentMood;

    // Resolve exactly which palette class to use (e.g. 'pixel-teen' -> 'teen')
    let cleanForm = form.replace('pixel-', '') || 'baby';
    
    // Fallback for legacy database entries: force deprecated forms back to 'eagle'
    if (['samurai', 'cyber', 'epic'].includes(cleanForm)) {
        cleanForm = 'eagle';
    }

    const isEpic = cleanForm === 'eagle';
    const isBaby = cleanForm === 'baby';
    const isTeen = cleanForm === 'teen';

    const palette = PALETTES[cleanForm] || PALETTES.baby;
    
    // Resolve dynamic matrix forms mapping natively to their state
    let formCategory = 'teen'; 
    if (isEpic) formCategory = 'epic';
    else if (isBaby) formCategory = 'baby';

    let bodyMap = PIXEL_MAPS[`${formCategory}_${finalMood}`];
    if (!bodyMap) bodyMap = PIXEL_MAPS[`${formCategory}_idle`];

    let wingL = PIXEL_MAPS[`${formCategory}_wing_left`];
    let wingR = PIXEL_MAPS[`${formCategory}_wing_right`];

    // Dynamic Sizing mapping
    const scaleMap = { 'large': 8, 'medium': 6, 'small': 4, 'icon': 3 };
    let scale = scaleMap[size] || 6; 
    
    // Canvas dimension extension
    const canvasTilesW = 18;
    const canvasTilesH = 24;
    const width = canvasTilesW * scale;
    const height = canvasTilesH * scale;

    const reqRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        
        let startTime = Date.now();

        const render = () => {
            ctx.clearRect(0, 0, width, height);
            const time = Date.now() - startTime;

            let bodyX = 3; 
            let bodyY = 4; 
            
            let wingLx = 0; let wingLy = bodyY + 7;
            let wingRx = 13; let wingRy = bodyY + 7;

            // Compute exact offsets for the distinct architectural shapes
            if (isEpic) {
                bodyX = 3; 
                bodyY = 2; 
                wingLx = 0; wingLy = bodyY + 7;
                wingRx = 13; wingRy = bodyY + 7;
            } else if (isBaby) {
                bodyX = 4; 
                bodyY = 9; 
                wingLx = 2; wingLy = bodyY + 4; 
                wingRx = 13; wingRy = bodyY + 4;
            } else {
                bodyX = 3; // Teen Width 12. Centered in 18: 3
                bodyY = 4; // Teen Height 17. Ground 21 - 17 = 4
                wingLx = 0; wingLy = bodyY + 7;
                wingRx = 13; wingRy = bodyY + 7;
            }
            
            let squashScaleX = 1;
            let squashScaleY = 1;

            // Animation States!
            if (finalMood === 'happy' || isPetting) {
                // Banzai! Wings up!
                wingLy = bodyY + 3;
                wingRy = bodyY + 3;
                
                // Cute rhythmic flap
                const flap = Math.sin(time / 80) > 0 ? 1 : 0;
                wingLy -= flap; 
                wingRy -= flap;

                if (!isEpic) {
                    // Poyoyon Squash: fast bouncy squish for babies
                    const bounce = Math.sin(time / 90);
                    squashScaleX = 1 + (bounce * 0.05); // Expand X up to 5%
                    squashScaleY = 1 - (bounce * 0.05); // Compress Y up to 5%
                } else {
                    // Epic bounce is much sturdier
                    const bounce = Math.sin(time / 150);
                    squashScaleX = 1 + (bounce * 0.015);
                    squashScaleY = 1 - (bounce * 0.015);
                }
            } else if (finalMood === 'blink') {
                wingLy += 1;
                wingRy += 1;
                squashScaleX = 1.01;
                squashScaleY = 0.99;
            } else {
                // Idle breathing for wings
                const breath = Math.sin(time / 250) > 0 ? 1 : 0;
                wingLy += breath;
                wingRy += breath;

                if (!isEpic) {
                    // Soft continuous breathing squash for babies/teens
                    const slowBreath = Math.sin(time / 300);
                    squashScaleX = 1 + (slowBreath * 0.015);
                    squashScaleY = 1 - (slowBreath * 0.015);
                } else {
                    // Majestic Aura (ultra slow rigid breath)
                    const auraBreath = Math.sin(time / 600);
                    squashScaleX = 1 + (auraBreath * 0.005);
                    squashScaleY = 1 - (auraBreath * 0.005);
                }
            }

            // Apply Transform directly to canvas node element!
            canvas.style.transformOrigin = 'bottom center';
            canvas.style.transform = `scale(${squashScaleX}, ${squashScaleY})`;
            
            // Helper to draw a matrix
            const drawMatrix = (matrix, ox, oy) => {
                for(let row=0; row<matrix.length; row++) {
                    for(let col=0; col<matrix[row].length; col++) {
                        const char = matrix[row][col];
                        if(char && char !== '.') {
                            ctx.fillStyle = palette[char] || '#000';
                            
                            let pX = (ox + col) * scale;
                            let pY = (oy + row) * scale;
                            
                            ctx.fillRect(pX, pY, scale, scale);
                        }
                    }
                }
            };
            
            // Draw Wings Back to Front
            drawMatrix(wingL, wingLx, wingLy);
            drawMatrix(wingR, wingRx, wingRy);

            // Draw Body
            drawMatrix(bodyMap, bodyX, bodyY);

            // Draw Overlays conditionally for Epic Evolutions!


            reqRef.current = requestAnimationFrame(render);
        };
        
        reqRef.current = requestAnimationFrame(render);
        
        return () => cancelAnimationFrame(reqRef.current);
    }, [cleanForm, finalMood, size, scale, palette, width, height, bodyMap, wingL, wingR, isEpic]);

    const idleClass = isPetting ? 'pet-jump' : 'eagleBounceAnim';

    return (
        <div style={{ ...style, width: `${width}px`, height: `${height}px`, position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <canvas 
                className={idleClass}
                ref={canvasRef} 
                width={width} 
                height={height} 
                style={{ imageRendering: 'pixelated' }}
            />
            <style>{`
                .eagleBounceAnim {
                    animation: eagleBounce 4s ease-in-out infinite;
                }
                @keyframes eagleBounce {
                    0% { transform: translateY(0); }
                    50% { transform: translateY(-5px) scaleY(1.01); }
                    100% { transform: translateY(0); }
                }
                .pet-jump {
                    animation: jumpClick 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                }
                @keyframes jumpClick {
                    0% { transform: scale(1) translateY(0); }
                    50% { transform: scale(1.1) translateY(-20px); }
                    100% { transform: scale(1) translateY(0); }
                }
            `}</style>
        </div>
    );
}
