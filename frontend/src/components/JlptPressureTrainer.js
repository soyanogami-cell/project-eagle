import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const JLPT_SCENARIOS = {
  N1: [
    {
      id: 1,
      titleJa: '運命の試験開始のチャイム！最初の語彙問題が「見たこともない超難解語」でフリーズ...',
      titleEn: 'Exam starts! The very first vocabulary question has an extremely obscure word...',
      options: [
        {
          textJa: '思い出せるまで意地でも3分間じっくり考える',
          textEn: 'Spend 3 minutes trying to recall it no matter what',
          timeEffect: -5,
          stressEffect: 35,
          scoreEffect: 5,
          commentJa: '❌ 焦りが急増！N1の初っぱなで5分失うのは致命的です。読解の時間が吹き飛びます。',
          commentEn: '❌ Stress spikes! Wasting 5 minutes on N1 Q1 is fatal. Reading section time is gone.'
        },
        {
          textJa: '「30秒損切りルール」を適用。瞬時に第3候補を塗って即座に次へ進む',
          textEn: 'Apply the "30-second Cutoff". Bubble guess and move on instantly',
          timeEffect: -0.5,
          stressEffect: -10,
          scoreEffect: 25,
          commentJa: '✅ 素晴らしい！難問を潔く捨てる精神力こそ、N1合格に最も必要な実戦スキルです。',
          commentEn: '✅ Excellent! Giving up on impossible Qs is the most critical N1 real-world skill.'
        },
        {
          textJa: '一旦飛ばして問題用紙に巨大な「？」を書き、最後の1分で戻る決断をする',
          textEn: 'Skip it, draw a huge "?" on the paper, and decide to return at the last minute',
          timeEffect: -0.2,
          stressEffect: 5,
          scoreEffect: 10,
          commentJa: '🔺 悪くありませんが、マークシートのズレ（空白飛ばし）に細心の注意が必要です！',
          commentEn: '🔺 Fair, but be extremely careful not to shift your bubble sheet rows!'
        }
      ]
    },
    {
      id: 2,
      titleJa: '中盤の読解セクション。隣の受験生の「マークシートを塗る鉛筆の筆記音」がカチャカチャと異常にうるさくて集中が完全に切れる！',
      titleEn: 'Midway in Reading. The student next to you is writing so loudly it completely ruins your focus!',
      options: [
        {
          textJa: 'イライラしながら無理やり同じ段落を何度も読み直す',
          textEn: 'Try to force-read the same paragraph over and over in frustration',
          timeEffect: -8,
          stressEffect: 40,
          scoreEffect: 5,
          commentJa: '❌ パニック寸前！同じ行を滑り読みして時間を8分失いました。焦り度がマックスです。',
          commentEn: '❌ Near panic! You lost 8 minutes reading the same line. Stress is near maximum.'
        },
        {
          textJa: '目をつぶり、深く3回深呼吸。「他人は雑音、私は鷲（Eagle）」と唱え、耳栓がわりに片手で少し耳を塞いで落ち着く',
          textEn: 'Close your eyes, breathe deeply 3 times. Think "They are noise, I am the Eagle". Steady yourself.',
          timeEffect: -1.5,
          stressEffect: -25,
          scoreEffect: 20,
          commentJa: '✅ 見事なメンタルコントロール！1.5分かけて冷静さを取り戻したことで、次の大問読解スピードが3倍にアップ。',
          commentEn: '✅ Superior mental control! Investing 1.5m to calm down increases your reading speed by 3x.'
        },
        {
          textJa: '試験官に手を挙げて注意してもらおうか悩み、チラチラと様子を伺う',
          textEn: 'Hesitate on raising your hand to complain, glancing at the examiner repeatedly',
          timeEffect: -4,
          stressEffect: 15,
          scoreEffect: 10,
          commentJa: '🔺 迷う時間だけで4分失いました。試験官も席替えなどの即時対応は難しいため、自己防衛が鉄則です。',
          commentEn: '🔺 Lost 4 minutes just hesitating. Proctors rarely resolve noise instantly; self-defense is key.'
        }
      ]
    },
    {
      id: 3,
      titleJa: '【リスニング試験】突然、屋外から大音量の救急車のサイレンが接近！会話の最も重要な核心（誰がいつ行くか）が完全にかき消された！',
      titleEn: '【Listening Test】Suddenly, a loud ambulance siren blares outside, completely masking the core part of the dialog!',
      options: [
        {
          textJa: '聞こえなかった単語を必死に脳内補完しようと考え込み、パニックになる',
          textEn: 'Panic and try to guess what word was lost by overthinking',
          timeEffect: -2.0,
          stressEffect: 35,
          scoreEffect: 5,
          commentJa: '❌ 悪循環！次の問いの先読み時間も失い、リスニング全体が崩壊する原因になります。',
          commentEn: '❌ Chain collapse! You lose the next question\'s pre-reading time, ruining your rhythm.'
        },
        {
          textJa: '「トラブルは全員同じ」と割り切り、聞き取れた前後の文脈と選択肢から消去法でマークし即座に切り替える',
          textEn: 'Accept that everyone faces the same issue. Use context and process of elimination, then move on.',
          timeEffect: -0.2,
          stressEffect: -10,
          scoreEffect: 25,
          commentJa: '✅ 完璧な戦術！アクシデントに動揺せず、今できる論理的消去法で淡々と進むのがプロ。',
          commentEn: '✅ Perfect tactic! Stay professional, use logic to narrow options, and keep your composure.'
        },
        {
          textJa: '目をつぶり、「深呼吸して30秒捨てる」（※メンタルリセット発動）',
          textEn: 'Close your eyes, breathe deeply, and sacrifice 30s to fully reset your brain.',
          timeEffect: -0.5,
          stressEffect: -30,
          scoreEffect: 15,
          isDeepBreathe: true,
          commentJa: '✅ 究極の自己防衛！1問失っても脳内を完全にクリーンにし、残りの大問で満点回収を狙う最高の大人の戦略。',
          commentEn: '✅ Premium mental defense! Better to clear your mind and conquer all remaining points.'
        }
      ]
    },
    {
      id: 4,
      titleJa: 'マークシートの最終点検中、残り時間わずか5分！なんと「マークシートが1行分ズレて塗られている」ことに気づく！',
      titleEn: 'During bubble sheet inspection with 5 minutes left, you discover your answers are shifted by 1 full row!',
      options: [
        {
          textJa: 'パニックになり、全て消しゴムで消して問1から完璧に塗り直そうとする',
          textEn: 'Panic, erase everything, and try to re-bubble everything from Question 1',
          timeEffect: -5.0,
          stressEffect: 50,
          scoreEffect: 0,
          commentJa: '❌ 時間切れ！残り5分で全消去・完全塗り直しは物理的に不可能。完全に頭が真っ白になります。',
          commentEn: '❌ Out of time! Physically impossible. A complete meltdown will occur.'
        },
        {
          textJa: '3秒深呼吸。ズレの「起点」を瞬時に特定し、そこから先だけを高速で部分修正し、読解などの高配点部分を死守する',
          textEn: 'Take a 3s breath. Locate the shifting "origin", patch only the affected rows, and defend reading high-point questions.',
          timeEffect: -1.0,
          stressEffect: -20,
          scoreEffect: 25,
          commentJa: '✅ 驚異的な危機管理！完璧を捨て「被害を最小限に抑える」大人の決断が、合格圏死守へと導きました。',
          commentEn: '✅ Masterful crisis management! Sacrificing perfection to save high-value answers saved your JLPT pass.'
        },
        {
          textJa: 'パニックのまま、とりあえず修正を諦めて残りの未マーク欄を最後まで塗る',
          textEn: 'In panic, ignore the shifting and just keep bubblimg the rest of the sheet',
          timeEffect: -0.2,
          stressEffect: 20,
          scoreEffect: 8,
          commentJa: '🔺 ズレた箇所は全滅しますが、パニックで時間を使い果たして「空欄」にするよりは、わずかに望みが残ります。',
          commentEn: '🔺 Shifted parts are lost, but leaving bubbles is slightly better than completely blank rows.'
        }
      ]
    },
    {
      id: 5,
      titleJa: '筆記試験の最終盤。残り時間わずか12分。しかし、N1読解の最難関『複数文書の統合理解（大問12）』がまるごと手つかずで残っている！',
      titleEn: 'Final minutes of Reading. Only 12 minutes left, but the massive "Integrated Comprehension" is untouched!',
      options: [
        {
          textJa: '焦って超特急で本文をスキャンし、すべての文章を力技で読み切ろうとする',
          textEn: 'Panic, scan the long texts at lightspeed, and try to force-read everything',
          timeEffect: -12,
          stressEffect: 50,
          scoreEffect: 5,
          commentJa: '❌ パニックで文章が頭に入りません！時間切れになり、最後は「残り全部の回答をAで塗りつぶす」悲惨な事態に。',
          commentEn: '❌ Brain freezes under panic! Time ran out, forcing you to random-guess the remaining sheets.'
        },
        {
          textJa: '文章を読む前に「問いの選択肢」を読み、何が比較されているかのキーワードを特定。2つの文書の「共通点・対立点」だけを狙い撃ちスキャンする',
          textEn: 'Read the question options first to locate core comparison keys. Target-scan common/opposing points.',
          timeEffect: -10,
          stressEffect: -10,
          scoreEffect: 25,
          commentJa: '✅ 天才的！これぞProject Eagleで磨いた長文攻略術。制限時間内に最も配点の高い問いをピンポイントで完答！',
          commentEn: '✅ Genius! The core long-passage method of Project Eagle. You secured the highest score points in time.'
        },
        {
          textJa: '配点が同じ情報検索（最後のチラシ問題）を先に解き、統合理解は3問中1問だけ確実に解いて残りは諦める',
          textEn: 'Solve the simpler "Information Retrieval" flyer first, and secure just 1 out of 3 comparison questions',
          timeEffect: -8,
          stressEffect: -5,
          scoreEffect: 18,
          commentJa: '✅ 現実的かつ極めて賢い戦略！「全問解く」のを諦め、「部分点を最大化する」大人の戦術で見事合格圏内を死守しました。',
          commentEn: '✅ Practical and highly strategic! Giving up on "full solve" to maximize partial scores saved your pass mark.'
        }
      ]
    }
  ],
  N2: [
    {
      id: 1,
      titleJa: '試験開始！文法セクションの「星マーク並び替え」で、選択肢の繋がりが全く見えずパニック！',
      titleEn: 'Exam starts! In "Star Scramble" grammar, options seem completely disconnected, starting a panic...',
      options: [
        {
          textJa: 'パーツを頭の中だけで何度も組み立て直して2分フリーズする',
          textEn: 'Try to rearrange the fragments repeatedly in your head, freezing for 2 minutes',
          timeEffect: -3,
          stressEffect: 25,
          scoreEffect: 5,
          commentJa: '❌ 時間の浪費！頭の中の処理限界を超えています。問題用紙に書き出すべきです。',
          commentEn: '❌ Time sink! Exceeded your brain processing limits. You must write them down.'
        },
        {
          textJa: '助詞と名詞の結合（例：「に」＋「伴って」等）を問題用紙に小さくグループ化して書き出してみる',
          textEn: 'Group particles and verbs (e.g. "ni" + "tomonatte") on the exam paper in mini groups',
          timeEffect: -1,
          stressEffect: -10,
          scoreEffect: 25,
          commentJa: '✅ 大正解！視覚化することで法則が浮かび上がります。わずか1分で星マークの正解位置を特定。',
          commentEn: '✅ Perfect! Visualizing fragments exposes the rule. Found the correct star position in 1 minute.'
        },
        {
          textJa: '1分悩んで分からなければ「適当な選択肢」を塗って直感で進む',
          textEn: 'If stuck for 1 minute, bubble a random choice and follow your intuition',
          timeEffect: -1,
          stressEffect: 0,
          scoreEffect: 15,
          commentJa: '✅ 堅実なスピード戦略！星マークは1問2点。深追いせず読解の5点問題へ時間を残すのがプロの鉄則です。',
          commentEn: '✅ Fast and robust! Star Qs are 2pts. Don\'t linger; saving time for 5pt Reading Qs is the pro rule.'
        }
      ]
    },
    {
      id: 2,
      titleJa: '【リスニング中】近隣の道路から突如、甲高い救急車のサイレン音が接近！放送の「キーフレーズ」が重なって消された！',
      titleEn: '【Listening】A high-pitched ambulance siren suddenly passes by! The audio\'s key phrase is completely blocked!',
      options: [
        {
          textJa: '聞こえなかった瞬間を何度も巻き戻そうと考えてしまい、現在流れている次の会話を完全に聞き逃す',
          textEn: 'Obsess over the missed words, completely losing the current dialogue',
          timeEffect: -2.5,
          stressEffect: 35,
          scoreEffect: 5,
          commentJa: '❌ パニック連鎖！リスニングでは「終わった問題は即忘れる」ことができなければ、全滅します。',
          commentEn: '❌ Panic cascade! If you can\'t forget the past in listening, your rhythm falls completely.'
        },
        {
          textJa: '外音トラブルは全員共通と捉え、残りの会話の流れと、印刷された選択肢のキーワードから論理的に正解を絞り込む',
          textEn: 'Know that everyone suffers the same. Use the remaining dialog flow and options to deduce the choice.',
          timeEffect: -0.2,
          stressEffect: -10,
          scoreEffect: 25,
          commentJa: '✅ 最強のメンタル！外的要因に振り回されず、残された手がかりで淡々と最善を尽くすのが合格の極意。',
          commentEn: '✅ Unstoppable mental strength! Maximizing logical guess from remaining clues is the master way.'
        },
        {
          textJa: '深く目を閉じ、「深呼吸して30秒捨てる」（※緊急リセット）',
          textEn: 'Close your eyes deeply, breathing in/out, sacrificing 30s to clear all emotional distress.',
          timeEffect: -0.5,
          stressEffect: -25,
          scoreEffect: 15,
          isDeepBreathe: true,
          commentJa: '✅ 素晴らしい判断！一時的に撤退し、次の問いの先読みタイミングで脳内を最高ステートに戻しました。',
          commentEn: '✅ Excellent choice! Withdrawing temporarily resets your mind for the next major questions.'
        }
      ]
    },
    {
      id: 3,
      titleJa: '中盤。「読解で時間が予想以上にかかり、残りの全文章に対して時間が足りない！」と途中で気づく。',
      titleEn: 'Midway. You realize reading is taking longer than expected, and you lack time for remaining texts!',
      options: [
        {
          textJa: 'とにかく急いで読むスピードを上げ、雑にサーフィン読みをする',
          textEn: 'Increase your reading speed blindly, surfing the text carelessly',
          timeEffect: -10,
          stressEffect: 35,
          scoreEffect: 5,
          commentJa: '❌ 内容が一切頭に残らず、同じ問題を何度も解き直す羽目になりました。大失点。',
          commentEn: '❌ Nothing sticks! You ended up re-reading multiple questions, leading to huge score losses.'
        },
        {
          textJa: '最後の「情報検索」は5分で解けると判断。一番重い「主張理解（大問11）」を捨て、中短文を精読して確実な得点を狙う',
          textEn: 'Estimate last flyer retrieval takes 5m. Abandon heaviest passage, secure mid-short ones with precision.',
          timeEffect: -8,
          stressEffect: -15,
          scoreEffect: 22,
          commentJa: '✅ 究極の実戦戦術！捨てる勇気が合格を呼び込みます。精読した中短文はほぼ満点。',
          commentEn: '✅ Ultimate real-world strategy! The courage to abandon heavy Qs secure pass marks. Almost perfect on secured ones.'
        },
        {
          textJa: '問題用紙に「あと◯分でこの文章を終わらせる」と目標時間を大きく書いて脳にプレッシャーを与える',
          textEn: 'Write your target time limit in large letters on the exam paper to pressure your brain',
          timeEffect: -7,
          stressEffect: 10,
          scoreEffect: 18,
          commentJa: '✅ 素晴らしい時間意識！時計を見すぎるロスを防ぎ、極度の集中状態で読解を乗り切りました。',
          commentEn: '✅ Great time awareness! Prevented constant watch-checking, conquering reading under hyper-focus.'
        }
      ]
    },
    {
      id: 4,
      titleJa: '最終盤の聴解（リスニング）試験。「課題理解（大問1）」で最初の人物設定のアナウンスを一瞬聞き逃した！',
      titleEn: 'Final Listening test. In Task Comprehension (Q1), you missed the first situational announcement!',
      options: [
        {
          textJa: '聞き逃した設定が気になり、音声が流れている間も「誰の話だっけ...」と考え続ける',
          textEn: 'Keep wondering "Wait, who was speaking?" while the rest of the audio is playing',
          timeEffect: -3,
          stressEffect: 45,
          scoreEffect: 0,
          commentJa: '❌ 最悪の雪崩現象！過去に囚われた結果、大問1の残りすべての情報も聞き逃し、次の大問2の先読みも崩壊しました。',
          commentEn: '❌ Disastrous chain reaction! Obsessing over the past lost you all remaining info and ruined the next question.'
        },
        {
          textJa: '聞き逃した瞬間にその問題は「無かったもの（損失）」と割り切り、今流れている中盤〜終盤の会話情報だけに耳を研ぎ澄ます',
          textEn: 'Accept it as a lost cause instantly. Shift your ears 100% to the current mid-to-late dialogue clues.',
          timeEffect: -1,
          stressEffect: -10,
          scoreEffect: 15,
          commentJa: '✅ 完璧な忘却コントロール！後半部分のキーワード（「では明日までにやっておきます」等）から、見見事正解を推測！',
          commentEn: '✅ Perfect forget-and-focus control! From late keywords, you successfully guessed the right choice.'
        },
        {
          textJa: '選択肢のメモから、描かれている絵や人物の違いから状況を逆推測しようとする',
          textEn: 'Try to reverse-engineer the situation from choices/illustration differences',
          timeEffect: -1.5,
          stressEffect: 10,
          scoreEffect: 12,
          commentJa: '✅ 高度なリカバリー！絵の細部の差異（帽子をかぶっているか等）に着目し、選択肢を2つに絞り込みました。',
          commentEn: '✅ Advanced recovery! Pinpointing hats or specific gear in drawings narrowed the choices down to 2.'
        }
      ]
    },
    {
      id: 5,
      titleJa: '試験終了5分前。なんと「マークシートが1行下にずれて塗られている」ことに唐突に気づく！',
      titleEn: '5 minutes before exam ends. You suddenly realize your bubble sheet rows have shifted by one full slot!',
      options: [
        {
          textJa: '大絶叫してパニックになり、とりあえず残りの全問題を空欄のまま諦めて泣き伏せる',
          textEn: 'Scream in panic, leaving everything else blank, giving up on the test',
          timeEffect: -4.5,
          stressEffect: 50,
          scoreEffect: 0,
          commentJa: '❌ メンタル崩落！1点でも貪り食う精神こそが合格者の証。絶対に諦めてはいけません。',
          commentEn: '❌ Mental defeat! Unacceptable. High-scorers never give up until the final chime.'
        },
        {
          textJa: '深呼吸を1回。ズレの開始行に小さくペンで印をつけ、そこから下の行だけを素早く消して超高速マーク補修をかける',
          textEn: 'One breath. Mark the shift origin, erase only from that line down, and execute speed patching.',
          timeEffect: -1.0,
          stressEffect: -15,
          scoreEffect: 25,
          commentJa: '✅ 奇跡的な冷静さ！5分あれば15問前後の修正は十分に可能。部分修正によって合格点を死守しました！',
          commentEn: '✅ Miracle composure! 5 minutes is plenty to fix 15 bubbles. Composure secured your pass.'
        },
        {
          textJa: 'ズレたものは仕方ないと諦め、残りのまだ解いていない大問をズレた位置のまま高速でマークする',
          textEn: 'Accept the shift as fate and speed-fill the remaining bubbles on the shifted slots',
          timeEffect: -0.2,
          stressEffect: 15,
          scoreEffect: 8,
          commentJa: '🔺 ズレた部分は不正解になりますが、マーク漏れの「0点」よりは、運良く正答が一致する確率が数パーセント残ります。',
          commentEn: '🔺 Though shifted rows are wrong, filled bubbles still leave a few % chance of matching correct rows.'
        }
      ]
    }
  ]
};

export default function JlptPressureTrainer() {
  const navigate = useNavigate();
  const location = useLocation();
  const isEn = location.pathname.endsWith('-en');

  const [level, setLevel] = useState('N2');
  const [gameState, setGameState] = useState('lobby'); // lobby, playing, result
  const [currentScenarioIdx, setCurrentScenarioIdx] = useState(0);
  
  // Game parameters
  const [timeRemaining, setTimeRemaining] = useState(60); // minutes/points
  const [stressLevel, setStressLevel] = useState(30); // 0 to 100
  const [mentalScore, setMentalScore] = useState(50);
  const [selectedOption, setSelectedOption] = useState(null);

  // Task 47: Decision reaction time tracking
  const [scenarioStartTime, setScenarioStartTime] = useState(0);
  const [decisionTimes, setDecisionTimes] = useState([]);

  // Task 46: Breathing tranquil overlay
  const [isBreathing, setIsBreathing] = useState(false);
  const [breathingText, setBreathingText] = useState('Suuuu... (Inhale)');

  // Task 50: Accelerating countdown timer
  const [questionTimer, setQuestionTimer] = useState(15);
  const timerRef = useRef(null);

  const scenarios = JLPT_SCENARIOS[level] || JLPT_SCENARIOS['N2'];
  const currentScenario = scenarios[currentScenarioIdx];

  useEffect(() => {
    document.title = isEn ? 'JLPT Exam Pressure & Pacing Trainer | Project Eagle' : 'JLPT 本番時間プレッシャー＆メンタル攻略ゲーム | Project Eagle';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', isEn ? 'Train your mental pacing and crisis management skills in this simulated interactive JLPT exam game.' : '本番で焦らない最強のメンタルを鍛える！制限時間内に発生する難問や雑音トラブルに対し、適切な「損切り・深呼吸」を選んで合格メンタル値を最大化するシミュレーター。');
  }, [isEn]);

  // Clean up interval
  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  // Handle countdown logic
  useEffect(() => {
    if (gameState === 'playing' && !selectedOption && !isBreathing) {
      setQuestionTimer(15);
      setScenarioStartTime(Date.now());
      
      clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setQuestionTimer(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleTimeout();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [gameState, currentScenarioIdx, selectedOption, isBreathing]);

  const handleTimeout = () => {
    // Punish for freeze (Task 50)
    handleVibrate();
    setStressLevel(prev => Math.min(100, prev + 35));
    setTimeRemaining(prev => Math.max(0, prev - 4));
    setMentalScore(prev => Math.max(0, prev - 15));
    
    const timeoutOption = {
      commentJa: '⏱️ 時間切れ！難問を前に完全に「フリーズ」してしまいました。本番なら大失点＆大パニック決定です。即座に「捨てる（損切り）」選択ができなければ、合格は掴めません。',
      commentEn: '⏱️ Time Out! You froze in front of a tough challenge. In the real exam, this is a major loss. You must learn to "cut losses" instantly.'
    };
    setSelectedOption(timeoutOption);
    setDecisionTimes(prev => [...prev, 15000]);
  };

  const startGame = () => {
    setGameState('playing');
    setCurrentScenarioIdx(0);
    setTimeRemaining(60);
    setStressLevel(30);
    setMentalScore(50);
    setSelectedOption(null);
    setDecisionTimes([]);
    setIsBreathing(false);
  };

  // Task 40: Haptics vibration
  const handleVibrate = () => {
    if (navigator.vibrate) {
      navigator.vibrate([15, 30, 15]);
    }
  };

  // Task 46: Deep breathing tranquil effect triggers 3s animation representing 30s virtual rest
  const startBreathingCycle = (opt) => {
    setIsBreathing(true);
    handleVibrate();
    
    let stage = 0;
    const breatheInterval = setInterval(() => {
      stage += 1;
      if (stage === 1) setBreathingText(isEn ? 'Haaaah... (Exhale)' : '吐いてハァァァァ...');
      if (stage === 2) setBreathingText(isEn ? 'Calm your focus...' : '鷲のように、冷静に...');
      if (stage === 3) {
        clearInterval(breatheInterval);
        setIsBreathing(false);
        applyOptionEffects(opt);
      }
    }, 1000);
  };

  const handleSelectOption = (opt) => {
    clearInterval(timerRef.current);
    const clickDuration = Date.now() - scenarioStartTime;
    setDecisionTimes(prev => [...prev, clickDuration]);

    if (opt.isDeepBreathe) {
      startBreathingCycle(opt);
    } else {
      applyOptionEffects(opt);
    }
  };

  const applyOptionEffects = (opt) => {
    setSelectedOption(opt);
    setTimeRemaining(prev => Math.max(0, prev + opt.timeEffect));
    setStressLevel(prev => Math.min(100, Math.max(0, prev + opt.stressEffect)));
    setMentalScore(prev => Math.min(100, Math.max(0, prev + opt.scoreEffect)));
    handleVibrate();
  };

  const handleNext = () => {
    setSelectedOption(null);
    if (currentScenarioIdx < scenarios.length - 1) {
      setCurrentScenarioIdx(prev => prev + 1);
    } else {
      setGameState('result');
    }
  };

  // Task 47: Decision reaction time calculation
  const getAverageReactionTime = () => {
    if (decisionTimes.length === 0) return 0;
    const sum = decisionTimes.reduce((a, b) => a + b, 0);
    return (sum / decisionTimes.length / 1000).toFixed(2);
  };

  const getReactSpeedScore = () => {
    const avg = parseFloat(getAverageReactionTime());
    if (avg === 0) return 0;
    // Lower average = higher speed score. 2.0s = 100. 10.0s = 30.
    const score = Math.round(110 - avg * 8);
    return Math.max(10, Math.min(100, score));
  };

  // Task 48: AI Resilience Neon Badge calculation
  const getResilienceBadge = () => {
    const finalMental = mentalScore;
    const finalStress = stressLevel;
    
    if (finalMental >= 85 && finalStress <= 40) return { tier: 'SSS', desc: isEn ? 'God-Tier Composure (Eagle Mentor)' : '極限不壊王（鷲の教官）', color: '#00f6ff', textGlow: '0 0 10px #00f6ff, 0 0 20px #00f6ff, 0 0 40px #00a8ff' };
    if (finalMental >= 75 && finalStress <= 55) return { tier: 'SS', desc: isEn ? 'High Composure (Golden Mind)' : '泰然自若（黄金の精神）', color: '#ffb300', textGlow: '0 0 10px #ffb300, 0 0 20px #ffb300, 0 0 40px #ff6f00' };
    if (finalMental >= 60 && finalStress <= 70) return { tier: 'A', desc: isEn ? 'Steady Pacing (Blue Diamond)' : '冷静沈着（蒼水晶）', color: '#2ecc71', textGlow: '0 0 10px #2ecc71, 0 0 20px #2ecc71, 0 0 40px #27ae60' };
    if (finalMental >= 45 && finalStress <= 80) return { tier: 'B', desc: isEn ? 'Normal Resilience (Green Guard)' : '臨機応変（常緑の護衛）', color: '#3498db', textGlow: '0 0 10px #3498db, 0 0 20px #3498db, 0 0 40px #2980b9' };
    if (finalMental >= 30) return { tier: 'C', desc: isEn ? 'Borderline Vulnerable (Yellow Border)' : '暗中模索（黄の境界）', color: '#f1c40f', textGlow: '0 0 10px #f1c40f, 0 0 20px #f1c40f, 0 0 40px #d35400' };
    return { tier: 'D', desc: isEn ? 'Panic Prone (Red Alert)' : '大混乱体質（赤色警報）', color: '#e74c3c', textGlow: '0 0 10px #e74c3c, 0 0 20px #e74c3c, 0 0 40px #c0392b' };
  };

  // Task 49: Tweet Generation with Badge Reflecting Advice
  const shareOnX = () => {
    const badge = getResilienceBadge();
    const text = isEn 
      ? `I achieved the ultimate Rank [${badge.tier}: ${badge.desc}] in Project Eagle's JLPT Stress Pacing Game! Mental Score: ${mentalScore}/100. Average Decision Speed: ${getAverageReactionTime()}s. Can you survive the exam chaos?`
      : `Project EagleのJLPT極限焦り克服ゲームで、本番焦り耐性【Rank ${badge.tier}: ${badge.desc}】を獲得！メンタル値: ${mentalScore}/100、平均判断速度: ${getAverageReactionTime()}秒。この本番プレッシャーを生き残れるか！？`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent('https://soya-eagle-online.web.app/guide/jlpt-pressure-trainer')}`;
    window.open(url, '_blank');
  };

  const getStressBg = () => {
    if (stressLevel >= 80) return 'linear-gradient(135deg, rgba(231,76,60,0.25) 0%, rgba(231,76,60,0.05) 100%)';
    if (stressLevel >= 55) return 'linear-gradient(135deg, rgba(230,126,34,0.18) 0%, rgba(230,126,34,0.04) 100%)';
    return 'linear-gradient(135deg, rgba(46,204,113,0.15) 0%, rgba(46,204,113,0.03) 100%)';
  };

  const getStressColor = () => {
    if (stressLevel >= 80) return '#e74c3c';
    if (stressLevel >= 55) return '#e67e22';
    return '#2ecc71';
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: 'var(--bg-color)', 
      color: 'var(--text-primary)', 
      fontFamily: '"Inter", Arial, sans-serif',
      position: 'relative',
      overflowX: 'hidden'
    }}>
      
      {/* Task 45: Stress >= 80% screen border red pulse glow animation */}
      {gameState === 'playing' && stressLevel >= 80 && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          pointerEvents: 'none',
          zIndex: 9999,
          animation: 'pulseRedBorder 1.2s infinite ease-in-out',
          border: '10px solid #e74c3c',
        }} />
      )}

      <style>{`
        @keyframes pulseRedBorder {
          0% { border-color: rgba(231, 76, 60, 0.4); box-shadow: inset 0 0 20px rgba(231, 76, 60, 0.5); }
          50% { border-color: rgba(231, 76, 60, 0.95); box-shadow: inset 0 0 50px rgba(231, 76, 60, 0.9); }
          100% { border-color: rgba(231, 76, 60, 0.4); box-shadow: inset 0 0 20px rgba(231, 76, 60, 0.5); }
        }
        @keyframes blinkTimerFast {
          0% { opacity: 0.2; color: #e74c3c; transform: scale(1); }
          50% { opacity: 1; color: #ff0000; transform: scale(1.15); }
          100% { opacity: 0.2; color: #e74c3c; transform: scale(1); }
        }
        @keyframes neonPulse {
          0% { text-shadow: 0 0 10px var(--neon-color), 0 0 20px var(--neon-color); }
          50% { text-shadow: 0 0 20px var(--neon-color), 0 0 35px var(--neon-color), 0 0 50px var(--neon-color); }
          100% { text-shadow: 0 0 10px var(--neon-color), 0 0 20px var(--neon-color); }
        }
      `}</style>

      {/* Tranquil Breathing Fullscreen Overlay (Task 46) */}
      <AnimatePresence>
        {isBreathing && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: 'rgba(16, 26, 22, 0.96)',
              zIndex: 10000,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              color: '#a3e4d7',
              textAlign: 'center',
              padding: '20px'
            }}
          >
            <motion.div 
              animate={{ scale: [0.92, 1.25, 0.92], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{
                width: '180px',
                height: '180px',
                borderRadius: '90px',
                border: '4px solid #2ecc71',
                boxShadow: '0 0 30px rgba(46, 204, 113, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '40px',
                background: 'radial-gradient(circle, rgba(46,204,113,0.1) 0%, transparent 70%)'
              }}
            >
              <span style={{ fontSize: '1.25rem', fontWeight: '800', color: '#58d68d' }}>
                🦅 {isEn ? 'Eagle' : '心呼吸'}
              </span>
            </motion.div>
            
            <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#fff', marginBottom: '20px', letterSpacing: '2px' }}>
              {breathingText}
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#a3e4d7', maxWidth: '450px', lineHeight: 1.6 }}>
              {isEn 
                ? 'Sacrificing 30 virtual seconds to fully tranquilize your nerves. High-scorers possess the absolute control to rest.'
                : 'あえて余力時間を捨てることで、脳内パニックを完全に消滅させています。この損切りこそが合格の奥義。'}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header style={{ padding: '16px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--card-border)', background: 'var(--card-bg)' }}>
        <div style={{ fontSize: '1.4rem', fontWeight: '900', cursor: 'pointer' }} onClick={() => navigate('/')}>🦅 Project Eagle</div>
        <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: 'linear-gradient(135deg, var(--primary), #00A6DF)', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '20px', fontWeight: '800', cursor: 'pointer' }}>
          {isEn ? 'Practice Free →' : '無料で練習する →'}
        </button>
      </header>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '50px 20px 80px' }}>
        
        {/* Breadcrumb & Switcher */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '35px', fontSize: '0.9rem', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>🏠 Home</span>
            <span>/</span>
            <span style={{ cursor: 'pointer' }} onClick={() => navigate(isEn ? '/guide/jlpt-en' : '/guide/jlpt')}>{isEn ? 'JLPT Guide' : 'JLPT総合ガイド'}</span>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{isEn ? 'Mental Trainer' : '時間プレッシャーゲーム'}</span>
          </div>

          <button
            onClick={() => navigate(isEn ? '/guide/jlpt-pressure-trainer' : '/guide/jlpt-pressure-trainer-en')}
            style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer' }}
          >
            🌐 {isEn ? '日本語版を読む' : 'Read in English'}
          </button>
        </div>

        {/* Lobby State */}
        {gameState === 'lobby' && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center', padding: '30px 10px' }}>
            <div style={{ fontSize: '4.5rem', marginBottom: '20px' }}>🧠</div>
            <h1 style={{ fontSize: '2.3rem', fontWeight: '900', marginBottom: '16px', background: 'linear-gradient(135deg, var(--text-primary), var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {isEn ? 'JLPT Exam-Day Mental & Pacing Trainer' : 'JLPT 本番時間プレッシャー＆メンタル攻略ゲーム'}
            </h1>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7, marginBottom: '35px' }}>
              {isEn ? 'Knowledge isn\'t everything. The #1 reason for JLPT failure is panic under time pressure. Train your brain to make the right tactical skipping and breathing choices under simulated stress!' : '知力だけでは勝てない。本番で最も受験生を苦しめる「時間の無さ」「難問フリーズ」「焦り」をこのゲームで擬似体験。適切な「損切り（飛ばす）」や「深呼吸」を選び、合格メンタル指数を最大化させましょう！'}
            </p>

            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '25px', maxWidth: '400px', margin: '0 auto 40px' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: '800', color: 'var(--text-muted)', display: 'block', marginBottom: '10px' }}>
                {isEn ? 'CHOOSE SIMULATED LEVEL' : 'シミュレーションするレベルの選択'}
              </span>
              <div style={{ display: 'flex', gap: '6px' }}>
                {['N2', 'N1'].map(lvl => (
                  <button
                    key={lvl}
                    onClick={() => setLevel(lvl)}
                    style={{
                      flex: 1, padding: '12px 0', borderRadius: '12px', border: level === lvl ? 'none' : '1px solid var(--card-border)',
                      background: level === lvl ? 'var(--primary)' : 'var(--bg-color)',
                      color: level === lvl ? '#fff' : 'var(--text-primary)',
                      fontWeight: '800', cursor: 'pointer', transition: 'all 0.2s'
                    }}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={startGame} className="btn-scale" style={{ background: 'linear-gradient(135deg, var(--primary), #00A6DF)', color: '#fff', border: 'none', padding: '18px 55px', borderRadius: '30px', fontWeight: '900', fontSize: '1.2rem', cursor: 'pointer', boxShadow: '0 8px 25px rgba(0,118,255,0.4)' }}>
              🎮 {isEn ? 'Start Simulation Game' : 'ゲームを開始する ➔'}
            </button>
          </motion.div>
        )}

        {/* Playing State */}
        {gameState === 'playing' && (
          <motion.div key={currentScenarioIdx} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
            
            {/* Real-time Pacing & Timer HUD */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', marginBottom: '30px' }}>
              
              {/* Pacing Time */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '20px', padding: '14px 10px', textAlign: 'center' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                  ⏳ {isEn ? 'VIRTUAL TIME REMAINING' : 'バーチャル残り余力時間'}
                </span>
                <span style={{ fontSize: '1.6rem', fontWeight: '900', color: timeRemaining < 15 ? '#e74c3c' : 'var(--text-primary)' }}>
                  {timeRemaining} <span style={{ fontSize: '0.9rem', fontWeight: 'normal' }}>{isEn ? 'pts' : '点分'}</span>
                </span>
              </div>

              {/* Stress Gauge */}
              <div style={{ background: getStressBg(), border: `1px solid ${getStressColor()}33`, borderRadius: '20px', padding: '14px 10px', textAlign: 'center', transition: 'all 0.3s' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: '800', color: getStressColor(), display: 'block', marginBottom: '4px' }}>
                  🚨 {isEn ? 'BRAIN STRESS LEVEL' : '脳内ストレス・焦り度'}
                </span>
                <span style={{ fontSize: '1.6rem', fontWeight: '900', color: getStressColor() }}>
                  {stressLevel}%
                </span>
              </div>

              {/* Task 50: Countdown timer per question that accelerates blinks */}
              <div style={{ 
                background: 'var(--card-bg)', 
                border: '1px solid var(--card-border)', 
                borderRadius: '20px', 
                padding: '14px 10px', 
                textAlign: 'center',
              }}>
                <span style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                  ⏱️ {isEn ? 'DECISION LIMIT' : '最速決断リミット'}
                </span>
                <span style={{ 
                  fontSize: '1.6rem', 
                  fontWeight: '900',
                  display: 'inline-block',
                  animation: questionTimer <= 5 ? `blinkTimerFast ${questionTimer <= 2 ? '0.2s' : '0.4s'} infinite linear` : 'none',
                  color: questionTimer <= 5 ? '#e74c3c' : 'var(--text-primary)'
                }}>
                  {questionTimer} <span style={{ fontSize: '0.9rem', fontWeight: 'normal' }}>{isEn ? 'sec' : '秒'}</span>
                </span>
              </div>

            </div>

            {/* Scenario Display Panel */}
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '30px', boxShadow: '0 8px 32px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <span style={{ background: 'rgba(52,152,219,0.15)', color: 'var(--primary)', fontWeight: '900', padding: '4px 12px', borderRadius: '10px', fontSize: '0.8rem' }}>
                  SCENARIO {currentScenarioIdx + 1} / {scenarios.length}
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  {isEn ? `Exam Level: ${level}` : `試験レベル: ${level}`}
                </span>
              </div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '800', lineHeight: 1.6, margin: 0, color: 'var(--text-primary)' }}>
                {isEn ? currentScenario.titleEn : currentScenario.titleJa}
              </h2>
            </div>

            {/* Options or Feedback */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {!selectedOption ? (
                currentScenario.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(opt)}
                    className="btn-scale"
                    style={{
                      background: 'var(--card-bg)', border: '1px solid var(--card-border)', color: 'var(--text-primary)',
                      padding: '20px 24px', borderRadius: '16px', fontWeight: '800', fontSize: '0.98rem',
                      cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '15px'
                    }}
                  >
                    <span style={{ width: '28px', height: '28px', borderRadius: '14px', background: 'var(--bg-color)', border: '1px solid var(--card-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span style={{ flex: 1 }}>{isEn ? opt.textEn : opt.textJa}</span>
                  </button>
                ))
              ) : (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '30px' }}>
                  <h3 style={{ margin: '0 0 15px 0', fontSize: '1.15rem', fontWeight: '800', color: getStressColor() }}>
                    💡 {isEn ? 'Tactical Feedback' : '行動のフィードバック'}
                  </h3>
                  <p style={{ margin: '0 0 25px 0', color: 'var(--text-secondary)', fontSize: '1.02rem', lineHeight: 1.7, fontWeight: '600' }}>
                    {isEn ? selectedOption.commentEn : selectedOption.commentJa}
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button onClick={handleNext} className="btn-scale" style={{ background: 'var(--primary)', color: '#fff', border: 'none', padding: '12px 35px', borderRadius: '20px', fontWeight: '800', cursor: 'pointer' }}>
                      {isEn ? 'Next Scenario ➔' : '次のシナリオへ ➔'}
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {/* Result State */}
        {gameState === 'result' && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center' }}>
            
            {/* Task 48: Glowing Neon Badge Display Container */}
            <div style={{ marginBottom: '35px', padding: '10px' }}>
              <span style={{ display: 'block', fontSize: '0.9rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '10px' }}>
                🏆 {isEn ? 'AI EVALUATED RESILIENCE TIER' : 'AIによる本番焦り耐性判定'}
              </span>
              <div style={{
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '25px 50px',
                borderRadius: '30px',
                background: 'rgba(15, 23, 42, 0.8)',
                border: `3px solid ${getResilienceBadge().color}`,
                boxShadow: `0 0 20px ${getResilienceBadge().color}50, inset 0 0 15px ${getResilienceBadge().color}30`
              }}>
                <span style={{
                  fontSize: '4.5rem',
                  fontWeight: '950',
                  color: getResilienceBadge().color,
                  lineHeight: '1.1',
                  letterSpacing: '1px',
                  animation: 'neonPulse 2s infinite ease-in-out',
                  '--neon-color': getResilienceBadge().color
                }}>
                  {getResilienceBadge().tier}
                </span>
                <span style={{
                  fontSize: '1.2rem',
                  fontWeight: '800',
                  color: '#fff',
                  marginTop: '10px',
                  letterSpacing: '1px'
                }}>
                  {getResilienceBadge().desc}
                </span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>
              
              {/* Mental score */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '20px', textAlign: 'center' }}>
                <span style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '8px' }}>
                  🛡️ {isEn ? 'MENTAL PASS SCORE' : '本番対応メンタル指数'}
                </span>
                <span style={{ fontSize: '2.5rem', fontWeight: '900', color: mentalScore >= 75 ? '#2ecc71' : '#e67e22' }}>
                  {mentalScore} <span style={{ fontSize: '1.1rem', fontWeight: 'normal', color: 'var(--text-muted)' }}>/ 100</span>
                </span>
              </div>

              {/* Stress outcome */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '20px', textAlign: 'center' }}>
                <span style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '8px' }}>
                  ⏳ {isEn ? 'SAVED EXAM TIME' : '残存余力試験時間'}
                </span>
                <span style={{ fontSize: '2.5rem', fontWeight: '900', color: timeRemaining >= 45 ? 'var(--primary)' : '#e74c3c' }}>
                  {timeRemaining} <span style={{ fontSize: '1.1rem', fontWeight: 'normal', color: 'var(--text-muted)' }}>/ 60</span>
                </span>
              </div>

              {/* Task 47: Decision reaction time display */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '20px', textAlign: 'center' }}>
                <span style={{ display: 'block', fontSize: '0.78rem', fontWeight: '800', color: 'var(--text-muted)', marginBottom: '8px' }}>
                  ⚡ {isEn ? 'REACT SPEED RATING' : '判断速度レーティング'}
                </span>
                <span style={{ fontSize: '2.5rem', fontWeight: '900', color: getReactSpeedScore() >= 80 ? '#00f6ff' : '#f1c40f' }}>
                  {getReactSpeedScore()} <span style={{ fontSize: '1.1rem', fontWeight: 'normal', color: 'var(--text-muted)' }}>/ 100</span>
                </span>
                <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  {isEn ? `Avg: ${getAverageReactionTime()} sec` : `平均判断: ${getAverageReactionTime()}秒`}
                </span>
              </div>

            </div>

            {/* Verdict Box */}
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '24px', padding: '30px', borderLeft: '6px solid var(--primary)', textAlign: 'left', marginBottom: '40px' }}>
              <h3 style={{ margin: '0 0 10px 0', fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                📢 {isEn ? 'Mental Pacing Verdict' : 'AIによるメンタル・時間マネジメント診断'}
              </h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.98rem' }}>
                {mentalScore >= 70 ? (
                  isEn 
                    ? 'Superb! You possess the "courage to skip". You understand that abandoning impossible 2pt questions to secure time for 5pt reading passages is the ultimate secret to passing. Keep this rhythm on exam day!'
                    : '素晴らしい！あなたには「捨てる勇気（損切り）」が完全に備わっています。2点の問題に固執せず、高配点の読解や確実な部分点を回収することが合格の最大の鍵であることを理解しています。本番もこのリズムで乗り切りましょう！'
                ) : (
                  isEn 
                    ? 'Caution: You have a tendency to freeze when encountering unknown words or distractions. Remember, lingering for more than 1 minute on any vocabulary or grammar question is highly risky. Practice rapid skipping to save your Reading time!'
                    : '要注意！難問や雑音トラブルに対して「頭だけで考えすぎてフリーズする（抱え込み）」の傾向があります。JLPTでは、どんなに考えても分からない問題に1分以上割くのは自殺行為です。本番は瞬時に直感マークし、次の問題へ進む練習（損切り）を徹底しましょう！'
                )}
              </p>
            </div>

            {/* CTAs */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', flexWrap: 'wrap' }}>
              <button onClick={startGame} style={{ background: 'var(--bg-color)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', padding: '14px 30px', borderRadius: '25px', fontWeight: '800', cursor: 'pointer' }}>
                🔄 {isEn ? 'Try Again' : 'もう一度挑戦'}
              </button>
              
              {/* Task 49: Tweet share integration */}
              <button onClick={shareOnX} style={{ background: '#1da1f2', color: '#fff', border: 'none', padding: '14px 30px', borderRadius: '25px', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                🐦 {isEn ? 'Share Rank on X' : '耐性ランクをXでシェア'}
              </button>

              <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: 'linear-gradient(135deg, var(--primary), #00A6DF)', color: '#fff', border: 'none', padding: '14px 40px', borderRadius: '25px', fontWeight: '900', cursor: 'pointer' }}>
                🦅 {isEn ? 'Start Speed Practice Now' : '無料で実戦スピード練習へ ➔'}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
