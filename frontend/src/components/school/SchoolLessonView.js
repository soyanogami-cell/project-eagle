// ============================================
// 🏫 Soya Eagle School — Lesson View
// 授業シミュレーション: 黒板UI、問題、スタンプ
// ============================================
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { playSchoolBell, playCorrectSound, playTone, playSchoolTTS } from '../../utils/audio';
import '../../styles/school.css';

function SchoolLessonView({ subject, unit, lesson, onComplete, onBack }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [showBell, setShowBell] = useState(true);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [totalQuizzes, setTotalQuizzes] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [activePianoKey, setActivePianoKey] = useState(null);
  const feedbackTimer = useRef(null);

  const steps = lesson.steps || [];
  const step = steps[currentStep];

  const PIANO_KEYS = [
    { label: 'ド', freq: 261.63 },
    { label: 'レ', freq: 293.66 },
    { label: 'ミ', freq: 329.63 },
    { label: 'ファ', freq: 349.23 },
    { label: 'ソ', freq: 392.00 },
    { label: 'ラ', freq: 440.00 },
    { label: 'シ', freq: 493.88 },
    { label: '高いド', freq: 523.25 }
  ];

  // Bell animation on start
  useEffect(() => {
    // Quick visual bell only
    const timer = setTimeout(() => setShowBell(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Cleanup feedback timer
  useEffect(() => {
    return () => {
      if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
    };
  }, []);

  const handleAnswer = useCallback((answer) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(answer);
    const isCorrect = answer === step.correct;

    setTotalQuizzes(prev => prev + 1);
    if (isCorrect) {
      setScore(prev => prev + 1);
      playCorrectSound(0);
    } else {
      // Small "buzzer" tone for incorrect
      playTone(150, 'square', 0.2);
    }

    setShowFeedback(true);
    feedbackTimer.current = setTimeout(() => {
      setShowFeedback(false);
      setSelectedAnswer(null);
      setActivePianoKey(null);

      // Move to next step or complete
      if (currentStep < steps.length - 1) {
        setCurrentStep(prev => prev + 1);
      } else {
        setIsComplete(true);
      }
    }, isCorrect ? 1200 : 2000);
  }, [selectedAnswer, step, currentStep, steps.length]);

  const handleNextStep = useCallback(() => {
    setActivePianoKey(null);
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setIsComplete(true);
    }
  }, [currentStep, steps.length]);

  const handleFinish = useCallback(() => {
    onComplete(lesson.id, totalQuizzes > 0 ? Math.round((score / totalQuizzes) * 100) : 100);
  }, [onComplete, lesson.id, score, totalQuizzes]);

  // Bell overlay
  if (showBell) {
    return (
      <div className="bell-animation">
        <div>
          <div className="bell-icon">🔔</div>
          <div style={{
            textAlign: 'center',
            fontFamily: 'var(--school-font)',
            fontSize: 22,
            fontWeight: 800,
            marginTop: 16,
            color: '#3D2C1E'
          }}>
            キンコンカンコン♪
          </div>
        </div>
      </div>
    );
  }

  // Complete screen
  if (isComplete) {
    const pct = totalQuizzes > 0 ? Math.round((score / totalQuizzes) * 100) : 100;
    const msg = pct === 100 ? 'カンペキ！すごい！🌟' 
              : pct >= 80 ? 'よく がんばったね！👏'
              : pct >= 60 ? 'もう すこしだね！💪'
              : 'つぎは がんばろう！🔥';

    return (
      <div className="lesson-container">
        <div className="lesson-complete">
          <div className="lesson-complete-stamp">💮</div>
          <div className="lesson-complete-title">じゅぎょう おわり！</div>
          <div className="lesson-complete-score">{pct}てん</div>
          <div className="lesson-complete-msg">{msg}</div>
          <div className="lesson-complete-msg" style={{ fontSize: 14 }}>
            {score}/{totalQuizzes} もんだい せいかい
          </div>
          <div className="lesson-btn-row">
            <button className="lesson-next-btn" onClick={handleFinish}>
              もどる 🏫
            </button>
          </div>

          {/* ===== AUDIBLE AD (FOR PARENTS) ===== */}
          <div style={{ marginTop: 40, padding: 16, background: '#FFF9E6', borderRadius: 12, border: '2px dashed #FFB300', textAlign: 'center' }}>
            <div style={{ fontSize: 13, fontWeight: 'bold', color: '#E65100', marginBottom: 8 }}>👨‍👩‍👧 親御さんへ</div>
            <div style={{ fontSize: 14, color: '#444', marginBottom: 12, lineHeight: 1.5 }}>
              お子様の「読み聞かせ」や「耳からの学習」に Audible を活用しませんか？<br/>
              名作絵本や児童書など、プロの朗読が聴き放題です。
            </div>
            <a 
              href="https://www.amazon.co.jp/hz/audible/mlp?ie=UTF8&_encoding=UTF8&ASIN=B077S36G2Z&linkCode=ll2&tag=soyanogami-22&linkId=a60517895ce72c5e63c654a559318bcc&ref_=as_li_ss_tl" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ display: 'inline-block', padding: '12px 24px', background: '#FF9900', color: 'white', fontWeight: 'bold', textDecoration: 'none', borderRadius: 24, boxShadow: '0 4px 0 #D87B00' }}
            >
              🎧 Audible 30日間無料体験
            </a>
          </div>
        </div>
      </div>
    );
  }

  const progress = steps.length > 0 ? ((currentStep + 1) / steps.length) * 100 : 0;

  return (
    <div className={`lesson-container lesson-theme-${subject.subject}`}>
      <div className="lesson-content-wrapper">
        {/* Header with progress */}
        <div className="lesson-header">
          <button
            className="school-back-btn"
            style={{ background: 'rgba(0,0,0,0.06)', color: '#3D2C1E', fontSize: 16, width: 36, height: 36 }}
            onClick={onBack}
          >
            ✕
          </button>
          <div
            className="lesson-subject-badge"
            style={{ background: subject.color }}
          >
            {subject.icon} {lesson.title}
          </div>
          <div className="lesson-progress-wrap">
            <div className="lesson-progress-bar" style={{ width: `${progress}%` }} />
          </div>
          <div className="lesson-step-count">{currentStep + 1}/{steps.length}</div>
        </div>

        {/* Teaching step */}
        {step.type === 'teach' && (
          <>
            <div className="chalkboard">
              <div className="chalk-text chalk-text-sm" style={{ marginBottom: 8, opacity: 0.7 }}>
                {step.chalkTitle || 'めあて'}
              </div>
              <div className="chalk-text">{step.chalkText}</div>
              <button className="school-tts-btn" onClick={() => playSchoolTTS(`/assets/audio/school/school_${lesson.id}_s${currentStep}_chalk.mp3`, step.chalkText)}>🔊 よむ</button>
              {step.visual && (
                <div className="chalk-visual">{step.visual}</div>
              )}
            </div>

            <div className="lesson-content">
              {step.explanation && (
                <div className="lesson-question" style={{ fontSize: 'clamp(15px, 3.5vw, 18px)', lineHeight: 1.8, textAlign: 'left', whiteSpace: 'pre-line' }}>
                  {step.explanation}
                  <div style={{ textAlign: 'center', marginTop: 12 }}>
                    <button className="school-tts-btn" onClick={() => playSchoolTTS(`/assets/audio/school/school_${lesson.id}_s${currentStep}_exp.mp3`, step.explanation)}>🔊 よみあげる</button>
                    {(step.audioFreq || step.audioSequence || step.ttsVoice) && (
                      <button 
                        className="school-tts-btn" 
                        style={{ marginLeft: 10, background: '#E91E8A', color: 'white', borderColor: '#C2185B', boxShadow: '0 4px 0 #C2185B' }}
                        onClick={() => {
                          if (step.ttsVoice) {
                            window.speechSynthesis.cancel();
                            const u = new SpeechSynthesisUtterance(step.ttsVoice.text);
                            u.lang = step.ttsVoice.lang || 'ja-JP';
                            u.pitch = step.ttsVoice.pitch || 1.0;
                            u.rate = step.ttsVoice.rate || 1.0;
                            window.speechSynthesis.speak(u);
                          } else if (step.audioSequence) {
                            step.audioSequence.forEach(note => {
                              setTimeout(() => playTone(note.freq, note.type || step.audioType || 'triangle', note.duration || 0.6, note.vol || 0.3), note.delay || 0);
                            });
                          } else {
                            const freqs = Array.isArray(step.audioFreq) ? step.audioFreq : [step.audioFreq];
                            const type = step.audioType || 'triangle';
                            freqs.forEach(f => playTone(f, type, 0.6, 0.3));
                          }
                        }}
                      >
                        🎵 おとをきく
                      </button>
                    )}
                  </div>
                </div>
              )}
              {step.inputMode === 'keyboard' && (
                <div style={{ textAlign: 'center' }}>
                  <div className="piano-keyboard">
                    {PIANO_KEYS.map((k, i) => (
                      <button 
                        key={i} 
                        className={`piano-key ${activePianoKey === k.label ? 'selected' : ''}`}
                        onClick={() => {
                          playTone(k.freq, step.audioType || 'triangle', 0.4);
                          setActivePianoKey(k.label);
                        }}
                      >
                        {k.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <button className="lesson-next-btn" onClick={handleNextStep}>
                つぎへ ▶
              </button>
            </div>
          </>
        )}

      {/* Quiz step */}
      {step.type === 'quiz' && (
        <div className="lesson-content">
          {step.visual && (
            <div className="lesson-visual">{step.visual}</div>
          )}
          <div className="lesson-question" style={{ position: 'relative' }}>
            {step.question}
            <div style={{ textAlign: 'center', marginTop: 12 }}>
              <button className="school-tts-btn" onClick={() => playSchoolTTS(`/assets/audio/school/school_${lesson.id}_s${currentStep}_q.mp3`, step.question)}>🔊 もんだいをきく</button>
              {(step.audioFreq || step.audioSequence || step.ttsVoice) && (
                <button 
                  className="school-tts-btn" 
                  style={{ marginLeft: 10, background: '#E91E8A', color: 'white', borderColor: '#C2185B', boxShadow: '0 4px 0 #C2185B' }}
                  onClick={() => {
                    if (step.ttsVoice) {
                      window.speechSynthesis.cancel();
                      const u = new SpeechSynthesisUtterance(step.ttsVoice.text);
                      u.lang = step.ttsVoice.lang || 'ja-JP';
                      u.pitch = step.ttsVoice.pitch || 1.0;
                      u.rate = step.ttsVoice.rate || 1.0;
                      window.speechSynthesis.speak(u);
                    } else if (step.audioSequence) {
                      step.audioSequence.forEach(note => {
                        setTimeout(() => playTone(note.freq, note.type || step.audioType || 'triangle', note.duration || 0.6, note.vol || 0.3), note.delay || 0);
                      });
                    } else {
                      const freqs = Array.isArray(step.audioFreq) ? step.audioFreq : [step.audioFreq];
                      const type = step.audioType || 'triangle';
                      freqs.forEach(f => playTone(f, type, 0.6, 0.3));
                    }
                  }}
                >
                  🎵 おとをきく
                </button>
              )}
            </div>
          </div>
          {step.inputMode === 'keyboard' ? (
            <div style={{ textAlign: 'center' }}>
              <div className="piano-keyboard">
                {PIANO_KEYS.map((k, i) => (
                  <button 
                    key={i} 
                    className={`piano-key ${activePianoKey === k.label ? 'selected' : ''}`}
                    onClick={() => {
                      playTone(k.freq, step.audioType || 'triangle', 0.4);
                      if (selectedAnswer === null) {
                        setActivePianoKey(k.label);
                      }
                    }}
                  >
                    {k.label}
                  </button>
                ))}
              </div>
              {activePianoKey && selectedAnswer === null && (
                <button 
                  className="lesson-next-btn"
                  style={{ background: '#4CAF50', color: 'white', marginTop: 16 }}
                  onClick={() => handleAnswer(activePianoKey)}
                >
                  「{activePianoKey}」に きめた！
                </button>
              )}
              {selectedAnswer && (
                <div style={{ marginTop: 16, fontSize: 18, fontWeight: 'bold' }}>
                  あなたのこたえ: {selectedAnswer}
                </div>
              )}
            </div>
          ) : (
            <div className="lesson-options">
              {step.options.map((opt, i) => {
                let btnClass = 'lesson-option-btn';
                if (selectedAnswer !== null) {
                  if (opt === step.correct) btnClass += ' correct';
                  else if (opt === selectedAnswer) btnClass += ' wrong';
                }
                return (
                  <button
                    key={i}
                    className={btnClass}
                    onClick={() => handleAnswer(opt)}
                    disabled={selectedAnswer !== null}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Feedback overlay */}
      {showFeedback && (
        <div className={`lesson-feedback ${selectedAnswer === step.correct ? 'correct-feedback' : 'wrong-feedback'}`}>
          <div className="feedback-content">
            <div className="feedback-emoji">
              {selectedAnswer === step.correct ? '🎉' : '😢'}
            </div>
            <div className="feedback-text">
              {selectedAnswer === step.correct ? 'せいかい！' : 'おしい！'}
            </div>
            {selectedAnswer !== step.correct && (
              <div className="feedback-sub">
                こたえは 「{step.correct}」 だよ
                {step.hint && <><br />{step.hint}</>}
              </div>
            )}
          </div>
        </div>
      )}
      </div>
    </div>
  );
}

export default SchoolLessonView;
