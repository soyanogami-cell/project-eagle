import React, { useEffect, useState, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { playHarukaVoice } from '../utils/audio';
import './HarukaPresentModal.css';

const HarukaPresentModal = () => {
    const { harukaPresent, setHarukaPresent } = useContext(AppContext);
    const [displayedText, setDisplayedText] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    useEffect(() => {
        if (harukaPresent.show) {
            // Play corresponding sound effects / fanfare
            if (harukaPresent.type === 'promotion') {
                playHarukaVoice('promotion');
            } else {
                playHarukaVoice('levelup');
            }

            const message = harukaPresent.type === 'promotion'
                ? `「私の役職が【${harukaPresent.roleName}】に昇進したわ！…べ、別にあなたのおかげなんて思ってないんだから！ほら、差し入れあげるわ！」`
                : `「ふん、これは親密度レベルアップのお祝いよ！特別に私の差し入れをあげるわ…ほら、有り難く受け取りなさいよね！」`;

            setDisplayedText('');
            setIsTyping(true);
            let index = 0;
            const interval = setInterval(() => {
                setDisplayedText((prev) => prev + message.charAt(index));
                index++;
                if (index >= message.length) {
                    clearInterval(interval);
                    setIsTyping(false);
                }
            }, 30);

            return () => clearInterval(interval);
        }
    }, [harukaPresent.show, harukaPresent.type, harukaPresent.roleName]);

    if (!harukaPresent.show) return null;

    const handleClose = () => {
        setHarukaPresent({ show: false, type: 'levelup', rewardCoins: 0, roleName: '' });
    };

    return (
        <div className="haruka-present-overlay">
            <div className="haruka-present-card">
                {/* Premium Neon Glass Border */}
                <div className="haruka-present-neon-border" />

                <div className="haruka-present-header">
                    <h2>🎁 HARUKA FROM HR 差し入れ</h2>
                </div>

                <div className="haruka-present-body">
                    {/* Bounding Mascot & Present Box */}
                    <div className="haruka-present-visual">
                        <img 
                            src="/images/haruka_blushing.png" 
                            alt="Haruka Present" 
                            className="haruka-present-mascot"
                        />
                        <div className="present-box-bounce">🎁</div>
                    </div>

                    <div className="haruka-present-speech">
                        <p>
                            {displayedText}
                            {isTyping && <span className="present-typing-cursor">|</span>}
                        </p>
                    </div>

                    {/* Coins reward badge */}
                    <div className="haruka-present-reward-badge">
                        <span className="reward-glow">💰 +{harukaPresent.rewardCoins} G</span>
                    </div>
                </div>

                <div className="haruka-present-footer">
                    <button className="haruka-present-btn" onClick={handleClose}>
                        受け取る 💖
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HarukaPresentModal;
