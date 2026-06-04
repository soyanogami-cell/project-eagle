import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import InteractiveDemoQuiz from './InteractiveDemoQuiz';

const PAGES = {
  'jlpt-n4-grammar': {
    title: 'JLPT N4 文法完全ガイド — 必須の文型・表現まとめ',
    titleEn: 'JLPT N4 Grammar Guide — Essential Patterns & Expressions',
    desc: 'N4で出題される基本文法パターンを網羅。受身・使役・使役受身、条件形（と・ば・たら・なら）など、例文付きで徹底解説。',
    descEn: 'Master essential N4 grammar patterns including passive, causative, and conditionals (to, ba, tara, nara) with clear examples.',
    emoji: '📖',
    color: '#3498db',
    sections: [
      { title: '条件形（と・ば・たら・なら）', content: '「もし〜なら」という条件を表す表現は4種類あります。\n• と: 必然的な結果（春になると、花が咲く）\n• ば: 仮定条件（安ければ、買います）\n• たら: 発見や確定条件（日本に着いたら、電話します）\n• なら: 相手の文脈を受けたアドバイス（東京へ行くなら、新幹線が便利です）' },
      { title: '受身形（〜れる・〜られる）', content: '被害や事実を客観的に述べる時に使います。\n• グループ1: 書く→書かれる\n• グループ2: 食べる→食べられる\n• 例文: 私は先生に褒められました。（肯定的な受身）\n• 例文: 私は弟にケーキを食べられました。（被害の受身）' },
      { title: '使役形（〜せる・〜させる）', content: '他人に何かを「させる」表現です。\n• グループ1: 行く→行かせる\n• グループ2: 食べる→食べさせる\n• 例文: 母は子どもに野菜を食べさせます。' },
      { title: '使役受身（〜される・〜させられる）', content: '「やりたくないのに、無理やり〜させられた」というニュアンスです。\n• 例文: 私は母に野菜を食べさせられました。\n• 例文: 部長に歌を歌わされました。' },
      { title: 'やりもらい表現', content: '「あげる」「もらう」「くれる」の表現。\n• てあげる: 自分が他人に何かをしてあげる\n• てもらう: 他人が自分に何かをしてくれる（自分が主語）\n• てくれる: 他人が自分に何かをしてくれる（他人が主語）' },
    ],
    sectionsEn: [
      { title: 'Conditionals (to, ba, tara, nara)', content: 'There are four ways to say "if" in Japanese:\n• to: Inevitable consequence (When spring comes, flowers bloom)\n• ba: Hypothetical condition (If it is cheap, I will buy it)\n• tara: Discovery or confirmed condition (When I arrive in Japan, I will call you)\n• nara: Contextual advice (If you are going to Tokyo, the Shinkansen is convenient)' },
      { title: 'Passive Form (〜reru / 〜rareru)', content: 'Used to state facts objectively or express victimhood.\n• Group 1: kaku → kakareru\n• Group 2: taberu → taberareru\n• Example: I was praised by the teacher. (Positive passive)\n• Example: My cake was eaten by my younger brother. (Adversity passive)' },
      { title: 'Causative Form (〜seru / 〜saseru)', content: 'Used to express "making" or "letting" someone do something.\n• Group 1: iku → ikaseru\n• Group 2: taberu → taberaseru\n• Example: The mother makes her child eat vegetables.' },
      { title: 'Causative-Passive Form', content: 'Expresses the nuance of "being forced to do something against one\'s will."\n• Example: I was forced to eat vegetables by my mother.\n• Example: I was made to sing by the department manager.' },
      { title: 'Giving and Receiving', content: 'Expressions for giving and receiving favors.\n• te-ageru: I do something for someone else\n• te-morau: Someone does something for me (I am the subject)\n• te-kureru: Someone does something for me (They are the subject)' },
    ],
    faq: [
      { q: '「たら」と「ば」の違いは？', a: '「たら」は日常会話で広く使え、「〜したあとで」という意味も持ちます。「ば」はより論理的な条件に使われます。' },
      { q: '使役と受身が混乱します', a: '主語が「誰なのか」を常に意識しましょう。「私が（無理やり）〜させられた」場合は使役受身です。' },
    ],
    faqEn: [
      { q: 'What is the difference between "tara" and "ba"?', a: '"Tara" is widely used in daily conversation and also means "after doing". "Ba" is used for more logical conditions.' },
      { q: 'I often confuse Causative and Passive. How can I remember?', a: 'Always be conscious of "who" the subject is. If the sentence is "I was forced to do ~," it is causative-passive.' },
    ],
    demoQuestions: [
      { question: 'この ケーキは、妹(いもうと)に ＿＿＿＿＿。', choices: ['食べさせた', '食べられた', '食べさせたられた', '食べてあげた'], answers: ['食べられた'], explanation: { ja: '妹にケーキを食べられた（被害の受身）が正解です。', en: 'My cake was eaten by my sister (passive of adversity).' } },
      { question: '安く＿＿＿＿＿, 買います。', choices: ['たら', 'と', 'なら', 'ければ'], answers: ['ければ'], explanation: { ja: 'い形容詞の条件形「安ければ（安＋ければ）」が正解です。', en: '"Yasukereba" is the conditional form of an i-adjective.' } },
      { question: '先生は 学生を 走ら＿＿＿＿＿。', choices: ['られた', 'せた', 'された', 'れた'], answers: ['せた'], explanation: { ja: '先生が学生に指示を出した（使役）ので「走らせた」になります。', en: 'The teacher made the students run (causative).' } },
      { question: '日本語が もっと 上手に ＿＿＿＿＿ たいです。', choices: ['なり', 'なれ', 'なる', 'なって'], answers: ['なり'], explanation: { ja: '「〜たい（希望）」は動詞のます形（連用形）に接続するため、「なり」が正解です。', en: '"~tai" (desire) attaches to the verb stem, so "nari" (stem of naru) is correct.' } },
      { question: '駅の 前に 新しい スーパーが ＿＿＿＿＿ そうです。', choices: ['できる', 'でき', 'できて', 'できだ'], answers: ['できる'], explanation: { ja: '「（辞書形）＋そうです（伝聞：〜と聞いた）」が正解です。ます形に接続すると「〜しそうだ（様態）」になります。', en: '"Dictionary form + sou desu" expresses hearsay (I heard that...). Connecting to the stem expresses appearance (looks like...).' } },
      { question: '子供の時、私は母に毎日ピアノを ＿＿＿＿＿。', choices: ['練習させられました', '練習しました', '練習されました', '練習してあげました'], answers: ['練習させられました'], explanation: { ja: '母によって無理やりピアノを練習させられた（使役受身：forced to do）という被害の文脈になるため、「練習させられました」が正解です。', en: 'The causative-passive form "renshuu saseraremashita" is used when one is forced to do something against their will by someone else (in this case, by the mother).' } },
      { question: 'すみません、気分が悪いですから、今日は早く ＿＿＿＿＿ ください。', choices: ['帰らせて', '帰って', '帰られて', '帰らされて'], answers: ['帰らせて'], explanation: { ja: '自分が「帰る」という行為に対する相手からの許可（〜させてください：Please let me ~）を求めるため、使役動詞のて形を用いた「帰らせて」が正解です。', en: '"Causative + te kudasai" (kaurasetekudasai) is the standard Japanese request pattern to ask for permission to let oneself do an action.' } },
      { question: 'となりの席の人にタバコを ＿＿＿＿＿、服が臭くなりました。', choices: ['吸われて', '吸わせて', '吸って', '吸わされて'], answers: ['吸われて'], explanation: { ja: '誰かに自分の隣でタバコを吸われたせいで、嫌な目（服が臭くなるという被害の受身）にあったことを表すため、受身のて形「吸われて」が正解です。', en: '"Suwarete" is the passive form of "suu" (to smoke). This is an indirect passive sentence (adversity passive) showing the speaker was negatively affected by the action.' } }
    ],
    course: 'jlpt_n4', category: 'grammar',
  },
  'jlpt-n4-keigo': {
    title: 'JLPT N4 敬語（尊敬語・謙譲語）マスターガイド',
    titleEn: 'JLPT N4 Keigo (Honorifics) Master Guide',
    desc: '日本社会で必須の敬語（尊敬語・謙譲語・丁寧語）をわかりやすく整理。N4でよく出る動詞の特別な敬語変換表付き。',
    descEn: 'Clear explanation of Japanese Keigo (Honorific, Humble, Polite) for N4. Includes a transformation table for common verbs.',
    emoji: '👔',
    color: '#9b59b6',
    sections: [
      { title: '敬語の3つの種類', content: '1. 丁寧語（です・ます）: 最も基本的な丁寧な言い方\n2. 尊敬語（そんけいご）: 目上の人の動作を高める\n3. 謙譲語（けんじょうご）: 自分の動作をへりくだる（下げる）ことで、相手を高める' },
      { title: '特別な尊敬語（目上の人の動作）', content: '特定の動詞は形が完全に変わります。\n• 行く/来る/いる → いらっしゃる\n• 食べる/飲む → 召し上がる（めしあがる）\n• 言う → おっしゃる\n• 知っている → ご存知だ（ごぞんじだ）\n• 見る → ご覧になる（ごらんになる）' },
      { title: '特別な謙譲語（自分の動作）', content: '自分がへりくだる時に使います。\n• 行く/来る → 参る（まいる）、伺う（うかがう）\n• いる → おる\n• 食べる/飲む/もらう → いただく\n• 言う → 申す（もうす）\n• 見る → 拝見する（はいけんする）' },
      { title: 'お/ご 〜 になる・する', content: '特別な形がない動詞の作り方。\n• 尊敬語: お＋動詞（ます形）＋になる（例: お読みになる）\n• 謙譲語: お＋動詞（ます形）＋する（例: お持ちします）\n• 漢語の場合: ご＋名詞＋になる/する（例: ご案内します）' },
    ],
    sectionsEn: [
      { title: '3 Types of Keigo', content: '1. Teineigo (Polite): The most basic polite form (desu/masu).\n2. Sonkeigo (Respectful): Elevates the actions of someone superior.\n3. Kenjougo (Humble): Lowers your own actions to show respect to the other person.' },
      { title: 'Special Respectful Verbs', content: 'Certain verbs completely change their form.\n• iku/kuru/iru → irassharu\n• taberu/nomu → meshiagaru\n• iu → ossharu\n• shitteiru → gozonjida\n• miru → goran ni naru' },
      { title: 'Special Humble Verbs', content: 'Used when humbling yourself.\n• iku/kuru → mairu, ukagau\n• iru → oru\n• taberu/nomu/morau → itadaku\n• iu → mousu\n• miru → haikensuru' },
      { title: 'o/go 〜 ni naru/suru', content: 'How to make Keigo for verbs without special forms.\n• Respectful: o + verb stem + ni naru (e.g., oyomi ni naru)\n• Humble: o + verb stem + suru (e.g., omochi shimasu)\n• Sino-Japanese words: go + noun + ni naru/suru (e.g., goannai shimasu)' },
    ],
    faq: [
      { q: '尊敬語と謙譲語、どっちを使えばいい？', a: '「誰が」その動作をするかで決まります。社長が「食べる」なら尊敬語（召し上がる）、自分が「食べる」なら謙譲語（いただく）です。' },
      { q: 'お店の人が言う「お伺いします」は正しい？', a: 'はい、店員がへりくだってお客様に聞くので「謙譲語（伺う）」を使います。' },
    ],
    faqEn: [
      { q: 'When should I use Respectful vs Humble forms?', a: 'It depends on "who" is performing the action. If the boss "eats," use Respectful (meshiagaru). If you "eat," use Humble (itadaku).' },
      { q: 'Is it correct when shop staff say "oukaigai shimasu"?', a: 'Yes. The staff is humbling themselves while asking the customer, so the humble form "ukagau" is used.' },
    ],
    demoQuestions: [
      { question: '社長は もう お帰りに ＿＿＿＿＿か。', choices: ['なりました', 'しました', 'ありました', 'きました'], answers: ['なりました'], explanation: { ja: '「お＋動詞＋になる」が尊敬語の基本形です。', en: '"O + verb stem + ni naru" is the standard respectful form.' } },
      { question: 'お客様は 何を ＿＿＿＿＿か。', choices: ['いただきます', '食べます', '召し上がります', '申します'], answers: ['召し上がります'], explanation: { ja: '相手の動作なので尊敬語「召し上がる」を使います。', en: 'Use the respectful form "meshiagaru" for the customer.' } },
      { question: '（自己紹介で）私は 田中と ＿＿＿＿＿。', choices: ['おっしゃいます', '申します', 'ご存知です', 'ご覧になります'], answers: ['申します'], explanation: { ja: '自分の動作なので謙譲語「申す（言う）」を使います。', en: 'Use the humble form "mousu" for your own actions.' } },
      { question: 'あちらの 部屋で 先生が お待ち＿＿＿＿＿ います。', choices: ['になって', 'して', 'あって', 'いただいて'], answers: ['になって'], explanation: { ja: '先生の動作なので尊敬語の「お＋動詞＋になる」を使用し、「お待ちになっています」と表現します。', en: "This is the teacher's action, so use the respectful form \"o + stem + ni naru\" -> \"omachi ni natte imasu\"." } },
      { question: '山田さんは 今日、何時に ＿＿＿＿＿ か。', choices: ['いらっしゃいます', 'まいります', '伺います', '拝見します'], answers: ['いらっしゃいます'], explanation: { ja: '山田さんの動作なので尊敬語「いらっしゃる」を使います。「まいる」「伺う」は謙譲語です。', en: "This is Yamada-san's action, so use the respectful verb \"irassharu\". \"Mairu\" and \"Ukagau\" are humble verbs." } }
    ],
    course: 'jlpt_n4', category: 'keigo',
  },
  'jlpt-n4-listening': {
    title: 'JLPT N4 聴解（リスニング）対策 — 無料AI練習問題',
    titleEn: 'JLPT N4 Listening Practice — Free AI Audio Questions',
    desc: 'N4のリスニング対策はこれで完璧。天気予報、駅のアナウンス、学校での会話など、N4特有の聴解問題を無料提供。',
    descEn: 'Perfect your N4 listening skills with real-life scenarios like weather forecasts, train announcements, and school conversations.',
    emoji: '🎧',
    color: '#e74c3c',
    sections: [
      { title: 'N4聴解の特徴', content: 'N5よりも会話のスピードが速くなり、より日常的で自然な日本語（カジュアルな表現や省略）が使われます。\nまた、「〜ておく」「〜てしまう」などの補助動詞が頻出します。' },
      { title: '注意すべき短縮表現', content: '会話では言葉が短縮されます。これを聞き取るのがN4の鍵です。\n• 〜ておく → 〜とく（例: 書いとく）\n• 〜てしまう → 〜ちゃう（例: 食べちゃう）\n• 〜では → 〜じゃ（例: それじゃ）\n• 〜なければならない → 〜なきゃ（例: 行かなきゃ）' },
      { title: 'よく出るシチュエーション', content: '• 駅のアナウンス（何番線から出発するか、急行か各駅停車か）\n• デパートの放送（落とし物、迷子）\n• 天気予報（降水確率、のち、時々）\n• 電話の伝言（誰に、何を伝えるか）' },
    ],
    sectionsEn: [
      { title: 'Features of N4 Listening', content: 'Conversations are faster than N5 and use more natural, everyday Japanese (casual expressions and omissions).\nAlso, auxiliary verbs like "~te oku" and "~te shimau" appear frequently.' },
      { title: 'Watch Out for Contractions', content: 'Words are often contracted in conversation. Catching these is key to passing N4.\n• ~te oku → ~toku (e.g., kaitoku)\n• ~te shimau → ~chau (e.g., tabechau)\n• ~de wa → ~ja (e.g., soreja)\n• ~nakereba naranai → ~nakya (e.g., ikanakya)' },
      { title: 'Common Scenarios', content: '• Train announcements (Which platform, express or local)\n• Department store broadcasts (Lost items, lost children)\n• Weather forecasts (Precipitation chance, later, occasionally)\n• Telephone messages (Who to pass the message to, and what)' },
    ],
    faq: [
      { q: 'スピードが速くて聞き取れません', a: 'まずは「短縮表現（〜ちゃう、〜とく）」に慣れることです。Project Eagleの聴解練習で耳を慣らしましょう。' },
    ],
    faqEn: [
      { q: 'The speaking speed is too fast for me to catch.', a: 'First, get used to conversational contractions like "~chau" and "~toku". Practice your listening skills on Project Eagle to train your ear.' },
    ],
    demoQuestions: [
      {
        question: '【音声の会話】\n会社で、男の人と女の人が話しています。女の人はこれからまず何をしなければなりませんか。\n\n男：「木村さん、午後の会議の資料、20部コピーしておいてくれる？」\n女：「はい、わかりました。あ、それから会議室の机と椅子の片付けもやっておきましょうか。」\n男：「そうだね。お願いしたいな。でも、コピーを先にやってしまわないと、他の人が使うかもしれないから、急いでやって。」\n女：「わかりました。じゃあ、コピーを取ってから、会議室を片付けますね。」\n男：「うん、よろしく。」\n\n【問題】女の人はこれからまず何をしなければなりませんか。',
        choices: [
          '会議の資料を20部コピーする。',
          '会議室の机と椅子を片付ける。',
          '他の人にコピー機を使うように言う。',
          '男の人に会議室の片付けをお願いする。',
        ],
        answers: ['会議の資料を20部コピーする。'],
        explanation: {
          ja: '男の人が「コピーを先にやってしまわないと、他の人が使うかもしれないから、急いでやって」と指示し、女の人が「じゃあ、コピーを取ってから、会議室を片付けますね」と答えているため、まず行うのは「コピーを取る（資料をコピーする）」です。',
          en: 'The man instructs: "コピーを先にやってしまわないと...急いでやって" (Copy it first because others might use the machine, do it quickly). The woman confirms "じゃあ、コピーを取ってから..." (Then, after taking copies, I will clean up...). Hence, the first action is to copy the documents.'
        }
      },
      {
        question: '【音声の説明】\nテレビで、天気予報を言っています。明日の午後の天気はどうなりますか。\n\nアナウンサー：「今日の夕方は少し雨が降るかもしれませんが、夜には止むでしょう。そして明日は、午前中は雲が多くてすっきりしない天気ですが、お昼過ぎ（午後）からは太陽が出てきて、よく晴れる見込みです。夕方からはまた少し風が強くなりますので注意してください。」\n\n【問題】明日の午後の天気はどうなりますか。',
        choices: [
          '雨が降ります。',
          '雲が多くて、すっきりしない天気です。',
          'よく晴れます。',
          '風がとても強くて、台風が来ます。',
        ],
        answers: ['よく晴れます。'],
        explanation: {
          ja: 'アナウンサーは明日の天気について「午前中は雲が多くてすっきりしない天気ですが、お昼過ぎ（午後）からは太陽が出てきて、よく晴れる見込みです」と述べているため、午後の天気は「よく晴れます」が正解です。',
          en: 'The announcer states about tomorrow: "午前中は雲が多くて..." (Cloudy in the morning, but...) "お昼過ぎ（午後）からは太陽が出てきて、よく晴れる見込みです" (From afternoon, the sun will come out and it is expected to clear up/be sunny). Thus, the afternoon weather is sunny ("よく晴れます").'
        }
      },
      {
        question: '【音声の発話表現】\n学校で、先生の本を借りたいです。何と言いますか。\n\n【問題】最も適切な表現を選んでください。',
        choices: [
          '先生、この本を貸していただけないでしょうか。',
          '先生、この本を貸してあげますよ。',
          '先生、この本を借りてください。',
          '先生、この本を貸しますね。',
        ],
        answers: ['先生、この本を貸していただけないでしょうか。'],
        explanation: {
          ja: '目上の人（先生）に許可や依頼を求める際の正しい敬語表現は「〜ていただけないでしょうか（〜していただけませんか）」です。「貸してあげる」は恩着せがましく、「借りてください」は相手に借りるように頼む意味になってしまいます。',
          en: 'To politely ask a superior/teacher to lend something, the correct honorific formula is "~te itadakenai deshou ka" (Could you please do... for me?). Thus, "貸していただけないでしょうか" (Could you please lend me...?) is correct.'
        }
      },
      {
        question: '【音声の問い】\n「今日の夜、駅の前の新しいレストランへ一緒に食べに行かない？」\n\n【問題】最も適切な受け答え（応答）を選んでください。',
        choices: [
          'いいですね、ぜひ行きましょう！',
          'いいえ、食べに行きませんでした。',
          'はい、とても美味しいレストランですよ。',
          'ええ、もう食べ終わってしまいました。',
        ],
        answers: ['いいですね、ぜひ行きましょう！'],
        explanation: {
          ja: '「〜に行かない？」というカジュアルな誘いに対し、肯定的に同意する応答として「いいですね、ぜひ行きましょう！」が最も自然です。',
          en: 'In response to the casual invitation "~ni ikanai?" (Why don\'t we go to...?), the most natural enthusiastic acceptance is "いいですね、ぜひ行きましょう！" (Sounds great, let\'s go!).'
        }
      },
      {
        question: '// 【音声の問い】\n「あ、山田さん、その荷物、すごく重そうですね。手伝いましょうか。」\n\n【問題】最も適切な受け答え（応答）を選んでください。',
        choices: [
          'すみません、助かります。よろしくお願いします。',
          'どういたしまして、大丈夫ですよ。',
          'いいえ、手伝わなければなりませんよ。',
          'はい、重くありませんでした。',
        ],
        answers: ['すみません、助かります。よろしくお願いします。'],
        explanation: {
          ja: '手伝いの申し出（手伝いましょうか）に対して、感謝して受け入れる際の最も自然な表現は「すみません、助かります。よろしくお願いします」です。',
          en: 'When someone offers help ("手伝いましょうか" - Shall I help?), the standard and polite way to accept is "すみません、助かります。よろしくお願いします" (Thank you, that helps a lot. Please do).'
        }
      },
      {
        question: '【音声の問い】\n「あ、田中さん、昨日は傘を貸してくれてありがとうございました。本当に助かりました。」\n\n【問題】最も適切な受け答え（応答）を選んでください。',
        choices: [
          'いいえ、どういたしまして。また使ってください。',
          'すみません、傘は濡れていました。',
          'はい、ありがとうございました。',
          'いいえ、貸しませんでしたよ。'
        ],
        answers: ['いいえ、どういたしまして。また使ってください。'],
        explanation: {
          ja: '傘を貸したお礼に対して、謙虚に「いいえ、どういたしまして（You are welcome）」と返すのが最も自然な応答です。',
          en: 'In response to "ありがとう" (Thank you) for lending an umbrella, the most appropriate and polite response is "いいえ、どういたしまして" (No, you are welcome).'
        }
      },
      {
        question: '【音声の問い】\n「山田さん、今日の仕事のあと、ちょっと食事に行きませんか。」\n\n【問題】最も適切な受け答え（応答）を選んでください。',
        choices: [
          'すみません、今日はちょっと用事があるんです。',
          'いいえ、行きませんでした。',
          'はい、食事は美味しかったです。',
          'ええ、今から行きましょう。'
        ],
        answers: ['すみません、今日はちょっと用事があるんです。'],
        explanation: {
          ja: 'お誘いを丁寧に断る（間接的な辞退）場合、直接的な拒絶を避け、「用事がある」と理由を伝える「すみません、今日はちょっと用事があるんです」が最も社会的に適切な応答です。',
          en: 'To politely decline an invitation ("行きませんか" - Won\'t you go?), using a soft excuse like "すみません、今日はちょっと用事があるんです" (Sorry, I have some errands today) is the standard and polite social convention.'
        }
      },
      {
        question: '【音声の問い】\n「すみません、電車の事故で、15分ほど遅れそうなんです。」\n\n【問題】最も適切な受け答え（応答）を選んでください。',
        choices: [
          'わかりました。気をつけて来てください。',
          'いいえ、遅れませんでしたよ。',
          'どういたしまして、急いでください。',
          'はい、15分待ちました。'
        ],
        answers: ['わかりました。気をつけて来てください。'],
        explanation: {
          ja: '不慮の遅刻連絡に対し、承認と気遣い（気をつけて来てください）を返すのが最適な受け答えです。',
          en: 'When someone informs you they will be late due to an accident, acknowledging the delay and telling them to be safe ("わかりました。気をつけて来てください" - Got it. Please take care on your way here) is the most supportive and natural reply.'
        }
      }
    ],
    course: 'jlpt_n4', category: 'listening',
  },
  'jlpt-n4-kanji': {
    title: 'JLPT N4 漢字完全マスター — 必須常用漢字表＆無料クイズ',
    titleEn: 'JLPT N4 Kanji Master Guide — Essential List & Quiz',
    desc: 'JLPT N4合格に必要な約300字の漢字を徹底網羅。音読み・訓読み、書き順、頻出熟語と無料の練習クイズ。',
    descEn: 'Master the 300 essential Kanji required for the JLPT N4 exam. Learn On-yomi, Kun-yomi, compounds, and free interactive quizzes.',
    emoji: '📝',
    color: '#e67e22',
    sections: [
      { title: 'JLPT N4の漢字について', content: 'N4では、N5で学んだ100字に加えて、新たに約200字の漢字が出題範囲となります。これらは日常的によく見かける漢字（交通、曜日、対義語、基本的な動作など）で構成されており、語彙・読解力アップのための基盤となります。' },
      { title: '1. 必ず覚えるべき日常生活の漢字', content: '• 交通・移動：駅（えき）、館（かん）、道（みち）、旅（たび）、野（の）、空（そら/くう）\n• 動作・状態：開（あ）く、閉（し）める、待（ま）つ、集（あつ）まる、急（いそ）ぐ、送（おく）る' },
    ],
    sectionsEn: [
      { title: 'About JLPT N4 Kanji', content: 'For N4, you need to learn about 200 new Kanji in addition to the 100 N5 characters. These represent common daily concepts (transportation, calendar, basic actions, opposites) and serve as a cornerstone for reading.' },
      { title: '1. Essential Everyday Characters', content: '• Travel & Place: 駅 (station), 館 (building), 道 (road), 旅 (travel), 野 (field), 空 (sky)\n• Actions: 開く (to open), 閉める (to close), 待ちます (to wait), 集まる (to gather), 急ぐ (to hurry), 送る (to send).' },
    ],
    faq: [
      { q: 'N4の漢字はどのように勉強すべきですか？', a: '漢字を単体で覚えるのではなく、「駅員（えきいん）」「旅行（りょこう）」などの代表的な二字熟語（単語）とセットで覚えるのが最も効率的です。' },
    ],
    faqEn: [
      { q: 'How should I study N4 Kanji?', a: 'Always study them in compounds (e.g. 旅行 - ryokou, 駅員 - ekiin) rather than in isolation. This will help you learn the readings naturally.' },
    ],
    demoQuestions: [
      {
        question: 'あした ＿＿＿＿＿で 学校へ行きます。',
        choices: ['じてんしゃ', 'じどうしゃ', 'じてんしゃく', 'じでんしゃ'],
        answers: ['じてんしゃ'],
        explanation: {
          ja: '「自転車」は「じてんしゃ」と読みます。「自動車」は「じどうしゃ」です。',
          en: '"自転車" is read as "jitensha". "自動車" is read as "jidousha" (automobile).'
        }
      },
      {
        question: '来週、京都へ ＿＿＿＿＿します。',
        choices: ['りょこう', 'りょきょう', 'りょうこう', 'りょこ'],
        answers: ['りょこう'],
        explanation: {
          ja: '「旅行」は「りょこう」と読みます（意味：Travel / Trip）。',
          en: '"旅行" is read as "ryokou" (meaning: travel/trip).'
        }
      },
      {
        question: '駅の 改札（かいさつ）で 友達を ＿＿＿＿＿ ます。',
        choices: ['持ち', '待ち', '回り', '取り'],
        answers: ['待ち'],
        explanation: {
          ja: '「待つ（まつ）」のます形は「待ちます」です。「持つ（もつ）」は「持ちます」になるため注意しましょう。',
          en: '"Matsu" (to wait) conjugates to "machimasu". Be careful not to confuse it with "motsu" (to hold) -> "mochimasu".'
        }
      },
      {
        question: 'この ＿＿＿＿＿ は とても 綺麗（きれい）ですね。',
        choices: ['うみ', 'かわ', 'やま', 'いけ'],
        answers: ['うみ'],
        explanation: {
          ja: '「海」は「うみ」と読みます。「川」は「かわ」、「山」は「やま」です。',
          en: '"海" is read as "umi" (ocean/sea). "川" is "kawa" (river) and "山" is "yama" (mountain).'
        }
      },
      {
        question: '来週の ＿＿＿＿＿ 曜日に テストがあります。',
        choices: ['すい', 'きん', 'ど', 'げつ'],
        answers: ['すい'],
        explanation: {
          ja: '「水」曜日の「水」は「すい」と読みます（水曜日 = すいようび）。',
          en: 'The character "水" in "水曜日" (Wednesday) is read as "sui".'
        }
      }
    ],
    course: 'jlpt_n4', category: 'kanji',
  },
  'jlpt-n4-vocab': {
    title: 'JLPT N4 語彙・必須単語帳 — 基礎語彙＆無料クイズ',
    titleEn: 'JLPT N4 Vocabulary Guide — Essential Words & Quiz',
    desc: 'JLPT N4合格に必要な約1500語の単語を品詞別に整理。動詞、名詞、形容詞、接続詞の一覧と無料の練習クイズ。',
    descEn: 'Master the 1,500 core vocabulary words for the JLPT N4 exam. Organized by grammar category with free practice tests.',
    emoji: '💬',
    color: '#2ecc71',
    sections: [
      { title: 'JLPT N4の語彙について', content: 'N4では、身の回りの話題について簡単な対話ができる語彙力が求められます。自動詞と他動詞の使い分けや、やりもらいの補助動詞など、文法と密接に結びついた語彙が非常に重要です。' },
      { title: '1. 自動詞と他動詞の使い分けの基礎', content: '• 自動詞（対象の状態）：窓が閉まる（しまる）、テレビが点く（つく）、ドアが開く（あく）\n• 他動詞（人の意図的な動作）：窓を閉める（しめる）、テレビを点ける（つける）、ドアを開ける（あける）' },
    ],
    sectionsEn: [
      { title: 'About JLPT N4 Vocabulary', content: 'For N4, you need to understand simple everyday conversations. A major hurdle is mastering the difference between transitive and intransitive verbs, and auxiliary verbs.' },
      { title: '1. Intransitive vs Transitive Verbs', content: '• Intransitive: 窓が閉まる (The window closes), ドアが開く (The door opens).\n• Transitive: 窓を閉める (To close the window), ドアを開ける (To open the door).' },
    ],
    faq: [
      { q: '「自動詞」と「他動詞」の見分け方はありますか？', a: '助詞「が」を伴うのは「自動詞」（状態）、助詞「を」を伴うのは「他動詞」（人の意志）と捉えるのが一番わかりやすいです。' },
    ],
    faqEn: [
      { q: 'Is there a trick to distinguishing Intransitive/Transitive?', a: 'Intransitive verbs focus on the state of the object, using the particle "ga". Transitive verbs focus on a human action, using the particle "o".' },
    ],
    demoQuestions: [
      {
        question: 'あ、テレビ＿＿＿＿＿ 消しました。',
        choices: ['を', 'が', 'に', 'で'],
        answers: ['を'],
        explanation: {
          ja: '「消す（けす）」は他動詞（おこなう動作）なので、目的語を表す「を」を使います。（自動詞の場合は「テレビが消えました」）',
          en: '"Kesu" (to turn off/erase) is a transitive verb, so use the direct object particle "o". (Intransitive: "Terebi ga kiemashita" - the TV turned off).'
        }
      },
      {
        question: '風が 強いですから、窓（まど）が ＿＿＿＿＿ います。',
        choices: ['閉まって', '閉めて', '閉めてあって', '閉められて'],
        answers: ['閉まって'],
        explanation: {
          ja: '「窓が〜」と自動詞の状態を表すので、自動詞「閉まる」のて形である「閉まって」が正解です。（他動詞の場合は「窓を閉めています」）',
          en: "\"Mado ga...\" indicates the subject's state, requiring the intransitive verb \"shimaru\" -> \"shimatte imasu\". (Transitive: \"Mado o shimete imasu\")."
        }
      },
      {
        question: '旅行に 行く前に、切符（きっぷ）を ＿＿＿＿＿ おきます。',
        choices: ['買って', '買った', '買う', '買わないで'],
        answers: ['買って'],
        explanation: {
          ja: '「〜ておきます」は「事前準備」を表す補助動詞です。動詞の「て形」を接続するため、「買って」が正解です。',
          en: '"~te okimasu" indicates preparation in advance. It must connect to a verb\'s te-form, so "katte" is the correct choice.'
        }
      },
      {
        question: '宿題を ＿＿＿＿＿ しまいました。',
        choices: ['忘れて', '忘れ', '忘れた', '忘れる'],
        answers: ['忘れて'],
        explanation: {
          ja: '「〜てしまう」は完了や残念な気持ちを表す補助動詞です。て形を接続するため「忘れて」が正解です。',
          en: '"~te shimau" expresses completion or regret. It connects to the te-form of the verb, so "wasurete" is correct.'
        }
      },
      {
        question: '風邪を ひいたので、薬を ＿＿＿＿＿。',
        choices: ['飲みました', '食べました', '入れました', 'かけました'],
        answers: ['飲みました'],
        explanation: {
          ja: '日本語では、薬は「飲む（のむ）」と言います。「食べる」や「吸う」は使いません。',
          en: 'In Japanese, you "drink" ("飲む" - nomu) medicine, not "eat" ("食べる" - taberu) or "take".'
        }
      }
    ],
    course: 'jlpt_n4', category: 'vocab',
  },
  'jlpt-n4-reading': {
    title: 'JLPT N4 読解完全対策 — 短文・中文・情報検索の攻略法と無料クイズ',
    titleEn: 'JLPT N4 Reading Comprehension Guide — Tips & Free Practice Quiz',
    desc: 'JLPT N4の読解試験を徹底攻略。接続詞の理解、指示語の指す内容、情報検索問題の解き方のコツと無料模擬練習問題クイズ。',
    descEn: 'Master the JLPT N4 Reading section (short, medium, and search tasks). Learn reading strategies, tracking pronouns, and free practice quizzes.',
    emoji: '📚',
    color: '#16a085',
    sections: [
      { title: 'JLPT N4読解セクションの構成', content: 'N4の読解セクションは、読解の絶対量を測る「短文（約80字）が4問」「中文（約250字）が3問」「情報検索（チラシや広告から必要な情報を見つける問題）が2問」で構成されます。N5に比べて文章がやや長く、内容も少し複雑になりますが、正しい解法プロセスを使えば必ず満点を目指せます。' },
      { title: '1. 指示語「これ・それ・あれ・どれ」が指す内容を特定する', content: '「このこと」「それ」といった指示語の指す内容を問う問題が非常によく出題されます。指示語の正解は、ほぼ100%「指示語の直前（1〜2行前）の文章」に記述されています。指示語のある1文だけでなく、その前の文を丁寧に遡って読むのが鉄則です。' },
      { title: '2. 接続詞（しかし、だから、例えば）による文章展開の予測', content: '「しかし（逆接）」「だから（順接・理由）」「例えば（例示）」「つまり（要約）」といった接続詞をしっかりと覚えましょう。特に「しかし」「でも」の直後の文章には、作者の最も伝えたい主張や結論が述べられているため、絶対に読み飛ばさないでください。' },
      { title: '3. 情報検索問題の必勝パターン', content: 'チラシやポスターなどの「情報検索問題」では、絶対に本文を最初から読んではいけません。\n1. 最初に「設問（Question）」を読んで、何を条件として探すべきか（例: 毎週木曜日、学生料金、午後など）を明確にします。\n2. 次にチラシの「注記（※やカッコ書き等の小さい文字）」を確認します。ここに例外ルール（例: ※ただし祝日は休み、など）が書かれており、それが直接の答えになることが極めて多いです。' }
    ],
    sectionsEn: [
      { title: 'Overview of JLPT N4 Reading', content: 'The N4 Reading section tests intermediate-level comprehension. It features 4 Short Passages (~80 characters), 3 Medium Passages (~250 characters), and 2 Information Retrieval tasks. Although texts are longer than N5, systematic decoding strategies ensure high scores.' },
      { title: '1. Tracking Pronouns (Ko-So-A-Do)', content: 'Questions asking what words like "sore" (that) or "kono koto" (this matter) refer to are extremely common. The answer is almost always located in the preceding 1 or 2 sentences. Never look far ahead; trace backward systematically.' },
      { title: '2. Utilizing Logical Conjunctions (Shikashi, Dakara, etc.)', content: 'Logical connectives map text trajectories: "shikashi" (but), "dakara" (therefore), "tatoeba" (for example), and "tsumari" (in other words). Segmenting these anchors helps you predict turns. Sentences following "shikashi" generally state the core argument.' },
      { title: '3. Speed Tactics for Information Retrieval', content: 'For ads and flyers, never read top-to-bottom. First, read the prompt to define search parameters (e.g., student discount, Thursday only). Second, immediately target parenthetical footnotes (marked with * or parentheses) at the bottom. Distractor traps are heavily built around these exceptions.' }
    ],
    faq: [
      { q: '読解問題の途中で知らない単語が出てきたら諦めるべき？', a: 'いいえ。N4読解では、多少難しい専門用語や名詞のすぐ後ろ、またはカッコ内に、必ず分かりやすい「言い換え」や「説明」が書かれています。単語が分からなくても、前後の文脈だけで設問に解答することは十分に可能です。' },
      { q: '時間配分の目安は？', a: '短文1問あたり2〜3分、中文1問あたり5〜6分、情報検索は全体で6分以内を目安に解き進めましょう。マークシートをマークする時間を含め、全体で35分程度で解き終えるペースが理想的です。' }
    ],
    faqEn: [
      { q: 'Should I give up if I see unknown vocabulary?', a: 'Absolutely not. Harder nouns or expressions in N4 are always followed by parenthetical guides or immediate appositive definitions. Focus on grammatical relationships rather than trying to decode every single syllable.' },
      { q: 'What is the optimal time allocation?', a: 'Allocate 2-3 minutes for Short Passages, 5-6 minutes for Medium Passages, and under 6 minutes total for Information Retrieval. Aim to complete the entire reading block in about 35 minutes.' }
    ],
    demoQuestions: [
      {
        question: '【本文】木村さん、先週借りたカメラですが、明日の午前中までに返さなければなりません。でも、私は明日急な用事で学校へ行けなくなりました。そこで、今日の夕方、木村さんのアパートのポストにカメラを入れておきます。鍵はかかっているので安全です。よろしくお願いします。リン\n\n【問題】リンさんは カメラを どうしますか。',
        choices: [
          '今日の夕方、木村さんのアパートのポストに入れる。',
          '明日の午前中に、直接木村さんに手渡す。',
          '今日の夕方、学校のポストに入れておく。',
          '明日の午前中、木村さんの部屋の前に置いておく。'
        ],
        answers: ['今日の夕方、木村さんのアパートのポストに入れる。'],
        explanation: {
          ja: '「今日の夕方、木村さんのアパートのポストにカメラを入れておきます」と明確に用件が書かされています。学校に行く用事はキャンセルになっています。',
          en: 'The writer states "今日の夕方、木村さんのアパートのポストにカメラを入れておきます" (This evening, I will put the camera in the mailbox of your apartment).'
        }
      },
      {
        question: '【本文】私は新しいアパートを探しています。静かな場所にあるアパートがいいですが、駅から遠いのは困ります。また、家賃は管理費を含めて6万円以下でなければなりません。昨日、不動産屋でいくつか紹介してもらいましたが、その中に一つ、すべての条件に合う部屋がありました。来週、そこを見に行く予定です。\n\n【問題】本文の「そこ」は何を指していますか。',
        choices: [
          'すべての条件に合う新しいアパートの部屋',
          '昨日行った不動産屋のオフィス',
          '駅から遠くて静かな場所',
          '家賃が6万円を超える高い部屋'
        ],
        answers: ['すべての条件に合う新しいアパートの部屋'],
        explanation: {
          ja: '「その中に一つ、すべての条件に合う部屋がありました。来週、そこを見に行く予定です」とあるため、「そこ」は直前にある「条件に合うアパートの部屋」を指します。',
          en: '"Soko" (there) refers back directly to the "room that meets all conditions" mentioned in the previous sentence.'
        }
      },
      {
        question: '【本文】ゴミの出し方のお知らせ：燃えるゴミは毎週月曜日と木曜日の朝8時までに出してください。ペットボトルは毎週水曜日の回収ですが、ラベルとキャップ（ふた）を必ず外して、別の袋に入れて出さなければなりません。※ただし、祝日（休みの日）はゴミの回収はありません。\n\n【問題】水曜日が祝日のとき、ペットボトルはどうすればいいですか。',
        choices: [
          '祝日はゴミの回収がないので、次の回収日に出す。',
          'ラベルを外して、水曜日の朝8時までに出す。',
          'ラベルとキャップをつけたまま、木曜日に出す。',
          '祝日であっても、水曜日の朝8時までに出す。'
        ],
        answers: ['祝日はゴミの回収がないので、次の回収日に出す。'],
        explanation: {
          ja: '※注記に「ただし、祝日はゴミの回収はありません」とあるため、水曜日が祝日なら回収はありません。したがって、次の回収日に出す必要があります。',
          en: 'The asterisk footnote states "祝日はゴミの回収はありません" (No garbage collection on public holidays). Thus, you cannot output it on that day and must wait.'
        }
      },
      {
        question: '【本文】鈴木さん、今日の会議の資料ですが、10部コピーして会議室Aに持ってきてください。また、プロジェクターが必要ですので、準備をお願いします。もし会議室Aのプロジェクターが壊れていたら、隣の会議室Bから借りてきてください。よろしくお願いします。木村\n\n【問題】鈴木さんは 会議の前に 何をしなければなりませんか。',
        choices: [
          '資料を10部コピーし、会議室Aに持って行き、プロジェクターを準備する。',
          '会議室Bからプロジェクターを借りて、会議室Aを片付ける。',
          '会議の資料を会議室Bに持って行き、木村先生を待つ。',
          '木村さんに資料を10部コピーして手渡し、会議室Aで待つ。'
        ],
        answers: ['資料を10部コピーし、会議室Aに持って行き、プロジェクターを準備する。'],
        explanation: {
          ja: '「資料を10部コピーして会議室Aに持ってくる」「プロジェクターを準備する」という2つの指示を満たす選択肢が正解です。隣の部屋から借りるのは「壊れていたら」という条件付きの予備動作です。',
          en: 'The prompt requests copying 10 sets of files to room A and preparing the projector, matching the first option.'
        }
      },
      {
        question: '【本文】日本語スピーチ大会の案内：7月10日にスピーチ大会があります。参加したい人は、6月20日までにホームページから申し込んでください。参加費は無料ですが、定員は30名です。※30名を超えた場合は、先着順（早く申し込んだ人）で締め切ります。\n\n【問題】スピーチ大会に参加したい人は どうすればいいですか。',
        choices: [
          '6月20日までにホームページから申し込む。',
          '7月10日に直接会場に行って参加費を払う。',
          '6月20日までに定員30名の費用を振り込む。',
          '7月10日までにホームページから先着順で予約する。'
        ],
        answers: ['6月20日までにホームページから申し込む。'],
        explanation: {
          ja: '「参加したい人は、6月20日までにホームページから申し込んでください」と書かされています。参加費は無料です。',
          en: 'The passage guides that those wishing to join must register online by June 20 ("6月20日までにホームページから申し込んでください").'
        }
      }
    ],
    course: 'jlpt_n4', category: 'reading',
  },
};

// JSON-LD structured data for SEO
function StructuredData({ page, path }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": page.title,
    "description": page.desc,
    "author": { "@type": "Organization", "name": "Project Eagle" },
    "publisher": { "@type": "Organization", "name": "Project Eagle", "logo": { "@type": "ImageObject", "url": "https://soya-eagle-online.web.app/logo512.png" }},
    "url": `https://soya-eagle-online.web.app/guide/${path}`,
    "datePublished": new Date().toISOString().split('T')[0],
    "mainEntityOfPage": { "@type": "WebPage", "@id": `https://soya-eagle-online.web.app/guide/${path}` }
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

function CourseStructuredData({ page, path }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": page.title,
    "description": page.desc,
    "provider": {
      "@type": "Organization",
      "name": "Project Eagle",
      "sameAs": "https://soya-eagle-online.web.app"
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

export default function N4GuidePage() {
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
      <CourseStructuredData page={page} path={slug} />
      <FAQStructuredData faq={isEn && page.faqEn ? page.faqEn : page.faq} />

      {/* Header */}
      <header style={{ padding: '16px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--card-border)', background: 'var(--card-bg)' }}>
        <div style={{ fontSize: '1.4rem', fontWeight: '900', cursor: 'pointer' }} onClick={() => navigate('/')}>🦅 Project Eagle</div>
        <button onClick={() => navigate('/app')} className="btn-scale" style={{ background: `linear-gradient(135deg, ${page.color}, ${page.color}cc)`, color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '20px', fontWeight: '800', cursor: 'pointer', boxShadow: `0 4px 14px ${page.color}50` }}>
          {isEn ? 'Practice Free →' : '無料で練習する →'}
        </button>
      </header>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '50px 20px 80px' }}>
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

        {/* AdSense Slot 1 — Hero Below */}
        <div style={{ minHeight: '90px', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '10px 0 30px', width: '100%', overflow: 'hidden' }}>
          <ins className="adsbygoogle"
               style={{ display: 'block', width: '100%' }}
               data-ad-client="ca-pub-3694808392279984"
               data-ad-slot="5395228297"
               data-ad-format="horizontal"
               data-full-width-responsive="true"></ins>
        </div>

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

        {/* Amazon Affiliate — Recommended Study Material */}
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '16px', padding: '24px', margin: '30px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <span style={{ fontSize: '1.3rem' }}>📚</span>
            <span style={{ fontWeight: '800', fontSize: '1.05rem' }}>{isEn ? 'Recommended Study Material' : 'おすすめ教材'}</span>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', background: 'var(--bg-color)', padding: '2px 8px', borderRadius: '8px', marginLeft: 'auto' }}>PR</span>
          </div>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.95rem', marginBottom: '14px' }}>
            {isEn 
              ? 'Complement your online practice with the official JLPT N4 exam book. Real test format questions to prepare you for exam day! ★★★★★'
              : 'オンライン学習と公式問題集を併用して合格率UP！本番と同じ形式で力試しできます。★★★★★'}
          </p>
          <a 
            href="https://www.amazon.com/Japanese-Lauguage-Proficiency-Examination-Questions/dp/4893588206?&linkCode=ll2&tag=soya0d-20&linkId=fcb1d05653b116e535d6d80d9c4b4b63&language=en_US&ref_=as_li_ss_tl"
            target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-block', background: '#FF9900', color: '#111', padding: '12px 28px', borderRadius: '12px', fontWeight: '800', fontSize: '0.95rem', textDecoration: 'none', transition: 'transform 0.2s' }}
            onMouseOver={e => e.target.style.transform = 'scale(1.03)'}
            onMouseOut={e => e.target.style.transform = 'scale(1)'}
          >
            {isEn ? "View 'JLPT N4 Official Book' on Amazon 📖" : "Amazonで『JLPT N4公式問題集』を見る 📖"}
          </a>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '10px', lineHeight: 1.4 }}>
            Project Eagle is a participant in the Amazon Associates Program.
          </p>
        </div>

        {/* Google AdSense */}
        <div style={{ minHeight: '100px', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '20px 0', width: '100%', overflow: 'hidden' }}>
          <ins className="adsbygoogle"
               style={{ display: 'block', width: '100%' }}
               data-ad-client="ca-pub-3694808392279984"
               data-ad-slot="5395228297"
               data-ad-format="auto"
               data-full-width-responsive="true"></ins>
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

        {/* Audible Affiliate — Secondary monetization */}
        <section style={{ padding: '40px 0', marginTop: '20px' }}>
          <div
            onClick={() => window.open('https://amzn.to/4tqtQhV', '_blank')}
            style={{
              display: 'flex', alignItems: 'center', gap: '20px', padding: '28px 30px',
              borderRadius: '24px', cursor: 'pointer', flexWrap: 'wrap', justifyContent: 'center',
              background: 'linear-gradient(135deg, rgba(255,153,0,0.1) 0%, rgba(255,200,50,0.05) 100%)',
              border: '1px solid rgba(255,153,0,0.25)', transition: 'all 0.3s',
            }}
          >
            <span style={{ fontSize: '3rem', flexShrink: 0 }}>🎧</span>
            <div style={{ flex: 1, minWidth: '200px', textAlign: 'left' }}>
              <p style={{ margin: 0, fontWeight: '900', fontSize: '1.15rem', color: 'var(--text-primary)' }}>
                {isEn ? 'Level Up Your Listening Skills' : '通勤中もリスニング力UP'}
              </p>
              <p style={{ margin: '6px 0 0', fontSize: '0.95rem', color: '#FF9900', fontWeight: '700' }}>
                {isEn ? 'Try Audible free for 30 days!' : 'Audible 30日間無料体験 — 語学学習に最適！'}
              </p>
            </div>
            <span style={{ background: '#FF9900', color: '#fff', fontWeight: '900', padding: '14px 28px', borderRadius: '16px', fontSize: '1rem', flexShrink: 0 }}>
              {isEn ? 'Free Trial →' : '無料体験 →'}
            </span>
          </div>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '10px', textAlign: 'center' }}>PR</p>
        </section>

      </div>
    </div>
  );
}
