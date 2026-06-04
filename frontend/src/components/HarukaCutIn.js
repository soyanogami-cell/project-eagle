import React, { useEffect, useState, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { playHarukaVoice } from '../utils/audio';
import './HarukaCutIn.css';

const HarukaCutIn = () => {
    const { harukaCutIn, setHarukaCutIn } = useContext(AppContext);
    const [displayedText, setDisplayedText] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    useEffect(() => {
        if (harukaCutIn.show) {
            // Auto play corresponding voice
            if (harukaCutIn.type === 'mastery') {
                playHarukaVoice('levelup'); // Use levelup sound for major victory
            } else {
                // 自動フォールバック（1または2を自動ランダム選択）を使用して正解ボイス再生
                playHarukaVoice('correct', 3);
            }

            // Typing effect (30ms per char)
            const fullText = harukaCutIn.type === 'mastery'
                ? `「コ、カテゴリ全問制覇…！？信じられないわ…あなたって本当に凄いのね…ほら、お祝いよ！」`
                : `「ちょっと！5連続正答だなんて…な、中々やるじゃない！見直したわよ！」`;

            setDisplayedText('');
            setIsTyping(true);
            let index = 0;
            const interval = setInterval(() => {
                setDisplayedText((prev) => prev + fullText.charAt(index));
                index++;
                if (index >= fullText.length) {
                    clearInterval(interval);
                    setIsTyping(false);
                }
            }, 30);

            // Auto dismiss after 3.8s
            const timer = setTimeout(() => {
                setHarukaCutIn({ show: false, type: 'combo', text: '' });
            }, 3800);

            return () => {
                clearInterval(interval);
                clearTimeout(timer);
            };
        }
    }, [harukaCutIn.show, harukaCutIn.type, setHarukaCutIn]);

    if (!harukaCutIn.show) return null;

    const avatarSrc = harukaCutIn.type === 'mastery'
        ? '/images/haruka_blushing.png'
        : '/images/haruka_happy.png';

    return (
        <div className="haruka-cutin-overlay" onClick={() => setHarukaCutIn({ show: false, type: 'combo', text: '' })}>
            {/* Background neon rotation */}
            <div className="haruka-cutin-bg-flash" />

            <div className="haruka-cutin-container">
                {/* Neon flash main text */}
                <div className="haruka-cutin-glow-text">
                    {harukaCutIn.text}
                </div>

                {/* Sliding mascot character */}
                <div className="haruka-cutin-character-wrapper">
                    <img 
                        src={avatarSrc} 
                        alt="Haruka CutIn" 
                        className="haruka-cutin-character"
                    />
                </div>

                {/* Glassmorphism Speech board */}
                <div className="haruka-cutin-bubble-board">
                    <div className="haruka-cutin-bubble-header">
                        <span className="haruka-cutin-name">HARUKA</span>
                        <span className="haruka-cutin-title">HR DEPT / TOKYO</span>
                    </div>
                    <div className="haruka-cutin-bubble-body">
                        {displayedText}
                        {isTyping && <span className="haruka-typing-cursor">|</span>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HarukaCutIn;
