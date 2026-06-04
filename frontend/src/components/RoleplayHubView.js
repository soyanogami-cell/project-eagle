import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SPEAKING_SCENARIOS } from '../data/speaking_scenarios';

export default function RoleplayHubView() {
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.98 }} 
            animate={{ opacity: 1, scale: 1 }} 
            style={{ 
                width: '100%', maxWidth: '900px', background: 'var(--card-bg)', 
                padding: '55px', borderRadius: '45px', textAlign: 'left', 
                boxShadow: 'var(--shadow-lg)', margin: '0 auto', marginTop: '20px'
            }}
        >
            <div style={{ marginTop: '10px', marginBottom: '50px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '3px solid var(--card-border)', paddingBottom: '15px', marginBottom: '30px' }}>
                    <h3 style={{ color: 'var(--primary)', fontWeight: '900', margin: 0, fontSize: '2em', textShadow: '0 2px 10px rgba(142,68,173,0.3)' }}>
                        🗣️ Interactive Role-play
                    </h3>
                    <span style={{ fontSize: '1.1em', fontWeight: '800', color: 'var(--text-muted)' }}>
                        Real-life Conversation Practice
                    </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px', marginBottom: '40px' }}>
                    {SPEAKING_SCENARIOS.map(sc => (
                        <motion.div 
                            key={sc.id}
                            whileHover={{ scale: 1.03, y: -5 }}
                            onClick={() => navigate(`/app/roleplay/${sc.id}`)}
                            style={{
                                background: 'var(--panel-bg)', padding: '30px', borderRadius: '25px', cursor: 'pointer',
                                boxShadow: 'var(--shadow-md)', border: '2px solid transparent', transition: 'border 0.2s',
                                borderLeft: '6px solid var(--primary)'
                            }}
                            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                            onMouseLeave={e => e.currentTarget.style.borderColor = 'transparent'}
                        >
                            <div style={{ fontSize: '3.5em', marginBottom: '15px', textShadow: '0 5px 15px rgba(0,0,0,0.1)' }}>{sc.icon}</div>
                            <h4 style={{ margin: '0 0 10px 0', fontSize: '1.35em', fontWeight: '900', color: 'var(--text-primary)', lineHeight: 1.3 }}>{sc.title}</h4>
                            <div style={{ fontSize: '0.9em', color: 'var(--text-muted)', fontWeight: '800', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span style={{ background: 'rgba(52, 152, 219, 0.1)', color: 'var(--info)', padding: '4px 8px', borderRadius: '8px' }}>{sc.difficulty}</span>
                                <span>{sc.goals.length} Goals</span>
                            </div>
                            <p style={{ margin: 0, fontSize: '1em', color: 'var(--text-secondary)', lineHeight: 1.5, fontWeight: '600' }}>
                                {sc.context}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
