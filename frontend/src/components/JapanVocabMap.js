import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';

// Japan regional vocabulary checkpoints (8 cities)
const MAP_CHECKPOINTS = [
  {
    id: 'travel_sapporo',
    city: 'Sapporo (札幌)',
    emoji: '❄️',
    badgeName: 'Hokkaido Ice Badge',
    badgeColor: '#00E5FF',
    x: 82, y: 15, // SVG coordinates
    question: 'Sapporo is famous for its winter festival. What is the Japanese word for "Snow" (N5)?',
    options: ['あめ (Rain)', 'ゆき (Snow)', 'かぜ (Wind)'],
    correctIndex: 1,
    explanation: 'The N5 word for "Snow" is ゆき (Yuki). あめ is rain, and かぜ is wind.'
  },
  {
    id: 'travel_sendai',
    city: 'Sendai (仙台)',
    emoji: '🌾',
    badgeName: 'Tohoku Rice Badge',
    badgeColor: '#1DD1A1',
    x: 75, y: 35,
    question: 'Sendai is surrounded by beautiful nature. What N5 word means "Mountain"?',
    options: ['やま (Mountain)', 'かわ (River)', 'うみ (Sea)'],
    correctIndex: 0,
    explanation: 'The N5 word for "Mountain" is やま (Yama). かわ is river, and うみ is sea.'
  },
  {
    id: 'travel_tokyo',
    city: 'Tokyo (東京)',
    emoji: '🗼',
    badgeName: 'Edo Subway Badge',
    badgeColor: '#FF007A',
    x: 68, y: 52,
    question: 'Tokyo has the busiest transit network. What N5 word means "Train"?',
    options: ['じてんしゃ (Bicycle)', 'でんしゃ (Train)', 'くるま (Car)'],
    correctIndex: 1,
    explanation: 'The N5 word for "Train" is でんしゃ (Densha). じてんしゃ is bicycle, and くるま is car.'
  },
  {
    id: 'travel_kyoto',
    city: 'Kyoto (京都)',
    emoji: '⛩️',
    badgeName: 'Kyoto Temple Badge',
    badgeColor: '#FFA502',
    x: 48, y: 60,
    question: 'Kyoto is known for historic shrines. What N5 word means "Temple"?',
    options: ['おてら (Temple)', 'じんじゃ (Shrine)', 'いえ (House)'],
    correctIndex: 0,
    explanation: 'おてら (Otera) is the N5 word for Buddhist temple. じんじゃ is a Shinto shrine.'
  },
  {
    id: 'travel_osaka',
    city: 'Osaka (大阪)',
    emoji: '🐙',
    badgeName: 'Naniwa Takoyaki Badge',
    badgeColor: '#FF6B81',
    x: 43, y: 65,
    question: 'Osaka is famous for delicious food and friendly people. What N5 adjective means "Lively"?',
    options: ['しずか (Quiet)', 'にぎやか (Lively)', 'きれい (Beautiful)'],
    correctIndex: 1,
    explanation: 'にぎやか (Nigiyaka) means lively or bustling, reflecting Osaka’s vibrant street culture.'
  },
  {
    id: 'travel_hiroshima',
    city: 'Hiroshima (広島)',
    emoji: '🕊️',
    badgeName: 'Peace Torii Badge',
    badgeColor: '#FF7F50',
    x: 30, y: 68,
    question: 'Hiroshima stands beside the quiet Seto Inland Sea. What N5 word means "Sea/Ocean"?',
    options: ['かわ (River)', 'いけ (Pond)', 'うみ (Sea/Ocean)'],
    correctIndex: 2,
    explanation: 'うみ (Umi) means sea or ocean. かわ is river, and いけ is pond.'
  },
  {
    id: 'travel_fukuoka',
    city: 'Fukuoka (福岡)',
    emoji: '🍜',
    badgeName: 'Hakata Ramen Badge',
    badgeColor: '#FF6B6B',
    x: 18, y: 72,
    question: 'Fukuoka is the home of Hakata Ramen stalls. What N5 word means "Delicious"?',
    options: ['おいしい (Delicious)', 'まずい (Taste bad)', 'あまい (Sweet)'],
    correctIndex: 0,
    explanation: 'おいしい (Oishii) is the N5 word for delicious. まずい is bad-tasting, and あまい is sweet.'
  },
  {
    id: 'travel_okinawa',
    city: 'Okinawa (沖縄)',
    emoji: '🌺',
    badgeName: 'Ryukyu Coral Badge',
    badgeColor: '#3700B3',
    x: 10, y: 90,
    question: 'Okinawa is a hot southern tropical island paradise. What N5 adjective means "Hot"?',
    options: ['さむい (Cold)', 'あつい (Hot)', 'すずしい (Cool)'],
    correctIndex: 1,
    explanation: 'あつい (Atsui) means hot (temperature/weather). さむい is cold, and すずしい is cool.'
  }
];

// Japan regional vocabulary checkpoints N4 (8 cities)
const MAP_CHECKPOINTS_N4 = [
  {
    id: 'travel_n4_sapporo',
    city: 'Sapporo (札幌)',
    emoji: '❄️',
    badgeName: 'Hokkaido Season Badge N4',
    badgeColor: '#00E5FF',
    x: 82, y: 15,
    question: 'Many tourists gather in Sapporo in winter. What is the N4 Japanese word for "Season"?',
    options: ['じかん (時間)', 'きせつ (季節)', 'せかい (世界)'],
    correctIndex: 1,
    explanation: 'The N4 word for "Season" is きせつ (季節 - Kisetsu). じかん is time, and せかい is world.'
  },
  {
    id: 'travel_n4_sendai',
    city: 'Sendai (仙台)',
    emoji: '🌾',
    badgeName: 'Tohoku Agriculture Badge N4',
    badgeColor: '#1DD1A1',
    x: 75, y: 35,
    question: 'Sendai produces high-quality rice. What is the N4 Japanese word for "Agriculture"?',
    options: ['こうぎょう (工業)', 'しょうぎょう (商業)', 'のうぎょう (農業)'],
    correctIndex: 2,
    explanation: 'The N4 word for "Agriculture" is のうぎょう (農業 - Nougyou). こうぎょう is manufacturing industry, and しょうぎょう is commerce.'
  },
  {
    id: 'travel_n4_tokyo',
    city: 'Tokyo (東京)',
    emoji: '🗼',
    badgeName: 'Edo Schedule Badge N4',
    badgeColor: '#FF007A',
    x: 68, y: 52,
    question: 'In Tokyo, aligning schedules with trains is crucial. What N4 word means "Convenience / Schedule circumstances"?',
    options: ['ちゅうしゃじょう (駐車場)', 'つごう (都合)', 'へいわ (平和)'],
    correctIndex: 1,
    explanation: 'The N4 word for convenience or schedule circumstances is つごう (都合 - Tsugou). ちゅうしゃじょう is parking lot, and へいわ is peace.'
  },
  {
    id: 'travel_n4_kyoto',
    city: 'Kyoto (京都)',
    emoji: '⛩️',
    badgeName: 'Kyoto History Badge N4',
    badgeColor: '#FFA502',
    x: 48, y: 60,
    question: 'Kyoto is famed for Buddhist temples with deep history. What is the N4 Japanese word for "History"?',
    options: ['ちり (地理)', 'れきし (歴史)', 'ぶんか (文化)'],
    correctIndex: 1,
    explanation: 'The N4 word for "History" is れきし (歴史 - Rekishi). ちり is geography, and ぶんか is culture.'
  },
  {
    id: 'travel_n4_osaka',
    city: 'Osaka (大阪)',
    emoji: '🐙',
    badgeName: 'Naniwa Comedy Badge N4',
    badgeColor: '#FF6B81',
    x: 43, y: 65,
    question: 'Osaka is known for humor and comedy. What is the N4 Japanese verb meaning "To laugh"?',
    options: ['おこる (怒る)', 'なく (泣く)', 'わらう (笑う)'],
    correctIndex: 2,
    explanation: 'The N4 verb meaning "To laugh" is わらう (笑う - Warau). おこる is to get angry, and なく is to cry.'
  },
  {
    id: 'travel_n4_hiroshima',
    city: 'Hiroshima (広島)',
    emoji: '🕊️',
    badgeName: 'Peace Torii Badge N4',
    badgeColor: '#FF7F50',
    x: 30, y: 68,
    question: 'Hiroshima is globally known as a city that prays for peace. What is the N4 Japanese word for "Peace"?',
    options: ['へいわ (平和)', 'せいかつ (生活)', 'あんぜん (安全)'],
    correctIndex: 0,
    explanation: 'The N4 word for "Peace" is へいわ (平和 - Heiwa). せいかつ is daily life, and あんぜん is safety.'
  },
  {
    id: 'travel_n4_fukuoka',
    city: 'Fukuoka (福岡)',
    emoji: '🍜',
    badgeName: 'Hakata Taste Badge N4',
    badgeColor: '#FF6B6B',
    x: 18, y: 72,
    question: 'Hakata Ramen is famous for its delicious soup. What N4 word means "Taste / Flavor"?',
    options: ['におい (臭い)', 'あじ (味)', 'かたち (形)'],
    correctIndex: 1,
    explanation: 'The N4 word for "Taste/Flavor" is あじ (味 - Aji). におい is smell, and かたち is shape.'
  },
  {
    id: 'travel_n4_okinawa',
    city: 'Okinawa (沖縄)',
    emoji: '🌺',
    badgeName: 'Ryukyu Coral Badge N4',
    badgeColor: '#3700B3',
    x: 10, y: 90,
    question: 'Okinawa features beautiful sandy shores. What is the N4 Japanese word for "Coast / Seashore"?',
    options: ['みなと (港)', 'みずうみ (湖)', 'かいがん (海岸)'],
    correctIndex: 2,
    explanation: 'The N4 word for "Coast" or "Seashore" is かいがん (海岸 - Kaigan). みなと is port, and みずうみ is lake.'
  }
];

// Japan regional vocabulary checkpoints N3 (8 cities)
const MAP_CHECKPOINTS_N3 = [
  {
    id: 'travel_n3_sapporo',
    city: 'Sapporo (札幌)',
    emoji: '❄️',
    badgeName: 'Hokkaido Environment Badge N3',
    badgeColor: '#00E5FF',
    x: 82, y: 15,
    question: 'What is the N3 Japanese word for "Environment"? (e.g. protecting nature)',
    options: ['かんきょう (環境)', 'けいけん (経験)', 'じゅんび (準備)'],
    correctIndex: 0,
    explanation: 'The N3 word for "Environment" is かんきょう (環境). けいけん is experience, and じゅんび is preparation.'
  },
  {
    id: 'travel_n3_sendai',
    city: 'Sendai (仙台)',
    emoji: '🌾',
    badgeName: 'Tohoku Experience Badge N3',
    badgeColor: '#1DD1A1',
    x: 75, y: 35,
    question: 'Sendai offers many great seasonal adventures. What is the N3 Japanese word for "Experience"? (e.g. learning from doing)',
    options: ['そうだん (相談)', 'じゅんび (準備)', 'けいけん (経験)'],
    correctIndex: 2,
    explanation: 'The N3 word for "Experience" is けいけん (経験). そうだん is consultation, and じゅんび is preparation.'
  },
  {
    id: 'travel_n3_tokyo',
    city: 'Tokyo (東京)',
    emoji: '🗼',
    badgeName: 'Edo Preparation Badge N3',
    badgeColor: '#FF007A',
    x: 68, y: 52,
    question: 'When navigating Tokyo, you must get ready in advance. What N3 word means "Preparation"? (e.g. setting up a meeting)',
    options: ['れんしゅう (練習)', 'じゅんび (準備)', 'そうじ (掃除)'],
    correctIndex: 1,
    explanation: 'The N3 word for "Preparation" is じゅんび (準備). れんしゅう is practice, and そうじ is cleaning (N5).'
  },
  {
    id: 'travel_n3_kyoto',
    city: 'Kyoto (京都)',
    emoji: '⛩️',
    badgeName: 'Kyoto Tradition Badge N3',
    badgeColor: '#FFA502',
    x: 48, y: 60,
    question: 'Kyoto preserves many historic styles. What is the N3 Japanese word for "Traditional"? (e.g. traditional culture)',
    options: ['きんだいてき (近代的な)', 'でんとうてき (伝統的な)', 'げんだいてき (現代的な)'],
    correctIndex: 1,
    explanation: 'The N3 word for "Traditional" is でんとうてき (伝統的な - Dentouteki). きんだいてき is modern, and げんだいてき is contemporary.'
  },
  {
    id: 'travel_n3_osaka',
    city: 'Osaka (大阪)',
    emoji: '🐙',
    badgeName: 'Naniwa Consultation Badge N3',
    badgeColor: '#FF6B81',
    x: 43, y: 65,
    question: 'Osaka merchants love talking and seeking advice. What is the N3 Japanese word for "Consultation / Discussion"? (e.g. talking things over)',
    options: ['そうだん (相談)', 'しょうかい (紹介)', 'しつもん (質問)'],
    correctIndex: 0,
    explanation: 'The N3 word for "Consultation/Discussion" is そうだん (相談). しょうかい is introduction (N4), and しつもん is question (N5).'
  },
  {
    id: 'travel_n3_hiroshima',
    city: 'Hiroshima (広島)',
    emoji: '🕊️',
    badgeName: 'Peace Empathy Badge N3',
    badgeColor: '#FF7F50',
    x: 30, y: 68,
    question: 'Hiroshima teaches us to feel for others. What N3 word means "Sympathy / Compassion"? (e.g. sharing another\'s feelings)',
    options: ['どうじょう (同情)', 'どうい (同意)', 'どうりょう (同僚)'],
    correctIndex: 0,
    explanation: 'The N3 word for "Sympathy / Compassion" is どうじょう (同情). どうい is agreement, and どうりょう is colleague.'
  },
  {
    id: 'travel_n3_fukuoka',
    city: 'Fukuoka (福岡)',
    emoji: '🍜',
    badgeName: 'Hakata Practice Badge N3',
    badgeColor: '#FF6B6B',
    x: 18, y: 72,
    question: 'Making perfect Hakata Ramen soup takes years of trial. What N3 word means "Practice / Exercise"? (e.g. piano or soccer practice)',
    options: ['れんしゅう (練習)', 'じゅんび (準備)', 'うんどう (運動)'],
    correctIndex: 0,
    explanation: 'The N3 word for "Practice" is れんしゅう (練習). じゅんび is preparation, and うんどう is physical exercise (N4).'
  },
  {
    id: 'travel_n3_okinawa',
    city: 'Okinawa (沖縄)',
    emoji: '🌺',
    badgeName: 'Ryukyu Nature Badge N3',
    badgeColor: '#3700B3',
    x: 10, y: 90,
    question: 'Okinawa boasts gorgeous coral reefs and forests. What is the N3 Japanese word for "Nature"? (e.g. the great outdoors)',
    options: ['しぜん (自然)', 'かんきょう (環境)', 'こうえん (公園)'],
    correctIndex: 0,
    explanation: 'The N3 word for "Nature" is しぜん (自然). かんきょう is environment, and こうえん is park (N5).'
  }
];

export default function JapanVocabMap({ onClose, courseId = 'jlpt_n5' }) {
  const { user, coins, setCoins } = useContext(AppContext);
  const [unlockedBadges, setUnlockedBadges] = useState([]);
  const [selectedCheckpoint, setSelectedCheckpoint] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  
  const checkpoints = courseId === 'jlpt_n3'
    ? MAP_CHECKPOINTS_N3
    : courseId === 'jlpt_n4'
    ? MAP_CHECKPOINTS_N4
    : MAP_CHECKPOINTS;
  const dbBadgeKey = courseId === 'jlpt_n3'
    ? 'vocabTravelBadgesN3'
    : courseId === 'jlpt_n4'
    ? 'vocabTravelBadgesN4'
    : 'vocabTravelBadges';

  // Badge unlock animation states
  const [showAwardAnimation, setShowAwardAnimation] = useState(null);

  // Fetch unlocked badges on load
  useEffect(() => {
    if (!user) return;
    const fetchBadges = async () => {
      try {
        const userDocRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(userDocRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          if (data[dbBadgeKey]) {
            setUnlockedBadges(data[dbBadgeKey]);
          }
        }
      } catch (err) {
        console.error('Error fetching travel badges:', err);
      }
    };
    fetchBadges();
  }, [user, dbBadgeKey]);

  const handleQuizAnswer = async (idx) => {
    if (showFeedback || !selectedCheckpoint) return;
    setSelectedAnswer(idx);
    setShowFeedback(true);

    const isCorrect = idx === selectedCheckpoint.correctIndex;
    if (isCorrect) {
      const isAlreadyUnlocked = unlockedBadges.includes(selectedCheckpoint.badgeName);
      let updatedBadges = [...unlockedBadges];
      
      if (!isAlreadyUnlocked) {
        updatedBadges.push(selectedCheckpoint.badgeName);
        setUnlockedBadges(updatedBadges);

        // Firestore sync
        if (user) {
          try {
            await setDoc(doc(db, 'users', user.uid), {
              [dbBadgeKey]: updatedBadges
            }, { merge: true });
          } catch (e) {
            console.error('Failed to sync travel badge to Firestore:', e);
          }
        }

        // Show fancy reward popup & award coins
        setShowAwardAnimation(selectedCheckpoint);
        const reward = 10; // 10 gold coins for first time badge
        const newGlobalCoins = (coins || 0) + reward;
        setCoins(newGlobalCoins);
        if (user) {
          setDoc(doc(db, "users", user.uid), { coins: newGlobalCoins }, { merge: true });
        }
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(7, 9, 20, 0.98)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        overflowY: 'auto',
        padding: '32px 16px',
        color: '#ffffff',
        fontFamily: '"Outfit", "Inter", sans-serif',
        userSelect: 'none'
      }}
      className="map-modal-overlay"
    >
      <style>{`
        .map-modal-overlay {
          font-family: 'Outfit', 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }
        .map-header {
          width: 100%;
          max-width: 1024px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
        }
        .map-badge-header {
          background: rgba(245, 158, 11, 0.1);
          color: #fbbf24;
          border: 1px solid rgba(245, 158, 11, 0.3);
          font-size: 12px;
          padding: 4px 12px;
          border-radius: 9999px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .map-title {
          font-size: 24px;
          font-weight: 900;
          background: linear-gradient(to right, #fbbf24, #f43f5e, #818cf8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-top: 6px;
        }
        .map-close-btn {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #ffffff;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 900;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .map-close-btn:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 255, 255, 0.15);
          transform: scale(1.05);
        }
        .map-close-btn:active {
          transform: scale(0.95);
        }

        .map-container-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
          width: 100%;
          max-width: 1024px;
        }
        @media (min-width: 1024px) {
          .map-container-grid {
            grid-template-columns: repeat(12, minmax(0, 1fr));
          }
        }

        .map-panel {
          grid-column: span 12 / span 12;
          background: #090d22;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 24px;
          padding: 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          min-height: 400px;
        }
        @media (min-width: 1024px) {
          .map-panel {
            grid-column: span 7 / span 7;
            min-height: 500px;
            padding: 24px;
          }
        }

        .challenge-panel {
          grid-column: span 12 / span 12;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(16px);
          border-radius: 24px;
          padding: 20px;
        }
        @media (min-width: 1024px) {
          .challenge-panel {
            grid-column: span 5 / span 5;
          }
        }

        /* SVG Map styling */
        .map-svg {
          width: 100%;
          max-height: 480px;
          filter: drop-shadow(0 10px 25px rgba(0, 0, 0, 0.6));
        }

        .map-track {
          fill: none;
          stroke: rgba(255, 255, 255, 0.06);
          stroke-width: 2px;
          stroke-dasharray: 4,4;
        }

        @keyframes map-node-pulse {
          0% {
            r: 4.5;
            stroke-width: 1.5;
            opacity: 0.6;
          }
          50% {
            r: 7;
            stroke-width: 3;
            opacity: 1;
          }
          100% {
            r: 4.5;
            stroke-width: 1.5;
            opacity: 0.6;
          }
        }
        .map-pulse-active {
          animation: map-node-pulse 2s infinite ease-in-out;
        }

        .map-checkpoint-group {
          cursor: pointer;
        }
        .map-checkpoint-group:hover circle {
          fill: #ffffff !important;
          stroke: #ffb703 !important;
        }

        /* Badge Drawer */
        .badge-album-card {
          aspect-ratio: 1 / 1;
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.05);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;
          transition: all 0.25s ease;
          background: rgba(255, 255, 255, 0.01);
        }
        .badge-unlocked {
          background: rgba(16, 185, 129, 0.08) !important;
          border-color: rgba(16, 185, 129, 0.3) !important;
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.1);
          transform: scale(1.02);
        }
        .badge-locked {
          opacity: 0.25;
          filter: grayscale(1);
        }

        .option-btn {
          width: 100%;
          text-align: left;
          padding: 14px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.04);
          background: #090d22;
          color: #cbd5e1;
          font-size: 12px;
          font-weight: bold;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
        }
        .option-btn:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.06);
          border-color: rgba(255, 255, 255, 0.12);
          transform: translateX(4px);
          color: #ffffff;
        }
        .option-correct {
          background: rgba(16, 185, 129, 0.15) !important;
          border-color: rgba(16, 185, 129, 0.4) !important;
          color: #a7f3d0 !important;
          box-shadow: 0 0 10px rgba(16, 185, 129, 0.1);
        }
        .option-incorrect {
          background: rgba(239, 68, 68, 0.15) !important;
          border-color: rgba(239, 68, 68, 0.4) !important;
          color: #fca5a5 !important;
        }
        .option-muted {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .footer-action-btn {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #ffffff;
          font-weight: bold;
          padding: 12px;
          border-radius: 12px;
          font-size: 12px;
          cursor: pointer;
          transition: all 0.2s;
          text-align: center;
          border: none;
        }
        .footer-action-btn:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 255, 255, 0.15);
          transform: translateY(-1px);
        }
        .footer-action-btn:active {
          transform: scale(0.97);
        }
      `}</style>

      {/* Floating Badge Award Celebration Popup */}
      <AnimatePresence>
        {showAwardAnimation && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.85)',
              backdropFilter: 'blur(8px)',
              zIndex: 10000,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px'
            }}
          >
            <motion.div
              initial={{ rotate: -15, scale: 0.8 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 120 }}
              style={{
                background: '#111633',
                border: '2px solid #fbbf24',
                padding: '32px',
                borderRadius: '24px',
                maxWidth: '384px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                boxShadow: '0 0 50px rgba(245, 158, 11, 0.3)',
                textAlign: 'center'
              }}
            >
              <span style={{ fontSize: '72px', marginBottom: '16px', display: 'inline-block' }} className="animate-bounce">
                {showAwardAnimation.emoji}
              </span>
              <h2 style={{
                fontSize: '24px',
                fontWeight: '900',
                background: 'linear-gradient(to right, #fbbf24, #fef08a)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                margin: '0 0 8px 0'
              }}>
                QUEST COMPLETED!
              </h2>
              <p style={{ fontSize: '12px', color: '#94a3b8', fontWeight: '600', margin: '0 0 16px 0' }}>
                You successfully conquered {showAwardAnimation.city}!
              </p>
              
              {/* Badge Display */}
              <div 
                style={{
                  margin: '16px 0',
                  padding: '12px 24px',
                  borderRadius: '9999px',
                  border: `1px solid ${showAwardAnimation.badgeColor}`,
                  color: showAwardAnimation.badgeColor,
                  backgroundColor: `${showAwardAnimation.badgeColor}15`,
                  fontWeight: '900',
                  fontSize: '14px',
                  textTransform: 'uppercase',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                🏅 {showAwardAnimation.badgeName}
              </div>

              <span style={{ fontSize: '20px', fontWeight: '800', color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '24px' }}>
                🪙 +10G Premium Bonus
              </span>

              <button
                onClick={() => {
                  setShowAwardAnimation(null);
                  setSelectedCheckpoint(null); // Close quiz box
                }}
                style={{
                  width: '100%',
                  background: 'linear-gradient(to right, #fbbf24, #f59e0b)',
                  color: '#0f172a',
                  fontWeight: '900',
                  padding: '14px',
                  borderRadius: '12px',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                Claim Badge & Continue
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="map-header">
        <div>
          <span className="map-badge-header">
            {courseId === 'jlpt_n3'
              ? '⛩️ N3 Premium Academy'
              : courseId === 'jlpt_n4'
              ? '⛩️ N4 Premium Academy'
              : '⛩️ N5 Premium Academy'}
          </span>
          <h1 className="map-title">
            Japan Vocab Travel Quest (日本縦断・すごろくマップ)
          </h1>
        </div>
        <button
          onClick={onClose}
          className="map-close-btn"
        >
          ✕
        </button>
      </div>

      <div className="map-container-grid">
        
        {/* LEFT PANEL: Interactive SVG Map of Japan (7/12 width) */}
        <div className="map-panel">
          
          <div style={{ position: 'absolute', top: '12px', left: '16px', fontSize: '10px', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            🗾 Sugoroku Map Routes
          </div>

          <div style={{ position: 'absolute', top: '12px', right: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#10b981', border: '1px solid #000000' }} />
            <span style={{ fontSize: '10px', fontWeight: '800', color: '#94a3b8' }}>UNLOCKED ({unlockedBadges.length}/8)</span>
          </div>

          {/* Curved stylized custom Japan SVG background */}
          <svg 
            viewBox="0 0 100 100" 
            className="map-svg"
          >
            {/* Draw connecting route tracks between dots */}
            <path
              d="M 82 15 L 75 35 L 68 52 L 48 60 L 43 65 L 30 68 L 18 72 L 10 90"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="2"
              strokeDasharray="4,4"
            />
            {pointsLineGrad()}

            {/* Render City Checkpoints */}
            {checkpoints.map((cp) => {
              const isUnlocked = unlockedBadges.includes(cp.badgeName);
              const isSelected = selectedCheckpoint?.id === cp.id;
              
              return (
                <g 
                  key={cp.id} 
                  className="map-checkpoint-group"
                  onClick={() => {
                    setSelectedCheckpoint(cp);
                    setSelectedAnswer(null);
                    setShowFeedback(false);
                  }}
                >
                  {/* Glowing outer ring */}
                  <circle
                    cx={cp.x}
                    cy={cp.y}
                    r={isSelected ? 6 : 4.5}
                    fill={isUnlocked ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.08)'}
                    stroke={isUnlocked ? '#10B981' : 'rgba(245, 158, 11, 0.3)'}
                    strokeWidth="1.5"
                    className={isUnlocked ? 'map-pulse-active' : ''}
                    style={{ transition: 'all 0.3s' }}
                  />
                  {/* Core interactive city dot */}
                  <circle
                    cx={cp.x}
                    cy={cp.y}
                    r={isSelected ? 4 : 3}
                    fill={isSelected ? '#F1C40F' : isUnlocked ? '#10B981' : '#7F8C8D'}
                    stroke="#0b0f24"
                    strokeWidth="1.5"
                    style={{ transition: 'all 0.3s' }}
                  />
                  {/* Floating emoji badge label above dot */}
                  <text
                    x={cp.x}
                    y={cp.y - 4}
                    textAnchor="middle"
                    fill="#ffffff"
                    style={{
                      fontSize: '5.5px',
                      userSelect: 'none',
                      pointerEvents: 'none'
                    }}
                  >
                    {cp.emoji}
                  </text>
                  {/* Text city name */}
                  <text
                    x={cp.x}
                    y={cp.y + 7}
                    textAnchor="middle"
                    fill={isSelected ? '#F1C40F' : isUnlocked ? '#10B981' : '#7F8C8D'}
                    style={{
                      fontSize: '3px',
                      fontWeight: '900',
                      pointerEvents: 'none',
                      userSelect: 'none',
                      transition: 'all 0.3s'
                    }}
                  >
                    {cp.city.split(' ')[0]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* RIGHT PANEL: Challenge details (5/12 width) */}
        <div className="challenge-panel">
          
          {selectedCheckpoint ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid rgba(255, 255, 255, 0.06)', paddingBottom: '12px' }}>
                <span style={{ fontSize: '36px' }}>{selectedCheckpoint.emoji}</span>
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '900', color: '#fbbf24', margin: 0 }}>{selectedCheckpoint.city}</h3>
                  <span style={{ fontSize: '10px', color: '#94a3b8', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    TARGET: {selectedCheckpoint.badgeName}
                  </span>
                </div>
              </div>

              {/* Quiz content */}
              <div style={{ background: '#090d22', border: '1px solid rgba(255, 255, 255, 0.04)', borderRadius: '16px', padding: '16px', marginBottom: '8px' }}>
                <span style={{ fontSize: '10px', fontWeight: '900', color: '#fb7185', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '4px' }}>
                  ⚔️ Regional Quiz Challenge
                </span>
                <p style={{ fontSize: '14px', fontWeight: '800', color: '#ffffff', lineHeight: '1.4', margin: 0 }}>
                  {selectedCheckpoint.question}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {selectedCheckpoint.options.map((opt, idx) => {
                  const isSelected = selectedAnswer === idx;
                  const isCorrect = idx === selectedCheckpoint.correctIndex;
                  return (
                    <button
                      key={idx}
                      disabled={showFeedback}
                      onClick={() => handleQuizAnswer(idx)}
                      className={`option-btn ${
                        showFeedback
                          ? isCorrect
                            ? 'option-correct'
                            : isSelected
                            ? 'option-incorrect'
                            : 'option-muted'
                          : ''
                      }`}
                    >
                      <span>{opt}</span>
                      {showFeedback && isCorrect && <span style={{ color: '#34d399', fontWeight: '900' }}>✓ Core Vocabulary</span>}
                      {showFeedback && isSelected && !isCorrect && <span style={{ color: '#f87171', fontWeight: '900' }}>✗ Try Again</span>}
                    </button>
                  );
                })}
              </div>

              {/* Explanation section */}
              <AnimatePresence>
                {showFeedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.04)', borderRadius: '12px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '6px' }}
                  >
                    <span style={{ fontSize: '10px', fontWeight: '900', color: '#fbbf24', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block' }}>
                      💡 Regional Grammar Tip
                    </span>
                    <p style={{ fontSize: '12px', color: '#cbd5e1', lineHeight: '1.4', margin: 0 }}>
                      {selectedCheckpoint.explanation}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '32px', height: '100%', gap: '12px' }}>
              <span style={{ fontSize: '48px' }}>🗾</span>
              <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#fbbf24', margin: 0 }}>Choose a travel station</h3>
              <p style={{ fontSize: '12px', color: '#94a3b8', maxWidth: '280px', lineHeight: '1.5', margin: 0 }}>
                Click any of the pulsing nodes along the Japanese railway on the map to start your {courseId === 'jlpt_n3' ? 'N3' : courseId === 'jlpt_n4' ? 'N4' : 'N5'} vocabulary quest and unlock local badges!
              </p>
            </div>
          )}

          {/* Badges Collection Drawer at the bottom */}
          <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '16px', marginTop: '20px' }}>
            <h4 style={{ fontSize: '10px', fontWeight: '900', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>
              🎒 My Badge Album ({unlockedBadges.length}/8)
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
              {checkpoints.map((cp) => {
                const hasBadge = unlockedBadges.includes(cp.badgeName);
                return (
                  <div
                    key={cp.id}
                    title={cp.badgeName}
                    className={`badge-album-card ${hasBadge ? 'badge-unlocked' : 'badge-locked'}`}
                  >
                    <span style={{ fontSize: '24px' }}>{cp.emoji}</span>
                    <span style={{ fontSize: '8px', textAlign: 'center', fontWeight: 'bold', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%', padding: '0 2px', marginTop: '4px', color: hasBadge ? '#ffffff' : '#64748b' }}>
                      {cp.city.split(' ')[0]}
                    </span>
                  </div>
                );
              })}
            </div>

            <button
              onClick={onClose}
              className="footer-action-btn"
              style={{ width: '100%', marginTop: '20px', display: 'block' }}
            >
              Back to Academy Dashboard
            </button>
          </div>

        </div>

      </div>

    </motion.div>
  );
}

// Draw gradient helper definitions for the custom routes path
function pointsLineGrad() {
  return (
    <defs>
      <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ff7675" />
        <stop offset="50%" stopColor="#ffeaa7" />
        <stop offset="100%" stopColor="#55efc4" />
      </linearGradient>
    </defs>
  );
}
