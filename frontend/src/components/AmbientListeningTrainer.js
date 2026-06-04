import React, { useState, useEffect, useRef, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';

// 5 premium Japanese N5 mock dialogues with bilingual comprehension questions
const LISTENING_SCENARIOS = [
  {
    id: 'ambient_l1_conbini',
    title: '🏪 Convenience Store Purchase',
    japaneseText: 'すみません、温かいお茶とお弁当をください。お箸は二本お願いします。',
    englishTranslation: 'Excuse me, warm green tea and a bento box, please. And two pairs of chopsticks, please.',
    question: 'How many pairs of chopsticks did the customer ask for?',
    options: ['One pair (一本)', 'Two pairs (二本)', 'Three pairs (三本)'],
    correctIndex: 1,
    explanation: 'The customer said 「お箸は二本お願いします」 (O-hashi wa nihon onegai shimasu), which explicitly requests two pairs of chopsticks.',
    presetNoise: 'conbini'
  },
  {
    id: 'ambient_l2_train',
    title: '🚇 Subway Announcement',
    japaneseText: 'まもなく、新宿、新宿です。山手線と地下鉄はお乗り換えです。出口は左側です。',
    englishTranslation: 'Soon arriving at Shinjuku, Shinjuku. Please transfer here for the Yamanote line and Subway. The exit is on the left side.',
    question: 'Which side will the train doors open?',
    options: ['Right side (右側)', 'Left side (左側)', 'Both sides (両側)'],
    correctIndex: 1,
    explanation: 'The announcement says 「出口は左側です」 (Deguchi wa hidarigawa desu), which means the exit is on the left.',
    presetNoise: 'train'
  },
  {
    id: 'ambient_l3_rainy_cafe',
    title: '☕ Ordering at a Rainy Cafe',
    japaneseText: '雨が降っていますね。ホットコーヒーとイチゴのケーキを一つずつください。',
    englishTranslation: 'It is raining, isn’t it? One hot coffee and one strawberry cake, please.',
    question: 'What did the speaker order to drink?',
    options: ['Hot Coffee (ホットコーヒー)', 'Cold Water (冷たい水)', 'Ice Tea (アイスティー)'],
    correctIndex: 0,
    explanation: 'The speaker ordered 「ホットコーヒーとイチゴのケーキ」 (Hot coffee and strawberry cake), so the drink is Hot Coffee.',
    presetNoise: 'rain'
  },
  {
    id: 'ambient_l4_station',
    title: '🎫 Ticket Counter',
    japaneseText: '東京駅まで大人二枚と子供一枚の切符をください。いくらですか。',
    englishTranslation: 'Two adult tickets and one child ticket to Tokyo Station, please. How much is it?',
    question: 'How many child tickets are requested?',
    options: ['None (なし)', 'One ticket (一枚)', 'Two tickets (二枚)'],
    correctIndex: 1,
    explanation: 'The speaker asks for 「大人二枚と子供一枚」 (Otona nimai to kodomo ichimai), requesting one child ticket.',
    presetNoise: 'shinjuku'
  },
  {
    id: 'ambient_l5_weather',
    title: '☀️ Daily Weather Forecast',
    japaneseText: '今日の東京は午前中は晴れますが、午後からは強い風と雨が降るでしょう。傘を忘れないでください。',
    englishTranslation: 'Today in Tokyo, it will be sunny in the morning, but strong wind and rain will fall starting in the afternoon. Please do not forget your umbrella.',
    question: 'What is the recommended item to bring today?',
    options: ['Hat (帽子)', 'Umbrella (傘)', 'Sunglasses (サングラス)'],
    correctIndex: 1,
    explanation: 'The presenter warns about afternoon wind and rain, stating 「傘を忘れないでください」 (Kasa o wasurenaide kudasai) - do not forget your umbrella.',
    presetNoise: 'rain'
  }
];

// 5 premium Japanese N4 mock dialogues with bilingual comprehension questions
const LISTENING_SCENARIOS_N4 = [
  {
    id: 'ambient_l1_clinic',
    title: '🏥 Clinic Doctor\'s Instruction',
    japaneseText: '今日は熱がありますから、お風呂には入らないほうがいいですよ。薬を飲んでゆっくり寝てください。',
    englishTranslation: 'Since you have a fever today, it\'s better not to take a bath. Take your medicine and get some restful sleep, please.',
    question: 'What did the doctor instruct the patient to do today?',
    options: ['Take a bath (お風呂に入る)', 'Take medicine and sleep (薬を飲んで寝る)', 'Go for a run (運動をする)'],
    correctIndex: 1,
    explanation: 'The doctor said 「お風呂には入らないほうがいいですよ。薬を飲んでゆっくり寝てください。」, using N4 grammar 「〜たほうがいい」 (better to do) and 「〜てください」 (please do). Thus, taking medicine and sleeping is the correct instruction.',
    presetNoise: 'rain'
  },
  {
    id: 'ambient_l2_restaurant',
    title: '🍽️ Restaurant Booking',
    japaneseText: '来週の金曜日に友達と新しいレストランに行ってみたいんですが、予約をしておいたほうがいいですか。',
    englishTranslation: 'I\'d like to try going to a new restaurant with a friend next Friday. Should I make a reservation in advance?',
    question: 'What is the speaker planning to do next Friday?',
    options: ['Go to a restaurant (レストランに行く)', 'Cook food at home (料理を作る)', 'Go on a trip (旅行に行く)'],
    correctIndex: 0,
    explanation: 'The speaker expresses their intention with 「レストランに行ってみたい」 (want to try going) and asks about preparing with 「予約をしておいた」 (make a reservation in advance - 〜ておく), showing they plan to go to a restaurant.',
    presetNoise: 'chatter'
  },
  {
    id: 'ambient_l3_office',
    title: '💼 Office Request',
    japaneseText: '山田さん、この書類のコピーを十枚取っていただけませんか。できたら会議室に置いておいてください。',
    englishTranslation: 'Yamada-san, could you please make ten copies of this document? Once done, please leave them in the meeting room.',
    question: 'Where should Yamada-san place the copied documents?',
    options: ['On their desk (自分の机の上)', 'In the meeting room (会議室)', 'At the reception desk (受付)'],
    correctIndex: 1,
    explanation: 'The speaker asks 山田さん with 「〜ていただけませんか」 (could you please) and requests 「会議室に置いておいてください」 (please leave them in the meeting room in advance - 〜ておく).',
    presetNoise: 'shinjuku'
  },
  {
    id: 'ambient_l4_street',
    title: '🗺️ Asking for Directions',
    japaneseText: 'すみません、美術館へ行きたいんですが、どこでバスを降りたらいいですか。あの角を曲がると見えそうです。',
    englishTranslation: 'Excuse me, I\'d like to go to the art museum. Where should I get off the bus? It looks like it will be visible once you turn that corner.',
    question: 'Where is the museum visible from?',
    options: ['Right next to the bus stop (バス停 of the museum)', 'After turning that corner (あの角を曲がったところ)', 'Opposite the subway station (駅の向かい側)'],
    correctIndex: 1,
    explanation: 'The speaker asks for advice with 「〜たらいいですか」 (where should I) and describes the visibility with 「あの角を曲がると見えそうです」 (it looks like it will be visible once you turn that corner - 〜そうです).',
    presetNoise: 'train'
  },
  {
    id: 'ambient_l5_shopping',
    title: '🛍️ Electronics Shop Consultation',
    japaneseText: 'このカメラは軽くて使いやすそうですね。でも、少し値段が高いようです。',
    englishTranslation: 'This camera looks lightweight and easy to use, doesn\'t it? But, the price seems to be a little expensive.',
    question: 'What does the speaker think about the camera?',
    options: ['Heavy and hard to use (重くて使いにくい)', 'Cheap and easy to use (安くて使いやすい)', 'Light but a bit expensive (軽いが少し高い)'],
    correctIndex: 2,
    explanation: 'The speaker describes the camera as 「軽くて使いやすそう」 (lightweight and looks easy to use - 〜やすい / 〜そうです) but notes 「少し値段が高いようです」 (seems a bit expensive - 〜のようです).',
    presetNoise: 'conbini'
  }
];

// 5 premium Japanese N3 mock dialogues with bilingual comprehension questions
const LISTENING_SCENARIOS_N3 = [
  {
    id: 'ambient_l1_clinic_n3',
    title: '🏥 Clinic Schedule Change (予約変更)',
    japaneseText: 'すみません、来週の水曜日の診察予約を変更させていただきたいんですが、金曜日の午後に空きはありますか。',
    englishTranslation: 'Excuse me, I would like to change my appointment reservation for next Wednesday. Is there an opening on Friday afternoon?',
    question: 'When does the customer want to reschedule their appointment to?',
    options: ['Wednesday morning (水曜日の午前)', 'Friday afternoon (金曜日の午後)', 'Friday morning (金曜日の午前)'],
    correctIndex: 1,
    explanation: 'The speaker requests to reschedule to 「金曜日の午後」 (Friday afternoon) using the N3 honorific helper expression 「〜させていただきたいんですが」 (would like to humbly do...).',
    presetNoise: 'rain'
  },
  {
    id: 'ambient_l2_train_n3',
    title: '🚇 Transport Interruption (運転見合わせ)',
    japaneseText: 'ただいま人身事故の影響により、新宿線の全線で運転を見合わせております。再開は午後五時頃の見込みです。',
    englishTranslation: 'Due to an accident, operations on the entire Shinjuku line are currently suspended. Service is expected to resume around 5:00 PM.',
    question: 'What is the estimated resumption time for the train service?',
    options: ['Around 4:00 PM (午後四時頃)', 'Around 5:00 PM (午後五時頃)', 'Around 6:00 PM (午後六時頃)'],
    correctIndex: 1,
    explanation: 'The announcement states 「再開は午後五時頃の見込みです」 (Saikai wa gogo go-ji goro no mikomi desu), meaning it expects to resume around 5:00 PM.',
    presetNoise: 'train'
  },
  {
    id: 'ambient_l3_office_n3',
    title: '💼 Requesting Leave (有給休暇の申請)',
    japaneseText: '部長、来週の木曜日なんですが、祖父の法事があるため、一日お休みをいただけないでしょうか。',
    englishTranslation: 'Director, regarding next Thursday, could I possibly take the day off because there is a memorial service for my grandfather?',
    question: 'Why does the speaker need to take the day off?',
    options: ['Grandfather\'s memorial service (祖父の法事)', 'Friend\'s wedding (友達の結婚式)', 'Moving day (引っ越し)'],
    correctIndex: 0,
    explanation: 'The speaker requests the day off with 「祖父の法事があるため」 (sofu no houji ga aru tame - because of my grandfather\'s memorial service) using the N3 reason marker 「〜ため」 (due to) and the request helper 「〜いただけないでしょうか」 (could I please receive the favor of).',
    presetNoise: 'chatter'
  },
  {
    id: 'ambient_l4_rainy_cafe_n3',
    title: '☕ Trip Weather Consultation (雨天の予定相談)',
    japaneseText: '明日は大雨になるそうですよ。楽しみにしていたハイキングは中止せざるを得ないですね。',
    englishTranslation: 'I hear there will be heavy rain tomorrow. We have no choice but to cancel the hiking trip we were looking forward to.',
    question: 'What did the speakers decide to do about their hiking trip?',
    options: ['Postpone until tomorrow (明日に延期する)', 'Cancel the trip (ハイキングを中止する)', 'Go anyway with umbrellas (傘を持って行く)'],
    correctIndex: 1,
    explanation: 'The speaker says 「中止せざるを得ない」 (chuushi sezaru o enai), which is N3 grammar for "have no choice but to cancel", so they decided to cancel the hiking trip.',
    presetNoise: 'rain'
  },
  {
    id: 'ambient_l5_weather_n3',
    title: '☀️ Sudden Cold Snap (急な冷え込み)',
    japaneseText: '明日は寒気が入るため、気温が急激に下がる見込みです。風邪を引かないように暖かい服を着てください。',
    englishTranslation: 'Because cold air is coming in tomorrow, the temperature is expected to drop sharply. Please wear warm clothes so that you don\'t catch a cold.',
    question: 'What action is recommended to avoid catching a cold tomorrow?',
    options: ['Stay indoors all day (一日中外出しない)', 'Wear warm clothes (暖かい服を着る)', 'Drink cold water (冷たい水を飲む)'],
    correctIndex: 1,
    explanation: 'The presenter suggests 「風邪を引かないように暖かい服を着てください」 (Wear warm clothes so that you don\'t catch a cold - using 〜ように for purpose/intent and 〜ため for cause).',
    presetNoise: 'chatter'
  }
];

export default function AmbientListeningTrainer({ onClose, courseId = 'jlpt_n5' }) {
  const { user, coins, setCoins } = useContext(AppContext);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [speechRate, setSpeechRate] = useState(1.0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showAnswerFeedback, setShowAnswerFeedback] = useState(false);
  const [earnedCoins, setEarnedCoins] = useState(0);
  
  // Volume Slider States (0.0 to 1.0)
  const [voiceVolume, setVoiceVolume] = useState(0.8);
  const [rainVolume, setRainVolume] = useState(0.0);
  const [trainVolume, setTrainVolume] = useState(0.0);
  const [conbiniVolume, setConbiniVolume] = useState(0.0);
  const [chatterVolume, setChatterVolume] = useState(0.0);

  // 極限強化タスク用ボリューム・環境＆ストレスステート (Tasks 115, 116, 120)
  const [pencilVolume, setPencilVolume] = useState(0.0);
  const [coughVolume, setCoughVolume] = useState(0.0);
  const [paperVolume, setPaperVolume] = useState(0.0);
  const [envMode, setEnvMode] = useState('exam'); // 'exam' | 'train' | 'library'
  const [stress, setStress] = useState(45);
  const [isBreathingActive, setIsBreathingActive] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState("吸う (Inhale)...");

  // 呼吸フェーズの3秒タイムライン制御 (Task 120)
  useEffect(() => {
    if (isBreathingActive) {
      setBreathingPhase("吸う (Inhale)...");
      const t1 = setTimeout(() => setBreathingPhase("止める (Hold)..."), 1000);
      const t2 = setTimeout(() => setBreathingPhase("吐く (Exhale)..."), 2000);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [isBreathingActive]);

  const scenarios = courseId === 'jlpt_n3'
    ? LISTENING_SCENARIOS_N3
    : courseId === 'jlpt_n4'
    ? LISTENING_SCENARIOS_N4
    : LISTENING_SCENARIOS;
  const scenario = scenarios[currentIdx];

  // Web Audio Nodes
  const audioCtxRef = useRef(null);
  const rainGainRef = useRef(null);
  const trainGainRef = useRef(null);
  const conbiniGainRef = useRef(null);
  const chatterGainRef = useRef(null);
  const pencilGainRef = useRef(null);
  const coughGainRef = useRef(null);
  const paperGainRef = useRef(null);
  const synthesizersActive = useRef(false);

  // 立体環境音シミュレータのプリセット切り替え関数 (Task 115)
  const handleEnvModeChange = (mode) => {
    setEnvMode(mode);
    initWebAudio();
    startSynthesizers();

    // 雑音や効果音の発生源レベルを動的設定
    if (mode === 'exam') {
      setChatterVolume(0.4);
      setPencilVolume(0.5);
      setPaperVolume(0.4);
      setCoughVolume(0.3);
      setTrainVolume(0.0);
      setRainVolume(0.0);
      setConbiniVolume(0.0);
    } else if (mode === 'train') {
      setTrainVolume(0.5);
      setChatterVolume(0.2);
      setPencilVolume(0.0);
      setPaperVolume(0.0);
      setCoughVolume(0.0);
      setRainVolume(0.0);
      setConbiniVolume(0.0);
    } else if (mode === 'library') {
      setChatterVolume(0.08);
      setPencilVolume(0.18);
      setPaperVolume(0.2);
      setCoughVolume(0.05);
      setRainVolume(0.12); // 屋外の微かな雨音
      setTrainVolume(0.0);
      setConbiniVolume(0.0);
    }
  };

  // Sync ambient preset levels when changing scenarios
  useEffect(() => {
    // Reset answer states
    setSelectedAnswer(null);
    setShowAnswerFeedback(false);

    // Apply preset volume triggers
    if (scenario.presetNoise === 'rain') {
      handleEnvModeChange('library');
    } else if (scenario.presetNoise === 'train') {
      handleEnvModeChange('train');
    } else {
      handleEnvModeChange('exam');
    }
  }, [currentIdx]);

  // Adjust volumes in real time by connecting sliders to Web Audio Gain nodes
  useEffect(() => {
    if (rainGainRef.current) rainGainRef.current.gain.setValueAtTime(rainVolume, audioCtxRef.current.currentTime);
  }, [rainVolume]);

  useEffect(() => {
    if (trainGainRef.current) trainGainRef.current.gain.setValueAtTime(trainVolume, audioCtxRef.current.currentTime);
  }, [trainVolume]);

  useEffect(() => {
    if (conbiniGainRef.current) conbiniGainRef.current.gain.setValueAtTime(conbiniVolume, audioCtxRef.current.currentTime);
  }, [conbiniVolume]);

  useEffect(() => {
    if (chatterGainRef.current) chatterGainRef.current.gain.setValueAtTime(chatterVolume, audioCtxRef.current.currentTime);
  }, [chatterVolume]);

  useEffect(() => {
    if (pencilGainRef.current) pencilGainRef.current.gain.setValueAtTime(pencilVolume, audioCtxRef.current.currentTime);
  }, [pencilVolume]);

  useEffect(() => {
    if (coughGainRef.current) coughGainRef.current.gain.setValueAtTime(coughVolume, audioCtxRef.current.currentTime);
  }, [coughVolume]);

  useEffect(() => {
    if (paperGainRef.current) paperGainRef.current.gain.setValueAtTime(paperVolume, audioCtxRef.current.currentTime);
  }, [paperVolume]);

  // Cleanup Web Audio on unmount
  useEffect(() => {
    return () => {
      stopSynthesizers();
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  const initWebAudio = () => {
    if (audioCtxRef.current) return;
    audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
  };

  // Programmatically synthesize sounds entirely offline
  const startSynthesizers = () => {
    try {
      initWebAudio();
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      if (synthesizersActive.current) return;
      synthesizersActive.current = true;

      // Initialize extreme ambient noise gain nodes (Task 116)
      pencilGainRef.current = ctx.createGain();
      pencilGainRef.current.gain.setValueAtTime(pencilVolume, ctx.currentTime);
      pencilGainRef.current.connect(ctx.destination);

      coughGainRef.current = ctx.createGain();
      coughGainRef.current.gain.setValueAtTime(coughVolume, ctx.currentTime);
      coughGainRef.current.connect(ctx.destination);

      paperGainRef.current = ctx.createGain();
      paperGainRef.current.gain.setValueAtTime(paperVolume, ctx.currentTime);
      paperGainRef.current.connect(ctx.destination);

      // ----------------------------------------------------
      // 1. Synthesize Rain Noise (Low-pass filtered white noise)
      // ----------------------------------------------------
      const bufferSize = 2 * ctx.sampleRate;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1; // white noise
      }

      const whiteNoiseSource = ctx.createBufferSource();
      whiteNoiseSource.buffer = noiseBuffer;
      whiteNoiseSource.loop = true;

      const rainFilter = ctx.createBiquadFilter();
      rainFilter.type = 'lowpass';
      rainFilter.frequency.setValueAtTime(800, ctx.currentTime);

      rainGainRef.current = ctx.createGain();
      rainGainRef.current.gain.setValueAtTime(rainVolume, ctx.currentTime);

      whiteNoiseSource.connect(rainFilter);
      rainFilter.connect(rainGainRef.current);
      rainGainRef.current.connect(ctx.destination);
      whiteNoiseSource.start(0);

      // ----------------------------------------------------
      // 2. Synthesize Subway Train Rumble (Deep hum + wheel click-clacks)
      // ----------------------------------------------------
      const rumbleOsc = ctx.createOscillator();
      rumbleOsc.type = 'sawtooth';
      rumbleOsc.frequency.setValueAtTime(55, ctx.currentTime); // Low bass rumble

      const rumbleFilter = ctx.createBiquadFilter();
      rumbleFilter.type = 'lowpass';
      rumbleFilter.frequency.setValueAtTime(120, ctx.currentTime);

      trainGainRef.current = ctx.createGain();
      trainGainRef.current.gain.setValueAtTime(trainVolume, ctx.currentTime);

      rumbleOsc.connect(rumbleFilter);
      rumbleFilter.connect(trainGainRef.current);
      trainGainRef.current.connect(ctx.destination);
      rumbleOsc.start(0);

      // Programmatic metal click-clack repeat scheduler (1.5s intervals)
      const clackInterval = setInterval(() => {
        if (!synthesizersActive.current || !trainGainRef.current) {
          clearInterval(clackInterval);
          return;
        }
        if (trainVolume < 0.05) return;

        // click-clack click-clack double beats
        const now = ctx.currentTime;
        const triggerClack = (delay) => {
          const clickOsc = ctx.createOscillator();
          const clickGain = ctx.createGain();
          clickOsc.type = 'triangle';
          clickOsc.frequency.setValueAtTime(200, now + delay);
          clickGain.gain.setValueAtTime(0, now + delay);
          clickGain.gain.linearRampToValueAtTime(trainVolume * 0.25, now + delay + 0.01);
          clickGain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.08);
          clickOsc.connect(clickGain);
          clickGain.connect(ctx.destination);
          clickOsc.start(now + delay);
          clickOsc.stop(now + delay + 0.1);
        };
        triggerClack(0.0);
        triggerClack(0.12);
        triggerClack(0.4);
        triggerClack(0.52);
      }, 1800);

      // ----------------------------------------------------
      // 3. Synthesize Convenience Store Door Chime (FamilyMart Style)
      // ----------------------------------------------------
      conbiniGainRef.current = ctx.createGain();
      conbiniGainRef.current.gain.setValueAtTime(conbiniVolume, ctx.currentTime);
      conbiniGainRef.current.connect(ctx.destination);

      const playConbiniChime = () => {
        const now = ctx.currentTime;
        const notes = [
          { freq: 587.33, delay: 0.0 }, // D5
          { freq: 440.00, delay: 0.2 }, // A4
          { freq: 392.00, delay: 0.4 }, // G4
          { freq: 440.00, delay: 0.6 }, // A4
          { freq: 493.88, delay: 0.8 }, // B4
          { freq: 587.33, delay: 1.0 }, // D5
          { freq: 440.00, delay: 1.3 }, // A4
          { freq: 493.88, delay: 1.5 }, // B4
          { freq: 440.00, delay: 1.7 }, // A4
          { freq: 392.00, delay: 1.9 }, // G4
          { freq: 587.33, delay: 2.1 }  // D5
        ];

        notes.forEach((n) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(n.freq, now + n.delay);

          gain.gain.setValueAtTime(0, now + n.delay);
          gain.gain.linearRampToValueAtTime(0.18, now + n.delay + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + n.delay + 0.4);

          osc.connect(gain);
          gain.connect(conbiniGainRef.current);
          osc.start(now + n.delay);
          osc.stop(now + n.delay + 0.45);
        });
      };

      // Periodic trigger (every 10s)
      const chimeInterval = setInterval(() => {
        if (!synthesizersActive.current) {
          clearInterval(chimeInterval);
          return;
        }
        if (conbiniVolume > 0.05) {
          playConbiniChime();
        }
      }, 9500);

      // Play once on start
      setTimeout(() => {
        if (conbiniVolume > 0.05) playConbiniChime();
      }, 600);

      // ----------------------------------------------------
      // 4. Synthesize Station Chatter / Murmurs (Pink Noise + mini blips)
      // ----------------------------------------------------
      chatterGainRef.current = ctx.createGain();
      chatterGainRef.current.gain.setValueAtTime(chatterVolume, ctx.currentTime);
      chatterGainRef.current.connect(ctx.destination);

      // Pink noise synthesis
      const pinkSize = 2 * ctx.sampleRate;
      const pinkBuffer = ctx.createBuffer(1, pinkSize, ctx.sampleRate);
      const pinkOut = pinkBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < pinkSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        pinkOut[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        pinkOut[i] *= 0.11; // normalise volume
        b6 = white * 0.115926;
      }
      
      const pinkSource = ctx.createBufferSource();
      pinkSource.buffer = pinkBuffer;
      pinkSource.loop = true;

      const chatterFilter = ctx.createBiquadFilter();
      chatterFilter.type = 'lowpass';
      chatterFilter.frequency.setValueAtTime(450, ctx.currentTime);

      pinkSource.connect(chatterFilter);
      chatterFilter.connect(chatterGainRef.current);
      pinkSource.start(0);

      // Random micro chat beeps simulator
      const murmurInterval = setInterval(() => {
        if (!synthesizersActive.current) {
          clearInterval(murmurInterval);
          return;
        }
        if (chatterVolume < 0.05) return;

        const now = ctx.currentTime;
        const voiceOsc = ctx.createOscillator();
        const voiceGain = ctx.createGain();
        
        voiceOsc.type = 'sine';
        const randFreq = 160 + Math.random() * 120; // low human speech fundamental range
        voiceOsc.frequency.setValueAtTime(randFreq, now);

        voiceGain.gain.setValueAtTime(0, now);
        voiceGain.gain.linearRampToValueAtTime(chatterVolume * 0.1, now + 0.05);
        voiceGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

        voiceOsc.connect(voiceGain);
        voiceGain.connect(ctx.destination);
        voiceOsc.start(now);
        voiceOsc.stop(now + 0.3);
      }, 400);

      // 5. 鉛筆の筆記雑音シミュレータ (Task 116)
      const pencilInterval = setInterval(() => {
        if (!synthesizersActive.current || !audioCtxRef.current) {
          clearInterval(pencilInterval);
          return;
        }
        if (pencilVolume < 0.05) return;

        const now = audioCtxRef.current.currentTime;
        const duration = 0.6 + Math.random() * 0.8;
        
        const osc = audioCtxRef.current.createBufferSource();
        osc.buffer = pinkBuffer;
        osc.loop = true;

        const filter = audioCtxRef.current.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(2800, now);
        
        const gainNode = audioCtxRef.current.createGain();
        gainNode.gain.setValueAtTime(0, now);
        
        // カサカサという小刻みな筆記リズム
        for (let t = 0; t < duration; t += 0.12) {
          gainNode.gain.linearRampToValueAtTime(pencilVolume * 0.15, now + t + 0.04);
          gainNode.gain.linearRampToValueAtTime(0.001, now + t + 0.1);
        }

        osc.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(pencilGainRef.current);
        
        osc.start(now);
        osc.stop(now + duration);
      }, 3000);

      // 6. 咳払い雑音シミュレータ (Task 116)
      const coughInterval = setInterval(() => {
        if (!synthesizersActive.current || !audioCtxRef.current) {
          clearInterval(coughInterval);
          return;
        }
        if (coughVolume < 0.05) return;

        const now = audioCtxRef.current.currentTime;
        const osc = audioCtxRef.current.createBufferSource();
        osc.buffer = pinkBuffer;

        const filter = audioCtxRef.current.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(450, now);

        const gainNode = audioCtxRef.current.createGain();
        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(coughVolume * 0.22, now + 0.04);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

        osc.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(coughGainRef.current);

        osc.start(now);
        osc.stop(now + 0.35);
      }, 6500);

      // 7. 紙をめくる雑音シミュレータ (Task 116)
      const paperInterval = setInterval(() => {
        if (!synthesizersActive.current || !audioCtxRef.current) {
          clearInterval(paperInterval);
          return;
        }
        if (paperVolume < 0.05) return;

        const now = audioCtxRef.current.currentTime;
        const osc = audioCtxRef.current.createBufferSource();
        osc.buffer = noiseBuffer;

        const filter = audioCtxRef.current.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.setValueAtTime(4200, now);

        const gainNode = audioCtxRef.current.createGain();
        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(paperVolume * 0.1, now + 0.08);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

        osc.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(paperGainRef.current);

        osc.start(now);
        osc.stop(now + 0.5);
      }, 5000);

    } catch (e) {
      console.error('Ambient synthesis setup failed:', e);
    }
  };

  const stopSynthesizers = () => {
    synthesizersActive.current = false;
    // We close or suspend context to stop everything cleanly
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close().then(() => {
        audioCtxRef.current = null;
        rainGainRef.current = null;
        trainGainRef.current = null;
        conbiniGainRef.current = null;
        chatterGainRef.current = null;
        pencilGainRef.current = null;
        coughGainRef.current = null;
        paperGainRef.current = null;
      });
    }
  };

  // Play the scenario dialog TTS with active ambient mixing!
  const playDialogueText = () => {
    if (!('speechSynthesis' in window)) {
      alert('Speech Synthesis not supported.');
      return;
    }

    // Ensure audio synth layers are running
    if (!synthesizersActive.current) {
      startSynthesizers();
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(scenario.japaneseText);
    utterance.lang = 'ja-JP';
    utterance.rate = speechRate;
    utterance.volume = voiceVolume;
    window.speechSynthesis.speak(utterance);
  };

  const handleAnswerSubmit = (idx) => {
    if (showAnswerFeedback) return;
    setSelectedAnswer(idx);
    setShowAnswerFeedback(true);

    const isCorrect = idx === scenario.correctIndex;
    if (isCorrect) {
      // Award 6 coins for mastering ambient listen
      const reward = 6;
      setEarnedCoins(reward);
      const newGlobalCoins = (coins || 0) + reward;
      setCoins(newGlobalCoins);
      if (user) {
        setDoc(doc(db, "users", user.uid), { coins: newGlobalCoins }, { merge: true });
      }
    } else {
      setEarnedCoins(0);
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
        backgroundColor: 'rgba(8, 11, 24, 0.97)',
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
      className="ambient-modal-overlay"
    >
      <style>{`
        .ambient-modal-overlay {
          font-family: 'Outfit', 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }
        .ambient-container-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
          width: 100%;
          max-width: 896px;
        }
        @media (min-width: 768px) {
          .ambient-container-grid {
            grid-template-columns: repeat(12, minmax(0, 1fr));
          }
        }
        .ambient-left-col {
          grid-column: span 12 / span 12;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        @media (min-width: 768px) {
          .ambient-left-col {
            grid-column: span 7 / span 7;
          }
        }
        .ambient-right-col {
          grid-column: span 12 / span 12;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        @media (min-width: 768px) {
          .ambient-right-col {
            grid-column: span 5 / span 5;
          }
        }
        .ambient-header {
          width: 100%;
          max-width: 896px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
        }
        .ambient-badge {
          background: rgba(14, 165, 233, 0.1);
          color: #38bdf8;
          border: 1px solid rgba(14, 165, 233, 0.3);
          font-size: 12px;
          padding: 4px 12px;
          border-radius: 9999px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .ambient-title {
          font-size: 24px;
          font-weight: 900;
          background: linear-gradient(to right, #38bdf8, #5eead4, #a5b4fc);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-top: 4px;
        }
        .ambient-close-btn {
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
        .ambient-close-btn:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 255, 255, 0.15);
          transform: scale(1.05);
        }
        .ambient-close-btn:active {
          transform: scale(0.95);
        }
        
        .ambient-section-card {
          background: rgba(255, 255, 255, 0.02);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 20px;
          padding: 20px;
        }
        
        .ambient-sec-title {
          font-size: 14px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
          padding-bottom: 8px;
          margin-bottom: 12px;
        }
        
        .scenario-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
        }
        @media (min-width: 500px) {
          .scenario-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        
        .scenario-card {
          padding: 10px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.04);
          background: rgba(255, 255, 255, 0.03);
          font-size: 12px;
          font-weight: bold;
          text-align: left;
          cursor: pointer;
          color: #94a3b8;
          transition: all 0.2s ease-in-out;
        }
        .scenario-card:hover {
          background: rgba(255, 255, 255, 0.06);
          border-color: rgba(255, 255, 255, 0.1);
          color: #f1f5f9;
        }
        .scenario-card-active {
          background: rgba(56, 189, 248, 0.15) !important;
          border-color: rgba(56, 189, 248, 0.4) !important;
          color: #ffffff !important;
          box-shadow: 0 0 12px rgba(56, 189, 248, 0.2);
        }
        
        .mixer-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
          margin-bottom: 14px;
        }
        
        .mixer-header {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          font-weight: bold;
        }
        
        .ambient-slider {
          -webkit-appearance: none;
          width: 100%;
          height: 6px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.08);
          outline: none;
          transition: background 0.3s;
        }
        .ambient-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          cursor: pointer;
          transition: transform 0.15s, background-color 0.15s;
        }
        .ambient-slider::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          cursor: pointer;
          border: none;
          transition: transform 0.15s, background-color 0.15s;
        }
        .ambient-slider:hover::-webkit-slider-thumb {
          transform: scale(1.2);
        }
        .ambient-slider:hover::-moz-range-thumb {
          transform: scale(1.2);
        }

        .slider-voice::-webkit-slider-thumb { background: #38bdf8; box-shadow: 0 0 8px rgba(56, 189, 248, 0.8); }
        .slider-voice::-moz-range-thumb { background: #38bdf8; box-shadow: 0 0 8px rgba(56, 189, 248, 0.8); }
        
        .slider-rain::-webkit-slider-thumb { background: #60a5fa; box-shadow: 0 0 8px rgba(96, 165, 250, 0.8); }
        .slider-rain::-moz-range-thumb { background: #60a5fa; box-shadow: 0 0 8px rgba(96, 165, 250, 0.8); }
        
        .slider-train::-webkit-slider-thumb { background: #c084fc; box-shadow: 0 0 8px rgba(192, 132, 252, 0.8); }
        .slider-train::-moz-range-thumb { background: #c084fc; box-shadow: 0 0 8px rgba(192, 132, 252, 0.8); }
        
        .slider-conbini::-webkit-slider-thumb { background: #34d399; box-shadow: 0 0 8px rgba(52, 211, 153, 0.8); }
        .slider-conbini::-moz-range-thumb { background: #34d399; box-shadow: 0 0 8px rgba(52, 211, 153, 0.8); }
        
        .slider-chatter::-webkit-slider-thumb { background: #fb7185; box-shadow: 0 0 8px rgba(251, 113, 133, 0.8); }
        .slider-chatter::-moz-range-thumb { background: #fb7185; box-shadow: 0 0 8px rgba(251, 113, 133, 0.8); }

        .slider-pencil::-webkit-slider-thumb { background: #10b981; box-shadow: 0 0 8px rgba(16, 185, 129, 0.8); }
        .slider-pencil::-moz-range-thumb { background: #10b981; box-shadow: 0 0 8px rgba(16, 185, 129, 0.8); }

        .slider-cough::-webkit-slider-thumb { background: #fbbf24; box-shadow: 0 0 8px rgba(251, 191, 36, 0.8); }
        .slider-cough::-moz-range-thumb { background: #fbbf24; box-shadow: 0 0 8px rgba(251, 191, 36, 0.8); }

        .slider-paper::-webkit-slider-thumb { background: #a855f7; box-shadow: 0 0 8px rgba(168, 85, 247, 0.8); }
        .slider-paper::-moz-range-thumb { background: #a855f7; box-shadow: 0 0 8px rgba(168, 85, 247, 0.8); }
        
        .playback-card {
          background: #090d22;
          border-radius: 16px;
          padding: 16px;
          border: 1px solid rgba(255, 255, 255, 0.04);
          text-align: center;
          margin-bottom: 20px;
        }
        
        .playback-btn {
          width: 100%;
          background: linear-gradient(135deg, #0ea5e9, #6366f1);
          color: #ffffff;
          font-weight: 800;
          padding: 14px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          border: none;
          box-shadow: 0 4px 15px rgba(14, 165, 233, 0.3);
          transition: all 0.2s;
        }
        .playback-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(14, 165, 233, 0.4);
          background: linear-gradient(135deg, #38bdf8, #818cf8);
        }
        .playback-btn:active {
          transform: scale(0.98);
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
        
        .action-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
          margin-top: 20px;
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

      {/* Header */}
      <div className="ambient-header">
        <div>
          <span className="ambient-badge">
            {courseId === 'jlpt_n3'
              ? '⛩️ N3 Premium Academy'
              : courseId === 'jlpt_n4'
              ? '⛩️ N4 Premium Academy'
              : '🏛️ N5 Premium Academy'}
          </span>
          <h1 className="ambient-title">
            Real Environment Listening (実環境リスニング)
          </h1>
        </div>
        <button
          onClick={() => {
            stopSynthesizers();
            onClose();
          }}
          className="ambient-close-btn"
        >
          ✕
        </button>
      </div>

      <div className="ambient-container-grid">
        
        {/* LEFT COLUMN: Mix panel and Scenario Selector (7/12 width) */}
        <div className="ambient-left-col">
          
          {/* Scenario Deck */}
          <div className="ambient-section-card">
            <h3 className="ambient-sec-title" style={{ color: '#38bdf8' }}>
              📖 Select Conversation Level
            </h3>
            <div className="scenario-grid">
              {scenarios.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => {
                    setCurrentIdx(idx);
                  }}
                  className={`scenario-card ${currentIdx === idx ? 'scenario-card-active' : ''}`}
                >
                  <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.title}</span>
                  <span style={{ fontSize: '10px', color: '#64748b', fontWeight: '600', textTransform: 'uppercase', display: 'block', marginTop: '2px' }}>{s.presetNoise} noise</span>
                </button>
              ))}
            </div>
          </div>

          {/* Synth Volume Mixer */}
          <div className="ambient-section-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255, 255, 255, 0.06)', paddingBottom: '8px', marginBottom: '8px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '800', textTransform: 'uppercase', color: '#fbbf24', margin: 0 }}>
                🎛️ Real-Time Environment Soundscape Mixer
              </h3>
              <span style={{ fontSize: '10px', color: '#34d399', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                ● Live synthesis active
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* 立体環境音シミュレータ・プリセットタブ (Task 115) */}
              <div style={{
                display: 'flex',
                gap: '8px',
                background: 'rgba(0, 0, 0, 0.4)',
                padding: '4px',
                borderRadius: '12px',
                marginBottom: '8px',
                border: '1px solid rgba(255, 255, 255, 0.06)'
              }}>
                {[
                  { id: 'exam', label: '📝 試験室 (Exam)', desc: 'ざわざわ・筆記・咳' },
                  { id: 'train', label: '🚇 電車 (Subway)', desc: 'ガタゴト・走行音' },
                  { id: 'library', label: '📖 図書館 (Library)', desc: '静寂・読書・雨音' }
                ].map((env) => (
                  <button
                    key={env.id}
                    onClick={() => handleEnvModeChange(env.id)}
                    style={{
                      flex: 1,
                      background: envMode === env.id ? 'linear-gradient(135deg, #38bdf8, #6366f1)' : 'transparent',
                      color: envMode === env.id ? '#ffffff' : '#94a3b8',
                      border: 'none',
                      padding: '8px 4px',
                      borderRadius: '8px',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      transition: 'all 0.25s',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '2px'
                    }}
                  >
                    <span style={{ fontSize: '11px' }}>{env.label}</span>
                    <span style={{ fontSize: '8px', opacity: 0.7 }}>{env.desc}</span>
                  </button>
                ))}
              </div>

              {/* Voice Volume */}
              <div className="mixer-item">
                <div className="mixer-header">
                  <span style={{ color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '6px' }}>👤 Dialogue Voice Level</span>
                  <span style={{ color: '#38bdf8' }}>{Math.round(voiceVolume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={voiceVolume}
                  onChange={(e) => setVoiceVolume(parseFloat(e.target.value))}
                  className="ambient-slider slider-voice"
                />
              </div>

              {/* Rain noise volume */}
              <div className="mixer-item">
                <div className="mixer-header">
                  <span style={{ color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '6px' }}>🌧️ Rainy Street Cafe</span>
                  <span style={{ color: '#60a5fa' }}>{Math.round(rainVolume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={rainVolume}
                  onChange={(e) => {
                    initWebAudio();
                    startSynthesizers();
                    setRainVolume(parseFloat(e.target.value));
                  }}
                  className="ambient-slider slider-rain"
                />
              </div>

              {/* Subway noise volume */}
              <div className="mixer-item">
                <div className="mixer-header">
                  <span style={{ color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '6px' }}>🚇 Tokyo Subway Rail Rumble</span>
                  <span style={{ color: '#c084fc' }}>{Math.round(trainVolume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={trainVolume}
                  onChange={(e) => {
                    initWebAudio();
                    startSynthesizers();
                    setTrainVolume(parseFloat(e.target.value));
                  }}
                  className="ambient-slider slider-train"
                />
              </div>

              {/* Conbini volume */}
              <div className="mixer-item">
                <div className="mixer-header">
                  <span style={{ color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '6px' }}>🏪 Convenience Store Chime & Entry</span>
                  <span style={{ color: '#34d399' }}>{Math.round(conbiniVolume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={conbiniVolume}
                  onChange={(e) => {
                    initWebAudio();
                    startSynthesizers();
                    setConbiniVolume(parseFloat(e.target.value));
                  }}
                  className="ambient-slider slider-conbini"
                />
              </div>

              {/* Shinjuku Chatter volume */}
              <div className="mixer-item">
                <div className="mixer-header">
                  <span style={{ color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '6px' }}>☕ Shinjuku Station Murmurs</span>
                  <span style={{ color: '#fb7185' }}>{Math.round(chatterVolume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={chatterVolume}
                  onChange={(e) => {
                    initWebAudio();
                    startSynthesizers();
                    setChatterVolume(parseFloat(e.target.value));
                  }}
                  className="ambient-slider slider-chatter"
                />
              </div>

              {/* Pencil Scratch Volume (Task 116) */}
              <div className="mixer-item">
                <div className="mixer-header">
                  <span style={{ color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '6px' }}>✏️ 鉛筆の筆記音 (Pencil Scratching)</span>
                  <span style={{ color: '#10b981' }}>{Math.round(pencilVolume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={pencilVolume}
                  onChange={(e) => {
                    initWebAudio();
                    startSynthesizers();
                    setPencilVolume(parseFloat(e.target.value));
                  }}
                  className="ambient-slider slider-pencil"
                />
              </div>

              {/* Cough Volume (Task 116) */}
              <div className="mixer-item">
                <div className="mixer-header">
                  <span style={{ color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '6px' }}>🗣️ 咳払い (Faint Coughs)</span>
                  <span style={{ color: '#fbbf24' }}>{Math.round(coughVolume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={coughVolume}
                  onChange={(e) => {
                    initWebAudio();
                    startSynthesizers();
                    setCoughVolume(parseFloat(e.target.value));
                  }}
                  className="ambient-slider slider-cough"
                />
              </div>

              {/* Paper Rustle Volume (Task 116) */}
              <div className="mixer-item">
                <div className="mixer-header">
                  <span style={{ color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '6px' }}>📄 紙をめくる音 (Paper Rustling)</span>
                  <span style={{ color: '#a855f7' }}>{Math.round(paperVolume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={paperVolume}
                  onChange={(e) => {
                    initWebAudio();
                    startSynthesizers();
                    setPaperVolume(parseFloat(e.target.value));
                  }}
                  className="ambient-slider slider-paper"
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Dialogue player & Quiz Arena (5/12 width) */}
        <div className="ambient-right-col">
          
          <div>
            <h3 className="ambient-sec-title" style={{ color: '#818cf8' }}>
              🎧 listening playback & challenge
            </h3>

            {/* ストレス値インジケータ ＆ 呼吸回復ボタン (Task 120) */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1.5px solid rgba(255, 255, 255, 0.05)',
              padding: '12px 14px',
              borderRadius: '16px',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
            }}>
              <div>
                <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', fontWeight: 'bold', display: 'block', textTransform: 'uppercase' }}>
                  🧠 Current Stress Level
                </span>
                <span style={{ fontSize: '1.05rem', fontWeight: '950', color: stress >= 70 ? '#f87171' : (stress >= 40 ? '#fbbf24' : '#34d399'), display: 'block', marginTop: '2px' }}>
                  ⚠️ {stress}% {stress >= 70 ? 'Extreme Pressure' : (stress >= 40 ? 'Moderate Noise' : 'Deep Calm')}
                </span>
              </div>
              
              <button
                onClick={() => setIsBreathingActive(true)}
                style={{
                  background: 'rgba(56, 189, 248, 0.1)',
                  border: '1.5px solid rgba(56, 189, 248, 0.3)',
                  color: '#38bdf8',
                  fontSize: '11px',
                  fontWeight: '900',
                  padding: '8px 12px',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                🧘 深呼吸 (Recover)
              </button>
            </div>

            {/* Play controls */}
            <div className="playback-card">
              <span style={{ fontSize: '10px', color: '#64748b', fontWeight: '800', display: 'block', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>SCENARIO</span>
              <span style={{ fontSize: '18px', fontWeight: '900', color: '#ffffff', display: 'block', marginBottom: '12px' }}>{scenario.title}</span>

              {/* Speed rate selector */}
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <span style={{ fontSize: '10px', color: '#94a3b8', fontWeight: '800' }}>RATE:</span>
                {[0.8, 1.0, 1.2].map((r) => (
                  <button
                    key={r}
                    onClick={() => setSpeechRate(r)}
                    style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '10px',
                      fontWeight: '900',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      backgroundColor: speechRate === r ? '#0ea5e9' : 'rgba(255,255,255,0.05)',
                      color: speechRate === r ? '#ffffff' : '#94a3b8'
                    }}
                  >
                    {r === 1.0 ? '1.0x (Normal)' : `${r}x`}
                  </button>
                ))}
              </div>

              <button
                onClick={playDialogueText}
                className="playback-btn"
              >
                🔊 Play Mixed Audio Dialogue
              </button>
            </div>

            {/* Quiz Section */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h4 style={{ fontSize: '12px', fontWeight: '900', color: '#fbbf24', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>
                ❓ Comprehension Check
              </h4>
              <p style={{ fontSize: '14px', fontWeight: '800', color: '#f1f5f9', lineHeight: '1.4', marginBottom: '8px' }}>
                {scenario.question}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {scenario.options.map((opt, oIdx) => {
                  const isSelected = selectedAnswer === oIdx;
                  const isCorrect = oIdx === scenario.correctIndex;
                  return (
                    <button
                      key={oIdx}
                      disabled={showAnswerFeedback}
                      onClick={() => handleAnswerSubmit(oIdx)}
                      className={`option-btn ${
                        showAnswerFeedback
                          ? isCorrect
                            ? 'option-correct'
                            : isSelected
                            ? 'option-incorrect'
                            : 'option-muted'
                          : ''
                      }`}
                    >
                      <span>{opt}</span>
                      {showAnswerFeedback && isCorrect && <span style={{ color: '#34d399', fontWeight: '900' }}>✓ Correct</span>}
                      {showAnswerFeedback && isSelected && !isCorrect && <span style={{ color: '#f87171', fontWeight: '900' }}>✗ Incorrect</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Answer Feedbacks */}
            <AnimatePresence>
              {showAnswerFeedback && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  style={{
                    marginTop: '16px',
                    background: 'rgba(14, 165, 233, 0.05)',
                    border: '1px solid rgba(14, 165, 233, 0.15)',
                    borderRadius: '16px',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '10px', fontWeight: '900', letterSpacing: '0.15em', color: '#38bdf8', textTransform: 'uppercase' }}>
                      Grammar & Listen Breakdown
                    </span>
                    {earnedCoins > 0 && (
                      <span style={{ fontSize: '12px', color: '#fbbf24', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        🪙 +{earnedCoins}G Earned
                      </span>
                    )}
                  </div>
                  <p style={{ fontSize: '12px', color: '#cbd5e1', lineHeight: '1.5', margin: 0 }}>
                    {scenario.explanation}
                  </p>
                  <p style={{ fontSize: '11px', fontStyle: 'italic', color: '#64748b', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '6px', marginTop: '4px' }}>
                    Trans: "{scenario.englishTranslation}"
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="action-grid">
            <button
              onClick={() => {
                // Next Scenario
                setCurrentIdx((currentIdx + 1) % scenarios.length);
              }}
              className="footer-action-btn"
            >
              ⏭️ Next Dialogue
            </button>
            <button
              onClick={() => {
                stopSynthesizers();
                onClose();
              }}
              className="footer-action-btn"
            >
              Close Studio
            </button>
          </div>

        </div>

      </div>

      {/* 3秒手動深呼吸呼吸サークルオーバーレイ (Task 120) */}
      <AnimatePresence>
        {isBreathingActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: 'rgba(7, 8, 22, 0.96)',
              zIndex: 100005,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              backdropFilter: 'blur(20px)'
            }}
          >
            <span style={{ fontSize: '3rem', marginBottom: '16px' }}>🧘</span>
            <h2 style={{ fontSize: '1.8rem', fontWeight: '950', background: 'linear-gradient(135deg, #00FF87, #00E5FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: 0 }}>
              深呼吸マインドフルネス
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginTop: '6px', marginBottom: '40px', textAlign: 'center', maxWidth: '300px', lineHeight: 1.5 }}>
              サークルの動きに合わせて「吸って」「止めて」「吐いて」を意識しましょう。
            </p>

            {/* Breathing Circle Ring Animation (3 seconds manual recovery cycle) */}
            <div style={{ position: 'relative', width: '200px', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <motion.div
                animate={{
                  scale: [1, 1.8, 1.8, 1],
                  opacity: [0.3, 0.9, 0.9, 0.3]
                }}
                transition={{
                  duration: 3,
                  times: [0, 0.33, 0.66, 1],
                  ease: 'easeInOut'
                }}
                onAnimationComplete={() => {
                  setStress(prev => Math.max(10, prev - 30));
                  setIsBreathingActive(false);

                  // Mindfulness Coin reward!
                  const reward = 3;
                  const newGlobalCoins = (coins || 0) + reward;
                  setCoins(newGlobalCoins);
                  if (user) {
                    setDoc(doc(db, "users", user.uid), { coins: newGlobalCoins }, { merge: true });
                  }
                }}
                style={{
                  position: 'absolute',
                  width: '100px',
                  height: '100px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(0, 229, 255, 0.3), rgba(0, 255, 135, 0.1))',
                  border: '4px solid #00ff87',
                  boxShadow: '0 0 40px rgba(0, 255, 135, 0.5)'
                }}
              />
              
              {/* Active text instructions inside the expanding ring */}
              <span style={{ fontSize: '1.15rem', fontWeight: '900', color: '#fff', zIndex: 10 }}>
                {breathingPhase}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.div>
  );
}
