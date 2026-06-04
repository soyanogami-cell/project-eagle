import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  AreaChart, Area, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { openUrl } from '../../utils/openUrl';

// Component styles
const modalOverlayStyle = {
  position: 'fixed',
  top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.8)',
  backdropFilter: 'blur(5px)',
  zIndex: 1000,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center'
};

const modalContentStyle = {
  background: '#1a1a2e',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '20px',
  padding: '30px',
  width: '90%',
  maxWidth: '900px',
  maxHeight: '90vh',
  overflowY: 'auto',
  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5)',
  position: 'relative'
};

const closeBtnStyle = {
  position: 'absolute',
  top: '20px',
  right: '20px',
  background: 'rgba(255, 255, 255, 0.1)',
  border: 'none',
  color: 'white',
  width: '40px',
  height: '40px',
  borderRadius: '50%',
  fontSize: '20px',
  cursor: 'pointer',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  transition: 'background 0.3s'
};

const TyperStatsModal = ({ isOpen, onClose, levels, mode }) => {
  const { user } = useContext(AppContext);
  const [masteryData, setMasteryData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hoverX, setHoverX] = useState(100);
  const [activeTab, setActiveTab] = useState('mastery');
  const [sessionHistory, setSessionHistory] = useState([]);
  const [badgeData, setBadgeData] = useState({});

  useEffect(() => {
    if (!isOpen || !user) return;
    
    const fetchStats = async () => {
      setLoading(true);
      try {
        const docRef = doc(db, 'users', user.uid, 'typerStats', 'vocabMastery');
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          setMasteryData(snap.data());
        } else {
          setMasteryData({ masteredWords: {}, levelCounts: {} });
        }
      } catch (e) {
        console.error('Error fetching typer stats:', e);
        setMasteryData({ masteredWords: {}, levelCounts: {} });
      } finally {
        setLoading(false);
      }
    };
    
    const fetchHistory = async () => {
      try {
        const histRef = doc(db, 'users', user.uid, 'typerStats', 'sessionHistory');
        const histSnap = await getDoc(histRef);
        if (histSnap.exists()) {
          setSessionHistory(histSnap.data().sessions || []);
        } else {
          setSessionHistory([]);
        }
      } catch (e) {
        console.error('Error fetching session history:', e);
      }
    };

    const fetchBadges = async () => {
      try {
        const ref = doc(db, 'users', user.uid, 'typerStats', 'badges');
        const snap = await getDoc(ref);
        if (snap.exists()) setBadgeData(snap.data().unlocked || {});
      } catch (e) { console.error('Load badges error:', e); }
    };

    fetchStats();
    fetchHistory();
    fetchBadges();
  }, [isOpen, user]);

  if (!isOpen) return null;

  const radarData = [];
  let totalMastered = 0;
  let totalAvailable = 0;

  if (masteryData) {
    levels.forEach(level => {
      const levelTotal = level.vocab ? level.vocab.length : 0;
      const levelMastered = masteryData.levelCounts?.[level.id] || 0;
      
      totalMastered += levelMastered;
      totalAvailable += levelTotal;

      const percentage = levelTotal > 0 ? Math.round((levelMastered / levelTotal) * 100) : 0;
      
      radarData.push({
        subject: level.name,
        A: percentage,
        fullMark: 100,
        color: level.color
      });
    });
  }

  // Generate smooth 100-point data for the area chart
  const generateSmoothData = () => {
    if (!masteryData) return [];
    
    const milestones = [{ percent: 0, learned: 0 }];
    let cumTotal = 0;
    let cumLearned = 0;
    
    levels.forEach(level => {
        const lTot = level.vocab ? level.vocab.length : 0;
        const lLearn = masteryData.levelCounts?.[level.id] || 0;
        cumTotal += lTot;
        cumLearned += lLearn;
        const percent = totalAvailable > 0 ? (cumTotal / totalAvailable) * 100 : 0;
        milestones.push({ percent, learned: cumLearned });
    });

    const rawData = [];
    for (let i = 0; i <= 100; i++) {
        let m1 = milestones[0];
        let m2 = milestones[milestones.length - 1];
        for (let j = 0; j < milestones.length - 1; j++) {
            if (i >= milestones[j].percent && i <= milestones[j + 1].percent) {
                m1 = milestones[j];
                m2 = milestones[j + 1];
                break;
            }
        }
        
        let learned = m1.learned;
        if (m2.percent > m1.percent) {
            const ratio = (i - m1.percent) / (m2.percent - m1.percent);
            learned = m1.learned + ratio * (m2.learned - m1.learned);
        }
        
        rawData.push({
            x: i,
            learned: learned,
            y: totalAvailable > 0 ? (learned / totalAvailable) * 100 : 0
        });
    }

    // Apply moving average smoothing
    const smoothData = [...rawData];
    for (let pass = 0; pass < 5; pass++) {
        for (let i = 1; i < 99; i++) {
            smoothData[i] = {
                ...smoothData[i],
                y: (smoothData[i-1].y + smoothData[i].y + smoothData[i+1].y) / 3,
                learned: (smoothData[i-1].learned + smoothData[i].learned + smoothData[i+1].learned) / 3
            };
        }
    }
    
    return smoothData.map(d => ({
        x: d.x,
        y: d.y,
        learned: Math.round(d.learned)
    }));
  };

  const areaData = generateSmoothData();

  // Custom tooltip for area chart
  const CustomAreaTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div style={{ background: '#f5e8ff', border: 'none', padding: '8px 15px', borderRadius: '10px', color: '#333', boxShadow: '0 4px 10px rgba(0,0,0,0.2)', fontWeight: 'bold', fontSize: '1.2em' }}>
          {data.learned}
        </div>
      );
    }
    return null;
  };

  // Custom cursor combining a vertical line and a slider ring at the bottom
  const CustomCursor = (props) => {
    const { points, width, height } = props;
    const { x, y } = points[0];
    return (
      <g>
        <line x1={x} y1={0} x2={x} y2={height + 25} stroke="rgba(255,255,255,0.1)" strokeWidth={1} />
        <circle cx={x} cy={height + 25} r={10} stroke="#c175f5" strokeWidth={3} fill="#1a1a2e" />
        <circle cx={x} cy={height + 25} r={4} fill="#c175f5" />
      </g>
    );
  };

  return (
    <div style={modalOverlayStyle} onClick={onClose}>
      <div style={modalContentStyle} onClick={(e) => e.stopPropagation()}>
        <button style={closeBtnStyle} onClick={onClose} onMouseOver={(e) => e.currentTarget.style.background='rgba(255,255,255,0.2)'} onMouseOut={(e) => e.currentTarget.style.background='rgba(255,255,255,0.1)'}>
          ✕
        </button>

        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0, fontSize: '2em', background: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            📊 Eagle Typer Stats
          </h2>
        </div>

        {/* Tab Switcher */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '25px', justifyContent: 'center' }}>
          {[{ id: 'mastery', label: '🏆 Mastery', color: '#4facfe' }, { id: 'badges', label: '🏅 Badges', color: '#FFD700' }, { id: 'history', label: '📈 History', color: '#2ecc71' }].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              padding: '10px 25px', borderRadius: '25px', border: 'none', cursor: 'pointer',
              background: activeTab === tab.id ? tab.color : 'rgba(255,255,255,0.05)',
              color: activeTab === tab.id ? '#fff' : '#888', fontWeight: 700, fontSize: '0.95rem',
              transition: 'all 0.3s', boxShadow: activeTab === tab.id ? `0 4px 15px ${tab.color}40` : 'none'
            }}>{tab.label}</button>
          ))}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '50px', color: '#888' }}>Loading stats...</div>
        ) : activeTab === 'mastery' ? (
          <>
          <p style={{ color: '#888', textAlign: 'center', margin: '0 0 20px 0' }}>
            Total Words Learned: <span style={{ color: 'white', fontWeight: 'bold', fontSize: '1.2em' }}>{totalMastered}</span> / {totalAvailable}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px', justifyContent: 'center' }}>
            
            {/* Radar Chart Section */}
            <div style={{ flex: '1 1 350px', background: 'rgba(0,0,0,0.2)', borderRadius: '15px', padding: '20px', minHeight: '350px' }}>
              <h3 style={{ textAlign: 'center', color: '#aaa', margin: '0 0 20px 0', fontSize: '1em', letterSpacing: '1px', textTransform: 'uppercase' }}>
                Skill Balance
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#888', fontSize: 12, fontWeight: 'bold' }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="Mastery %"
                    dataKey="A"
                    stroke="#4facfe"
                    strokeWidth={2}
                    fill="#00f2fe"
                    fillOpacity={0.4}
                  />
                  <Tooltip 
                    formatter={(value) => [`${value}%`, 'Mastery']}
                    contentStyle={{ background: '#16213e', border: '1px solid #4facfe', borderRadius: '8px', color: 'white' }}
                    itemStyle={{ color: '#00f2fe' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Area Chart Section */}
            <div style={{ flex: '1 1 400px', background: 'rgba(0,0,0,0.2)', borderRadius: '15px', padding: '20px', minHeight: '350px' }}>
              <h3 style={{ textAlign: 'center', color: '#aaa', margin: '0 0 20px 0', fontSize: '1em', letterSpacing: '1px', textTransform: 'uppercase' }}>
                Cumulative Learning Progress
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart
                  data={areaData}
                  margin={{ top: 20, right: 20, left: 10, bottom: 30 }}
                  onMouseMove={(e) => {
                    if (e && e.activePayload && e.activePayload.length) {
                      setHoverX(e.activePayload[0].payload.x);
                    }
                  }}
                  onMouseLeave={() => setHoverX(100)}
                >
                  <defs>
                    <linearGradient id="colorArea" x1="0" y1="0" x2="1" y2="0">
                      <stop offset={`${hoverX}%`} stopColor="#d4a3f7" stopOpacity={0.5} />
                      <stop offset={`${hoverX}%`} stopColor="transparent" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorLine" x1="0" y1="0" x2="1" y2="0">
                      <stop offset={`${hoverX}%`} stopColor="#c175f5" />
                      <stop offset={`${hoverX}%`} stopColor="rgba(255,255,255,0.1)" />
                    </linearGradient>
                  </defs>
                  
                  <XAxis dataKey="x" hide={false} axisLine={{ stroke: 'rgba(255,255,255,0.2)', strokeWidth: 2 }} tickLine={false} tick={false} />
                  <YAxis domain={[0, 100]} ticks={[0, 50, 100]} tickFormatter={(val) => `${val}%`} axisLine={false} tickLine={false} tick={{ fill: '#888' }} width={50} />
                  
                  <Tooltip content={<CustomAreaTooltip />} cursor={<CustomCursor />} />
                  
                  <Area
                    type="monotone"
                    dataKey="y"
                    stroke="url(#colorLine)"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorArea)"
                    activeDot={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

          </div>
          </>
        ) : activeTab === 'badges' ? (
          /* ===== BADGES TAB ===== */
          <div>
            <p style={{ textAlign: 'center', color: '#888', margin: '0 0 20px 0' }}>
              Unlocked: <span style={{ color: '#FFD700', fontWeight: 'bold', fontSize: '1.2em' }}>{Object.keys(badgeData).length}</span> / 12
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '12px' }}>
              {[
                { id: 'first_steps', name: '\ud83d\udc23 First Steps', desc: 'Complete your first session', rarity: 'Common' },
                { id: 'speed_demon', name: '\u26a1 Speed Demon', desc: 'Reach 80 WPM', rarity: 'Rare' },
                { id: 'perfect_session', name: '\ud83c\udfaf Perfect Session', desc: '0 mistakes in a session', rarity: 'Rare' },
                { id: 'streak_3', name: '\ud83d\udd25 Warming Up', desc: '3-day streak', rarity: 'Common' },
                { id: 'streak_7', name: '\ud83d\udd25 On Fire', desc: '7-day streak', rarity: 'Epic' },
                { id: 'streak_14', name: '\ud83d\udd25 Unstoppable', desc: '14-day streak', rarity: 'Legendary' },
                { id: 'century', name: '\ud83d\udcaf Century', desc: 'Master 100+ words', rarity: 'Epic' },
                { id: 'c2_master', name: '\ud83d\udc51 C2 Master', desc: '60+ WPM on C2', rarity: 'Legendary' },
                { id: 'blitz_king', name: '\u23f1\ufe0f Blitz King', desc: '30+ words in Time Attack', rarity: 'Rare' },
                { id: 'polyglot', name: '\ud83c\udf0d Polyglot', desc: 'PB in both JP & EN', rarity: 'Rare' },
                { id: 'audio_ace', name: '\ud83c\udfa7 Audio Ace', desc: '50+ WPM Audio-Only', rarity: 'Epic' },
                { id: 'daily_warrior', name: '\ud83d\uddd3\ufe0f Daily Warrior', desc: '10 daily challenges', rarity: 'Epic' },
              ].map(badge => {
                const isUnlocked = !!badgeData[badge.id];
                const rarityColor = { 'Common': '#8b949e', 'Rare': '#4facfe', 'Epic': '#c175f5', 'Legendary': '#FFD700' }[badge.rarity];
                return (
                  <div key={badge.id} style={{
                    background: isUnlocked ? `${rarityColor}10` : 'rgba(255,255,255,0.02)',
                    border: `1px solid ${isUnlocked ? `${rarityColor}60` : 'rgba(255,255,255,0.06)'}`,
                    borderRadius: '14px', padding: '14px 16px',
                    opacity: isUnlocked ? 1 : 0.4,
                    transition: 'all 0.3s'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <span style={{ fontWeight: 800, fontSize: '1rem' }}>{badge.name}</span>
                      <span style={{ fontSize: '0.65rem', color: rarityColor, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>{badge.rarity}</span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#8b949e' }}>{badge.desc}</div>
                    {isUnlocked && (
                      <div style={{ fontSize: '0.7rem', color: '#555', marginTop: '4px' }}>
                        Unlocked: {new Date(badgeData[badge.id]).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* ===== HISTORY TAB ===== */
          <div>
            {sessionHistory.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '50px', color: '#888' }}>No session history yet. Play some sessions!</div>
            ) : (
              <>
                <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '15px', padding: '20px', marginBottom: '20px' }}>
                  <h3 style={{ textAlign: 'center', color: '#aaa', margin: '0 0 20px 0', fontSize: '1em', letterSpacing: '1px', textTransform: 'uppercase' }}>
                    WPM Over Time
                  </h3>
                  <ResponsiveContainer width="100%" height={280}>
                    <LineChart data={sessionHistory.slice(-30).map((s, i) => ({
                      idx: i + 1,
                      wpm: s.wpm,
                      accuracy: s.accuracy,
                      level: s.level?.toUpperCase(),
                      date: new Date(s.date).toLocaleDateString('en', { month: 'short', day: 'numeric' })
                    }))} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
                      <XAxis dataKey="date" tick={{ fill: '#666', fontSize: 11 }} axisLine={{ stroke: 'rgba(255,255,255,0.1)' }} tickLine={false} />
                      <YAxis tick={{ fill: '#888', fontSize: 12 }} axisLine={false} tickLine={false} width={40} />
                      <Tooltip
                        contentStyle={{ background: '#16213e', border: '1px solid #4facfe', borderRadius: '10px', color: 'white', fontSize: '0.9em' }}
                        formatter={(value, name) => [value, name === 'wpm' ? 'WPM' : 'Accuracy']}
                        labelFormatter={(label) => label}
                      />
                      <Line type="monotone" dataKey="wpm" stroke="#4facfe" strokeWidth={3} dot={{ fill: '#4facfe', r: 4 }} activeDot={{ r: 6, fill: '#00f2fe' }} />
                      <Line type="monotone" dataKey="accuracy" stroke="#2ecc71" strokeWidth={2} dot={false} strokeDasharray="5 5" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Recent Sessions List */}
                <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '15px', padding: '20px' }}>
                  <h3 style={{ textAlign: 'center', color: '#aaa', margin: '0 0 15px 0', fontSize: '1em', letterSpacing: '1px', textTransform: 'uppercase' }}>
                    Recent Sessions
                  </h3>
                  <div style={{ maxHeight: '250px', overflowY: 'auto' }}>
                    {[...sessionHistory].reverse().slice(0, 20).map((s, i) => (
                      <div key={i} style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        padding: '8px 12px', borderRadius: '8px', marginBottom: '4px',
                        background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <span style={{ color: '#888', fontSize: '0.8rem', minWidth: '60px' }}>
                            {new Date(s.date).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                          </span>
                          <span style={{
                            padding: '2px 8px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 700,
                            background: s.mode === 'daily' ? 'rgba(255,107,107,0.2)' : s.mode === 'timeattack' ? 'rgba(243,156,18,0.2)' : s.mode === 'weakness' ? 'rgba(231,76,60,0.2)' : 'rgba(79,172,254,0.2)',
                            color: s.mode === 'daily' ? '#ff6b6b' : s.mode === 'timeattack' ? '#f39c12' : s.mode === 'weakness' ? '#e74c3c' : '#4facfe'
                          }}>
                            {s.level?.toUpperCase() || '?'}
                          </span>
                        </div>
                        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                          <span style={{ color: '#4facfe', fontWeight: 800 }}>{s.wpm} WPM</span>
                          <span style={{ color: '#2ecc71', fontWeight: 600, fontSize: '0.85rem' }}>{s.accuracy}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* ===== AUDIBLE AD ===== */}
        {/* ===== AUDIBLE AD ===== */}
        <div
            onClick={() => openUrl('https://amzn.to/4tqtQhV')}
            style={{
                marginTop: '30px',
                display: 'flex', alignItems: 'center', gap: '20px', padding: '24px 30px',
                borderRadius: '24px', cursor: 'pointer', flexWrap: 'wrap', justifyContent: 'center',
                background: 'linear-gradient(135deg, rgba(255,153,0,0.1) 0%, rgba(255,200,50,0.05) 100%)',
                border: '1px solid rgba(255,153,0,0.25)', transition: 'all 0.3s',
                boxShadow: '0 8px 30px rgba(255,153,0,0.1)'
            }}
            onMouseOver={(e) => { e.currentTarget.style.borderColor = 'rgba(255,153,0,0.5)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseOut={(e) => { e.currentTarget.style.borderColor = 'rgba(255,153,0,0.25)'; e.currentTarget.style.transform = 'translateY(0)'; }}
        >
            <span style={{ fontSize: '3.5rem', flexShrink: 0 }}>🎧</span>
            <div style={{ flex: 1, minWidth: '200px', textAlign: 'left' }}>
                <p style={{ margin: 0, fontWeight: '900', fontSize: '1.2rem', color: '#fff' }}>
                    {mode === 'romaji' ? 'Level Up Your Listening Skills' : '通勤中もリスニング力UP'}
                </p>
                <p style={{ margin: '6px 0 0', fontSize: '0.95rem', color: '#FF9900', fontWeight: '700' }}>
                    {mode === 'romaji' ? 'Try Audible free for 30 days!' : 'Audible 30日間無料体験 — 語学学習に最適！'}
                </p>
            </div>
            <span style={{ background: '#FF9900', color: '#fff', fontWeight: '900', padding: '14px 28px', borderRadius: '16px', fontSize: '1rem', flexShrink: 0, boxShadow: '0 6px 20px rgba(255,153,0,0.35)' }}>
                {mode === 'romaji' ? 'Free Trial →' : '無料体験 →'}
            </span>
        </div>
        <p style={{ fontSize: '0.7rem', color: '#888', marginTop: '10px', textAlign: 'center' }}>PR — As an Amazon Associate, Project Eagle earns from qualifying purchases.</p>
      </div>
    </div>
  );
};

export default TyperStatsModal;
