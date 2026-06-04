import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import SeoInternalLinks from './SeoInternalLinks';

const SPECIAL_THEMES = {
    mindfulness: { name: 'Mindfulness Affirmations', color: '#10ac84', bg: 'from-[#0e1e19] to-[#07100d]', shadow: 'shadow-emerald-950/30' },
    speaking: { name: 'Active Speaking Trainer', color: '#ff9f43', bg: 'from-[#241b14] to-[#130e0a]', shadow: 'shadow-amber-950/30' },
};

export default function SpecialSeoPage() {
  const navigate = useNavigate();
  const { catName, quizId, sId } = useParams();
  
  const isSpeaking = !!sId;
  const targetId = isSpeaking ? sId : quizId;
  const isEn = targetId?.endsWith('-en');
  const cleanId = isEn ? targetId.slice(0, -3) : targetId;
  
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const theme = isSpeaking ? SPECIAL_THEMES.speaking : SPECIAL_THEMES.mindfulness;

  const handleSpeak = (textToSpeak) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = 'ja-JP';
      utterance.pitch = isSpeaking ? 1.05 : 0.9;
      utterance.rate = isSpeaking ? 0.95 : 0.8; // 瞑想はゆっくり
      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    setLoading(true);
    setError(false);
    setIsAnswered(false);
    setSelectedAnswer(null);

    const jsonPath = isSpeaking 
      ? `/guide/special-data/speaking/${cleanId.toLowerCase()}.json`
      : `/guide/special-data/mindfulness/${catName}/${cleanId.toLowerCase()}.json`;

    fetch(jsonPath)
      .then(res => {
        if (!res.ok) throw new Error("Specialized asset not found");
        return res.json();
      })
      .then(fetchedData => {
        setData(fetchedData);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(true);
        setLoading(false);
      });
  }, [catName, quizId, sId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#07100d] flex items-center justify-center text-white">
        <div className="text-xl font-bold animate-pulse text-[#10ac84]">Loading specialized guide...</div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-[#07100d] flex flex-col items-center justify-center text-white p-4">
        <h2 className="text-2xl font-bold text-red-400 mb-4">Asset Not Found</h2>
        <button onClick={() => navigate(isEn ? '/guide/jlpt-en' : '/guide/jlpt')} className="bg-[#10ac84] px-6 py-2 rounded-xl">Back to Guide</button>
      </div>
    );
  }

  // マインドフルネス・アファメーションの表示
  if (!isSpeaking) {
    const phraseKanji = (data.kanji && data.kanji[0]) || data.display || '';
    const phraseEng = (data.english && data.english[0]) || '';
    const phraseHira = (data.hiragana && data.hiragana[0]) || '';
    const options = data.wrong_answers ? [...data.wrong_answers, phraseHira].sort() : [];
    const explanationJa = data.explanation?.ja || data.explanation?.en || '';
    const explanationEn = data.explanation?.en || data.explanation?.ja || '';

    const handleSelectOption = (opt) => {
      if (isAnswered) return;
      setSelectedAnswer(opt);
      setIsAnswered(true);
    };

    return (
      <div className={`min-h-screen bg-gradient-to-br ${theme.bg} text-[#f1f2f6] pb-16`}>
        <Helmet>
          <title>{isEn ? `Japanese Mindfulness: ${phraseKanji}` : `心の日本語アファメーション: ${phraseKanji}`}</title>
        </Helmet>

        <div className="max-w-4xl mx-auto px-4 pt-28">
          <div className="mb-6">
            <span className="inline-block bg-white/5 border border-emerald-500/30 text-emerald-400 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
              🧘 {theme.name}
            </span>
            <span className="inline-block bg-white/5 text-gray-400 rounded-lg px-2.5 py-1 text-xs font-semibold ml-3">
              {catName.toUpperCase()}
            </span>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className={`bg-white/[0.02] border border-white/5 rounded-3xl p-8 backdrop-blur-xl shadow-2xl ${theme.shadow} text-center`}
          >
            <h1 className="text-4xl font-extrabold text-white mb-4 tracking-tight leading-snug">
              {phraseKanji}
            </h1>
            <div className="text-xl text-emerald-400/80 mb-10 italic">✨ {phraseEng}</div>

            {options.length > 0 && (
              <div className="flex flex-col gap-4 max-w-md mx-auto mb-8">
                {options.map((opt, idx) => {
                  const isCorrect = opt === phraseHira;
                  const isSelected = opt === selectedAnswer;
                  
                  let btnClass = "border-white/8 hover:border-emerald-500 hover:bg-white/5";
                  if (isAnswered) {
                    if (isCorrect) btnClass = "border-emerald-500 bg-emerald-500/15 text-emerald-400 font-bold";
                    else if (isSelected) btnClass = "border-red-500 bg-red-500/15 text-red-400";
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(opt)}
                      className={`w-full text-center p-4 rounded-2xl border text-lg font-medium transition-all ${btnClass}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}

            <button 
              onClick={() => handleSpeak(phraseKanji)}
              className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold py-2.5 px-5 rounded-xl inline-flex items-center gap-2 transition-all mx-auto"
            >
              🔊 {isEn ? 'Listen Voice' : '音声を聴く'}
            </button>

            {isAnswered && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-8 pt-8 border-t border-white/5 text-left"
              >
                <h3 className="text-lg font-bold text-emerald-400 mb-3">💡 {isEn ? 'Mindful Guidance' : '心のガイダンス'}</h3>
                <p className="text-gray-300 leading-relaxed text-[1.05rem]">
                  {isEn ? explanationEn : explanationJa}
                </p>
              </motion.div>
            )}
          </motion.div>

          <div className="mt-12">
            <h2 className="text-xl font-bold text-white mb-6">🔗 {isEn ? 'Recommended Learning Links' : 'このレベルの別学習リソース'}</h2>
            <SeoInternalLinks level="jlpt-n3" category="vocabulary" lang={isEn ? 'en' : 'ja'} />
          </div>
        </div>
      </div>
    );
  }

  // スピーキング・ロールプレイシナリオの表示
  return (
    <div className={`min-h-screen bg-gradient-to-br ${theme.bg} text-[#f1f2f6] pb-16`}>
      <Helmet>
        <title>{isEn ? `Speaking Practice: ${data.title}` : `日本語スピーキングロールプレイ: ${data.title}`}</title>
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 pt-28">
        <div className="mb-6">
          <span className="inline-block bg-white/5 border border-amber-500/30 text-amber-500 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
            🎙️ {theme.name}
          </span>
          <span className="inline-block bg-white/5 text-amber-500 rounded-lg px-2.5 py-1 text-xs font-semibold ml-3">
            {data.difficulty}
          </span>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className={`bg-white/[0.02] border border-white/5 rounded-3xl p-8 backdrop-blur-xl shadow-2xl ${theme.shadow}`}
        >
          <div className="flex items-center gap-6 mb-6">
            <span className="text-5xl">{data.icon || '💬'}</span>
            <h1 className="text-3xl font-extrabold text-white">{data.title}</h1>
          </div>

          <p className="text-gray-300 text-lg leading-relaxed mb-8">{data.context}</p>

          <div className="bg-black/20 p-5 rounded-2xl border-l-4 border-amber-500 mb-8">
            <div className="font-bold text-white mb-2">🚀 {isEn ? 'Start Guidance' : '初期ガイダンス'}</div>
            <div className="text-gray-400 leading-relaxed">
              {isEn ? data.setupMessage?.english : data.setupMessage?.japanese}
            </div>
          </div>

          <div className="text-lg font-bold text-amber-500 mb-4">🎯 {isEn ? 'Mission Goals' : '達成ミッション'}</div>
          <ul className="list-disc pl-6 flex flex-col gap-3 text-gray-300 text-[1.05rem] leading-relaxed">
            {data.goals?.map((goal, idx) => (
              <li key={idx} className="goal-item">{goal}</li>
            ))}
          </ul>

          <Link
            to={`/app/roleplay/${cleanId}`}
            className="block w-full max-w-xs mx-auto text-center bg-amber-500 hover:bg-amber-600 text-white font-extrabold py-4 px-6 rounded-2xl transition-all shadow-lg hover:shadow-xl mt-12 hover:-translate-y-0.5"
          >
            {isEn ? 'Start AI Roleplay' : 'AI会話レッスン開始'}
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
