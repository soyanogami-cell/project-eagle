import React from 'react';

export default function CoinIcon({ size = 24, spin = false, style = {}, className = '' }) {
    return (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 14 14" 
            width={size} 
            height={size} 
            shapeRendering="crispEdges" 
            className={`coin-icon ${spin ? 'coin-spin' : ''} ${className}`}
            style={{ 
                verticalAlign: 'middle', 
                ...style 
            }}
        >
            {/* Outline */}
            <path d="M5,1 h4 v1 h2 v1 h1 v2 h1 v4 h-1 v2 h-1 v1 h-2 v1 h-4 v-1 h-2 v-1 h-1 v-2 h-1 v-4 h1 v-2 h1 v-1 h2 v-1" fill="#B8860B"/>
            {/* Base Gold */}
            <path d="M5,2 h4 v1 h2 v2 h1 v4 h-1 v2 h-2 v1 h-4 v-1 h-2 v-2 h-1 v-4 h1 v-2 h2 v-1" fill="#FFD700"/>
            {/* Highlight */}
            <path d="M5,3 h4 v1 h1 v2 h-1 v-2 h-4 v-1" fill="#FFFBE6"/>
            {/* Inner Shadow / Detail */}
            <path d="M6,4 h2 v6 h-2 v-6" fill="#DAA520"/>
        </svg>
    );
}
