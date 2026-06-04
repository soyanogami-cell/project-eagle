import React, { useEffect, useContext } from 'react';
import { useSmiley } from '../../contexts/SmileyContext';
import { AppContext } from '../../contexts/AppContext';
import './SmileyCharacter.css';

const SmileyCharacter = () => {
    const { face, isActive, triggerEmotion } = useSmiley();
    const { equippedCompanion } = useContext(AppContext);

    // Handle idle time (SLEEPY)
    useEffect(() => {
        let idleTimer;
        const resetIdle = () => {
            // Wake up if currently sleepy
            if (face === 'Zzz') {
                triggerEmotion('IDLE');
            }
            clearTimeout(idleTimer);
            idleTimer = setTimeout(() => triggerEmotion('SLEEPY'), 60000); // 60 seconds idle
        };
        
        window.addEventListener('mousemove', resetIdle);
        window.addEventListener('keydown', resetIdle);
        window.addEventListener('click', resetIdle);
        resetIdle();

        return () => {
            clearTimeout(idleTimer);
            window.removeEventListener('mousemove', resetIdle);
            window.removeEventListener('keydown', resetIdle);
            window.removeEventListener('click', resetIdle);
        };
    }, [face, triggerEmotion]);

    if (!isActive || equippedCompanion !== 'smiley') return null;

    // Determine animation class based on face
    let animClass = 'smiley-idle';
    if (face === ':D') animClass = 'smiley-happy';
    else if (face === 'xD') animClass = 'smiley-excited';
    else if (face === ':(') animClass = 'smiley-sad';
    else if (face === ':o') animClass = 'smiley-surprised';
    else if (face === 'Zzz') animClass = 'smiley-sleepy';
    else if (face === ';)') animClass = 'smiley-wink';

    return (
        <div 
            className={`smiley-character-container ${animClass}`}
            onMouseEnter={() => triggerEmotion('WINK', 1500)}
        >
            <div className="smiley-text">{face}</div>
        </div>
    );
};

export default SmileyCharacter;
