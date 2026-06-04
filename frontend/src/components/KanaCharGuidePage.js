import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import InteractiveDemoQuiz from './InteractiveDemoQuiz';

const PAGES = {
  'kana-hiragana': {
    title: 'ひらがな完全攻略ガイド — 基礎46文字と無料クイズ',
    titleEn: 'Learn Hiragana — Complete Beginner Guide with Quizzes',
    desc: '日本語の基礎である「ひらがな46字」を、効果的な記憶術（mnemonics）とAI間隔反復学習で完璧にマスター。',
    descEn: 'Master the 46 basic Japanese Hiragana characters with visual mnemonics, stroke orders, and free practice quizzes.',
    emoji: '🅰️',
    color: '#1abc9c',
    sections: [
      { title: 'ひらがなとは？', content: 'ひらがなは日本語の基本的な文字体系で、全46文字から構成されます。主に日本固有の言葉（和語）や、助詞・動詞の活用語尾といった文法的要素の表記に使われます。日本語を学び始める方の「第一歩」となる極めて重要な文字です。' },
      { title: '1. 五十音図（ひらがなの基本構造）', content: 'ひらがなは「あ・い・う・え・お」の5つの母音と、K、S、T、N、H、M、Y、R、Wなどの子音の組み合わせで構成されています。この50音を正しく発音・認識できるようになることが、すべての日本語学習の基礎となります。' },
      { title: '2. 濁音・半濁音・拗音のルール', content: '基本の46文字に加え、点々（゛）をつける「濁音」（か→が）、丸（°）をつける「半濁音」（は→ぱ）、小さい「ゃ・ゅ・ょ」を組み合わせる「拗音」（き＋ゃ＝きゃ）があります。これらにより、より豊かな日本語の発音が表記されます。' },
      { title: '3. 記憶を定着させるコツ', content: '文字をただ何度も書いて覚えるのではなく、文字の形から特定のイメージを連想する「記憶術（Mnemonic）」を活用するのが世界的なベストプラクティスです。Project Eagleではすべての文字に覚えやすいイラストと語呂合わせが用意されています。' }
    ],
    sectionsEn: [
      { title: 'What is Hiragana?', content: 'Hiragana is the foundation of the Japanese writing system, consisting of 46 basic characters. It is used for native Japanese words, grammatical particles, and verb endings. Learning Hiragana is the essential first step for all Japanese language students.' },
      { title: '1. The Gojuon Chart (Basic Structure)', content: 'Hiragana is organized by 5 vowels (A, I, U, E, O) combined with consonants (K, S, T, N, H, M, Y, R, W). Confidently reading and writing this grid forms the absolute basis of speaking and understanding Japanese.' },
      { title: '2. Dakuten, Handakuten, and Yōon', content: 'Beyond the basic 46 characters, you will learn to add double dots (゛) for "Dakuten" sounds (ka → ga), a small circle (°) for "Handakuten" sounds (ha → pa), and combine small "ya, yu, yo" for "Yōon" blend sounds (ki + ya = kya).' },
      { title: '3. Memorization Secrets (Mnemonics)', content: 'Instead of brute-force repetition, the most effective modern way to learn characters is using "Visual Mnemonics" (connecting the shape of a character to a familiar object or sound). Project Eagle offers beautiful mnemonics and native-audio playback for all 46 characters.' }
    ],
    faq: [
      { q: 'ひらがなを覚えるのに何日くらいかかりますか？', a: 'Project Eagleのアプリを使えば、1日10分の学習で約2週間で全ての文字を読み書きできるようになります。' },
      { q: 'ローマ字から始めた方が良いですか？', a: 'ローマ字は最初の数日間の発音確認には便利ですが、ローマ字に頼りすぎると日本語本来の読みの習得が遅れます。できる限り初日からひらがなを直接覚えることをお勧めします。' }
    ],
    faqEn: [
      { q: 'How long does it take to learn Hiragana?', a: 'With Project Eagle\'s spaced-repetition system and visual mnemonics, most complete beginners master all 46 characters in about 2 weeks with just 10 minutes of daily practice.' },
      { q: 'Is it better to study via Romaji first?', a: 'Romaji (English letters representing Japanese sounds) is useful for the first few days, but relying on it too long slows down your native reading speed. Try to transition to pure Hiragana as early as possible.' }
    ],
    demoQuestions: [
      { question: 'この文字の「読み方（ローマ字）」は何ですか？【 あ 】', choices: ['a', 'i', 'u', 'e'], answers: ['a'], explanation: { ja: '「あ」の読み方はローマ字で「a」です。ひらがなの最初の文字です。', en: '"あ" represents the vowel sound "a" (as in "ah"). It is the first character in Hiragana.' } },
      { question: 'この文字の「読み方（ローマ字）」は何ですか？【 す 】', choices: ['sa', 'shi', 'su', 'se'], answers: ['su'], explanation: { ja: '「す」の読み方は「su」です。', en: '"す" represents the syllable "su" (as in "sue").' } },
      { question: '「いぬ（犬）」をローマ字で書くとどれですか？', choices: ['inu', 'neko', 'tori', 'uma'], answers: ['inu'], explanation: { ja: '「い(i)」と「ぬ(nu)」で「inu」になります。', en: '"い" is "i" and "ぬ" is "nu", combining to spell "inu" (dog).' } },
      { question: '「ありがとう」の最初の文字は何ですか？', choices: ['あ', 'い', 'う', 'え'], answers: ['あ'], explanation: { ja: '「ありがとう」は「あ」から始まります。', en: '"Arigatou" (Thank you) begins with the character "あ" (a).' } },
      { question: '「すし」の正しいひらがな表記はどれですか？', choices: ['さし', 'すし', 'そし', 'せし'], answers: ['すし'], explanation: { ja: '「す(su)」と「し(shi)」で「すし」になります。', en: '"す" (su) and "し" (shi) combine to write the word "sushi".' } }
    ],
    course: 'kana', category: 'hiragana'
  },
  'kana-katakana': {
    title: 'カタカナ完全攻略ガイド — 外来語の表記と無料クイズ',
    titleEn: 'Learn Katakana — Foreign Loanwords & Pronunciation Guide',
    desc: '外来語や擬音語の表記に欠かせない「カタカナ46文字」。ひらがなとの対比で覚える効率的メソッドと5問のクイズ。',
    descEn: 'Master Katakana (the angular 46 Japanese characters used for foreign loanwords like TV and Coffee) with free interactive quizzes.',
    emoji: '🅱️',
    color: '#e67e22',
    sections: [
      { title: 'カタカナとは？', content: 'カタカナは、ひらがなと対になる46文字の文字体系です。発音はひらがなと完全に同じですが、主に「外来語（英語など外国から入ってきた言葉）」「外国の固有名詞」「擬音語・擬態語」「強調したい言葉」の表記に使われます。' },
      { title: '1. 外来語（カタカナ英語）の魔法', content: 'カタカナの最大のメリットは、すでに知っている英語の単語がたくさん登場することです。「テレビ (TV)」「コーヒー (coffee)」「コンピューター (computer)」など、文字さえ読めれば、すでに数千単語のボキャブラリーを持っていることになります。' },
      { title: '2. 間違えやすいカタカナたち', content: 'カタカナには形が非常によく似ている文字があります。特に「シ（shi）とツ（tsu）」、「ソ（so）とン（n）」は世界中の学習者の頭を悩ませます。Project Eagleでは、書き順（払う方向）に注目してこれらを確実に見分けるコツを解説します。' },
      { title: '3. カタカナ長音のルール', content: 'カタカナでは、音を伸ばす「長音記号（ー）」が頻出します。「スーパー (super)」「タクシー (taxi)」のように、この横棒の有無で単語の意味や発音が大きく変わるため、注意深く聞き取り・読み取りを行いましょう。' }
    ],
    sectionsEn: [
      { title: 'What is Katakana?', content: 'Katakana consists of 46 characters matching the exact same sounds as Hiragana. It is used primarily for foreign loanwords (gairaigo), non-Japanese names, sound effects (onomatopoeia), and technical terms.' },
      { title: '1. The Power of Loanwords', content: 'The biggest advantage of Katakana is that you already know hundreds of the words! Words like "Terebi" (TV), "Koohii" (coffee), and "Konpyuutaa" (computer) are modified English. Once you can read Katakana, your vocabulary instantly boosts.' },
      { title: '2. Tricky Lookalike Characters', content: 'Katakana has notoriously similar characters. In particular, "シ (shi) vs ツ (tsu)" and "ソ (so) vs ン (n)" confuse beginners. Project Eagle teaches you to distinguish them clearly by looking at the angle of their strokes.' },
      { title: '3. The Long Vowel Mark (ー)', content: 'Unlike Hiragana, Katakana uses a simple horizontal dash "ー" to represent a stretched vowel sound (e.g. "suupaa" for supermarket, "takushii" for taxi). Getting the length of these sounds correct is crucial for proper pronunciation.' }
    ],
    faq: [
      { q: 'ひらがなとカタカナ、どちらを優先すべき？', a: '必ずひらがなを先に覚えてください。ひらがなは文法の骨格を成すため、ひらがなを習得した後にカタカナに進む方が、結果的に学習スピードが3倍以上速くなります。' },
      { q: '「シ」と「ツ」の簡単な見分け方は？', a: '「シ」は下から上に向かって筆を払い、「ツ」は上から下に向かって縦に払います。Project Eagleのアニメーション筆順動画を見るのが最も分かりやすい解決法です。' }
    ],
    faqEn: [
      { q: 'Should I learn Hiragana or Katakana first?', a: 'Always master Hiragana first. Hiragana is used for all basic Japanese grammar and textbook sentences. Katakana should be learned immediately after, making the process much easier.' },
      { q: 'How do I tell "シ (shi)" and "ツ (tsu)" apart easily?', a: 'Notice the stroke direction. "シ" is written starting from the bottom-left sweeping up, while "ツ" starts from the top sweeping down. Project Eagle\'s stroke order animations make this instantly clear.' }
    ],
    demoQuestions: [
      { question: 'この文字の「読み方（ローマ字）」は何ですか？【 カ 】', choices: ['ka', 'ki', 'ku', 'ke'], answers: ['ka'], explanation: { ja: '「カ」の読み方はローマ字で「ka」です。ひらがなの「か」と形がよく似ています。', en: '"カ" represents the syllable "ka" (same sound as the Hiragana "か").' } },
      { question: 'この文字の「読み方（ローマ字）」は何ですか？【 サ 】', choices: ['sa', 'shi', 'su', 'se'], answers: ['sa'], explanation: { ja: '「サ」の読み方は「sa」です。', en: '"サ" represents the syllable "sa".' } },
      { question: '「テレビ (TV)」の正しいローマ字表記はどれですか？', choices: ['terebi', 'koohii', 'resutoran', 'kamera'], answers: ['terebi'], explanation: { ja: '「テ(te)」「レ(re)」「ビ(bi)」で「terebi」になります。', en: '"テ" is "te", "レ" is "re", and "ビ" is "bi", spelling "terebi" (television).' } },
      { question: '「カメラ (Camera)」の最初の文字は何ですか？', choices: ['カ', 'キ', 'ク', 'ケ'], answers: ['カ'], explanation: { ja: '「カメラ」は「カ」から始まります。', en: '"Kamera" (camera) begins with the character "カ" (ka).' } },
      { question: '「コーヒー (Coffee)」の正しい長音（ー）の位置はどれですか？', choices: ['コーヒー', 'コヒ', 'コヒッ', 'コオヒイ'], answers: ['コーヒー'], explanation: { ja: '「コ」の後に長音、「ヒ」の後に長音で「コーヒー」と表記します。', en: 'In Katakana, we stretch "ko" and "hi" using dashes, writing it as "コーヒー".' } }
    ],
    course: 'kana', category: 'katakana'
  }
};

// JSON-LD structured data for SEO
function StructuredData({ page, path }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": page.title,
    "description": page.desc,
    "author": { "@type": "Organization", "name": "Project Eagle" },
    "publisher": { "@type": "Organization", "name": "Project Eagle", "logo": { "@type": "ImageObject", "url": "https://soya-eagle-online.com/logo512.png" }},
    "url": `https://soya-eagle-online.com/guide/${path}`,
    "datePublished": new Date().toISOString().split('T')[0],
    "mainEntityOfPage": { "@type": "WebPage", "@id": `https://soya-eagle-online.com/guide/${path}` }
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

function CourseStructuredData({ page }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": page.title,
    "description": page.desc,
    "provider": {
      "@type": "Organization",
      "name": "Project Eagle",
      "sameAs": "https://soya-eagle-online.com"
    }
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

function FAQStructuredData({ faq }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faq.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a }
    }))
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function KanaCharGuidePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const slug = location.pathname.replace('/guide/', '');
  const isEn = slug.endsWith('-en');
  const pageKey = isEn ? slug.replace('-en', '') : slug;
  const page = PAGES[pageKey];

  useEffect(() => {
    if (page) {
      document.title = isEn ? page.titleEn : page.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', isEn ? page.descEn : page.desc);
    }
  }, [page, isEn]);

  if (!page) return <div style={{ padding: '60px', textAlign: 'center' }}>Page not found</div>;

  const sectionStyle = { marginBottom: '45px' };
  const h2Style = { fontSize: '1.6rem', fontWeight: '800', marginBottom: '16px', color: page.color, borderBottom: `3px solid ${page.color}`, paddingBottom: '8px', display: 'inline-block' };
  const textStyle = { lineHeight: 1.8, fontSize: '1.05rem', color: 'var(--text-secondary)', whiteSpace: 'pre-line' };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)', fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif' }}>
      <StructuredData page={page} path={slug} />
      <CourseStructuredData page={page} />
      <FAQStructuredData faq={isEn && page.faqEn ? page.faqEn : page.faq} />

      {/* Header */}
      <header style={{ padding: '16px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--card-border)', background: 'var(--card-bg)' }}>
        <div style={{ fontSize: '1.4rem', fontWeight: '900', cursor: 'pointer' }} onClick={() => navigate('/')}>🦅 Project Eagle</div>
        <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: `linear-gradient(135deg, ${page.color}, ${page.color}cc)`, color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '20px', fontWeight: '800', cursor: 'pointer', boxShadow: `0 4px 14px ${page.color}50` }}>
          {isEn ? 'Practice Free →' : '無料で練習する →'}
        </button>
      </header>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '50px 20px 80px' }}>
        {/* Breadcrumb & Lang Switcher Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '30px',
          fontSize: '0.9rem',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
            <span style={{ cursor: 'pointer', transition: 'color 0.2s' }} onClick={() => navigate('/')} onMouseOver={e => e.target.style.color = page.color} onMouseOut={e => e.target.style.color = ''}>🏠 Home</span>
            <span>/</span>
            <span style={{ cursor: 'pointer', transition: 'color 0.2s' }} onClick={() => navigate(isEn ? '/guide/kana-en' : '/guide/kana')} onMouseOver={e => e.target.style.color = page.color} onMouseOut={e => e.target.style.color = ''}>
              {isEn ? 'Kana Guide' : 'かな総合ガイド'}
            </span>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>
              {isEn ? (page.titleEn.split('—')[0] || page.titleEn).trim() : (page.title.split('—')[0] || page.title).trim()}
            </span>
          </div>

          {/* Lang Switcher Button */}
          <button
            onClick={() => {
              const newPath = isEn ? location.pathname.slice(0, -3) : `${location.pathname}-en`;
              navigate(newPath);
            }}
            style={{
              background: 'var(--card-bg)',
              border: `1px solid var(--card-border)`,
              color: 'var(--text-primary)',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '0.85rem',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              transition: 'all 0.2s'
            }}
            className="btn-scale"
          >
            🌐 {isEn ? '日本語版を読む' : 'Read in English'}
          </button>
        </div>

        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '12px' }}>{page.emoji}</div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '16px', lineHeight: 1.3, background: `linear-gradient(135deg, var(--text-primary), ${page.color})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {isEn ? page.titleEn : page.title}
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '40px' }}>
            {isEn ? page.descEn : page.desc}
          </p>
        </motion.div>

        {/* Sections */}
        {(isEn && page.sectionsEn ? page.sectionsEn : page.sections).map((sec, i) => (
          <motion.section key={i} style={sectionStyle} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>
            <h2 style={h2Style}>{sec.title}</h2>
            <div style={textStyle}>{sec.content}</div>
          </motion.section>
        ))}

        {/* Interactive Demo Quiz */}
        {page.demoQuestions && (
          <InteractiveDemoQuiz questions={page.demoQuestions} uiLang={isEn ? 'en' : 'ja'} color={page.color} />
        )}

        {/* CTA mid-page */}
        <div style={{ background: `linear-gradient(135deg, ${page.color}15, ${page.color}08)`, border: `1px solid ${page.color}30`, borderRadius: '20px', padding: '30px', textAlign: 'center', margin: '40px 0' }}>
          <p style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '16px' }}>
            {isEn ? '🦅 Ready for more practice?' : '🦅 本格的な練習を始めよう！'}
          </p>
          <p style={{ color: 'var(--text-muted)', marginBottom: '20px', fontSize: '0.95rem' }}>
            {isEn ? 'Project Eagle offers 10,000+ free, gamified questions with AI feedback.' : 'Project Eagleなら、1万問以上の問題をゲーム感覚で楽しく学べます。AI解説付き。'}
          </p>
          <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: `linear-gradient(135deg, ${page.color}, ${page.color}cc)`, color: '#fff', border: 'none', padding: '15px 40px', borderRadius: '25px', fontWeight: '900', fontSize: '1.1rem', cursor: 'pointer', boxShadow: `0 8px 24px ${page.color}40` }}>
            {isEn ? 'Start Free Practice →' : '無料で練習を始める →'}
          </button>
        </div>

        {/* FAQ */}
        <section style={{ marginTop: '50px' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '24px' }}>{isEn ? '❓ FAQ' : '❓ よくある質問'}</h2>
          {(isEn && page.faqEn ? page.faqEn : page.faq).map((item, i) => (
            <div key={i} style={{ marginBottom: '20px', background: 'var(--card-bg)', padding: '18px 22px', borderRadius: '14px', border: '1px solid var(--card-border)' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '800', marginBottom: '6px' }}>Q: {item.q}</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1rem' }}>A: {item.a}</p>
            </div>
          ))}
        </section>

        {/* Bottom CTA */}
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: 'linear-gradient(135deg, var(--primary), #00A6DF)', color: '#fff', border: 'none', padding: '16px 40px', fontSize: '1.15rem', borderRadius: '28px', fontWeight: '900', cursor: 'pointer', boxShadow: '0 8px 25px rgba(0,118,255,0.5)' }}>
            🦅 {isEn ? 'Start Learning for Free' : '今すぐ無料で学習を始める'}
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ padding: '30px 20px', textAlign: 'center', borderTop: '1px solid var(--card-border)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
        © {new Date().getFullYear()} Project Eagle. All rights reserved.
      </footer>
    </div>
  );
}
