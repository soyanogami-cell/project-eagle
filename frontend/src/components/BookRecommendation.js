import React, { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import './BookRecommendation.css';

// Added logEvent for analytics (Idea 3)
import { getAnalytics, logEvent } from "firebase/analytics";

const BookRecommendation = ({ equippedCompanion, course, category, scoreRate }) => {
    const { affiliateConfig, totalStudyDays, studyDates, getLocalYMD, userTimeZone, isPremium } = useContext(AppContext);
    
    // Guard if premium (hide affiliate ads)
    if (isPremium) return null;

    // Dynamic character resolution based on equippedCompanion
    const characterName = equippedCompanion === 'shiba' ? '柴犬' 
        : equippedCompanion === 'neko' ? '猫'
        : equippedCompanion === 'baby_eagle' ? 'ヒナワシ'
        : equippedCompanion === 'eagle' ? 'ワシ'
        : 'キャラクター';
        
    const characterEmoji = equippedCompanion === 'shiba' ? '🐶'
        : equippedCompanion === 'neko' ? '🐱'
        : equippedCompanion === 'baby_eagle' ? '🦅'
        : equippedCompanion === 'eagle' ? '🦅'
        : '✨';

    // Guard if config isn't loaded yet
    if (!affiliateConfig) return null;

    const { associateId, disclaimerText, books } = affiliateConfig;
    
    let targetBook = books?.default;
    
    if (course === 'toeic_reading' && category) {
        if (category.startsWith('level_500') || category.startsWith('level_600')) {
            targetBook = books?.toeic_500 || targetBook;
        } else if (category.startsWith('level_700') || category.startsWith('level_800')) {
            targetBook = books?.toeic_700 || targetBook;
        } else if (category.startsWith('level_900')) {
            targetBook = books?.toeic_900 || targetBook;
        }
    }

    // JLPT Level-Specific Book Recommendations
    const jlptBooks = {
        jlpt_n5: books?.jlpt_n5 || {
            title: 'JLPT N5 公式問題集',
            url: 'https://www.amazon.com/JLPT-KOSHIKI-MONDAISHU-N5-LIVRE/dp/4893589407?&linkCode=ll2&tag=soya0d-20&linkId=fddb2f4394ee47a353de686b01d7d467&language=en_US&ref_=as_li_ss_tl',
            message: 'Test your skills with the official JLPT N5 exam! Practice with real test format questions 📖'
        },
        jlpt_n4: books?.jlpt_n4 || {
            title: 'JLPT N4 公式問題集',
            url: 'https://www.amazon.com/Japanese-Lauguage-Proficiency-Examination-Questions/dp/4893588206?&linkCode=ll2&tag=soya0d-20&linkId=fcb1d05653b116e535d6d80d9c4b4b63&language=en_US&ref_=as_li_ss_tl',
            message: 'Ready for the real test? Practice with the official JLPT N4 exam questions! 📖'
        },
        jlpt_n3: books?.jlpt_n3 || {
            title: 'JLPT N3 公式問題集',
            url: 'https://www.amazon.com/Japanese-Language-Proficiency-Official-Examination-Questions/dp/4893589385?&linkCode=ll2&tag=soya0d-20&linkId=5f82c26384b00033c3137b1b4202444e&language=en_US&ref_=as_li_ss_tl',
            message: 'Level up with the official JLPT N3 exam book! Master intermediate grammar & reading 📖'
        },
        jlpt_n2: books?.jlpt_n2 || {
            title: 'JLPT N2 公式問題集',
            url: 'https://www.amazon.com/Japanese-Language-Proficiency-Official-Examination-Questions/dp/4893589377?&linkCode=ll2&tag=soya0d-20&linkId=4783dca60d1ad27fa8f73c3fcc959853&language=en_US&ref_=as_li_ss_tl',
            message: 'Challenge yourself with the official JLPT N2 exam! Advanced grammar & complex reading 📖'
        },
        jlpt_n1: books?.jlpt_n1 || {
            title: 'JLPT N1 公式問題集',
            url: 'https://www.amazon.com/Japanese-Language-Proficiency-Official-Examination-Questions/dp/4893589369?&linkCode=ll2&tag=soya0d-20&linkId=60c7c7e3fcc35d8042d665c2e46d6f66&language=en_US&ref_=as_li_ss_tl',
            message: 'Conquer the ultimate JLPT challenge! The official N1 exam book for top-level mastery 📖'
        },
    };
    
    if (course && jlptBooks[course]) {
        targetBook = jlptBooks[course];
        
        // Score-based dynamic recommendation logic
        if (scoreRate !== undefined) {
            const levels = ['jlpt_n5', 'jlpt_n4', 'jlpt_n3', 'jlpt_n2', 'jlpt_n1'];
            const currentIndex = levels.indexOf(course);
            
            if (scoreRate >= 80 && currentIndex < levels.length - 1) {
                // Recommend next level
                const nextLevelCourse = levels[currentIndex + 1];
                targetBook = {
                    ...jlptBooks[nextLevelCourse],
                    message: `🔥 Amazing score! You're ready to challenge the next level. Get the official ${nextLevelCourse.replace('jlpt_', 'N').toUpperCase()} exam book! 📖`
                };
            } else if (scoreRate < 50) {
                // Emphasize basics
                targetBook = {
                    ...targetBook,
                    message: `💡 Let's solidify your foundation! Review the basics with the official ${course.replace('jlpt_', 'N').toUpperCase()} exam book 📖`
                };
            }
        }
    }

    // Positive Japanese Course Recommendations
    if (course === 'positive_japanese') {
        const posBooks = [
            books?.positive_ikigai || {
                title: 'Ikigai: 日本人の長寿の秘密',
                url: 'https://www.amazon.com/Ikigai-Japanese-Secret-Long-Happy/dp/0143130722?&linkCode=ll2&tag=soya0d-20&linkId=0100ea19ce8779c014462ab67d37e05d&language=en_US&ref_=as_li_ss_tl',
                message: '🌸 ポジティブな生き方の秘訣！日本の「生きがい」哲学を学ぶベストセラー 📖'
            },
            books?.positive_mindfulness || {
                title: 'Japanese for Busy People',
                url: 'https://www.amazon.com/Japanese-Busy-People-Book-Romanized/dp/1568366191?&linkCode=ll2&tag=soya0d-20&linkId=85613ec5e013e8124260fde616d25085&language=en_US&ref_=as_li_ss_tl',
                message: '✨ 忙しい日常でも日本語が身につく！人気のテキストで基礎から実践力をアップしよう 📚'
            }
        ];
        // Rotate based on hour for variety
        targetBook = posBooks[new Date().getHours() % posBooks.length];
    }

    // Kindle device rotation: ~30% chance to show Kindle instead of book
    const kindleAd = {
        title: 'Amazon Kindle Colorsoft 16 GB',
        url: 'https://www.amazon.com/dp/B0CGVSKR1G?th=1&linkCode=ll2&tag=soya0d-20&linkId=deef5b06088592c1b783e2d799198d2e&language=en_US&ref_=as_li_ss_tl',
        message: course && course.startsWith('jlpt')
            ? 'Read Japanese books anywhere with a color display! Kindle Colorsoft — perfect for language learners 📱✨'
            : 'カラーディスプレイでどこでも日本語の本が読める！Kindle Colorsoft で学習を加速しよう 📱✨'
    };
    
    // Audible Affiliate rotation: ~40% chance to show Audible
    const audibleAd = {
        title: 'Audible',
        url: 'https://amzn.to/4tqtQhV',
        message: course && course.startsWith('jlpt')
            ? 'Level up your listening skills! Try Audible free for 30 days and master spoken Japanese during your commute 🎧✨'
            : '通勤中もリスニング力UP！Audible 30日間無料体験でネイティブの音声を浴びよう 🎧✨'
    };

    // Stable random per hour (avoids flicker on re-render)
    // Don't show Kindle/Audible for first-time users (prioritize book recommendations)
    const hourSeed = new Date().getHours() + (new Date().getDate() * 31);
    if (totalStudyDays > 1) {
        const rotationVal = hourSeed % 10;
        if (rotationVal < 3) {
            targetBook = kindleAd;
        } else if (rotationVal < 7) {
            targetBook = audibleAd;
        }
    }

    if (!targetBook) return null;

    let displayMessage = targetBook.message;
    let link = targetBook.url;
    let overrideMilestone = null;

    // Phase 4: Course-Based Milestone Ads
    // Check if there is an active milestone ad for this specific course and day
    if (affiliateConfig.milestones && course && affiliateConfig.milestones[course]) {
        const msData = affiliateConfig.milestones[course][totalStudyDays];
        if (msData && msData.isActive && studyDates && getLocalYMD) {
             const todayStr = getLocalYMD(userTimeZone);
             // Verify they actually studied today (the exact day they hit the milestone)
             if (studyDates.includes(todayStr)) {
                 overrideMilestone = msData;
             }
        }
    }

    if (overrideMilestone) {
        // Complete override of targetBook
        targetBook = {
            title: overrideMilestone.title,
            url: overrideMilestone.url,
            message: overrideMilestone.message ? overrideMilestone.message.replace(/{days}/g, totalStudyDays) : ''
        };
        displayMessage = targetBook.message;
        link = targetBook.url;
    }

    const handleAmazonClick = () => {
        try {
            const analytics = getAnalytics();
            logEvent(analytics, 'affiliate_click', { book: targetBook.title, course, category });
        } catch (e) {
            console.error(e);
        }
    };

    // Urgency: pseudo-random "days left" based on day-of-month (always 1-5)
    const daysLeft = (new Date().getDate() % 5) + 1;
    const isAudible = targetBook.title === 'Audible';
    const isKindle = targetBook.title.includes('Kindle');
    const isEn = course && course.startsWith('jlpt');

    return (
        <div className="book-recommendation-card">
            {/* Companion bubble header */}
            <div className="book-recommendation-bubble">
                <span className="book-recommendation-companion">{characterEmoji}</span>
                <div className="book-recommendation-bubble-text">
                    <span className="book-recommendation-bubble-name">
                        {characterName === '柴犬' ? 'Shiba' : characterName === 'ヒナワシ' ? 'Baby Eagle' : characterName === 'ワシ' ? 'Eagle' : characterName}
                    </span>
                    <span className="book-recommendation-bubble-says">
                        {isEn ? 'I found something for you!' : 'おすすめ見つけたよ！'}
                    </span>
                </div>
                <span className="book-recommendation-pr-badge">PR</span>
            </div>

            {/* Urgency badge */}
            {isAudible && (
                <div className="book-recommendation-urgency">
                    🔥 {isEn ? `Limited offer — ends in ${daysLeft} day${daysLeft > 1 ? 's' : ''}` : `期間限定 — 残り${daysLeft}日`}
                </div>
            )}
            
            <p className="book-recommendation-desc">
                {displayMessage}
            </p>

            {/* Benefit chips for Audible */}
            {isAudible && (
                <div className="book-recommendation-benefits">
                    <span className="book-recommendation-benefit-chip">{isEn ? '✅ Cancel anytime' : '✅ いつでも解約可'}</span>
                    <span className="book-recommendation-benefit-chip">{isEn ? '🎧 12万冊+' : '🎧 12万冊以上'}</span>
                    <span className="book-recommendation-benefit-chip">{isEn ? '💰 ¥0 for 30 days' : '💰 30日間 ¥0'}</span>
                </div>
            )}

            {/* Star rating for social proof */}
            <div className="book-recommendation-stars">
                {'★★★★★'}
                <span className="book-recommendation-stars-text">Amazon Best Seller</span>
            </div>
            
            <a 
                href={link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-base book-recommendation-btn"
                onClick={handleAmazonClick}
                style={{
                    backgroundColor: '#FF9900',
                    color: '#111',
                    fontWeight: 'bold',
                    boxShadow: '0 4px 15px rgba(255, 153, 0, 0.4)',
                    border: 'none',
                    marginTop: '10px',
                    padding: '14px 20px',
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    fontSize: '1.05rem',
                    transition: 'all 0.2s ease'
                }}
            >
                {isAudible
                    ? (isEn ? '🎁 Start FREE 30-Day Trial Now →' : '🎁 今すぐ30日間無料で試す →')
                    : isKindle
                        ? (isEn ? "Check Price on Amazon 📱" : "Amazonで価格をチェック 📱")
                        : (isEn ? `Check Details on Amazon 🛒` : `Amazonで詳細・レビューを見る 🛒`)
                }
            </a>
            
            <p className="book-recommendation-disclaimer">
                {isEn
                    ? 'Project Eagle is a participant in the Amazon Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by linking to Amazon.com.'
                    : disclaimerText}
            </p>
        </div>
    );
};

export default BookRecommendation;
