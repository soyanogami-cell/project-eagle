import React, { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import HarukaResultShareCard, { getHarukaReaction } from './HarukaResultShareCard';
import { playHarukaVoice } from '../utils/audio';

export default function HarukaShareAction({ stats, courseName, displayName, harukaRole, harukaAffectionLevel = 1, uiLang, user }) {
    const cardRef = useRef(null);
    const [isGenerating, setIsGenerating] = useState(false);

    const reaction = getHarukaReaction(stats.accuracy, harukaAffectionLevel);
    const isDere = harukaAffectionLevel >= 3;

    const handleShare = async () => {
        if (!cardRef.current || isGenerating) return;
        setIsGenerating(true);

        try {
            // Slight delay for font/layout readiness
            await new Promise(r => setTimeout(r, 120));
            
            const canvas = await html2canvas(cardRef.current, {
                scale: 2, // High resolution crisp image
                backgroundColor: '#090d16',
                logging: false,
                useCORS: true
            });

            const dataUrl = canvas.toDataURL('image/png');
            
            // Convert dataURL to Blob for sharing
            const response = await fetch(dataUrl);
            const blob = await response.blob();
            const file = new File([blob], 'eagle_haruka_result.png', { type: 'image/png' });

            const shareLink = `https://soya-eagle-online.com/?ref=${user?.uid || ''}`;
            
            // Core viral text formulation
            const speakText = reaction.quote;
            const affectionIcon = isDere ? '💖デレデレ期' : 'ツンツン期';
            const stampLabel = reaction.stamp.text;
            const streakVal = stats.streak || 0;

            let tweetText = '';
            if (uiLang === 'en') {
                tweetText = isDere
                    ? `AI Haruka (Affection Max 💖): "${speakText}"\n\n🎯 Score: ${stats.accuracy}% | Seal: [${stampLabel}]${streakVal > 0 ? ` | 🔥 Streak: ${streakVal} days` : ''}\nI just unlocked Haruka's special blushing mode on Project Eagle! Can you melt her heart too? 👉 ${shareLink} #ProjectEagle #JLPT #Tsundere`
                    : `AI Haruka (Trainer): "${speakText}"\n\n🎯 Accuracy: ${stats.accuracy}% | Seal: [${stampLabel}]${streakVal > 0 ? ` | 🔥 Streak: ${streakVal} days` : ''}\nGot assessed by Haruka on Project Eagle! Try here: ${shareLink} #ProjectEagle #JLPT`;
            } else {
                tweetText = isDere
                    ? `親密度MAXでデレたハルカ部長に結果を報告した！\nハルカ「${speakText}」\n\n🎯 正答率: ${stats.accuracy}% | 判定印: 【${stampLabel}】${streakVal > 0 ? ` | 🔥 継続: ${streakVal}日` : ''}\nハルカの激レア「デレ期リザルト」をアンロックしたよ！/// 👉 ${shareLink} #ProjectEagle #JLPT #ツンデレAI #デレ期`
                    : `ツンデレAIハルカ部長に結果を報告した！\nハルカ「${speakText}」\n\n🎯 正答率: ${stats.accuracy}% | 判定印: 【${stampLabel}】${streakVal > 0 ? ` | 🔥 継続: ${streakVal}日` : ''}\nハルカ部長から直筆スタンプをもらいました！あなたもしごかれてみる？ 👉 ${shareLink} #ProjectEagle #JLPT #ツンデレAI`;
            }

            // 1. Try Mobile/Native Web Share API with files
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                await navigator.share({
                    title: 'My Project Eagle Haruka Verdict',
                    text: tweetText,
                    files: [file]
                });
            } else {
                // 2. Fallback: Trigger direct image download
                const link = document.createElement('a');
                link.download = `eagle_haruka_result_${Date.now()}.png`;
                link.href = dataUrl;
                link.click();
                
                try {
                    await navigator.clipboard.writeText(tweetText);
                    alert(uiLang === 'en'
                        ? 'Verdict card downloaded! Custom tweet text copied to clipboard! Paste it directly on X / Twitter to share!'
                        : 'ハルカ部長の評価カード画像を保存し、ポスト用のツンデレ紹介文をコピーしました！そのまま貼り付けてX（Twitter）等でシェアしてください！');
                } catch (clipErr) {
                    console.error('Clipboard copy failed:', clipErr);
                    alert(uiLang === 'en' 
                        ? 'Verdict card saved! Post it and share your victory!' 
                        : '画像を保存しました！Twitterなどでハルカのセリフと一緒にシェアしてね！');
                }
            }

            // 3. Proactively open X (Twitter) Web intent with pre-filled text for maximum UX
            const twitterIntentUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
            window.open(twitterIntentUrl, '_blank');

        } catch (error) {
            console.error('Error generating share image:', error);
            alert(uiLang === 'en' ? 'Failed to generate image.' : '画像の生成に失敗しました。');
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div style={{ marginTop: '20px', width: '100%' }}>
            {/* Off-screen capture target container */}
            <div style={{ position: 'absolute', left: '-9999px', top: '-9999px', pointerEvents: 'none' }}>
                <HarukaResultShareCard 
                    ref={cardRef} 
                    stats={stats} 
                    courseName={courseName} 
                    displayName={displayName}
                    harukaRole={harukaRole}
                    harukaAffectionLevel={harukaAffectionLevel}
                    freezeAnimation={isGenerating}
                />
            </div>

            {/* Mascot Voice Playback Panel */}
            <div style={{
                background: 'rgba(26, 35, 51, 0.45)',
                border: '1.5px solid rgba(255, 255, 255, 0.06)',
                borderRadius: '20px',
                padding: '12px 18px',
                marginBottom: '15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
                textAlign: 'left'
            }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ margin: 0, fontSize: '0.72rem', fontWeight: '800', color: reaction.accentColor, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        🗣️ {uiLang === 'en' ? "Haruka's Verdict Voice" : "ハルカ部長の判定評価ボイス"}
                    </p>
                    <p style={{ margin: '3px 0 0 0', fontSize: '0.85rem', fontWeight: '800', color: '#f8fafc', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        "{reaction.quote}"
                    </p>
                </div>
                <button
                    onClick={() => {
                        const correctCount = stats.accuracy;
                        if (correctCount >= 95) {
                            playHarukaVoice('levelup', harukaAffectionLevel);
                        } else if (correctCount >= 80) {
                            playHarukaVoice('correct', harukaAffectionLevel, 1);
                        } else if (correctCount >= 60) {
                            playHarukaVoice('correct', harukaAffectionLevel, 2);
                        } else if (correctCount >= 40) {
                            playHarukaVoice('incorrect', harukaAffectionLevel, 1);
                        } else {
                            playHarukaVoice('incorrect', harukaAffectionLevel, 2);
                        }
                    }}
                    className="btn-scale"
                    style={{
                        background: 'rgba(255,255,255,0.08)',
                        border: '1px solid rgba(255,255,255,0.15)',
                        borderRadius: '12px',
                        padding: '8px 16px',
                        color: '#fff',
                        fontSize: '0.8rem',
                        fontWeight: '900',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        transition: 'all 0.2s',
                        whiteSpace: 'nowrap'
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}
                >
                    🔊 {uiLang === 'en' ? 'Replay' : 'ボイス再生'}
                </button>
            </div>

            {/* Glowing Action Button with custom Dere theme if applicable */}
            <button 
                onClick={handleShare}
                disabled={isGenerating}
                style={{
                    background: isDere 
                        ? 'linear-gradient(135deg, #ff007f, #ff758c, #ffd700)' 
                        : 'linear-gradient(135deg, #ff007f, #ff4fac, #00f2fe)',
                    backgroundSize: '200% 200%',
                    animation: 'harukaShimmer 4s ease infinite',
                    color: '#fff',
                    border: 'none',
                    padding: '16px 32px',
                    borderRadius: '24px',
                    fontSize: '1.15rem',
                    fontWeight: '900',
                    cursor: isGenerating ? 'wait' : 'pointer',
                    boxShadow: isDere 
                        ? '0 8px 30px rgba(255, 0, 127, 0.5), 0 0 15px rgba(255, 215, 0, 0.3)' 
                        : '0 8px 30px rgba(255, 0, 127, 0.4), 0 0 15px rgba(0, 242, 254, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '12px',
                    margin: '0 auto',
                    width: '100%',
                    maxWidth: '450px',
                    opacity: isGenerating ? 0.75 : 1,
                    transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
                    transform: isGenerating ? 'scale(0.98)' : 'scale(1)',
                    letterSpacing: '0.5px'
                }}
                onMouseEnter={(e) => {
                    if (!isGenerating) {
                        e.currentTarget.style.transform = 'translateY(-3px) scale(1.03)';
                        e.currentTarget.style.boxShadow = isDere 
                            ? '0 12px 35px rgba(255, 0, 127, 0.6), 0 0 25px rgba(255, 215, 0, 0.5)'
                            : '0 12px 35px rgba(255, 0, 127, 0.5), 0 0 25px rgba(0, 242, 254, 0.4)';
                    }
                }}
                onMouseLeave={(e) => {
                    if (!isGenerating) {
                        e.currentTarget.style.transform = 'translateY(0) scale(1)';
                        e.currentTarget.style.boxShadow = isDere
                            ? '0 8px 30px rgba(255, 0, 127, 0.5), 0 0 15px rgba(255, 215, 0, 0.3)'
                            : '0 8px 30px rgba(255, 0, 127, 0.4), 0 0 15px rgba(0, 242, 254, 0.2)';
                    }
                }}
            >
                {/* CSS Keyframes injected dynamically */}
                <style>{`
                    @keyframes harukaShimmer {
                        0% { background-position: 0% 50%; }
                        50% { background-position: 100% 50%; }
                        100% { background-position: 0% 50%; }
                    }
                `}</style>
                {isGenerating 
                    ? (uiLang === 'en' ? '📸 Connecting with Haruka...' : '📸 ハルカが画像を作成中...') 
                    : isDere 
                        ? (uiLang === 'en' ? '💖 Report Result to Haruka' : '💖 ハルカ部長に結果を報告する///')
                        : (uiLang === 'en' ? '💬 Report Result to Haruka' : '💬 ハルカ部長に結果を報告する')}
            </button>
            
            <p style={{
                textAlign: 'center',
                color: 'var(--text-muted, #64748b)',
                fontSize: '0.78rem',
                fontWeight: '700',
                marginTop: '10px',
                letterSpacing: '0.5px'
            }}>
                {uiLang === 'en' 
                    ? '⚡ Generates high-res image and opens X / Twitter sharing window!' 
                    : '⚡ 高解像度リザルトカードを自動生成してX（Twitter）の投稿画面を開きます！'}
            </p>
        </div>
    );
}
