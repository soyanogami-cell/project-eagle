import React, { useState, useEffect, useCallback } from 'react';
import STROKE_DATA from '../data/courses/kana/stroke_data';

/**
 * KanaStrokeView - Animated stroke order display for Japanese kana characters
 * Shows each stroke being drawn sequentially with smooth animation
 */
export default function KanaStrokeView({ character, size = 200, autoPlay = true }) {
  const [currentStroke, setCurrentStroke] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [strokeProgress, setStrokeProgress] = useState([]);

  const strokes = STROKE_DATA[character] || [];
  const hasData = strokes.length > 0;

  const resetAnimation = useCallback(() => {
    setCurrentStroke(0);
    setStrokeProgress([]);
    setIsPlaying(true);
  }, []);

  useEffect(() => {
    if (!isPlaying || !hasData) return;
    if (currentStroke >= strokes.length) {
      setIsPlaying(false);
      return;
    }

    const timer = setTimeout(() => {
      setStrokeProgress(prev => [...prev, currentStroke]);
      setCurrentStroke(prev => prev + 1);
    }, 600);

    return () => clearTimeout(timer);
  }, [currentStroke, isPlaying, strokes.length, hasData]);

  // Reset when character changes
  useEffect(() => {
    setCurrentStroke(0);
    setStrokeProgress([]);
    setIsPlaying(autoPlay);
  }, [character, autoPlay]);

  if (!hasData) {
    return (
      <div style={{
        width: size, height: size,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: '16px', border: '2px dashed var(--card-border)',
        color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'center',
        padding: '10px',
      }}>
        書き順データ<br/>準備中
      </div>
    );
  }

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
      <div style={{
        position: 'relative',
        width: size, height: size,
        borderRadius: '16px',
        border: '2px solid var(--card-border)',
        background: 'var(--card-bg)',
        overflow: 'hidden',
      }}>
        {/* Grid lines for reference */}
        <svg width={size} height={size} viewBox="0 0 109 109" style={{ position: 'absolute', top: 0, left: 0 }}>
          <line x1="54.5" y1="0" x2="54.5" y2="109" stroke="var(--card-border)" strokeWidth="0.5" strokeDasharray="4,4" />
          <line x1="0" y1="54.5" x2="109" y2="54.5" stroke="var(--card-border)" strokeWidth="0.5" strokeDasharray="4,4" />
        </svg>

        {/* Strokes */}
        <svg width={size} height={size} viewBox="0 0 109 109" style={{ position: 'absolute', top: 0, left: 0 }}>
          {strokes.map((path, i) => {
            const isVisible = strokeProgress.includes(i);
            const isAnimating = currentStroke === i && isPlaying;
            
            return (
              <path
                key={i}
                d={path}
                fill="none"
                stroke={isVisible || isAnimating ? 'var(--text-primary)' : 'transparent'}
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength="100"
                style={{
                  opacity: isVisible ? 1 : (isAnimating ? 0.8 : 0),
                  transition: 'opacity 0.3s ease',
                  ...(isAnimating ? {
                    strokeDasharray: '100',
                    strokeDashoffset: '100',
                    animation: 'kana-draw 0.5s ease forwards',
                  } : {}),
                }}
              />
            );
          })}
          
          {/* Stroke number indicators */}
          {strokes.map((path, i) => {
            if (!strokeProgress.includes(i)) return null;
            // Get first point of path for number position
            const match = path.match(/M\s*(\d+\.?\d*)\s*,\s*(\d+\.?\d*)/);
            if (!match) return null;
            const x = parseFloat(match[1]) - 8;
            const y = parseFloat(match[2]) - 5;
            return (
              <g key={`num-${i}`}>
                <circle cx={x} cy={y} r="7" fill="var(--primary)" opacity="0.9" />
                <text x={x} y={y + 4} textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">
                  {i + 1}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <button
          onClick={resetAnimation}
          style={{
            padding: '5px 14px', borderRadius: '12px', border: '1px solid var(--card-border)',
            background: 'var(--card-bg)', color: 'var(--text-secondary)',
            cursor: 'pointer', fontSize: '0.85rem', fontWeight: '600',
            transition: 'all 0.2s',
          }}
        >
          🔄 再生
        </button>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600' }}>
          {Math.min(strokeProgress.length, strokes.length)}/{strokes.length} 画
        </span>
      </div>

      {/* CSS Animation */}
      <style>{`
        @keyframes kana-draw {
          to { stroke-dashoffset: 0; }
        }
      `}</style>
    </div>
  );
}
