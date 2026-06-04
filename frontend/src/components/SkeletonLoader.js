import React from 'react';

const shimmerStyle = {
    background: 'linear-gradient(90deg, var(--input-bg) 25%, rgba(255,255,255,0.08) 50%, var(--input-bg) 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite',
    borderRadius: '12px',
};

export function SkeletonBox({ width = '100%', height = '20px', style = {} }) {
    return <div style={{ ...shimmerStyle, width, height, ...style }} />;
}

export default function SkeletonDashboard() {
    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
                <SkeletonBox width="200px" height="40px" />
                <SkeletonBox width="120px" height="35px" />
            </div>

            {/* Streak + Days cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
                <SkeletonBox height="120px" style={{ borderRadius: '25px' }} />
                <SkeletonBox height="120px" style={{ borderRadius: '25px' }} />
            </div>

            {/* XP Bar */}
            <SkeletonBox height="80px" style={{ borderRadius: '20px', marginBottom: '20px' }} />

            {/* Cards */}
            <SkeletonBox height="160px" style={{ borderRadius: '24px', marginBottom: '20px' }} />
            <SkeletonBox height="120px" style={{ borderRadius: '24px', marginBottom: '20px' }} />
            <SkeletonBox height="200px" style={{ borderRadius: '24px', marginBottom: '20px' }} />

            <style>{`
                @keyframes shimmer {
                    0% { background-position: 200% 0; }
                    100% { background-position: -200% 0; }
                }
            `}</style>
        </div>
    );
}
