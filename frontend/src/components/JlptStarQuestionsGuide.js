import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import InteractiveDemoQuiz from './InteractiveDemoQuiz';

const STAR_GUIDE = {
  title: 'JLPT 星マーク並び替え問題（文の組み立て）完全攻略ガイド',
  titleEn: 'JLPT Star Questions (Sentence Composition) Ultimate Guide',
  desc: 'JLPTで受験生を最も悩ませる「★星マークの並び替え問題（文の組み立て）」を解くための、論理的アルゴリズムと実践テクニックを徹底解説。',
  descEn: 'Master the infamous JLPT "Star (*) Sentence Scramble Questions." Learn step-by-step algorithms and grammar cues with free practice quizzes.',
  emoji: '⭐️',
  color: '#f1c40f',
  sections: [
    { title: '星マーク並び替え問題とは？', content: 'JLPT N3、N2、N1の「言語知識」セクションで出題される「文の組み立て」問題です。提示された4つの言葉を並び替えて正しい文を作り、★（星マーク）の位置に入る最も適切な選択肢を答えます。\n文章の主従関係、文型の接続ルール、助詞のペアリングを瞬時に見抜く高度な文法・論理力が求められます。' },
    { title: '攻略の鉄則1：文型の接続（前後関係）を固定する', content: '選択肢の中に、特定の文型（例：「〜からには」「〜に先立って」等）や、動詞の活用形がある場合、その前後に接続できる選択肢を真っ先に探し、小さな「パーツ」として固定します。\n例えば、選択肢に「買った」と「カメラ」があれば、名詞修飾として「買った ➔ カメラ」の順で繋がる可能性が非常に高いです。' },
    { title: '攻略の鉄則2：助詞（を・に・で・が）のペアを作る', content: '述語（動詞や形容詞）が要求する助詞のペアを探します。\n例えば、述語が「行く」であれば、「〜へ行く」「〜に行く」、手段なら「〜で行く」となります。選択肢の中の助詞と名詞のペアを特定することで、並び替えの選択肢が劇的に絞られます。' },
    { title: '攻略の鉄則3：文末（結論）から逆算する', content: '日本語は「結論が最後にくる」言語です。問題文の末尾（＿＿＿ ＿＿＿ ＿＿＿ ＿＿＿ 〇〇〇。）に繋がる選択肢は何かを考えます。文末が「思えない」であれば、その直前は「〜とは」や「〜などと」となる可能性が高く、結論から逆算して並べ替えることで正解率が跳ね上がります。' }
  ],
  sectionsEn: [
    { title: 'What are JLPT Star (*) Questions?', content: 'These are the "Sentence Composition" tasks in the JLPT N3, N2, and N1 exams. You are given a sentence with 4 blank spots and a star (*) on the third or second blank. Your goal is to rearrange the 4 choices to form a grammatically correct sentence and identify which word goes into the star (*) position.\nIt tests your understanding of clausal structures, particle matching, and logic.' },
    { title: 'Golden Rule 1: Anchor Grammar Patterns & Connections', content: 'Scan the choices for key grammar forms (e.g., "~ni sakadatte" or "~karaniwa") or conjugated verbs. Pair them immediately with their natural connections.\nFor example, if you see "katta" (bought) and "kamera" (camera), you can immediately anchor them as a modifier clause: "katta camera" (the camera I bought).' },
    { title: 'Golden Rule 2: Pair Particles with Appropriate Nouns & Verbs', content: 'Identify the transitive/intransitive nature of the verbs in the choices and match them with required particles.\nIf a choice has "o" (object marker) and another has "taberu" (to eat), pair them as "... o taberu" (to eat ...). This limits the number of possible permutations dramatically.' },
    { title: 'Golden Rule 3: Work Backward from the Sentence Ending', content: 'Japanese sentences always place the main verb/conclusion at the very end. Look at the word immediately following the blanks. If the ending is "omoenai" (cannot think that), the blank preceding it is highly likely to contain "~to wa" or "~nado to". Working backward is often the fastest path to the solution!' }
  ],
  faq: [
    { q: '並び替え問題で時間がかかりすぎてしまいます', a: 'すべての組み合わせを頭の中で試そう（総当たり）とするのが原因です。文型や助詞の「小さなパーツ」をまず作り、それをパズルのようにガッチャンコする手法を徹底してください。' },
    { q: 'N1の星マーク問題は難しすぎます', a: 'N1では複雑な「多重入れ子構造（修飾節の中にさらに修飾節がある）」や「敬語表現」が絡みます。主語「誰が」と述語「どうする」の最も大きな外枠を最初に見極めることがコツです。' }
  ],
  faqEn: [
    { q: 'I spend too much time on Star Questions.', a: 'This happens when you try to brute-force all possible combinations. Instead, focus on building "micro-blocks" (pairing nouns with particles or verbs) and snap those blocks together like Lego bricks.' },
    { q: 'N1 star questions feel impossible.', a: 'N1 questions feature multi-layered modifier clauses (clauses within clauses) and complex Keigo. First, identify the "big skeleton" (Who is doing what in the main clause) before organizing the sub-clauses.' }
  ],
  demoQuestions: [
    {
      question: '【N3レベル】（　）（　）（★）（　）に入る正しい選択肢を選んでください。\n\n昨日 ＿＿＿ ＿＿＿ ＿★＿ ＿＿＿ 公園へ行きました。\n\n選択肢：\n① デパート\n② で、\n③ 買った\n④ カメラ',
      choices: ['デパート', 'で、', '買った', 'カメラ'],
      answers: ['買った'],
      explanation: {
        ja: '正しい並び順は「① デパート ➔ ② で、 ➔ ③ 買った ➔ ④ カメラ」となります。\n文全体：昨日デパートで買ったカメラで公園へ行きました。（I went to the park with the camera I bought at the department store yesterday.）\n★印（3番目）に入るのは「③ 買った」です。',
        en: 'The correct order is "① デパート (department store) -> ② で、 (at) -> ③ 買った (bought) -> ④ カメラ (camera)".\nSentence: 昨日デパートで買ったカメラで公園へ行きました。 (I went to the park with the camera I bought at the department store yesterday.)\nThe word in the star (*) spot (3rd position) is "③ 買った".'
      }
    },
    {
      question: '【N2レベル】（　）（　）（★）（　）に入る正しい選択肢を選んでください。\n\n留学 ＿＿＿ ＿＿＿ ＿★＿ ＿＿＿ つもりです。\n\n選択肢：\n① に先立って\n② 日本語を\n③ する\n④ 猛勉強する',
      choices: ['に先立って', '日本語を', 'する', '猛勉強する'],
      answers: ['日本語を'],
      explanation: {
        ja: '正しい並び順は「③ する ➔ ① に先立って ➔ ② 日本語を ➔ ④ 猛勉強する」となります。\n文全体：留学するに先立って日本語を猛勉強するつもりです。（I intend to study Japanese intensely prior to studying abroad.）\n★印（3番目）に入るのは「② 日本語を」です。\n「〜に先立って」は動詞の辞書形（する）に接続します。',
        en: 'The correct order is "③ する (to do) -> ① に先立って (prior to) -> ② 日本語を (Japanese) -> ④ 猛勉強する (study intensely)".\nSentence: 留学するに先立って日本語を猛勉強するつもりです。 (I intend to study Japanese intensely prior to studying abroad.)\nThe word in the star (*) spot is "② 日本語を". Note that "~ni sakadatte" connects to the dictionary form of a verb ("suru").'
      }
    },
    {
      question: '【N2レベル】（　）（　）（★）（　）に入る正しい選択肢を選んでください。\n\nあきらめる ＿＿＿ ＿＿＿ ＿★＿ ＿＿＿ やり抜きます。\n\n選択肢：\n① やる\n② ことなく、\n③ 最後まで\n④ からには\n\n（ヒント：文脈に合わせて「あきらめる」と接続してください）',
      choices: ['やる', 'ことなく、', '最後まで', 'からには'],
      answers: ['からには'],
      explanation: {
        ja: '正しい並び順は「② ことなく、 ➔ ① やる ➔ ④ からには ➔ ③ 最後まで」となります。\n文全体：あきらめることなく、やるからには最後までやり抜きます。（Without giving up, since I am doing it, I will carry it through to the end.）\n★印（3番目）に入るのは「④ からには」です。\n「あきらめることなく」と「やるからには（〜する以上は当然）」の二つの文型が組み合わさっています。',
        en: 'The correct order is "② ことなく、 (without) -> ① やる (do) -> ④ からには (since/now that) -> ③ 最後まで (to the end)".\nSentence: あきらめることなく、やるからには最後までやり抜きます。 (Without giving up, since I am doing it, I will carry it through to the end.)\nThe word in the star (*) spot is "④ からには".'
      }
    },
    {
      question: '【N1レベル】（　）（　）（★）（　）に入る正しい選択肢を選んでください。\n\n彼 ＿＿＿ ＿＿＿ ＿★＿ ＿＿＿ 思えない。\n\n選択肢：\n① でさえ\n② 失敗する\n③ とは\n④ など\n\n（ヒント：結論の「思えない」に繋がる表現を逆算してください）',
      choices: ['でさえ', '失敗する', 'とは', 'など'],
      answers: ['など'],
      explanation: {
        ja: '正しい並び順は「① でさえ ➔ ② 失敗する ➔ ④ など ➔ ③ とは」となります。\n文全体：彼でさえ失敗するなどとは思えない。（I cannot imagine that even he would fail.）\n★印（3番目）に入るのは「④ など」です。\n「〜でさえ（極端な例示）」＋「〜などとは（〜などという驚き・否定の強調）」が結びついています。',
        en: 'The correct order is "① でさえ (even) -> ② 失敗する (fail) -> ④ など (such as) -> ③ とは (particle of emphasis/quotes)".\nSentence: 彼でさえ失敗するなどとは思えない。 (I cannot imagine that even he would fail.)\nThe word in the star (*) spot is "④ など".'
      }
    },
    {
      question: '【N1最難関】（　）（　）（★）（　）に入る正しい選択肢を選んでください。\n\n社長に一任された ＿＿＿ ＿＿＿ ＿★＿ ＿＿＿ ありません。\n\n選択肢：\n① プロジェクトに、\n② 意見を\n③ 挟む\n④ 余地は',
      choices: ['プロジェクトに、', '意見を', '挟む', '余地は'],
      answers: ['挟む'],
      explanation: {
        ja: '正しい並び順は「① プロジェクトに、 ➔ My (文脈上、私の) ➔ ② 意見を ➔ ③ 挟む ➔ ④ 余地は」となります。\n文全体：社長に一任されたプロジェクトに、私の意見を挟む余地はありません。（There is no room for me to interject my opinion into the project entrusted entirely to the president.）\n★印（3番目）に入るのは「③ 挟む」です。\n「〜余地はない（〜する余り・可能性がない）」という高度な慣用表現がベースになっています。',
        en: 'The correct order is "① プロジェクトに、 (in the project) -> [Watashi no] -> ② 意見を (opinion) -> ③ 挟む (to interject) -> ④ 余地は (room/space)".\nSentence: 社長に一任されたプロジェクトに、[私の]意見を挟む余地はありません。 (There is no room for me to interject my opinion into the project entrusted entirely to the president.)\nThe word in the star (*) spot is "③ 挟む".'
      }
    }
  ]
};

export default function JlptStarQuestionsGuide() {
  const navigate = useNavigate();
  const location = useLocation();
  const isEn = location.pathname.endsWith('-en');

  useEffect(() => {
    document.title = isEn ? STAR_GUIDE.titleEn : STAR_GUIDE.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', isEn ? STAR_GUIDE.descEn : STAR_GUIDE.desc);
  }, [isEn]);

  const sectionStyle = { marginBottom: '45px' };
  const h2Style = { fontSize: '1.6rem', fontWeight: '800', marginBottom: '16px', color: STAR_GUIDE.color, borderBottom: `3px solid ${STAR_GUIDE.color}`, paddingBottom: '8px', display: 'inline-block' };
  const textStyle = { lineHeight: 1.8, fontSize: '1.05rem', color: 'var(--text-secondary)', whiteSpace: 'pre-line' };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)', fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif' }}>
      {/* Header */}
      <header style={{ padding: '16px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--card-border)', background: 'var(--card-bg)' }}>
        <div style={{ fontSize: '1.4rem', fontWeight: '900', cursor: 'pointer' }} onClick={() => navigate('/')}>🦅 Project Eagle</div>
        <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: `linear-gradient(135deg, ${STAR_GUIDE.color}, #f39c12)`, color: '#111', border: 'none', padding: '10px 24px', borderRadius: '20px', fontWeight: '900', cursor: 'pointer', boxShadow: `0 4px 14px ${STAR_GUIDE.color}50` }}>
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
            <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{isEn ? 'Star Questions' : '並び替え対策'}</span>
          </div>

          <button
            onClick={() => navigate(isEn ? '/guide/jlpt-star-questions' : '/guide/jlpt-star-questions-en')}
            style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', color: 'var(--text-primary)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer' }}
          >
            🌐 {isEn ? '日本語版を読む' : 'Read in English'}
          </button>
        </div>

        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '12px' }}>{STAR_GUIDE.emoji}</div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '16px', lineHeight: 1.3, background: `linear-gradient(135deg, var(--text-primary), ${STAR_GUIDE.color})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {isEn ? STAR_GUIDE.titleEn : STAR_GUIDE.title}
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '40px' }}>
            {isEn ? STAR_GUIDE.descEn : STAR_GUIDE.desc}
          </p>
        </motion.div>

        {/* Sections */}
        {(isEn ? STAR_GUIDE.sectionsEn : STAR_GUIDE.sections).map((sec, i) => (
          <motion.section key={i} style={sectionStyle} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>
            <h2 style={h2Style}>{sec.title}</h2>
            <div style={textStyle}>{sec.content}</div>
          </motion.section>
        ))}

        {/* Interactive Demo Quiz */}
        <InteractiveDemoQuiz questions={STAR_GUIDE.demoQuestions} uiLang={isEn ? 'en' : 'ja'} color={STAR_GUIDE.color} />

        {/* Mid CTA */}
        <div style={{ background: `linear-gradient(135deg, ${STAR_GUIDE.color}15, ${STAR_GUIDE.color}05)`, border: `1px solid ${STAR_GUIDE.color}30`, borderRadius: '20px', padding: '30px', textAlign: 'center', margin: '40px 0' }}>
          <p style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '16px' }}>
            {isEn ? '🦅 Want to practice 500+ Star Questions?' : '🦅 並び替え問題を500問以上練習しよう！'}
          </p>
          <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: `linear-gradient(135deg, ${STAR_GUIDE.color}, #f39c12)`, color: '#111', border: 'none', padding: '15px 40px', borderRadius: '25px', fontWeight: '900', fontSize: '1.1rem', cursor: 'pointer' }}>
            {isEn ? 'Start Practice Now →' : '今すぐ練習を始める →'}
          </button>
        </div>

        {/* FAQ */}
        <section style={{ marginTop: '50px' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '24px' }}>❓ FAQ</h2>
          {(isEn ? STAR_GUIDE.faqEn : STAR_GUIDE.faq).map((item, i) => (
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
