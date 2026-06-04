import React from 'react';
import './HandsGuide.css';

const HandsGuide = ({ expectedFinger }) => {
    // Defines colors matching the CSS variables
    const getFingerClass = (fingerId) => {
        if (!expectedFinger) return '';
        if (fingerId === expectedFinger) {
            return `hg-finger hg-active hg-${fingerId}`;
        }
        return 'hg-finger';
    };

    return (
        <div className="hands-guide-container">
            <svg viewBox="0 0 200 120" className="hands-svg">
                {/* LEFT HAND */}
                <g className="hand-group left-hand">
                    {/* Palm */}
                    <rect x="20" y="60" width="57" height="50" rx="12" className="hg-palm" />
                    {/* Fingers */}
                    <rect x="20" y="25" width="12" height="40" rx="6" className={getFingerClass('pinky-l')} />
                    <rect x="35" y="10" width="12" height="55" rx="6" className={getFingerClass('ring-l')} />
                    <rect x="50" y="5" width="12" height="60" rx="6" className={getFingerClass('middle-l')} />
                    <rect x="65" y="15" width="12" height="50" rx="6" className={getFingerClass('index-l')} />
                    {/* Thumb */}
                    <g transform="rotate(35 80 70)">
                        <rect x="80" y="70" width="30" height="14" rx="7" className={getFingerClass('thumb')} />
                    </g>
                </g>

                {/* RIGHT HAND */}
                <g className="hand-group right-hand">
                    {/* Palm */}
                    <rect x="123" y="60" width="57" height="50" rx="12" className="hg-palm" />
                    {/* Fingers */}
                    <rect x="123" y="15" width="12" height="50" rx="6" className={getFingerClass('index-r')} />
                    <rect x="138" y="5" width="12" height="60" rx="6" className={getFingerClass('middle-r')} />
                    <rect x="153" y="10" width="12" height="55" rx="6" className={getFingerClass('ring-r')} />
                    <rect x="168" y="25" width="12" height="40" rx="6" className={getFingerClass('pinky-r')} />
                    {/* Thumb */}
                    <g transform="rotate(-35 120 70)">
                        <rect x="90" y="70" width="30" height="14" rx="7" className={getFingerClass('thumb')} />
                    </g>
                </g>
            </svg>
        </div>
    );
};

export default HandsGuide;
