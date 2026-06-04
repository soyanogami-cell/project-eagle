import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function GuidePageView() {
  const navigate = useNavigate();
  const location = useLocation();
  const isEn = location.pathname.endsWith('-en');
  const isJLPT = location.pathname.includes('jlpt');
  const isTOEIC = location.pathname.includes('toeic');
  const isKana = location.pathname.includes('kana');
  const isEiken = location.pathname.includes('eiken');

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: 'var(--bg-color)',
      color: 'var(--text-primary)',
      fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif'
    }}>
      {/* CSS magic-card border glow and hover effects (Task 92) */}
      <style>{`
        .magic-card {
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease !important;
        }
        .magic-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(0, 242, 254, 0.2), transparent);
          transform: translateX(-100%);
          transition: transform 0.6s ease;
          z-index: 1;
          pointer-events: none;
        }
        .magic-card:hover::before {
          transform: translateX(100%);
        }
        .magic-card:hover {
          box-shadow: 0 8px 32px rgba(0, 242, 254, 0.2) !important;
          border-color: rgba(0, 242, 254, 0.4) !important;
          transform: translateY(-2px) scale(1.01);
        }
      `}</style>

      {/* Floating Language Switcher Toggle (Task 93) */}
      <div className="no-print" style={{ position: 'fixed', right: '24px', top: '50%', transform: 'translateY(-50%)', zIndex: 1000 }}>
        <button
          onClick={() => {
            const nextPath = isEn 
              ? location.pathname.replace(/-en$/, '') 
              : (location.pathname.endsWith('-en') ? location.pathname : `${location.pathname}-en`);
            navigate(nextPath);
          }}
          className="btn-scale"
          style={{
            background: 'linear-gradient(135deg, #00f2fe, #4facfe)',
            color: '#111633',
            fontWeight: '900',
            padding: '12px 18px',
            borderRadius: '30px',
            border: 'none',
            boxShadow: '0 8px 25px rgba(0, 242, 254, 0.4)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.85rem'
          }}
        >
          🌐 {isEn ? '日本語' : 'English'}
        </button>
      </div>
      {/* Header */}
      <header style={{
        padding: '20px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid var(--card-border)',
        background: 'var(--card-bg)'
      }}>
        <div style={{ fontSize: '1.5rem', fontWeight: '900', letterSpacing: '-1px', cursor: 'pointer' }} onClick={() => navigate('/')}>
          🦅 Project Eagle
        </div>
        <button 
          onClick={() => navigate('/app')}
          style={{
            background: 'var(--primary)',
            color: '#fff',
            border: 'none',
            padding: '10px 24px',
            borderRadius: '20px',
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 4px 14px 0 rgba(0, 118, 255, 0.39)'
          }}
          className="btn-scale"
        >
          {isEn ? 'Start Free' : '無料で始める'}
        </button>
      </header>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 20px 80px' }}>
        {isJLPT && !isEn && (
          <>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 style={{ fontSize: '2.8rem', fontWeight: '900', marginBottom: '20px', lineHeight: 1.3, background: 'linear-gradient(135deg, var(--text-primary), var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                JLPT Complete Study Guide
              </h1>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '50px' }}>
                日本語能力試験（JLPT）のN5〜N1完全攻略ガイド。Project Eagleで効率的に合格を目指しましょう。
              </p>
            </motion.div>

            {/* ⏱️ JLPT時間シミュレーターバナー */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              onClick={() => navigate('/guide/jlpt-time-calculator')}
              className="btn-scale magic-card"
              style={{
                background: 'linear-gradient(135deg, rgba(241,196,15,0.15) 0%, rgba(241,196,15,0.03) 100%)',
                border: '1px solid rgba(241,196,15,0.3)',
                borderRadius: '24px',
                padding: '28px 30px',
                marginBottom: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.03)'
              }}
            >
              <span style={{ fontSize: '3rem' }}>⏱️</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontWeight: '900', fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '6px' }}>JLPT 合格時間配分＆目標スコアシミュレーター</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>あなたの合格目標（N5〜N1）に合わせた大問別の「推奨時間配分」と「目標正解数」を動的に自動計算します。</p>
              </div>
              <span style={{ background: '#f1c40f', color: '#111', fontWeight: '900', padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem' }}>使う ➔</span>
            </motion.div>

            {/* 📋 JLPT直前チェックリストバナー */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.15 }}
              onClick={() => navigate('/guide/jlpt-exam-tips')}
              className="btn-scale magic-card"
              style={{
                background: 'linear-gradient(135deg, rgba(0,166,223,0.15) 0%, rgba(0,166,223,0.03) 100%)',
                border: '1px solid rgba(0,166,223,0.3)',
                borderRadius: '24px',
                padding: '28px 30px',
                marginBottom: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.03)'
              }}
            >
              <span style={{ fontSize: '3rem' }}>📋</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontWeight: '900', fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '6px' }}>📋 JLPT 試験直前チェックリスト＆凡ミス回避攻略</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>試験前夜〜当日にスマホで使える持ち物チェックリストと、N5〜N1のレベル別「絶対にやってはいけないケアレスミス回避集」を完全統合。</p>
              </div>
              <span style={{ background: '#00A6DF', color: '#fff', fontWeight: '900', padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem' }}>開く ➔</span>
            </motion.div>

            {/* 🎯 JLPT自己採点・合格予測バナー */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              onClick={() => navigate('/guide/jlpt-score-predictor')}
              className="btn-scale magic-card"
              style={{
                background: 'linear-gradient(135deg, rgba(231,76,60,0.15) 0%, rgba(231,76,60,0.03) 100%)',
                border: '1px solid rgba(231,76,60,0.3)',
                borderRadius: '24px',
                padding: '28px 30px',
                marginBottom: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.03)'
              }}
            >
              <span style={{ fontSize: '3rem' }}>🎯</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontWeight: '900', fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '6px' }}>🎯 JLPT 自己採点＆合格ライン・得点予測</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>試験後に速攻で合否予測！正解数から各大問の標準化換算スコア and 大問足切り基準のクリア状況を動的に診断します。</p>
              </div>
              <span style={{ background: '#e74c3c', color: '#fff', fontWeight: '900', padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem' }}>採点 ➔</span>
            </motion.div>

            {/* 🧠 JLPTメンタルプレッシャーゲームバナー */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.25 }}
              onClick={() => navigate('/guide/jlpt-pressure-trainer')}
              className="btn-scale magic-card"
              style={{
                background: 'linear-gradient(135deg, rgba(155,89,182,0.15) 0%, rgba(155,89,182,0.03) 100%)',
                border: '1px solid rgba(155,89,182,0.3)',
                borderRadius: '24px',
                padding: '28px 30px',
                marginBottom: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.03)'
              }}
            >
              <span style={{ fontSize: '3rem' }}>🧠</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontWeight: '900', fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '6px' }}>🧠 JLPT 本番時間プレッシャー＆メンタル攻略ゲーム</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>本番さながらの難問・雑音トラブルを体験し、適切な「損切り・深呼吸」を選んで合格メンタル値を鍛える対話型シミュレーター。</p>
              </div>
              <span style={{ background: '#9b59b6', color: '#fff', fontWeight: '900', padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem' }}>特訓 ➔</span>
            </motion.div>

            {/* 🗺️ JLPT学習ロードマップバナー */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              onClick={() => navigate('/guide/jlpt-study-roadmap')}
              className="btn-scale magic-card"
              style={{
                background: 'linear-gradient(135deg, rgba(52,152,219,0.15) 0%, rgba(52,152,219,0.03) 100%)',
                border: '1px solid rgba(52,152,219,0.3)',
                borderRadius: '24px',
                padding: '28px 30px',
                marginBottom: '45px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.03)'
              }}
            >
              <span style={{ fontSize: '3rem' }}>🗺️</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontWeight: '900', fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '6px' }}>🗺️ JLPT 合格保証・AI学習ロードマップ生成器</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>あなたの現在の実力と1日の勉強時間から、合格に必要な期間と「1ヶ月ごとの学習計画ロードマップ」を動的スケジュール設計。</p>
              </div>
              <span style={{ background: 'var(--primary)', color: '#fff', fontWeight: '900', padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem' }}>計画 ➔</span>
            </motion.div>

            {/* N5 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>📗 JLPT N5 — 入門レベル</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>対象者:</strong> 日本語学習を始めたばかりの方。基本的なひらがな・カタカナを読める方。</p>
                <p><strong>必要語彙数:</strong> 約800語 | <strong>必要漢字数:</strong> 約100字</p>
                <p><strong>合格率:</strong> 約55%（2024年度）</p>
                <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginTop: '25px', marginBottom: '10px' }}>📚 学習ポイント</h3>
                <ul style={{ paddingLeft: '20px' }}>
                  <li><strong>文法:</strong> 〜です/ます形、助詞（は・が・を・に・で）、疑問詞（何・どこ・いつ）</li>
                  <li><strong>語彙:</strong> 日常生活の基本単語（家族、食べ物、数字、曜日、色）</li>
                  <li><strong>聴解:</strong> ゆっくりとした日常会話の理解</li>
                  <li><strong>読解:</strong> 短い文章や看板の読み取り</li>
                </ul>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '30px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 N5専用 学習・試験対策ガイド</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '📝 文法対策', path: '/guide/jlpt-n5-grammar' },
                    { label: '⛩️ 漢字対策', path: '/guide/jlpt-n5-kanji' },
                    { label: '💬 必須語彙', path: '/guide/jlpt-n5-vocab' },
                    { label: '📚 読解対策', path: '/guide/jlpt-n5-reading' },
                    { label: '🎧 聴解対策', path: '/guide/jlpt-n5-listening' },
                    { label: '🔢 数字表現', path: '/guide/jlpt-n5-numbers' },
                    { label: '🔄 動詞活用', path: '/guide/jlpt-n5-conjugation' },
                    { label: '🧲 助詞マスター', path: '/guide/jlpt-n5-particles' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* N4 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>📘 JLPT N4 — 基礎レベル</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>対象者:</strong> N5合格者、基本的な日本語でのコミュニケーションができる方。</p>
                <p><strong>必要語彙数:</strong> 約1,500語 | <strong>必要漢字数:</strong> 約300字</p>
                <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginTop: '25px', marginBottom: '10px' }}>📚 学習ポイント</h3>
                <ul style={{ paddingLeft: '20px' }}>
                  <li><strong>文法:</strong> て形、た形、可能形、受身形、条件表現（〜たら・〜ば）</li>
                  <li><strong>語彙:</strong> 日常会話に必要な動詞・形容詞のバリエーション</li>
                  <li><strong>聴解:</strong> 日常的な場面での会話理解</li>
                  <li><strong>読解:</strong> 簡単な文章の主旨の理解</li>
                </ul>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '30px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 N4専用 学習・試験対策ガイド</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '📝 文法対策', path: '/guide/jlpt-n4-grammar' },
                    { label: '⛩️ 漢字対策', path: '/guide/jlpt-n4-kanji' },
                    { label: '💬 必須語彙', path: '/guide/jlpt-n4-vocab' },
                    { label: '📚 読解対策', path: '/guide/jlpt-n4-reading' },
                    { label: '🎧 聴解対策', path: '/guide/jlpt-n4-listening' },
                    { label: '🤝 敬語表現', path: '/guide/jlpt-n4-keigo' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* N3 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>📙 JLPT N3 — 中級レベル</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>対象者:</strong> 日常的な日本語をある程度理解でき、より自然な表現を目指す方。</p>
                <p><strong>必要語彙数:</strong> 約3,750語 | <strong>必要漢字数:</strong> 約650字</p>
                <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginTop: '25px', marginBottom: '10px' }}>📚 学習ポイント</h3>
                <ul style={{ paddingLeft: '20px' }}>
                  <li><strong>文法:</strong> 敬語の基礎、複文構造、使役形、〜ようにする/〜ことにする</li>
                  <li><strong>語彙:</strong> 抽象的な概念や社会的な話題に関する語彙</li>
                  <li><strong>聴解:</strong> ニュースやアナウンスの概要理解</li>
                  <li><strong>読解:</strong> 新聞記事や説明文の理解</li>
                </ul>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '30px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 N3専用 学習・試験対策ガイド</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '📝 文法対策', path: '/guide/jlpt-n3-grammar' },
                    { label: '⛩️ 漢字対策', path: '/guide/jlpt-n3-kanji' },
                    { label: '💬 必須語彙', path: '/guide/jlpt-n3-vocab' },
                    { label: '📚 読解対策', path: '/guide/jlpt-n3-reading' },
                    { label: '🎧 聴解対策', path: '/guide/jlpt-n3-listening' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* N2 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>📕 JLPT N2 — 上級レベル</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>対象者:</strong> 日常的な場面での複雑な会話に加え、新聞やテレビなどのより幅広い内容を理解できるレベル。</p>
                <p><strong>必要語彙数:</strong> 約6,000語 | <strong>必要漢字数:</strong> 約1,000字</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '25px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 N2専用 学習・試験対策ガイド</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '📝 文法対策', path: '/guide/jlpt-n2-grammar' },
                    { label: '⛩️ 漢字対策', path: '/guide/jlpt-n2-kanji' },
                    { label: '💬 必須語彙', path: '/guide/jlpt-n2-vocab' },
                    { label: '📚 読解対策', path: '/guide/jlpt-n2-reading' },
                    { label: '🎧 聴解対策', path: '/guide/jlpt-n2-listening' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* N1 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>📓 JLPT N1 — 最難関レベル</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>対象者:</strong> 幅広い場面で自然かつ高度な日本語の論理を理解し、ビジネスや学術的な議論ができる最高峰レベル。</p>
                <p><strong>必要語彙数:</strong> 約10,000語以上 | <strong>必要漢字数:</strong> 約2,000字</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '25px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 N1専用 学習・試験対策ガイド</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '📝 文法対策', path: '/guide/jlpt-n1-grammar' },
                    { label: '⛩️ 漢字対策', path: '/guide/jlpt-n1-kanji' },
                    { label: '💬 必須語彙', path: '/guide/jlpt-n1-vocab' },
                    { label: '📚 読解対策', path: '/guide/jlpt-n1-reading' },
                    { label: '🎧 聴解対策', path: '/guide/jlpt-n1-listening' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 特化型対策（大問別） */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>🔥 JLPT 難関大問・特化対策</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>大問特化:</strong> 受験生の多くが苦手とする「★星マーク並び替え」や「長文の文法穴埋め」を突破するための専用攻略法。</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '15px', margin: '20px 0' }}>
                  {[
                    { label: '⭐️ 星マーク並び替え対策', path: '/guide/jlpt-star-questions', desc: '文の組み立ての解法アルゴリズム' },
                    { label: '📝 長文文法穴埋め対策', path: '/guide/jlpt-text-grammar', desc: '文章の文脈追跡と接続詞の攻略' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ⏱️ TOEIC回答ペースシミュレーターバナー */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              onClick={() => navigate('/guide/toeic-time-calculator')}
              className="btn-scale magic-card"
              style={{
                background: 'linear-gradient(135deg, rgba(46,204,113,0.15) 0%, rgba(46,204,113,0.03) 100%)',
                border: '1px solid rgba(46,204,113,0.3)',
                borderRadius: '24px',
                padding: '28px 30px',
                marginBottom: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.03)'
              }}
            >
              <span style={{ fontSize: '3rem' }}>⏱️</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontWeight: '900', fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '6px' }}>TOEIC 目標スコア別・時間配分＆回答ペースシミュレーター</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>目標スコア（500〜990点）に合わせた必要正解数と、Part 5〜7の理想的な回答ペースを瞬いに算出します。</p>
              </div>
              <span style={{ background: '#2ecc71', color: '#fff', fontWeight: '900', padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem' }}>使う ➔</span>
            </motion.div>

            {/* 📋 TOEIC凡ミス回避＆直前対策チェックリストバナー */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.15 }}
              onClick={() => navigate('/guide/toeic-exam-tips')}
              className="btn-scale magic-card"
              style={{
                background: 'linear-gradient(135deg, rgba(0,166,223,0.15) 0%, rgba(0,166,223,0.03) 100%)',
                border: '1px solid rgba(0,166,223,0.3)',
                borderRadius: '24px',
                padding: '28px 30px',
                marginBottom: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.03)'
              }}
            >
              <span style={{ fontSize: '3rem' }}>📈</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontWeight: '900', fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '6px' }}>📋 TOEIC 凡ミス回避＆直前対策チェックリスト</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>TOEIC当日の朝に確認すべき「極太シャープペン等の最強装備」と、全パートの失点・ペース崩壊を防ぐ直前ミス回避戦略。</p>
              </div>
              <span style={{ background: '#00A6DF', color: '#fff', fontWeight: '900', padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem' }}>開く ➔</span>
            </motion.div>

            {/* 🎯 TOEIC自己採点バナー */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              onClick={() => navigate('/guide/toeic-score-predictor')}
              className="btn-scale magic-card"
              style={{
                background: 'linear-gradient(135deg, rgba(231,76,60,0.15) 0%, rgba(231,76,60,0.03) 100%)',
                border: '1px solid rgba(231,76,60,0.3)',
                borderRadius: '24px',
                padding: '28px 30px',
                marginBottom: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.03)'
              }}
            >
              <span style={{ fontSize: '3rem' }}>🎯</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontWeight: '900', fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '6px' }}>🎯 TOEIC 予想スコア＆自己採点シミュレーター</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>L&Rテストの予想正答数から、本番標準スコア（990点満点）を自動逆算。AIが最優先対策パートを自動分析します。</p>
              </div>
              <span style={{ background: '#e74c3c', color: '#fff', fontWeight: '900', padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem' }}>採点 ➔</span>
            </motion.div>

            {/* 🧠 TOEICメンタルプレッシャーゲームバナー */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.25 }}
              onClick={() => navigate('/guide/toeic-pressure-trainer')}
              className="btn-scale magic-card"
              style={{
                background: 'linear-gradient(135deg, rgba(155,89,182,0.15) 0%, rgba(155,89,182,0.03) 100%)',
                border: '1px solid rgba(155,89,182,0.3)',
                borderRadius: '24px',
                padding: '28px 30px',
                marginBottom: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.03)'
              }}
            >
              <span style={{ fontSize: '3rem' }}>🧠</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontWeight: '900', fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '6px' }}>🧠 TOEIC タイムアタック＆焦り克服ゲーム</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>1秒の迷いが命取り！Part 3の先読み崩壊やPart 5＆7の「損切り」判断スピードを鍛え、本番を全問解き切る脳内リズムを構築。</p>
              </div>
              <span style={{ background: '#9b59b6', color: '#fff', fontWeight: '900', padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem' }}>特訓 ➔</span>
            </motion.div>

            {/* 🗺️ TOEIC学習ロードマップバナー */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              onClick={() => navigate('/guide/toeic-study-roadmap')}
              className="btn-scale magic-card"
              style={{
                background: 'linear-gradient(135deg, rgba(52,152,219,0.15) 0%, rgba(52,152,219,0.03) 100%)',
                border: '1px solid rgba(52,152,219,0.3)',
                borderRadius: '24px',
                padding: '28px 30px',
                marginBottom: '45px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.03)'
              }}
            >
              <span style={{ fontSize: '3rem' }}>🗺️</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontWeight: '900', fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '6px' }}>🗺️ TOEIC 合格保証・AI学習ロードマップ生成器</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>あなたの目標スコアと毎日の学習時間から、ブレイクスルーに必要な日数と「1ヶ月ごとの学習計画ロードマップ」を動的スケジュール設計。</p>
              </div>
              <span style={{ background: 'var(--primary)', color: '#fff', fontWeight: '900', padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem' }}>計画 ➔</span>
            </motion.div>

            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '20px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 TOEIC Part別 特化対策ガイド</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
              {[
                { label: '📸 Part 1 写真描写対策', path: '/guide/toeic-part1' },
                { label: '👂 Part 2 応答問題対策', path: '/guide/toeic-part2' },
                { label: '💬 Part 3 会話問題対策', path: '/guide/toeic-part3' },
                { label: '📢 Part 4 説明文問題対策', path: '/guide/toeic-part4' },
                { label: '📝 Part 5 短文穴埋め対策', path: '/guide/toeic-part5' },
                { label: '📄 Part 6 長文穴埋め対策', path: '/guide/toeic-part6' },
                { label: '📚 Part 7 長文読解対策', path: '/guide/toeic-part7' },
              ].map((guide, idx) => (
                <div
                  key={idx}
                  onClick={() => navigate(guide.path)}
                  className="btn-scale"
                  style={{
                    padding: '18px',
                    background: 'var(--card-bg)',
                    border: '1px solid var(--card-border)',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    textAlign: 'center',
                    fontWeight: '700',
                    fontSize: '1rem',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                    transition: 'all 0.2s',
                  }}
                >
                  {guide.label}
                </div>
              ))}
            </div>

            {/* Part 5 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>📝 Part 5 — 短文穴埋め問題（30問）</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p>1文の中の空所に最も適切な語句を選ぶ問題です。文法知識と語彙力が試されます。</p>
                <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginTop: '25px', marginBottom: '10px' }}>📚 頻出分野</h3>
                <ul style={{ paddingLeft: '20px' }}>
                  <li><strong>品詞問題:</strong> 名詞・動詞・形容詞・副詞の使い分け（全体の約40%）</li>
                  <li><strong>動詞の形:</strong> 時制、態（受動態/能動態）、仮定法</li>
                  <li><strong>前置詞・接続詞:</strong> despite/although/whereas等の使い分け</li>
                  <li><strong>語彙問題:</strong> ビジネス頻出語彙（ameliorate, corroborate, circumvent等）</li>
                </ul>
                <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginTop: '25px', marginBottom: '10px' }}>⏱️ 時間配分</h3>
                <p>目標: <strong>1問あたり20秒以内</strong>（全30問を10分以内に完了）。Part 7に時間を残すことが高得点の鍵です。</p>
              </div>
            </section>

            {/* Part 6 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>📄 Part 6 — 長文穴埋め問題（16問）</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p>メールや記事などの長文の中にある空所に適切な語句や文を補う問題です。文脈理解力が重要です。</p>
                <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginTop: '25px', marginBottom: '10px' }}>📚 攻略ポイント</h3>
                <ul style={{ paddingLeft: '20px' }}>
                  <li><strong>文挿入問題:</strong> 前後の文脈から論理的なつながりを見抜く</li>
                  <li><strong>代名詞の照応:</strong> it/they/this が何を指すか特定する</li>
                  <li><strong>時制の一致:</strong> 文書全体の時制フレームを把握する</li>
                </ul>
              </div>
            </section>

            {/* Part 7 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>📚 Part 7 — 読解問題（54問）</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p>シングルパッセージ、ダブルパッセージ、トリプルパッセージの読解問題です。Readingの配点の約半分を占める最重要パートです。</p>
                <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginTop: '25px', marginBottom: '10px' }}>📚 出題パターン</h3>
                <ul style={{ paddingLeft: '20px' }}>
                  <li><strong>メイン・アイデア問題:</strong> "What is the purpose of this email?"</li>
                  <li><strong>詳細情報問題:</strong> "According to the notice, when will the event take place?"</li>
                  <li><strong>推論問題:</strong> "What is implied about Ms. Tanaka?"</li>
                  <li><strong>文挿入問題:</strong> "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?"</li>
                </ul>
                <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginTop: '25px', marginBottom: '10px' }}>🦅 Project Eagleの特徴</h3>
                <p>Project Eagleでは、500点〜900点の5段階レベル別にTOEIC Reading問題を収録。AIがあなたの正答率を分析し、推定TOEICスコアをリアルタイムで算出します。ダブル/トリプルパッセージ問題には専用のタブ切り替えビューを搭載し、本番同様の環境で練習できます。</p>
              </div>
            </section>

            {/* Score Guide */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '30px' }}>📊 スコア目安と学習時間</h2>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '1.05rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid var(--primary)' }}>
                      <th style={{ padding: '12px 15px', textAlign: 'left', fontWeight: '800' }}>目標スコア</th>
                      <th style={{ padding: '12px 15px', textAlign: 'left', fontWeight: '800' }}>必要語彙数</th>
                      <th style={{ padding: '12px 15px', textAlign: 'left', fontWeight: '800' }}>学習目安</th>
                      <th style={{ padding: '12px 15px', textAlign: 'left', fontWeight: '800' }}>レベル</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['500点', '約4,000語', '3〜6ヶ月', '🥚 基礎'],
                      ['600点', '約5,000語', '6〜9ヶ月', '🐣 初中級'],
                      ['700点', '約6,500語', '9〜12ヶ月', '🐥 中級'],
                      ['800点', '約8,000語', '12〜18ヶ月', '🦉 上級'],
                      ['900点', '約10,000語以上', '18ヶ月以上', '🦅 最上級'],
                    ].map(([score, vocab, time, level], i) => (
                      <tr key={i} style={{ borderBottom: '1px solid var(--card-border)' }}>
                        <td style={{ padding: '12px 15px', fontWeight: '700' }}>{score}</td>
                        <td style={{ padding: '12px 15px', color: 'var(--text-secondary)' }}>{vocab}</td>
                        <td style={{ padding: '12px 15px', color: 'var(--text-secondary)' }}>{time}</td>
                        <td style={{ padding: '12px 15px' }}>{level}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* FAQ */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '30px' }}>❓ よくある質問（FAQ）</h2>
              {[
                { q: 'Project EagleのTOEIC対策は無料ですか？', a: 'はい、700〜900点レベルのPart 5・6・7問題をすべて無料で利用できます。' },
                { q: 'スコア予測機能はどのくらい正確ですか？', a: 'レベル別の正答率と累積データに基づいて算出します。セッションを重ねるほど精度が向上します。' },
                { q: 'ダブルパッセージ問題にも対応していますか？', a: 'はい、800点・900点レベルにダブル/トリプルパッセージ問題を収録しており、タブ切り替えビューで快適に学習できます。' },
              ].map((item, i) => (
                <div key={i} style={{ marginBottom: '25px', background: 'var(--card-bg)', padding: '20px 25px', borderRadius: '16px', border: '1px solid var(--card-border)' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: '800', marginBottom: '8px', color: 'var(--text-primary)' }}>Q: {item.q}</h3>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1.05rem' }}>A: {item.a}</p>
                </div>
              ))}
            </section>
          </>
        )}

        {isKana && !isEn && (
          <>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 style={{ fontSize: '2.8rem', fontWeight: '900', marginBottom: '20px', lineHeight: 1.3, background: 'linear-gradient(135deg, var(--text-primary), var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                ひらがな・カタカナ完全マスターガイド
              </h1>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '50px' }}>
                日本語の基礎であるひらがな46字とカタカナ46字を、ゲーミフィケーションとAIで効率的に習得しましょう。
              </p>
            </motion.div>

            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '20px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 かな専用学習・試験対策ガイド</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
              {[
                { label: '📝 ひらがな完全攻略', path: '/guide/kana-hiragana' },
                { label: '⚙️ カタカナ完全攻略', path: '/guide/kana-katakana' },
              ].map((guide, idx) => (
                <div
                  key={idx}
                  onClick={() => navigate(guide.path)}
                  className="btn-scale"
                  style={{
                    padding: '18px',
                    background: 'var(--card-bg)',
                    border: '1px solid var(--card-border)',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    textAlign: 'center',
                    fontWeight: '700',
                    fontSize: '1rem',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                    transition: 'all 0.2s',
                  }}
                >
                  {guide.label}
                </div>
              ))}
            </div>

            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>🅰️ ひらがなとは？</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p>ひらがなは日本語の基本的な文字体系の一つで、全46文字から構成されます。主に和語（日本固有の言葉）や文法的要素（助詞、活用語尾など）を表記するために使われます。</p>
                <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginTop: '25px', marginBottom: '10px' }}>📊 五十音表（ひらがな）</h3>
                <div style={{ overflowX: 'auto', marginBottom: '20px' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center', fontSize: '1.2rem' }}>
                    <thead><tr style={{ borderBottom: '2px solid var(--primary)' }}>
                      {['', 'a', 'i', 'u', 'e', 'o'].map(h => <th key={h} style={{ padding: '10px', fontWeight: '800' }}>{h}</th>)}
                    </tr></thead>
                    <tbody>
                      {[
                        ['∅', 'あ', 'い', 'う', 'え', 'お'],
                        ['K', 'か', 'き', 'く', 'け', 'こ'],
                        ['S', 'さ', 'し', 'す', 'せ', 'そ'],
                        ['T', 'た', 'ち', 'つ', 'て', 'と'],
                        ['N', 'な', 'に', 'ぬ', 'ね', 'の'],
                        ['H', 'は', 'ひ', 'ふ', 'へ', 'ほ'],
                        ['M', 'ま', 'み', 'む', 'め', 'も'],
                        ['Y', 'や', '', 'ゆ', '', 'よ'],
                        ['R', 'ら', 'り', 'る', 'れ', 'ろ'],
                        ['W', 'わ', '', '', '', 'を'],
                      ].map(([row, ...chars], i) => (
                        <tr key={i} style={{ borderBottom: '1px solid var(--card-border)' }}>
                          <td style={{ padding: '10px', fontWeight: '800', color: 'var(--primary)' }}>{row}</td>
                          {chars.map((c, j) => <td key={j} style={{ padding: '10px', fontSize: '1.4rem' }}>{c}</td>)}
                        </tr>
                      ))}
                      <tr><td style={{ padding: '10px', fontWeight: '800', color: 'var(--primary)' }}>N</td><td colSpan={5} style={{ padding: '10px', fontSize: '1.4rem' }}>ん</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>🅱️ カタカナとは？</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p>カタカナはひらがなと同じ46文字で構成され、主に外来語（コーヒー、テレビなど）、外国の固有名詞、擬音語・擬態語の表記に使われます。</p>
                <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginTop: '25px', marginBottom: '10px' }}>📊 五十音表（カタカナ）</h3>
                <div style={{ overflowX: 'auto', marginBottom: '20px' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center', fontSize: '1.2rem' }}>
                    <thead><tr style={{ borderBottom: '2px solid var(--primary)' }}>
                      {['', 'a', 'i', 'u', 'e', 'o'].map(h => <th key={h} style={{ padding: '10px', fontWeight: '800' }}>{h}</th>)}
                    </tr></thead>
                    <tbody>
                      {[
                        ['∅', 'ア', 'イ', 'ウ', 'エ', 'オ'],
                        ['K', 'カ', 'キ', 'ク', 'ケ', 'コ'],
                        ['S', 'サ', 'シ', 'ス', 'セ', 'ソ'],
                        ['T', 'タ', 'チ', 'ツ', 'テ', 'ト'],
                        ['N', 'ナ', 'ニ', 'ヌ', 'ネ', 'ノ'],
                        ['H', 'ハ', 'ヒ', 'フ', 'ヘ', 'ホ'],
                        ['M', 'マ', 'ミ', 'ム', 'メ', 'モ'],
                        ['Y', 'ヤ', '', 'ユ', '', 'ヨ'],
                        ['R', 'ラ', 'リ', 'ル', 'レ', 'ロ'],
                        ['W', 'ワ', '', '', '', 'ヲ'],
                      ].map(([row, ...chars], i) => (
                        <tr key={i} style={{ borderBottom: '1px solid var(--card-border)' }}>
                          <td style={{ padding: '10px', fontWeight: '800', color: 'var(--primary)' }}>{row}</td>
                          {chars.map((c, j) => <td key={j} style={{ padding: '10px', fontSize: '1.4rem' }}>{c}</td>)}
                        </tr>
                      ))}
                      <tr><td style={{ padding: '10px', fontWeight: '800', color: 'var(--primary)' }}>N</td><td colSpan={5} style={{ padding: '10px', fontSize: '1.4rem' }}>ン</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>📖 濁音・半濁音・拗音</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>濁音（だくおん）:</strong> か行→が行、さ行→ざ行、た行→だ行、は行→ば行のように、文字に「゛」を付けると音が濁ります。例: か(ka)→が(ga)</p>
                <p><strong>半濁音（はんだくおん）:</strong> は行に「°」を付けると「ぱ行」になります。例: は(ha)→ぱ(pa)</p>
                <p><strong>拗音（ようおん）:</strong> き・し・ち・に・ひ・み・り行に小さな「ゃ・ゅ・ょ」を付けて組み合わせます。例: き(ki)+ゃ(ya)→きゃ(kya)</p>
              </div>
            </section>

            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>🦅 Project Eagleでの学習法</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p>Project Eagleのかなコースでは、以下の手法で効率的に記憶を定着させます：</p>
                <ul style={{ paddingLeft: '20px' }}>
                  <li><strong>ミニマネモニック:</strong> 各文字に覚えやすい記憶術（語呂合わせ）を付けて、形と音をリンク</li>
                  <li><strong>行別カラーコード:</strong> あ行は赤、か行はオレンジなど、行ごとに色分けして視覚的に整理</li>
                  <li><strong>TTS音声再生:</strong> ネイティブ発音をワンタップで確認できるので、正確な発音が身につく</li>
                  <li><strong>間隔反復学習:</strong> AIが最適なタイミングで復習問題を出題し、忘却曲線に基づいた定着を実現</li>
                  <li><strong>カタカナ語ボーナス:</strong> 外来語50語でカタカナの実践的な読みを強化</li>
                </ul>
                <p style={{ marginTop: '15px' }}>1日10分の学習で、<strong>2週間でひらがな全46字</strong>、<strong>1ヶ月でカタカナ含む全かな</strong>をマスターできます。</p>
              </div>
            </section>

            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '30px' }}>❓ よくある質問（FAQ）</h2>
              {[
                { q: 'ひらがなとカタカナ、どちらを先に覚えるべき？', a: 'ひらがなを先に覚えましょう。日本語の基本的な文法構造はひらがなで書かれるため、先に習得することで学習効率が上がります。' },
                { q: '何日あれば全部覚えられますか？', a: 'Project Eagleの間隔反復学習を使えば、ひらがな46字は約2週間、カタカナを含む全かなは約1ヶ月で習得できます。' },
                { q: '書き順は覚える必要がありますか？', a: '手書きをする場合は書き順を覚えることをお勧めします。正しい書き順で書くと、文字が美しく整い、書くスピードも上がります。' },
                { q: 'カタカナ語は何語くらい覚えるべき？', a: 'まずは日常でよく使う50語（コーヒー、テレビ、コンピューターなど）から始めましょう。Project Eagleのカタカナ語コースで効率的に学べます。' },
              ].map((item, i) => (
                <div key={i} style={{ marginBottom: '25px', background: 'var(--card-bg)', padding: '20px 25px', borderRadius: '16px', border: '1px solid var(--card-border)' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: '800', marginBottom: '8px', color: 'var(--text-primary)' }}>Q: {item.q}</h3>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1.05rem' }}>A: {item.a}</p>
                </div>
              ))}
            </section>
          </>
        )}

        {/* English Kana Guide */}
        {isKana && isEn && (
          <>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 style={{ fontSize: '2.8rem', fontWeight: '900', marginBottom: '20px', lineHeight: 1.3, background: 'linear-gradient(135deg, var(--text-primary), var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Learn Hiragana & Katakana — Complete Guide
              </h1>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '50px' }}>
                Master all 92 Japanese kana characters with gamification, mnemonics, and AI-powered spaced repetition. Free forever.
              </p>
            </motion.div>

            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '20px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 Kana Study & Prep Guides</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
              {[
                { label: '📝 Learn Hiragana', path: '/guide/kana-hiragana-en' },
                { label: '⚙️ Learn Katakana', path: '/guide/kana-katakana-en' },
              ].map((guide, idx) => (
                <div
                  key={idx}
                  onClick={() => navigate(guide.path)}
                  className="btn-scale"
                  style={{
                    padding: '18px',
                    background: 'var(--card-bg)',
                    border: '1px solid var(--card-border)',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    textAlign: 'center',
                    fontWeight: '700',
                    fontSize: '1rem',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                    transition: 'all 0.2s',
                  }}
                >
                  {guide.label}
                </div>
              ))}
            </div>

            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>🅰️ What is Hiragana?</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p>Hiragana is one of Japan's three writing systems, consisting of 46 basic characters. It's used for native Japanese words, grammatical particles, and verb conjugations. Learning hiragana is the essential first step to reading Japanese.</p>
                <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginTop: '25px', marginBottom: '10px' }}>📚 Why Learn Hiragana First?</h3>
                <ul style={{ paddingLeft: '20px' }}>
                  <li><strong>Foundation:</strong> All Japanese textbooks use hiragana from page one</li>
                  <li><strong>Grammar:</strong> Particles (は, が, を) and verb endings are written in hiragana</li>
                  <li><strong>Furigana:</strong> Small hiragana above kanji show pronunciation</li>
                  <li><strong>JLPT Ready:</strong> Required for all JLPT levels from N5 to N1</li>
                </ul>
              </div>
            </section>

            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>🅱️ What is Katakana?</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p>Katakana is another set of 46 characters, primarily used for foreign loanwords (coffee → コーヒー), foreign names, onomatopoeia, and emphasis. It has the same sounds as hiragana but with angular, distinct shapes.</p>
                <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginTop: '25px', marginBottom: '10px' }}>📊 Common Katakana Words</h3>
                <p>テレビ (TV), コンピューター (computer), レストラン (restaurant), アメリカ (America), チョコレート (chocolate) — these are words you already know!</p>
              </div>
            </section>

            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>📖 Dakuten, Handakuten & Combo Characters</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>Dakuten (゛):</strong> Adding two dots changes the consonant sound. ka→ga, sa→za, ta→da, ha→ba. Example: か(ka) → が(ga)</p>
                <p><strong>Handakuten (°):</strong> A small circle changes ha-row to pa-row. Example: は(ha) → ぱ(pa)</p>
                <p><strong>Yōon (Combo):</strong> Combining characters with small ゃ, ゅ, ょ creates new sounds. Example: き(ki) + ゃ(ya) → きゃ(kya)</p>
              </div>
            </section>

            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>🦅 How Project Eagle Teaches Kana</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <ul style={{ paddingLeft: '20px' }}>
                  <li><strong>Visual Mnemonics:</strong> Each character has a memory trick linking shape to sound</li>
                  <li><strong>Color-Coded Rows:</strong> A-row = red, Ka-row = coral — visual organization for faster recall</li>
                  <li><strong>TTS Pronunciation:</strong> Hear native Japanese pronunciation with one tap</li>
                  <li><strong>Stroke Order Animation:</strong> Watch each character being written stroke by stroke</li>
                  <li><strong>Spaced Repetition:</strong> AI schedules reviews at optimal intervals based on your memory curve</li>
                </ul>
                <p style={{ marginTop: '15px' }}>With just 10 minutes a day, master <strong>all hiragana in 2 weeks</strong> and <strong>all kana in 1 month</strong>.</p>
              </div>
            </section>

            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '30px' }}>❓ FAQ</h2>
              {[
                { q: 'Should I learn hiragana or katakana first?', a: 'Start with hiragana. It\'s used more frequently in grammar and basic Japanese text, making it more immediately useful for beginners.' },
                { q: 'How long does it take to learn all kana?', a: 'With Project Eagle\'s spaced repetition system, most learners master hiragana in about 2 weeks and all kana (including katakana) within 1 month of daily practice.' },
                { q: 'Is Project Eagle free?', a: 'Yes! All kana courses, including hiragana, katakana, dakuten, combo characters, and 50 essential loanwords are completely free.' },
              ].map((item, i) => (
                <div key={i} style={{ marginBottom: '25px', background: 'var(--card-bg)', padding: '20px 25px', borderRadius: '16px', border: '1px solid var(--card-border)' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: '800', marginBottom: '8px', color: 'var(--text-primary)' }}>Q: {item.q}</h3>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1.05rem' }}>A: {item.a}</p>
                </div>
              ))}
            </section>
          </>
        )}

        {/* English JLPT Guide */}
        {isJLPT && isEn && (
          <>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 style={{ fontSize: '2.8rem', fontWeight: '900', marginBottom: '20px', lineHeight: 1.3, background: 'linear-gradient(135deg, var(--text-primary), var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                JLPT Study Guide — N5 to N1 Complete Preparation
              </h1>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '50px' }}>
                Everything you need to pass the Japanese-Language Proficiency Test. Free AI-powered study platform with gamification.
              </p>
            </motion.div>

            {/* ⏱️ JLPT Time Calculator Banner */}
            <div
              onClick={() => navigate('/guide/jlpt-time-calculator-en')}
              className="btn-scale"
              style={{
                background: 'linear-gradient(135deg, rgba(241,196,15,0.15) 0%, rgba(241,196,15,0.03) 100%)',
                border: '1px solid rgba(241,196,15,0.3)',
                borderRadius: '24px',
                padding: '28px 30px',
                marginBottom: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.03)'
              }}
            >
              <span style={{ fontSize: '3rem' }}>⏱️</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontWeight: '900', fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '6px' }}>JLPT Exam Time & Score Strategy Calculator</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>Dynamically calculate your target pacing and required correct answers based on your goal (N5 to N1).</p>
              </div>
              <span style={{ background: '#f1c40f', color: '#111', fontWeight: '900', padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem' }}>Use ➔</span>
            </div>

            {/* 📋 JLPT Exam Tips Banner */}
            <div
              onClick={() => navigate('/guide/jlpt-exam-tips-en')}
              className="btn-scale"
              style={{
                background: 'linear-gradient(135deg, rgba(0,166,223,0.15) 0%, rgba(0,166,223,0.03) 100%)',
                border: '1px solid rgba(0,166,223,0.3)',
                borderRadius: '24px',
                padding: '28px 30px',
                marginBottom: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.03)'
              }}
            >
              <span style={{ fontSize: '3rem' }}>📋</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontWeight: '900', fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '6px' }}>📋 JLPT Exam Day Prep & Checklist</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>Interactive checklist for exam vouchers, pencils, and custom N5-N1 level traps you must avoid to secure your pass!</p>
              </div>
              <span style={{ background: '#00A6DF', color: '#fff', fontWeight: '900', padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem' }}>Open ➔</span>
            </div>

            {/* 🎯 JLPT Score Predictor Banner */}
            <div
              onClick={() => navigate('/guide/jlpt-score-predictor-en')}
              className="btn-scale"
              style={{
                background: 'linear-gradient(135deg, rgba(231,76,60,0.15) 0%, rgba(231,76,60,0.03) 100%)',
                border: '1px solid rgba(231,76,60,0.3)',
                borderRadius: '24px',
                padding: '28px 30px',
                marginBottom: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.03)'
              }}
            >
              <span style={{ fontSize: '3rem' }}>🎯</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontWeight: '900', fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '6px' }}>🎯 JLPT Pass & Score Predictor</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>Calculate your estimated scaled scores and check the official section cutoff rules instantly after the exam!</p>
              </div>
              <span style={{ background: '#e74c3c', color: '#fff', fontWeight: '900', padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem' }}>Score ➔</span>
            </div>

            {/* 🧠 JLPT Mental Trainer Banner */}
            <div
              onClick={() => navigate('/guide/jlpt-pressure-trainer-en')}
              className="btn-scale"
              style={{
                background: 'linear-gradient(135deg, rgba(155,89,182,0.15) 0%, rgba(155,89,182,0.03) 100%)',
                border: '1px solid rgba(155,89,182,0.3)',
                borderRadius: '24px',
                padding: '28px 30px',
                marginBottom: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.03)'
              }}
            >
              <span style={{ fontSize: '3rem' }}>🧠</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontWeight: '900', fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '6px' }}>🧠 JLPT Exam-Day Mental & Pacing Trainer</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>Train your mental pacing and tactical decision skills under simulated stress and distraction scenarios!</p>
              </div>
              <span style={{ background: '#9b59b6', color: '#fff', fontWeight: '900', padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem' }}>Train ➔</span>
            </div>

            {/* 🗺️ JLPT Roadmap Generator Banner */}
            <div
              onClick={() => navigate('/guide/jlpt-study-roadmap-en')}
              className="btn-scale"
              style={{
                background: 'linear-gradient(135deg, rgba(52,152,219,0.15) 0%, rgba(52,152,219,0.03) 100%)',
                border: '1px solid rgba(52,152,219,0.3)',
                borderRadius: '24px',
                padding: '28px 30px',
                marginBottom: '45px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.03)'
              }}
            >
              <span style={{ fontSize: '3rem' }}>🗺️</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontWeight: '900', fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '6px' }}>🗺️ AI JLPT Study Roadmap Generator</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>Generate a fully personalized monthly JLPT study schedule based on your current level and daily hours!</p>
              </div>
              <span style={{ background: 'var(--primary)', color: '#fff', fontWeight: '900', padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem' }}>Plan ➔</span>
            </div>

            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>📗 JLPT N5 — Beginner Level</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>Target:</strong> Beginners who can read hiragana and katakana.</p>
                <p><strong>Vocabulary:</strong> ~800 words | <strong>Kanji:</strong> ~100 characters | <strong>Pass rate:</strong> ~55%</p>
                <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginTop: '25px', marginBottom: '10px' }}>📚 Study Areas</h3>
                <ul style={{ paddingLeft: '20px' }}>
                  <li><strong>Grammar:</strong> です/ます form, particles (は・が・を・に・で), question words</li>
                  <li><strong>Vocabulary:</strong> Daily life basics — family, food, numbers, days, colors</li>
                  <li><strong>Listening:</strong> Slow-paced daily conversations</li>
                  <li><strong>Reading:</strong> Short sentences and signs</li>
                </ul>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '25px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 N5 Study & Prep Guides</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '📝 Grammar Guide', path: '/guide/jlpt-n5-grammar-en' },
                    { label: '⛩️ Kanji Guide', path: '/guide/jlpt-n5-kanji-en' },
                    { label: '💬 Vocab Guide', path: '/guide/jlpt-n5-vocab-en' },
                    { label: '📚 Reading Guide', path: '/guide/jlpt-n5-reading-en' },
                    { label: '🎧 Listening Guide', path: '/guide/jlpt-n5-listening-en' },
                    { label: '🔢 Numbers Guide', path: '/guide/jlpt-n5-numbers-en' },
                    { label: '🔄 Conjugation Guide', path: '/guide/jlpt-n5-conjugation-en' },
                    { label: '🧲 Particles Guide', path: '/guide/jlpt-n5-particles-en' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* N4 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>📘 JLPT N4 — Lower-Intermediate</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>Target:</strong> Able to understand basic Japanese and hold simple everyday conversations.</p>
                <p><strong>Vocabulary:</strong> ~1,500 words | <strong>Kanji:</strong> ~300 characters</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '25px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 N4 Study & Prep Guides</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '📝 Grammar Guide', path: '/guide/jlpt-n4-grammar-en' },
                    { label: '⛩️ Kanji Guide', path: '/guide/jlpt-n4-kanji-en' },
                    { label: '💬 Vocab Guide', path: '/guide/jlpt-n4-vocab-en' },
                    { label: '📚 Reading Guide', path: '/guide/jlpt-n4-reading-en' },
                    { label: '🎧 Listening Guide', path: '/guide/jlpt-n4-listening-en' },
                    { label: '🤝 Keigo Guide', path: '/guide/jlpt-n4-keigo-en' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* N3 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>📙 JLPT N3 — Intermediate</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>Target:</strong> The bridge between basic and advanced Japanese. Comprehend natural daily speech and basic essays.</p>
                <p><strong>Vocabulary:</strong> ~3,750 words | <strong>Kanji:</strong> ~650 characters</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '25px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 N3 Study & Prep Guides</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '📝 Grammar Guide', path: '/guide/jlpt-n3-grammar-en' },
                    { label: '⛩️ Kanji Guide', path: '/guide/jlpt-n3-kanji-en' },
                    { label: '💬 Vocab Guide', path: '/guide/jlpt-n3-vocab-en' },
                    { label: '📚 Reading Guide', path: '/guide/jlpt-n3-reading-en' },
                    { label: '🎧 Listening Guide', path: '/guide/jlpt-n3-listening-en' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* N2 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>📕 JLPT N2 — Upper-Intermediate</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>Target:</strong> Read and understand newspaper articles, watch television news, and speak with near-native fluency in diverse social contexts.</p>
                <p><strong>Vocabulary:</strong> ~6,000 words | <strong>Kanji:</strong> ~1,000 characters</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '25px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 N2 Study & Prep Guides</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '📝 Grammar Guide', path: '/guide/jlpt-n2-grammar-en' },
                    { label: '⛩️ Kanji Guide', path: '/guide/jlpt-n2-kanji-en' },
                    { label: '💬 Vocab Guide', path: '/guide/jlpt-n2-vocab-en' },
                    { label: '📚 Reading Guide', path: '/guide/jlpt-n2-reading-en' },
                    { label: '🎧 Listening Guide', path: '/guide/jlpt-n2-listening-en' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* N1 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>📓 JLPT N1 — Advanced Level</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>Target:</strong> Full comprehension of complex spoken/written Japanese. Participate in academic discussions, read advanced books, and lead corporate strategies.</p>
                <p><strong>Vocabulary:</strong> ~10,000+ words | <strong>Kanji:</strong> ~2,000 characters</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '25px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 N1 Study & Prep Guides</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '📝 Grammar Guide', path: '/guide/jlpt-n1-grammar-en' },
                    { label: '⛩️ Kanji Guide', path: '/guide/jlpt-n1-kanji-en' },
                    { label: '💬 Vocab Guide', path: '/guide/jlpt-n1-vocab-en' },
                    { label: '📚 Reading Guide', path: '/guide/jlpt-n1-reading-en' },
                    { label: '🎧 Listening Guide', path: '/guide/jlpt-n1-listening-en' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Specialized High-Level Prep */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>🔥 Specialized High-Level Prep</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>Section Cues:</strong> Focus strategies on the absolute hardest parts of the JLPT exam: Sentence Scrambles (*) and Cloze Text Grammar.</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '15px', margin: '20px 0' }}>
                  {[
                    { label: '⭐️ Star (*) Scramble Guide', path: '/guide/jlpt-star-questions-en', desc: 'Algorithmic sentence composition' },
                    { label: '📝 Coherence Text Cloze Guide', path: '/guide/jlpt-text-grammar-en', desc: 'Context tracking and conjunction keys' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '20px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '16px',
                        cursor: 'pointer',
                        textAlign: 'left',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      <div style={{ fontWeight: '800', fontSize: '1.1rem', marginBottom: '6px', color: 'var(--text-primary)' }}>{guide.label}</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>{guide.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '30px' }}>❓ FAQ</h2>
              {[
                { q: 'Is Project Eagle free for JLPT preparation?', a: 'Yes, all core JLPT courses from N5 to N1 are completely free, including vocabulary, grammar, kanji, and listening practice.' },
                { q: 'Which JLPT level should I start with?', a: 'Complete beginners should start with the Kana course, then move to N5. If you know basic Japanese, start at N4 or N3.' },
                { q: 'How long should I study each day?', a: 'We recommend 15-30 minutes of daily practice. Project Eagle\'s gamification system keeps you motivated to maintain a daily streak.' },
              ].map((item, i) => (
                <div key={i} style={{ marginBottom: '25px', background: 'var(--card-bg)', padding: '20px 25px', borderRadius: '16px', border: '1px solid var(--card-border)' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: '800', marginBottom: '8px', color: 'var(--text-primary)' }}>Q: {item.q}</h3>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1.05rem' }}>A: {item.a}</p>
                </div>
              ))}
            </section>
          </>
        )}

        {/* English TOEIC Guide */}
        {isTOEIC && isEn && (
          <>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 style={{ fontSize: '2.8rem', fontWeight: '900', marginBottom: '20px', lineHeight: 1.3, background: 'linear-gradient(135deg, var(--text-primary), var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                TOEIC L&R — Complete Preparation Guide
              </h1>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '50px' }}>
                Master all 7 sections of the TOEIC L&R Test (Parts 1 to 7) with AI-powered practice and real-time score prediction.
              </p>
            </motion.div>

            {/* ⏱️ TOEIC Pace Calculator Banner */}
            <div
              onClick={() => navigate('/guide/toeic-time-calculator-en')}
              className="btn-scale"
              style={{
                background: 'linear-gradient(135deg, rgba(46,204,113,0.15) 0%, rgba(46,204,113,0.03) 100%)',
                border: '1px solid rgba(46,204,113,0.3)',
                borderRadius: '24px',
                padding: '28px 30px',
                marginBottom: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.03)'
              }}
            >
              <span style={{ fontSize: '3rem' }}>⏱️</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontWeight: '900', fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '6px' }}>TOEIC Pace & Target Score Calculator</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>Dynamically calculate your target correct answers and ideal Reading section pacing based on your goal (500 to 990).</p>
              </div>
              <span style={{ background: '#2ecc71', color: '#fff', fontWeight: '900', padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem' }}>Use ➔</span>
            </div>

            {/* 📋 TOEIC Exam Tips Banner */}
            <div
              onClick={() => navigate('/guide/toeic-exam-tips-en')}
              className="btn-scale"
              style={{
                background: 'linear-gradient(135deg, rgba(0,166,223,0.15) 0%, rgba(0,166,223,0.03) 100%)',
                border: '1px solid rgba(0,166,223,0.3)',
                borderRadius: '24px',
                padding: '28px 30px',
                marginBottom: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.03)'
              }}
            >
              <span style={{ fontSize: '3rem' }}>📈</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontWeight: '900', fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '6px' }}>📋 TOEIC Exam Day Strategy & Checklist</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>Check your exam gears (1.3mm pencils) and prevent critical Listening & Reading time traps before the test starts.</p>
              </div>
              <span style={{ background: '#00A6DF', color: '#fff', fontWeight: '900', padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem' }}>Open ➔</span>
            </div>

            {/* 🎯 TOEIC Score Predictor Banner */}
            <div
              onClick={() => navigate('/guide/toeic-score-predictor-en')}
              className="btn-scale"
              style={{
                background: 'linear-gradient(135deg, rgba(231,76,60,0.15) 0%, rgba(231,76,60,0.03) 100%)',
                border: '1px solid rgba(231,76,60,0.3)',
                borderRadius: '24px',
                padding: '28px 30px',
                marginBottom: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.03)'
              }}
            >
              <span style={{ fontSize: '3rem' }}>🎯</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontWeight: '900', fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '6px' }}>🎯 TOEIC Score Range Predictor</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>Estimate your final Listening & Reading scores and analyze your weakest areas automatically right after the test.</p>
              </div>
              <span style={{ background: '#e74c3c', color: '#fff', fontWeight: '900', padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem' }}>Score ➔</span>
            </div>

            {/* 🧠 TOEIC Mental Trainer Banner */}
            <div
              onClick={() => navigate('/guide/toeic-pressure-trainer-en')}
              className="btn-scale"
              style={{
                background: 'linear-gradient(135deg, rgba(155,89,182,0.15) 0%, rgba(155,89,182,0.03) 100%)',
                border: '1px solid rgba(155,89,182,0.3)',
                borderRadius: '24px',
                padding: '28px 30px',
                marginBottom: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.03)'
              }}
            >
              <span style={{ fontSize: '3rem' }}>🧠</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontWeight: '900', fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '6px' }}>🧠 TOEIC Speed-Pacing & Stress Simulator</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>Install the high-speed "decision-making rhythm". Practice tactical omissions in Part 5 & Part 7 under pressure.</p>
              </div>
              <span style={{ background: '#9b59b6', color: '#fff', fontWeight: '900', padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem' }}>Train ➔</span>
            </div>

            {/* 🗺️ TOEIC Roadmap Generator Banner */}
            <div
              onClick={() => navigate('/guide/toeic-study-roadmap-en')}
              className="btn-scale"
              style={{
                background: 'linear-gradient(135deg, rgba(52,152,219,0.15) 0%, rgba(52,152,219,0.03) 100%)',
                border: '1px solid rgba(52,152,219,0.3)',
                borderRadius: '24px',
                padding: '28px 30px',
                marginBottom: '45px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.03)'
              }}
            >
              <span style={{ fontSize: '3rem' }}>🗺️</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontWeight: '900', fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '6px' }}>🗺️ AI TOEIC Study Roadmap Planner</h3>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>Automatically build your high-impact monthly TOEIC schedule based on your target, current score, and daily hours.</p>
              </div>
              <span style={{ background: 'var(--primary)', color: '#fff', fontWeight: '900', padding: '10px 20px', borderRadius: '12px', fontSize: '0.9rem' }}>Plan ➔</span>
            </div>

            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '20px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 TOEIC Part-Specific Prep Guides</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
              {[
                { label: '📸 Part 1 Photographs', path: '/guide/toeic-part1-en' },
                { label: '👂 Part 2 Question-Response', path: '/guide/toeic-part2-en' },
                { label: '💬 Part 3 Conversations', path: '/guide/toeic-part3-en' },
                { label: '📢 Part 4 Talks', path: '/guide/toeic-part4-en' },
                { label: '📝 Part 5 Incomplete Sentences', path: '/guide/toeic-part5-en' },
                { label: '📄 Part 6 Text Completion', path: '/guide/toeic-part6-en' },
                { label: '📚 Part 7 Reading Passages', path: '/guide/toeic-part7-en' },
              ].map((guide, idx) => (
                <div
                  key={idx}
                  onClick={() => navigate(guide.path)}
                  className="btn-scale"
                  style={{
                    padding: '18px',
                    background: 'var(--card-bg)',
                    border: '1px solid var(--card-border)',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    textAlign: 'center',
                    fontWeight: '700',
                    fontSize: '1rem',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                    transition: 'all 0.2s',
                  }}
                >
                  {guide.label}
                </div>
              ))}
            </div>

            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>📝 Part 5 — Incomplete Sentences (30 questions)</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p>Choose the best word to complete the sentence. Tests grammar and vocabulary knowledge.</p>
                <ul style={{ paddingLeft: '20px' }}>
                  <li><strong>Parts of Speech:</strong> Noun/verb/adjective/adverb distinction (~40% of questions)</li>
                  <li><strong>Verb Forms:</strong> Tense, voice (active/passive), subjunctive</li>
                  <li><strong>Connectors:</strong> despite/although/whereas usage</li>
                </ul>
                <p style={{ marginTop: '10px' }}><strong>Time target:</strong> 20 seconds per question (10 minutes total)</p>
              </div>
            </section>

            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: 'var(--primary)', borderBottom: '3px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>📄 Part 6 & 7 — Text Completion & Reading</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>Part 6:</strong> Fill blanks in emails, articles, and notices. Context comprehension is key.</p>
                <p><strong>Part 7:</strong> 54 reading comprehension questions — single, double, and triple passages. Worth ~50% of Reading score.</p>
                <p style={{ marginTop: '10px' }}>Project Eagle features tabbed passage view for multi-passage questions, just like the real test.</p>
              </div>
            </section>

            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '30px' }}>❓ FAQ</h2>
              {[
                { q: 'Is TOEIC practice free on Project Eagle?', a: 'Yes! All Part 5, 6, and 7 practice questions at 700-900 level are completely free.' },
                { q: 'How accurate is the score prediction?', a: 'Our AI analyzes your accuracy by level and question type to estimate your TOEIC score. Accuracy improves as you complete more sessions.' },
              ].map((item, i) => (
                <div key={i} style={{ marginBottom: '25px', background: 'var(--card-bg)', padding: '20px 25px', borderRadius: '16px', border: '1px solid var(--card-border)' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: '800', marginBottom: '8px', color: 'var(--text-primary)' }}>Q: {item.q}</h3>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1.05rem' }}>A: {item.a}</p>
                </div>
              ))}
            </section>
          </>
        )}

        {/* Japanese Eiken Guide */}
        {isEiken && !isEn && (
          <>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 style={{ fontSize: '2.8rem', fontWeight: '900', marginBottom: '20px', lineHeight: 1.3, background: 'linear-gradient(135deg, var(--text-primary), #2ecc71)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                英検（Eiken）完全攻略ガイド
              </h1>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '50px' }}>
                英検5級・4級・3級・準2級・2級の合格に向けた特化型ガイド。無料模擬クイズと日英詳細解説で、合格スコアを効率的に勝ち取りましょう。
              </p>
            </motion.div>

            {/* Grade 5 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: '#2ecc71', borderBottom: '3px solid #2ecc71', paddingBottom: '10px', display: 'inline-block' }}>📗 英検5級 — 入門レベル</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>対象者:</strong> 中学校1年生レベル。日常生活に必要な基本表現を身につけたい方。</p>
                <p><strong>合格目安:</strong> 中学校初級レベル | <strong>必要語彙数:</strong> 約600〜800語</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '25px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 5級専用 学習・試験対策ガイド</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '💬 必須語彙', path: '/guide/eiken-grade5-vocab' },
                    { label: '📝 文法対策', path: '/guide/eiken-grade5-grammar' },
                    { label: '🎧 聴解対策', path: '/guide/eiken-grade5-listening' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Grade 4 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: '#3498db', borderBottom: '3px solid #3498db', paddingBottom: '10px', display: 'inline-block' }}>📘 英検4級 — 基礎レベル</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>対象者:</strong> 中学校2年生レベル。日常的なトピックに関して、簡単な会話や読み書きができる方。</p>
                <p><strong>合格目安:</strong> 中学校中級レベル | <strong>必要語彙数:</strong> 約1,300〜1,500語</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '25px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 4級専用 学習・試験対策ガイド</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '💬 必須語彙', path: '/guide/eiken-grade4-vocab' },
                    { label: '📝 文法対策', path: '/guide/eiken-grade4-grammar' },
                    { label: '🎧 聴解対策', path: '/guide/eiken-grade4-listening' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Grade 3 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: '#e67e22', borderBottom: '3px solid #e67e22', paddingBottom: '10px', display: 'inline-block' }}>📙 英検3級 — 中級・実戦レベル</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>対象者:</strong> 中学校3年生レベル（卒業程度）。身近な社会的話題を理解し、簡単な英作文（ライティング）や面接試験が課される最初のステップ。</p>
                <p><strong>合格目安:</strong> 中学校卒業レベル | <strong>必要語彙数:</strong> 約1,500〜2,000語</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '25px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 3級専用 学習・試験対策ガイド</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '💬 必須語彙', path: '/guide/eiken-grade3-vocab' },
                    { label: '📝 文法対策', path: '/guide/eiken-grade3-grammar' },
                    { label: '📚 読解対策', path: '/guide/eiken-grade3-reading' },
                    { label: '🎧 聴解対策', path: '/guide/eiken-grade3-listening' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Grade Pre-2 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: '#2980b9', borderBottom: '3px solid #2980b9', paddingBottom: '10px', display: 'inline-block' }}>📘 英検準2級 — 中級レベル</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>対象者:</strong> 高校中級程度。日常生活に必要な英語を理解し、使用することができるレベル。大学入試や就職活動でのアピールにも繋がります。</p>
                <p><strong>合格目安:</strong> 高校中級レベル | <strong>必要語彙数:</strong> 約2,600〜3,600語</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '25px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 準2級専用 学習・試験対策ガイド</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '💬 必須語彙', path: '/guide/eiken-gradepre2-vocab' },
                    { label: '📝 文法対策', path: '/guide/eiken-gradepre2-grammar' },
                    { label: '📚 読解対策', path: '/guide/eiken-gradepre2-reading' },
                    { label: '🎧 聴解対策', path: '/guide/eiken-gradepre2-listening' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Grade 2 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: '#d35400', borderBottom: '3px solid #d35400', paddingBottom: '10px', display: 'inline-block' }}>📙 英検2級 — 上級・高校卒業レベル</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>対象者:</strong> 高校卒業程度。社会生活に必要な英語を理解し、使用することができるレベル。大学入試での優遇措置やビジネス英語の基礎固めとして非常に有効です。</p>
                <p><strong>合格目安:</strong> 高校卒業レベル | <strong>必要語彙数:</strong> 約3,800〜5,100語</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '25px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 2級専用 学習・試験対策ガイド</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '💬 必須語彙', path: '/guide/eiken-grade2-vocab' },
                    { label: '📝 文法対策', path: '/guide/eiken-grade2-grammar' },
                    { label: '📚 読解対策', path: '/guide/eiken-grade2-reading' },
                    { label: '✍️ 英作文対策', path: '/guide/eiken-grade2-writing' },
                    { label: '🎧 聴解対策', path: '/guide/eiken-grade2-listening' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Grade Pre-1 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: '#8e44ad', borderBottom: '3px solid #8e44ad', paddingBottom: '10px', display: 'inline-block' }}>🔮 英検準1級 — アカデミック・実戦上級レベル</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>対象者:</strong> 大学中級程度。社会生活やビジネス、専門分野に必要な英語を深く理解し、使用することができるレベル。大学入試の優遇制度や、英語でのハイレベルな情報収集に極めて有利です。</p>
                <p><strong>合格目安:</strong> 大学中級レベル | <strong>必要語彙数:</strong> 約7,500〜8,500語</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '25px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 準1級専用 学習・試験対策ガイド</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '💬 必須語彙', path: '/guide/eiken-gradepre1-vocab' },
                    { label: '📝 文法対策', path: '/guide/eiken-gradepre1-grammar' },
                    { label: '📚 読解対策', path: '/guide/eiken-gradepre1-reading' },
                    { label: '🎧 聴解対策', path: '/guide/eiken-gradepre1-listening' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Grade 1 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: '#d4af37', borderBottom: '3px solid #d4af37', paddingBottom: '10px', display: 'inline-block' }}>👑 英検1級 — 最難関・プロフェッショナルレベル</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>対象者:</strong> 大学卒業・プロフェッショナル程度。英語のニュース放送やアカデミックな議論を完全に理解し、高い発信力を備えた英検の最高峰。グローバルで活躍するための揺るぎない英語力が証明されます。</p>
                <p><strong>合格目安:</strong> 大学卒業・ネイティブ教養層レベル | <strong>必要語彙数:</strong> 約10,000〜15,000語</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '25px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 1級専用 学習・試験対策ガイド</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '💬 必須語彙', path: '/guide/eiken-grade1-vocab' },
                    { label: '📝 文法対策', path: '/guide/eiken-grade1-grammar' },
                    { label: '📚 読解対策', path: '/guide/eiken-grade1-reading' },
                    { label: '🎧 聴解対策', path: '/guide/eiken-grade1-listening' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '30px' }}>❓ よくある質問（FAQ）</h2>
              {[
                { q: '英検の対策コースはすべて無料ですか？', a: 'はい、英検5級・4級・3級・準2級・2級・準1級・1級の語彙、文法、リスニング、読解、英作文を含むすべての自律解説付き模擬クイズを無料でご利用いただけます。' },
                { q: '何級から受験するべきですか？', a: '中学に入りたて、または英語 of 英語の完全初心者の場合は5級から、ある程度基礎力がある場合は4級や3級、あるいは準2級や準1級から挑戦するのがお勧めです。' },
              ].map((item, i) => (
                <div key={i} style={{ marginBottom: '25px', background: 'var(--card-bg)', padding: '20px 25px', borderRadius: '16px', border: '1px solid var(--card-border)' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: '800', marginBottom: '8px', color: 'var(--text-primary)' }}>Q: {item.q}</h3>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1.05rem' }}>A: {item.a}</p>
                </div>
              ))}
            </section>
          </>
        )}

        {/* English Eiken Guide */}
        {isEiken && isEn && (
          <>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 style={{ fontSize: '2.8rem', fontWeight: '900', marginBottom: '20px', lineHeight: 1.3, background: 'linear-gradient(135deg, var(--text-primary), #2ecc71)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Eiken Complete Preparation Guide
              </h1>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '50px' }}>
                Master Eiken Grade 5, 4, and 3. Excel in your vocabulary, grammar, reading, and listening with 5 free practice questions per guide.
              </p>
            </motion.div>

            {/* Grade 5 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: '#2ecc71', borderBottom: '3px solid #2ecc71', paddingBottom: '10px', display: 'inline-block' }}>📗 Eiken Grade 5 — Beginner</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>Target:</strong> Grade 7 level in Japan. Basic communication, daily life words, and simple listening comprehension.</p>
                <p><strong>Required Vocab:</strong> ~600-800 words</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '25px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 Grade 5 Study & Prep Guides</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '💬 Vocab Guide', path: '/guide/eiken-grade5-vocab-en' },
                    { label: '📝 Grammar Guide', path: '/guide/eiken-grade5-grammar-en' },
                    { label: '🎧 Listening Guide', path: '/guide/eiken-grade5-listening-en' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Grade 4 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: '#3498db', borderBottom: '3px solid #3498db', paddingBottom: '10px', display: 'inline-block' }}>📘 Eiken Grade 4 — Elementary</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>Target:</strong> Grade 8 level in Japan. Understand and write simple messages regarding daily familiar topics.</p>
                <p><strong>Required Vocab:</strong> ~1,300-1,500 words</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '25px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 Grade 4 Study & Prep Guides</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '💬 Vocab Guide', path: '/guide/eiken-grade4-vocab-en' },
                    { label: '📝 Grammar Guide', path: '/guide/eiken-grade4-grammar-en' },
                    { label: '🎧 Listening Guide', path: '/guide/eiken-grade4-listening-en' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Grade 3 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: '#e67e22', borderBottom: '3px solid #e67e22', paddingBottom: '10px', display: 'inline-block' }}>📙 Eiken Grade 3 — Intermediate</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>Target:</strong> Grade 9 graduation level. Simple paragraph writing (essay) and short speaking interviews are introduced.</p>
                <p><strong>Required Vocab:</strong> ~1,500-2,000 words</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '25px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 Grade 3 Study & Prep Guides</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '💬 Vocab Guide', path: '/guide/eiken-grade3-vocab-en' },
                    { label: '📝 Grammar Guide', path: '/guide/eiken-grade3-grammar-en' },
                    { label: '📚 Reading Guide', path: '/guide/eiken-grade3-reading-en' },
                    { label: '🎧 Listening Guide', path: '/guide/eiken-grade3-listening-en' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Grade Pre-2 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: '#2980b9', borderBottom: '3px solid #2980b9', paddingBottom: '10px', display: 'inline-block' }}>📘 Eiken Grade Pre-2 — Intermediate</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>Target:</strong> Mid-high school level in Japan. Understand and use everyday English effectively. Great for university entrance exams.</p>
                <p><strong>Required Vocab:</strong> ~2,600-3,600 words</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '25px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 Grade Pre-2 Study & Prep Guides</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '💬 Vocab Guide', path: '/guide/eiken-gradepre2-vocab-en' },
                    { label: '📝 Grammar Guide', path: '/guide/eiken-gradepre2-grammar-en' },
                    { label: '📚 Reading Guide', path: '/guide/eiken-gradepre2-reading-en' },
                    { label: '🎧 Listening Guide', path: '/guide/eiken-gradepre2-listening-en' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Grade 2 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: '#d35400', borderBottom: '3px solid #d35400', paddingBottom: '10px', display: 'inline-block' }}>📙 Eiken Grade 2 — High School Graduate</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>Target:</strong> High school graduation level. Essential for academic advancement and standard business English foundations.</p>
                <p><strong>Required Vocab:</strong> ~3,800-5,100 words</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '25px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 Grade 2 Study & Prep Guides</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '💬 Vocab Guide', path: '/guide/eiken-grade2-vocab-en' },
                    { label: '📝 Grammar Guide', path: '/guide/eiken-grade2-grammar-en' },
                    { label: '📚 Reading Guide', path: '/guide/eiken-grade2-reading-en' },
                    { label: '✍️ Writing Guide', path: '/guide/eiken-grade2-writing-en' },
                    { label: '🎧 Listening Guide', path: '/guide/eiken-grade2-listening-en' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Grade Pre-1 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: '#8e44ad', borderBottom: '3px solid #8e44ad', paddingBottom: '10px', display: 'inline-block' }}>🔮 Eiken Grade Pre-1 — Academic & Practical Advanced</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>Target:</strong> Mid-college level. Understand and use English deeply in social, professional, and academic fields. Highly advantageous for university admissions and global business communication.</p>
                <p><strong>Required Vocab:</strong> ~7,500-8,500 words</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '25px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 Grade Pre-1 Study & Prep Guides</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '💬 Vocab Guide', path: '/guide/eiken-gradepre1-vocab-en' },
                    { label: '📝 Grammar Guide', path: '/guide/eiken-gradepre1-grammar-en' },
                    { label: '📚 Reading Guide', path: '/guide/eiken-gradepre1-reading-en' },
                    { label: '🎧 Listening Guide', path: '/guide/eiken-gradepre1-listening-en' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Grade 1 */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '20px', color: '#d4af37', borderBottom: '3px solid #d4af37', paddingBottom: '10px', display: 'inline-block' }}>👑 Eiken Grade 1 — Elite & Professional Level</h2>
              <div style={{ lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p><strong>Target:</strong> College graduate and professional level. Fully comprehend academic lectures, news, and intellectual discussions. Eiken\'s highest grade proving elite global communication skills.</p>
                <p><strong>Required Vocab:</strong> ~10,000-15,000 words</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginTop: '25px', marginBottom: '15px', color: 'var(--text-primary)' }}>📖 Grade 1 Study & Prep Guides</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', margin: '15px 0 35px' }}>
                  {[
                    { label: '💬 Vocab Guide', path: '/guide/eiken-grade1-vocab-en' },
                    { label: '📝 Grammar Guide', path: '/guide/eiken-grade1-grammar-en' },
                    { label: '📚 Reading Guide', path: '/guide/eiken-grade1-reading-en' },
                    { label: '🎧 Listening Guide', path: '/guide/eiken-grade1-listening-en' },
                  ].map((guide, idx) => (
                    <div
                      key={idx}
                      onClick={() => navigate(guide.path)}
                      className="btn-scale"
                      style={{
                        padding: '16px',
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                        transition: 'all 0.2s',
                      }}
                    >
                      {guide.label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section style={{ marginBottom: '50px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '30px' }}>❓ FAQ</h2>
              {[
                { q: 'Is Eiken prep practice free on Project Eagle?', a: 'Yes! All Grade 5, 4, 3, Pre-2, 2, Pre-1, and 1 practice quizzes with educational AI feedback are completely free.' },
                { q: 'Which level should I challenge first?', a: 'If you are a beginner, starting at Grade 5 is highly recommended. If you have some foundation, you can try Grade 4, 3, or Pre-2. Advanced learners should try Grade Pre-1 or Grade 1 for elite academic training.' },
              ].map((item, i) => (
                <div key={i} style={{ marginBottom: '25px', background: 'var(--card-bg)', padding: '20px 25px', borderRadius: '16px', border: '1px solid var(--card-border)' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: '800', marginBottom: '8px', color: 'var(--text-primary)' }}>Q: {item.q}</h3>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1.05rem' }}>A: {item.a}</p>
                </div>
              ))}
            </section>
          </>
        )}

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: '60px' }}>
          <button
            onClick={() => navigate('/app')}
            style={{
              background: 'linear-gradient(135deg, var(--primary), #00A6DF)',
              color: '#fff',
              border: 'none',
              padding: '18px 45px',
              fontSize: '1.25rem',
              borderRadius: '30px',
              fontWeight: '900',
              cursor: 'pointer',
              boxShadow: '0 10px 30px -10px rgba(0, 118, 255, 0.6)'
            }}
            className="btn-scale"
          >
            {isEn ? '🦅 Start Learning for Free' : '🦅 今すぐ無料で学習を始める'}
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', textAlign: 'center', borderTop: '1px solid var(--card-border)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '30px', marginBottom: '20px' }}>
          <a href="/about" onClick={(e) => { e.preventDefault(); navigate('/about'); }} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: '600' }}>{isEn ? 'About' : '運営者情報'}</a>
          <a href="/terms" onClick={(e) => { e.preventDefault(); navigate('/terms'); }} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: '600' }}>{isEn ? 'Terms' : '利用規約'}</a>
          <a href="/privacy" onClick={(e) => { e.preventDefault(); navigate('/privacy'); }} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: '600' }}>{isEn ? 'Privacy' : 'プライバシーポリシー'}</a>
          <a href="/contact" onClick={(e) => { e.preventDefault(); navigate('/contact'); }} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: '600' }}>{isEn ? 'Contact' : 'お問い合わせ'}</a>
        </div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          &copy; {new Date().getFullYear()} Project Eagle. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
