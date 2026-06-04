import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import InteractiveDemoQuiz from './InteractiveDemoQuiz';

const TEXT_GRAMMAR_GUIDE = {
  title: 'JLPT 文章の文法（長文穴埋め問題）完全攻略ガイド',
  titleEn: 'JLPT Grammar in Coherence (Text Cloze) Ultimate Guide',
  desc: '短い評論文や解説文を読みながら文脈に適した文法・接続詞を選ぶ「文章の文法」の点数を最大化する、文脈解析と接続テクニック。',
  descEn: 'Conquer the JLPT "Grammar in Coherence" section. Learn context-tracking rules and cohesive device matching with interactive practice.',
  emoji: '📝',
  color: '#1abc9c',
  sections: [
    { title: '文章の文法（長文穴埋め）とは？', content: 'JLPT N3、N2、N1の文法セクションの最後に出題される大問です。約500字程度のまとまった文章（エッセイや評論文）を読み、文脈上の空欄（①〜⑤）に入る最も適切な文法形式や接続詞、文末表現を選択します。\n単語や単一の文法知識だけでなく、「文章全体の論理的な流れ（文脈）」を追う高度な統合的読解力が要求されます。' },
    { title: '攻略の鉄則1：段落（パラグラフ）の論理的役割を掴む', content: '空欄の前後だけを読んで解答しようとするのは厳禁です。段落の始まり（しかし、だからといって、例えば等）に注目し、その段落が「前の段落の主張を肯定しているか、否定しているか、具体例を示しているか」を常に意識して読みます。' },
    { title: '攻略の鉄則2：指示語（これ・それ・あれ）の対象を即特定する', content: '文章中にある指示語が指す内容は、空欄の選択肢を絞る決定的な手がかりになります。指示語の指す内容をその直前の文から正確に特定し、論理の破綻がない選択肢を選びましょう。' },
    { title: '攻略の鉄則3：文末（筆者の結論）の呼応関係に注意する', content: '日本語の長文文法では、文末の表現（〜わけではない、〜のではないだろうか、〜にほかならない等）と、文中の表現（たしかに、決して、決して〜ない等）がセット（呼応）になります。文脈の最初で「たしかに〜」とあれば、文末には「しかし〜わけではない」などの逆接や部分否定が来ることを見抜くのがコツです。' }
  ],
  sectionsEn: [
    { title: 'What is Grammar in Coherence?', content: 'This is the final task in the JLPT N3, N2, and N1 Grammar section. You read a short text (approx. 500 characters, usually an essay or editorial) with 5 blanks (① to ⑤) and choose the most suitable grammatical patterns, conjunctions, or sentence endings for each blank.\nIt tests your ability to track logic and coherence across a whole passage.' },
    { title: 'Golden Rule 1: Understand the Logical Flow of Each Paragraph', content: 'Do not try to solve blanks by reading only the immediate sentence. Look at paragraph transitions (However, For instance, Therefore) to see if a paragraph supports, contrasts, or details the preceding main ideas.' },
    { title: 'Golden Rule 2: Immediately Identify Pronoun References', content: 'Demonstrative pronouns (kore, sore, are) hold crucial logical keys. Trace what they point to in the previous sentence to ensure your grammatical choice perfectly aligns with the referenced subject.' },
    { title: 'Golden Rule 3: Match Adverbs with Sentence Endings (Grammatical Concord)', content: 'Certain sentence endings always pair with specific preceding markers. For example, "tashikani..." (certainly...) often pairs with a concluding "... wake dewa nai" (but it doesn\'t mean that...). Spotting these cohesive pairs makes solving cloze questions highly reliable.' }
  ],
  faq: [
    { q: '長文を読むのが遅く、時間が足りなくなります', a: '文章の文法問題では、詳細な読解（言葉の深掘り）は不要です。論理展開（Yes/No、因果関係、対比）だけに焦点を絞り、スキャンするように速読する練習をしてください。' },
    { q: '接続詞の選択問題でよく間違えます', a: '「つまり（要約）」「しかし（対比）」「したがって（因果）」などの接続詞が持つ「矢印の方向」を整理しましょう。前後の文が同じ方向か、逆方向か、結果に向かっているかだけで判断できます。' }
  ],
  faqEn: [
    { q: 'I read too slowly and run out of time.', a: 'You do not need deep comprehension for coherence grammar tasks. Focus purely on logical flow (cause-and-effect, contrasts, conclusions) and scan quickly rather than analyzing minor vocab details.' },
    { q: 'I always fail at choosing the correct conjunction.', a: 'Map the "logical direction" of each conjunction: "tsumari" (summarizing -> same direction), "shikashi" (contrast -> opposite), "shitagatte" (result -> cause-to-effect). Analyze if the target sentences match or flip directions.' }
  ],
  passage: {
    ja: `近年、人工知能（AI）の進化は目覚ましい。翻訳や画像生成などのクリエイティブ分野においてさえ、AIは人間と同等、あるいは【 空欄 ① 】の成果を出せるようになりつつある。しかし、だからといって、人間のクリエイティビティが【 空欄 ② 】わけではない。AIが生成する作品は、過去の膨大なデータのパターン分析に基づいている【 空欄 ③ 】、真の『意味』や『身体的感覚』を伴った創造とは本質的に異なるからだ。我々人間がなすべきことは、AIの利便性を享受し【 空欄 ④ 】、AIの出力する結果に人間ならではの主観的解釈や感性を吹き込んでいくことである。機械と人間が互いの強みを補完し合う関係を築くこと【 空欄 ⑤ 】、新たな表現の地平が拓かれるのである。`,
    en: `In recent years, the evolution of Artificial Intelligence (AI) has been remarkable. Even in creative fields like translation or image generation, AI is becoming capable of producing results equivalent to, or 【 Blank ① 】 than, those of humans. However, this does not mean that human creativity has 【 Blank ② 】. AI-generated works are 【 Blank ③ 】 based on pattern analysis of vast past data, which is fundamentally different from true creation accompanied by "meaning" or "physical sensation." What we humans should do is, 【 Blank ④ 】 enjoying the convenience of AI, inject uniquely human subjective interpretation and sensitivity into the output of AI. It is 【 Blank ⑤ 】 establishing a complementary relationship where machines and humans support each other's strengths that new horizons of expression will open.`
  },
  demoQuestions: [
    {
      question: '【問題①】文章の中の【 空欄 ① 】に入る最も適切なものを選んでください。',
      choices: ['それ以下', 'それ以上', 'それなり', 'それほど'],
      answers: ['それ以上'],
      explanation: {
        ja: '「人間と同等（同じレベル）、あるいは〜」に続く比較表現として、進化の目覚ましさを強調する「それ以上（それよりも高いレベル）」が最も適しています。',
        en: 'To complete the comparison "equivalent to, or...", "それ以上" (more than that / superior) is the most natural fit to emphasize the rapid advancement of AI.'
      }
    },
    {
      question: '【問題②】文章の中の【 空欄 ② 】に入る最も適切なものを選んでください。',
      choices: ['不要になった', '向上した', '完全に失われた', '不要になったという'],
      answers: ['完全に失われた'],
      explanation: {
        ja: '文末の「〜わけではない（部分否定）」と呼応し、「人間のクリエイティビティが【完全に失われた】わけではない」とするのが、前後の「AIが進化しているが、人間の創造性もまだ独自のものがある」という対比文脈に合致します。',
        en: 'Connected with the ending "... wake dewa nai" (it does not mean that...), "完全に失われた" (completely lost) logically completes the sentence: "However, this does not mean that human creativity has been completely lost."'
      }
    },
    {
      question: '【問題③】文章の中の【 空欄 ③ 】に入る最も適切なものを選んでください。',
      choices: ['にすぎず', 'に反して', 'に先立って', 'に際して'],
      answers: ['にすぎず'],
      explanation: {
        ja: '「〜にすぎない（ただ〜であるだけだ、それ以上の意味はない）」という限定・軽視の文型を使用し、「パターン分析に基づいている【にすぎず】、本質的に異なるからだ」とするのが、AIの限界を指摘する文脈として完璧です。',
        en: 'Using the grammar pattern "~ni suginai" (nothing more than / merely), "にすぎず" (merely... and) connects perfectly: "...merely based on pattern analysis, which is fundamentally different..."'
      }
    },
    {
      question: '【問題④】文章の中の【 空欄 ④ 】に入る最も適切なものを選んでください。',
      choices: ['つつも', 'ながらも', 'とともに', 'かわりに'],
      answers: ['つつも'],
      explanation: {
        ja: '「〜つつ（も）」は、書き言葉で二つの動作や状態の矛盾・対比・並行を表します。「AIの利便性を享受し（受け入れ）つつも、主観的感性を吹き込んでいく」という、AIを使いながらも主体性を失わないという論理に合致します。',
        en: '"~tsutsu (mo)" is a formal written connective expressing simultaneous but contrasting or parallel actions. "While enjoying AI\'s convenience, [we should also] inject human interpretation" fits perfectly.'
      }
    },
    {
      question: '【問題⑤】文章の中の【 空欄 ⑤ 】に入る最も適切なものを選んでください。',
      choices: ['によって', 'にあって', 'にあたって', 'にこそ'],
      answers: ['にこそ'],
      explanation: {
        ja: '強調の助詞「こそ」を用いて、「関係を築くこと【にこそ】（まさにその行動にのみ）、新たな地平が拓かれる」とするのが、筆者の最も強い主張・結論の結びとして極めて自然で強力です。',
        en: 'Using the emphatic particle "koso" (precisely / indeed), "にこそ" (precisely in...) strongly reinforces the author\'s main conclusion: "It is precisely by establishing [this] relationship that new horizons will open."'
      }
    }
  ]
};

export default function JlptTextGrammarGuide() {
  const navigate = useNavigate();
  const location = useLocation();
  const isEn = location.pathname.endsWith('-en');

  useEffect(() => {
    document.title = isEn ? TEXT_GRAMMAR_GUIDE.titleEn : TEXT_GRAMMAR_GUIDE.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', isEn ? TEXT_GRAMMAR_GUIDE.descEn : TEXT_GRAMMAR_GUIDE.desc);
  }, [isEn]);

  const sectionStyle = { marginBottom: '45px' };
  const h2Style = { fontSize: '1.6rem', fontWeight: '800', marginBottom: '16px', color: TEXT_GRAMMAR_GUIDE.color, borderBottom: `3px solid ${TEXT_GRAMMAR_GUIDE.color}`, paddingBottom: '8px', display: 'inline-block' };
  const textStyle = { lineHeight: 1.8, fontSize: '1.05rem', color: 'var(--text-secondary)', whiteSpace: 'pre-line' };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)', fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif' }}>
      {/* Header */}
      <header style={{ padding: '16px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--card-border)', background: 'var(--card-bg)' }}>
        <div style={{ fontSize: '1.4rem', fontWeight: '900', cursor: 'pointer' }} onClick={() => navigate('/')}>🦅 Project Eagle</div>
        <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: `linear-gradient(135deg, ${TEXT_GRAMMAR_GUIDE.color}, #16a085)`, color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '20px', fontWeight: '800', cursor: 'pointer', boxShadow: `0 4px 14px ${TEXT_GRAMMAR_GUIDE.color}50` }}>
          {isEn ? 'Practice Free →' : '無料で練習する →'}
        </button>
      </header>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '50px 20px 80px' }}>
        {/* Breadcrumb & Lang Switcher */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', fontSize: '0.9rem', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>🏠 Home</span>
            <span>/</span>
            <span style={{ cursor: 'pointer' }} onClick={() => navigate(isEn ? '/guide/jlpt-en' : '/guide/jlpt')}>{isEn ? 'JLPT Guide' : 'JLPT総合ガイド'}</span>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{isEn ? 'Grammar in Coherence' : '文章の文法対策'}</span>
          </div>

          <button
            onClick={() => navigate(isEn ? '/guide/jlpt-text-grammar' : '/guide/jlpt-text-grammar-en')}
            style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer' }}
          >
            🌐 {isEn ? '日本語版を読む' : 'Read in English'}
          </button>
        </div>

        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '12px' }}>{TEXT_GRAMMAR_GUIDE.emoji}</div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '16px', lineHeight: 1.3, background: `linear-gradient(135deg, var(--text-primary), ${TEXT_GRAMMAR_GUIDE.color})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {isEn ? TEXT_GRAMMAR_GUIDE.titleEn : TEXT_GRAMMAR_GUIDE.title}
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '40px' }}>
            {isEn ? TEXT_GRAMMAR_GUIDE.descEn : TEXT_GRAMMAR_GUIDE.desc}
          </p>
        </motion.div>

        {/* Sections */}
        {(isEn ? TEXT_GRAMMAR_GUIDE.sectionsEn : TEXT_GRAMMAR_GUIDE.sections).map((sec, i) => (
          <motion.section key={i} style={sectionStyle} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>
            <h2 style={h2Style}>{sec.title}</h2>
            <div style={textStyle}>{sec.content}</div>
          </motion.section>
        ))}

        {/* Reading Passage Area */}
        <h2 style={h2Style}>{isEn ? '📖 Reading Passage' : '📖 読解文章'}</h2>
        <div style={{ background: 'var(--card-bg)', border: `1px dashed ${TEXT_GRAMMAR_GUIDE.color}`, borderRadius: '20px', padding: '30px', margin: '20px 0 45px', fontSize: '1.1rem', lineHeight: 1.9, color: 'var(--text-primary)', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
          {isEn ? TEXT_GRAMMAR_GUIDE.passage.en : TEXT_GRAMMAR_GUIDE.passage.ja}
        </div>

        {/* Interactive Demo Quiz */}
        <InteractiveDemoQuiz questions={TEXT_GRAMMAR_GUIDE.demoQuestions} uiLang={isEn ? 'en' : 'ja'} color={TEXT_GRAMMAR_GUIDE.color} />

        {/* Mid CTA */}
        <div style={{ background: `linear-gradient(135deg, ${TEXT_GRAMMAR_GUIDE.color}15, ${TEXT_GRAMMAR_GUIDE.color}05)`, border: `1px solid ${TEXT_GRAMMAR_GUIDE.color}30`, borderRadius: '20px', padding: '30px', textAlign: 'center', margin: '40px 0' }}>
          <p style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '16px' }}>
            {isEn ? '🦅 Master all JLPT Grammar in Coherence patterns!' : '🦅 文章の文法対策を極限までマスターしよう！'}
          </p>
          <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: `linear-gradient(135deg, ${TEXT_GRAMMAR_GUIDE.color}, #16a085)`, color: '#fff', border: 'none', padding: '15px 40px', borderRadius: '25px', fontWeight: '900', fontSize: '1.1rem', cursor: 'pointer' }}>
            {isEn ? 'Start Practice Now →' : '今すぐ練習を始める →'}
          </button>
        </div>

        {/* FAQ */}
        <section style={{ marginTop: '50px' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '24px' }}>❓ FAQ</h2>
          {(isEn ? TEXT_GRAMMAR_GUIDE.faqEn : TEXT_GRAMMAR_GUIDE.faq).map((item, i) => (
            <div key={i} style={{ marginBottom: '20px', background: 'var(--card-bg)', padding: '18px 22px', borderRadius: '14px', border: '1px solid var(--card-border)' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '800', marginBottom: '6px' }}>Q: {item.q}</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7 }}>A: {item.a}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
