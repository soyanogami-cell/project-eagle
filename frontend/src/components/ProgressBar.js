import React from 'react';
import { motion } from 'framer-motion';

export default function ProgressBar({ progress, mastered, total }) {
    const safeProgress = Number.isNaN(progress) ? 0 : Math.min(100, Math.max(0, progress));
    
    return (
        <div style={{ width: '100%', marginBottom: '25px', marginTop: '15px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '1.2em', fontWeight: '800', color: 'var(--text-secondary)' }}>
                <span>Mastered: {mastered} / {total}</span>
                <span>{Math.round(safeProgress)}%</span>
            </div>
            <div style={{ 
                width: '100%', 
                height: '18px', 
                background: 'var(--panel-bg, rgba(0,0,0,0.1))', 
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
            }}>
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${safeProgress}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{ 
                        height: '100%', 
                        background: 'linear-gradient(90deg, #00d2ff 0%, #3a7bd5 100%)',
                        borderRadius: '12px',
                        boxShadow: '0 0 15px rgba(58, 123, 213, 0.4)'
                    }}
                />
            </div>
        </div>
    );
}
