import React, { useRef, useState, useContext } from 'react';
import html2canvas from 'html2canvas';
import { AppContext } from '../contexts/AppContext';
import { openUrl } from '../utils/openUrl';
import { motion, AnimatePresence } from 'framer-motion';

const MockExamCertificate = ({ passRate, correctCount, totalCount, course, uiLang }) => {
    const { equippedCompanion, user } = useContext(AppContext);
    const certRef = useRef(null);
    const [isSharing, setIsSharing] = useState(false);
    const [showLinkedInModal, setShowLinkedInModal] = useState(false);

    let probability = Math.floor(passRate * 1.1);
    if (probability > 99) probability = 99;
    if (probability < 5) probability = 5;

    const levelStr = course && course.startsWith('jlpt_') ? course.replace('jlpt_n', 'N').toUpperCase() : 'N4';

    const stampEmoji = equippedCompanion === 'shiba' ? '🐶'
        : equippedCompanion === 'neko' ? '🐱'
        : equippedCompanion === 'baby_eagle' ? '🦅'
        : equippedCompanion === 'eagle' ? '🦅'
        : '✨';

    const handleShare = async () => {
        if (!certRef.current) return;
        setIsSharing(true);
        try {
            const canvas = await html2canvas(certRef.current, {
                scale: 2,
                backgroundColor: '#ffffff',
                logging: false,
                useCORS: true
            });
            
            const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
            const file = new File([blob], `ProjectEagle_${levelStr}_MockExam.png`, { type: 'image/png' });

            const refUrl = `https://soya-eagle-online.web.app/?ref=${user?.uid || ''}`;
            const shareText = uiLang === 'en' 
                ? `I passed the ${levelStr} Mock Exam on Project Eagle! Estimated Pass Probability: ${probability}% 🔥 Can you beat me?\n\n#ProjectEagle #JLPT\n${refUrl}`
                : `【${levelStr}模擬試験 合格認定書】\n正答率: ${passRate}%\n本番合格可能性: ${probability}%\n\n無料で挑戦する 👉 ${refUrl} #ProjectEagle #JLPT`;

            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                await navigator.share({
                    title: `${levelStr} Mock Exam Certificate`,
                    text: shareText,
                    files: [file]
                });
            } else {
                const item = new ClipboardItem({ "image/png": blob });
                await navigator.clipboard.write([item]);
                alert(uiLang === 'en' ? 'Certificate copied to clipboard! Paste it on LinkedIn or X!' : '結果証明書をクリップボードにコピーしました！SNSに貼り付けてシェアしてください！');
            }
        } catch (e) {
            console.error('Share error:', e);
            const refUrl = `https://soya-eagle-online.web.app/?ref=${user?.uid || ''}`;
            const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`I scored ${correctCount}/${totalCount} on the ${levelStr} Mock Exam! Pass Probability: ${probability}% 🔥 Can you beat me?\n#ProjectEagle #JLPT\n${refUrl}`)}`;
            openUrl(shareUrl);
        }
        setIsSharing(false);
    };

    // LinkedIn Qualification parameters (Task 177)
    const linkedInUrl = React.useMemo(() => {
        const title = `JLPT ${levelStr} Mock Exam Qualified Certificate`;
        const source = `Project Eagle Online`;
        const base = `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME`;
        return `${base}&name=${encodeURIComponent(title)}&organizationName=${encodeURIComponent(source)}&issueYear=${new Date().getFullYear()}&issueMonth=${new Date().getMonth() + 1}`;
    }, [levelStr]);

    return (
        <div style={{ marginTop: '20px', marginBottom: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
            
            {/* Holographic Printable High-res Certificate (Task 175) */}
            <div 
                ref={certRef}
                style={{
                    background: 'linear-gradient(135deg, #fefeff 0%, #f5f7fa 100%)',
                    borderRadius: '24px',
                    padding: '40px',
                    width: '100%',
                    maxWidth: '460px',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.15)',
                    position: 'relative',
                    overflow: 'hidden',
                    border: '2px solid rgba(212, 175, 55, 0.4)',
                    color: '#2c3e50',
                    textAlign: 'center',
                    fontFamily: 'Georgia, serif'
                }}
                className="certificate-print-card"
            >
                {/* Gold holographic borders */}
                <div style={{ position: 'absolute', top: '12px', left: '12px', right: '12px', bottom: '12px', border: '3px double #d4af37', borderRadius: '14px', pointerEvents: 'none', opacity: 0.85 }}></div>
                <div style={{ position: 'absolute', top: '18px', left: '18px', right: '18px', bottom: '18px', border: '1px solid #d4af37', borderRadius: '10px', pointerEvents: 'none', opacity: 0.5 }}></div>

                {/* Ribbon graphic on top-left corner */}
                <div style={{
                    position: 'absolute', top: '-10px', left: '-50px', width: '150px', height: '40px',
                    background: 'linear-gradient(135deg, #d4af37, #aa7c11)',
                    transform: 'rotate(-45deg)', boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontSize: '0.65rem', fontWeight: 'bold', letterSpacing: '2px'
                }}>
                    PASSED
                </div>

                {/* Header Title */}
                <h3 style={{ margin: '15px 0 6px 0', fontSize: '1.2rem', color: '#1a252f', fontWeight: '950', letterSpacing: '4px', textTransform: 'uppercase', textShadow: '0 1px 1px rgba(0,0,0,0.1)' }}>
                    Official Certificate
                </h3>
                <div style={{ width: '60px', height: '2px', background: '#d4af37', margin: '0 auto 16px' }} />
                
                <p style={{ margin: '0 0 4px 0', fontSize: '0.8rem', color: '#7f8c8d', fontStyle: 'italic' }}>
                    This is proudly awarded to
                </p>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '8px 0', color: '#111', textDecoration: 'underline', fontStyle: 'italic' }}>
                    {user?.displayName || 'Honored Challenger'}
                </h2>
                <p style={{ margin: '0 0 20px 0', fontSize: '0.8rem', color: '#7f8c8d', lineHeight: 1.4 }}>
                    for successfully achieving an outstanding performance on the
                    <br />
                    <b>JLPT {levelStr} Mock Examination</b>
                </p>

                {/* Score badge details */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', margin: '20px 0' }}>
                    <div style={{ padding: '12px 20px', background: 'rgba(255,255,255,0.9)', borderRadius: '12px', border: '1px solid rgba(212,175,55,0.25)', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                        <div style={{ fontSize: '0.65rem', color: '#7f8c8d', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>Score</div>
                        <div style={{ fontSize: '1.8rem', fontWeight: '900', color: '#27ae60', lineHeight: 1.1 }}>
                            {correctCount}<span style={{ fontSize: '0.6em', color: '#95a5a6' }}>/{totalCount}</span>
                        </div>
                    </div>
                    <div style={{ padding: '12px 20px', background: 'rgba(255,255,255,0.9)', borderRadius: '12px', border: '1px solid rgba(212,175,55,0.25)', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                        <div style={{ fontSize: '0.65rem', color: '#7f8c8d', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>Rate</div>
                        <div style={{ fontSize: '1.8rem', fontWeight: '900', color: '#27ae60', lineHeight: 1.1 }}>
                            {passRate}%
                        </div>
                    </div>
                </div>

                {/* Pass Probability Meter */}
                <div style={{ margin: '0 12px 24px 12px', textAlign: 'left' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 'bold', color: '#34495e', marginBottom: '4px' }}>
                        <span>Pass Probability</span>
                        <span>{probability}%</span>
                    </div>
                    <div style={{ width: '100%', height: '14px', background: '#eef2f3', borderRadius: '7px', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.05)' }}>
                        <div style={{ 
                            width: `${probability}%`, height: '100%', 
                            background: 'linear-gradient(90deg, #d4af37, #f1c40f)',
                            boxShadow: '0 0 10px rgba(212,175,55,0.3)'
                        }} />
                    </div>
                </div>

                {/* Holographic Gold Rotating Seal Overlay (Task 176) */}
                <div 
                    className="gold-holo-seal"
                    style={{
                        position: 'absolute', bottom: '30px', left: '35px',
                        width: '72px', height: '72px', borderRadius: '50%',
                        background: 'linear-gradient(135deg, #ffe066 0%, #f5af19 50%, #e65c00 100%)',
                        boxShadow: '0 4px 15px rgba(245,175,25,0.4), inset 0 0 10px #fff',
                        border: '3px double #fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transform: 'rotate(-10deg)', zIndex: 5, overflow: 'hidden',
                        animation: 'holoShine 4s linear infinite alternate'
                    }}
                >
                    <svg width="42" height="42" viewBox="0 0 100 100" fill="#fff" opacity="0.9" style={{ animation: 'spinHolo 15s linear infinite' }}>
                        <path d="M50 10 L80 40 L65 50 L85 80 L50 65 L15 80 L35 50 L20 40 Z" />
                    </svg>
                    <div style={{ position: 'absolute', fontSize: '0.5rem', color: '#fff', fontWeight: 'bold', bottom: '4px', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>
                        VERIFIED
                    </div>
                </div>

                {/* Haruka's Signature Auto-drawing Graphic (Task 180) */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', marginTop: '24px', marginRight: '20px' }}>
                    <div style={{ fontSize: '0.65rem', color: '#7f8c8d', fontStyle: 'italic', marginBottom: '-5px' }}>Official Instructor</div>
                    
                    {/* SVG stroke animated drawing path */}
                    <svg width="110" height="38" viewBox="0 0 110 38" style={{ overflow: 'visible' }}>
                        <path
                            d="M 12 24 C 22 5, 28 32, 32 18 C 38 8, 42 28, 48 20 C 52 14, 58 24, 62 20 C 66 16, 72 26, 80 18 C 88 12, 92 30, 98 22"
                            fill="none"
                            stroke="#111"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeDasharray="250"
                            strokeDashoffset="250"
                            style={{
                                animation: 'drawSign 2.2s ease-in-out forwards 0.8s'
                            }}
                        />
                    </svg>
                    
                    <div style={{ width: '100px', height: '1px', background: '#bdc3c7' }} />
                    <div style={{ fontSize: '0.65rem', color: '#34495e', fontWeight: 'bold', marginTop: '4px', letterSpacing: '1px' }}>
                        HARUKA (ハルカ)
                    </div>
                </div>
            </div>

            {/* Actions Panel */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%', maxWidth: '460px', marginTop: '20px' }}>
                
                {/* Share certificate */}
                <button 
                    onClick={handleShare} 
                    disabled={isSharing}
                    style={{ 
                        padding: '14px', fontSize: '0.95rem', fontWeight: 'bold',
                        background: 'linear-gradient(135deg, #1DA1F2, #1a91da)', 
                        color: '#fff', border: 'none', borderRadius: '16px',
                        cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                        boxShadow: '0 4px 15px rgba(29,161,242,0.3)'
                    }}
                >
                    {isSharing ? '📸 生成中...' : (uiLang === 'en' ? '📸 Share Official Certificate' : '📸 合格証明書をSNSにシェア')}
                </button>

                {/* LinkedIn Qualified Certificate Generator Modal Button (Task 177) */}
                <button 
                    onClick={() => setShowLinkedInModal(true)}
                    style={{ 
                        padding: '14px', fontSize: '0.95rem', fontWeight: 'bold',
                        background: 'linear-gradient(135deg, #0077b5, #006097)', 
                        color: '#fff', border: 'none', borderRadius: '16px',
                        cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                        boxShadow: '0 4px 15px rgba(0,119,181,0.3)'
                    }}
                >
                    💼 LinkedIn 資格セクションに登録する
                </button>

                {/* Print button */}
                <button 
                    onClick={() => window.print()}
                    style={{ 
                        padding: '12px', fontSize: '0.9rem', fontWeight: 'bold',
                        background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
                        color: '#fff', borderRadius: '16px', cursor: 'pointer'
                    }}
                >
                    🖨️ A4高画質で印刷する
                </button>
            </div>

            {/* LinkedIn Mock Modal (Task 177) */}
            <AnimatePresence>
                {showLinkedInModal && (
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                            background: 'rgba(0,0,0,0.8)', zIndex: 10008,
                            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'
                        }}
                    >
                        <motion.div 
                            initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }}
                            style={{
                                background: 'rgba(22, 22, 38, 0.95)', border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '24px', padding: '24px', maxWidth: '400px', width: '100%',
                                color: '#fff', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)'
                            }}
                        >
                            <h3 style={{ margin: '0 0 12px 0', fontSize: '1.2rem', color: '#0077b5', fontWeight: '950' }}>
                                💼 LinkedIn 資格登録支援
                            </h3>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '16px' }}>
                                以下の情報を使って、LinkedInプロフィールに認定証を追加できます：
                            </p>
                            
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem', background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)', marginBottom: '16px' }}>
                                <div><b>資格名:</b> JLPT {levelStr} Mock Exam Qualified</div>
                                <div><b>発行団体:</b> Project Eagle Online</div>
                                <div><b>発行年月:</b> {new Date().getFullYear()}年{new Date().getMonth() + 1}月</div>
                                <div><b>資格ID:</b> PE-{user?.uid?.substring(0, 8).toUpperCase()}</div>
                            </div>

                            <div style={{ display: 'flex', gap: '10px' }}>
                                <button 
                                    onClick={() => openUrl(linkedInUrl)}
                                    style={{ flex: 1, padding: '12px', background: '#0077b5', color: '#fff', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}
                                >
                                    登録ページを開く 🔗
                                </button>
                                <button 
                                    onClick={() => setShowLinkedInModal(false)}
                                    style={{ padding: '12px 18px', background: 'rgba(255,255,255,0.08)', color: '#fff', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}
                                >
                                    キャンセル
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Embedded Drawing Keyframe Animation for Haruka signature & Gold Hologram shine */}
            <style dangerouslySetInnerHTML={{__html: `
                @keyframes drawSign {
                    to { stroke-dashoffset: 0; }
                }
                @keyframes spinHolo {
                    100% { transform: rotate(360deg); }
                }
                @keyframes holoShine {
                    0% { filter: hue-rotate(0deg) saturate(1); }
                    100% { filter: hue-rotate(45deg) saturate(1.5) brightness(1.1); }
                }
                @media print {
                    body * { visibility: hidden; }
                    .certificate-print-card, .certificate-print-card * { visibility: visible; }
                    .certificate-print-card {
                        position: absolute; left: 0; top: 0; width: 100% !important; max-width: 100% !important;
                        box-shadow: none !important; border: none !important; background: #fff !important;
                    }
                }
            `}} />
        </div>
    );
};

export default MockExamCertificate;
