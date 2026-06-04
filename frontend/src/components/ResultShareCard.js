import React, { forwardRef } from 'react';

// Roast rules based on accuracy
export function generateRoast(accuracy) {
    if (accuracy >= 95) {
        return {
            emoji: '⚡',
            title: 'God Tier / 語学神',
            desc: 'Your brain processes languages faster than fiber optics. Are you even human?',
            color: 'linear-gradient(135deg, #f1c40f, #f39c12)'
        };
    }
    if (accuracy >= 85) {
        return {
            emoji: '🤓',
            title: 'Nerd Alert / ガチ勢',
            desc: 'Excellent accuracy! You probably correct people\'s grammar at parties.',
            color: 'linear-gradient(135deg, #3498db, #2980b9)'
        };
    }
    if (accuracy >= 70) {
        return {
            emoji: '🦅',
            title: 'Soaring Eagle / 飛翔中',
            desc: 'Not bad at all! You\'re climbing the ranks like a true Eagle.',
            color: 'linear-gradient(135deg, #2ecc71, #27ae60)'
        };
    }
    if (accuracy >= 50) {
        return {
            emoji: '🎲',
            title: 'Coin Flipper / 運任せ',
            desc: '50/50 chance. You might as well just toss a coin for your answers.',
            color: 'linear-gradient(135deg, #9b59b6, #8e44ad)'
        };
    }
    return {
        emoji: '🍼',
        title: 'Toddler Level / 5歳児レベル',
        desc: 'Did you just smash the keyboard? It\'s okay, we all start somewhere.',
        color: 'linear-gradient(135deg, #e74c3c, #c0392b)'
    };
}

function formatTime(totalSec) {
    if (!totalSec || totalSec <= 0) return '—';
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return m > 0 ? `${m}m ${s < 10 ? '0' : ''}${s}s` : `${s}s`;
}

const ResultShareCard = forwardRef(({ stats, courseName, displayName }, ref) => {
    const roast = generateRoast(stats.accuracy);
    const date = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    return (
        <div 
            ref={ref}
            style={{
                width: '600px',
                height: '800px',
                background: '#0f172a',
                backgroundImage: 'radial-gradient(circle at top right, rgba(52, 152, 219, 0.15), transparent 400px), radial-gradient(circle at bottom left, rgba(155, 89, 182, 0.15), transparent 400px)',
                color: '#fff',
                fontFamily: '"Inter", "Noto Sans JP", sans-serif',
                padding: '50px',
                boxSizing: 'border-box',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                overflow: 'hidden'
            }}
        >
            {/* Background decorative elements */}
            <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', background: roast.color, filter: 'blur(80px)', opacity: 0.5 }} />
            <div style={{ position: 'absolute', bottom: '-50px', left: '-50px', width: '250px', height: '250px', background: 'linear-gradient(135deg, #3498db, #9b59b6)', filter: 'blur(100px)', opacity: 0.3 }} />

            {/* Header */}
            <div style={{ position: 'relative', zIndex: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '900', letterSpacing: '-0.5px' }}>
                        🦅 Project Eagle
                    </h1>
                    <p style={{ margin: '5px 0 0 0', color: '#94a3b8', fontSize: '1rem', fontWeight: '600' }}>
                        AI Language Training
                    </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <p style={{ margin: 0, color: '#e2e8f0', fontSize: '1rem', fontWeight: '800' }}>{date}</p>
                    <p style={{ margin: '5px 0 0 0', color: '#64748b', fontSize: '0.9rem', fontWeight: '600' }}>{courseName || 'Daily Training'}</p>
                </div>
            </div>

            {/* Main Content */}
            <div style={{ position: 'relative', zIndex: 10, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '20px 0' }}>
                <div style={{ fontSize: '6rem', marginBottom: '10px', filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.3))' }}>
                    {roast.emoji}
                </div>
                
                <div style={{ background: roast.color, padding: '8px 24px', borderRadius: '30px', marginBottom: '20px', boxShadow: '0 10px 25px rgba(0,0,0,0.3)' }}>
                    <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: '900', color: '#fff', textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
                        {roast.title}
                    </h2>
                </div>

                <p style={{ fontSize: '1.5rem', fontWeight: '800', lineHeight: 1.4, color: '#f8fafc', margin: '0 0 30px 0', padding: '0 20px' }}>
                    "{roast.desc}"
                </p>

                {/* Stats Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', width: '100%', maxWidth: '450px' }}>
                    <div style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', padding: '20px', textAlign: 'center' }}>
                        <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.9rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>Accuracy</p>
                        <p style={{ margin: '10px 0 0 0', fontSize: '2.5rem', fontWeight: '900', color: '#38bdf8' }}>{stats.accuracy}%</p>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', padding: '20px', textAlign: 'center' }}>
                        <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.9rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>Time</p>
                        <p style={{ margin: '10px 0 0 0', fontSize: '2.5rem', fontWeight: '900', color: '#fbbf24' }}>{formatTime(stats.speed)}</p>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div style={{ position: 'relative', zIndex: 10, borderTop: '2px dashed rgba(255,255,255,0.1)', paddingTop: '25px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ width: '45px', height: '45px', borderRadius: '50%', background: 'linear-gradient(135deg, #3498db, #2ecc71)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: '900', boxShadow: '0 4px 10px rgba(46,204,113,0.3)' }}>
                        {displayName ? displayName.charAt(0).toUpperCase() : 'E'}
                    </div>
                    <div>
                        <p style={{ margin: 0, fontSize: '1.1rem', fontWeight: '800', color: '#f8fafc' }}>{displayName || 'Eagle Learner'}</p>
                        <p style={{ margin: '2px 0 0 0', fontSize: '0.85rem', fontWeight: '600', color: '#38bdf8' }}>{stats.streak} Day Streak 🔥</p>
                    </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: '700', color: '#94a3b8' }}>Try it free at</p>
                    <p style={{ margin: '2px 0 0 0', fontSize: '1rem', fontWeight: '900', color: '#fff' }}>soya-eagle-online.com</p>
                </div>
            </div>
        </div>
    );
});

export default ResultShareCard;
