import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { JLPT_WORDS, KANJI_LIST, GRAMMAR_LIST, TOEIC_WORDS, EIKEN_WORDS } from '../data/seoMasterList';

// 各種カラーテーマのマッピング
const BRAND_THEMES = {
    n1: { name: 'JLPT N1', color: '#ff4b5c', bg: 'from-[#1f1f38] to-[#111122]' },
    n2: { name: 'JLPT N2', color: '#ff9233', bg: 'from-[#201a15] to-[#111119]' },
    n3: { name: 'JLPT N3', color: '#33b3a6', bg: 'from-[#152220] to-[#0d1615]' },
    n4: { name: 'JLPT N4', color: '#4b7bec', bg: 'from-[#151b2d] to-[#0d101b]' },
    n5: { name: 'JLPT N5', color: '#a55eea', bg: 'from-[#1c152a] to-[#110d1a]' },
    eiken: { name: 'Eiken', color: '#2ecc71', bg: 'from-[#14241b] to-[#0c1610]' },
    toeic: { name: 'TOEIC', color: '#0fbcf9', bg: 'from-[#0e2029] to-[#081218]' },
};

export default function HubSeoPage() {
  const navigate = useNavigate();
  const { cat, level } = useParams();
  
  const isEn = level?.endsWith('-en');
  const cleanLevel = isEn ? level.slice(0, -3) : level;
  
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const theme = BRAND_THEMES[cleanLevel] || BRAND_THEMES['n3'];

  useEffect(() => {
    setLoading(true);
    
    const mockItems = [];
    if (cat === 'vocab') {
      if (cleanLevel === 'toeic') {
        const words = TOEIC_WORDS.slice(0, 10);
        words.forEach((w) => {
          mockItems.push({ name: w, path: `/guide/toeic/vocab/${encodeURIComponent(w.toLowerCase())}` });
        });
      } else if (cleanLevel === 'eiken') {
        const words = EIKEN_WORDS.Grade3.slice(0, 10);
        words.forEach((w) => {
          mockItems.push({ name: w, path: `/guide/eiken/vocab/${encodeURIComponent(w.toLowerCase())}` });
        });
      } else {
        const words = JLPT_WORDS[cleanLevel] || ['食べる', '飲む', '行く', '来る', '勉強', '約束', '解決', '価値', '期待', '積極的'];
        words.forEach((w) => {
          mockItems.push({ name: w, path: `/guide/jlpt/vocab/${encodeURIComponent(w.toLowerCase())}` });
        });
      }
    } else if (cat === 'kanji') {
      const kanjis = KANJI_LIST[cleanLevel] || ['日', '月', '火', '水', '木', '金', '土', '山', '川', '田'];
      kanjis.forEach((k) => {
        mockItems.push({ name: k, path: `/guide/kanji/${cleanLevel}/${encodeURIComponent(k)}` });
      });
    } else if (cat === 'grammar') {
      const grammars = GRAMMAR_LIST[cleanLevel] || ['〜たい', '〜ている', '〜から', '〜ので', '〜たことがある', '〜ほうがいい'];
      grammars.forEach((g) => {
        mockItems.push({ name: g, path: `/guide/grammar/${cleanLevel}/${encodeURIComponent(g)}` });
      });
    } else {
      // Quiz & Mock categories
      if (cleanLevel === 'n1') {
        mockItems.push({ name: "JLPT N1 Nouns Quiz 1 (概念)", path: "/guide/quiz/n1/nouns/n1_n_1" });
        mockItems.push({ name: "JLPT N1 Verbs Quiz 1 (遮る)", path: "/guide/quiz/n1/verbs/n1_v_1" });
      } else if (cleanLevel === 'n2') {
        mockItems.push({ name: "JLPT N2 Vocabulary Quiz 1 (貢献)", path: "/guide/quiz/n2/vocabulary/n2_cv_31" });
        mockItems.push({ name: "JLPT N2 Adjectives Quiz 1", path: "/guide/quiz/n2/adjectives/n2_a_1" });
      } else if (cleanLevel === 'n3') {
        mockItems.push({ name: "JLPT N3 Nouns Quiz 1 (勘違い)", path: "/guide/quiz/n3/nouns/n3_n_1" });
        mockItems.push({ name: "JLPT N3 Verbs Quiz 1 (あきらめる)", path: "/guide/quiz/n3/verbs/n3_v_1" });
      } else if (cleanLevel === 'n4') {
        mockItems.push({ name: "JLPT N4 Nouns Quiz 1 (市民)", path: "/guide/quiz/n4/nouns/n4_n_1" });
        mockItems.push({ name: "JLPT N4 Verbs Quiz 1 (集める)", path: "/guide/quiz/n4/verbs/n4_v_1" });
      } else if (cleanLevel === 'n5') {
        mockItems.push({ name: "JLPT N5 Nouns Quiz 1 (私)", path: "/guide/quiz/n5/nouns/n5_n_1" });
        mockItems.push({ name: "JLPT N5 Verbs Quiz 1 (会う)", path: "/guide/quiz/n5/verbs/n5_v_1" });
      } else if (cleanLevel === 'eiken') {
        mockItems.push({ name: "Eiken Grade 2 Mock Test Quiz 1", path: "/guide/mock-test/eiken-2/mock1/q-1" });
      } else {
        mockItems.push({ name: "TOEIC Study Roadmap Guide", path: "/guide/toeic-study-roadmap" });
        mockItems.push({ name: "TOEIC Time Calculator Tool", path: "/guide/toeic-time-calculator" });
      }
    }

    setItems(mockItems);
    setLoading(false);
  }, [cat, cleanLevel]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1a1a2e] flex items-center justify-center text-white">
        <div className="text-xl font-bold animate-pulse">Loading directory index...</div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${theme.bg} text-[#f1f2f6] pb-16`}>
      <Helmet>
        <title>{isEn ? `${theme.name} ${cat.toUpperCase()} Directory | Eagle Online` : `${theme.name} ${cat.toUpperCase()} 目次・総まとめ`}</title>
      </Helmet>

      <div className="max-w-6xl mx-auto px-4 pt-28">
        <div className="text-center mb-12">
          <span className="inline-block bg-white/5 border border-amber-500/30 text-amber-500 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider mb-4">
            {theme.name}
          </span>
          <h1 className="text-4xl font-extrabold text-white mb-4">
            {isEn ? `${theme.name} ${cat.toUpperCase()} Directory` : `${theme.name} ${cat.toUpperCase()} 一覧総まとめ`}
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
            {isEn 
              ? `Explore all pre-rendered detailed guide resources with natural voice audio, interactive quiz and AI explanation.`
              : `すべての詳細解説、ネイティブ音声読み上げ、spaced repetition AI 学習ツールへシームレスにアクセスできます。`}
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/[0.02] border border-white/5 rounded-3xl p-8 backdrop-blur-xl shadow-2xl"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {items.map((item, idx) => (
              <Link
                key={idx}
                to={`${item.path}${isEn ? '-en' : ''}`}
                className="bg-white/[0.02] border border-white/5 rounded-2xl p-5 hover:border-amber-500 hover:bg-white/[0.05] transition-all flex flex-col justify-between min-h-[120px] group"
              >
                <span className="text-lg font-bold text-white group-hover:text-amber-500 transition-all">{item.name}</span>
                <span className="text-xs text-amber-500 text-right mt-4 font-bold">{isEn ? 'Learn' : '詳細を学ぶ'} →</span>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
