import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const JLPT_HOURS = {
  N1: { base: 900, name: 'JLPT N1' },
  N2: { base: 600, name: 'JLPT N2' },
  N3: { base: 450, name: 'JLPT N3' },
  N4: { base: 300, name: 'JLPT N4' },
  N5: { base: 150, name: 'JLPT N5' }
};

export default function JlptStudyRoadmap() {
  const navigate = useNavigate();
  const location = useLocation();
  const isEn = location.pathname.endsWith('-en');

  // Streak Tracker (Task 1)
  const [streak, setStreak] = useState(0);

  // Markdown Study Memo (Task 2)
  const [studyMemo, setStudyMemo] = useState(() => localStorage.getItem('jlpt_study_memo') || '');

  // Confetti Trigger (Task 3)
  const [showConfetti, setShowConfetti] = useState(false);

  // Hybrid Study Time states (Task 8)
  const [weekdayTime, setWeekdayTime] = useState(() => Number(localStorage.getItem('jlpt_weekday_time')) || 1); // hours (0.5, 1, 2, 3)
  const [weekendTime, setWeekendTime] = useState(() => Number(localStorage.getItem('jlpt_weekend_time')) || 2); // hours (1, 2, 3, 4)

  // Input states (Loaded from localStorage if available)
  const [targetLevel, setTargetLevel] = useState(() => localStorage.getItem('jlpt_target') || 'N2');
  const [currentLevel, setCurrentLevel] = useState(() => localStorage.getItem('jlpt_current') || 'N3');
  const [weakness, setWeakness] = useState(() => localStorage.getItem('jlpt_weakness') || 'reading');
  
  // Style extension states
  const [studyStyle, setStudyStyle] = useState(() => localStorage.getItem('jlpt_style') || 'weakness'); // weakness, strength, balanced
  const [studyTimeframe, setStudyTimeframe] = useState(() => localStorage.getItem('jlpt_timeframe') || 'night'); // morning, night, weekend

  const [roadmapGenerated, setRoadmapGenerated] = useState(() => localStorage.getItem('jlpt_generated') === 'true');
  
  // Daily Trackers progress
  const [task1Checked, setTask1Checked] = useState(() => localStorage.getItem('jlpt_task1') === 'true');
  const [task2Checked, setTask2Checked] = useState(() => localStorage.getItem('jlpt_task2') === 'true');
  const [task3Checked, setTask3Checked] = useState(() => localStorage.getItem('jlpt_task3') === 'true');

  // Countdown State
  const [daysLeft, setDaysLeft] = useState(0);
  const [showPrintMockup, setShowPrintMockup] = useState(false);

  // Streak calculator (Task 1)
  useEffect(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    const lastAccess = localStorage.getItem('jlpt_last_access');
    let curStreak = Number(localStorage.getItem('jlpt_streak')) || 0;

    if (lastAccess) {
      if (lastAccess !== todayStr) {
        const lastDate = new Date(lastAccess);
        const diffTime = Math.abs(new Date(todayStr) - lastDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          curStreak += 1;
        } else if (diffDays > 1) {
          curStreak = 1; // reset streak
        }
      }
    } else {
      curStreak = 1; // first time
    }
    setStreak(curStreak);
    localStorage.setItem('jlpt_streak', curStreak);
    localStorage.setItem('jlpt_last_access', todayStr);
  }, []);

  // Sync Input to LocalStorage (Task 10)
  useEffect(() => {
    localStorage.setItem('jlpt_target', targetLevel);
    localStorage.setItem('jlpt_current', currentLevel);
    localStorage.setItem('jlpt_weakness', weakness);
    localStorage.setItem('jlpt_style', studyStyle);
    localStorage.setItem('jlpt_timeframe', studyTimeframe);
    localStorage.setItem('jlpt_generated', roadmapGenerated);
    localStorage.setItem('jlpt_weekday_time', weekdayTime);
    localStorage.setItem('jlpt_weekend_time', weekendTime);
  }, [targetLevel, currentLevel, weakness, studyStyle, studyTimeframe, roadmapGenerated, weekdayTime, weekendTime]);

  // Sync Memo to LocalStorage (Task 2)
  useEffect(() => {
    localStorage.setItem('jlpt_study_memo', studyMemo);
  }, [studyMemo]);

  // Sync Task checkboxes to LocalStorage
  useEffect(() => {
    localStorage.setItem('jlpt_task1', task1Checked);
    localStorage.setItem('jlpt_task2', task2Checked);
    localStorage.setItem('jlpt_task3', task3Checked);

    // Confetti trigger when all 3 completed (Task 3)
    if (task1Checked && task2Checked && task3Checked) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }
  }, [task1Checked, task2Checked, task3Checked]);

  // Next JLPT exam Sunday calculator
  useEffect(() => {
    const calculateDaysLeft = () => {
      const now = new Date();
      const year = now.getFullYear();

      const getFirstSundayOfJuly = (y) => {
        const d = new Date(y, 6, 1);
        const day = d.getDay();
        const diff = day === 0 ? 0 : 7 - day;
        return new Date(y, 6, 1 + diff);
      };

      const getFirstSundayOfDecember = (y) => {
        const d = new Date(y, 11, 1);
        const day = d.getDay();
        const diff = day === 0 ? 0 : 7 - day;
        return new Date(y, 11, 1 + diff);
      };

      let julySun = getFirstSundayOfJuly(year);
      let decSun = getFirstSundayOfDecember(year);

      julySun.setHours(0,0,0,0);
      decSun.setHours(0,0,0,0);
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

      let targetExamDate = julySun;
      if (today > julySun && today <= decSun) {
        targetExamDate = decSun;
      } else if (today > decSun) {
        targetExamDate = getFirstSundayOfJuly(year + 1);
      }

      const diffTime = Math.max(0, targetExamDate.getTime() - today.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setDaysLeft(diffDays);
    };

    calculateDaysLeft();
  }, []);

  // Adjust current level to always be below target level
  useEffect(() => {
    const levels = ['N5', 'N4', 'N3', 'N2', 'N1'];
    const targetIdx = levels.indexOf(targetLevel);
    const currentIdx = levels.indexOf(currentLevel);
    if (currentIdx >= targetIdx && targetIdx > 0) {
      setCurrentLevel(levels[targetIdx - 1]);
    }
  }, [targetLevel]);

  // Schedule Pacing Calculations based on hybrid time (Task 8)
  const targetHrs = JLPT_HOURS[targetLevel].base;
  const currentHrs = currentLevel === 'Zero' ? 0 : JLPT_HOURS[currentLevel]?.base || 0;
  const netHoursNeeded = Math.max(80, targetHrs - currentHrs);
  
  // Weekly hours: 5 weekdays + 2 weekend days (Task 8)
  const weeklyHours = (weekdayTime * 5) + (weekendTime * 2);
  const averageDailyTime = weeklyHours / 7;
  const totalDaysNeeded = Math.round(netHoursNeeded / averageDailyTime);
  const totalMonthsNeeded = Math.max(1, Math.round(totalDaysNeeded / 30));

  // Dynamic Month-by-Month Schedule generation (Task 6 - Plateau embedded)
  const generateMonthlySteps = () => {
    const steps = [];
    const isVocabWeak = weakness === 'vocab';
    const isGrammarWeak = weakness === 'grammar';
    const isReadingWeak = weakness === 'reading';
    const isListeningWeak = weakness === 'listening';

    if (totalMonthsNeeded <= 2) {
      steps.push({
        phase: isEn ? 'Phase 1: Heavy Intake & Vocab' : '第1フェーズ：超特急インプット＆基礎固め',
        focus: isEn ? 'Kanji, Vocab & Grammar Core Patterns' : '必須語彙・漢字の暗記と基本文法パターンのインプット',
        actionJa: isVocabWeak ? '最も苦手な語彙のカード暗記を毎日50語強制実行。' : '基礎機能語（文法）の意味接続パターンを総ざらい。',
        actionEn: isVocabWeak ? 'Force memorize 50 core vocab cards daily.' : 'Review all high-frequency functional grammar connections.',
        lessonLink: isVocabWeak ? `/guide/jlpt-${targetLevel.toLowerCase()}-vocab` : `/guide/jlpt-${targetLevel.toLowerCase()}-grammar`
      });
      steps.push({
        phase: isEn ? 'Phase 2: Speed Practice & Mock Exams' : '第2フェーズ：実戦時間配分＆直前模試アタック',
        focus: isEn ? 'Reading pacing, listening and simulated mock exams' : '読解のタイムマネジメント、聴解の先聞き、および本番模試',
        actionJa: isReadingWeak ? '読解の「2分損切りルール」をゲームで叩き込み、スピードを最適化。' : 'リスニングの即時応答・課題理解の「過去の忘却ルール」を徹底。',
        actionEn: isReadingWeak ? 'Train "20s cutoff" in reading with pressure trainer to save speed.' : 'Enforce listening "forget past slips" rule in mock simulations.',
        lessonLink: isReadingWeak ? `/guide/jlpt-pressure-trainer` : `/guide/jlpt-score-predictor`
      });
    } else {
      const m1 = Math.round(totalMonthsNeeded * 0.3);
      const m2 = Math.round(totalMonthsNeeded * 0.7);

      steps.push({
        phase: `Month 1 - ${m1} (${isEn ? 'Foundation' : '基礎構築期'})`,
        focus: isEn ? 'Systematic Kanji list and high-frequency grammar blocks' : '語彙・必須漢字100％習得と機能語インプット',
        actionJa: isVocabWeak ? '最優先でN5〜現在のレベル의漢字語彙をProject Eagleで総ざらい。' : '文法の「星マーク並び替え」に直結する助詞・名詞接続をマスター。',
        actionEn: isVocabWeak ? 'Thoroughly review all kanji/vocab cards from N5 up to current level.' : 'Master particles and noun connections directly tested in Star Scrambles.',
        lessonLink: `/guide/jlpt-${targetLevel.toLowerCase()}-kanji`
      });
      
      // Plateau warning inserted in Phase 2 (Task 6)
      steps.push({
        phase: `Month ${m1 + 1} - ${m2} (${isEn ? 'Core Application' : '読解・聴解攻略期'})`,
        focus: isEn ? 'Long passage comprehension and ear training' : '中長文読解スキャニングと聴解スクリプト追尾',
        actionJa: isReadingWeak ? '長文読解（段落中心文マーク法）と情報検索のスキャニングを毎日1題実行。' : '聴解の「発話表現・即時応答」の聞き分けパターンを耳に染み込ませる。',
        actionEn: isReadingWeak ? 'Solve 1 long passage daily using paragraph-topic underlining method.' : 'Immerse your ears in quick response patterns and verbal arrows.',
        lessonLink: `/guide/jlpt-${targetLevel.toLowerCase()}-reading`,
        plateauAlert: true // Task 6 flag
      });

      steps.push({
        phase: `Month ${m2 + 1} - ${totalMonthsNeeded} (${isEn ? 'Final Blitz' : '直前総仕上げ・本番模擬'})`,
        focus: isEn ? 'Full simulated mock exams and time pressure coaching' : '各大問時間配分の最適化と本番模試アタック',
        actionJa: '「合格時間配分シミュレーター」で各大問の持ち時間を頭に刻み、自己採点予測器で合格圏内を安定化。',
        actionEn: 'Lock your sectional paces via Pacing Calculator, and stabilize your pass rate with Score Predictor.',
        lessonLink: `/guide/jlpt-score-predictor`
      });
    }
    return steps;
  };

  const steps = generateMonthlySteps();

  // Dynamic Daily 3 Tasks Generator
  const generateDailyTasks = () => {
    const tasks = [];
    if (weakness === 'vocab' || studyStyle === 'balanced') {
      tasks.push({
        id: 1,
        ja: `Project Eagleで${targetLevel}語彙カードを${weekdayTime === 0.5 ? '15枚' : weekdayTime === 1 ? '30枚' : '50枚'}スキャン暗記する`,
        en: `Memorize ${weekdayTime === 0.5 ? '15' : weekdayTime === 1 ? '30' : '50'} target ${targetLevel} vocab cards on Project Eagle`
      });
    } else {
      tasks.push({
        id: 1,
        ja: `Project Eagleの${targetLevel}読解スピード演習を1パッセージ解く`,
        en: `Solve 1 fast-reading passage for ${targetLevel} on Project Eagle`
      });
    }

    if (weakness === 'grammar' || studyStyle === 'weakness') {
      tasks.push({
        id: 2,
        ja: `${targetLevel}文法の「星マーク並び替え」模擬クイズを5問クリアする`,
        en: `Complete 5 simulated scrambled sentence questions for ${targetLevel}`
      });
    } else {
      tasks.push({
        id: 2,
        ja: `${targetLevel}必須機能語の解説＆模擬レッスンを1回履修する`,
        en: `Study 1 functional grammar connection pattern for ${targetLevel}`
      });
    }

    if (studyTimeframe === 'morning') {
      tasks.push({
        id: 3,
        ja: '朝一番のフレッシュな脳で「試験直前凡ミス回避リスト」を3項目チェックする',
        en: 'Review 3 bullet points on the Careless Mistake Prevention Checklist first thing in the morning'
      });
    } else if (studyTimeframe === 'weekend') {
      tasks.push({
        id: 3,
        ja: '本番の焦り克服のため「プレッシャーメンタル攻略ゲーム」に1回アタックする',
        en: 'Play the Mental Pressure Strategy Game once to conquer test anxiety'
      });
    } else {
      tasks.push({
        id: 3,
        ja: '「合格自己採点＆スコア予測予測器」に目標正答数を入力して合格圏内をシミュレートする',
        en: 'Input your goal answers into the Score Predictor to simulate passing status'
      });
    }

    return tasks;
  };

  const dailyTasks = generateDailyTasks();
  const checkedCount = [task1Checked, task2Checked, task3Checked].filter(Boolean).length;
  const progressPercent = Math.round((checkedCount / 3) * 100);

  // Dynamic Haruka Mentoring Advisor Messages
  const getHarukaAdvice = () => {
    if (isEn) {
      let msg = `Hi there! I am Haruka, your AI Proctor. Looking at your plan for ${targetLevel}, you need about ${totalDaysNeeded} study days. `;
      if (studyStyle === 'weakness') {
        msg += `Since you are focusing heavily on overcoming your weakness in "${weakness}", you should prioritize scanning patterns over pure rote vocabulary. `;
      } else {
        msg += `Your balanced approach is beautiful. Consistent practice is the ultimate key! `;
      }
      if (studyTimeframe === 'morning') {
        msg += `Starting your day with a quick morning review is scientifically proven to boost long-term memory integration by 25%. Keep it up!`;
      } else {
        msg += `Studying before bedtime makes sleeping a powerful memory consolidation period. You got this, let's pass together!`;
      }
      return msg;
    } else {
      let msg = `こんにちは！Project EagleのAIプロ講師ハルカです。あなたの【${targetLevel}合格プラン】を分析しました。合格に必要な期間は【${totalMonthsNeeded}ヶ月】ですね！`;
      if (studyStyle === 'weakness') {
        msg += ` 最大の弱点である「${weakness === 'reading' ? '読解' : weakness === 'listening' ? '聴解' : weakness === 'vocab' ? '語彙漢字' : '文法'}」の克服を最優先にするため、Project Eagleの特化解説を毎日2つ読み進めるのが最短ルートです。`;
      } else if (studyStyle === 'strength') {
        msg += ` 得意分野をさらに伸ばして合計得点を引き上げる戦術ですね！得意なパートのマーク速度を極限まで高めて、時間を貯金しましょう。`;
      } else {
        msg += ` バランス型の学習は、JLPT特有の「足切り（セクション最低基準点）」を完全に回避する最も安全な王道戦略です。`;
      }

      if (studyTimeframe === 'morning') {
        msg += ` 朝のフレッシュな時間帯に15分だけ勉強を組み込むことで、記憶への定着率が25%アップします。朝の合格ルーティンにしましょう！`;
      } else if (studyTimeframe === 'night') {
        msg += ` 夜寝る前の30分は脳の記憶整理ゴールデンタイム。布団に入る直前に語彙カードをスキャンするのが極めて効果的ですよ。一緒に合格しましょう！`;
      } else {
        msg += ` 週末にまとまった時間を確保するスタイルですね。平日は1日10分の復習だけを挟んで記憶を繋ぎ止め、週末に実戦ゲームを一気に解きましょう！`;
      }
      return msg;
    }
  };

  const harukaAdviceText = getHarukaAdvice();

  // Export to standard .ics file (Task 7 リマインダー通知 ＆ Task 4 URL動的挿入)
  const handleExportIcs = () => {
    let icsContent = "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Project Eagle//Study Planner//EN\nCALSCALE:GREGORIAN\nMETHOD:PUBLISH\n";
    const today = new Date();

    steps.forEach((step, idx) => {
      const eventStart = new Date(today.getFullYear(), today.getMonth() + idx, today.getDate());
      const eventEnd = new Date(today.getFullYear(), today.getMonth() + idx + 1, today.getDate());

      const formatIcsDate = (date) => {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}${m}${d}`;
      };

      const summary = isEn ? `[Project Eagle] JLPT ${targetLevel} Study Plan: ${step.phase}` : `【Project Eagle】JLPT ${targetLevel}対策: ${step.phase}`;
      
      // Task 4: URL動的挿入
      const rawDesc = isEn 
        ? `Focus Area: ${step.focus}\nRecommended Action: ${step.actionEn}\nPractice Page: https://soya-eagle-online.web.app${step.lessonLink}`
        : `集中分野: ${step.focus}\n推奨行動: ${step.actionJa}\n学習ページ: https://soya-eagle-online.web.app${step.lessonLink}`;
      
      const description = rawDesc.replace(/\n/g, "\\n");

      icsContent += "BEGIN:VEVENT\n";
      icsContent += `DTSTART;VALUE=DATE:${formatIcsDate(eventStart)}\n`;
      icsContent += `DTEND;VALUE=DATE:${formatIcsDate(eventEnd)}\n`;
      icsContent += `SUMMARY:${summary}\n`;
      icsContent += `DESCRIPTION:${description}\n`;
      
      // Task 7: 15分前のリマインダー通知アラーム
      icsContent += "BEGIN:VALARM\nTRIGGER:-PT15M\nACTION:DISPLAY\nDESCRIPTION:Project Eagle Reminder\nEND:VALARM\n";
      
      icsContent += "STATUS:CONFIRMED\n";
      icsContent += "SEQUENCE:0\n";
      icsContent += "TRANSP:TRANSPARENT\n";
      icsContent += "END:VEVENT\n";
    });

    icsContent += "END:VCALENDAR";

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `project_eagle_jlpt_${targetLevel}_roadmap.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShareDeclaration = () => {
    const text = isEn 
      ? `I declare to pass JLPT ${targetLevel} in ${totalMonthsNeeded} months using Project Eagle study plans! 🦅 #ProjectEaglePassDeclaration`
      : `Project Eagleで学習計画を自動生成！私は${totalMonthsNeeded}ヶ月で【JLPT ${targetLevel}】に絶対合格することをここに宣言します！ 🦅 #ProjectEagle合格宣言`;
    const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent('https://soya-eagle-online.web.app')}`;
    window.open(shareUrl, '_blank');
  };

  const resetRoadmap = () => {
    setRoadmapGenerated(false);
    setTask1Checked(false);
    setTask2Checked(false);
    setTask3Checked(false);
    localStorage.removeItem('jlpt_task1');
    localStorage.removeItem('jlpt_task2');
    localStorage.removeItem('jlpt_task3');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)', fontFamily: '"Inter", Arial, sans-serif' }}>
      
      {/* CSS Confetti Styles & Pulse & Printing (Task 3) */}
      <style>{`
        @keyframes confettiFall {
          0% { transform: translateY(-50px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
        }
        .confetti-piece {
          position: fixed;
          top: -20px;
          width: 10px;
          height: 15px;
          border-radius: 2px;
          animation: confettiFall 4s linear forwards;
          z-index: 99999;
        }
        @media print {
          /* Task 82: Pure white bg, pure black text */
          body, div, h1, h2, h3, h4, p, span, li, label, textarea, select {
            background-color: #ffffff !important;
            background: #ffffff !important;
            color: #000000 !important;
            border-color: #000000 !important;
            text-shadow: none !important;
            box-shadow: none !important;
          }
          /* Task 81: Prevent card tearing */
          .print-black-text {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            border: 1px solid #000000 !important;
            margin-bottom: 20px !important;
            background: #ffffff !important;
          }
          /* Hide non-printable elements */
          header, 
          button, 
          footer,
          .no-print,
          .breadcrumb-area,
          .btn-scale {
            display: none !important;
          }
          .print-full-width {
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
            border: none !important;
          }
          /* Task 83: Print footer signature */
          .print-only-footer {
            display: block !important;
            position: fixed;
            bottom: 0;
            left: 0;
            width: 100%;
            text-align: center;
            font-size: 9pt !important;
            color: #000000 !important;
            border-top: 1px solid #000000 !important;
            padding-top: 5px !important;
          }
          /* Task 85: A4 fit margin */
          @page {
            size: A4;
            margin: 15mm 15mm 20mm 15mm;
          }
          /* Task 86: Empty checkbox for handwrite */
          input[type="checkbox"] {
            display: none !important;
          }
          .checklist-checkbox::before {
            content: "□ " !important;
            font-size: 14pt !important;
            font-family: monospace !important;
          }
          .checklist-checkbox-checked::before {
            content: "☑ " !important;
            font-size: 14pt !important;
            font-family: monospace !important;
          }
          /* Task 87: URL dynamic exposure */
          a::after {
            content: " (" attr(href) ")" !important;
            font-size: 85% !important;
            color: #333333 !important;
          }
          /* Task 89: Stop animations */
          * {
            animation: none !important;
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* Confetti effect DOM (Task 3) */}
      <AnimatePresence>
        {showConfetti && (
          <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 99999 }}>
            {[...Array(40)].map((_, i) => {
              const colors = ['#3498db', '#f1c40f', '#2ecc71', '#e74c3c', '#9b59b6'];
              const randomColor = colors[Math.floor(Math.random() * colors.length)];
              const randomLeft = Math.random() * 100;
              const randomDelay = Math.random() * 1.5;
              const randomSpeed = 2 + Math.random() * 2;
              return (
                <div
                  key={i}
                  className="confetti-piece"
                  style={{
                    backgroundColor: randomColor,
                    left: `${randomLeft}%`,
                    animationDelay: `${randomDelay}s`,
                    animationDuration: `${randomSpeed}s`
                  }}
                />
              );
            })}
            <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} style={{ position: 'fixed', top: '40%', left: '50%', transform: 'translate(-50%, -50%)', background: 'rgba(46, 204, 113, 0.95)', padding: '20px 40px', borderRadius: '24px', color: '#fff', fontSize: '1.25rem', fontWeight: '900', boxShadow: '0 8px 32px rgba(0,0,0,0.2)', pointerEvents: 'auto', textAlign: 'center' }}>
              {isEn ? '🌟 Daily Missions Complete! 🌟' : '🌟 今日のタスク全クリア！ 🌟'}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="no-print" style={{ padding: '16px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--card-border)', background: 'var(--card-bg)' }}>
        <div style={{ fontSize: '1.4rem', fontWeight: '900', cursor: 'pointer' }} onClick={() => navigate('/')}>🦅 Project Eagle</div>
        <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: 'linear-gradient(135deg, var(--primary), #00A6DF)', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '20px', fontWeight: '800', cursor: 'pointer' }}>
          {isEn ? 'Practice Free →' : '無料で練習する →'}
        </button>
      </header>

      <div className="print-full-width" style={{ maxWidth: '850px', margin: '0 auto', padding: '50px 20px 80px' }}>
        
        {/* Breadcrumb & Switcher */}
        <div className="breadcrumb-area" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '35px', fontSize: '0.9rem', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>🏠 Home</span>
            <span>/</span>
            <span style={{ cursor: 'pointer' }} onClick={() => navigate(isEn ? '/guide/jlpt-en' : '/guide/jlpt')}>{isEn ? 'JLPT Guide' : 'JLPT総合ガイド'}</span>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{isEn ? 'Study Roadmap' : '学習ロードマップ'}</span>
          </div>

          <button
            onClick={() => navigate(isEn ? '/guide/jlpt-study-roadmap' : '/guide/jlpt-study-roadmap-en')}
            style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer' }}
          >
            🌐 {isEn ? '日本語版を読む' : 'Read in English'}
          </button>
        </div>

        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: '45px' }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '15px' }}>🗺️</div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '16px', background: 'linear-gradient(135deg, var(--text-primary), var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {isEn ? 'AI JLPT Study Roadmap Generator' : 'AI JLPT 合格保証学習ロードマップ生成器'}
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
            {isEn ? 'Unlock your personalized, day-by-day pass strategy. Sync to your calendar, track daily tasks, and declare your commitment.' : 'あなただけの合格への最短ルートを自動生成！目標レベル、実力、弱点に加え「朝・夜型」「学習姿勢」を考慮したデイリータスクとカレンダー連携を完備。'}
          </p>
        </div>

        {/* Input Configuration Panel */}
        {!roadmapGenerated ? (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '30px', boxShadow: '0 8px 32px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px', marginBottom: '30px' }}>
              
              {/* Target Level */}
              <div>
                <label style={{ display: 'block', fontWeight: '800', fontSize: '0.9rem', marginBottom: '10px', color: 'var(--text-muted)' }}>
                  🎯 {isEn ? '1. Target JLPT Level' : '1. 目標の受験レベル'}
                </label>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {['N5', 'N4', 'N3', 'N2', 'N1'].map(lvl => (
                    <button
                      key={lvl}
                      onClick={() => setTargetLevel(lvl)}
                      style={{
                        flex: 1, padding: '10px 0', borderRadius: '10px', border: targetLevel === lvl ? 'none' : '1px solid var(--card-border)',
                        background: targetLevel === lvl ? 'var(--primary)' : 'var(--bg-color)',
                        color: targetLevel === lvl ? '#fff' : 'var(--text-primary)',
                        fontWeight: '800', cursor: 'pointer', transition: 'all 0.2s', fontSize: '0.85rem'
                      }}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Current Level */}
              <div>
                <label style={{ display: 'block', fontWeight: '800', fontSize: '0.9rem', marginBottom: '10px', color: 'var(--text-muted)' }}>
                  📈 {isEn ? '2. Current Estimated Level' : '2. 現在の実力（合格済みレベル）'}
                </label>
                <select
                  value={currentLevel}
                  onChange={(e) => setCurrentLevel(e.target.value)}
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', background: 'var(--bg-color)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', fontWeight: '800', outline: 'none' }}
                >
                  <option value="Zero">{isEn ? 'Zero (Complete Beginner)' : '未受験・初学者'}</option>
                  <option value="N5">JLPT N5</option>
                  <option value="N4">JLPT N4</option>
                  <option value="N3">JLPT N3</option>
                  <option value="N2">JLPT N2</option>
                </select>
              </div>

              {/* Weekday Study Time (Task 8) */}
              <div>
                <label style={{ display: 'block', fontWeight: '800', fontSize: '0.9rem', marginBottom: '10px', color: 'var(--text-muted)' }}>
                  ⏳ {isEn ? '3. Weekday Study Time' : '3. 平日の勉強時間'}
                </label>
                <select
                  value={weekdayTime}
                  onChange={(e) => setWeekdayTime(Number(e.target.value))}
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', background: 'var(--bg-color)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', fontWeight: '800', outline: 'none' }}
                >
                  <option value={0.5}>{isEn ? '30 minutes' : '30分'}</option>
                  <option value={1.0}>{isEn ? '1 hour' : '1時間'}</option>
                  <option value={2.0}>{isEn ? '2 hours' : '2時間'}</option>
                  <option value={3.0}>{isEn ? '3 hours+' : '3時間以上'}</option>
                </select>
              </div>

              {/* Weekend Study Time (Task 8) */}
              <div>
                <label style={{ display: 'block', fontWeight: '800', fontSize: '0.9rem', marginBottom: '10px', color: 'var(--text-muted)' }}>
                  🔥 {isEn ? '4. Weekend Study Time' : '4. 週末の勉強時間'}
                </label>
                <select
                  value={weekendTime}
                  onChange={(e) => setWeekendTime(Number(e.target.value))}
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', background: 'var(--bg-color)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', fontWeight: '800', outline: 'none' }}
                >
                  <option value={1.0}>{isEn ? '1 hour' : '1時間'}</option>
                  <option value={2.0}>{isEn ? '2 hours' : '2時間'}</option>
                  <option value={3.0}>{isEn ? '3 hours' : '3時間'}</option>
                  <option value={4.0}>{isEn ? '4 hours+' : '4時間以上'}</option>
                </select>
              </div>

              {/* Major Weakness */}
              <div>
                <label style={{ display: 'block', fontWeight: '800', fontSize: '0.9rem', marginBottom: '10px', color: 'var(--text-muted)' }}>
                  ⚠️ {isEn ? '5. Biggest Weakness' : '5. 最も苦手な分野'}
                </label>
                <select
                  value={weakness}
                  onChange={(e) => setWeakness(e.target.value)}
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', background: 'var(--bg-color)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', fontWeight: '800', outline: 'none' }}
                >
                  <option value="vocab">{isEn ? 'Vocabulary & Kanji' : '文字・語彙・漢字'}</option>
                  <option value="grammar">{isEn ? 'Grammar & Patterns' : '文法・機能語'}</option>
                  <option value="reading">{isEn ? 'Reading Comprehension' : '読解 (長文読解)'}</option>
                  <option value="listening">{isEn ? 'Listening Comprehension' : '聴解 (リスニング)'}</option>
                </select>
              </div>

              {/* Study Style */}
              <div>
                <label style={{ display: 'block', fontWeight: '800', fontSize: '0.9rem', marginBottom: '10px', color: 'var(--text-muted)' }}>
                  🦁 {isEn ? '6. Learning Strategy' : '6. 最優先学習戦略'}
                </label>
                <select
                  value={studyStyle}
                  onChange={(e) => setStudyStyle(e.target.value)}
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', background: 'var(--bg-color)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', fontWeight: '800', outline: 'none' }}
                >
                  <option value="weakness">{isEn ? 'Focus Heavily on Weaknesses' : '弱点・苦手分野の集中補強'}</option>
                  <option value="strength">{isEn ? 'Boost Strength Parts Higher' : '得意パートを伸ばして加点'}</option>
                  <option value="balanced">{isEn ? 'All-round Balanced Safety' : '全体バランス重視で足切り回避'}</option>
                </select>
              </div>

              {/* Study Timeframe */}
              <div>
                <label style={{ display: 'block', fontWeight: '800', fontSize: '0.9rem', marginBottom: '10px', color: 'var(--text-muted)' }}>
                  🌅 {isEn ? '7. Best Study Timeframe' : '7. 主な勉強時間帯'}
                </label>
                <select
                  value={studyTimeframe}
                  onChange={(e) => setStudyTimeframe(e.target.value)}
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', background: 'var(--bg-color)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', fontWeight: '800', outline: 'none' }}
                >
                  <option value="morning">{isEn ? 'Morning Session (Highly Focused)' : '朝一番・午前（超集中型）'}</option>
                  <option value="night">{isEn ? 'Before Bed (Memory Consolidation)' : '夜寝る前・深夜（暗記特化型）'}</option>
                  <option value="weekend">{isEn ? 'Weekend Warrior (Heavy Study)' : '週末まとまった時間で勝負'}</option>
                </select>
              </div>

            </div>

            <div style={{ textAlign: 'center' }}>
              <button
                onClick={() => setRoadmapGenerated(true)}
                className="btn-scale"
                style={{
                  background: 'linear-gradient(135deg, var(--primary), #00A6DF)', color: '#fff', border: 'none',
                  padding: '16px 50px', borderRadius: '28px', fontWeight: '900', fontSize: '1.1rem', cursor: 'pointer'
                }}
              >
                🗺️ {isEn ? 'Generate My Premium Planner' : 'ロードマップを自動生成する ➔'}
              </button>
            </div>
          </motion.div>
        ) : (
          /* Generated Roadmap Output State */
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}>
            
            {/* Quick Metrics & COUNTDOWN CARD & STREAK (Task 1) */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px', marginBottom: '35px' }}>
              
              {/* Target Level */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '20px', padding: '20px 24px', textAlign: 'center' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                  🎯 {isEn ? 'TARGET LEVEL' : '合格目標レベル'}
                </span>
                <span style={{ fontSize: '2.2rem', fontWeight: '900', color: 'var(--primary)' }}>
                  {targetLevel}
                </span>
                <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {isEn ? `Weekday: ${weekdayTime}h | Weekend: ${weekendTime}h` : `平日:${weekdayTime}h | 週末:${weekendTime}h`}
                </span>
              </div>

              {/* Total Months */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '20px', padding: '20px 24px', textAlign: 'center' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                  🏁 {isEn ? 'STUDY SCHEDULE' : '合格スケジュール期間'}
                </span>
                <span style={{ fontSize: '2rem', fontWeight: '900', color: 'var(--text-primary)' }}>
                  {totalMonthsNeeded} <span style={{ fontSize: '1.1rem', fontWeight: 'normal' }}>{isEn ? 'Months' : 'ヶ月'}</span>
                </span>
                <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {isEn ? `Based on ${totalDaysNeeded} days` : `必要日数目安: 約${totalDaysNeeded}日`}
                </span>
              </div>

              {/* COUNTDOWN TIMER */}
              <div style={{ background: 'linear-gradient(135deg, rgba(230,126,34,0.1) 0%, rgba(230,126,34,0.02) 100%)', border: '1px solid rgba(230,126,34,0.25)', borderRadius: '20px', padding: '20px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: '800', color: '#e67e22', display: 'block', marginBottom: '4px' }}>
                  ⏳ {isEn ? 'NEXT JLPT EXAM' : '次回のJLPT本番まで'}
                </span>
                <span style={{ fontSize: '2rem', fontWeight: '900', color: '#e67e22' }}>
                  {daysLeft} <span style={{ fontSize: '1.1rem', fontWeight: 'normal' }}>{isEn ? 'Days' : '日'}</span>
                </span>
                <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {isEn ? 'Calculated automatically' : '次回試験日に向けて自動逆算'}
                </span>
                <span style={{ position: 'absolute', top: '10px', right: '10px', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#e67e22', display: 'block', animation: 'pulse 1.5s infinite' }} />
              </div>

              {/* STREAK COUNTER CARD (Task 1) */}
              <div style={{ background: 'linear-gradient(135deg, rgba(46,204,113,0.1) 0%, rgba(46,204,113,0.02) 100%)', border: '1px solid rgba(46,204,113,0.25)', borderRadius: '20px', padding: '20px 24px', textAlign: 'center' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: '800', color: '#2ecc71', display: 'block', marginBottom: '4px' }}>
                  🔥 {isEn ? 'STUDY STREAK' : '連続学習日数'}
                </span>
                <span style={{ fontSize: '2.2rem', fontWeight: '900', color: '#2ecc71' }}>
                  {streak} <span style={{ fontSize: '1.1rem', fontWeight: 'normal' }}>{isEn ? 'Days' : '日'}</span>
                </span>
                <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {isEn ? 'Daily commitment!' : '毎日アクセスで成長！'}
                </span>
              </div>
            </div>

            {/* SVG MOTIVATION WAVE GRAPH (Task 5) */}
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '24px 30px', marginBottom: '35px' }}>
              <h3 style={{ margin: '0 0 15px 0', fontSize: '1.1rem', fontWeight: '900', color: 'var(--text-primary)' }}>
                📈 {isEn ? 'Learning Motivation & Plateau Wave' : '合格までのモチベーション予測波動曲線'}
              </h3>
              <div style={{ width: '100%', height: '100px', background: 'rgba(0,0,0,0.1)', borderRadius: '12px', padding: '10px', position: 'relative' }}>
                <svg viewBox="0 0 800 100" width="100%" height="100%" preserveAspectRatio="none">
                  {/* Wave Line */}
                  <motion.path
                    d="M 0,50 Q 200,10 400,70 T 800,20"
                    fill="none"
                    stroke="url(#motivationGrad)"
                    strokeWidth="4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: 'easeInOut' }}
                  />
                  {/* Definitions for gradient */}
                  <defs>
                    <linearGradient id="motivationGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="var(--primary)" />
                      <stop offset="50%" stopColor="#e74c3c" /> {/* Plateau drop */}
                      <stop offset="100%" stopColor="#2ecc71" /> {/* Safe pass */}
                    </linearGradient>
                  </defs>
                  
                  {/* Dots & Labels */}
                  <circle cx="200" cy="30" r="5" fill="var(--primary)" />
                  <circle cx="400" cy="70" r="5" fill="#e74c3c" /> {/* Plateau dot */}
                  <circle cx="650" cy="35" r="5" fill="#2ecc71" />

                  {/* Text Labels */}
                  <text x="30" y="30" fill="var(--text-muted)" fontSize="10">{isEn ? 'Start Focus' : '意気込み期'}</text>
                  <text x="350" y="90" fill="#e74c3c" fontSize="10" fontWeight="bold">{isEn ? 'Plateau Wave (Month 2)' : '停滞期（2ヶ月目付近の壁）'}</text>
                  <text x="640" y="20" fill="#2ecc71" fontSize="10" fontWeight="bold">{isEn ? 'Final Blitz' : '直前ラストスパート'}</text>
                </svg>
              </div>
            </div>

            {/* INTERACTIVE DAILY TASK TRACKER CARD */}
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '24px 30px', marginBottom: '35px', boxShadow: '0 8px 32px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', flexWrap: 'wrap', gap: '10px' }}>
                <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: '900', color: 'var(--text-primary)' }}>
                  ✅ {isEn ? "Today's Dynamic Action List" : "今日の特化型デイリー学習タスク"}
                </h3>
                <span style={{ background: progressPercent === 100 ? 'var(--primary)' : 'var(--bg-color)', color: progressPercent === 100 ? '#fff' : 'var(--text-secondary)', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: '800' }}>
                  {progressPercent === 100 ? (isEn ? '🎉 All Done!' : '🎉 本日分完了！') : `${progressPercent}%`}
                </span>
              </div>

              {/* Progress bar */}
              <div style={{ height: '8px', background: 'var(--bg-color)', borderRadius: '4px', overflow: 'hidden', marginBottom: '20px' }}>
                <motion.div initial={{ width: 0 }} animate={{ width: `${progressPercent}%` }} transition={{ duration: 0.4 }} style={{ height: '100%', background: 'linear-gradient(90deg, var(--primary), #00A6DF)', borderRadius: '4px' }} />
              </div>

              {/* Checklist list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {dailyTasks.map((t, idx) => {
                  const checked = idx === 0 ? task1Checked : idx === 1 ? task2Checked : task3Checked;
                  const setChecked = idx === 0 ? setTask1Checked : idx === 1 ? setTask2Checked : setTask3Checked;

                  return (
                    <label key={t.id} className={checked ? "checklist-checkbox-checked" : "checklist-checkbox"} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', cursor: 'pointer', padding: '10px 14px', borderRadius: '12px', background: checked ? 'rgba(52,152,219,0.05)' : 'var(--bg-color)', border: '1px solid var(--card-border)', transition: 'all 0.2s' }}>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => setChecked(e.target.checked)}
                        style={{ marginTop: '3px', cursor: 'pointer', width: '18px', height: '18px', accentColor: 'var(--primary)' }}
                      />
                      <span className="checkbox-text" style={{ fontSize: '0.92rem', color: checked ? 'var(--text-muted)' : 'var(--text-primary)', textDecoration: checked ? 'line-through' : 'none', lineHeight: 1.4, fontWeight: checked ? '500' : '700' }}>
                        {isEn ? t.en : t.ja}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* HARUKA PERSONALIZED ADVICE CARD */}
            <div className="print-black-text" style={{ background: 'linear-gradient(135deg, rgba(142,68,173,0.08) 0%, rgba(142,68,173,0.02) 100%)', border: '1px solid rgba(142,68,173,0.2)', borderRadius: '24px', padding: '24px 30px', marginBottom: '35px', display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center' }}>
              <div style={{ fontSize: '2.5rem', textAlign: 'center', width: '60px' }}>👩‍🏫</div>
              <div style={{ flex: 1, minWidth: '260px' }}>
                <span style={{ fontWeight: '900', fontSize: '0.85rem', color: '#8e44ad', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '4px' }}>
                  {isEn ? 'AI Proctor Mentoring Message' : 'プロ講師ハルカのパーソナライズ指導'}
                </span>
                <p style={{ margin: 0, fontSize: '0.94rem', color: 'var(--text-secondary)', lineHeight: 1.6, fontWeight: '600' }}>
                  {harukaAdviceText}
                </p>
              </div>
            </div>

            {/* Timeline Steps Card */}
            <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '20px', color: 'var(--text-primary)' }}>
              🧭 {isEn ? 'Step-by-Step Personalized Timeline' : '1ヶ月ごとの学習スケジュール計画表'}
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '35px' }}>
              {steps.map((step, idx) => (
                <div key={idx} className="print-black-text" style={{ position: 'relative', background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '20px', padding: '24px 30px', borderLeft: `6px solid ${idx === 0 ? 'var(--primary)' : idx === 1 ? '#e67e22' : '#2ecc71'}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
                  <div style={{ flex: 1, minWidth: '280px' }}>
                    <span style={{ fontWeight: '900', fontSize: '1.1rem', color: 'var(--text-primary)', display: 'block', marginBottom: '6px' }}>
                      {step.phase}
                    </span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '800', display: 'block', marginBottom: '8px' }}>
                      🎯 {isEn ? 'Focus Area: ' : '集中対策：'}{step.focus}
                    </span>
                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.6 }}>
                      {isEn ? step.actionEn : step.actionJa}
                    </p>

                    {/* PLATEAU CRITICAL ALERT BOX (Task 6) */}
                    {step.plateauAlert && (
                      <div style={{ marginTop: '15px', background: 'rgba(231,76,60,0.08)', border: '1px solid rgba(231,76,60,0.2)', padding: '14px', borderRadius: '12px' }}>
                        <span style={{ color: '#e74c3c', fontWeight: '900', fontSize: '0.88rem', display: 'block', marginBottom: '4px' }}>
                          ⚠️ {isEn ? 'Mascot Haruka Alert: Mind the 2-Month Plateau!' : 'ハルカ警報：2ヶ月目付近の「学習停滞期の壁」に注意！'}
                        </span>
                        <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5, display: 'block' }}>
                          {isEn 
                            ? 'Learning plateau happens to everyone around week 5-8. Avoid getting stuck on hard kanji; bypass difficult reading using the 2-min rule and build confidence by keeping daily streaks.'
                            : '学習開始から5〜8週間目は脳の知識整理期（停滞期）に入り、スコアが伸び悩む傾向があります。難しい読解文は完璧に読もうとせず「2分損切り」で飛ばし、毎日語彙カードをスキャンして習慣（Streak）を維持することに注力しましょう。'}
                        </span>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => navigate(step.lessonLink)}
                    className="btn-scale"
                    style={{
                      background: 'var(--bg-color)', border: '1px solid var(--card-border)', color: 'var(--text-primary)',
                      padding: '10px 22px', borderRadius: '16px', fontWeight: '800', fontSize: '0.88rem', cursor: 'pointer'
                    }}
                  >
                    📖 {isEn ? 'Open Tutorial' : '解説を開く'}
                  </button>
                </div>
              ))}
            </div>

            {/* DAILY STUDY MEMO BOX (Task 2) */}
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '24px 30px', marginBottom: '35px' }}>
              <h3 style={{ margin: '0 0 10px 0', fontSize: '1.15rem', fontWeight: '900', color: 'var(--text-primary)' }}>
                📝 {isEn ? 'My Daily Study Achievement Log' : '学習達成ノート（日次記録メモ）'}
              </h3>
              <textarea
                value={studyMemo}
                onChange={(e) => setStudyMemo(e.target.value)}
                placeholder={isEn ? 'Write down your study notes or questions you made mistakes on today...' : '今日学習したことや、間違えた漢字・文法パターン、気づきなどをメモして蓄積しましょう（自動保存されます）...'}
                style={{ width: '100%', height: '120px', padding: '12px', borderRadius: '12px', border: '1px solid var(--card-border)', background: 'var(--bg-color)', color: 'var(--text-primary)', fontFamily: 'monospace', outline: 'none', resize: 'vertical', fontSize: '0.9rem', lineHeight: 1.5 }}
              />
            </div>

            {/* EXTREME INTERACTIVE BUTTONS CARD */}
            <div className="no-print" style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', marginBottom: '35px' }}>
              {/* Calendar Sync Button */}
              <button
                onClick={handleExportIcs}
                className="btn-scale"
                style={{
                  flex: 1, minWidth: '220px', background: 'linear-gradient(135deg, #27ae60, #2ecc71)', color: '#fff', border: 'none',
                  padding: '14px 24px', borderRadius: '20px', fontWeight: '900', fontSize: '0.94rem', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                }}
              >
                📅 {isEn ? 'Sync Calendar (.ics)' : 'カレンダーに同期 (.ics出力)'}
              </button>

              {/* Print Button (Task 90) */}
              <button
                onClick={() => setShowPrintMockup(true)}
                className="btn-scale"
                style={{
                  flex: 1, minWidth: '220px', background: 'linear-gradient(135deg, #00f2fe, #4facfe)', border: 'none', color: '#111633',
                  padding: '14px 24px', borderRadius: '20px', fontWeight: '900', fontSize: '0.94rem', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  boxShadow: '0 4px 15px rgba(0, 242, 254, 0.3)'
                }}
              >
                🖨️ {isEn ? 'Print Roadmap (PDF)' : '予定表を印刷・PDF保存'}
              </button>
            </div>

            {/* Viral declaration Box */}
            <div className="print-black-text" style={{ background: 'linear-gradient(135deg, rgba(52,152,219,0.1) 0%, rgba(52,152,219,0.02) 100%)', border: '1px solid rgba(52,152,219,0.25)', borderRadius: '24px', padding: '30px', textAlign: 'center', marginBottom: '35px' }}>
              <span style={{ fontSize: '2rem', display: 'block', marginBottom: '10px' }}>🦅</span>
              <h3 style={{ margin: '0 0 10px 0', fontSize: '1.2rem', fontWeight: '900', color: 'var(--text-primary)' }}>
                📢 {isEn ? 'Declare Your Pass & Boost Commitment!' : '合格宣言をしてモチベーションを固定しよう！'}
              </h3>
              <p style={{ margin: '0 0 25px 0', color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.6, maxWidth: '500px', margin: '0 auto 25px' }}>
                {isEn ? 'Public commitment dramatically increases your probability of success. Share your customized roadmap and declare your pass on Twitter/X!' : '合格することを事前に周囲へ公言する「パブリックコミットメント」は、科学的に合格率を大幅に高めることが実証されています。誓いを胸にSNSへ合格宣言しましょう！'}
              </p>
              <button
                onClick={handleShareDeclaration}
                className="btn-scale"
                style={{
                  background: '#1DA1F2', color: '#fff', border: 'none', padding: '14px 40px', borderRadius: '25px',
                  fontWeight: '900', fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', margin: '0 auto'
                }}
              >
                𝕏 {isEn ? 'Declare My Pass on X' : '𝕏 合格を宣言してシェアする'}
              </button>
            </div>

            {/* CTAs */}
            <div className="no-print" style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
              <button onClick={resetRoadmap} style={{ background: 'var(--bg-color)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', padding: '14px 30px', borderRadius: '25px', fontWeight: '800', cursor: 'pointer' }}>
                🔄 {isEn ? 'Modify Inputs' : '条件を入力し直す'}
              </button>
              <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: 'linear-gradient(135deg, var(--primary), #00A6DF)', color: '#fff', border: 'none', padding: '14px 40px', borderRadius: '25px', fontWeight: '900', cursor: 'pointer' }}>
                🦅 {isEn ? 'Start Training Now' : '無料で学習を開始する ➔'}
              </button>
            </div>

            {/* Task 83: Dynamic Print Footer Signature */}
            <div className="print-only-footer" style={{ display: 'none' }}>
              Generated by Project Eagle - Pass Guaranteed Plan
            </div>

            {/* Task 88: Interactive print mock-up popup modal */}
            <AnimatePresence>
              {showPrintMockup && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  exit={{ opacity: 0 }}
                  style={{ 
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
                    backgroundColor: 'rgba(10,15,30,0.85)', zIndex: 10000, 
                    display: 'flex', alignItems: 'center', justifyContent: 'center', 
                    padding: '20px', pointerEvents: 'auto'
                  }}
                >
                  <motion.div 
                    initial={{ scale: 0.9, y: 20 }} 
                    animate={{ scale: 1, y: 0 }} 
                    exit={{ scale: 0.9, y: 20 }}
                    style={{ 
                      background: '#111633', border: '1px solid rgba(255,255,255,0.1)', 
                      borderRadius: '24px', padding: '30px', maxWidth: '750px', 
                      width: '100%', maxHeight: '90vh', overflowY: 'auto', 
                      boxShadow: '0 10px 40px rgba(0,242,254,0.3)', color: '#fff'
                    }}
                  >
                    <h2 style={{ textAlign: 'center', color: '#00f2fe', fontWeight: '900', marginBottom: '10px' }}>
                      🖨️ {isEn ? 'A4 Print Preview & Mockup' : 'A4 印刷プレビュー・モックアップ'}
                    </h2>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', marginBottom: '20px' }}>
                      {isEn ? 'This mockup simulates the high-contrast ink-saving pure black-and-white print. Click "Print Now" to generate the PDF.' : 'インクを節約しつつ、机の前に貼って毎日見やすい高コントラストなモノクロ印刷用レイアウトをシミュレートしています。'}
                    </p>

                    {/* Simulated Paper Sheet */}
                    <div style={{ 
                      background: '#ffffff', color: '#000000', border: '2px solid #000000', 
                      padding: '30px', borderRadius: '4px', fontFamily: '"Courier New", monospace',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.5)', marginBottom: '25px', fontSize: '0.82rem',
                      lineHeight: 1.5, textAlign: 'left'
                    }}>
                      <div style={{ textAlign: 'center', borderBottom: '2px double #000', paddingBottom: '10px', marginBottom: '15px' }}>
                        <h3 style={{ margin: 0, fontWeight: '900', fontSize: '1.4rem' }}>🦅 PROJECT EAGLE PASS PLAN</h3>
                        <span style={{ fontSize: '0.75rem' }}>JLPT {targetLevel} STUDY ROADMAP & PREPARATION GUIDE</span>
                      </div>

                      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '15px', color: '#000000' }}>
                        <tbody>
                          <tr>
                            <td style={{ fontWeight: 'bold', width: '35%' }}>[TARGET LEVEL]</td>
                            <td>{targetLevel}</td>
                          </tr>
                          <tr>
                            <td style={{ fontWeight: 'bold' }}>[PREPARATION PERIOD]</td>
                            <td>{totalMonthsNeeded} Months (~{totalDaysNeeded} Days)</td>
                          </tr>
                          <tr>
                            <td style={{ fontWeight: 'bold' }}>[DAYS UNTIL EXAM]</td>
                            <td>{daysLeft} Days Remaining</td>
                          </tr>
                        </tbody>
                      </table>

                      {/* Daily tasks mockup */}
                      <div style={{ border: '1px solid #000', padding: '12px', marginBottom: '15px', borderRadius: '4px', color: '#000000' }}>
                        <h4 style={{ margin: '0 0 8px 0', borderBottom: '1px solid #000', paddingBottom: '4px' }}>[DAILY TASKS CHECKLIST]</h4>
                        {dailyTasks.map((t, idx) => {
                          const checked = idx === 0 ? task1Checked : idx === 1 ? task2Checked : task3Checked;
                          return (
                            <div key={t.id} style={{ display: 'flex', gap: '8px', marginBottom: '6px' }}>
                              <span>{checked ? '☑' : '□'}</span>
                              <span style={{ textDecoration: checked ? 'line-through' : 'none' }}>{isEn ? t.en : t.ja}</span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Monthly steps mockup */}
                      <div style={{ border: '1px solid #000', padding: '12px', marginBottom: '15px', borderRadius: '4px', color: '#000000' }}>
                        <h4 style={{ margin: '0 0 8px 0', borderBottom: '1px solid #000', paddingBottom: '4px' }}>[MONTHLY PHASE SCHEDULE]</h4>
                        {steps.map((step, idx) => (
                          <div key={idx} style={{ marginBottom: '10px', pageBreakInside: 'avoid', breakInside: 'avoid' }}>
                            <span style={{ fontWeight: 'bold' }}>Ph.{idx + 1}: {step.focus}</span>
                            <p style={{ margin: '2px 0 0 12px' }}>{isEn ? step.actionEn : step.actionJa}</p>
                          </div>
                        ))}
                      </div>

                      {/* Study Notes */}
                      {studyMemo && (
                        <div style={{ border: '1px solid #000', padding: '12px', marginBottom: '15px', borderRadius: '4px', color: '#000000' }}>
                          <h4 style={{ margin: '0 0 8px 0', borderBottom: '1px solid #000', paddingBottom: '4px' }}>[STUDY NOTES LOG]</h4>
                          <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{studyMemo}</p>
                        </div>
                      )}

                      <div style={{ textAlign: 'center', borderTop: '1px solid #000', paddingTop: '10px', fontSize: '0.7rem', color: '#555' }}>
                        Generated by Project Eagle - Pass Guaranteed Plan
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div style={{ display: 'flex', gap: '15px' }}>
                      <button 
                        onClick={() => {
                          setShowPrintMockup(false);
                          setTimeout(() => window.print(), 100);
                        }}
                        style={{ 
                          flex: 1, background: 'linear-gradient(135deg, #00f2fe, #4facfe)', 
                          color: '#111633', border: 'none', padding: '14px 0', 
                          borderRadius: '20px', fontWeight: '950', fontSize: '1rem', 
                          cursor: 'pointer', boxShadow: '0 4px 15px rgba(0, 242, 254, 0.4)' 
                        }}
                      >
                        🖨️ {isEn ? 'Print / Save as PDF' : '今すぐ印刷 / PDF保存'}
                      </button>
                      <button 
                        onClick={() => setShowPrintMockup(false)}
                        style={{ 
                          background: 'rgba(255,255,255,0.1)', color: '#fff', 
                          border: '1px solid rgba(255,255,255,0.2)', padding: '14px 25px', 
                          borderRadius: '20px', fontWeight: '800', cursor: 'pointer' 
                        }}
                      >
                        {isEn ? 'Close Preview' : 'プレビューを閉じる'}
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
