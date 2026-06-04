import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function ToeicStudyRoadmap() {
  const navigate = useNavigate();
  const location = useLocation();
  const isEn = location.pathname.endsWith('-en');

  // Helper: Default exam date (90 days from today)
  const getDefaultExamDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 90);
    return d.toISOString().split('T')[0];
  };

  // Streak Tracker (Task 1)
  const [streak, setStreak] = useState(0);

  // Markdown Study Memo (Task 2)
  const [studyMemo, setStudyMemo] = useState(() => localStorage.getItem('toeic_study_memo') || '');

  // Confetti Trigger (Task 3)
  const [showConfetti, setShowConfetti] = useState(false);

  // Hybrid Study Time states (Task 8)
  const [weekdayTime, setWeekdayTime] = useState(() => Number(localStorage.getItem('toeic_weekday_time')) || 1); // hours (0.5, 1, 2, 3)
  const [weekendTime, setWeekendTime] = useState(() => Number(localStorage.getItem('toeic_weekend_time')) || 2); // hours (1, 2, 3, 4)

  // Input states (Loaded from localStorage if available)
  const [targetScore, setTargetScore] = useState(() => Number(localStorage.getItem('toeic_target')) || 730);
  const [currentScore, setCurrentScore] = useState(() => Number(localStorage.getItem('toeic_current')) || 500);
  const [weakness, setWeakness] = useState(() => localStorage.getItem('toeic_weakness') || 'reading');
  
  // Style extension states
  const [studyStyle, setStudyStyle] = useState(() => localStorage.getItem('toeic_style') || 'weakness'); // weakness, strength, balanced
  const [studyTimeframe, setStudyTimeframe] = useState(() => localStorage.getItem('toeic_timeframe') || 'night'); // morning, night, weekend
  const [examDate, setExamDate] = useState(() => localStorage.getItem('toeic_exam_date') || getDefaultExamDate());

  const [roadmapGenerated, setRoadmapGenerated] = useState(() => localStorage.getItem('toeic_generated') === 'true');
  
  // Daily Trackers progress
  const [task1Checked, setTask1Checked] = useState(() => localStorage.getItem('toeic_task1') === 'true');
  const [task2Checked, setTask2Checked] = useState(() => localStorage.getItem('toeic_task2') === 'true');
  const [task3Checked, setTask3Checked] = useState(() => localStorage.getItem('toeic_task3') === 'true');

  // Countdown State
  const [daysLeft, setDaysLeft] = useState(0);
  const [showPrintMockup, setShowPrintMockup] = useState(false);

  // Streak calculator (Task 1)
  useEffect(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    const lastAccess = localStorage.getItem('toeic_last_access');
    let curStreak = Number(localStorage.getItem('toeic_streak')) || 0;

    if (lastAccess) {
      if (lastAccess !== todayStr) {
        const lastDate = new Date(lastAccess);
        const diffTime = Math.abs(new Date(todayStr) - lastDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          curStreak += 1;
        } else if (diffDays > 1) {
          curStreak = 1; // reset
        }
      }
    } else {
      curStreak = 1;
    }
    setStreak(curStreak);
    localStorage.setItem('toeic_streak', curStreak);
    localStorage.setItem('toeic_last_access', todayStr);
  }, []);

  // Sync Input to LocalStorage (Task 10)
  useEffect(() => {
    localStorage.setItem('toeic_target', targetScore);
    localStorage.setItem('toeic_current', currentScore);
    localStorage.setItem('toeic_weakness', weakness);
    localStorage.setItem('toeic_style', studyStyle);
    localStorage.setItem('toeic_timeframe', studyTimeframe);
    localStorage.setItem('toeic_exam_date', examDate);
    localStorage.setItem('toeic_generated', roadmapGenerated);
    localStorage.setItem('toeic_weekday_time', weekdayTime);
    localStorage.setItem('toeic_weekend_time', weekendTime);
  }, [targetScore, currentScore, weakness, studyStyle, studyTimeframe, examDate, roadmapGenerated, weekdayTime, weekendTime]);

  // Sync Memo to LocalStorage (Task 2)
  useEffect(() => {
    localStorage.setItem('toeic_study_memo', studyMemo);
  }, [studyMemo]);

  // Sync Task checkboxes to LocalStorage
  useEffect(() => {
    localStorage.setItem('toeic_task1', task1Checked);
    localStorage.setItem('toeic_task2', task2Checked);
    localStorage.setItem('toeic_task3', task3Checked);

    // Confetti trigger (Task 3)
    if (task1Checked && task2Checked && task3Checked) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }
  }, [task1Checked, task2Checked, task3Checked]);

  // Target exam countdown logic
  useEffect(() => {
    const calculateDaysLeft = () => {
      const today = new Date();
      today.setHours(0,0,0,0);
      
      const targetDate = new Date(examDate);
      targetDate.setHours(0,0,0,0);

      const diffTime = Math.max(0, targetDate.getTime() - today.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setDaysLeft(diffDays);
    };

    calculateDaysLeft();
  }, [examDate]);

  useEffect(() => {
    document.title = isEn ? 'AI TOEIC Study Roadmap Planner | Project Eagle' : 'AI TOEIC 目標スコア突破ロードマップ生成器 | Project Eagle';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', isEn ? 'Plan your target TOEIC score schedule. Dynamic month-by-month study phases based on your weaknesses.' : 'あなたの現在のスコアと目標スコアから、最短突破に必要な総日数と「パート別・タイムラインガントチャート」をパーソナライズ自動設計。');
  }, [isEn]);

  // Adjust scores to prevent overlapping inputs
  useEffect(() => {
    if (currentScore >= targetScore && targetScore > 350) {
      setCurrentScore(targetScore - 100);
    }
  }, [targetScore]);

  // Schedule Pacing Calculations based on hybrid time (Task 8)
  const scoreDiff = Math.max(50, targetScore - currentScore);
  const totalHrsNeeded = Math.round(scoreDiff * 2.3);
  
  const weeklyHours = (weekdayTime * 5) + (weekendTime * 2);
  const averageDailyTime = weeklyHours / 7;
  const totalDaysNeeded = Math.round(totalHrsNeeded / averageDailyTime);
  const totalMonthsNeeded = Math.max(1, Math.round(totalDaysNeeded / 30));

  const generatePlannerPhases = () => {
    const phases = [];
    const isListeningWeak = weakness === 'listening';

    if (totalMonthsNeeded <= 2) {
      phases.push({
        name: isEn ? 'Phase 1: Part 5 Speed & Part 2 Focus' : '第1フェーズ：最速正解品詞判定＆リスニング先読みリズム',
        duration: isEn ? '1st Month' : '最初の1ヶ月',
        focus: isEn ? 'Grammar speed patterns and Part 2 question focus' : 'Part 5品詞問題20秒判断とPart 2疑問詞先頭リスニングの徹底',
        actionJa: isListeningWeak ? 'Part 2で最初の3語を絶対に聞き逃さないトレーニングとPart 3の先読みリズムを毎日訓練。' : 'Part 5文法を1問20秒で損切りする脳内ルールをインストール。',
        actionEn: isListeningWeak ? 'Train ears to capture first 3 words in Part 2 and practice Part 3 pre-reading daily.' : 'Install Part 5 grammar "20s cutoff" rule with pressure trainer to save Reading time.',
        lessonLink: isListeningWeak ? '/guide/toeic-part2' : '/guide/toeic-part5'
      });
      phases.push({
        name: isEn ? 'Phase 2: Part 7 Strategy & Full Simulations' : '第2フェーズ：Part 7部分点爆撃＆直前アタック',
        duration: isEn ? 'Final Month' : '直前総仕上げ',
        focus: isEn ? 'Pacing control, Part 7 multi-passages scanning' : 'Part 7ダブル/トリプルのピンポイント検索術と本番模試',
        actionJa: '「目標スコア別回答ペースシミュレーター」で時間配分を完全に叩き込み、模試の自己採点予測器をループ。',
        actionEn: 'Enforce sectional pacing via TOEIC pace calculator, and stabilize outcomes with Score Predictor.',
        lessonLink: '/guide/toeic-score-predictor'
      });
    } else {
      const p1 = Math.max(1, Math.round(totalMonthsNeeded * 0.35));
      const p2 = Math.max(1, Math.round(totalMonthsNeeded * 0.35));

      phases.push({
        name: isEn ? 'Phase 1: Foundation & Part 5 Grammar Blitz' : '第1フェーズ：語彙・Part 5品詞最速マーク力構築',
        duration: `Month 1 - ${p1}`,
        focus: isEn ? 'Part 5/6 grammar structures and business vocabulary' : 'Part 5の文法品詞パターンの完全習得とビジネス語彙補強',
        actionJa: 'Part 5を1問20秒で処理する品詞判定（接尾辞スキャン）をProject Eagleでマスター。',
        actionEn: 'Master suffix scanning rules in Part 5 to speed through grammar questions in under 20s.',
        lessonLink: '/guide/toeic-part5'
      });
      phases.push({
        name: isEn ? 'Phase 2: Listening Synced Ear & Part 3/4 Focus' : '第2フェーズ：リスニング先読み同期耳慣らし期',
        duration: `Month ${p1 + 1} - ${p1 + p2}`,
        focus: isEn ? 'Part 3/4 conversation pre-reading and audio tracking' : 'Part 3 & 4 の3連問い先読みリズムの完全固定と会話展開予測',
        actionJa: isListeningWeak ? '会話音声終了と同時にマークシートを塗り終え、ただちに次の設問を先読みする同期訓練を毎日実行。' : 'Part 6のパラグラフ接続詞問題と中長文読解の段落スキャニングトレーニング。',
        actionEn: isListeningWeak ? 'Bubble the answer sheet right as dialogue ends and immediately pre-read the next set daily.' : 'Master transitional words in Part 6 and practice mid-passage scanning methods.',
        lessonLink: isListeningWeak ? '/guide/toeic-part3' : '/guide/toeic-part6',
        plateauAlert: true // Task 6 flag
      });
      phases.push({
        name: isEn ? 'Phase 3: Part 7 Bombing Tactic & Simulated Audits' : '第3フェーズ：Part 7ピンポイント爆撃術＆総仕上げ本番模試',
        duration: `Month ${p1 + p2 + 1} - ${totalMonthsNeeded}`,
        focus: isEn ? 'Part 7 double/triple passages, stress-disclaimer practice' : '複数文書のクロスリファレンス罠回避と時間内に全問解き切る実戦模試',
        actionJa: 'トリプルパッセージでも「最初の2問は1文書で解ける」法則を意識し、重いクロスリファレンスをCで捨てる判断ゲームを繰り返す。',
        actionEn: 'Apply the "C-guess strategy" for heavy cross-references in triple passages. Optimize total pace via calculators.',
        lessonLink: '/guide/toeic-pressure-trainer'
      });
    }
    return phases;
  };

  const phases = generatePlannerPhases();

  // Dynamic Daily Tasks Generator for TOEIC
  const generateDailyTasks = () => {
    const tasks = [];
    const isLWeak = weakness === 'listening';

    if (isLWeak) {
      tasks.push({
        id: 1,
        ja: `リスニング先読み同期訓練：Part 3設問先読みクイズを${weekdayTime === 0.5 ? '5問' : weekdayTime === 1 ? '10問' : '15問'}解く`,
        en: `Pre-reading training: Solve ${weekdayTime === 0.5 ? '5' : weekdayTime === 1 ? '10' : '15'} Part 3 questions with audio tracking`
      });
    } else {
      tasks.push({
        id: 1,
        ja: `リーディング爆撃訓練：Part 5の文法品詞スキャニングを${weekdayTime === 0.5 ? '10問' : weekdayTime === 1 ? '20問' : '30問'}20秒損切りで解く`,
        en: `Reading training: Solve ${weekdayTime === 0.5 ? '10' : weekdayTime === 1 ? '20' : '30'} Part 5 suffix grammar questions within 20s`
      });
    }

    if (studyStyle === 'weakness') {
      tasks.push({
        id: 2,
        ja: `本番の焦り克服のため「TOEICタイムプレッシャーゲーム」を1プレイする`,
        en: `Conquer time anxiety: Play the TOEIC Pacing Pressure game once`
      });
    } else {
      tasks.push({
        id: 2,
        ja: `Part別「直前チェックリスト＆凡ミス回避ルール」から弱点パートを3個チェックする`,
        en: `Review 3 tips on the TOEIC Careless Mistake Prevention Checklist for your weak Part`
      });
    }

    if (studyTimeframe === 'morning') {
      tasks.push({
        id: 3,
        ja: 'ビジネス英単語フラッシュカードで、ビジネス表現を10語覚える',
        en: 'Learn 10 essential business vocab words via quick flashcards'
      });
    } else {
      tasks.push({
        id: 3,
        ja: '「目標スコア別回答ペースシミュレーター」で各大問のマーク時間リミットを脳に刻み込む',
        en: 'Lock in sectional speed limit using the Pacing Calculator'
      });
    }

    return tasks;
  };

  const dailyTasks = generateDailyTasks();
  const checkedCount = [task1Checked, task2Checked, task3Checked].filter(Boolean).length;
  const progressPercent = Math.round((checkedCount / 3) * 100);

  // Dynamic Haruka Mentoring Advisor Messages for TOEIC
  const getHarukaAdvice = () => {
    if (isEn) {
      let msg = `Hello! Haruka here, your AI proctor. For TOEIC ${targetScore}, you need approximately ${totalHrsNeeded} hours. `;
      if (weakness === 'reading') {
        msg += `Reading Part 7 pacing is critical. You must install a strict "30s cutoff rule" for long single passages. `;
      } else {
        msg += `For Listening, the first 3 words in Part 2 decide everything. Focus heavily on question words (Who/What/When/Why). `;
      }
      if (studyTimeframe === 'night') {
        msg += `Studying business idioms before sleep keeps them in your sub-consciousness. Sleep is part of the training!`;
      } else {
        msg += `A focused morning session with fresh energy is perfect for Part 5 speed drilling. Keep setting goals!`;
      }
      return msg;
    } else {
      let msg = `ハロー！AIプロ講師ハルカです。目標の【TOEIC ${targetScore}点】突破プランですね。差分から算出した総必要学習量は【約${totalHrsNeeded}時間】。`;
      if (weakness === 'reading') {
        msg += ` 最難関のリーディングセクション（Part 5-7）攻略には「時間貯金」が必須。Part 5を1問20秒で損切りする脳内リズムをProject Eagleのシミュレーターで体に叩き込みましょう。`;
      } else {
        msg += ` リスニングセクション（Part 1-4）は「先読みリズム」が命。特にPart 3 & 4は、会話音声が終わる前に設問マークを完了させ、次の設問を先読みする同期訓練が効果的です。`;
      }

      if (studyTimeframe === 'morning') {
        msg += ` 朝のフレッシュな時間帯に15分だけ勉強を組み込むことで、ビジネス脳への切り替えスピードが速まり、日中の学習効率も倍増します！`;
      } else if (studyTimeframe === 'night') {
        msg += ` 夜寝る前の30分はビジネス語彙やチェックリストの読み込みに最適。脳が睡眠中に情報を整理するため、翌朝驚くほど意味が頭に入ってきますよ。`;
      } else {
        msg += ` 週末はPart 7のクロスリファレンス（複数文書照合）の「C捨てルール」など、重い問題に耐える粘り強い回答リズムを徹底強化しましょう！`;
      }
      return msg;
    }
  };

  const harukaAdviceText = getHarukaAdvice();

  // Export to standard .ics file (Task 7 リマインダー ＆ Task 4 URL動的)
  const handleExportIcs = () => {
    let icsContent = "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Project Eagle//Study Planner//EN\nCALSCALE:GREGORIAN\nMETHOD:PUBLISH\n";
    const today = new Date();

    phases.forEach((phase, idx) => {
      const eventStart = new Date(today.getFullYear(), today.getMonth() + idx, today.getDate());
      const eventEnd = new Date(today.getFullYear(), today.getMonth() + idx + 1, today.getDate());

      const formatIcsDate = (date) => {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}${m}${d}`;
      };

      const summary = isEn ? `[Project Eagle] TOEIC ${targetScore} Plan: ${phase.name}` : `【Project Eagle】TOEIC ${targetScore}突破: ${phase.name}`;
      
      // Task 4: URL動的挿入
      const rawDesc = isEn 
        ? `Phase Theme: ${phase.focus}\nRecommended Action: ${phase.actionEn}\nPractice Page: https://soya-eagle-online.web.app${phase.lessonLink}`
        : `今月のテーマ: ${phase.focus}\n推奨アクション: ${phase.actionJa}\n学習ページ: https://soya-eagle-online.web.app${phase.lessonLink}`;
      
      const description = rawDesc.replace(/\n/g, "\\n");

      icsContent += "BEGIN:VEVENT\n";
      icsContent += `DTSTART;VALUE=DATE:${formatIcsDate(eventStart)}\n`;
      icsContent += `DTEND;VALUE=DATE:${formatIcsDate(eventEnd)}\n`;
      icsContent += `SUMMARY:${summary}\n`;
      icsContent += `DESCRIPTION:${description}\n`;
      
      // Task 7: 15分前リマインダー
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
    link.download = `project_eagle_toeic_${targetScore}_roadmap.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShareDeclaration = () => {
    const text = isEn
      ? `I declare to break TOEIC ${targetScore} score in ${totalMonthsNeeded} months using Project Eagle study plans! 🦅 #ProjectEagleTOEICPass`
      : `Project Eagleで学習プランを自動生成！私は${totalMonthsNeeded}ヶ月で【TOEIC ${targetScore}点】を必ず突破することをここに宣言します！ 🦅 #ProjectEagle合格宣言`;
    const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent('https://soya-eagle-online.web.app')}`;
    window.open(shareUrl, '_blank');
  };

  const resetRoadmap = () => {
    setRoadmapGenerated(false);
    setTask1Checked(false);
    setTask2Checked(false);
    setTask3Checked(false);
    localStorage.removeItem('toeic_task1');
    localStorage.removeItem('toeic_task2');
    localStorage.removeItem('toeic_task3');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)', fontFamily: '"Inter", Arial, sans-serif' }}>
      
      {/* CSS Confetti & Printing (Task 3) */}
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

      {/* Confetti effect (Task 3) */}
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
              {isEn ? '🌟 Daily TOEIC Tasks Cleared! 🌟' : '🌟 今日のタスク全クリア！ 🌟'}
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
            <span style={{ cursor: 'pointer' }} onClick={() => navigate(isEn ? '/guide/toeic-en' : '/guide/toeic')}>{isEn ? 'TOEIC Guide' : 'TOEIC総合ガイド'}</span>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{isEn ? 'Study Roadmap' : '学習ロードマップ'}</span>
          </div>

          <button
            onClick={() => navigate(isEn ? '/guide/toeic-study-roadmap' : '/guide/toeic-study-roadmap-en')}
            style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer' }}
          >
            🌐 {isEn ? '日本語版を読む' : 'Read in English'}
          </button>
        </div>

        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: '45px' }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '15px' }}>🗺️</div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '16px', background: 'linear-gradient(135deg, var(--text-primary), var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {isEn ? 'AI TOEIC Study Roadmap Planner' : 'AI TOEIC 目標スコア突破ロードマップ生成器'}
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
            {isEn ? 'Automatically build your high-impact monthly TOEIC preparation schedule based on your target, current score, and daily limits.' : '目標受験日とスコアから合格プランをAI自動設計。ICSカレンダー連携、毎日のアクションリスト、ローカル保存で挫折を完全防止。'}
          </p>
        </div>

        {/* Input Configuration Panel */}
        {!roadmapGenerated ? (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '30px', boxShadow: '0 8px 32px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px', marginBottom: '30px' }}>
              
              {/* Target Score */}
              <div>
                <label style={{ display: 'block', fontWeight: '800', fontSize: '0.9rem', marginBottom: '10px', color: 'var(--text-muted)' }}>
                  🎯 {isEn ? '1. Target TOEIC Score' : '1. 目標の到達スコア'}
                </label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {[500, 600, 730, 860, 990].map(score => (
                    <button
                      key={score}
                      onClick={() => setTargetScore(score)}
                      style={{
                        flex: 1, padding: '12px 0', borderRadius: '12px', border: targetScore === score ? 'none' : '1px solid var(--card-border)',
                        background: targetScore === score ? 'var(--primary)' : 'var(--bg-color)',
                        color: targetScore === score ? '#fff' : 'var(--text-primary)',
                        fontWeight: '800', cursor: 'pointer', transition: 'all 0.2s', fontSize: '0.88rem', minWidth: '80px'
                      }}
                    >
                      {score} {score === 990 && (isEn ? 'Max' : '満点')}
                    </button>
                  ))}
                </div>
              </div>

              {/* TOEIC Custom Exam Date input */}
              <div>
                <label style={{ display: 'block', fontWeight: '800', fontSize: '0.9rem', marginBottom: '10px', color: 'var(--text-muted)' }}>
                  📅 {isEn ? '2. Target Exam Date' : '2. 目標の受験予定日'}
                </label>
                <input
                  type="date"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', background: 'var(--bg-color)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', fontWeight: '800', outline: 'none', fontSize: '0.95rem' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
                
                {/* Current Score */}
                <div>
                  <label style={{ display: 'block', fontWeight: '800', fontSize: '0.9rem', marginBottom: '10px', color: 'var(--text-muted)' }}>
                    📈 {isEn ? '3. Current Score Level' : '3. 現在の推定スコア帯'}
                  </label>
                  <select
                    value={currentScore}
                    onChange={(e) => setCurrentScore(Number(e.target.value))}
                    style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', background: 'var(--bg-color)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', fontWeight: '800', outline: 'none' }}
                  >
                    <option value={300}>{isEn ? 'Beginner (~350)' : '初心者レベル (~350点)'}</option>
                    <option value={470}>TOEIC 470</option>
                    <option value={600}>TOEIC 600</option>
                    <option value={730}>TOEIC 730</option>
                    <option value={860}>TOEIC 860</option>
                  </select>
                </div>

                {/* Weekday Study Time (Task 8) */}
                <div>
                  <label style={{ display: 'block', fontWeight: '800', fontSize: '0.9rem', marginBottom: '10px', color: 'var(--text-muted)' }}>
                    ⏳ {isEn ? '4. Weekday Study Time' : '4. 平日の勉強時間'}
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
                    🔥 {isEn ? '5. Weekend Study Time' : '5. 週末の勉強時間'}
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
                    ⚠️ {isEn ? '6. Major Weakness' : '6. 最も苦手なセクション'}
                  </label>
                  <select
                    value={weakness}
                    onChange={(e) => setWeakness(e.target.value)}
                    style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', background: 'var(--bg-color)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', fontWeight: '800', outline: 'none' }}
                  >
                    <option value="listening">{isEn ? 'Listening Section (Part 1 - 4)' : 'リスニングセクション (Part 1-4)'}</option>
                    <option value="reading">{isEn ? 'Reading Section (Part 5 - 7)' : 'リーディングセクション (Part 5-7)'}</option>
                  </select>
                </div>

                {/* Learning Strategy */}
                <div>
                  <label style={{ display: 'block', fontWeight: '800', fontSize: '0.9rem', marginBottom: '10px', color: 'var(--text-muted)' }}>
                    🦁 {isEn ? '7. Study Priority Strategy' : '7. 学習優先アプローチ'}
                  </label>
                  <select
                    value={studyStyle}
                    onChange={(e) => setStudyStyle(e.target.value)}
                    style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', background: 'var(--bg-color)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', fontWeight: '800', outline: 'none' }}
                  >
                    <option value="weakness">{isEn ? 'Hammer Weakness Parts First' : '苦手パートの徹底特化（最速改善）'}</option>
                    <option value="strength">{isEn ? 'Enhance High Score Parts' : '得意パートの極限伸長（得点貯金）'}</option>
                    <option value="balanced">{isEn ? 'Balanced Section Pacing' : '全パート時間配分の均等最適化'}</option>
                  </select>
                </div>

                {/* Study Timeframe */}
                <div>
                  <label style={{ display: 'block', fontWeight: '800', fontSize: '0.9rem', marginBottom: '10px', color: 'var(--text-muted)' }}>
                    🌅 {isEn ? '8. Daily Study Window' : '8. 主な勉強時間帯'}
                  </label>
                  <select
                    value={studyTimeframe}
                    onChange={(e) => setStudyTimeframe(e.target.value)}
                    style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', background: 'var(--bg-color)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', fontWeight: '800', outline: 'none' }}
                  >
                    <option value="morning">{isEn ? 'Morning Window (Sharp Focus)' : '朝一番・出勤前（脳活性スピード訓練）'}</option>
                    <option value="night">{isEn ? 'Night Window (Vocab & Cards)' : '夜寝る前・帰宅後（暗記・模試アタック）'}</option>
                    <option value="weekend">{isEn ? 'Weekend Focus (Heavy Mock)' : '週末にがっつり（模試＆長文攻略）'}</option>
                  </select>
                </div>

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
                🗺️ {isEn ? 'Generate My Study Planner' : 'ロードマップを自動生成する ➔'}
              </button>
            </div>
          </motion.div>
        ) : (
          /* Generated Roadmap Output State */
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}>
            
            {/* Quick Metrics & COUNTDOWN CARD & STREAK (Task 1) */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px', marginBottom: '35px' }}>
              
              {/* Target Score */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '20px', padding: '20px 24px', textAlign: 'center' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                  🎯 {isEn ? 'TARGET TOEIC SCORE' : '合格目標スコア'}
                </span>
                <span style={{ fontSize: '2.2rem', fontWeight: '900', color: 'var(--primary)' }}>
                  {targetScore} <span style={{ fontSize: '1rem', fontWeight: 'normal' }}>{isEn ? 'pts' : '点'}</span>
                </span>
                <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {isEn ? `Weekday: ${weekdayTime}h | Weekend: ${weekendTime}h` : `平日:${weekdayTime}h | 週末:${weekendTime}h`}
                </span>
              </div>

              {/* Total Months */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '20px', padding: '20px 24px', textAlign: 'center' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                  🏁 {isEn ? 'ESTIMATED DURATION' : '目標達成スケジュール期間'}
                </span>
                <span style={{ fontSize: '2rem', fontWeight: '900', color: 'var(--text-primary)' }}>
                  {totalMonthsNeeded} <span style={{ fontSize: '1.1rem', fontWeight: 'normal' }}>{isEn ? 'Months' : 'ヶ月'}</span>
                </span>
                <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {isEn ? `Hours required: ~${totalHrsNeeded}h` : `総必要勉強量: 約${totalHrsNeeded}時間`}
                </span>
              </div>

              {/* CUSTOM TARGET EXAM COUNTDOWN */}
              <div style={{ background: 'linear-gradient(135deg, rgba(230,126,34,0.1) 0%, rgba(230,126,34,0.02) 100%)', border: '1px solid rgba(230,126,34,0.25)', borderRadius: '20px', padding: '20px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: '800', color: '#e67e22', display: 'block', marginBottom: '4px' }}>
                  ⏳ {isEn ? 'MY TARGET EXAM' : '設定した受験日まで'}
                </span>
                <span style={{ fontSize: '2rem', fontWeight: '900', color: '#e67e22' }}>
                  {daysLeft} <span style={{ fontSize: '1.1rem', fontWeight: 'normal' }}>{isEn ? 'Days' : '日'}</span>
                </span>
                <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {isEn ? `Target date: ${examDate}` : `受験予定日: ${examDate}`}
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
                  {isEn ? 'Keep the fire hot!' : '継続はスコアなり！'}
                </span>
              </div>
            </div>

            {/* SVG MOTIVATION WAVE GRAPH (Task 5) */}
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '24px 30px', marginBottom: '35px' }}>
              <h3 style={{ margin: '0 0 15px 0', fontSize: '1.1rem', fontWeight: '900', color: 'var(--text-primary)' }}>
                📈 {isEn ? 'TOEIC Pacing Motivation & Plateau Wave' : '合格までのモチベーション予測波動曲線'}
              </h3>
              <div style={{ width: '100%', height: '100px', background: 'rgba(0,0,0,0.1)', borderRadius: '12px', padding: '10px', position: 'relative' }}>
                <svg viewBox="0 0 800 100" width="100%" height="100%" preserveAspectRatio="none">
                  {/* Wave Line */}
                  <motion.path
                    d="M 0,60 Q 200,15 400,80 T 800,30"
                    fill="none"
                    stroke="url(#motivationGradToeic)"
                    strokeWidth="4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: 'easeInOut' }}
                  />
                  {/* Definitions for gradient */}
                  <defs>
                    <linearGradient id="motivationGradToeic" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="var(--primary)" />
                      <stop offset="50%" stopColor="#e74c3c" /> {/* Plateau drop */}
                      <stop offset="100%" stopColor="#2ecc71" /> {/* Safe pass */}
                    </linearGradient>
                  </defs>
                  
                  {/* Dots & Labels */}
                  <circle cx="200" cy="38" r="5" fill="var(--primary)" />
                  <circle cx="400" cy="80" r="5" fill="#e74c3c" /> {/* Plateau dot */}
                  <circle cx="650" cy="45" r="5" fill="#2ecc71" />

                  {/* Text Labels */}
                  <text x="30" y="30" fill="var(--text-muted)" fontSize="10">{isEn ? 'Start Focus' : '意気込み期'}</text>
                  <text x="350" y="95" fill="#e74c3c" fontSize="10" fontWeight="bold">{isEn ? 'Plateau Wave (Month 2)' : '停滞期（2ヶ月目付近の壁）'}</text>
                  <text x="640" y="25" fill="#2ecc71" fontSize="10" fontWeight="bold">{isEn ? 'Final Blitz' : '直前ラストスパート'}</text>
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
              🧭 {isEn ? 'Step-by-Step Personalized Study Phases' : 'Part別特化・学習タイムライン計画表'}
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '35px' }}>
              {phases.map((phase, idx) => (
                <div key={idx} className="print-black-text" style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '20px', padding: '24px 30px', borderLeft: `6px solid ${idx === 0 ? 'var(--primary)' : idx === 1 ? '#e67e22' : '#2ecc71'}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
                  <div style={{ flex: 1, minWidth: '280px' }}>
                    <span style={{ fontWeight: '900', fontSize: '1.1rem', color: 'var(--text-primary)', display: 'block', marginBottom: '4px' }}>
                      {phase.name}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '800', display: 'block', marginBottom: '10px' }}>
                      🗓️ {isEn ? 'Duration: ' : '推奨期間：'}{phase.duration} | 🎯 {isEn ? 'Focus: ' : '最優先テーマ：'}{phase.focus}
                    </span>
                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.6 }}>
                      {isEn ? phase.actionEn : phase.actionJa}
                    </p>

                    {/* PLATEAU WARNING (Task 6) */}
                    {phase.plateauAlert && (
                      <div style={{ marginTop: '15px', background: 'rgba(231,76,60,0.08)', border: '1px solid rgba(231,76,60,0.2)', padding: '14px', borderRadius: '12px' }}>
                        <span style={{ color: '#e74c3c', fontWeight: '900', fontSize: '0.88rem', display: 'block', marginBottom: '4px' }}>
                          ⚠️ {isEn ? 'Mascot Haruka Alert: Mind the 2-Month Plateau!' : 'ハルカ警報：2ヶ月目付近の「学習停滞期の壁」に注意！'}
                        </span>
                        <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5, display: 'block' }}>
                          {isEn 
                            ? 'TOEIC plateaus are extremely common after initial score gains. Focus heavily on keeping daily streaks and ignore intermediate practice test score fluctuations. Double down on Part 5 suffix scanning to rebuild confidence.'
                            : 'TOEICは最初のスコア上昇の後、2ヶ月目付近で脳がルール統合を行う「停滞期の壁」に直面します。一時的な模試の得点のブレに一喜一憂せず、毎日タスクをクリアする習慣（Streak）の維持だけに注力し、Part 5の20秒処理で基礎脳を鍛えましょう。'}
                        </span>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => navigate(phase.lessonLink)}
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
                placeholder={isEn ? 'Write down your study notes or questions you made mistakes on today...' : '今日学習したビジネス表現や単語、Part別の間違いパターンなどをメモして蓄積しましょう（自動保存されます）...'}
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
                📢 {isEn ? 'Declare Your TOEIC Breakthrough!' : '𝕏 合格宣言をしてブレイクスルーを固定しよう！'}
              </h3>
              <p style={{ margin: '0 0 25px 0', color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.6, maxWidth: '500px', margin: '0 auto 25px' }}>
                {isEn ? 'Public commitment dramatically increases your probability of success. Share your customized roadmap and declare your pass on Twitter/X!' : '合格することを事前に周囲へ公言する「パブリックコミットメント」は、科学的に目標スコア突破率を大幅に高めることが実証されています。誓いを胸にSNSへ合格宣言しましょう！'}
              </p>
              <button
                onClick={handleShareDeclaration}
                className="btn-scale"
                style={{
                  background: '#1DA1F2', color: '#fff', border: 'none', padding: '14px 40px', borderRadius: '25px',
                  fontWeight: '900', fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', margin: '0 auto'
                }}
              >
                𝕏 {isEn ? 'Declare My Score on X' : '𝕏 スコア宣言をしてシェアする'}
              </button>
            </div>

            {/* CTAs */}
            <div className="no-print" style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
              <button onClick={resetRoadmap} style={{ background: 'var(--bg-color)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', padding: '14px 30px', borderRadius: '25px', fontWeight: '800', cursor: 'pointer' }}>
                🔄 {isEn ? 'Modify Inputs' : '条件を入力し直す'}
              </button>
              <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: 'linear-gradient(135deg, var(--primary), #00A6DF)', color: '#fff', border: 'none', padding: '14px 40px', borderRadius: '25px', fontWeight: '900', cursor: 'pointer' }}>
                🦅 {isEn ? 'Start Training Now' : '無料でプランを実行する ➔'}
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
                        <span style={{ fontSize: '0.75rem' }}>TOEIC STUDY ROADMAP & PREPARATION GUIDE</span>
                      </div>

                      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '15px', color: '#000000' }}>
                        <tbody>
                          <tr>
                            <td style={{ fontWeight: 'bold', width: '35%' }}>[TARGET SCORE]</td>
                            <td>{targetScore} Score</td>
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
                        {phases.map((phase, idx) => (
                          <div key={idx} style={{ marginBottom: '10px', pageBreakInside: 'avoid', breakInside: 'avoid' }}>
                            <span style={{ fontWeight: 'bold' }}>Ph.{idx + 1}: {phase.focus}</span>
                            <p style={{ margin: '2px 0 0 12px' }}>{isEn ? phase.actionEn : phase.actionJa}</p>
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
