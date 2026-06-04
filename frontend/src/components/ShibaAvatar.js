import React, { useState, useEffect } from 'react';
import './ShibaAvatar.css';
import shibaTransparent from '../assets/shiba_transparent.png';

const ShibaAvatar = ({ size = 'md', className = '', mood = 'idle', isCombo = false }) => {
    const [isHappyAnimating, setIsHappyAnimating] = useState(false);

    useEffect(() => {
        let timeoutId;
        if (mood === 'happy') {
            
            setIsHappyAnimating(true);
            
            // Revert state after 1.5 seconds (ensure this matches CSS animation durations)
            timeoutId = setTimeout(() => {
                setIsHappyAnimating(false);
            }, 1500);
        } else {
            setIsHappyAnimating(false);
        }

        // Cleanup function to prevent timer bugs on rapid re-renders/combos
        return () => {
            if (timeoutId) clearTimeout(timeoutId);
        };
    }, [mood]);

    // Propsで受け取ったsizeをピクセル値にマッピング
    const sizeMap = {
        sm: 32,
        md: 64,
        lg: 128
    };

    // 'sm', 'md', 'lg'以外が渡された場合は、直接の値をピクセルサイズとして扱う
    const pixelSize = sizeMap[size] || size;

    // Determine the active jump class
    let jumpClass = className;
    if (isHappyAnimating) {
        jumpClass = isCombo ? 'shiba-victory-spin' : 'shiba-squash-jump';
    }

    return (
        <div className="shiba-avatar-wrapper" style={{ position: 'relative', display: 'inline-block' }}>
            {/* Emote Layer */}
            {isHappyAnimating && (
                <div className="shiba-emote">
                    {isCombo ? '♪' : '❤️'}
                </div>
            )}

            <div className={`shiba-avatar-inner ${jumpClass}`} style={{ position: 'relative', width: pixelSize, height: pixelSize }}>
                <img 
                    src={shibaTransparent} 
                    alt="Shiba Character" 
                    style={{ width: '100%', height: '100%', display: 'block' }}
                />
            </div>
        </div>
    );
};

export default ShibaAvatar;
