import React, { useEffect, useRef, useState } from 'react';

// Neko 16-Color Palette
const PALETTE = {
    '.': 'transparent',
    '1': '#5c3310',   // Dark outline (dark brown)
    '2': '#f5a623',   // Main body orange
    '3': '#f7c873',   // Belly / lighter orange
    '4': '#d48b1a',   // Stripe / darker orange
    '5': '#000000',   // Pupil black
    '6': '#ffffff',   // Eye shine white
    '7': '#f5a0b5',   // Inner ear / nose pink
    '8': '#fce4ec',   // Cheek blush light pink
    '9': '#333333',   // Mouth / whisker dark
    'w': '#ffffff',   // White highlight
    's': 'rgba(0,0,0,0.12)', // Floor shadow
};

// Cat Pixel Maps (12 wide x 14 tall body)
const PIXEL_MAPS = {
    // === BODY: IDLE ===
    body_idle: [
        '..1122.2211..', // 0: Ear tips
        '.127222227.1.', // 1: Ears open
        '.1222222221..', // 2: Head top
        '12256225621..', // 3: Eyes (5=pupil, 6=shine, 2=iris-orange)
        '12255225521..', // 4: Eyes bottom
        '128277728.1..', // 5: Cheeks (8=blush) + nose (7=pink)
        '122299922.1..', // 6: Mouth
        '.1222222221..', // 7: Chin
        '..12222221...', // 8: Neck
        '.1233333321..', // 9: Chest (3=belly)
        '.1233333321..', // 10: Belly
        '.1223333221..', // 11: Lower belly
        '..12222221...', // 12: Bottom
        '...1ss1ss1...', // 13: Feet + shadow
    ],
    // === BODY: BLINK ===
    body_blink: [
        '..1122.2211..', 
        '.127222227.1.', 
        '.1222222221..', 
        '12211221121..', // Eyes shut (flat lines)
        '12222222221..', 
        '128277728.1..', 
        '122299922.1..', 
        '.1222222221..', 
        '..12222221...', 
        '.1233333321..', 
        '.1233333321..', 
        '.1223333221..', 
        '..12222221...', 
        '...1ss1ss1...', 
    ],
    // === BODY: HAPPY (^_^ eyes) ===
    body_happy: [
        '..1122.2211..', 
        '.127222227.1.', 
        '.1222222221..', 
        '12212221221..', // Happy ^ eyes top
        '12221221221..', // Happy ^ eyes bottom
        '128277728.1..', 
        '12229w922.1..', // Open smiling mouth (w=teeth)
        '.1222222221..', 
        '..12222221...', 
        '.1233333321..', 
        '.1233333321..', 
        '.1223333221..', 
        '..12222221...', 
        '...1ss1ss1...', 
    ],
    // === BODY: SAD ===
    body_sad: [
        '..1142.4211..', // Ears drooped (4=darker)
        '.147222247.1.', 
        '.1222222221..', 
        '12255225521..', // Sad downward eyes
        '12256225621..', 
        '12827772821..', 
        '122299922.1..', // Frowning mouth
        '.1222222221..', 
        '..12222221...', 
        '.1233333321..', 
        '.1233333321..', 
        '.1223333221..', 
        '..12222221...', 
        '...1ss1ss1...', 
    ],

    // === TAIL FRAMES ===
    tail_right: [  // Tail curling right
        '..1',
        '.12',
        '.12',
        '121',
        '1..',
    ],
    tail_mid: [    // Tail straight up
        '.1.',
        '121',
        '.12',
        '.12',
        '.1.',
    ],
    tail_left: [   // Tail curling left
        '1..',
        '21.',
        '21.',
        '121',
        '..1',
    ],
    tail_wag: [   // Tail wagging far right
        '...1',
        '..12',
        '.121',
        '12..',
        '1...',
    ],

    // === EAR TWITCH OVERLAYS ===
    ear_left_twitch: [
        '..11.........',
        '.1272........',
    ],
    ear_right_twitch: [
        '.........11..',
        '........2721.',
    ],
};

export default function CanvasNeko({ mood = 'idle', size = 'medium', isPetting = false, isCombo = false, style = {} }) {
    const canvasRef = useRef(null);
    const [currentMood, setCurrentMood] = useState(mood);

    // Auto-blink
    useEffect(() => {
        if (mood !== 'idle') {
            setCurrentMood(mood);
            return;
        }
        const blinkInterval = setInterval(() => {
            if (Math.random() > 0.5) {
                setCurrentMood('blink');
                setTimeout(() => setCurrentMood('idle'), 150);
            }
        }, 2500);
        return () => clearInterval(blinkInterval);
    }, [mood]);

    const finalMood = isPetting ? 'happy' : currentMood;

    const scaleMap = { 'large': 7, 'medium': 5, 'small': 4, 'standard': 5, 'icon': 3, 'lg': 7, 'md': 5, 'sm': 3 };
    let scale = scaleMap[size] || 5;

    const canvasTilesW = 18;
    const canvasTilesH = 22;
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

            // Body position
            let bodyX = 3;
            let bodyY = 4;

            // Tail position & frame
            let tailX = 14;
            let tailY = bodyY + 8;
            const tailPhase = Math.floor(time / 400) % 4;
            let tailMap;
            if (finalMood === 'happy' || isPetting) {
                // Fast wagging
                const fastPhase = Math.floor(time / 150) % 4;
                tailMap = [PIXEL_MAPS.tail_right, PIXEL_MAPS.tail_wag, PIXEL_MAPS.tail_left, PIXEL_MAPS.tail_mid][fastPhase];
            } else if (finalMood === 'sad') {
                tailMap = PIXEL_MAPS.tail_left; // Droopy tail
                tailY += 1;
            } else {
                // Slow idle sway
                tailMap = [PIXEL_MAPS.tail_right, PIXEL_MAPS.tail_mid, PIXEL_MAPS.tail_left, PIXEL_MAPS.tail_mid][tailPhase];
            }

            // Body squash/stretch
            let squashX = 1;
            let squashY = 1;

            if (finalMood === 'happy' || isPetting) {
                const bounce = Math.sin(time / 90);
                squashX = 1 + (bounce * 0.06);
                squashY = 1 - (bounce * 0.06);
                // Body bounces up
                bodyY += Math.sin(time / 120) > 0 ? -1 : 0;
            } else if (finalMood === 'sad') {
                squashX = 1.02;
                squashY = 0.97;
            } else {
                // Idle breathing
                const breath = Math.sin(time / 400);
                squashX = 1 + (breath * 0.015);
                squashY = 1 - (breath * 0.015);
            }

            canvas.style.transformOrigin = 'bottom center';
            canvas.style.transform = `scale(${squashX}, ${squashY})`;

            // Resolve body map
            let bodyMap = PIXEL_MAPS[`body_${finalMood}`];
            if (!bodyMap) bodyMap = PIXEL_MAPS.body_idle;

            // Draw helper
            const drawMatrix = (matrix, ox, oy) => {
                if (!matrix) return;
                for (let row = 0; row < matrix.length; row++) {
                    for (let col = 0; col < matrix[row].length; col++) {
                        const char = matrix[row][col];
                        if (char && char !== '.') {
                            ctx.fillStyle = PALETTE[char] || '#000';
                            ctx.fillRect((ox + col) * scale, (oy + row) * scale, scale, scale);
                        }
                    }
                }
            };

            // 1. Draw tail (behind body)
            drawMatrix(tailMap, tailX, tailY);

            // 2. Draw body
            drawMatrix(bodyMap, bodyX, bodyY);

            // 3. Ear twitch (random, idle only)
            if (finalMood === 'idle' && Math.sin(time / 1800) > 0.85) {
                // Left ear twitches
                drawMatrix(PIXEL_MAPS.ear_left_twitch, bodyX, bodyY);
            }

            reqRef.current = requestAnimationFrame(render);
        };

        reqRef.current = requestAnimationFrame(render);
        return () => cancelAnimationFrame(reqRef.current);
    }, [finalMood, size, scale, width, height, isPetting]);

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
