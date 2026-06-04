import React from 'react';

const renderClock = (timeStr) => {
    const [h, m] = timeStr.split(':').map(Number);
    const hourAngle = (h % 12 + m / 60) * 30;
    const minuteAngle = m * 6;
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

    return (
        <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round">
            {/* Outer Clock Face */}
            <circle cx="50" cy="50" r="45" />
            
            {/* Tick Marks (pushed outwards) */}
            {Array.from({ length: 12 }).map((_, i) => (
                <line key={`tick-${i}`} x1="50" y1="5" x2="50" y2="12" transform={`rotate(${i * 30} 50 50)`} strokeWidth={i % 3 === 0 ? "3" : "1"} />
            ))}
            
            {/* Numbers 1-12 placed via absolute Trigonometry (no rotation) */}
            {numbers.map(num => {
                const angle = (num * 30 - 90) * (Math.PI / 180);
                const x = 50 + 29 * Math.cos(angle);
                const y = 50 + 29 * Math.sin(angle);
                return (
                    <text key={`num-${num}`} x={x} y={y} fontSize="12" fontWeight="bold" textAnchor="middle" dominantBaseline="central" fill="currentColor" stroke="none">
                        {num}
                    </text>
                );
            })}
            
            {/* Shortened Hour Hand */}
            <line x1="50" y1="50" x2="50" y2="34" transform={`rotate(${hourAngle} 50 50)`} strokeWidth="4" />
            
            {/* Shortened Minute Hand */}
            <line x1="50" y1="50" x2="50" y2="22" transform={`rotate(${minuteAngle} 50 50)`} strokeWidth="2.5" />
            
            {/* Center Pin */}
            <circle cx="50" cy="50" r="3" fill="currentColor" stroke="none" />
        </g>
    );
};

const renderCalendar = (day) => {
    return (
        <g stroke="currentColor" strokeWidth="2" fill="none">
            <rect x="20" y="20" width="60" height="60" rx="5" />
            <line x1="20" y1="35" x2="80" y2="35" />
            <line x1="40" y1="35" x2="40" y2="80" strokeWidth="1" opacity="0.3" />
            <line x1="60" y1="35" x2="60" y2="80" strokeWidth="1" opacity="0.3" />
            <line x1="20" y1="55" x2="80" y2="55" strokeWidth="1" opacity="0.3" />
            <text x="50" y="62" fontSize="22" fontWeight="900" textAnchor="middle" fill="currentColor" stroke="none">{day}</text>
            <circle cx="50" cy="55" r="16" stroke="var(--danger)" strokeWidth="3" />
        </g>
    );
};

const renderBookPage = (val) => {
    return (
        <g stroke="currentColor" strokeWidth="2" fill="none">
            {/* Open book paths */}
            <path d="M 15 75 Q 35 85 50 75 Q 65 85 85 75 L 85 25 Q 65 35 50 25 Q 35 35 15 25 Z" />
            <line x1="50" y1="25" x2="50" y2="75" />
            
            {/* Lines representing text */}
            <line x1="25" y1="35" x2="40" y2="35" opacity="0.3" />
            <line x1="25" y1="45" x2="40" y2="45" opacity="0.3" />
            <line x1="25" y1="55" x2="40" y2="55" opacity="0.3" />
            <line x1="60" y1="35" x2="75" y2="35" opacity="0.3" />
            <line x1="60" y1="45" x2="75" y2="45" opacity="0.3" />
            <line x1="60" y1="55" x2="75" y2="55" opacity="0.3" />

            <text x="32" y="70" fontSize="8" stroke="none" fill="currentColor" textAnchor="middle">{val.page % 2 === 0 ? val.page : val.page - 1}</text>
            <text x="68" y="70" fontSize="8" stroke="none" fill="currentColor" textAnchor="middle">{val.page % 2 === 0 ? Number(val.page) + 1 : val.page}</text>

            <circle 
                cx={val.page % 2 === 0 ? 32 : 68} 
                cy={val.region === 'top' ? 35 : val.region === 'bottom' ? 55 : 45} 
                r={val.region === 'all' ? 22 : 12} 
                stroke="var(--danger)" strokeWidth="2" 
            />
        </g>
    );
};

const renderPosition = (pos) => {
    const tablePaths = [
        "M 25 55 L 75 55 L 75 62 L 25 62 Z",
        "M 32 62 L 32 85",
        "M 68 62 L 68 85"
    ];
    let cx = 50, cy = 50;
    if (pos === 'top') { cy = 42; }
    if (pos === 'bottom') { cy = 72; }
    if (pos === 'left') { cx = 15; cy = 58; }
    if (pos === 'right') { cx = 85; cy = 58; }
    
    const r = 10;
    return (
        <g stroke="currentColor" strokeWidth="2" fill="none">
            {tablePaths.map((p, i) => <path key={i} d={p} />)}
            
            {/* Target Highlight: Sitting Black Cat Silhouette (Perfect Proportions) */}
            <g transform={`translate(${cx}, ${cy})`}>
                {/* Body: Teardrop shape flat on the ground/table */}
                <path d="M -8 13 L 8 13 C 12 5, 8 -2, 4 -5 L -4 -5 C -8 -2, -12 5, -8 13 Z" fill="currentColor" stroke="none" />
                
                {/* Small Head */}
                <circle cx="0" cy="-10" r="5" fill="currentColor" stroke="none" /> 
                
                {/* Ears */}
                <polygon points="-3,-14 -5,-20 -1,-15" fill="currentColor" stroke="none" />
                <polygon points="3,-14 5,-20 1,-15" fill="currentColor" stroke="none" />
                
                {/* Curling Supple Tail */}
                <path d="M 8 13 Q 14 5, 12 0 Q 8 -5, 4 -2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </g>
        </g>
    );
};

const renderPrice = (price) => {
    return (
        <g stroke="currentColor" strokeWidth="2" fill="none">
            <path d="M 25 45 L 45 25 L 75 25 L 75 75 L 25 75 Z" />
            <circle cx="40" cy="40" r="3" fill="currentColor" />
            <text x="55" y="58" fontSize="16" fontWeight="bold" textAnchor="middle" stroke="none" fill="currentColor">¥{price}</text>
        </g>
    );
};

const renderQuantity = (qty) => {
    const items = [];
    const maxCols = qty > 4 ? 3 : 2;
    const itemSpacing = qty > 4 ? 26 : 32;
    const numRows = Math.ceil(qty / maxCols);
    
    for(let i = 0; i < qty; i++) {
        const row = Math.floor(i / maxCols);
        const col = i % maxCols;
        
        // Dynamic centering logic for rows
        const itemsInThisRow = Math.min(maxCols, qty - row * maxCols);
        const rowWidth = (itemsInThisRow - 1) * itemSpacing;
        const startX = 50 - (rowWidth / 2);
        
        const cx = startX + (col * itemSpacing);
        const cy = 50 - ((numRows - 1) * itemSpacing) / 2 + (row * itemSpacing);
        
        items.push(
            <g key={i} transform={`translate(${cx}, ${cy})`} stroke="currentColor" strokeWidth="2" fill="none">
                {/* 1. Anatomical Apple Silhouette (4-segment Cubic Bezier Curves representing dimples and bottom lobes) */}
                <path d="M 0 -8 C 12 -10, 16 0, 12 6 C 9 10, 3 10, 0 7 C -3 10, -9 10, -12 6 C -16 0, -12 -10, 0 -8 Z" />
                
                {/* 2. Rigid Stem (Diagonal slash arising from top dimple) */}
                <line x1="0" y1="-8" x2="4" y2="-15" />
                
                {/* 3. Ornamental Leaf (Filled almond shape attached to stem) */}
                <path d="M 1 -12 Q 7 -15, 11 -12 Q 7 -8, 1 -12 Z" fill="currentColor" stroke="none" />
            </g>
        );
    }
    return <>{items}</>;
};

const renderWeather = (weatherType) => {
    return (
        <g stroke="currentColor" strokeWidth="2" fill="none">
            {weatherType === 'sun' && (
                <>
                    <circle cx="50" cy="50" r="15" />
                    {Array.from({ length: 8 }).map((_, i) => (
                        <line key={i} x1="50" y1="25" x2="50" y2="15" transform={`rotate(${i * 45} 50 50)`} />
                    ))}
                </>
            )}
            {weatherType === 'cloud' && (
                <path d="M 35 60 Q 25 60 25 50 Q 25 40 35 38 Q 40 25 55 25 Q 70 25 75 40 Q 85 45 80 60 Z" />
            )}
            {weatherType === 'rain' && (
                <>
                    <path d="M 35 55 Q 25 55 25 45 Q 25 35 35 33 Q 40 20 55 20 Q 70 20 75 35 Q 85 40 80 55 Z" />
                    <line x1="35" y1="65" x2="30" y2="75" />
                    <line x1="50" y1="65" x2="45" y2="75" />
                    <line x1="65" y1="65" x2="60" y2="75" />
                </>
            )}
            {weatherType === 'snow' && (
                <>
                    <path d="M 35 55 Q 25 55 25 45 Q 25 35 35 33 Q 40 20 55 20 Q 70 20 75 35 Q 85 40 80 55 Z" />
                    {['35', '50', '65'].map(x => (
                        <circle key={x} cx={x} cy="70" r="2" fill="currentColor" stroke="none" />
                    ))}
                </>
            )}
        </g>
    );
};

const renderBag = (type) => {
    const isBlack = type.includes('black');
    const isBackpack = type.includes('backpack');
    const fillColor = isBlack ? 'currentColor' : 'var(--panel-bg, white)';
    const contrastStroke = isBlack ? 'var(--panel-bg, white)' : 'currentColor';

    return (
        <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {isBackpack ? (
                <>
                    {/* 1. Underlying Elements: Straps & Top Handle */}
                    <path d="M 45 40 C 45 20, 55 20, 55 40" />
                    <path d="M 38 45 Q 20 60 30 75" />
                    <path d="M 62 45 Q 80 60 70 75" />
                    
                    {/* 2. Main Body */}
                    <path d="M 38 35 Q 50 25 62 35 L 70 70 Q 50 80 30 70 Z" fill={fillColor} />
                    
                    {/* 3. Front Pocket */}
                    <path d="M 40 55 Q 50 52 60 55 L 62 65 Q 50 68 38 65 Z" stroke={contrastStroke} />
                </>
            ) : (
                <>
                    {/* 1. Underlying Elements: Handbag Handle */}
                    <path d="M 35 55 C 35 20, 65 20, 65 55" />

                    {/* 2. Main Body: Trapezoid */}
                    <path d="M 35 45 L 65 45 L 75 75 L 25 75 Z" fill={fillColor} />
                    
                    {/* 3. Top seam */}
                    <line x1="32" y1="52" x2="68" y2="52" stroke={contrastStroke} opacity="0.6" />
                </>
            )}
        </g>
    );
};

const renderPerson = (features) => {
    return (
        <g stroke="currentColor" strokeWidth="2" fill="none">
            <circle cx="50" cy="30" r="12" />
            <line x1="50" y1="42" x2="50" y2="70" />
            <line x1="50" y1="50" x2="35" y2="60" />
            <line x1="50" y1="50" x2="65" y2="60" />
            <line x1="50" y1="70" x2="40" y2="90" />
            <line x1="50" y1="70" x2="60" y2="90" />
            
            {features.includes('glasses') && (
                <g stroke="var(--primary)" strokeWidth="1.5">
                    <circle cx="46" cy="28" r="3" />
                    <circle cx="54" cy="28" r="3" />
                    <line x1="49" y1="28" x2="51" y2="28" />
                </g>
            )}
            {features.includes('hat') && (
                <path d="M 35 22 Q 50 10 65 22 Z" fill="currentColor" stroke="none" />
            )}
        </g>
    );
};

const renderTransport = (type) => {
    return (
        <g stroke="currentColor" strokeWidth="2" fill="none">
            {type === 'bus' && (
                <>
                    {/* Bus Body */}
                    <rect x="10" y="30" width="80" height="35" rx="3" />
                    {/* Continuous Windows */}
                    <rect x="15" y="35" width="20" height="15" />
                    <rect x="40" y="35" width="20" height="15" />
                    <rect x="65" y="35" width="20" height="15" />
                    {/* Wheels positioned to punch out the chassis line */}
                    <circle cx="25" cy="65" r="8" fill="var(--panel-bg)" />
                    <circle cx="75" cy="65" r="8" fill="var(--panel-bg)" />
                </>
            )}
            {type === 'bicycle' && (
                <>
                    {/* Wheels */}
                    <circle cx="25" cy="65" r="14" />
                    <circle cx="75" cy="65" r="14" />
                    {/* Diamond Frame */}
                    <polygon points="25,65 45,65 65,45 40,45" fill="none" strokeLinejoin="round" />
                    {/* Seat Tube & Saddle */}
                    <line x1="45" y1="65" x2="38" y2="35" />
                    <path d="M 33 35 L 43 35" strokeWidth="4" strokeLinecap="round" />
                    {/* Front Fork & Handlebar */}
                    <line x1="75" y1="65" x2="60" y2="30" />
                    <path d="M 55 30 Q 60 25 65 30" strokeWidth="3" strokeLinecap="round" />
                    {/* Pedals Component */}
                    <circle cx="45" cy="65" r="4" />
                </>
            )}
            {type === 'taxi' && (
                <>
                    {/* 3-Box Sedan Silhouette */}
                    <path d="M 15 60 L 15 50 L 25 50 L 35 35 L 65 35 L 75 50 L 85 50 L 85 60 Z" strokeLinejoin="round" />
                    {/* Windows Separator */}
                    <path d="M 35 35 L 25 50 L 50 50 L 50 35 Z" />
                    <path d="M 50 35 L 50 50 L 75 50 L 65 35 Z" />
                    {/* Checker Taxi Stripe (Commercial Identifier) */}
                    <line x1="15" y1="56" x2="85" y2="56" strokeDasharray="4 4" />
                    {/* Wheels */}
                    <circle cx="30" cy="60" r="8" fill="var(--panel-bg)" />
                    <circle cx="70" cy="60" r="8" fill="var(--panel-bg)" />
                    {/* Taxi Andon Sign (Small unfilled dome) */}
                    <path d="M 46 35 C 46 28 54 28 54 35 Z" />
                </>
            )}
            {type === 'train' && (
                <>
                    {/* Railway Track */}
                    <line x1="5" y1="64" x2="95" y2="64" strokeWidth="2" />
                    
                    {/* 2-Car Commuter Train Silhouette */}
                    {/* Car 1 (Front) */}
                    <rect x="10" y="35" width="37" height="24" rx="2" />
                    {/* High-Cab Driver Window (Left) */}
                    <rect x="13" y="38" width="6" height="8" rx="1" />
                    {/* Passenger Windows Car 1 */}
                    <rect x="23" y="38" width="8" height="8" rx="1" />
                    <rect x="35" y="38" width="8" height="8" rx="1" />
                    
                    {/* Commuter Color Stripe (Car 1) */}
                    <line x1="10" y1="50" x2="47" y2="50" strokeWidth="2" />
                    
                    {/* Pantograph on Car 1 (Functional Electric Component) */}
                    <path d="M 26 35 L 32 24 L 38 35" strokeLinejoin="round" />
                    <line x1="28" y1="24" x2="36" y2="24" strokeWidth="2" />
                    
                    {/* Bogies Car 1 (Mechanical structured wheels) */}
                    <rect x="15" y="58" width="12" height="3" fill="currentColor" />
                    <circle cx="17" cy="61" r="3" fill="var(--panel-bg)" />
                    <circle cx="25" cy="61" r="3" fill="var(--panel-bg)" />
                    
                    <rect x="30" y="58" width="12" height="3" fill="currentColor" />
                    <circle cx="32" cy="61" r="3" fill="var(--panel-bg)" />
                    <circle cx="40" cy="61" r="3" fill="var(--panel-bg)" />
                    
                    {/* Coupling Hook */}
                    <line x1="47" y1="50" x2="53" y2="50" strokeWidth="2" />
                    
                    {/* Car 2 (Passenger) */}
                    <rect x="53" y="35" width="37" height="24" rx="2" />
                    {/* Passenger Windows Car 2 */}
                    <rect x="57" y="38" width="8" height="8" rx="1" />
                    <rect x="69" y="38" width="8" height="8" rx="1" />
                    <rect x="81" y="38" width="6" height="8" rx="1" />
                    
                    {/* Commuter Color Stripe (Car 2) */}
                    <line x1="53" y1="50" x2="90" y2="50" strokeWidth="2" />
                    
                    {/* Bogies Car 2 */}
                    <rect x="58" y="58" width="12" height="3" fill="currentColor" />
                    <circle cx="60" cy="61" r="3" fill="var(--panel-bg)" />
                    <circle cx="68" cy="61" r="3" fill="var(--panel-bg)" />
                    
                    <rect x="73" y="58" width="12" height="3" fill="currentColor" />
                    <circle cx="75" cy="61" r="3" fill="var(--panel-bg)" />
                    <circle cx="83" cy="61" r="3" fill="var(--panel-bg)" />
                </>
            )}
        </g>
    );
};

const renderSchedule = (flow) => {
    const [left, right] = flow.split('->').map(s => s.trim());
    
    const renderIcon = (act, cx, cy) => {
        return (
            <g transform={`translate(${cx}, ${cy})`} stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                {act === 'study' && (
                    <>
                        <path d="M -10 6 Q -5 8 0 6 Q 5 8 10 6 L 10 -6 Q 5 -4 0 -6 Q -5 -4 -10 -6 Z" />
                        <line x1="0" y1="-6" x2="0" y2="6" strokeWidth="1" />
                        <line x1="4" y1="-8" x2="10" y2="-2" strokeWidth="2" />
                    </>
                )}
                {act === 'tv' && (
                    <>
                        <rect x="-10" y="-6" width="20" height="14" rx="2" />
                        <rect x="-8" y="-4" width="16" height="10" rx="1" strokeWidth="1" />
                        <line x1="-3" y1="-6" x2="-8" y2="-12" />
                        <line x1="3" y1="-6" x2="8" y2="-12" />
                    </>
                )}
                {act === 'bath' && (
                    <>
                        <path d="M -12 2 L -12 7 Q -12 12 0 12 Q 12 12 12 7 L 12 2 Z" />
                        <line x1="-14" y1="2" x2="14" y2="2" />
                        <path d="M -6 -2 Q -4 -5 -6 -8" />
                        <path d="M 0 -2 Q 2 -5 0 -8" />
                        <path d="M 6 -2 Q 4 -5 6 -8" />
                    </>
                )}
                {act === 'eat' && (
                    <>
                        <ellipse cx="-3" cy="2" rx="8" ry="4" />
                        <ellipse cx="-3" cy="2" rx="5" ry="2" strokeWidth="1" />
                        <line x1="7" y1="-6" x2="7" y2="8" />
                        <line x1="10" y1="-6" x2="10" y2="8" />
                    </>
                )}
            </g>
        );
    };

    return (
        <g stroke="currentColor" strokeWidth="2" fill="none">
            <rect x="10" y="32" width="30" height="36" rx="5" />
            {renderIcon(left, 25, 50)}
            
            <line x1="44" y1="50" x2="56" y2="50" />
            <polygon points="56,45 62,50 56,55" fill="currentColor" stroke="none" />
            
            <rect x="65" y="32" width="30" height="36" rx="5" />
            {renderIcon(right, 80, 50)}
        </g>
    );
};

const JLPTImageChoice = ({ choice_svg_data, optionIndex }) => {
    if (!choice_svg_data || !choice_svg_data.options || optionIndex >= choice_svg_data.options.length) return null;

    const { visualType, options } = choice_svg_data;
    const value = options[optionIndex];

    return (
        <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', display: 'block' }}>
            {visualType === 'clock' && renderClock(value)}
            {visualType === 'calendar' && renderCalendar(value)}
            {visualType === 'book_page' && renderBookPage(value)}
            {visualType === 'position' && renderPosition(value)}
            {visualType === 'price' && renderPrice(value)}
            {visualType === 'quantity' && renderQuantity(value)}
            {visualType === 'weather' && renderWeather(value)}
            {visualType === 'bag' && renderBag(value)}
            {visualType === 'person' && renderPerson(value)}
            {visualType === 'transport' && renderTransport(value)}
            {visualType === 'schedule' && renderSchedule(value)}
        </svg>
    );
};

export default JLPTImageChoice;
