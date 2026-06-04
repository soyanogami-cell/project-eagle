import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import SeoInternalLinks from './SeoInternalLinks';

export default function MockSeoPage() {
  const navigate = useNavigate();
  const { level, mockId, quizId } = useParams();
  
  const isEn = quizId?.endsWith('-en');
  const cleanQuizId = isEn ? quizId.slice(0, -3) : quizId;
  
  const [quizData, setQuizData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleSpeak = (textToSpeak, langCode) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = langCode || 'ja-JP';
      utterance.pitch = 1.05;
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    setLoading(true);
    setError(false);
    setIsAnswered(false);
    setSelectedAnswer(null);

    // 静的JSONアセットからハイドレーション用データをフェッチ
    fetch(`/guide/mock-data/${level}/${mockId}/${cleanQuizId.toLowerCase()}.json`)
      .then(res => {
        if (!res.ok) throw new Error("Mock exam asset not found");
        return res.json();
      })
      .then(data => {
        setQuizData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(true);
        setLoading(false);
      });
  }, [level, mockId, quizId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1a1a2e] flex items-center justify-center text-white">
        <div className="text-xl font-bold animate-pulse">Loading mock exam guide...</div>
      </div>
    );
  }

  if (error || !quizData) {
    return (
      <div className="min-h-screen bg-[#1a1a2e] flex flex-col items-center justify-center text-white p-4">
        <h2 className="text-2xl font-bold text-red-400 mb-4">Exam Asset Not Found</h2>
        <button onClick={() => navigate(isEn ? '/guide/jlpt-en' : '/guide/jlpt')} className="bg-[#ff4b5c] px-6 py-2 rounded-xl">Back to Guide</button>
      </div>
    );
  }

  const options = quizData.options || quizData.choices || [];
  const explanationJa = quizData.explanationJa || '';
  const explanationEn = quizData.explanationEn || '';

  const handleSelectOption = (opt) => {
    if (isAnswered) return;
    setSelectedAnswer(opt);
    setIsAnswered(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#121225] to-[#080811] text-[#f1f2f6] pb-16">
      <Helmet>
        <title>{isEn ? `${level.toUpperCase()} Practice Exam Q-${cleanQuizId.replace('q-', '')}` : `${level.toUpperCase()} 模擬試験 問題 ${cleanQuizId.replace('q-', '')}`}</title>
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 pt-24">
        <div className="mb-6">
          <span className="inline-block bg-white/5 border border-amber-500/30 text-amber-500 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
            {level.toUpperCase()} - {mockId.toUpperCase()}
          </span>
          <span className="inline-block bg-white/5 text-gray-400 rounded-lg px-2.5 py-1 text-xs font-semibold ml-3">
            {quizData.examSection}
          </span>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/[0.02] border border-white/5 rounded-3xl p-8 backdrop-blur-xl shadow-2xl mb-8"
        >
          {quizData.passage && (
            <div className="bg-black/20 p-5 rounded-xl border-l-4 border-amber-500 mb-6 text-gray-300 leading-relaxed whitespace-pre-wrap">
              {quizData.passage}
            </div>
          )}

          <h1 className="text-2xl font-bold leading-snug mb-8 text-white">
            {quizData.question}
          </h1>

          <div className="flex flex-col gap-4 max-w-xl mx-auto mb-6">
            {options.map((opt, idx) => {
              const isCorrect = opt === quizData.correctAnswer;
              const isSelected = opt === selectedAnswer;
              
              let btnClass = "border-white/8 hover:border-amber-500 hover:bg-white/5";
              if (isAnswered) {
                if (isCorrect) btnClass = "border-green-500 bg-green-500/15 text-green-400 font-bold";
                else if (isSelected) btnClass = "border-red-500 bg-red-500/15 text-red-400";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(opt)}
                  className={`w-full text-left p-4 rounded-2xl border text-lg font-medium transition-all ${btnClass}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          <button 
            onClick={() => handleSpeak(quizData.question, isEn ? 'en-US' : 'ja-JP')}
            className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold py-2.5 px-5 rounded-xl flex items-center gap-2 transition-all"
          >
            🔊 {isEn ? 'Listen Pronunciation' : '音声を聴く'}
          </button>

          {isAnswered && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 pt-8 border-t border-white/5"
            >
              <h3 className="text-lg font-bold text-amber-500 mb-3">💡 {isEn ? 'Detailed Explanation' : '詳細解説'}</h3>
              <p className="text-gray-300 leading-relaxed text-[1.05rem]">
                {isEn ? explanationEn : explanationJa}
              </p>
            </motion.div>
          )}
        </motion.div>

        <div className="mt-12">
          <h2 className="text-xl font-bold text-white mb-6">🔗 {isEn ? 'Recommended Learning Links' : 'このレベルの別学習リソース'}</h2>
          <SeoInternalLinks level={level} category="vocabulary" lang={isEn ? 'en' : 'ja'} />
        </div>
      </div>
    </div>
  );
}
