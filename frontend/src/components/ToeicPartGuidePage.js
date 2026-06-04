import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import InteractiveDemoQuiz from './InteractiveDemoQuiz';

const PAGES = {
  'toeic-part1': {
    title: 'TOEIC Part 1 (写真描写) 完全攻略ガイド — 5問無料練習',
    titleEn: 'TOEIC Part 1 (Photographs) Guide — 5 Free Questions',
    desc: 'TOEIC Part 1の写真描写問題を完全攻略。人物描写・風景描写のトラップを見抜き、瞬時に正解を選択するコツ。',
    descEn: 'Master TOEIC Part 1 Photographs: analyzing human actions, object layouts, and scenery descriptions with 5 free practice questions.',
    emoji: '📸',
    color: '#e74c3c',
    sections: [
      { title: 'TOEIC Part 1 の概要', content: 'Part 1は、提示された1枚の写真に対して流される4つの短い英語の音声から、写真を最も正確に描写しているものを選ぶリスニングセクションです（全6問）。非常に単純に見えますが、巧妙な「ひっかけ（trap）」が多数仕込まれています。' },
      { title: '1. 人物写真では「主体の動作（現在進行形）」を掴む', content: '写真に人物が写っている場合、その人が「何をしているか」が最大の焦点です。特に動作を表す動詞（holding, adjusting, leaning等）と、すでに完了している状態を表す表現（wearing「着用している状態」 vs putting on「着用する動作」）の区別が頻出します。' },
      { title: '2. 風景・静物写真での「受け身の進行形 (being p.p.)」トラップ', content: '人が写っていない風景・静物写真において、音声で「being processed」や「being installed」のように【is/are being ＋ 過去分詞（今〜されているところだ）】が流れたら、100%誤りです。写真の中に「動作を行っている最中の人」がいない限り、この形は正解になり得ません。' },
      { title: '3. 位置関係と状態を表す前置詞に注意', content: '物体の位置関係（placed next to, stacked in a row, hanging on the wall等）や、状態（unoccupied「誰も座っていない」, cast shadows「影を落としている」）がキーワードになります。主語と動詞が正しくても、前置詞句の位置情報が間違っている選択肢を排除しましょう。' }
    ],
    sectionsEn: [
      { title: 'Overview of Part 1', content: 'Part 1 features 6 photographs. You will hear 4 descriptive statements for each photo and must choose the one that best describes what you see. Though straightforward, distractors are highly engineered.' },
      { title: '1. Capturing Active Movements in Human Photos', content: 'For photos with people, identify their immediate actions. Pay attention to verbs like "pointing," "reaching," or "examining." Distinguish clearly between active transitions ("putting on" a coat) and finished states ("wearing" a coat).' },
      { title: '2. The "Being + P.P." Passive Trap in Scenery Photos', content: 'In non-human or scenery photos, hearing passive progressive verbs like "is being loaded" or "are being watered" is an absolute dealbreaker. Unless a human agent is actively performing that action in the photo, eliminate the option instantly.' },
      { title: '3. Pinpointing Spatial Relationships & Passive States', content: 'Focus on physical layout descriptors: "stacked in a pile," "aligned in a row," or "suspended from the ceiling." Check that the main noun, verb, and spatial prepositions match the photo perfectly before selecting.' }
    ],
    faq: [
      { q: '聞き取りの時、写真のどこに注目すればいいですか？', a: '音声が流れる前に、写真全体を3秒でスキャンしてください。「何人いるか」「何がどこに置かれているか」「背景に何があるか」を予期しておくことで、音声とのマッチングが劇的に容易になります。' },
      { q: '似たような音の単語（同音異義語）に惑わされます。', a: '「walk (歩く)」と「work (働く)」、「coffee (コーヒー)」と「copy (コピー)」のような類似音を使ったひっかけはPart 1の定番です。単語の音だけでなく、文章全体の文脈が写真と完全に一致しているかを冷静に判断してください。' }
    ],
    faqEn: [
      { q: 'Where should I look while waiting for the audio to start?', a: 'Execute a rapid 3-second visual scan before each track. Spot the key subjects, their body language, physical items, and background architecture. Pre-empting nouns helps your brain screen out distractions.' },
      { q: 'I keep falling for similar-sounding word traps.', a: 'Acoustic distractors (e.g., "walk" vs. "work" or "dock" vs. "deck") are classics. Do not rely on hearing a single familiar word. Verify that the entire clause aligns with the visual evidence.' }
    ],
    demoQuestions: [
      { question: '【Photo: A woman working at a desk, looking at a monitor.】\nChoose the best statement.', choices: ['She is putting on a pair of glasses.', 'She is typing on a laptop computer.', 'She is focused on a computer screen.', 'She is writing on a notepad.'], answers: ['She is focused on a computer screen.'], explanation: { ja: '「彼女はコンピュータの画面に集中している（focused on a computer screen）」が最も正確に描写しています。putting on は動作なので誤り（すでに着用している状態は wearing）です。', en: '"Focused on a computer screen" correctly describes her active attention. "Putting on" describes the physical action of dressing, not the state of wearing.' } },
      { question: '【Photo: A row of bicycles parked along a street.】\nChoose the best statement.', choices: ['Some bicycles are being repaired.', 'A row of vehicles is parked by the curb.', 'Bicycles have been lined up next to each other.', 'A cyclist is riding down the street.'], answers: ['Bicycles have been lined up next to each other.'], explanation: { ja: '「自転車が隣り合わせに並べられている（lined up next to each other）」が正解です。being repaired（修理されている最中だ）は作業員が写っていないためトラップです。', en: '"Bicycles have been lined up next to each other" perfectly reflects the static layout. "Being repaired" requires an active mechanic in the photo.' } },
      { question: '【Photo: Shelves stacked with many books in a library.】\nChoose the best statement.', choices: ['Books are being cataloged by a librarian.', 'Numerous books are stacked on the shelves.', 'The library is completely empty.', 'Some bookshelves are being painted.'], answers: ['Numerous books are stacked on the shelves.'], explanation: { ja: '「多数の本が棚に積み重ねられている（stacked on the shelves）」が正解です。being cataloged（分類されている最中だ）は人がいないため誤りです。', en: '"Numerous books are stacked on the shelves" accurately captures the status. Passive progressive verbs fail here due to the absence of human agents.' } },
      { question: '【Photo: A man holding a clipboard, standing in a warehouse.】\nChoose the best statement.', choices: ['The man is loading boxes onto a truck.', 'The man is writing on a document.', 'The man is holding a clipboard.', 'The man is sweeping the warehouse floor.'], answers: ['The man is holding a clipboard.'], explanation: { ja: '「男性はクリップボードを持っている（holding a clipboard）」が正解です。荷物をトラックに積み込んでいる動作や、床を掃除している動作は写真と一致しません。', en: '"The man is holding a clipboard" matches the static object he is holding. Other action verbs do not match his physical pose.' } },
      { question: '【Photo: Outdoor cafe with round tables and chairs, unoccupied.】\nChoose the best statement.', choices: ['Patrons are dining at the restaurant.', 'Tables are being cleared by the staff.', 'Chairs have been arranged around tables.', 'The cafe is currently being decorated.'], answers: ['Chairs have been arranged around tables.'], explanation: { ja: '「椅子がテーブルの周りに配置されている（arranged around tables）」が正解です。unoccupied（誰もいない）ため、 patrons are dining は誤りです。', en: '"Chairs have been arranged around tables" correctly states the passive geometry. Patrons are absent, so "dining" is wrong.' } },
      { question: '【Photo: A winding walking path in an empty park with benches.】\nChoose the best statement.', choices: ['Some benches are being painted.', 'A path is being paved with concrete.', 'A walking path runs through a park.', 'Leaves are being swept into piles.'], answers: ['A walking path runs through a park.'], explanation: { ja: '「散歩道が公園内を走っている（A walking path runs through a park）」が正解です。静物写真において、作業員が写っていないのに「being painted (塗装中)」「being paved (舗装中)」「being swept (掃き掃除中)」のような動作進行形（being p.p.）を含む選択肢はすべて「存在しない動作」を述べる誤り（ひっかけ）です。', en: '"A walking path runs through a park" is the correct static description. In scenery photos without any people, passive progressive verbs like "being painted," "being paved," or "being swept" describe actions that are not physically occurring, and are thus incorrect traps.' } },
      { question: '【Photo: Bakery display shelves filled with loaves of bread, no customers or staff.】\nChoose the best statement.', choices: ['Some bread is being sliced on a counter.', 'Ovens are being cleaned by a worker.', 'Loaves of bread have been arranged on shelves.', 'Baking trays are being loaded into an oven.'], answers: ['Loaves of bread have been arranged on shelves.'], explanation: { ja: '「パンが棚に並べられている（Loaves of bread have been arranged on shelves）」が正解です。人がいないため、切っている動作（being sliced）、掃除している動作（being cleaned）、詰め込んでいる動作（being loaded）はすべてbeing p.p.の罠として排除します。', en: '"Loaves of bread have been arranged on shelves" is the correct static description. Since no human agents are present in the bakery photo, options containing active progressives like "being sliced," "being cleaned," or "being loaded" are automatically incorrect.' } },
      { question: '【Photo: A quiet harbor with several small boats docked along a pier, no people.】\nChoose the best statement.', choices: ['Some cargo is being loaded onto a ship.', 'Boats are docked along a pier.', 'A new bridge is being constructed over the water.', 'Water is being sprayed from a hose.'], answers: ['Boats are docked along a pier.'], explanation: { ja: '「ボートが桟橋に沿って停泊している（Boats are docked along a pier）」が正解です。港に人が写っていないため、「being loaded (積み込み中)」「being constructed (建設中)」「being sprayed (散水中)」などの動作を表すbeing p.p.表現は誤りとなります。', en: '"Boats are docked along a pier" correctly describes the static harbor. Since no people are in the photograph, dynamic actions like "being loaded," "being constructed," or "being sprayed" are incorrect distractors.' } },
    ],
    course: 'toeic', category: 'part1'
  },
  'toeic-part2': {
    title: 'TOEIC Part 2 (応答問題) 完全攻略ガイド — 5問無料練習',
    titleEn: 'TOEIC Part 2 (Question-Response) Guide — 5 Free Questions',
    desc: 'TOEIC Part 2のWH疑問文、提案、そして最大の難関である「ひねり応答」を徹底解剖。5問の無料実践練習と日英詳細解説付き。',
    descEn: 'Master TOEIC Part 2 Question-Response: cracking WH-queries, indirect prompts, and conversational twists with 5 free practice questions.',
    emoji: '👂',
    color: '#2ecc71',
    sections: [
      { title: 'TOEIC Part 2 の概要', content: 'Part 2は、1つの質問または発言（発話文）に対して流される3つの選択肢の中から、最も自然な応答を選択するセクションです（全25問）。問題用紙には何も印刷されておらず、純粋な音声知覚と対話の論理的理解が求められます。' },
      { title: '1. WH疑問文（Who/Where/When/Why/How）の文頭に全集中', content: '質問の最初の1単語（WH語）を絶対に聞き漏らさないでください。例えば「When (いつ)」で始まる質問に対して「Yes/No」で答える選択肢や、場所（Whereの答え）を答える選択肢は瞬時に除外できます。' },
      { title: '2. 類似音トラップ（Acoustic Distractors）の徹底排除', content: '質問に含まれる単語と「同じ単語」や「似た響きの単語（例: department と departure、project と product）」が選択肢に含まれる場合、その選択肢は高確率で「ひっかけ（誤答）」です。Part 2では、音が似ているものほど疑うのが鉄則です。' },
      { title: '3. 高得点者向け「ひねり応答（Indirect Responses）」の突破', content: '近年、質問に直接答えない間接的な応答が激増しています。例えば「会議は何時に始まりますか？」に対して「2時です」と答えず、「アジェンダを見てください」や「中止になりましたよ」と返すパターンです。文脈的な会話の整合性を意識しましょう。' }
    ],
    sectionsEn: [
      { title: 'Overview of Part 2', content: 'Part 2 features 25 question-response tracks. You hear one prompt followed by three options. Absolutely nothing is printed on your test sheet, demanding intense auditory focus.' },
      { title: '1. Laser Focus on the Opening WH-Word', content: 'The very first word (Who, Where, When, Why, How, What) determines the logical category. A "When" question cannot be answered with a "Yes/No" or a physical location. Eliminate mismatched answers immediately.' },
      { title: '2. Avoiding Acoustic Distractor Traps', content: 'Options recycling the exact words or similar-sounding syllables (e.g. "department" vs. "departure", "copy" vs. "coffee") from the prompt are almost always traps designed to trick unsure test-takers.' },
      { title: '3. Conquering Conversational Twists (Indirect Answers)', content: 'Modern exams feature high rates of non-direct answers. For "What time is the meeting?", instead of a direct time, a native might say, "Ask Sarah," or "It got cancelled." Track natural conversational flow rather than simple keyword matches.' }
    ],
    faq: [
      { q: '疑問文の最初の言葉を聞き逃してしまった時はどうすればいいですか？', a: '悩む時間はありません。次の問題がすぐ始まるため、即座にどれかを選んで頭を完全に切り替えてください。引きずると、連鎖的に聞き逃すことになります。' },
      { q: 'Yes/Noで答えない一般疑問文（Do you...? 等）の対策は？', a: '「Do you have the report?」に対して「Yes/No」で答えるとは限りません。「Actually, I left it on your desk.（実はあなたの机に置きました）」のような状況説明による間接的な肯定・否定が多いため、全体の文脈を聴く練習が必要です。' }
    ],
    faqEn: [
      { q: 'What should I do if I miss the first word of a prompt?', a: 'Make an instantaneous guess and purge it from your thoughts. The next question starts in seconds. Dwelling on a missed word causes a disastrous chain reaction.' },
      { q: 'Are standard general questions always answered with Yes or No?', a: 'Not at all. A query like "Did you send the invoice?" might be met with, "Actually, Sarah is handling that." Train your ear to expect descriptive status updates instead of binary Yes/No responses.' }
    ],
    demoQuestions: [
      { question: '【Audio Prompt】When is the quarterly marketing proposal due?', choices: ['Yes, by tomorrow morning.', 'At the end of this week.', 'It was sent to the director.'], answers: ['At the end of this week.'], explanation: { ja: '「マーケティング提案書の期限は【いつ (When)】ですか？」という質問なので、時を表す「今週の終わりです（At the end of this week）」が正解です。Whenに対してYesで答えている選択肢は誤りです。', en: '"When" queries a time, so "At the end of this week" is the correct response. A "Yes" answer to a WH-question is grammatically invalid.' } },
      { question: '【Audio Prompt】Who is going to lead the orientation session tomorrow?', choices: ['In the conference room A.', 'Yes, I will attend it.', 'An external consultant.'], answers: ['An external consultant.'], explanation: { ja: '「誰が（Who）オリエンテーションを主導しますか？」に対して、人物を表す「外部のコンサルタントです（An external consultant）」が正解です。場所（In the conference room）やYesは除外されます。', en: '"Who" requires a person or entity, making "An external consultant" the correct choice. Conference room answers "Where".' } },
      { question: '【Audio Prompt】Would you prefer to review the draft now or later?', choices: ['I should copy the documents.', 'I have time right now.', 'No, I don\'t prefer it.'], answers: ['I have time right now.'], explanation: { ja: '「下書きを今レビューしたいですか、それとも後にしますか？」という選択疑問文に対して、「今時間があります（I have time right now）」と答えるのが最も自然です。選択疑問文にYes/Noで答えるのは誤りです。', en: 'This is an alternative question ("now or later"). "I have time right now" directly resolves the choice. You cannot reply with Yes/No here.' } },
      { question: '【Audio Prompt】We should consider upgrading our office security system.', choices: ['That sounds like a wise decision.', 'Yes, it is securely locked.', 'No, it was a brand new key.'], answers: ['That sounds like a wise decision.'], explanation: { ja: '「オフィスのセキュリティシステムをアップグレードすることを検討すべきだ」という提案（意見）に対して、「それは賢明な決断ですね（That sounds like a wise decision）」と同意している応答が適切です。', en: 'In response to a suggestion, "That sounds like a wise decision" offers natural conversational agreement. Other choices utilize acoustic traps like "securely".' } },
      { question: '【Audio Prompt】Could you tell me how to get to the nearest post office?', choices: ['Yes, I sent the letter yesterday.', 'Just follow this hallway to the exit.', 'There is a map on the reception desk.'], answers: ['There is a map on the reception desk.'], explanation: { ja: '「最寄りの郵便局への行き方を教えていただけますか？」という道案内に対して、「受付デスクに地図がありますよ（There is a map on the reception desk）」と間接的に解決策を提示しているものが正解です。', en: 'An indirect helpful response: pointing to a map ("There is a map on the reception desk") resolves the prompt perfectly.' } },
      { question: '【Audio Prompt】Did you already submit your travel expense report?', choices: ['No, I traveled last month.', 'I sent it to accounts yesterday.', 'The flight ticket was very expensive.'], answers: ['I sent it to accounts yesterday.'], explanation: { ja: '「出張旅費の報告書はすでに提出しましたか？」という完了の確認に対し、Yes/Noを使わずに「昨日会計課に送りました（I sent it to accounts yesterday）」と間接的に肯定の事実を述べているものが正解です。他の選択肢はtravelやexpenseに引っかける同音・類似音トラップです。', en: '"Did you already submit your travel expense report?" is a yes/no question. Instead of a direct "Yes," the speaker gives the indirect confirmation: "I sent it to accounts yesterday," which is the correct response. Other choices are acoustic traps containing "traveled" or "expensive".' } },
      { question: '【Audio Prompt】When will the new flight schedule be finalized?', choices: ['They are still reviewing the details.', 'At the international terminal.', 'Yes, it is a direct flight.'], answers: ['They are still reviewing the details.'], explanation: { ja: '「新しいフライトスケジュールはいつ確定しますか？」という期日を尋ねる疑問文に対し、「まだ詳細を検討中です（They are still reviewing the details）」と間接的にまだ決まっていない状況を説明するものが正解です。Whenに対し、場所（terminal）やYesで答えている他の選択肢は誤りです。', en: 'In response to a "When" question, instead of giving a specific time, the speaker explains the status: "They are still reviewing the details," which is the correct indirect response. Options answering with a location ("At the terminal") or "Yes" are grammatically incorrect.' } },
      { question: '【Audio Prompt】Can you help me move these heavy filing cabinets?', choices: ['Yes, I moved to a new apartment.', 'Actually, I am just about to leave for a client meeting.', 'The files are organized alphabetically.'], answers: ['Actually, I am just about to leave for a client meeting.'], explanation: { ja: '「重いキャビネットを動かすのを手伝ってくれませんか？」という依頼に対し、「実はこれからクライアントとのミーティングに出発するところなんです（Actually, I am just about to leave...）」と理由を述べて遠回し（丁寧）に断っているものが正解です。移動（move）やファイル（files）の連想トラップに注意してください。', en: 'To the request "Can you help me move these...", the speaker declines politely by stating a conflict: "Actually, I am just about to leave for a client meeting," which is the correct indirect response. Options containing "moved" or "files" are associations traps.' } },
    ],
    course: 'toeic', category: 'part2'
  },
  'toeic-part3': {
    title: 'TOEIC Part 3 (会話問題) 完全攻略ガイド — 5問無料練習',
    titleEn: 'TOEIC Part 3 (Conversations) Guide — 5 Free Questions',
    desc: 'TOEIC Part 3の複数人による会話問題を突破。設問と選択肢の「先読み」技術や、意図把握、図表問題の解き方を伝授。',
    descEn: 'Master TOEIC Part 3 Conversations: leveraging pre-reading tactics, speaker intent extraction, and graphics integration with 5 free practice questions.',
    emoji: '💬',
    color: '#f39c12',
    sections: [
      { title: 'TOEIC Part 3 の概要', content: 'Part 3は、2人または3人のネイティブスピーカーによる日常的・ビジネス的な会話を聴き、問題用紙に印刷された3つの設問に答えるセクションです（全39問）。音声は1回しか流れないため、「情報処理のスピード」が成否を分けます。' },
      { title: '1. 合否を左右する「先読み（Pre-reading）」のマスター', content: '会話の音声が流れる前に、必ず「3つの設問（Question）」を完璧に頭に入れておく必要があります。設問のキーワード（Who, What, Where, Problem, Next等）を掴んでおくことで、会話の中で「どこを注意して聴くべきか」のアンテナが立ち、聴き取りの負荷が激減します。' },
      { title: '2. 意図問題（What does the speaker imply...?）の攻略', content: '会話中の特定のセリフ（例: "The office is closed on Monday."）を引用し、「話し手はこの発言によって何を暗示していますか？」と尋ねる問題です。セリフの直前・直後のやり取りに文脈上のヒントが100%存在するため、その前後の論理展開に集中しましょう。' },
      { title: '3. ビジュアル（図表・グラフィック）問題の攻略', content: '問題用紙に印刷された地図、価格表、間取り図、スケジュール表などと音声の情報を組み合わせて解く問題です。最大のポイントは「図表そのもののデータを先読みすること」。音声では図表に書いてある文字がそのまま発話されず、別のデータが述べられるため、対比しながら聴く必要があります。' }
    ],
    sectionsEn: [
      { title: 'Overview of Part 3', content: 'Part 3 features 39 questions based on conversational interactions between two or three speakers. Tracks are played once. Managing simultaneous listening, reading, and writing is the core challenge.' },
      { title: '1. Mastering the Crucial "Pre-reading" Technique', content: 'You must read the 3 questions and scan their options before the dialogue begins. Identifying the core targets (e.g. "What is the problem?", "Where are speakers?", "What will they do next?") primes your brain to catch answers dynamically.' },
      { title: '2. Navigating Speaker Intent Questions', content: 'These questions ask: "What does the speaker mean when they say [Quote]?" The literal quote itself is secondary. The real clue lies in the turn of speech immediately before or after the quote. Focus heavily on context changes.' },
      { title: '3. Integrating Visual Graphics Successfully', content: 'Graphic tasks combine visual data (maps, schedules, invoices) with audio cues. Standard trap: the audio will mention peripheral items, but the key is to match the audio fact with the corresponding column in the chart.' }
    ],
    faq: [
      { q: '音声が流れている間、メモを取ってもいいですか？', a: 'TOEICの公式ルールでは、問題用紙へのメモ書きやマークシートへの仮マークは一切禁止されています。メモを取ろうとするとリスニングのリズムが完全に崩れるため、記憶と先読みに徹するトレーニングを行いましょう。' },
      { q: '先読みのペースが崩れて、会話文の最中に次の問題が読まれてしまいます。', a: 'アジェンダや前の会話の設問を読み上げている時間（約30秒）は、マークを済ませて「次の会話の3つの設問を先読みする時間」として使いましょう。これが一度でも崩れたら、設問文だけを素早くスキャンする簡易先読みに切り替えてください。' }
    ],
    faqEn: [
      { q: 'Am I allowed to take notes during the audio playback?', a: 'No. The official TOEIC guidelines strictly prohibit making any markings or notes on the test sheets. Note-taking disrupts your auditory flow. Practice locking details purely in short-term memory.' },
      { q: 'What should I do if my pre-reading rhythm breaks?', a: 'During the 30-second question-reading gap, you should already be scanning the next group of questions. If you fall behind, skip reading the detailed options and scan only the bold question stems to regain your footing.' }
    ],
    demoQuestions: [
      {
        question: '【Dialogue】\nM1: Hi, Sarah. Did you finish preparing the slides for the client meeting this afternoon?\nW1: Yes, but I noticed our projector is flickering again. I am worried it might stop working during the presentation.\nM1: Really? I thought the IT department fixed it last week. Let\'s borrow the one from the conference room B just in case.\n\nQuestion: What is the woman concerned about?',
        choices: [
          'A schedule conflict with a client.',
          'An equipment malfunction during the meeting.',
          'The accuracy of the presentation data.',
          'The availability of the conference room B.'
        ],
        answers: ['An equipment malfunction during the meeting.'],
        explanation: {
          ja: '女性が「projector is flickering again (プロジェクターがまたちらついている)」「might stop working during the presentation (プレゼン中に動かなくなるかもと心配だ)」と述べているため、「会議中の機器の不具合（equipment malfunction）」が正解です。',
          en: 'The woman expresses concern that the projector might stop working, which translates directly to an "equipment malfunction".'
        }
      },
      {
        question: '【Dialogue】\nBased on the conversation above, what does the man suggest doing?',
        choices: [
          'Rescheduling the client meeting.',
          'Asking the IT department for immediate help.',
          'Borrowing a projector from another room.',
          'Postponing the presentation slides preparation.'
        ],
        answers: ['Borrowing a projector from another room.'],
        explanation: {
          ja: '男性が「Let\'s borrow the one from the conference room B (会議室Bから借りよう)」と提案しているため、「別の部屋からプロジェクターを借りる（Borrowing a projector from another room）」が正解です。',
          en: 'The man explicitly proposes to "borrow the one from the conference room B", which matches borrowing from another room.'
        }
      },
      {
        question: '【Dialogue】\nWhen will the meeting take place?',
        choices: ['This afternoon', 'Tomorrow morning', 'Next week', 'Yesterday evening'],
        answers: ['This afternoon'],
        explanation: {
          ja: '男性が最初の発言で「the client meeting this afternoon (今日の午後のクライアントミーティング)」と述べているため、「今日の午後（This afternoon）」が正解です。',
          en: 'The opening line explicitly mentions "the client meeting this afternoon".'
        }
      },
      {
        question: '【Dialogue】\nW1: John, do you know if the new shipping policy has taken effect yet?\nM1: Yes, it started on May 1st. Standard shipments now take three days instead of five, which is great for customer satisfaction.\nW1: Excellent. I need to update the delivery information on our official website so our clients are aware.\n\nQuestion: What is the main topic of the conversation?',
        choices: [
          'A change in the company\'s delivery policy.',
          'A promotion of a new customer service manager.',
          'A redesign of the official website layout.',
          'A delay in shipping some customer orders.'
        ],
        answers: ['A change in the company\'s delivery policy.'],
        explanation: {
          ja: '新しい配送方針（shipping policy / delivery policy）についての会話であり、発送期間が5日から3日に短縮された変更について話しているため、「会社の配送方針の変更」が正解です。',
          en: 'The speakers discuss the new "shipping policy" taking effect, which corresponds to a "change in the company\'s delivery policy".'
        }
      },
      {
        question: '【Dialogue】\nWhat will the woman probably do next?',
        choices: [
          'Send a package to a client.',
          'Update content on a website.',
          'Draft a customer satisfaction survey.',
          'Hire a new web developer.'
        ],
        answers: ['Update content on a website.'],
        explanation: {
          ja: '女性が最後に「I need to update the delivery information on our official website (公式ウェブサイトの配送情報を更新する必要がある)」と述べているため、「ウェブサイト上のコンテンツを更新する」が正解です。',
          en: 'The woman states she needs to "update the delivery information on our official website", which maps to updating website content.'
        }
      },
      {
        question: '【Dialogue (3-person + Graphic)】\n[Graphic: Corporate Luncheon Seating Plan]\n- Table 1: Marketing Department\n- Table 2: Sales Department\n- Table 3: Product Development Team\n- Table 4: Human Resources Department\n\n【Conversation】\nM1 (John): Hi, Karen. Have you assigned the tables for the annual corporate luncheon tomorrow?\nW1 (Karen): Yes, John. I aligned them by department. But I just heard we have a guest speaker from the AI tech consulting firm joining us.\nM2 (Steve): That’s correct, Karen. Since they are partnering on our new software release, they should sit with the division in charge of our core engineering.\nW1 (Karen): Right. That would be the Product Development team at Table 3, then.\nM1 (John): Wait, Steve, isn’t the Product Development team hosting them in a private seminar in the afternoon? They might want some variety. But actually, no, having them sit together for lunch is best for coordination.\nW1 (Karen): Okay, I will put the guest speaker there.\n\n【Question 1】What are the speakers mainly discussing?',
        choices: [
          'The agenda for an upcoming technology seminar.',
          'Assigning seating tables for a corporate luncheon.',
          'The release schedule of a new software application.',
          'Hiring a new consultant for the engineering team.'
        ],
        answers: ['Assigning seating tables for a corporate luncheon.'],
        explanation: {
          ja: '会話の冒頭でJohnが「Have you assigned the tables for the annual corporate luncheon tomorrow? (明日の社内昼食会のテーブルの割り当ては決まりましたか？)」と聞いており、昼食会の席順の割り当てが主な話題なので、「昼食会の席順割り当て」が正解です。',
          en: 'The opening question "Have you assigned the tables for the annual corporate luncheon..." clearly establishes that the speakers are discussing seating arrangements for the luncheon.'
        }
      },
      {
        question: '【Dialogue (3-person + Graphic)】\nLook at the graphic. Which table will the guest speaker most likely sit at?',
        choices: [
          'Table 1',
          'Table 2',
          'Table 3',
          'Table 4'
        ],
        answers: ['Table 3'],
        explanation: {
          ja: 'Steveがゲストスピーカーは「our core engineering (基幹開発)」を担当する部門と同席すべきだと提案し、それに対してKarenが「That would be the Product Development team at Table 3, then. (それならテーブル3の製品開発チームですね)」と答えており、全員がそれに同意しているため、「Table 3」が正解です。',
          en: 'Steve suggests seating the speaker with the team in charge of "core engineering," and Karen identifies this as the "Product Development team at Table 3." The group agrees on this table.'
        }
      },
      {
        question: '【Dialogue (3-person + Graphic)】\nWhat is the Product Development team scheduled to do in the afternoon?',
        choices: [
          'Host a private seminar for the guest speaker.',
          'Finalize the seating charts for the luncheon.',
          'Coordinate a software release with the sales team.',
          'Interview a new engineering candidate.'
        ],
        answers: ['Host a private seminar for the guest speaker.'],
        explanation: {
          ja: 'Johnが「isn’t the Product Development team hosting them in a private seminar in the afternoon? (製品開発チームは午後に彼らを招いてプライベートセミナーを開催するのではなかったか？)」と述べているため、「ゲストスピーカー向けのプライベートセミナーを主催する（Host a private seminar...）」が正解です。',
          en: 'John mentions that the Product Development team is "hosting them in a private seminar in the afternoon," which directly supports this option.'
        }
      }
    ],
    course: 'toeic', category: 'part3'
  },
  'toeic-part4': {
    title: 'TOEIC Part 4 (説明文問題) 完全攻略ガイド — 5問無料練習',
    titleEn: 'TOEIC Part 4 (Talks) Guide — 5 Free Questions',
    desc: 'TOEIC Part 4の1人による長文説明問題を徹底攻略。アナウンス、電話メッセージ、広告などの定番構成パターンと先読み技術。',
    descEn: 'Master TOEIC Part 4 Talks: parsing public announcements, automated phone messages, and radio advertisements with 5 free practice questions.',
    emoji: '📢',
    color: '#e67e22',
    sections: [
      { title: 'TOEIC Part 4 の概要', content: 'Part 4は、1人のスピーカーによるニュース放送、公共のアナウンス、電話の音声メッセージ、宣伝広告などの短い説明文（トーク）を聴き、問題用紙に印刷された3つの設問に答えるリスニングセクションです（全30問）。対話形式ではないため、一気に情報が流れる「スピード感」への対応が鍵になります。' },
      { title: '1. トークの種類（ジャンル）を冒頭のアナウンスで予測する', content: '各トークが始まる前に「Questions 71 through 73 refer to the following advertisement.」のようなナレーションが流れます。この最後の単語（advertisement = 広告、announcement = アナウンス、telephone message = 電話メッセージ等）を聴き取ることで、トークの全体構成（起承転結）を事前に予測できます。' },
      { title: '2. 定番の「メッセージ構成（テンプレート）」を頭に入れる', content: '多くのトークは展開パターンが決まっています。例えば【電話メッセージ】であれば、「1. 自己紹介と目的」「2. 発生した問題や要件の伝達」「3. 今後のアクションの指示」という順番で話が進みます。この流れを知っておくだけで、情報のキャッチ率が格段に上がります。' },
      { title: '3. 先読みを崩さず、マークは「音声が流れている間」に終わらせる', content: 'Part 3と同様に、先読みが命です。トークの音声が終わった瞬間にはすでに3つの答えを決め、ナレーターが設問を読み上げている時間は「次のトークの設問3つを先読みする時間」として使いましょう。マークシートを丁寧に塗る時間は後回しにするか、一瞬で終わらせるリズムを確立してください。' }
    ],
    sectionsEn: [
      { title: 'Overview of Part 4', content: 'Part 4 features 30 questions based on monologues delivered by a single speaker. Formats include public broadcasts, store announcements, voicemails, and commercial ads. Tracking long single-narrator flows is the core challenge.' },
      { title: '1. Predicting Text Formats via Opening Prompts', content: 'Pay attention to the brief intro track (e.g. "...refer to the following report."). Identifying the format (report, speech, advertisement, message) allows your brain to deploy preset listening templates for each text genre.' },
      { title: '2. Internalizing Common Monologue Structures', content: 'Standard patterns govern each genre. A "voicemail" typically unfolds as: 1. Identification & purpose, 2. The core issue or schedule modification, 3. Call-to-action or instructions. Anticipating this sequence guarantees easy information capture.' },
      { title: '3. Dynamic Answering Pace & Rigid Pre-reading Cycles', content: 'Maintain a strict rhythm. Lock in your three answers before the monologue audio completely stops. Use the speaker\'s reading of the questions solely to analyze the next three stems. Never linger on completed sections.' }
    ],
    faq: [
      { q: 'Part 3とPart 4の最大の違いは何ですか？', a: '声の交代（話し手の切り替わり）がない点です。Part 3では「男女の会話」なので声の変化が論理の境界線になりますが、Part 4は1人で話し続けるため、接続詞（However, Therefore, Next, Finally 等）が段落の切り替えを示す重要なサインになります。' },
      { q: '広告トーク（Advertisement）で特に出やすい問題は？', a: '「何が宣伝されていますか？（商品・サービス名）」「どんな特典がありますか？（割引やプレゼント等）」「リスナーがすべきことは？（店舗訪問やウェブでの予約等）」の3点セットが非常に多いです。これらを意識して聴きましょう。' }
    ],
    faqEn: [
      { q: 'What is the biggest operational difference from Part 3?', a: 'The lack of speaker transitions. In Part 3, voice changes mark subject boundaries. In Part 4, you must rely entirely on transition adverbs ("Furthermore," "However," "Currently," "Finally") to track thematic shifts.' },
      { q: 'What are the highly targeted points in advertisement monologues?', a: 'Typically, the trio of questions focuses on: 1. The target product/service, 2. The promotional incentive (discount, free trial), and 3. The call-to-action (visiting a URL, signing up today).' }
    ],
    demoQuestions: [
      {
        question: '【Monologue (Announcement)】\nAttention, passengers traveling to Chicago on flight UA402. Due to heavy air traffic, our departure time has been delayed by 40 minutes. We will now begin boarding at gate 15 at 2:30 p.m. We apologize for any inconvenience caused.\n\nQuestion: What is the purpose of the announcement?',
        choices: [
          'To announce a change in boarding gate.',
          'To inform passengers of a flight delay.',
          'To advertise a new route to Chicago.',
          'To explain luggage regulations.'
        ],
        answers: ['To inform passengers of a flight delay.'],
        explanation: {
          ja: '「departure time has been delayed by 40 minutes (出発時間が40分遅れています)」と述べているため、「飛行機の遅延を乗客に伝えること」が正解です。',
          en: 'The announcement states "departure time has been delayed," which corresponds directly to informing passengers of a flight delay.'
        }
      },
      {
        question: '【Monologue (Announcement)】\nWhere is flight UA402 heading?',
        choices: ['To Gate 15', 'To Chicago', 'To New York', 'To UA402'],
        answers: ['To Chicago'],
        explanation: {
          ja: '「passengers traveling to Chicago (シカゴへご旅行中のお客様)」と述べているため、目的地は「シカゴ（Chicago）」が正解です。',
          en: 'The monologue opens by addressing "passengers traveling to Chicago," which identifies the destination.'
        }
      },
      {
        question: '【Monologue (Announcement)】\nAt what time will boarding now begin?',
        choices: ['At 2:30 p.m.', 'At 12:00 p.m.', 'In 15 minutes', 'At 2:40 p.m.'],
        answers: ['At 2:30 p.m.'],
        explanation: {
          ja: '「We will now begin boarding at gate 15 at 2:30 p.m.」と明記されているため、「午後2時30分（2:30 p.m.）」が正解です。',
          en: 'The speaker explicitly states that boarding will begin "at 2:30 p.m.".'
        }
      },
      {
        question: '【Monologue (Advertisement)】\nLooking for a reliable way to learn a new language? Try LingoFlex today! Our award-winning mobile application offers customized daily lessons designed by experts. Sign up this week and get a free 14-day trial period. Simply visit lingoflex.com to get started.\n\nQuestion: What product is being advertised?',
        choices: [
          'A language learning mobile application.',
          'A professional translation device.',
          'A custom dictionary for business travel.',
          'An online tutoring service.'
        ],
        answers: ['A language learning mobile application.'],
        explanation: {
          ja: '「language learning mobile application (言語学習モバイルアプリ)」について紹介しているため、それが正解です。',
          en: 'The advertisement promotes "LingoFlex," described as a "language learning mobile application."'
        }
      },
      {
        question: '【Monologue (Advertisement)】\nWhat incentive is offered for signing up this week?',
        choices: [
          'A 50% discount on annual plans.',
          'A free 14-day trial period.',
          'A free language textbooks bundle.',
          'Access to live group sessions.'
        ],
        answers: ['A free 14-day trial period.'],
        explanation: {
          ja: '「get a free 14-day trial period (14日間の無料お試し期間を提供する)」と述べているため、それが正解です。',
          en: 'The speaker offers "a free 14-day trial period" as a direct incentive for signing up this week.'
        }
      },
      {
        question: '【Monologue (Voicemail)】\nHello, this is Richard from Apex Electronics. I am calling regarding your order for the custom office desk. We had scheduled delivery for this Thursday, but unfortunately, our primary logistics truck is undergoing urgent repairs. **We do have a backup van, but it only operates on weekends.** I wanted to check if you would be available for delivery this Saturday morning instead. Please call me back at 555-0192 to let me know if this works.\n\n【Question 1】Who most likely is the speaker?',
        choices: [
          'A shipping coordinator at a logistics company.',
          'A salesperson at a furniture and electronics retailer.',
          'An office manager scheduling a meeting.',
          'A mechanic repairing a delivery truck.'
        ],
        answers: ['A salesperson at a furniture and electronics retailer.'],
        explanation: {
          ja: '話者は「Richard from Apex Electronics (エイペックス電子のリチャード)」と自己紹介し、「your order for the custom office desk (ご注文のオフィスデスク)」と述べているため、「家具・電子機器の小売店の販売員（A salesperson at a furniture and electronics retailer）」が正解です。',
          en: 'The speaker introduces himself as being from "Apex Electronics" calling about the customer\'s order for a "custom office desk," which fits a furniture/electronics retailer employee.'
        }
      },
      {
        question: '【Monologue (Voicemail)】\nWhat does the speaker imply when he says, "We do have a backup van, but it only operates on weekends."?',
        choices: [
          'The company plans to purchase additional vehicles.',
          'A weekday delivery is not currently possible.',
          'The delivery will be delayed until next week.',
          'Extra fees will be charged for Saturday shipments.'
        ],
        answers: ['A weekday delivery is not currently possible.'],
        explanation: {
          ja: '話者は、主な配送トラックが故障中（undergoing repairs）であり、「代替バンはあるが週末しか運行しない」と述べることで、本来予定していた木曜日などの「平日の配送が不可能であること」を暗に伝えています。したがって、「平日の配送は不可能である」が正解です。',
          en: 'By stating that their primary truck is in repair and their only backup van "only operates on weekends," the speaker is implying that they cannot make a delivery on a weekday, paving the way for suggesting Saturday.'
        }
      },
      {
        question: '【Monologue (Voicemail)】\nWhat does the speaker request the listener do?',
        choices: [
          'Visit a local retail shop.',
          'Provide a secondary phone number.',
          'Submit a new order online.',
          'Call back to confirm a delivery date.'
        ],
        answers: ['Call back to confirm a delivery date.'],
        explanation: {
          ja: '話者が最後に「Please call me back at 555-0192 to let me know if this works (これで問題ないか、555-0192まで折り返しお電話ください)」と述べているため、「配送日を確認するために折り返し電話する」が正解です。',
          en: 'The speaker concludes by asking the listener to "Please call me back... to let me know if this works," requesting a return call to confirm the Saturday plan.'
        }
      }
    ],
    course: 'toeic', category: 'part4'
  },
  'toeic-part5': {
    title: 'TOEIC Part 5 (短文穴埋め) 完全攻略ガイド — 5問無料練習',
    titleEn: 'TOEIC Part 5 (Incomplete Sentences) Guide — 5 Free Questions',
    desc: 'TOEIC Part 5の品詞、動詞の形、前置詞・接続詞、語彙問題を徹底攻略。5問の無料練習問題と詳細解説付き。',
    descEn: 'Master TOEIC Part 5: Parts of speech, verb tenses, prepositions, and vocabulary with 5 free practice questions and full explanations.',
    emoji: '📝',
    color: '#3498db',
    sections: [
      { title: 'TOEIC Part 5 の概要', content: 'Part 5は短文の中にある空所に最も適切な語句を4つの選択肢から選ぶ問題です（全30問）。文法知識と語彙力がストレートに試されます。' },
      { title: '1. 品詞問題の秒速攻略（全体の約40%）', content: '空所の前後の単語を見るだけで、意味を翻訳せずに解ける問題です。接尾辞（-ment, -tion, -ly, -tive など）を覚えて、名詞・動詞・形容詞・副詞を素早く見極めましょう。' },
      { title: '2. 前置詞 vs 接続詞の判別ルール', content: '空所の後ろが「名詞句」なら前置詞（despite, because of）、「主語＋動詞」なら接続詞（although, because）を選びます。このルールだけで数問確実に得点できます。' },
      { title: '3. 理想の時間配分', content: '高得点の鍵は「1問あたり20秒以内」で解くこと。全30問を10分以内に終わらせ、Part 7（読解）に60分以上を残すことが最重要戦略です。' }
    ],
    sectionsEn: [
      { title: 'Overview of Part 5', content: 'Part 5 consists of 30 multiple-choice questions testing grammar and vocabulary. The goal is to choose the best option to complete a short sentence.' },
      { title: '1. Solving Parts of Speech in Seconds', content: 'About 40% of Part 5 questions can be solved without translating the whole sentence. Check the words before and after the blank to determine whether a noun, verb, adjective, or adverb is required.' },
      { title: '2. Preposition vs Conjunction Rule', content: 'If the blank is followed by a noun phrase, choose a preposition (e.g. despite, due to). If followed by a subject + verb clause, choose a conjunction (e.g. although, because).' },
      { title: '3. Ideal Time Management', content: 'Target under 20 seconds per question. Finish all 30 questions within 10 minutes to save crucial time for Part 7 reading passages.' }
    ],
    faq: [
      { q: 'Part 5のスコアを急ぎで上げるには？', a: '品詞問題と文法問題を最優先で練習してください。語彙問題より覚えるルールが少ないため、短期間での得点アップが可能です。' },
      { q: '知らない単語が出たらどうする？', a: '文法問題（品詞や時制など）であれば、単語の意味が分からなくても正解できます。語彙問題で完全に分からなければ、悩まずにすぐどれかを選んで進みましょう。' }
    ],
    faqEn: [
      { q: 'How can I quickly improve my Part 5 score?', a: 'Focus heavily on Parts of Speech and Grammar rules. They require less memorization than vocabulary questions and offer faster returns.' },
      { q: 'What if I encounter unfamiliar words?', a: 'For grammar-based questions, you can often find the correct answer purely by syntax. If it is a pure vocabulary question and you have no idea, pick one quickly and move on.' }
    ],
    demoQuestions: [
      { question: 'The board of directors approved the _______ budget proposal at yesterday’s emergency meeting.', choices: ['revise', 'revision', 'revised', 'revising'], answers: ['revised'], explanation: { ja: '空所の後の名詞「budget proposal」を修飾するのに適した形容詞の役割をする過去分詞「revised (改訂された)」が正解です。', en: 'The past participle "revised" acts as an adjective to modify the noun phrase "budget proposal".' } },
      { question: 'Mr. Tanaka managed to complete the quarterly financial review _______ the extremely tight deadline.', choices: ['although', 'despite', 'because', 'whereas'], answers: ['despite'], explanation: { ja: '空所の後ろが名詞句「the extremely tight deadline」なので、前置詞の「despite（〜にもかかわらず）」が正解です。', en: 'Since the blank is followed by a noun phrase, the preposition "despite" is the correct choice.' } },
      { question: 'Please submit your travel reimbursement requests _______ by the end of the business day on Friday.', choices: ['promptly', 'prompt', 'promptness', 'prompted'], answers: ['promptly'], explanation: { ja: '動詞「submit」を修飾する副詞「promptly (迅速に)」が正解です。', en: 'The adverb "promptly" is required to modify the verb "submit".' } },
      { question: 'The newly hired marketing manager plans to _______ a brand new digital promotional campaign next month.', choices: ['launch', 'prevent', 'recruit', 'negotiate'], answers: ['launch'], explanation: { ja: '文脈上、キャンペーンを「開始する、立ち上げる（launch）」が最も適切です。', en: 'Contextually, "launch" (to start or introduce a campaign) is the most appropriate verb.' } },
      { question: 'Subscribers who wish to _______ their monthly magazine delivery address can do so easily on our website.', choices: ['alter', 'remain', 'occur', 'consist'], answers: ['alter'], explanation: { ja: '住所を「変更する（alter）」が文脈上最も適切です。', en: '"Alter" (to change or modify) is the only verb that fits the context of updating a delivery address.' } },
      { question: 'Due to the sudden _______ of the department manager, the scheduled board meeting has been postponed.', choices: ['depart', 'departure', 'departed', 'departs'], answers: ['departure'], explanation: { ja: '空所の前の所有格「sudden (形容詞)」の修飾を受け、前置詞 of の前に置かれる名詞「departure (出発、退職：接尾辞 -ure)」が正解です。', en: 'The noun "departure" (identified by the suffix "-ure") is required after the adjective "sudden" to serve as the object of the preposition "Due to".' } },
      { question: 'The executive committee highly praised Ms. Smith for her _______ contribution to the charity project.', choices: ['valuable', 'value', 'valuation', 'valuably'], answers: ['valuable'], explanation: { ja: '名詞「contribution」を前から修飾するのに最も適した形容詞「valuable (価値のある：接尾辞 -able)」が正解です。', en: 'The adjective "valuable" (marked by the suffix "-able") is required to modify the noun "contribution" that follows.' } },
      { question: 'The software upgrade was completed successfully, allowing users to navigate the system more _______.', choices: ['efficiency', 'efficient', 'efficiently', 'efficacious'], answers: ['efficiently'], explanation: { ja: '動詞「navigate」を修飾するための副詞「efficiently (効率的に：接尾辞 -ly)」が正解です。', en: 'The adverb "efficiently" (ending in the suffix "-ly") is required to modify the action verb "navigate".' } },
      { question: 'The research division must _______ analyze the laboratory results before compiling the final report.', choices: ['system', 'systematic', 'systematically', 'systematize'], answers: ['systematically'], explanation: { ja: '助動詞 must と動詞 analyze の間に入って動詞を修飾する副詞「systematically (体系的に：接尾辞 -ly)」が正解です。', en: 'The adverb "systematically" is needed between the auxiliary verb "must" and the main verb "analyze" to modify the action.' } },
      { question: 'The company’s main objective is to _______ the production process in order to reduce operational costs.', choices: ['simplify', 'simplification', 'simple', 'simpler'], answers: ['simplify'], explanation: { ja: '不定詞の「to」の直後に置かれて動詞の原形となる「simplify (単純化する：接尾辞 -ify)」が正解です。', en: 'The verb "simplify" (ending with the verb suffix "-ify") is required after the infinitive marker "to" to function as a verb.' } },
      { question: 'The local library is a quiet facility _______ scholars can conduct their academic research undisturbed.', choices: ['which', 'where', 'whose', 'that'], answers: ['where'], explanation: { ja: '空所の後ろの文（scholars can conduct...）が「主語＋他動詞＋目的語」の【完全な文】であり、先行詞が場所（facility）なので、関係副詞の「where」が正解です。', en: 'Since the clause following the blank is structurally complete ("subject + verb + object") and the antecedent is a place ("facility"), the relative adverb "where" is correct. "Which" would require an incomplete clause.' } },
      { question: 'The client signed the contract _______ was drafted by our legal department after weeks of negotiations.', choices: ['which', 'where', 'when', 'who'], answers: ['which'], explanation: { ja: '空所の後ろが動詞「was drafted」で始まる【不完全な文（主語がない）】であり、先行詞が事物の「contract」なので、主格の関係代名詞「which」（または that）が正解です。関係副詞 where/when は後ろに完全な文を要求するため不可です。', en: 'The clause following the blank is incomplete (lacking a subject, starting with the verb "was drafted"). Since the antecedent is an inanimate object ("contract"), the subjective relative pronoun "which" is the correct choice.' } },
      { question: 'July is the peak season _______ tourists from all over the world visit the beautiful coastal resorts.', choices: ['which', 'when', 'where', 'who'], answers: ['when'], explanation: { ja: '空所の後ろの文が「主語＋他動詞＋目的語」の【完全な文】であり、先行詞が時間を表す「season」なので、関係副詞の「when」が正解です。', en: 'The clause after the blank is complete, and the antecedent refers to a time ("season"). Therefore, the relative adverb "when" is the correct choice.' } },
    ],
    course: 'toeic', category: 'part5'
  },
  'toeic-part6': {
    title: 'TOEIC Part 6 (長文穴埋め) 攻略ガイド — 5問無料練習',
    titleEn: 'TOEIC Part 6 (Text Completion) Guide — 5 Free Questions',
    desc: 'メールやレターの中の空所を補うPart 6。文脈問題、時制、文挿入問題を自律的に攻略するコツ。',
    descEn: 'Master TOEIC Part 6 (Text Completion) including context clues, verb tenses, and sentence insertion with 5 free practice questions.',
    emoji: '📄',
    color: '#9b59b6',
    sections: [
      { title: 'TOEIC Part 6 の概要', content: 'Part 6は4つの長文の中にそれぞれ4つの空所があり、合計16問が出題されます。文法だけでなく、文章全体の流れを理解する文脈把握力が問われます。' },
      { title: '1. 文挿入問題の攻略法', content: '空所の前後にある文の「代名詞（it, they, this 等）」や「接続副詞（however, therefore 等）」に注目します。これらと論理的に繋がる文を選ぶのが正解の鉄則です。' },
      { title: '2. 文脈に依存する「時制」問題', content: 'Part 5とは異なり、空所のある1文だけでは時制が決まらないことがあります。文書の日付や、前後の文の時制（過去の出来事を報告しているのか、未来の予定を述べているのか）を確認しましょう。' },
      { title: '3. 理想の時間配分', content: '目標は1つの長文あたり2分（全16問で8分）。文章をダラダラと読まず、空所の前後を素早くスキャンし、必要に応じて前後1文を精読しましょう。' }
    ],
    sectionsEn: [
      { title: 'Overview of Part 6', content: 'Part 6 features 4 reading passages with 4 blanks each (16 questions total). It tests your ability to comprehend both grammar and the overall context of a passage.' },
      { title: '1. Strategy for Sentence Insertion', content: 'Look closely at pronouns (it, they, this) and transition words (however, therefore) in the surrounding sentences to identify logical connections.' },
      { title: '2. Tense Questions in Context', content: 'Unlike Part 5, verb tenses often depend on the context of the whole text. Check the email date or neighboring sentences to see if it reports past events or describes future plans.' },
      { title: '3. Time Target', content: 'Aim for 2 minutes per passage (8 minutes total for all 16 questions). Scan quickly and read intensively only when clues require paragraph-wide context.' }
    ],
    faq: [
      { q: 'Part 6は全文を読むべきですか？', a: '基本的には全文を読むことをお勧めします。特に文脈問題や文挿入問題は、周囲の文脈を正しく把握していないと誤答しやすいため、素早く全体を読み進めるのが安全です。' },
      { q: '文挿入問題に時間がかかりすぎてしまいます。', a: '選択肢を読む前に「ここにはどんなニュアンスの文が入るべきか」を予想しましょう。選択肢に惑わされる時間を大幅に減らせます。' }
    ],
    faqEn: [
      { q: 'Should I read the entire passage in Part 6?', a: 'Yes, it is highly recommended. Context-dependent questions and sentence insertions are prone to traps if you skip sentences, so read quickly but thoroughly.' },
      { q: 'The sentence insertion questions take too much time.', a: 'Before looking at the options, try to predict what kind of information should go in the blank. This prevents being misled by distractor options.' }
    ],
    demoQuestions: [
      { question: '【E-mail】Dear valued customers, we are excited to announce that our grand renovation project is _______ complete.', choices: ['final', 'finally', 'finalized', 'finalizing'], answers: ['finally'], explanation: { ja: '「ついに完成した」という意味を表す副詞の「finally」が正解です。形容詞「complete」を修飾します。', en: 'The adverb "finally" is required to modify the adjective "complete".' } },
      { question: '【E-mail】The store _______ on June 1st with a completely updated product catalog.', choices: ['reopened', 'reopens', 'will reopen', 'had reopened'], answers: ['will reopen'], explanation: { ja: '文脈上、来月の予定を述べているため未来形「will reopen」が正解です。', en: 'Based on the context of announcing an upcoming event, the future tense "will reopen" is the correct choice.' } },
      { question: '【E-mail】To celebrate this special occasion, we are offering an exclusive 20% discount on all purchases during the first week. _______.', choices: ['We look forward to welcoming you soon.', 'Please note that our prices will increase.', 'The store manager is currently unavailable.', 'We regret to inform you of the delay.'], answers: ['We look forward to welcoming you soon.'], explanation: { ja: '割引のアナウンスの後に続く、顧客を歓迎する結びの言葉として「皆様のご来店を心よりお待ちしております」が最も適切です。', en: 'A welcoming closing statement fits perfectly after announcing store updates and promotional discounts.' } },
      {
        question: '【E-mail】Thank you for your _______ support over the years.',
        choices: ['continue', 'continual', 'continued', 'continually'],
        answers: ['continued'],
        explanation: {
          ja: '「長年の継続的なご支援」を意味する表現として、形容詞的に名詞を修飾する過去分詞「continued」が正解です。',
          en: 'The past participle "continued" functions as an adjective to modify "support" (continued support).'
        }
      },
      {
        question: '【E-mail】We promise to keep providing you with the best _______ service.',
        choices: ['possible', 'possibly', 'possibility', 'impossible'],
        answers: ['possible'],
        explanation: {
          ja: '「best possible service (可能な限り最高のサービス)」という形容詞用法が正解です。',
          en: 'The adjective "possible" is used after a superlative noun phrase to mean "the best service that is achievable".'
        }
      },
      {
        question: '【Memo】To all employees: Please be advised that the main parking garage will undergo a major resurfacing project starting next Monday. During this two-week period, the entire garage will be closed. _______, all staff members are requested to park their vehicles in the temporary lot located behind the sports complex.\n\n【Question 1 (Logic Connector)】Choose the best option for the blank.',
        choices: ['Conversely', 'Consequently', 'Otherwise', 'Besides'],
        answers: ['Consequently'],
        explanation: {
          ja: '「駐車場が閉鎖される」という原因の直後に置かれ、「【結果として】、すべての職員は臨時駐車場に駐車してください」という因果関係を導くため、接続副詞の「Consequently (したがって、結果として)」が正解です。Conversely (逆に)、Otherwise (さもなければ)、Besides (それに加えて) は文脈上合いません。',
          en: 'The blank links the cause (closure of the main parking garage) to the logical effect (request for staff to park in the temporary lot). Therefore, the causal transition adverb "Consequently" is the correct choice.'
        }
      },
      {
        question: '【Memo】We have secured a temporary parking space behind the sports complex. _______. We appreciate your understanding as we work to improve our campus facilities.\n\n【Question 2 (Sentence Insertion)】Choose the best sentence to fill in the blank.',
        choices: [
          'Signs have been posted to guide you to this alternative area.',
          'The sports complex will be closed for maintenance next week.',
          'Parking fees will be deducted directly from your salary.',
          'All shuttle buses have been cancelled due to heavy traffic.'
        ],
        answers: ['Signs have been posted to guide you to this alternative area.'],
        explanation: {
          ja: '直前の文で「スポーツ施設の後ろに臨時駐車場（temporary parking space）を確保した」と述べているため、その案内文に直接連動する「看板が設置され、この代替エリアへご案内しています（Signs have been posted to guide you to this alternative area）」が文脈上最も適切です。他の選択肢は無関係な情報や矛盾を含んでいます。',
          en: 'The preceding sentence introduces a newly secured "temporary parking space." The sentence "Signs have been posted to guide you to this alternative area" logically flows next by explaining how employees can locate and access this specific "alternative area." Other options present unrelated or contradictory facts.'
        }
      },
      {
        question: '【Memo】We appreciate your _______ and cooperation as we work to improve our campus facilities.\n\n【Question 3 (Vocabulary)】Choose the best word for the blank.',
        choices: ['negligence', 'patience', 'complaint', 'hesitation'],
        answers: ['patience'],
        explanation: {
          ja: '工事による不便をかけることに対するお詫びと感謝を伝えるビジネスの定番表現「We appreciate your patience and cooperation (皆様のご理解とご協力に感謝いたします / 直訳：ご辛抱とご協力に感謝します)」を構成する「patience (忍耐、辛抱)」が正解です。negligence (怠慢)、complaint (苦情)、hesitation (ためらい) は不適です。',
          en: 'In business communications regarding temporary inconveniences, the standard phrase of gratitude is "appreciate your patience and cooperation," making the noun "patience" the correct vocabulary choice.'
        }
      }
    ],
    course: 'toeic', category: 'part6'
  },
  'toeic-part7': {
    title: 'TOEIC Part 7 (長文読解) 攻略ガイド — 5問無料練習',
    titleEn: 'TOEIC Part 7 (Reading Comprehension) Guide — 5 Free Questions',
    desc: 'シングル・ダブル・トリプルパッセージの読解を完全攻略。情報のスキャニングとマルチプルハイパーリンクの解き方。',
    descEn: 'Master TOEIC Part 7: Single, Double, and Triple passages. Learn scanning techniques and how to connect information across multiple documents.',
    emoji: '📚',
    color: '#1abc9c',
    sections: [
      { title: 'TOEIC Part 7 の概要', content: 'Part 7は長文の読解セクション（全54問）。Eメール、ビジネスレター、チャット、広告、記事など多様な文書が出題されます。1つの文書を読む「シングル」から、3つの文書を紐付ける「トリプル」まであります。' },
      { title: '1. 情報スキャニングの極意', content: '全文を最初から日本語に綺麗に翻訳しながら読んでいると絶対に時間が足りなくなります。まず設問を読み、何を探すべきか（人名、日時、具体的な数値など）を明確にしてから本文をスキャンしましょう。' },
      { title: '2. 複数文書の連動（クロス・レファレンス）問題', content: 'ダブルパッセージやトリプルパッセージでは、「文書Aの条件」と「文書Bの事実」を組み合わせて初めて答えが出る問題が必ず出題されます（例: スケジュールの変更や料金割引の適用など）。' },
      { title: '3. 理想の時間配分', content: 'Part 7には最低「55分」、可能であれば「60分」を確保しましょう。1問あたり1分強のペースでテンポ良く解き進めるのが合格スコアへの絶対条件です。' }
    ],
    sectionsEn: [
      { title: 'Overview of Part 7', content: 'Part 7 consists of 54 reading comprehension questions. Text types include emails, letters, chats, ads, and news articles, divided into single, double, and triple passages.' },
      { title: '1. The Art of Scanning', content: 'Never translate word-for-word. Read the question first to know what key facts (names, dates, prices) to look for, then scan the passage rapidly to locate them.' },
      { title: '2. Cross-Referencing Multiple Passages', content: 'Multi-passage sets always feature link questions. You must connect a condition in Document A (e.g. discount policy) with a fact in Document B (e.g. order details) to deduce the correct answer.' },
      { title: '3. Ideal Pace', content: 'Allocate at least 55 to 60 minutes for Part 7. Keeping a steady pace of slightly over 1 minute per question is crucial for completing the entire exam.' }
    ],
    faq: [
      { q: '長文の最後までたどり着けずに塗り絵（あてずっぽうでマーク）になってしまいます。', a: 'Part 5・6を素早く解く（計18分以内）練習をしてください。また、Part 7内でも「情報検索問題」など解きやすい問題から優先して処理し、時間を有効に使いましょう。' },
      { q: 'トリプルパッセージが難しすぎて頭が混乱します。', a: '3つの文書すべての関連性を最初に掴んでください。例えば「1通目：製品の注文、2通目：配送遅延の通知、3通目：顧客への謝罪とお詫びのクーポン」といった関係を10秒で把握してから設問に進みます。' }
    ],
    faqEn: [
      { q: 'I always run out of time and have to blind-guess the last few passages.', a: 'Train yourself to finish Parts 5 and 6 in under 18 minutes. In Part 7, tackle the easier informational look-up questions first to secure points quickly.' },
      { q: 'Triple passages are overwhelming and confusing.', a: 'Spend 10 seconds checking the relationship between the three documents before reading the questions. (e.g. Document 1: Order -> Document 2: Delay notice -> Document 3: Refund coupon).' }
    ],
    demoQuestions: [
      {
        question: '【Passage (E-mail)】\nFrom: customer-service@apextech.com\nTo: j.miller@mail.com\nDate: October 12\nSubject: Order #98432 Update\n\nDear Mr. Miller,\nThank you for ordering the Apex Wireless Keyboard. We regret to inform you that this item is currently backordered and will not ship until October 20. If you wish to cancel your order for a full refund, please reply to this email.\n\n【Question】Why did Apex Tech send this email?',
        choices: [
          'To offer a special discount coupon.',
          'To notify a customer of a shipping delay.',
          'To confirm the cancellation of a purchase.',
          'To request feedback on a recent order.'
        ],
        answers: ['To notify a customer of a shipping delay.'],
        explanation: {
          ja: '本文に「item is currently backordered and will not ship until October 20 (現在取り寄せ中で、10月20日まで発送されません)」とあり、発送遅延を通知しているため「To notify a customer of a shipping delay」が正解です。',
          en: 'The email states that the item is backordered and shipping is delayed until Oct 20, making the second option correct.'
        }
      },
      {
        question: '【Passage (E-mail)】\nBased on the email above, when is the keyboard expected to be shipped?',
        choices: ['October 12', 'October 20', 'Immediately', 'November 1'],
        answers: ['October 20'],
        explanation: {
          ja: '本文に「will not ship until October 20 (10月20日まで発送されません)」と明記されています。',
          en: 'The text explicitly mentions that the item "will not ship until October 20".'
        }
      },
      {
        question: '【Passage (E-mail)】\nWhat can Mr. Miller do if he does not want to wait for the keyboard?',
        choices: [
          'Visit a local retail store.',
          'Reply to the email to request a refund.',
          'Call customer support immediately.',
          'Exchange it for another model.'
        ],
        answers: ['Reply to the email to request a refund.'],
        explanation: {
          ja: '「If you wish to cancel your order for a full refund, please reply to this email (注文をキャンセルして全額返金を希望される場合は、このメールにご返信ください)」とあるため、返信用メールで返金を請求できます。',
          en: 'The email instructs the customer to reply if they wish to cancel the order and receive a full refund.'
        }
      },
      {
        question: '【Passage (Notice)】\nNotice: Free shipping is automatically applied to orders over $50. Otherwise, a standard delivery fee of $5 will be added.\n\n【Question】According to the notice, how can a customer get free shipping?',
        choices: [
          'By using a promotional code.',
          'By placing an order worth more than $50.',
          'By joining a loyalty membership.',
          'By selecting express delivery.'
        ],
        answers: ['By placing an order worth more than $50.'],
        explanation: {
          ja: '「orders over $50」で送料無料とあるため、50ドルを超える注文を置くことが正解です。',
          en: 'The text states that free shipping is automatically applied to "orders over $50".'
        }
      },
      {
        question: '【Passage (Notice)】\nWhat is the standard shipping fee for orders under $50?',
        choices: ['Free', '$5', '$10', '$15'],
        answers: ['$5'],
        explanation: {
          ja: '50ドル未満の標準手数料は5ドル（a standard delivery fee of $5）とあります。',
          en: 'The notice indicates that a standard delivery fee of $5 will be added otherwise.'
        }
      },
      {
        question: '【Passage (Chat Chain)】\n[Chat Channel: Logistics Operations]\n[10:05 A.M.] John Miller: Hi team, has anyone received the package for the office supply order? It was scheduled to arrive by 10 A.M.\n[10:06 A.M.] Sarah Jenkins: I checked the front desk, but nothing has arrived yet. I will contact the courier company right now.\n[10:07 A.M.] John Miller: Thanks, Sarah. Let me know what they say. **I need those dry-erase markers before the 11 A.M. client presentation.**\n[10:08 A.M.] Sarah Jenkins: Just got off the phone with them. The courier says the driver is stuck in heavy traffic on Highway 5 but expects to arrive in 15 minutes.\n\n【Question 1】At 10:07 A.M., why does John Miller write, "I need those dry-erase markers before the 11 A.M. client presentation."?',
        choices: [
          'To complain about the quality of office supplies.',
          'To emphasize the urgency of the delivery.',
          'To cancel the scheduled client presentation.',
          'To request a different color marker.'
        ],
        answers: ['To emphasize the urgency of the delivery.'],
        explanation: {
          ja: 'Johnは「11時からのプレゼンの前にマーカーが必要だ」と記述することで、現在の注文（10時到着予定）の配達が遅れることに対する「緊急性（urgency）」を強調し、Sarahに迅速な対応を促しています。したがって、「配達の緊急性を強調すること」が正解です。',
          en: 'John mentions the upcoming 11:00 A.M. presentation to illustrate why the delayed package (scheduled for 10:00 A.M.) is critical, thereby emphasizing the urgency of the delivery.'
        }
      },
      {
        question: '【Passage (Chat Chain)】\nWhat is the status of the delivery at 10:08 A.M.?',
        choices: [
          'It has been delivered to the wrong address.',
          'It is being held at the courier’s warehouse.',
          'It has been successfully received at the front desk.',
          'It is delayed due to traffic congestion.'
        ],
        answers: ['It is delayed due to traffic congestion.'],
        explanation: {
          ja: 'Sarah Jenkinsが10:08 A.M.に「stuck in heavy traffic (酷い渋滞に巻き込まれている)」と述べているため、「交通渋滞（traffic congestion）による遅延」が正解です。',
          en: 'Sarah Jenkins explicitly states that the driver is "stuck in heavy traffic," which matches "delayed due to traffic congestion."'
        }
      },
      {
        question: '【Passage (Double Passage: Job Ad + Email)】\n[Document 1: Job Openings at Apex Solutions]\n- Software Engineer (Req: 3+ years programming experience, expert in Python)\n- Technical Writer (Req: 1+ year professional experience editing technical manuals, excellent English)\n- HR Assistant (Req: 5+ years experience in human resources, bilingual in Japanese and English)\n\n[Document 2: E-mail]\nFrom: Kenji Sato <k.sato@email.com>\nTo: recruitment@apexsolutions.com\nDate: November 15\n\nDear Recruitment Team,\nI am writing to apply for the career vacancy at your firm. I graduated with a degree in computer science last year and have been working as an assistant programmer for 6 months using Python. However, since my English is near-native, I have also spent the last two years editing technical user manuals for a small software startup.\n\n【Question】Based on both documents, which position is Mr. Sato most qualified for?',
        choices: [
          'Software Engineer',
          'Technical Writer',
          'HR Assistant',
          'None of the above'
        ],
        answers: ['Technical Writer'],
        explanation: {
          ja: 'Kenji Satoの経歴を分析します。Software Engineerは3年以上のプログラミング経験が必要ですが、彼は6ヶ月しかありません。HR Assistantは5年以上の人事経験が必要ですが、彼は人事経験がありません。一方、Technical Writerは「1年以上の技術マニュアル編集経験」を求めており、彼は「過去2年間、技術的なユーザーマニュアルを編集していた」ためこの条件を満たし、さらに英語力も「near-native」なので最適任です。したがって、「Technical Writer」が正解です。',
          en: 'Let\'s analyze Mr. Sato\'s credentials: for "Software Engineer," he only has 6 months of experience (fails 3+ years req). For "HR Assistant," he has no HR experience (fails 5+ years req). For "Technical Writer," the requirement is "1+ year experience editing technical manuals," and Mr. Sato has "spent the last two years editing technical user manuals" with near-native English. Thus, he qualifies for "Technical Writer."'
        }
      },
      {
        question: '【Passage (Triple Passage: Chart + Email + Announcement)】\n[Document 1: Conference Room Rates & Capacity]\n- Room 101: Capacity 50 / Rate: $100 per hour\n- Room 102: Capacity 100 / Rate: $150 per hour\n- Room 103: Capacity 150 / Rate: $200 per hour\n- Room 104: Capacity 200 / Rate: $250 per hour\n\n[Document 2: E-mail]\nFrom: Marketing Director\nTo: Facility Coordinator\nDate: June 1\nSubject: Room Reservation for June 15\n\nHi. We need to book the largest possible conference room that costs under $220 per hour for our corporate training session on June 15. We expect approximately 120 attendees.\n\n[Document 3: Internal Memo]\nAttention all staff: Due to a schedule conflict with an executive board meeting, the room booked by the Marketing team on June 15 has been upgraded to the next larger available room at no additional cost to their department.\n\n【Question】Which conference room will the Marketing team actually use on June 15?',
        choices: [
          'Room 101',
          'Room 102',
          'Room 103',
          'Room 104'
        ],
        answers: ['Room 104'],
        explanation: {
          ja: '3つの文書を精緻に連動させます。まず文書2で、マーケティングチームは「1時間あたり220ドル未満で、最も大きい会議室」を求めています。文書1の料金表を参照すると、220ドル未満の部屋は Room 101 ($100), Room 102 ($150), Room 103 ($200) です。この中で「最も大きい（最大定員）」の部屋は Room 103 (定員150) です（120人の参加予定にも合致します）。よって当初予約されたのは Room 103 です。しかし、文書3のメモにより、「次のより大きな会議室 (the next larger available room) に無償アップグレードされた」とあるため、Room 103の次に大きい「Room 104」を実際に使用することになります。したがって、「Room 104」が正解です。',
          en: 'Let\'s cross-reference the three documents: 1. From Doc 2, the team wants the "largest possible conference room that costs under $220 per hour" for 120 attendees. 2. From Doc 1, rooms costing under $220 are Room 101 ($100), Room 102 ($150), and Room 103 ($200). The largest among these is Room 103 (Capacity 150). So, they initially booked Room 103. 3. From Doc 3, their booking has been upgraded to "the next larger available room." The next larger room above Room 103 is Room 104. Thus, they will actually use Room 104.'
        }
      }
    ],
    course: 'toeic', category: 'part7'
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

export default function ToeicPartGuidePage() {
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
            <span style={{ cursor: 'pointer', transition: 'color 0.2s' }} onClick={() => navigate(isEn ? '/guide/toeic-en' : '/guide/toeic')} onMouseOver={e => e.target.style.color = page.color} onMouseOut={e => e.target.style.color = ''}>
              {isEn ? 'TOEIC Guide' : 'TOEIC総合ガイド'}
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
