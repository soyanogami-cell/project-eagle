import React, { createContext, useContext, useState, useCallback, useRef } from 'react';

const SmileyContext = createContext(null);

export const SmileyProvider = ({ children }) => {
    const [face, setFace] = useState(':)');
    const [isActive, setIsActive] = useState(true); // Can be toggled in settings later
    const timeoutRef = useRef(null);

    const triggerEmotion = useCallback((emotion, duration = 2000) => {
        if (!isActive) return;

        // Clear any pending resets
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        let newFace = ':)';
        switch (emotion) {
            case 'HAPPY': newFace = ':D'; break;
            case 'EXCITED': newFace = 'xD'; break;
            case 'COMBO_5': newFace = 'XD!'; break;
            case 'COMBO_10': newFace = 'XD!!'; break;
            case 'COMBO_15': newFace = 'XD!!!'; break;
            case 'COMBO_20': newFace = 'XD!!!!!'; break;
            case 'COMBO_BREAK': newFace = ';('; break;
            case 'SAD': newFace = ':('; break;
            case 'SURPRISED': newFace = ':o'; break;
            case 'SLEEPY': newFace = 'Zzz'; break;
            case 'WINK': newFace = ';)'; break;
            case 'IDLE':
            default:
                newFace = ':)'; break;
        }

        setFace(newFace);

        // Auto reset to IDLE if it's not SLEEPY or IDLE itself
        if (emotion !== 'IDLE' && emotion !== 'SLEEPY') {
            timeoutRef.current = setTimeout(() => {
                setFace(':)');
            }, duration);
        }
    }, [isActive]);

    return (
        <SmileyContext.Provider value={{ face, setFace, triggerEmotion, isActive, setIsActive }}>
            {children}
        </SmileyContext.Provider>
    );
};

export const useSmiley = () => {
    const context = useContext(SmileyContext);
    if (!context) {
        throw new Error("useSmiley must be used within a SmileyProvider");
    }
    return context;
};
