// ============================================
// 🏫 Soya Eagle School — Dashboard View
// メインハブ: 学年選択、教科カード、時間割
// ============================================
import React, { useState, useMemo, useCallback } from 'react';
import { SCHOOL_SUBJECTS, GRADE_SUBJECTS, GRADE_TIMETABLES, grade1_math } from '../../data/school/grade1_math';
import { grade1_kokugo } from '../../data/school/grade1_kokugo';
import { grade1_music } from '../../data/school/grade1_music';
import { grade1_seikatsu } from '../../data/school/grade1_seikatsu';
import { grade1_art } from '../../data/school/grade1_art';
import SchoolLessonView from './SchoolLessonView';
import { playSchoolBell } from '../../utils/audio';
import '../../styles/school.css';

const DAY_NAMES = { mon: '月', tue: '火', wed: '水', thu: '木', fri: '金' };
const DAY_KEYS = ['mon', 'tue', 'wed', 'thu', 'fri'];
const GRADE_EMOJIS = ['🥚', '🐣', '🐥', '🐤', '🦅', '🏆'];

function SchoolDashboardView({ onBack }) {
  const [selectedGrade, setSelectedGrade] = useState(1);
  const [activeLessonData, setActiveLessonData] = useState(null);
  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('eagle_school_completed') || '{}');
    } catch { return {}; }
  });
  const [stickers, setStickers] = useState(() => {
    try { return JSON.parse(localStorage.getItem('eagle_school_stickers') || '[]'); } catch { return []; }
  });
  const [showBagModal, setShowBagModal] = useState(false);

  // Today's day
  const todayIndex = useMemo(() => {
    const d = new Date().getDay();
    return d >= 1 && d <= 5 ? d - 1 : 0; // Mon=0, Fri=4
  }, []);

  const todayKey = DAY_KEYS[todayIndex];

  // Available subjects for selected grade
  const subjects = useMemo(() => GRADE_SUBJECTS[selectedGrade] || [], [selectedGrade]);
  const timetable = useMemo(() => GRADE_TIMETABLES[selectedGrade] || GRADE_TIMETABLES[1], [selectedGrade]);

  // Grade curriculum data
  const getCurriculumData = useCallback((subjectKey) => {
    if (selectedGrade === 1) {
      if (subjectKey === 'math') return grade1_math;
      if (subjectKey === 'kokugo') return grade1_kokugo;
      if (subjectKey === 'music') return grade1_music;
      if (subjectKey === 'life') return grade1_seikatsu;
      if (subjectKey === 'art') return grade1_art;
    }
    return null;
  }, [selectedGrade]);

  // Count completed lessons for a subject
  const getProgress = useCallback((subjectKey) => {
    const data = getCurriculumData(subjectKey);
    if (!data) return { done: 0, total: 0 };
    let done = 0, total = 0;
    data.units.forEach(u => {
      u.lessons.forEach(l => {
        total++;
        if (completedLessons[l.id]) done++;
      });
    });
    return { done, total };
  }, [getCurriculumData, completedLessons]);

  // Handle subject card click
  const handleSubjectClick = useCallback((subjectKey) => {
    const data = getCurriculumData(subjectKey);
    if (!data) return; // Subject not yet available

    // Find the next incomplete lesson
    for (const unit of data.units) {
      for (const lesson of unit.lessons) {
        if (!completedLessons[lesson.id]) {
          setActiveLessonData({ subject: data, unit, lesson });
          return;
        }
      }
    }
    // All complete — replay first lesson
    const firstUnit = data.units[0];
    const firstLesson = firstUnit.lessons[0];
    setActiveLessonData({ subject: data, unit: firstUnit, lesson: firstLesson });
  }, [getCurriculumData, completedLessons]);

  // Handle lesson complete
  const handleLessonComplete = useCallback((lessonId, score) => {
    setCompletedLessons(prev => {
      const next = { ...prev, [lessonId]: { score, date: new Date().toISOString() } };
      localStorage.setItem('eagle_school_completed', JSON.stringify(next));
      return next;
    });

    // Give a sticker!
    const availableStickers = ['🍎', '🚗', '⭐', '🐶', '🍓', '⚽', '🎒', '✏️', '🖍️', '🌸', '🐳', '🍀', '🦕', '🍩', '🎈'];
    const newSticker = availableStickers[Math.floor(Math.random() * availableStickers.length)];
    setStickers(prev => {
      const next = [...prev, newSticker];
      localStorage.setItem('eagle_school_stickers', JSON.stringify(next));
      return next;
    });

    setActiveLessonData(null);
  }, []);

  // If a lesson is active, show LessonView
  if (activeLessonData) {
    return (
      <SchoolLessonView
        subject={activeLessonData.subject}
        unit={activeLessonData.unit}
        lesson={activeLessonData.lesson}
        onComplete={handleLessonComplete}
        onBack={() => setActiveLessonData(null)}
      />
    );
  }

  // Format today's date
  const today = new Date();
  const dateStr = `${today.getFullYear()}年${today.getMonth() + 1}月${today.getDate()}日（${['日','月','火','水','木','金','土'][today.getDay()]}）`;

  // Count total stamps
  const totalStamps = Object.keys(completedLessons).length;

  return (
    <div className="school-container">
      <button className="school-bag-btn" onClick={() => setShowBagModal(true)}>
        🎒 ランドセル ({stickers.length})
      </button>

      {/* Header */}
      <div className="school-header">
        <div className="school-clouds">
          <span className="school-cloud">☁️</span>
          <span className="school-cloud">☁️</span>
          <span className="school-cloud">☁️</span>
        </div>
        <div className="school-header-top">
          <button className="school-back-btn" onClick={onBack}>⬅ メインに戻る</button>
          <div style={{ width: 40 }} />
        </div>
        <div className="school-title">
          <span className="school-title-icon">🦅</span>
          Soya Eagle School
        </div>
        <div className="school-date">{dateStr}</div>
      </div>

      <div className="school-content-wrapper">
        {/* Grade Selector */}
        <div className="grade-selector">
          {[1, 2, 3, 4, 5, 6].map(g => (
            <button
              key={g}
              className={`grade-btn ${selectedGrade === g ? 'active' : ''}`}
              onClick={() => setSelectedGrade(g)}
            >
              <span className="grade-emoji">{GRADE_EMOJIS[g - 1]}</span>
              {g}ねんせい
            </button>
          ))}
        </div>

        {/* Timetable */}
        <div className="school-section-title">📅 じかんわり</div>
        <div className="timetable-wrapper">
          <div className="timetable">
            <div className="timetable-grid">
              {/* Header row */}
              <div className="tt-header" />
              {DAY_KEYS.map((dk, i) => (
                <div key={dk} className={`tt-header ${i === todayIndex ? 'today' : ''}`}>
                  {DAY_NAMES[dk]}
                </div>
              ))}

              {/* Period rows */}
              {[0, 1, 2, 3, 4].map(period => {
                // Check if this period has any data
                const hasData = DAY_KEYS.some(dk => timetable[dk]?.[period]);
                if (!hasData) return null;
                return (
                  <React.Fragment key={period}>
                    <div className="tt-period">{period + 1}</div>
                    {DAY_KEYS.map((dk, di) => {
                      const subKey = timetable[dk]?.[period];
                      const sub = subKey ? SCHOOL_SUBJECTS[subKey] : null;
                      const isCurrent = di === todayIndex;
                      return (
                        <div
                          key={dk}
                          className={`tt-cell ${isCurrent ? 'current' : ''}`}
                          onClick={() => sub && handleSubjectClick(subKey)}
                        >
                          {sub ? (
                            <>
                              <span className="tt-cell-emoji">{sub.icon}</span>
                              <span className="tt-cell-name">{sub.ja}</span>
                            </>
                          ) : (
                            <span style={{ opacity: 0.3 }}>—</span>
                          )}
                        </div>
                      );
                    })}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>

        {/* Subject Cards */}
        <div className="school-section-title">📚 きょうか</div>
        <div className="subject-grid">
          {subjects.map(subKey => {
            const sub = SCHOOL_SUBJECTS[subKey];
            const data = getCurriculumData(subKey);
            const progress = getProgress(subKey);
            const isAvailable = !!data;

            return (
              <div
                key={subKey}
                className={`subject-card ${!isAvailable ? 'subject-locked' : ''}`}
                style={{ '--subject-color': sub.color }}
                onClick={() => isAvailable && handleSubjectClick(subKey)}
              >
                <span className="subject-icon">{sub.icon}</span>
                <div className="subject-name">{sub.ja}</div>
                {isAvailable ? (
                  <>
                    <div className="subject-progress">
                      {progress.done}/{progress.total} レッスン
                    </div>
                    <div className="subject-progress-bar">
                      <div
                        className="subject-progress-fill"
                        style={{ width: progress.total > 0 ? `${(progress.done / progress.total) * 100}%` : '0%' }}
                      />
                    </div>
                  </>
                ) : (
                  <div className="subject-progress">もうすぐ！</div>
                )}
              </div>
            );
          })}
        </div>

        {/* Stamp Card */}
        <div className="school-section-title">💮 スタンプカード</div>
        <div className="stamp-card">
          <div className="stamp-card-title">
            あつめた スタンプ: {totalStamps}こ
          </div>
          <div className="stamp-grid">
            {Array.from({ length: 10 }, (_, i) => (
              <div key={i} className={`stamp-slot ${i < totalStamps ? 'earned' : ''}`}>
                {i < totalStamps ? '💮' : (i + 1)}
              </div>
            ))}
          </div>
        </div>

        {/* ===== AUDIBLE AD (FOR PARENTS) ===== */}
        <div style={{ marginTop: 30, marginBottom: 20, padding: 16, background: '#FFF9E6', borderRadius: 12, border: '2px dashed #FFB300', textAlign: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
          <div style={{ fontSize: 13, fontWeight: 'bold', color: '#E65100', marginBottom: 8 }}>👨‍👩‍👧 親御さんへ</div>
          <div style={{ fontSize: 14, color: '#444', marginBottom: 12, lineHeight: 1.5 }}>
            お子様の「読み聞かせ」や「耳からの学習」に Audible を活用しませんか？<br/>
            名作絵本や児童書など、プロの朗読が聴き放題です。
          </div>
          <a 
            href="https://www.amazon.co.jp/hz/audible/mlp?ie=UTF8&_encoding=UTF8&ASIN=B077S36G2Z&linkCode=ll2&tag=soyanogami-22&linkId=a60517895ce72c5e63c654a559318bcc&ref_=as_li_ss_tl" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ display: 'inline-block', padding: '12px 24px', background: '#FF9900', color: 'white', fontWeight: 'bold', textDecoration: 'none', borderRadius: 24, boxShadow: '0 4px 0 #D87B00', fontSize: 14 }}
          >
            🎧 Audible 30日間無料体験はこちら
          </a>
        </div>

        {/* Bottom spacer */}
        <div style={{ height: 40 }} />
      </div>

      {/* Landcel (School Bag) Modal */}
      {showBagModal && (
        <div className="school-bag-modal" onClick={() => setShowBagModal(false)}>
          <div className="school-bag-content" onClick={e => e.stopPropagation()}>
            <div className="school-bag-title">🎒 ランドセル</div>
            <p style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>
              レッスンをクリアしてあつめたシールだよ！<br/>ぜんぶで {stickers.length} まい！
            </p>
            {stickers.length === 0 ? (
              <div style={{ padding: 40, color: '#999' }}>まだシールがないよ。<br/>レッスンをがんばろう！</div>
            ) : (
              <div className="school-bag-grid">
                {stickers.map((st, i) => (
                  <div key={i} className="sticker-item">{st}</div>
                ))}
              </div>
            )}
            <button
              style={{ padding: '12px 24px', background: '#333', color: 'white', borderRadius: 24, border: 'none', fontWeight: 'bold', cursor: 'pointer', marginTop: 10 }}
              onClick={() => setShowBagModal(false)}
            >
              とじる
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default SchoolDashboardView;
