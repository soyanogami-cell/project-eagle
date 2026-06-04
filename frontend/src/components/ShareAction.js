import React, { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import ResultShareCard from './ResultShareCard';

export default function ShareAction({ stats, courseName, displayName, uiLang, user }) {
    const cardRef = useRef(null);
    const [isGenerating, setIsGenerating] = useState(false);

    const handleShare = async () => {
        if (!cardRef.current || isGenerating) return;
        setIsGenerating(true);

        try {
            // Need a slight delay to ensure fonts/layout are ready if just mounted
            await new Promise(r => setTimeout(r, 100));
            
            const canvas = await html2canvas(cardRef.current, {
                scale: 2, // High-res
                backgroundColor: '#0f172a',
                logging: false,
                useCORS: true
            });

            const dataUrl = canvas.toDataURL('image/png');
            
            // Convert dataURL to Blob for sharing
            const response = await fetch(dataUrl);
            const blob = await response.blob();
            const file = new File([blob], 'eagle_result.png', { type: 'image/png' });

            const shareLink = `https://soya-eagle-online.com/?ref=${user?.uid || ''}`;
            const shareText = uiLang === 'en'
                ? `Just got roasted by Project Eagle AI 🦅 Can you beat my score? Try here: ${shareLink} #ProjectEagle #LanguageLearning`
                : `Project Eagle AIで日本語力を測定しました！🦅 あなたも挑戦してみませんか？ 無料で始める 👉 ${shareLink} #ProjectEagle`;

            // Try Web Share API with files (mobile native sharing)
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                await navigator.share({
                    title: 'My Project Eagle Result',
                    text: shareText,
                    files: [file]
                });
            } else {
                // Fallback: Trigger download
                const link = document.createElement('a');
                link.download = `eagle_result_${Date.now()}.png`;
                link.href = dataUrl;
                link.click();
                
                try {
                    await navigator.clipboard.writeText(shareText);
                    alert(uiLang === 'en'
                        ? 'Result image downloaded, and referral link message copied to clipboard! You can paste it directly when sharing.'
                        : '結果画像を保存し、紹介リンク付きメッセージをクリップボードにコピーしました！そのまま貼り付けてシェアしてください！');
                } catch (clipErr) {
                    console.error('Clipboard copy failed:', clipErr);
                    alert(uiLang === 'en' ? 'Image saved! You can now share it.' : '画像を保存しました！Twitterなどでシェアしてください。');
                }
            }
        } catch (error) {
            console.error('Error generating share image:', error);
            alert(uiLang === 'en' ? 'Failed to generate image.' : '画像の生成に失敗しました。');
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div style={{ marginTop: '20px' }}>
            {/* Off-screen container for html2canvas capture */}
            <div style={{ position: 'absolute', left: '-9999px', top: '-9999px', pointerEvents: 'none' }}>
                <ResultShareCard 
                    ref={cardRef} 
                    stats={stats} 
                    courseName={courseName} 
                    displayName={displayName} 
                />
            </div>

            <button 
                onClick={handleShare}
                disabled={isGenerating}
                style={{
                    background: 'linear-gradient(135deg, #1da1f2, #0d8bd9)',
                    color: '#fff',
                    border: 'none',
                    padding: '16px 32px',
                    borderRadius: '20px',
                    fontSize: '1.1rem',
                    fontWeight: '900',
                    cursor: isGenerating ? 'wait' : 'pointer',
                    boxShadow: '0 8px 20px rgba(29, 161, 242, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    margin: '0 auto',
                    opacity: isGenerating ? 0.7 : 1,
                    transition: 'all 0.2s'
                }}
            >
                {isGenerating 
                    ? (uiLang === 'en' ? '📸 Generating...' : '📸 生成中...') 
                    : (uiLang === 'en' ? '📸 Save & Share Result' : '📸 結果を保存＆シェア')}
            </button>
        </div>
    );
}
