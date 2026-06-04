import React, { useEffect, useState, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { playHarukaVoice } from '../utils/audio';
import './HarukaWelcomeModal.css';

const HarukaWelcomeModal = () => {
    const { harukaWelcomeAlert, setHarukaWelcomeAlert } = useContext(AppContext);
    const [step, setStep] = useState(1);
    const [displayedText, setDisplayedText] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const { show, word, level, type } = harukaWelcomeAlert;

    // カテゴリと呼称の決定
    let typeLabel = '学習項目';
    let categoryName = '単語';
    if (type === 'kanji') {
        typeLabel = `漢字 (${level || ''})`;
        categoryName = '漢字';
    } else if (type === 'grammar') {
        typeLabel = `文法 (${level || ''})`;
        categoryName = '文法項目';
    } else if (type === 'jlpt') {
        typeLabel = `JLPT ${level || ''}`;
        categoryName = '単語';
    } else if (type === 'toeic') {
        typeLabel = `TOEIC`;
        categoryName = '単語';
    } else if (type === 'eiken') {
        typeLabel = `英検 ${level || ''}`;
        categoryName = '単語';
    }

    const messagePart1 = `「ちょっと！さっき解説ページで『${word || ''}』を見ていたわね？…ふ、ふん、別に監視してるわけじゃないんだから！ただ、あなたがちゃんと勉強してるかちょっと気になっただけよ。」`;
    const messagePart2 = `「弱点を放置するのは私の部のポリシーに反するの。だから、あなたの【苦手単語帳（Memory）】にこの${categoryName}を自動で追加しておいてあげたわ！さあ、これで言い訳はできないわよ？私と一緒に合格を目指して、全力で頑張りなさいよね！」`;

    useEffect(() => {
        if (show) {
            // モーダル表示時にハルカのボイス/効果音を再生
            playHarukaVoice('tap'); // タップボイスなどを代用
            setStep(1);
            startTyping(messagePart1);
        }
    }, [show, word]);

    const startTyping = (text) => {
        setDisplayedText('');
        setIsTyping(true);
        let index = 0;
        const interval = setInterval(() => {
            setDisplayedText((prev) => prev + text.charAt(index));
            index++;
            if (index >= text.length) {
                clearInterval(interval);
                setIsTyping(false);
            }
        }, 25);
        return () => clearInterval(interval);
    };

    if (!show) return null;

    const handleNext = () => {
        if (isTyping) {
            // タイピング中なら一瞬で全表示
            setIsTyping(false);
            setDisplayedText(step === 1 ? messagePart1 : messagePart2);
            return;
        }

        if (step === 1) {
            playHarukaVoice('levelup'); // デレるタイミングで嬉しいボイス
            setStep(2);
            startTyping(messagePart2);
        } else {
            handleClose();
        }
    };

    const handleClose = () => {
        setHarukaWelcomeAlert({ show: false, word: '', level: '', type: '' });
    };

    // 画像の決定
    const harukaImage = step === 1 ? '/images/haruka_tsundere.png' : '/images/haruka_blushing.png';

    return (
        <div className="haruka-welcome-overlay">
            <div className="haruka-welcome-card">
                {/* プレミアムネオンライト境界線 */}
                <div className="haruka-welcome-neon-border" />

                <div className="haruka-welcome-header">
                    <h2>🦅 ハルカ部長の特別サポート</h2>
                </div>

                <div className="haruka-welcome-body">
                    {/* ハルカ部長のビジュアル演出 */}
                    <div className="haruka-welcome-visual">
                        <img 
                            src={harukaImage} 
                            alt="Haruka Mascot" 
                            className="haruka-welcome-mascot"
                        />
                        <div className="welcome-tag-badge">{typeLabel}</div>
                    </div>

                    {/* セリフの吹き出し */}
                    <div className="haruka-welcome-speech">
                        <p>
                            {displayedText}
                            {isTyping && <span className="welcome-typing-cursor">|</span>}
                        </p>
                    </div>

                    {/* インポートされた対象カード */}
                    <div className="haruka-welcome-target-card">
                        <span className="target-card-icon">📌</span>
                        <div className="target-card-info">
                            <div className="target-card-word">{word}</div>
                            <div className="target-card-status">Memory（苦手単語帳）に自動同期しました！</div>
                        </div>
                    </div>
                </div>

                <div className="haruka-welcome-footer">
                    <button className="haruka-welcome-btn" onClick={handleNext}>
                        {step === 1 ? '次へ 💬' : 'ハルカ部長、ありがとう！ 💖'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HarukaWelcomeModal;
