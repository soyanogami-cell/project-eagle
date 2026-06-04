import { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { AVATAR_DB } from '../services/shopService';
import { openUrl } from '../utils/openUrl';

export default function useShare() {
    const { totalStudyDays, course, avatarId } = useContext(AppContext);

    const getShareContent = () => {
        const days = totalStudyDays || 0;
        
        let jaText = '';
        let enText = '';
        let targetLanguage = 'en';
        let tagsArray = ['ProjectEagle', '語学学習'];

        const currentAvatar = AVATAR_DB.find(a => a.id === avatarId) || AVATAR_DB[0];
        const avatarEmoji = currentAvatar.emoji;

        if (course === 'toeic_reading') {
            jaText = `🎉 TOEIC のスコアアップ特訓を完了！全体での学習が【累計${days}日】に到達しました！${avatarEmoji}✨`;
            enText = `🇺🇸 Completed TOEIC training! I've reached a ${days}-day streak on Soya Project Eagle🦅! ${avatarEmoji}✨`;
            targetLanguage = 'en';
            tagsArray = ['ProjectEagle', 'TOEIC', '英語学習'];
        } else if (course === 'english_conversation') {
            jaText = `🎉 実践・英会話フレーズの練習を完了！全体での学習が【累計${days}日】に到達しました！${avatarEmoji}✨`;
            enText = `🇺🇸 Completed English conversation practice! I've reached a ${days}-day streak on Soya Project Eagle🦅! ${avatarEmoji}✨`;
            targetLanguage = 'en';
            tagsArray = ['ProjectEagle', '英会話', '英語学習'];
        } else if (course && course.startsWith('jlpt')) {
            const level = course.split('_')[1] ? course.split('_')[1].toUpperCase() : 'JLPT';
            jaText = `🇯🇵 ${level} の日本語トレーニングを完了！全体での学習が【累計${days}日】に到達しました！${avatarEmoji}✨`;
            enText = `🎉 Completed ${level} Japanese training! I've reached a ${days}-day streak on Soya Project Eagle🦅! ${avatarEmoji}✨`;
            targetLanguage = 'ja';
            tagsArray = ['ProjectEagle', 'JLPT', 'JapaneseLearning'];
        } else {
            jaText = `🎉 Soya Project Eagle🦅 で【累計${days}日】の学習を達成しました！${avatarEmoji}✨`;
            enText = `🇺🇸 I've reached a ${days}-day study streak on Soya Project Eagle🦅! ${avatarEmoji}✨`;
            targetLanguage = 'en';
            tagsArray = ['ProjectEagle', '語学学習'];
        }

        const baseText = targetLanguage === 'en' ? `${jaText}\n${enText}` : `${enText}\n${jaText}`;
        const hashtagsTwitter = tagsArray.join(',');
        const hashtagsNative = tagsArray.map(t => `#${t}`).join(' ');

        return { baseText, hashtagsTwitter, hashtagsNative };
    };

    const handleNativeShare = async (url = 'https://soya-eagle-online.com/') => {
        const { baseText, hashtagsNative } = getShareContent();
        const fullText = `${baseText}\n\n${hashtagsNative}`;

        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Project Eagle Milestone',
                    text: fullText,
                    url: url
                });
            } catch (error) {
                console.log('Error sharing natively:', error);
            }
        } else {
            handleTwitterShare(url); // Fallback to Twitter if native share is not supported
        }
    };

    const handleTwitterShare = (url = 'https://soya-eagle-online.com/') => {
        const { baseText, hashtagsTwitter } = getShareContent();
        const textStr = encodeURIComponent(baseText);
        const shareUrl = `https://twitter.com/intent/tweet?text=${textStr}&hashtags=${hashtagsTwitter}&url=${encodeURIComponent(url)}`;
        openUrl(shareUrl);
    };

    const handleLinkedInShare = (url = 'https://soya-eagle-online.com/') => {
        // LinkedIn does not support pre-filling text; it extracts from the URL's Open Graph tags.
        const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
        openUrl(shareUrl);
    };

    return { handleNativeShare, handleTwitterShare, handleLinkedInShare };
}
