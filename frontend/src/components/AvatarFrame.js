import React from 'react';
import { motion } from 'framer-motion';

export default function AvatarFrame({ emoji, streak = 0, size = '2em' }) {
    let frameStyle = {};
    let animationProps = {};

    if (streak >= 30) {
        frameStyle = {
            border: '4px solid #FF4500',
            boxShadow: '0 0 15px #FF8C00, inset 0 0 10px #FFD700',
            background: 'linear-gradient(45deg, rgba(255,69,0,0.1), rgba(255,215,0,0.1))'
        };
        animationProps = {
            animate: { boxShadow: ['0 0 15px #FF8C00', '0 0 25px #FFD700', '0 0 15px #FF8C00'] },
            transition: { repeat: Infinity, duration: 1.5 }
        };
    } else if (streak >= 7) {
        frameStyle = {
            border: '4px solid #C0C0C0',
            boxShadow: '0 0 10px #E0E0E0',
            background: 'rgba(192,192,192,0.1)'
        };
    } else if (streak >= 3) {
        frameStyle = {
            border: '4px solid #CD7F32',
            boxShadow: '0 0 8px #8B4513',
            background: 'rgba(205,127,50,0.1)'
        };
    } else {
        frameStyle = { border: '4px solid transparent' };
    }

    return (
        <motion.div 
            {...animationProps}
            style={{
                width: `calc(${size} * 1.6)`, 
                height: `calc(${size} * 1.6)`, 
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: size,
                flexShrink: 0,
                ...frameStyle
            }}
        >
            <span style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))', lineHeight: 1 }}>{emoji}</span>
        </motion.div>
    );
}
