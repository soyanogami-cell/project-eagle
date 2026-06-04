import React, { useState, useEffect } from 'react';
import './VirtualKeyboard.css';

const KEYBOARD_LAYOUT = [
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
    [' ']
];

export const FINGER_MAP = {
    'q': 'pinky-l', 'a': 'pinky-l', 'z': 'pinky-l',
    'w': 'ring-l', 's': 'ring-l', 'x': 'ring-l',
    'e': 'middle-l', 'd': 'middle-l', 'c': 'middle-l',
    'r': 'index-l', 'f': 'index-l', 'v': 'index-l', 't': 'index-l', 'g': 'index-l', 'b': 'index-l',
    'y': 'index-r', 'h': 'index-r', 'n': 'index-r', 'u': 'index-r', 'j': 'index-r', 'm': 'index-r',
    'i': 'middle-r', 'k': 'middle-r',
    'o': 'ring-r', 'l': 'ring-r',
    'p': 'pinky-r',
    ' ': 'thumb'
};

const VirtualKeyboard = ({ expectedChar, errorMap, onKeyPress }) => {
    const [activeKey, setActiveKey] = useState(null);

    // Sync physical keyboard presses to visual keyboard
    useEffect(() => {
        const handleKeyDown = (e) => {
            const key = e.key.toLowerCase();
            if (key === ' ') {
                setActiveKey(' ');
            } else {
                setActiveKey(key);
            }
        };

        const handleKeyUp = () => {
            setActiveKey(null);
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, []);

    const handleKeyClick = (key) => {
        // Trigger visual effect manually for clicks
        setActiveKey(key);
        setTimeout(() => setActiveKey(null), 150);
        
        // Send to useTyperLogic
        onKeyPress(key);
    };

    const maxErrors = Math.max(0, ...Object.values(errorMap));

    const getWeaknessClass = (key) => {
        const errors = errorMap[key] || 0;
        if (errors === 0) return '';
        
        if (maxErrors < 5) {
            if (errors >= 3) return 'vk-weak-3';
            if (errors === 2) return 'vk-weak-2';
            if (errors === 1) return 'vk-weak-1';
            return '';
        }
        
        const ratio = errors / maxErrors;
        if (ratio > 0.66) return 'vk-weak-3';
        if (ratio > 0.33) return 'vk-weak-2';
        if (ratio > 0.1) return 'vk-weak-1';
        return '';
    };

    return (
        <div className="virtual-keyboard">
            {KEYBOARD_LAYOUT.map((row, rowIndex) => (
                <div key={rowIndex} className="vk-row">
                    {row.map((key) => {
                        const isSpace = key === ' ';
                        const isExpected = expectedChar.toLowerCase() === key;
                        const isPhysicalActive = activeKey === key;
                        const isHome = key === 'f' || key === 'j';
                        const weaknessClass = getWeaknessClass(key);
                        const expectedFinger = FINGER_MAP[key] || 'thumb';
                        const handClass = expectedFinger.endsWith('-l') ? 'vk-hand-left' : 
                                          expectedFinger.endsWith('-r') ? 'vk-hand-right' : '';

                        let className = `vk-key ${weaknessClass} ${handClass}`;
                        if (isSpace) className += ' vk-space';
                        if (isHome) className += ' vk-home-key';
                        if (isExpected) className += ` vk-expected vk-expected-${expectedFinger}`;
                        if (isPhysicalActive) className += ' vk-active';

                        return (
                            <div
                                key={key}
                                className={className}
                                onClick={() => handleKeyClick(key)}
                            >
                                {isSpace ? 'SPACE' : key}
                            </div>
                        );
                    })}
                </div>
            ))}
        </div>
    );
};

export default VirtualKeyboard;
