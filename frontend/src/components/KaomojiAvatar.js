import React from 'react';

export default function KaomojiAvatar({
    size = 'md', // 'lg', 'md', 'sm', 'large', 'icon'
    className = '',
    mood = 'idle',
    style = {}
}) {
    // Map mood string to the appropriate Kaomoji
    const getFace = () => {
        switch (mood) {
            case 'happy':
            case 'correct':
            case 'streak':
            case 'excited':
                return 'ヽ(≧▽≦)ﾉ';
            case 'sad':
            case 'incorrect':
            case 'crying':
                return '( ；∀；)'; // A案：泣き笑い・強がり
            case 'thinking':
            case 'reading':
            case 'hint':
                return '(⌐■_■)';
            case 'jump':
            case 'pet':
            case 'combo':
                return '(ง •̀_•́)ง';
            case 'idle':
            case 'default':
            default:
                return '( ˘ω˘ )';
        }
    };

    // Determine font size based on the 'size' prop passed down from BabyEagle.js
    let fontSize = '2rem'; // default (md / medium)
    if (size === 'lg' || size === 'large') {
        fontSize = '4.5rem';
    } else if (size === 'sm' || size === 'icon') {
        fontSize = '1.2rem';
    }

    return (
        <div 
            className={`kaomoji-avatar ${className}`}
            style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                fontSize: fontSize,
                fontFamily: '"M PLUS Rounded 1c", "Kosugi Maru", "Hiragino Maru Gothic Pro", "Meiryo", sans-serif',
                fontWeight: 'bold',
                color: '#fff',
                textShadow: '2px 2px 0 #333, -2px -2px 0 #333, 2px -2px 0 #333, -2px 2px 0 #333, 0px 4px 5px rgba(0,0,0,0.4)',
                whiteSpace: 'nowrap',
                userSelect: 'none',
                lineHeight: 1,
                ...style
            }}
        >
            {getFace()}
        </div>
    );
}
