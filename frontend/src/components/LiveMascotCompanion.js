import React, { useState, useEffect, useRef, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../contexts/AppContext';
import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import HarukaMascot from './HarukaMascot';

const MASCOT_TYPES = [
  { id: 'eagle', name: 'Baby Eagle 🦅', emoji: '🦅', happyEmoji: '🦅', color: 'linear-gradient(135deg, #fbbf24, #f97316)' },
  { id: 'shiba', name: 'Kawaii Shiba 🐕', emoji: '🐕', happyEmoji: '🐶', color: 'linear-gradient(135deg, #fb923c, #eab308)' },
  { id: 'neko', name: 'Lucky Neko 🐈', emoji: '🐈', happyEmoji: '😻', color: 'linear-gradient(135deg, #f472b6, #f43f5e)' }
];

const FOOD_TYPES = [
  { id: 'leaf', name: '🍃 練習用の葉っぱ', emoji: '🍃', cost: 0, xp: 2, label: 'Free Leaf (0G / +2 XP)' },
  { id: 'onigiri', name: '🍙 おにぎり', emoji: '🍙', cost: 30, xp: 10, label: 'Riceball (30G / +10 XP)' },
  { id: 'dango', name: '🍡 みたらし団子', emoji: '🍡', cost: 50, xp: 20, label: 'Dango (50G / +20 XP)' },
  { id: 'melonpan', name: '🍈 メロンパン', emoji: '🍈', cost: 80, xp: 35, label: 'Melonpan (80G / +35 XP)' }
];

export default function LiveMascotCompanion({ currentStudyStreak = 0, dailyXp = 0, uiLang = 'en' }) {
  // Access global user and inventory state from AppContext
  const { user, coins, setCoins, intimacyXP, setIntimacyXP, equippedCompanion, setEquippedCompanion } = useContext(AppContext);

  const [mascotIdx, setMascotIdx] = useState(0);

  // Synchronize local mascot index with the globally equipped companion
  useEffect(() => {
    if (equippedCompanion) {
      if (equippedCompanion === 'shiba') {
        setMascotIdx(1);
      } else if (equippedCompanion === 'neko') {
        setMascotIdx(2);
      } else {
        setMascotIdx(0); // Default to Eagle
      }
    }
  }, [equippedCompanion]);
  const [speechText, setSpeechText] = useState('');
  const [showSpeechBubble, setShowSpeechBubble] = useState(true);
  const [tapHearts, setTapHearts] = useState([]);
  const [isMinimized, setIsMinimized] = useState(false);
  
  // Food Tossing Advanced Physics State
  const [isTrayOpen, setIsTrayOpen] = useState(false);
  const [activeFood, setActiveFood] = useState(null); // Active food being thrown: { id, emoji, cost, xp, x, y }
  const [isFeeding, setIsFeeding] = useState(false); // Play eating / bounce animation state
  const [spawnFoodId, setSpawnFoodId] = useState(0); // Unique id for resetting element
  const [isHovered, setIsHovered] = useState(false); // Hover state to replace Tailwind group-hover
  const [tapCount, setTapCount] = useState(0); // Tap counter to trigger deep debugging

  const activeMascot = MASCOT_TYPES[mascotIdx];
  const mascotRef = useRef(null);

  // Dynamic Speech Engine based on Streak & XP Context!
  const triggerDynamicSpeech = () => {
    const isEn = uiLang === 'en';
    
    if (dailyXp === 0) {
      const alerts = isEn
        ? [
            "You haven't studied today! Let's save our streak! 🔥",
            "A quick vocabulary quiz keeps the brain sharp! 🧠📚",
            "Hungry for knowledge? Feed me some snacks! 🍙😋",
            "Tap any N5 Premium Academy game below to get started! ⛩️"
          ]
        : [
            "今日はまだ学習していないよ！連続記録を守ろう！🔥",
            "単語クイズで脳を活性化させよう！🧠📚",
            "お腹がすいたなー！おやつを投げて食べさせて！🍙😋",
            "プレミアム特訓をプレイしてXPを獲得してね！⛩️"
          ];
      setSpeechText(alerts[Math.floor(Math.random() * alerts.length)]);
    } else {
      const prompts = isEn
        ? [
            `Amazing! You earned ${dailyXp} XP today! 🌟`,
            `Intimacy Level is climbing! Current Intimacy XP: ${intimacyXP || 0} ❤️`,
            `A ${currentStudyStreak}-day streak is legendary! Keep soaring! 🦅`
          ]
        : [
            `素晴らしい！今日すでに ${dailyXp} XP 獲得しているよ！🌟`,
            `マスコットと仲良し！現在の親密度XP: ${intimacyXP || 0} ❤️`,
            `${currentStudyStreak}日連続はすごい！この調子で羽ばたこう！🦅`
          ];
      setSpeechText(prompts[Math.floor(Math.random() * prompts.length)]);
    }
    
    setShowSpeechBubble(true);
  };

  // Trigger speech periodically or when streak/xp changes
  useEffect(() => {
    triggerDynamicSpeech();
    
    // Auto speech cycle every 15 seconds
    const interval = setInterval(() => {
      if (!isMinimized && !isFeeding) {
        triggerDynamicSpeech();
      }
    }, 15000);

    return () => clearInterval(interval);
  }, [currentStudyStreak, dailyXp, mascotIdx, isMinimized, isFeeding, intimacyXP]);

  // Click handler: trigger hearts, extra bounce, random cute quotes
  const handleMascotTap = () => {
    if (isMinimized) {
      setIsMinimized(false);
      return;
    }
    if (isFeeding) return;

    spawnHeartsShower(8);

    // Increase tap count for debug trigger
    const newTapCount = tapCount + 1;
    setTapCount(newTapCount);

    if (newTapCount >= 5) {
      // Show full state debug dump in speech bubble!
      const debugInfo = `DEBUG: coins=${coins !== undefined ? coins : 'undef'}, intimacy=${intimacyXP !== undefined ? intimacyXP : 'undef'}, user=${user ? user.uid.substring(0,6) : 'null'}, trayOpen=${isTrayOpen}, activeFood=${activeFood ? activeFood.id : 'null'}`;
      setSpeechText(debugInfo);
      setShowSpeechBubble(true);
      setTapCount(0); // Reset
      console.log("[MascotDebug] Debug state dump:", debugInfo);
      return;
    }

    const isEn = uiLang === 'en';
    const tapPhrases = isEn
      ? [
          "Yay! That tickles! 😄",
          "Eagle Power! ⚡ Let's master N5!",
          "Petting me awards happy feelings! 💖",
          "You are going to pass the JLPT easily! 🎯"
        ]
      : [
          "きゃー！くすぐったいよー！😄",
          "イーグルパワー！⚡ N5合格を目指そう！",
          "なでなでしてくれてありがとう！💖",
          "この調子ならJLPT合格間違いなし！🎯"
        ];
    setSpeechText(tapPhrases[Math.floor(Math.random() * tapPhrases.length)]);
    setShowSpeechBubble(true);
  };

  const spawnHeartsShower = (count = 5) => {
    const list = [];
    const now = Date.now();
    for (let i = 0; i < count; i++) {
      list.push({
        id: now + i,
        delay: i * 0.1,
        xOffset: (Math.random() - 0.5) * 100,
        yOffset: -60 - Math.random() * 80,
        scale: 0.8 + Math.random() * 1.2
      });
    }
    setTapHearts(prev => [...prev, ...list]);
    setTimeout(() => {
      setTapHearts(prev => prev.filter(h => h.id < now || h.id >= now + count));
    }, 4000);
  };

  // Drag and Flick-to-Throw release handler
  const handleThrowRelease = (event, info) => {
    if (!activeFood) return;

    // Capture activeFood immediately to prevent React state closure bugs in asynchronous setTimeout
    const foodToEat = activeFood;

    // Release velocity calculations
    const vx = info.velocity.x;
    const vy = info.velocity.y;

    // Select suitable landing coordinate near Mascot center
    setIsTrayOpen(false);

    // Initial position is set via CSS (right: 172, bottom: 74).
    // info.offset contains relative drag distance from start position.
    const startX = info.offset.x;
    const startY = info.offset.y;

    const durationSec = 0.75;
    
    // Target coordinate (mouth) is at absolute offset x: 160, y: 50 relative to CSS start position
    const targetX = 160;
    const targetY = 50;

    // Animate target toward mascot
    setActiveFood(prev => ({
      ...prev,
      animate: {
        x: [startX, startX + vx * 0.1, targetX],
        y: [startY, startY - 120 + vy * 0.05, targetY],
        scale: [1, 1.2, 0.4],
        opacity: [1, 1, 0.8]
      },
      transition: {
        duration: durationSec,
        ease: "easeOut"
      }
    }));

    // Trigger eating impact upon flight landing
    setTimeout(() => {
      triggerMascotEatingReward(foodToEat);
    }, durationSec * 1000);
  };

  // Dynamic Tap auto-shoot helper for users on mobile or who find dragging difficult
  const handleFoodTap = (event, info) => {
    if (!activeFood || isFeeding) return;

    // Guard: If they dragged it significantly, let drag end handle it
    if (info && info.offset && (Math.abs(info.offset.x) > 10 || Math.abs(info.offset.y) > 10)) {
      return;
    }

    const foodToEat = activeFood;
    setIsTrayOpen(false);

    const startX = 0;
    const startY = 0;
    const targetX = 160;
    const targetY = 50;
    const durationSec = 0.75;

    setActiveFood(prev => ({
      ...prev,
      animate: {
        x: [startX, startX + 40, targetX],
        y: [startY, startY - 100, targetY],
        scale: [1, 1.2, 0.4],
        opacity: [1, 1, 0.8]
      },
      transition: {
        duration: durationSec,
        ease: "easeOut"
      }
    }));

    setTimeout(() => {
      triggerMascotEatingReward(foodToEat);
    }, durationSec * 1000);
  };

  // Mascot Eating Reaction & database coin update
  const triggerMascotEatingReward = async (food) => {
    if (!food) return;

    setActiveFood(null);

    // Play happy mouth animation states
    setIsFeeding(true);
    spawnHeartsShower(12);

    // Compute coin deduction and Intimacy XP growth
    // Compute coin deduction and Intimacy XP growth securely (NaN Protection)
    const currentCoins = coins || 0;
    const currentXP = intimacyXP || 0;
    const newCoins = Math.max(0, currentCoins - food.cost);
    const newXP = currentXP + food.xp;

    setCoins(newCoins);
    setIntimacyXP(newXP);

    // Firestore Synchronization
    if (user) {
      setDoc(doc(db, "users", user.uid), {
        coins: newCoins,
        intimacyXP: newXP
      }, { merge: true }).catch(err => {
        console.error("Failed to sync mascot intimacy to Firestore:", err);
      });
    }

    const isEn = uiLang === 'en';
    const thanks = isEn
      ? `Nom Nom! Delicious ${food.emoji}! Intimacy +${food.xp} XP! 💖`
      : `もぐもぐ！おいしい ${food.emoji} をありがとう！親密度 +${food.xp} XP! 💖`;
    
    setSpeechText(thanks);
    setShowSpeechBubble(true);

    // Reset mascot emotional happy face state after 3 seconds
    setTimeout(() => {
      setIsFeeding(false);
    }, 3200);
  };

  const spawnFoodElement = (foodItem) => {
    console.log("[MascotDebug] spawnFoodElement triggered for:", foodItem.name, {
      cost: foodItem.cost,
      userCoins: coins
    });
    const currentCoins = coins || 0;
    if (currentCoins < foodItem.cost) {
      const isEn = uiLang === 'en';
      setSpeechText(isEn ? "Not enough G-Coins to buy this treat! 🪙😢" : "Gコインが足りないよ！クイズで貯めてね！🪙😢");
      setShowSpeechBubble(true);
      return;
    }

    // Set starting drag position (spawn near left edge of layout)
    setSpawnFoodId(prev => prev + 1);
    setActiveFood({
      ...foodItem,
      animate: { x: 0, y: 0, scale: 1, opacity: 1 },
      transition: { type: 'spring', stiffness: 200 }
    });
  };

  if (equippedCompanion === 'haruka') {
    return null; // 右下のハルカは画面の二重表示や専有を防ぐため完全に非表示にします
  }

  if (isMinimized) {
    return (
      <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 999 }}>
        <button
          onClick={() => setIsMinimized(false)}
          className="btn-scale"
          style={{
            background: 'linear-gradient(135deg, #fbbf24, #f97316)',
            color: '#0f172a',
            fontWeight: '900',
            borderRadius: '9999px',
            width: '56px',
            height: '56px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.5rem',
            boxShadow: '0 4px 20px rgba(245, 158, 11, 0.5)',
            border: '2px solid rgba(255, 255, 255, 0.2)',
            cursor: 'pointer',
            transition: 'transform 0.2s',
            outline: 'none'
          }}
        >
          {activeMascot.emoji}
        </button>
      </div>
    );
  }

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: 999,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      pointerEvents: 'none', // Always let background clicks pass through transparent space!
      userSelect: 'none'
    }}>
      
      {/* Tap Heart Animations Shower */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {tapHearts.map(h => (
          <motion.span
            key={h.id}
            initial={{ opacity: 1, scale: 0.2, y: 0, x: 0 }}
            animate={{ 
              opacity: 0, 
              scale: h.scale, 
              y: h.yOffset, 
              x: h.xOffset 
            }}
            transition={{ delay: h.delay, duration: 1.5, ease: 'easeOut' }}
            style={{ fontSize: '1.5rem', color: '#f43f5e', position: 'absolute' }}
          >
            ❤️
          </motion.span>
        ))}
      </div>

      {/* Speech Bubble Balloon */}
      <AnimatePresence>
        {showSpeechBubble && speechText && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            style={{
              background: '#111633',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderLeft: '4px solid #fbbf24',
              color: '#fff',
              borderRadius: '16px',
              padding: '14px',
              maxWidth: '320px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              position: 'relative',
              marginBottom: '12px',
              pointerEvents: 'auto'
            }}
          >
            <p style={{ fontSize: '0.75rem', fontWeight: '900', lineHeight: 1.6, margin: 0 }}>
              {speechText}
            </p>
            {/* Small speech arrow */}
            <div style={{
              position: 'absolute',
              bottom: '-6px',
              right: '24px',
              width: '12px',
              height: '12px',
              background: '#111633',
              borderRight: '1px solid rgba(255, 255, 255, 0.1)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              transform: 'rotate(45deg)'
            }} />
            {/* Speech bubble close button */}
            <button
              onClick={() => setShowSpeechBubble(false)}
              style={{
                position: 'absolute',
                top: '4px',
                right: '8px',
                background: 'none',
                border: 'none',
                color: '#6b7280',
                cursor: 'pointer',
                fontSize: '9px',
                fontWeight: 'bold'
              }}
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Draggable Active Food Element */}
      <AnimatePresence>
        {activeFood && (
          <motion.div
            key={spawnFoodId}
            drag
            dragSnapToOrigin={false}
            dragElastic={0.4}
            onDragEnd={handleThrowRelease}
            onTap={handleFoodTap}
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ ...activeFood.animate, opacity: 1 }}
            transition={activeFood.transition}
            exit={{ scale: 0.2, opacity: 0 }}
            style={{
              position: 'absolute',
              right: '172px', // Anchor coordinate relative to mascot center, solving speech bubble warp displacement
              bottom: '74px',
              zIndex: 1000,
              pointerEvents: 'auto',
              cursor: 'grab',
              width: '56px',
              height: '56px',
              background: 'rgba(17, 22, 51, 0.9)',
              border: '1px solid rgba(245, 158, 11, 0.4)',
              borderRadius: '9999px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.875rem',
              boxShadow: '0 8px 25px rgba(245, 158, 11, 0.3)'
            }}
          >
            {activeFood.emoji}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Animated Mascot Widget Container */}
      <div 
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', pointerEvents: 'auto' }}
      >
        
        {/* Interactive Feeding Food Selection Drawer Tray */}
        <AnimatePresence>
          {isTrayOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 15 }}
              style={{
                background: 'rgba(2, 6, 23, 0.95)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: '12px',
                borderRadius: '16px',
                marginBottom: '12px',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                pointerEvents: 'auto',
                width: '192px',
                color: '#fff',
                position: 'relative'
              }}
            >
              <div style={{
                fontSize: '10px',
                fontWeight: '950',
                color: '#fbbf24',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                textAlign: 'center',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                paddingBottom: '6px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingLeft: '4px',
                paddingRight: '4px'
              }}>
                <span>🍴 Feed Mascot</span>
                <span style={{ background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: '4px', color: '#d1d5db' }}>🪙 {coins || 0}G</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {FOOD_TYPES.map(food => (
                  <button
                    key={food.id}
                    onClick={() => spawnFoodElement(food)}
                    className="btn-scale"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      textAlign: 'left',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                      padding: '6px',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      color: '#fff'
                    }}
                  >
                    <span style={{ fontSize: '1.25rem' }}>{food.emoji}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: '11px', fontWeight: 'bold', margin: 0, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', color: '#e5e7eb' }}>{food.name}</p>
                      <p style={{ fontSize: '9px', color: '#6b7280', fontWeight: '850', margin: 0 }}>{food.label}</p>
                    </div>
                  </button>
                ))}
              </div>
              {/* Help tip */}
              <div style={{ fontSize: '8px', color: '#9ca3af', textAlign: 'center', lineHeight: 'normal', marginTop: '4px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '6px' }}>
                Drag the spawned treat and **flick it** towards me!
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mascot Face & Mascot switches */}
        <div ref={mascotRef} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <motion.div
            animate={
              isFeeding
                ? {
                    scale: [1, 1.25, 0.95, 1.1, 1],
                    y: [0, -30, 0, -10, 0],
                    rotate: [0, 5, -5, 3, 0]
                  }
                : {
                    y: [0, -8, 0],
                    rotate: [0, 1.5, -1.5, 0]
                  }
            }
            transition={
              isFeeding
                ? { duration: 1.5, ease: 'easeInOut' }
                : { repeat: Infinity, duration: 3.5, ease: 'easeInOut' }
            }
            onClick={handleMascotTap}
            style={{ pointerEvents: 'auto', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          >
            <div
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '9999px',
                background: activeMascot.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '3rem',
                boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
                border: '4px solid #0f172a',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Glow light overlays */}
              <div 
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'rgba(255, 255, 255, 0.05)',
                  opacity: isHovered ? 1 : 0,
                  transition: 'opacity 0.3s'
                }}
              />
              {isFeeding && (
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(244, 63, 94, 0.2)' }} />
              )}
              
              <span style={{ display: 'inline-block', transition: 'transform 0.1s', whiteSpace: 'nowrap' }}>
                {isFeeding ? activeMascot.happyEmoji : activeMascot.emoji}
              </span>
            </div>
          </motion.div>

          {/* Mascot control tools tray (always interactive, premium transitions) */}
          <div style={{
            display: 'flex',
            gap: '4px',
            marginTop: '10px',
            background: 'rgba(0, 0, 0, 0.85)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '9999px',
            padding: '4px',
            opacity: (isHovered || isTrayOpen) ? 1 : 0.6,
            transition: 'opacity 0.25s, transform 0.25s',
            pointerEvents: 'auto', // Always interactive for mobile and desktop clickability
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
            transform: (isHovered || isTrayOpen) ? 'scale(1)' : 'scale(0.92)'
          }}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                console.log("[MascotDebug] Fork & Knife 🍴 clicked! current isTrayOpen:", isTrayOpen);
                setIsTrayOpen(prev => !prev);
              }}
              title="Feed Mascot"
              style={{
                fontSize: '12px',
                width: '28px',
                height: '28px',
                borderRadius: '9999px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s',
                border: isTrayOpen ? '1px solid #fbbf24' : '1px solid transparent',
                background: isTrayOpen ? '#fbbf24' : 'rgba(255, 255, 255, 0.05)',
                color: isTrayOpen ? '#020617' : '#fff',
                fontWeight: isTrayOpen ? '900' : 'normal',
                outline: 'none'
              }}
            >
              🍴
            </button>
            {MASCOT_TYPES.map((m, idx) => (
              <button
                key={m.id}
                onClick={(e) => {
                  e.stopPropagation();
                  setMascotIdx(idx);
                  
                  // Map m.id to standard AppContext equipped companion ID keys
                  let compId = 'baby';
                  if (m.id === 'shiba') compId = 'shiba';
                  else if (m.id === 'neko') compId = 'neko';
                  
                  // Update AppContext and Firestore
                  if (setEquippedCompanion) {
                    setEquippedCompanion(compId);
                    if (compId === 'haruka') {
                      localStorage.setItem('harukaVoiceEnabled', 'true');
                    }
                  }
                  if (user) {
                    setDoc(doc(db, "users", user.uid), { equippedCompanion: compId }, { merge: true }).catch(err => {
                      console.error("Failed to sync equipped companion change:", err);
                    });
                  }
                }}
                disabled={isFeeding}
                title={m.name}
                style={{
                  fontSize: '14px',
                  width: '28px',
                  height: '28px',
                  borderRadius: '9999px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  background: mascotIdx === idx ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                  border: mascotIdx === idx ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid transparent',
                  opacity: isFeeding ? 0.4 : 1,
                  transition: 'all 0.2s',
                  color: '#fff',
                  outline: 'none'
                }}
              >
                {m.emoji}
              </button>
            ))}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsMinimized(true);
              }}
              title="Minimize Mascot"
              style={{
                fontSize: '10px',
                width: '28px',
                height: '28px',
                borderRadius: '9999px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                background: 'transparent',
                border: 'none',
                color: '#9ca3af',
                fontWeight: 'bold',
                outline: 'none'
              }}
            >
              ➖
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
