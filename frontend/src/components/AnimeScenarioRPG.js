import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';

// Branching dialogue story structures starring Haruka
const STORY_EPISODES = [
  {
    id: 'ep1',
    title: '🌸 第1話：運命の出会いと自己紹介',
    englishTitle: 'Ep 1: The Encounter & Self-Introduction',
    bg: 'radial-gradient(circle at bottom, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)', // Shinjuku Cherry Blossom Park
    location: '新宿御苑 - Shinjuku Gyoen Cherry Blossom Park',
    character: 'ハルカ (Haruka)',
    avatar: '/images/haruka_tsundere.png',
    intro: '「ちょっと！よそ見して歩いてるんじゃないわよ！ぶつかったら危ないじゃない！」',
    introEn: '(Hey! Don\'t walk around looking away! It\'s dangerous if you bump into someone!)',
    expression: 'tsundere',
    steps: [
      {
        question: '日本語でハルカに丁寧に挨拶して自己紹介をしましょう。 (Introduce yourself politely in Japanese)',
        options: [
          {
            text: '「初めまして、イーグルの学習者と申します。よろしくお願いいたします。」',
            isCorrect: true,
            reply: '「あら、ずいぶん丁寧な日本語を使うのね。…ふん、私はハルカよ。イーグル社のHR（人事責任者）をしてるわ。これからよろしくね。」',
            englishReply: '(Oh, you use quite polite Japanese. ...Hmph, I am Haruka. I head HR at Eagle Corp. Pleased to meet you.)',
            tip: 'PERFECT! 「と申します」(to moushimasu) is the gold standard humble language (Kenjougo) to introduce yourself politely to professionals or strangers in Japan.',
            intimacyReward: 15,
            expression: 'blushing'
          },
          {
            text: '「おっす！俺、イーグルの学習者！よろしくな！」',
            isCorrect: false,
            reply: '「お、おっす！？な、何よその馴れ馴れしい態度は！初めて会った相手には、まずは丁寧な敬語を使いなさいよ！」',
            englishReply: '(O-Ossu?! Wh-What is with that over-familiar attitude! You should use polite Keigo with someone you\'ve just met!)',
            tip: 'TOO CASUAL. 「おっす」(Ossu) is highly casual male street slang, and ending with 「よろしくな」 is inappropriate when meeting a corporate leader like Haruka.',
            intimacyReward: 0,
            expression: 'angry'
          },
          {
            text: '「私はイーグルの学習者あります！どうぞよろしく！」',
            isCorrect: false,
            reply: '「あります……？文法が変よ！『あります』じゃなくて『と申します』か『です』でしょ！私が正しい日本語を叩き込んであげようかしら？」',
            englishReply: '(Arimasu...? Your grammar is weird! It\'s not "arimasu", it should be "to moushimasu" or "desu"! Should I drill proper Japanese into you?)',
            tip: 'GRAMMAR ERROR. 「あります」 indicates existence of inanimate objects, not identity. Use 「と申します」 or 「です」 to introduce yourself.',
            intimacyReward: 0,
            expression: 'tsundere'
          }
        ]
      }
    ]
  },
  {
    id: 'ep2',
    title: '🍜 第2話：絶品ラーメン店での注文',
    englishTitle: 'Ep 2: Ordering Ramen like a Local',
    bg: 'radial-gradient(circle at bottom, #f6d365 0%, #fda085 100%)', // Retro Ramen shop
    location: '頑固オヤジのラーメン屋 - Traditional Ramen Shop',
    character: 'ハルカ & 大将 (Haruka & Ramen Chef)',
    avatar: '/images/haruka_happy.png',
    intro: '「ここは私の行きつけの隠れた名店よ。ここの大将は頑固だから、注文が下手だと怒られるわよ。私と同じ醤油ラーメンを2つ、頼んでみて！」',
    introEn: '(This is my favorite hidden ramen spot. The chef here is stubborn, so he\'ll get mad if you order poorly. Try ordering two soy sauce ramens for us!)',
    expression: 'happy',
    steps: [
      {
        question: '大将へ、醤油ラーメンを2つ、丁寧に注文しましょう。 (Order two bowls of shoyu ramen politely)',
        options: [
          {
            text: '「大将、醤油ラーメンを二つお願いします。」',
            isCorrect: true,
            reply: '大将:「あいよ！醤油ラーメン二丁！お待ちどうさま！」\nハルカ:「やるじゃない。注文の仕方もバッチリよ。私の大好物、味わって食べなさいよね！」',
            englishReply: 'Chef: "Alright! Two soy sauce ramens coming right up!"\nHaruka: "Not bad. Your ordering style is flawless. Make sure you fully savor my favorite food!"',
            tip: 'PERFECT! The construction 「[Item] を [Quantity] お願いします」 (onegai shimasu) is the polite, universal standard to order items at Japanese restaurants.',
            intimacyReward: 15,
            expression: 'happy'
          },
          {
            text: '「醤油ラーメンが二つありますか。」',
            isCorrect: false,
            reply: '大将:「ああん？あるかないか言ったら、あるに決まってんだろ！注文すんのかしねえのかはっきりしな！」\nハルカ:「大将が怒っちゃったじゃない！『ありますか』じゃなくて『お願いします』って言いなさい！」',
            englishReply: 'Chef: "Huh?! If you\'re asking if it exists, of course we have it! Make it clear if you\'re ordering or not!"\nHaruka: "Look, you made the chef mad! Say \'onegai shimasu\' instead of \'arimasu ka\'!"',
            tip: 'INCORRECT. Asking 「ありますか」 (Does it exist?) is awkward and slightly impolite when ordering. Always use 「お願いします」 (Please give me) or 「ください」.',
            intimacyReward: 0,
            expression: 'angry'
          },
          {
            text: '「醤油ラーメン二つ食うぞ。」',
            isCorrect: false,
            reply: '大将:「おう、威勢がいいな！でもな、うちは客と店員の間にも礼儀ってものがあるんだよ！」\nハルカ:「ちょっと！恥ずかしいからそんな乱暴な言葉を使わないで！『食うぞ』じゃなくて『お願いします』でしょ！」',
            englishReply: 'Chef: "Oh, quite energetic! But in my shop, we value manners between customers and staff!"\nHaruka: "Hey! Don\'t use such rough words, it\'s embarrassing! It\'s not \'kuu zo\', say \'onegai shimasu\'!"',
            tip: 'INCORRECT / TOO RUDE. Dictionary form with particle 「食うぞ」 (kuu zo) is highly aggressive street talk, very inappropriate for restaurant orders.',
            intimacyReward: 0,
            expression: 'tsundere'
          }
        ]
      }
    ]
  },
  {
    id: 'ep3',
    title: '🎮 第3話：秋葉原フィギュア大作戦',
    englishTitle: 'Ep 3: Akihabara Figure Quest',
    bg: 'radial-gradient(circle at bottom, #a1c4fd 0%, #c2e9fb 100%)', // Akihabara Neon Streets
    location: '秋葉原ホビーショップ - Akihabara Hobby Shop',
    character: 'ハルカ (Shy Anime Fan Haruka)',
    avatar: '/images/haruka_tsundere.png',
    intro: '「あ、あの限定フィギュア…凄く欲しいんだけど、私、スーツ姿だし自分でレジで聞くの恥ずかしくて…お願い、代わりに店員さんに値段を聞いてくれない？」',
    introEn: '(A-Ah, that limited figure... I really want it, but in this business suit, I\'m too embarrassed to ask at the register... Please, can you ask the clerk how much it is?)',
    expression: 'blushing',
    steps: [
      {
        question: '店員さんに、このフィギュアがいくらか丁寧に聞いてあげましょう。 (Ask the clerk for the figure\'s price politely)',
        options: [
          {
            text: '「すみません、このフィギュアはいくらですか。」',
            isCorrect: true,
            reply: '店員:「こちらは限定版で3,000円になります！」\nハルカ:「あ、ありがとう…！な、何よ、私がアニメオタクだからって引いてるわけ？いいじゃない、何が好きでも！」',
            englishReply: 'Clerk: "Ah, this is the limited edition and it is 3,000 yen!"\nHaruka: "Th-Thanks...! Wh-What, are you weirded out because I\'m an anime geek? There\'s nothing wrong with liking things!"',
            tip: 'PERFECT! The pattern 「[Noun] は いくらですか」 (wa ikura desu ka) is the textbook polite way to inquire about prices in retail stores.',
            intimacyReward: 15,
            expression: 'blushing'
          },
          {
            text: '「このフィギュアはいくらありますか。」',
            isCorrect: false,
            reply: '店員:「えっ？いくらある…？在庫が何点残っているかということでしょうか…？」\nハルカ:「ちょっと！『いくらありますか』じゃなくて『いくらですか』でしょ！店員さんが困惑してるじゃない！」',
            englishReply: 'Clerk: "Eh? How much exists...? Do you mean how many we have in stock...?"\nHaruka: "Hey! It\'s not \'ikura arimasu ka\', it should be \'ikura desu ka\'! The clerk is totally confused!"',
            tip: 'INCORRECT. Combining 「いくら」 (how much - price) with 「ありますか」 (does it exist) is grammatically invalid and confusing.',
            intimacyReward: 0,
            expression: 'angry'
          },
          {
            text: '「このフィギュア、安いです！」',
            isCorrect: false,
            reply: '店員:「あ、はい、お安くなっておりますが…ご購入されますか？」\nハルカ:「ちょっと！ただの感想を言ってどうするのよ！私は値段を聞いてって頼んだのよ！」',
            englishReply: 'Clerk: "Ah, yes, it is cheap indeed... are you buying it?"\nHaruka: "Hey! What\'s the point of just stating your opinion! I asked you to ask the price!"',
            tip: 'INCORRECT. Saying 「〜は 安いです」 is a declarative statement ("This is cheap!"), not a question asking for the price.',
            intimacyReward: 0,
            expression: 'tsundere'
          }
        ]
      }
    ]
  },
  {
    id: 'ep4',
    title: '💼 第4話：イーグル本社オフィスでの面接',
    englishTitle: 'Ep 4: The Dream Job Interview',
    bg: 'radial-gradient(circle at bottom, #2c3e50 0%, #000000 100%)', // Corporate boardroom
    location: 'イーグル社・役員応接室 - Eagle Corp Boardroom',
    character: 'ハルカ (HR Interviewer Haruka)',
    avatar: '/images/haruka_tsundere.png',
    intro: '「コホン、お入りなさい。…驚いた？私が今回の採用面接の試験官よ。公私の区別はハッキリつけるわ。志望動機をビジネスに相応しい敬語で述べなさい。」',
    introEn: '(Ahem, you may enter. ...Surprised? I am the examiner for this internship interview. I separate business from pleasure. State your motive in proper business Keigo.)',
    expression: 'tsundere',
    steps: [
      {
        question: 'ハルカ部長に対して、ビジネス日本語（敬語）で熱意を伝えましょう。 (Express your passion using business Keigo)',
        options: [
          {
            text: '「こちらの会社で日本語とビジネススキルを学び、貢献したいと考えております。」',
            isCorrect: true,
            reply: '「……素晴らしいわ。謙譲表現の『こちらの会社』と『〜と考えております』の使い方も完璧ね。合格よ！私の部下として、明日からしっかり働いてもらうわよ！」',
            englishReply: '(...Wonderful. Your modest usage of \'kochira no kaisha\' and \'to kangaete orimasu\' is flawless. You pass! You\'ll be working hard under me starting tomorrow!)',
            tip: 'PERFECT! In professional Japanese, using the modest 「こちらの会社」 (this company) instead of raw 「あなたの会社」, and the humble helper 「考えております」 shows highly advanced business etiquette (Keigo).',
            intimacyReward: 20,
            expression: 'happy'
          },
          {
            text: '「お前の会社で働いてやるぞ！給料をたくさんくれ！」',
            isCorrect: false,
            reply: '「……は？『お前』？『働いてやる』？……ふざけてるの？即座に不合格！今すぐ出ていきなさい！あまりにも常識がなさすぎるわ！」',
            englishReply: '(...Huh? "Omae"? "Work for you"? ...Are you kidding me? Instant fail! Get out of here right now! You have absolutely no manners!)',
            tip: 'CRITICAL ERROR / EXTREMELY RUDE. Referring to a corporation as 「お前」 (you - rude) and demanding salary with aggressive casual form 「〜てやるぞ」 is extremely offensive in Japanese corporate settings.',
            intimacyReward: 0,
            expression: 'angry'
          },
          {
            text: '「私はアニメが好きだから、ハルカと一緒に毎日遊びたいです。」',
            isCorrect: false,
            reply: '「な、何を言ってるのよ！ま、毎日遊ぶ……って、これは採用面接よ！真面目に答えなさい！……でも、ま、毎日一緒にいたいっていうのは……コホン、なんでもないわ！」',
            englishReply: '(Wh-What are you saying?! Pl-Play everyday... this is a job interview! Answer seriously! ...But, staying together everyday... ahem, nevermind!)',
            tip: 'INAPPROPRIATE FOR INTERVIEW. Declaring your love of anime and stating you want to "play with Haruka everyday" is highly unprofessional for a job interview, even if Haruka secretly blushes.',
            intimacyReward: 5,
            expression: 'blushing'
          }
        ]
      }
    ]
  }
];

export default function AnimeScenarioRPG({ onClose }) {
  const { user, coins, setCoins, intimacyXP, addIntimacyXP, harukaAffectionLevel } = useContext(AppContext);
  const [selectedEpisode, setSelectedEpisode] = useState(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [earnedCoins, setEarnedCoins] = useState(0);
  const [floatCoins, setFloatCoins] = useState([]);
  
  // Cut-in, speaking state, and avatar expressions
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isCutInActive, setIsCutInActive] = useState(false);
  const [chestState, setChestState] = useState('none'); // 'none' | 'dropped' | 'opened'
  const [rewardCard, setRewardCard] = useState(null);
  
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const playTTS = (text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    // Strip parenthetical text (translations) for TTS
    const cleanText = text.replace(/\([^)]+\)/g, '').trim();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'ja-JP';
    utterance.rate = 0.9;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  // Typewriter typing animation
  const startTypewriter = (text) => {
    let index = 0;
    setDisplayedText('');
    setIsTyping(true);
    
    // Clean translations out of typewriter for cleaner layout
    const textToType = text.split('(')[0].trim();
    
    const interval = setInterval(() => {
      setDisplayedText((prev) => prev + textToType.charAt(index));
      index++;
      if (index >= textToType.length) {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 25);
  };

  const handleEpisodeSelect = (episode) => {
    setSelectedEpisode(episode);
    setCurrentStepIndex(0);
    setSelectedOption(null);
    setShowFeedback(false);
    setChestState('none');
    setRewardCard(null);
    
    playTTS(episode.intro);
    startTypewriter(episode.intro);
  };

  const handleOptionClick = (option) => {
    if (selectedOption) return;
    setSelectedOption(option);
    setShowFeedback(true);

    if (option.isCorrect) {
      playTTS(option.reply);
      startTypewriter(option.reply);

      // Trigger 2-Diagonal Cut-In on correct choices
      setIsCutInActive(true);
      setTimeout(() => setIsCutInActive(false), 1500);

      // Add intimacy XP directly (triggers hearts particles)
      if (option.intimacyReward > 0) {
        addIntimacyXP(option.intimacyReward);
      }

      // Add gold coins to wallet
      const reward = 25;
      setEarnedCoins(prev => prev + reward);
      const coinId = Date.now();
      setFloatCoins(prev => [...prev, { id: coinId, amount: reward }]);
      setTimeout(() => {
        setFloatCoins(prev => prev.filter(c => c.id !== coinId));
      }, 1500);

      const newGlobalCoins = (coins || 0) + reward;
      setCoins(newGlobalCoins);
      if (user) {
        setDoc(doc(db, "users", user.uid), { coins: newGlobalCoins }, { merge: true });
      }
    } else {
      playTTS(option.reply);
      startTypewriter(option.reply);
      
      // Wrong answers award minimal intimacy if partial, but no coins
      if (option.intimacyReward > 0) {
        addIntimacyXP(option.intimacyReward);
      }
    }
  };

  const handleNextStep = () => {
    if (!selectedEpisode) return;
    
    if (currentStepIndex + 1 < selectedEpisode.steps.length) {
      setCurrentStepIndex(prev => prev + 1);
      setSelectedOption(null);
      setShowFeedback(false);
    } else {
      // Episode Completed! Drop beautiful 3D Chest & Premium Item card
      const CARDS = [
        { name: '🌸 桜の謙譲語カタナ (Cherry Blossom Katana of Keigo)', rarity: 'LEGENDARY', power: 'Polite Keigo +99', emoji: '⚔️' },
        { name: '🛡️ ハルカの信頼イージス大盾 (Aegis of Haruka\'s Trust)', rarity: 'EPIC', power: 'Affection Shield +75', emoji: '🛡️' },
        { name: '⚡ 助詞の神速天狗下駄 (Wind Shoes of Particle Mastery)', rarity: 'RARE', power: 'Grammar Speed +50', emoji: '⚡' }
      ];
      const randomCard = CARDS[Math.floor(Math.random() * CARDS.length)];
      setRewardCard(randomCard);
      setChestState('dropped');

      // Episode Completion bonus +100G
      const bonusReward = 100;
      setEarnedCoins(prev => prev + bonusReward);
      const bonusCoinId = Date.now() + 1;
      setFloatCoins(prev => [...prev, { id: bonusCoinId, amount: bonusReward }]);
      setTimeout(() => {
        setFloatCoins(prev => prev.filter(c => c.id !== bonusCoinId));
      }, 1500);

      const finalGlobalCoins = (coins || 0) + bonusReward;
      setCoins(finalGlobalCoins);
      if (user) {
        setDoc(doc(db, "users", user.uid), { coins: finalGlobalCoins }, { merge: true });
      }
      
      // Major intimacy boost on clear!
      addIntimacyXP(40);
    }
  };

  const currentAvatar = selectedOption 
    ? (selectedOption.isCorrect ? '/images/haruka_happy.png' : (selectedOption.expression === 'blushing' ? '/images/haruka_blushing.png' : '/images/haruka_angry.png')) 
    : (selectedEpisode ? (selectedEpisode.steps[currentStepIndex]?.options.find(o => o.isCorrect)?.expression === 'blushing' ? '/images/haruka_tsundere.png' : '/images/haruka_tsundere.png') : '/images/haruka_tsundere.png');

  const storyStyles = `
    .story-backdrop {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      z-index: 9999;
      background: radial-gradient(circle at bottom, #111424 0%, #06070e 100%) !important;
      font-family: 'Outfit', 'Inter', 'Noto Sans JP', sans-serif !important;
      box-sizing: border-box;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      padding: 32px 16px;
    }
    
    .story-header {
      width: 100%;
      max-width: 800px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
    }

    .story-title-glow {
      font-size: 1.6rem !important;
      font-weight: 950 !important;
      background: linear-gradient(135deg, #ff7675 0%, #ff7675 50%, #ff8da1 100%) !important;
      -webkit-background-clip: text !important;
      -webkit-text-fill-color: transparent !important;
      letter-spacing: -0.02em !important;
      margin: 4px 0 0 0 !important;
    }

    .story-close-btn {
      background: rgba(255, 255, 255, 0.03) !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      width: 42px !important;
      height: 42px !important;
      border-radius: 50% !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      cursor: pointer !important;
      transition: all 0.2s ease !important;
      color: #9ca3af !important;
      font-size: 1.1rem !important;
    }

    .story-close-btn:hover {
      background: rgba(255, 255, 255, 0.08) !important;
      border-color: rgba(255, 255, 255, 0.2) !important;
      color: #fff !important;
      transform: scale(1.05) !important;
    }

    .story-hud-panel {
      background: rgba(255, 255, 255, 0.03) !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      padding: 10px 20px;
      border-radius: 20px;
      display: flex;
      align-items: center;
      gap: 16px;
      box-sizing: border-box;
      backdrop-filter: blur(10px);
    }

    .story-hud-heart {
      font-size: 1.25rem !important;
      filter: drop-shadow(0 0 6px #ff4757);
      animation: heartbeat 1.8s infinite ease-in-out;
    }

    @keyframes heartbeat {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.15); }
    }

    .story-hud-bar-bg {
      width: 120px !important;
      height: 8px !important;
      background: rgba(0, 0, 0, 0.4) !important;
      border-radius: 9999px !important;
      overflow: hidden;
      border: 1px solid rgba(255,255,255,0.05);
    }

    .story-hud-bar-fill {
      height: 100% !important;
      background: linear-gradient(90deg, #ff4757, #ff6b81) !important;
      box-shadow: 0 0 8px #ff4757 !important;
      transition: width 0.5s ease-in-out !important;
    }

    .story-menu-card {
      width: 100% !important;
      max-width: 600px !important;
      background: rgba(255, 255, 255, 0.02) !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      border-radius: 28px !important;
      padding: 32px !important;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4) !important;
      backdrop-filter: blur(12px) !important;
      box-sizing: border-box !important;
      text-align: center;
    }

    .story-episode-item {
      width: 100% !important;
      background: rgba(255, 255, 255, 0.03) !important;
      border: 1px solid rgba(255, 255, 255, 0.06) !important;
      padding: 18px 24px !important;
      border-radius: 20px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      cursor: pointer !important;
      transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1) !important;
      box-sizing: border-box !important;
    }

    .story-episode-item:hover {
      background: rgba(255, 255, 255, 0.06) !important;
      border-color: rgba(255, 118, 117, 0.4) !important;
      transform: translateY(-2px) !important;
      box-shadow: 0 6px 20px rgba(255, 118, 117, 0.15) !important;
    }

    .story-episode-item:active {
      transform: translateY(0) scale(0.98) !important;
    }

    .story-character-stage {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      width: 100%;
      max-width: 800px;
      min-height: 280px;
    }

    .story-mascot-image {
      height: 310px;
      object-fit: contain;
      filter: drop-shadow(0 15px 30px rgba(255, 118, 117, 0.15));
      transition: all 0.3s ease;
      animation: storyFloat 3s infinite ease-in-out;
    }

    @keyframes storyFloat {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-8px); }
    }

    .story-mascot-image.shake {
      animation: mascotShake 0.4s ease !important;
    }

    .story-mascot-image.bounce {
      animation: mascotBounce 0.4s ease !important;
    }

    @keyframes mascotShake {
      0%, 100% { transform: translateX(0); }
      20%, 60% { transform: translateX(-8px); }
      40%, 80% { transform: translateX(8px); }
    }

    @keyframes mascotBounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-16px); }
    }

    .story-dialog-bubble {
      width: 100% !important;
      max-width: 800px !important;
      background: rgba(12, 16, 36, 0.82) !important;
      border: 1px solid rgba(255, 118, 117, 0.25) !important;
      border-radius: 28px !important;
      padding: 24px !important;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.4) !important;
      backdrop-filter: blur(20px) !important;
      box-sizing: border-box !important;
      position: relative !important;
    }

    .story-speaker-badge {
      position: absolute !important;
      top: -16px !important;
      left: 32px !important;
      background: linear-gradient(135deg, #ff7675 0%, #ff8da1 100%) !important;
      color: #fff !important;
      font-size: 13px !important;
      font-weight: 900 !important;
      padding: 6px 20px !important;
      border-radius: 9999px !important;
      border: 1px solid rgba(255, 255, 255, 0.2) !important;
      box-shadow: 0 4px 10px rgba(255, 118, 117, 0.25) !important;
    }

    .story-options-box {
      display: flex !important;
      flex-direction: column !important;
      gap: 12px !important;
      width: 100% !important;
      max-width: 800px !important;
      margin-bottom: 16px !important;
      box-sizing: border-box !important;
    }

    .story-option-card {
      width: 100% !important;
      background: rgba(255, 255, 255, 0.03) !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      border-radius: 18px !important;
      padding: 16px 20px !important;
      color: #fff !important;
      font-size: 1.05em !important;
      font-weight: 800 !important;
      text-align: left !important;
      cursor: pointer !important;
      transition: all 0.2s ease !important;
      box-sizing: border-box !important;
    }

    .story-option-card:hover {
      background: rgba(255, 118, 117, 0.08) !important;
      border-color: #ff7675 !important;
      transform: translateY(-2px) !important;
      box-shadow: 0 4px 15px rgba(255, 118, 117, 0.15) !important;
    }

    .story-option-card:active {
      transform: scale(0.98) !important;
    }

    .story-feedback-panel {
      background: rgba(255, 118, 117, 0.08) !important;
      border: 1.5px dashed #ff7675 !important;
      border-radius: 18px !important;
      padding: 16px !important;
      margin-top: 16px !important;
      font-size: 0.9em !important;
      color: #ffe0e0 !important;
      font-weight: 600 !important;
    }

    .story-feedback-panel.correct {
      background: rgba(46, 204, 113, 0.08) !important;
      border-color: #2ecc71 !important;
      color: #e8f8f0 !important;
    }

    .story-btn-primary {
      background: linear-gradient(135deg, #ff7675 0%, #ff8da1 100%) !important;
      color: #fff !important;
      font-weight: 900 !important;
      font-size: 1em !important;
      padding: 14px 32px !important;
      border-radius: 16px !important;
      border: none !important;
      cursor: pointer !important;
      transition: all 0.2s ease !important;
      display: inline-flex !important;
      align-items: center !important;
      gap: 8px !important;
      box-shadow: 0 4px 15px rgba(255, 118, 117, 0.3) !important;
    }

    .story-btn-primary:hover {
      transform: translateY(-2px) !important;
      box-shadow: 0 6px 20px rgba(255, 118, 117, 0.45) !important;
    }

    .story-equalizer {
      display: flex;
      align-items: flex-end;
      gap: 3px;
      height: 12px;
    }

    .equalizer-bar {
      width: 2px;
      background: #fff;
      animation: eqBounce 0.8s infinite ease-in-out alternate;
    }

    .equalizer-bar:nth-child(2) { animation-delay: 0.15s; }
    .equalizer-bar:nth-child(3) { animation-delay: 0.3s; }
    .equalizer-bar:nth-child(4) { animation-delay: 0.45s; }

    @keyframes eqBounce {
      0% { height: 2px; }
      100% { height: 12px; }
    }

    .chest-3d-box {
      width: 120px !important;
      height: 100px !important;
      position: relative !important;
      transform-style: preserve-3d !important;
      animation: floatChest 3s ease-in-out infinite !important;
      cursor: pointer !important;
    }

    @keyframes floatChest {
      0%, 100% { transform: translateY(0) rotateY(0deg); }
      50% { transform: translateY(-10px) rotateY(15deg); }
    }
  `;

  return (
    <div className="story-backdrop">
      <style dangerouslySetInnerHTML={{ __html: storyStyles }} />

      {/* Diagonal Screen Slice Cut-In */}
      <AnimatePresence>
        {isCutInActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            style={{
              position: 'fixed',
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: 'rgba(7, 8, 22, 0.95)',
              zIndex: 100000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden'
            }}
          >
            <motion.div
              initial={{ x: '-120%', y: '-120%' }}
              animate={{ x: '120%', y: '120%' }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: 'absolute',
                width: '150%',
                height: '25%',
                background: 'linear-gradient(90deg, #ff7675, #ff8da1)',
                transform: 'rotate(-25deg)',
                boxShadow: '0 0 50px rgba(255, 118, 117, 0.6)'
              }}
            />
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: [0.5, 1.1, 1], opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              style={{
                zIndex: 10,
                textAlign: 'center',
                color: '#fff',
                fontFamily: '"Outfit", "Noto Sans JP", sans-serif'
              }}
            >
              <h2 style={{ fontSize: '3rem', fontWeight: '950', background: 'linear-gradient(135deg, #FF7675, #FF8DA1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: 0, textShadow: '0 0 40px rgba(255,118,117,0.4)' }}>
                親密度アップ！
              </h2>
              <p style={{ fontSize: '1.25rem', fontWeight: '900', color: 'rgba(255,255,255,0.7)', margin: '8px 0 0 0', letterSpacing: '0.1em' }}>
                INTIMACY LEVEL UP DECREE!
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Coins Layer */}
      <AnimatePresence>
        {floatCoins.map((fc) => (
          <motion.div
            key={fc.id}
            initial={{ opacity: 1, y: 100, scale: 0.8 }}
            animate={{ opacity: 0, y: -200, scale: 1.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="absolute z-[10000] text-amber-400 font-extrabold text-3xl flex items-center gap-2 pointer-events-none"
            style={{ left: '50%', transform: 'translateX(-50%)', top: '40%' }}
          >
            🪙 +{fc.amount}G
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Top Header bar */}
      <div className="story-header">
        <div>
          <span style={{ background: 'rgba(255,118,117,0.1)', color: '#ff7675', border: '1px solid rgba(255,118,117,0.3)', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.1em', padding: '4px 12px', borderRadius: '9999px', display: 'inline-block' }}>
            🌸 Visual Novel Mode
          </span>
          <h1 className="story-title-glow">
            ストーリーモード <span style={{ fontSize: '0.82rem', fontWeight: '600', color: '#9ca3af', display: 'inline-block', marginLeft: '8px' }}>(Story Mode starring Haruka)</span>
          </h1>
        </div>

        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          {/* Friendship Meter */}
          <div className="story-hud-panel">
            <span className="story-hud-heart">💖</span>
            <span style={{ fontSize: '0.78rem', fontWeight: '950', color: '#ff7675', whiteSpace: 'nowrap' }}>
              親密度 LV.{harukaAffectionLevel}
            </span>
            <div className="story-hud-bar-bg">
              <div 
                className="story-hud-bar-fill" 
                style={{ width: `${Math.min((intimacyXP / 700) * 100, 100)}%` }}
              />
            </div>
          </div>

          <button onClick={onClose} className="story-close-btn">
            ✕
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!selectedEpisode ? (
          // Episode Selection Menu
          <motion.div
            key="menu"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="story-menu-card"
          >
            <div style={{ marginBottom: '24px' }}>
              <span style={{ fontSize: '3rem', display: 'block', marginBottom: '12px' }}>🌸</span>
              <h2 style={{ fontSize: '1.35rem', fontWeight: '950', color: '#ff7675', margin: 0 }}>エピソードを選択 (Select Story)</h2>
              <p style={{ fontSize: '0.8rem', color: '#9ca3af', marginTop: '6px', lineHeight: 1.4 }}>
                ハルカ部長と一緒に東京を冒険し、実用的な日本語表現を学びましょう。エピソード攻略で親密度アップ＆お宝アイテムカードを獲得！
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {STORY_EPISODES.map((ep) => (
                <button
                  key={ep.id}
                  onClick={() => handleEpisodeSelect(ep)}
                  className="story-episode-item"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <span style={{ fontSize: '2.2rem' }}>🎬</span>
                    <div style={{ textAlign: 'left' }}>
                      <span style={{ fontSize: '1.05rem', fontWeight: '850', color: '#fff', display: 'block' }}>
                        {ep.title}
                      </span>
                      <span style={{ fontSize: '11px', color: '#ff7675', fontWeight: 'bold', display: 'block', marginTop: '3px' }}>
                        📍 {ep.location}
                      </span>
                    </div>
                  </div>
                  <span style={{ fontSize: '1.4rem', color: '#ff7675', fontWeight: '900' }}>➔</span>
                </button>
              ))}
            </div>
          </motion.div>
        ) : chestState !== 'none' ? (
          // 3D CSS Chest Drop Rewards
          <motion.div
            key="chest"
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ type: 'spring', bounce: 0.3 }}
            style={{
              width: '100%',
              maxWidth: '520px',
              background: 'rgba(12, 16, 36, 0.9)',
              border: '2px solid #ff7675',
              borderRadius: '28px',
              padding: '40px',
              textAlign: 'center',
              boxShadow: '0 0 45px rgba(255, 118, 117, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '20px auto'
            }}
          >
            <h2 style={{ fontSize: '2rem', fontWeight: '950', background: 'linear-gradient(135deg, #FF7675, #FF8DA1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: 0, letterSpacing: '-0.02em' }}>
              ✨ EPISODE CLEAR!
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.6)', marginTop: '8px', marginBottom: '32px' }}>
              エピソードを見事にクリアしました！プレミアム宝箱を開封しましょう！
            </p>

            <div style={{ height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '32px' }}>
              <motion.div
                onClick={() => setChestState('opened')}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="chest-3d-box"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '6rem',
                  filter: 'drop-shadow(0 0 25px rgba(255, 118, 117, 0.5))',
                  cursor: 'pointer'
                }}
              >
                {chestState === 'dropped' ? '🎁' : '🔓'}
              </motion.div>
            </div>

            <AnimatePresence>
              {chestState === 'opened' && rewardCard && (
                <motion.div
                  initial={{ scale: 0.3, opacity: 0, y: 50 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  transition={{ type: 'spring', damping: 12 }}
                  style={{
                    background: 'linear-gradient(135deg, #0f1224, #1b203c)',
                    border: '2px solid #ffd700',
                    boxShadow: '0 0 25px rgba(255, 215, 0, 0.4)',
                    borderRadius: '20px',
                    padding: '24px',
                    width: '280px',
                    marginBottom: '32px',
                    position: 'relative',
                    textAlign: 'center'
                  }}
                >
                  <span style={{ position: 'absolute', top: '10px', right: '12px', background: '#ffd700', color: '#000', fontSize: '9px', fontWeight: 'bold', padding: '2px 8px', borderRadius: '4px' }}>
                    {rewardCard.rarity}
                  </span>
                  <span style={{ fontSize: '3rem', display: 'block', marginBottom: '8px' }}>{rewardCard.emoji}</span>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: '950', color: '#ffd700', marginTop: '4px', marginBottom: '8px' }}>
                    {rewardCard.name}
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: '#ff7675', fontWeight: 'bold', margin: 0 }}>
                    {rewardCard.power}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {chestState === 'opened' && (
              <button 
                onClick={() => {
                  setSelectedEpisode(null);
                  setChestState('none');
                }}
                className="story-btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                お宝を獲得してエピソード一覧に戻る ➔
              </button>
            )}
          </motion.div>
        ) : (
          // Visual Novel Main Game Screen
          <motion.div
            key="story_play"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', flex: 1, justifyContent: 'space-between', minHeight: '520px' }}
          >
            {/* Mascot Avatar and Location Badge */}
            <div className="story-character-stage">
              <span style={{ position: 'absolute', top: '10px', left: '20px', background: 'rgba(0,0,0,0.5)', color: '#fff', fontSize: '11px', fontWeight: 'bold', padding: '4px 12px', borderRadius: '8px', zIndex: 10, border: '1px solid rgba(255,255,255,0.08)' }}>
                📍 Location: {selectedEpisode.location}
              </span>
              
              <img 
                src={currentAvatar} 
                alt="Haruka Visual Novel avatar" 
                className={`story-mascot-image ${
                  selectedOption 
                    ? (selectedOption.isCorrect ? 'bounce' : 'shake') 
                    : (selectedEpisode.expression === 'angry' ? 'shake' : '')
                }`}
              />
            </div>

            {/* Branching dialogues choices selector */}
            {!showFeedback && (
              <div className="story-options-box">
                {selectedEpisode.steps[currentStepIndex].options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleOptionClick(opt)}
                    className="story-option-card"
                  >
                    {opt.text}
                  </button>
                ))}
              </div>
            )}

            {/* Typewriter dialogue box */}
            <div className="story-dialog-bubble">
              <div className="story-speaker-badge">
                <span style={{ marginRight: '8px' }}>{selectedEpisode.character}</span>
                
                {/* Audio Playing sound equalizer */}
                {isSpeaking && isTyping && (
                  <div className="story-equalizer" style={{ display: 'inline-flex' }}>
                    <div className="equalizer-bar" />
                    <div className="equalizer-bar" />
                    <div className="equalizer-bar" />
                    <div className="equalizer-bar" />
                  </div>
                )}
              </div>

              <div style={{ minHeight: '80px', paddingTop: '10px' }}>
                <h3 style={{ fontSize: '1.15rem', color: '#fff', fontWeight: '800', lineHeight: 1.5, margin: '0 0 10px 0' }}>
                  {displayedText}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', margin: 0, fontStyle: 'italic' }}>
                  {selectedOption ? selectedOption.englishReply : (currentStepIndex === 0 ? selectedEpisode.introEn : '')}
                </p>
              </div>

              {/* Study Tip Overlay on selecting options */}
              {showFeedback && selectedOption && (
                <div className={`story-feedback-panel ${selectedOption.isCorrect ? 'correct' : ''}`}>
                  <strong>{selectedOption.isCorrect ? '🌟 PERFECT STUDY DECISION!' : '💡 STUDY GRAMMAR TIP:'}</strong>
                  <p style={{ margin: '6px 0 0 0', lineHeight: 1.4 }}>
                    {selectedOption.tip}
                  </p>
                </div>
              )}

              {/* Navigation button inside textbox panel */}
              {showFeedback && (
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
                  <button onClick={handleNextStep} className="story-btn-primary">
                    次へ進む ➔
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
