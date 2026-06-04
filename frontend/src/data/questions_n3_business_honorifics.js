// N3 Business Honorifics - 50 questions with bilingual explanations (ruby normalized in correct/options)
export const n3_business_honorifics = [
  {"id":"n3_hono_001","type":"grammar_adaptive","baseGrammar":"ご覧(らん)になる / 拝見(はいけん)する","scenarioCategory":"office_boss","japanese":"【社内(しゃない)：相手(あいて)は部長(ぶちょう)】\n「部長(ぶちょう)、私(わたし)が昨日(きのう)提出(ていしゅつ)した新(あたら)しい企画書(きかくしょ)を（　　　）か？」","english":"[Internal: Addressing the Department Manager]\n'Manager, did you (honorific) look at the new proposal I submitted yesterday?'","options":["ご覧になりました","拝見しました","拝見されました","お見せしました"],"correct":"ご覧になりました","distractors":{"拝見(はいけん)しました":{"nuanceExplanation":"💡 Good guess! 'haiken suru' is humble. 💡 Context Map: [自分/ウチ] 🙇‍♂️ ⬅️ 👀 [部長/上司]\nThe actor who 'looks at the proposal' is your boss. Elevate them with 'goran ni naru'!","followUpQuestionId":"n3_hono_001_followup"},"拝見(はいけん)されました":{"nuanceExplanation":"💡 Interesting logic! But this combines 'haiken' (humble) and 'sareru' (honorific). 💡 Pro Tip: Never mix humble roots with honorific endings!"},"お見(み)せしました":{"nuanceExplanation":"💡 Good attempt! But 'omise suru' means '*I* show you'. Read the context carefully—you are asking if 'they' looked at it."}},"explanation":{"en":"「ご覧になりました」 is the honorific form of 「見る」 (to look), used to show respect to the person you are speaking to. It's used when politely asking a superior if they have done something, such as reviewing a document or reading an email. This phrase elevates the manager's action.","ja":"「見る」の尊敬語で、相手への敬意を表します。上司に「～したか」と尋ねる際に使い、相手の行為を高めます。"}},
  {"id":"n3_hono_002","type":"grammar_adaptive","baseGrammar":"いらっしゃる / 参(まい)る","scenarioCategory":"client_visit","japanese":"【社外(しゃがい)：取引先(とりひきさき)への電話(でんわ)】\n「明日(あす)は14時(じ)に、弊社(へいしゃ)のスタッフである田中(たなか)がそちらのオフィスへ（　　　）。」","english":"[External: Calling a client]\n'Tomorrow at 14:00, our staff member Tanaka will go (humble) to your office.'","options":["参ります","いらっしゃいます","来られます","おいでになります"],"correct":"参ります","distractors":{"いらっしゃいます":{"nuanceExplanation":"💡 That makes sense, but 💡 Context Map: [自社スタッフ/ウチ] 🙇‍♂️ 🏃‍♂️➡️ 🏢 [取引先/ソト]\nTanaka is YOUR staff (Uchi). You must humbly lower your entire company to the client. Use 'mairu'!","followUpQuestionId":"n3_hono_002_followup"},"来(こ)られます":{"nuanceExplanation":"💡 Nice try! '~rareru' is an honorific structure. Tanaka is Uchi, so you must lower him instead of elevating him!"},"おいでになります":{"nuanceExplanation":"💡 Good guess! But this is a very high honorific. Reserved strictly for clients (Soto) or VIPs!"}},"explanation":{"en":"「伺います」 is a humble form of 「行く」 (to go), used to humble one's own actions or the actions of one's in-group members. It's specifically used when speaking to external parties, such as clients, about your company's staff visiting their location, showing politeness and deference.","ja":"「行く」の謙譲語で、自分の行動をへりくだって表現します。取引先など社外の人に対して、自社のスタッフが訪問することを伝える際に使います。"}},
  {"id":"n3_hono_003","type":"grammar_adaptive","baseGrammar":"いただく / くださる","scenarioCategory":"office_gift","japanese":"【社内(しゃない)：同僚(どうりょう)との会話(かいわ)】\n「この立派(りっぱ)なボールペンは、就職祝(しゅうしょくいわ)いとして課長(かちょう)から（　　　）ものです。」","english":"[Internal: Conversing with a colleague]\n'This splendid ballpoint pen is something I received (humble) from the Section Manager as a job-hunting celebration gift.'","options":["いただいた","くださった","もらった","さしあげた"],"correct":"いただいた","distractors":{"くださった":{"nuanceExplanation":"💡 Tricky one! 💡 Context Map: [課長/上司] 🎁 ➡️ 🤲 [自分/ウチ]\nLook at the particle. It says '課長【から】' (From the boss). Therefore, the action is *your* receiving. 💡 Pro Tip: Always link 'から/に' with 'いただく'!","followUpQuestionId":"n3_hono_003_followup"},"もらった":{"nuanceExplanation":"💡 Logically correct! But 'morau' is too casual for business. Always upgrade 'morau' to the humble 'itadaku'!","followUpQuestion":null},"さしあげた":{"nuanceExplanation":"💡 Oops! This means 'I gave it to the manager'. It reverses the flow of the gift!"}},"explanation":{"en":"「いただきました」 is the humble form of 「もらう」 (to receive), used to humbly express that you have received something. It's used when you receive an item from a superior or someone of higher status, showing respect to the giver and humbling your own act of receiving.","ja":"「もらう」の謙譲語で、自分が何かを受け取ったことをへりくだって表現します。上司など目上の人から物を受け取った際に使う丁寧な表現です。"}},
  {"id":"n3_hono_004","type":"grammar_adaptive","baseGrammar":"ご存(ぞん)じだ / 存(ぞん)じ上(あ)げる","scenarioCategory":"client_meeting","japanese":"【社外(しゃがい)：取引先(とりひきさき)との会話(かいわ)】\n「弊社(へいしゃ)のシステム開発部(かいはつぶ)のリーダーである佐藤(さとう)のことは、以前(いぜん)から（　　　）か？」","english":"[External: Client meeting]\n'Have you known (honorific) Sato, the leader of our system development department, for a while?'","options":["ご存じです","存じ上げております","知られております","わかっております"],"correct":"ご存じです","distractors":{"存(ぞん)じ上(あ)げております":{"nuanceExplanation":"💡 Great vocabulary! But 💡 Context Map: [自社リーダー/ウチ] 🏢 ⬅️ 🧠 [お客様/ソト]\nThe person 'knowing' is the client (Soto). You cannot use 'zonjiageru' (humble) for clients!","followUpQuestionId":"n3_hono_004_followup"},"知(し)られております":{"nuanceExplanation":"💡 Good guess! This translates to 'it is widely known'. While grammatically okay, it's very unnatural to ask a client direct questions in passive voice."},"わかっております":{"nuanceExplanation":"💡 Nice try! But 'wakaru' is slightly too direct. In formal business, replacing it with 'zonjiru' forms is a massive upgrade!"}},"explanation":{"en":"「ご存じですか」 is the honorific form of 「知っている」 (to know), used to politely ask if the other person knows something. It expresses respect towards the listener and is typically used when speaking to superiors or external clients in formal business contexts.","ja":"「知っている」の尊敬語で、相手が何かを知っているか尋ねる際に、敬意を込めて使います。社外の取引先など、目上の人に対して用いる表現です。"}},
  {"id":"n3_hono_005","type":"grammar_adaptive","baseGrammar":"おる / いらっしゃる","scenarioCategory":"telephone_reception","japanese":"【社外(しゃがい)：会社(かいしゃ)にかかってきた電話(でんわ)の応対(おうたい)】\n「大変(たいへん)申(もう)し訳(わけ)ございません。営業部(えいぎょうぶ)の山田(やまだ)は、ただいま外出(がいしゅつ)して（　　　）。」","english":"[External: Answering a call to the company]\n'I am very sorry. Yamada from the sales department is currently out (humble).' ","options":["おります","いらっしゃいます","おられます","いられます"],"correct":"おります","distractors":{"いらっしゃいます":{"nuanceExplanation":"💡 Understandable mistake! 💡 Context Map: [自社スタッフ/ウチ] 🙇‍♂️ ⬅️ 📞 [お客様/ソト]\nYamada is Uchi and the caller is Soto. You MUST lower his status with 'orimasu'!","followUpQuestionId":"n3_hono_005_followup"},"おられます":{"nuanceExplanation":"💡 Good logic! However, 'oru' (humble root) + 'rareru' (honorific suffix) is grammatically twisted. 💡 Pro Tip: While frequently used by natives (especially in Kansai), standard Tokyo business Japanese strictly marks this as incorrect!"},"いられます":{"nuanceExplanation":"💡 Nice attempt! But 'irareru' is a potential form (can be) rather than a polite state of being."}},"explanation":{"en":"「おります」 is the humble form of 「いる」 (to be), used to humbly describe the state or location of someone from your own company. It is typically used when speaking to external parties, like clients, about colleagues or subordinates, to show humility on behalf of your company.","ja":"「いる」の謙譲語で、自分の会社の人の所在をへりくだって表現します。社外の人に対して、同僚や部下の状況を伝える際に使う丁寧な言い方です。"}},
  {"id":"n3_hono_006","type":"grammar_adaptive","baseGrammar":"いたす / なさる","scenarioCategory":"office_boss","japanese":"【社内(しゃない)：上司(じょうし)からの指示(しじ)に対(たい)する返答(へんとう)】\n「はい、承知(しょうち)いたしました。明日(あす)の会議(かいぎ)の資料(しりょう)づくりは、すべて私(わたし)が（　　　）。」","english":"[Internal: Replying to a superior's instruction]\n'Yes, understood. I will do (humble) all the document preparation for tomorrow's meeting.'","options":["いたします","なさいます","されます","あらせられます"],"correct":"いたします","distractors":{"なさいます":{"nuanceExplanation":"💡 Good try! 'Nasaru' is honorific. 💡 Context Map: [自分/ウチ] 🙇‍♂️ ➡️ 🏢 [業務/お客様]\nIs the actor Uchi or Soto? YOU are doing the action! Therefore, you must humbly lower yourself with 'itasu'.","followUpQuestionId":"n3_hono_006_followup"},"されます":{"nuanceExplanation":"💡 Logic-wise it works, but 'sareru' (passive/honorific) for yourself breaks all Japanese politeness rules. Always use 'itasu' for yourself."},"あらせられます":{"nuanceExplanation":"💡 Wow, incredible vocabulary! But this is an ancient imperial honorific. Save it for time-traveling samurai epics, not the modern office!"}},"explanation":{"en":"「いたします」 is the humble form of 「する」 (to do), used to humbly express your own actions. It is used when communicating your tasks or actions to a superior or someone of higher status, showing politeness and respect for their position.","ja":"「する」の謙譲語で、自分の行動をへりくだって表現します。上司や目上の人に対して、自分の業務や行動を伝える際に使う丁寧な表現です。"}},
  {"id":"n3_hono_007","type":"grammar_adaptive","baseGrammar":"おっしゃる / 申(もう)し上(あ)げる","scenarioCategory":"office_meeting","japanese":"【社内(しゃない)：社長(しゃちょう)の言葉(ことば)の引用(いんよう)】\n「先(さき)ほどの会議(かいぎ)で、社長(しゃちょう)が（　　　）ように、来月(らいげつ)からは新(あたら)しい目標(もくひょう)に向(む)けて動(うご)きます。」","english":"[Internal: Quoting the president's words]\n'As the president said (honorific) in earlier meeting, we will move towards new goals starting next month.'","options":["おっしゃった","申し上げた","申された","お話しした"],"correct":"おっしゃった","distractors":{"申(もう)し上(あ)げた":{"nuanceExplanation":"💡 Great attempt! 'Moushiageru' is humble. 💡 Context Map: [社長/上司] 🗣️ ➡️ 👥 [社内/ウチ]\nThe one speaking is the president. You must use 'ossharu' to shower them with respect!","followUpQuestionId":"n3_hono_007_followup"},"申(もう)された":{"nuanceExplanation":"💡 Nice guess! But 'mousu' (humble) + 'rareru' creates a contradictory Frankenstein verb. Stick to the classic 'ossharu'."},"言われた":{"nuanceExplanation":"💡 Good logic! While mechanically an honorific passive, 'ossharu' is the unquestioned gold standard for a VIP like a president."}},"explanation":{"en":"「おっしゃいました」 is the honorific form of 「言う」 (to say), used to show respect for the words of a superior. It is especially suitable when referring to statements made by individuals in very high positions, such as a company president or executive, in a formal context.","ja":"「言う」の尊敬語で、目上の人の発言に敬意を表す際に使います。社長など高い立場の人について話す時に適した、丁寧な表現です。"}},
  {"id":"n3_hono_008","type":"grammar_adaptive","baseGrammar":"申(もう)す / 申(もう)し上(あ)げる","scenarioCategory":"call_intro","japanese":"【社外(しゃがい)：電話応対(でんわおうたい)での自己紹介(じこしょうかい)】\n「お電話(でんわ)ありがとうございます。私(わたし)、営業部(えいぎょうぶ)で本件(ほんけん)を担当(たんとう)しております山田(やまだ)と（　　　）。」","english":"[External: Introducing oneself on the phone]\n'Thank you for calling. I am Yamada, who is in charge of this matter in the sales department (humble).' ","options":["申します","申し上げます","おっしゃいます","いらっしゃいます"],"correct":"申します","distractors":{"申(もう)し上(あ)げます":{"nuanceExplanation":"💡 Very common, high-level trap! Both are humble, but 💡 Pro Tip: When introducing YOUR name, absolutely lock in '[Name] to moushimasu'. Never 'moushiageru' for names!","followUpQuestionId":"n3_hono_008_followup"},"おっしゃいます":{"nuanceExplanation":"💡 Good try! But 'ossharu' is honorific. Never honor yourself."},"いらっしゃいます":{"nuanceExplanation":"💡 Oops! Also honorific. Keep 'mousu/moushiageru' ready in your arsenal for yourself."}},"explanation":{"en":"「申します」 is a humble form used instead of 「～です」 when stating one's name. It conveys a polite and humble impression when introducing yourself to external parties, such as during a phone call or a formal meeting, showing deference to the listener.","ja":"自分の名前を伝える際に「～です」の代わりに使われる謙譲語です。電話応対など、社外の人に自己紹介をする場合に、丁寧な印象を与えます。"}},
  {"id":"n3_hono_009","type":"grammar_adaptive","baseGrammar":"伺(うかが)う / お聞(き)きになる","scenarioCategory":"client_appointment","japanese":"【社外(しゃがい)：お客様(きゃくさま)へのアポイントメント】\n「その件(けん)について、より詳(くわ)しくお話(はなし)を（　　　）たいので、明日(あす)の午後(ごご)にお邪魔(じゃま)してもよろしいでしょうか。」","english":"[External: Client appointment]\n'I would like to hear (humble) more details about that matter in person, so may I visit you tomorrow afternoon?'","options":["伺い","お聞きになり","拝見し","おっしゃり"],"correct":"伺い","distractors":{"お聞(き)きになり":{"nuanceExplanation":"💡 Nice attempt! 💡 Context Map: [自分/ウチ] 👂 ⬅️ 🗣️ [お客様/ソト]\nIs the actor Uchi or Soto? *You* want to hear the story, so you must use the humble verb 'ukagau'.","followUpQuestionId":"n3_hono_009_followup"},"拝見(はいけん)し":{"nuanceExplanation":"💡 Good guess! But 'haiken' means 'to humbly read/see'. You want to 'hear' (hanashi wo ukagau)."},"おっしゃり":{"nuanceExplanation":"💡 Logic error! 'Ossharu' means 'to honorably say'. You want to actively listen, not have them speak right now."}},"explanation":{"en":"「伺いたい」 combines the humble form of 「聞く」 (to hear/ask) with 「～たい」 (want to). It's used when you want to respectfully hear information or a story from someone, showing respect to the other person while humbly expressing your own desire to listen or inquire.","ja":"「聞く」の謙譲語「伺う」に「～たい」が付いた形で、相手から話を聞きたい時に使います。相手への敬意を表し、自分の行動をへりくだって伝えます。"}},
  {"id":"n3_hono_010","type":"grammar_adaptive","baseGrammar":"戻(もど)る / お〜になる","scenarioCategory":"phone_absence","japanese":"【社外(しゃがい)：会社(かいしゃ)にかかってきた電話(でんわ)の応対(おうたい)】\n「申(もう)し訳(わけ)ございません。担当(たんとう)の山田(やまだ)はただいま席(せき)を外(はず)しておりますが、15時(じ)には（　　　）。」","english":"[External: Answering a call to the company]\n'I apologize. The person in charge, Yamada, is away from his desk right now, but he will return at 15:00.'","options":["戻ります","お戻りになります","戻られます","帰られます"],"correct":"戻ります","distractors":{"お戻(もど)りになります":{"nuanceExplanation":"💡 A very polite mistake! 💡 Context Map: [自社スタッフ/ウチ] 🙇‍♂️ ⬅️ 📞 [お客様/ソト]\nYamada is Uchi. You absolutely MUST strip all honorifics from him when talking to a client.","followUpQuestionId":"n3_hono_010_followup"},"戻(もど)られます":{"nuanceExplanation":"💡 Good logic, but '~rareru' is honorific. Never use it for your 'Inside' staff when speaking to outsiders."},"帰(かえ)られます":{"nuanceExplanation":"💡 Nice try! But 'kaeru' typically means going home, and it's built on a disallowed honorific chassis."}},"explanation":{"en":"「戻ります」 is the polite form of 「戻る」 (to return). When speaking to external parties about an in-group member's actions, and there isn't a specific honorific or humble form for the verb, the polite form is often used to convey professionalism and courtesy.","ja":"「戻る」の丁寧語です。社外の人に対して、自社の担当者の行動を伝える際に使います。謙譲語がない場合に丁寧語を用いる表現です。"}},
  {"id":"n3_hono_011","type":"grammar_adaptive","baseGrammar":"召(め)し上(あ)がる / いただく","scenarioCategory":"client_meeting","japanese":"【社外(しゃがい)：来客対応(らいきゃくたいおう)】\n「本日(ほんじつ)は暑(あつ)い中(なか)ありがとうございます。冷(つめ)たい麦茶(むぎちゃ)をご用意(ようい)いたしましたので、どうぞ（　　　）。」","english":"[External: Receiving a guest]\n'Thank you for coming in the heat today. We have prepared some cold barley tea, so please drink (honorific) it.'","options":["お召し上がりください","いただいてください","お食べになってください","頂戴してください"],"correct":"お召し上がりください","distractors":{"いただいてください":{"nuanceExplanation":"💡 Classic trap! 'Itadaku' is humble. 💡 Context Map: [自分/ウチ] 🍵 ➡️ 😋 [お客様/ソト]\nWho is drinking the tea? The VIP client! So you must offer it with the breathtaking honorific 'omeshiagari kudasai'.","followUpQuestionId":"n3_hono_011_followup"},"お食(た)べになってください":{"nuanceExplanation":"💡 Good syntax logic! While 'O~ ni naru' is universally honorific, eating has the majestic 'meshiagaru' which overrides it."},"頂戴(ちょうだい)してください":{"nuanceExplanation":"💡 Oops! 'Choudai suru' is deeply humble. Directly commanding a client to 'act humble' will cause fireworks in the boardroom!"}},"explanation":{"en":"「召し上がってください」 is the honorific form of 「飲む」 (to drink) or 「食べる」 (to eat), combined with the request form. It is used to politely offer or suggest to a guest or superior that they drink or eat something, expressing high respect and courtesy.","ja":"「飲む」の尊敬語で、お客様や目上の人に「飲んでください」と勧める際に使います。相手への敬意を示し、より丁寧な印象を与えます。"}},
  {"id":"n3_hono_012","type":"grammar_adaptive","baseGrammar":"お目(め)にかかる / お会(あ)いになる","scenarioCategory":"client_meeting","japanese":"【社外(しゃがい)：お客様(きゃくさま)に初(はじ)めて挨拶(あいさつ)する時(とき)】\n「初(はじ)めまして。A社(しゃ)の山田(やまだ)と申(もう)します。本日(ほんじつ)（　　　）ことができて、大変光栄(たいへんこうえい)です。」","english":"[External: Greeting a client for the first time]\n'Nice to meet you. I am Yamada from Company A. I am very honored to be able to meet (humble) you today.'","options":["お目にかかる","お会いになる","お顔を見る","ご覧になる"],"correct":"お目にかかる","distractors":{"お会(あ)いになる":{"nuanceExplanation":"💡 Wonderful guess! 'Oai ni naru' means 'you honorably meet'. 💡 Context Map: [自分/ウチ] 🙇‍♂️ ➡️ 🏢 [お客様/ソト]\nSince *I* had the privilege of meeting you, I must use the humble verb 'ome ni kakaru'.","followUpQuestionId":"n3_hono_012_followup"},"お顔(かお)を見(み)る":{"nuanceExplanation":"💡 Good try, but 'look at your face' is way too direct and a bit creepy for strict business!"},"ご覧(らん)になる":{"nuanceExplanation":"💡 Nice guess! 'Goran ni naru' means 'to honorably see'. Not the right verb for 'to meet'."}},"explanation":{"en":"「お目にかかる」 is the humble form of 「会う」 (to meet), used when you meet a superior or a client. It humbly expresses your own action of meeting someone, showing deep respect and politeness towards the other person in formal introductions.","ja":"「会う」の謙譲語で、目上の人やお客様と会う際に使われます。自分の行動をへりくだって表現し、相手への敬意を最大限に示します。"}},
  {"id":"n3_hono_013","type":"grammar_adaptive","baseGrammar":"お目(め)にかける / お見(み)せになる","scenarioCategory":"client_meeting","japanese":"【社外(しゃがい)：商談中(しょうだんちゅう)】\n「本日(ほんじつ)は、弊社(へいしゃ)が新(あたら)しく開発(かいはつ)した画期的(かっきてき)なシステムを（　　　）ために参(まい)りました。」","english":"[External: During a business meeting]\n'Today, I have come to show (humble) you the revolutionary new system our company has developed.'","options":["お目にかける","お見せになる","ご覧になる","拝見させる"],"correct":"お目にかける","distractors":{"お見(み)せになる":{"nuanceExplanation":"💡 Great deduction, but 'Omise ni naru' is honorific. 💡 Context Map: [自分/ウチ] 💻 ➡️ 👀 [お客様/ソト]\n*You* are the one pulling out the system to show it. Use the humble 'ome ni kakeru'!","followUpQuestionId":"n3_hono_013_followup"},"ご覧(らん)になる":{"nuanceExplanation":"💡 Good guess! But this means 'You honorably look at it'. The context here requires '*I* show it to you'."},"拝見(はいけん)させる":{"nuanceExplanation":"💡 Logic-brain at work! 'Haiken' (humble look) + 'saseru' (make do). Meaning 'Make me look'. You've drifted to a different dimension!"}},"explanation":{"en":"「ご覧に入れる」 is a highly polite humble form of 「見せる」 (to show), used when you show something to a client or a superior. It humbly expresses your action and shows the utmost respect to the person you are showing it to, suitable for formal business settings.","ja":"「見せる」の謙譲語で、お客様や目上の人に何かを見せる際に使います。自分の行動をへりくだって、相手への敬意を表す丁寧な表現です。"}},
  {"id":"n3_hono_014","type":"grammar_adaptive","baseGrammar":"拝借(はいしゃく)する / お借(か)りになる","scenarioCategory":"client_meeting","japanese":"【社外(しゃがい)：商談中(しょうだんちゅう)に】\n「申(もう)し訳(わけ)ありません、メモを取(と)りたいので、こちらのペンを少々(しょうしょう)（　　　）してもよろしいでしょうか。」","english":"[External: During a meeting]\n'I apologize. I want to take some notes, so may I borrow (humble) this pen for a moment?'","options":["拝借","拝見","お貸し","ご利用"],"correct":"拝借","distractors":{"拝見(はいけん)":{"nuanceExplanation":"💡 Nice attempt! 'Haiken' is humble, but it means 'to look/read', not to 'borrow'. 💡 Pro Tip: 'Haishaku suru' is the definitive, elite business vocabulary for 'to borrow'. Lock it in!","followUpQuestionId":"n3_hono_014_followup"},"お貸(か)し":{"nuanceExplanation":"💡 Good try! But 'okashi shitemo' means 'May I LEND you this pen'. You want to DO the borrowing, not the lending!"},"ご利用(りよう)":{"nuanceExplanation":"💡 Nice try! Similar to 'gariyou', it lacks appropriate grammatical humbleness and sounds unnatural for a pen."}},"explanation":{"en":"「お借りする」 is the humble form of 「借りる」 (to borrow), used when you want to borrow something from another person. It humbly expresses your action and shows consideration and politeness towards the person you are asking to borrow from, making the request softer.","ja":"「借りる」の謙譲語で、相手から何かを借りたい時に使います。自分の行動をへりくだり、相手への配慮を示す丁寧な依頼表現です。"}},
  {"id":"n3_hono_015","type":"grammar_adaptive","baseGrammar":"お待(ま)ちする / お待(ま)ちになる","scenarioCategory":"office_reception","japanese":"【社外(しゃがい)：来客対応(らいきゃくたいおう)】\n「大変(たいへん)恐(おそ)れ入(い)りますが、担当者(たんとうしゃ)が参(まい)りますまで、こちらのソファで少(すこ)し（　　　）いただけますでしょうか。」","english":"[External: Guest reception]\n'I am very sorry, but could you please wait (honorific) on this sofa until the person in charge arrives?'","options":["お待ち","待たれ","お待たせし","お待ち申し上げて"],"correct":"お待ち","distractors":{"お待(ま)ち申(もう)し上(あ)げて":{"nuanceExplanation":"💡 A cunning trap! 'Omachi moushiageru' is purely humble. 💡 Context Map: [自分/ウチ] 🛋️ ⬅️ 🧍‍♂️ [お客様/ソト]\nSince the *client* has to wait, use the honorific framing 'o-machi itadaku'.","followUpQuestionId":"n3_hono_015_followup"},"待(ま)たれ":{"nuanceExplanation":"💡 Nice guess! While technically honorific, it belongs in a museum, not a vibrant modern office."},"お待(ま)たせし":{"nuanceExplanation":"💡 Oops! This means 'to make someone wait'. You don't politely request to force the client to wait."}},"explanation":{"en":"「お待ちいただく」 combines the honorific prefix 「お」 with the humble verb 「いただく」 (to receive/have someone do). It's used when asking a guest or superior to wait, politely making a request while showing respect for their time and status.","ja":"「待つ」の尊敬語で、お客様や目上の人に「待ってください」と依頼する際に使います。「お待ちいただけますでしょうか」で、より丁寧な依頼になります。"}},
  {"id":"n3_hono_016","type":"grammar_adaptive","baseGrammar":"拝読(はいどく)する / お読(よ)みになる","scenarioCategory":"email_reply","japanese":"【社外(しゃがい)：お客様(きゃくさま)からのメールの返信(へんしん)】\n「昨日(きのう)お送(おく)りいただいたプロジェクトの詳細資料(しょうさいしりょう)、確(たし)かに（　　　）ました。とても素晴(すば)らしい内容(ないよう)でした。」","english":"[External: Replying to a client's email]\n'I have certainly read (humble) the detailed project document you sent yesterday. It was very wonderful content.'","options":["拝読いたし","お読みし","ご覧になり","お読みになられ"],"correct":"拝読いたし","distractors":{"お読(よ)みし":{"nuanceExplanation":"💡 Nice try! While 'oyomi suru' is functionally humble, 💡 Pro Tip: In strict business emails, 'Haidoku suru' (humbly read) is the undisputed champion vocabulary.","followUpQuestionId":"n3_hono_016_followup"},"ご覧(らん)になり":{"nuanceExplanation":"💡 Good guess! But that means 'look at (honorific)'. Wrong person, slightly wrong nuance."},"お読(よ)みになられ":{"nuanceExplanation":"💡 Oops! That's a double honorific (nijuu keigo). Remember, *you* are the one reading your client's glorious email, so humbly use 'haidoku itashi'!"}},"explanation":{"en":"The missing word is 拝見いたしました (haiken itashimashita), a humble form of 読む (yomu - to read) or 見る (miru - to see). It means 'I have humbly read/seen'. You use it when you read or look at something, showing respect to the person who provided it. Example: 書類を拝見いたしました。(I have humbly read the document.)","ja":"「拝見いたしました」は「読む」「見る」の謙譲語です。自分が読み、相手への敬意を表します。例：書類を拝見いたしました。"}},
  {"id":"n3_hono_017","type":"grammar_adaptive","baseGrammar":"申(もう)し伝(つた)える / お伝(つた)えになる","scenarioCategory":"message_relay","japanese":"【社外(しゃがい)：電話応対(でんわおうたい)で不在(ふざい)の時(とき)】\n「あいにく山田(やまだ)は外出(がいしゅつ)しております。戻(もど)りましたら、私(わたし)から山田(やまだ)へその件(けん)を（　　　）ましょうか？」","english":"[External: When the person is out during a call]\n'Unfortunately, Yamada is out. When he returns, shall I pass the message (humble) to Yamada?'","options":["申し伝え","お伝えになり","おっしゃり","ご報告なさい"],"correct":"申し伝え","distractors":{"お伝(つた)えになり":{"nuanceExplanation":"💡 Great attempt! 'Otsutae ni naru' is honorific. 💡 Context Map: [自分/ウチ] 🗣️ ➡️ 🏢 [山田/社内]\n*You* are passing the message. Therefore, humbly use 'moushitsutaeru'.","followUpQuestionId":"n3_hono_017_followup"},"おっしゃり":{"nuanceExplanation":"💡 Good try! But this means 'honorably say'. Relaying a specific message requires 'tsutaeru' constructs."},"ご報告(ほうこく)なさい":{"nuanceExplanation":"💡 Nice logic! But 'Houkoku nasaru' is an honorific structure for reporting. Wrong context!"}},"explanation":{"en":"The missing word is 申し伝え (moushitsutae), a humble form of 伝える (tsutaeru - to tell/convey). It means 'I will humbly convey/pass on a message'. You use it when you pass a message to someone, showing respect to the person you are speaking with. Example: 戻り次第、申し伝えます。(As soon as he returns, I will humbly convey the message.)","ja":"「申し伝え」は「伝える」の謙譲語です。「伝言する」を意味し、相手への敬意を表します。例：戻り次第、申し伝えます。"}},
  {"id":"n3_hono_018","type":"grammar_adaptive","baseGrammar":"お召(め)しになる / 着(き)られる","scenarioCategory":"client_meeting","japanese":"【社外(しゃがい)：アパレル店(てん)やお客様(きゃくさま)との雑談(ざつだん)】\n「いつも素敵(すてき)なスーツを（　　　）が、どちらのブランドのものですか？」","english":"[External: Small talk at apparel shop or with client]\n'You always wear (honorific) such a wonderful suit, which brand is it from?'","options":["お召しになっています","お召ししています","着ております","お着せになっています"],"correct":"お召しになっています","distractors":{"お召(め)ししています":{"nuanceExplanation":"💡 Almost! 'Omeshi suru' is a humble construction. 💡 Context Map: [自分/ウチ] 👔 ⬅️ 🧑‍💼 [お客様/ソト]\nThe client is wearing the suit, so elevate them with 'ni naru'!","followUpQuestionId":"n3_hono_018_followup"},"着(き)ております":{"nuanceExplanation":"💡 Good try! But 'orimasu' is humble. You are humbling the client's action of wearing clothes. Elevate them instead!"},"お着(き)せになっています":{"nuanceExplanation":"💡 Oops! 'Kiseru' means 'to dress someone else'. Grammar breaks here!"}},"explanation":{"en":"The missing word is お召しです (omeshi desu), an honorific form of 着る (kiru - to wear). It means 'honorably wearing'. You use it when referring to a superior or customer wearing clothes, showing respect to them. Example: 社長はいつも素敵なスーツをお召しですね。(The president always wears such a nice suit, doesn't he?)","ja":"「お召しです」は「着る」の尊敬語です。相手が服を着ていることを敬意を込めて言います。例：社長は素敵なスーツをお召しですね。"}},
  {"id":"n3_hono_019","type":"grammar_adaptive","baseGrammar":"ご案内(あんない)する / ご案内(あんない)なさる","scenarioCategory":"email_reply","japanese":"【社外(しゃがい)：メールの末尾(まつび)】\n「本件(ほんけん)に関(かん)してご不明(ふめい)な点(てん)がございましたら、いつでも私宛(わたしあて)に（　　　）。」","english":"[External: End of an email]\n'If you have any questions regarding this matter, please contact (honorific) me at any time.'","options":["ご連絡ください","ご連絡してください","ご連絡いたします","ご連絡申し上げます"],"correct":"ご連絡ください","distractors":{"ご連絡(れんらく)いたします":{"nuanceExplanation":"💡 Critical business trap! 'Gorenraku itashimasu' is humble. 💡 Context Map: [自分/ウチ] 📞 ⬅️ 🏢 [お客様/ソト]\nYou want the *client* to contact you! 'Gorenraku kudasai' is the only way.","followUpQuestionId":"n3_hono_019_followup"},"ご連絡(れんらく)してください":{"nuanceExplanation":"💡 Great attempt! But adding 'suru' makes it a command. 'Gorenraku kudasai' is elegant and polite."},"ご連絡(れんらく)申(もう)し上(あ)げます":{"nuanceExplanation":"💡 Oops! 'Moushiageru' is deeply humble. You cannot ask the client to perform a humble action for you!"}},"explanation":{"en":"The missing word is ご連絡ください (gorenraku kudasai), an honorific request form of 連絡する (renraku suru - to contact). It means 'Please honorably contact me'. You use it when asking a superior or client to contact you, showing respect. Example: ご不明な点がございましたら、いつでもご連絡ください。(If you have any questions, please contact me anytime.)","ja":"「ご連絡ください」は「連絡する」の尊敬語の依頼形です。相手に連絡を求める際に使います。例：不明な点があればご連絡ください。"}},
  {"id":"n3_hono_020","type":"grammar_adaptive","baseGrammar":"ご案内(あんない)する / ご案内(あんない)なさる","scenarioCategory":"company_tour","japanese":"【社外(しゃがい)：オフィス見学(けんがく)の時(とき)】\n「本日(ほんじつ)はご来社(らいしゃ)いただきありがとうございます。それではさっそく、工場(こうじょう)の内部(ないぶ)を（　　　）。」","english":"[External: Office tour]\n'Thank you for visiting our company today. Now, without further ado, I will guide you (humble) inside the factory.'","options":["ご案内いたします","ご案内なさいます","ご案内いただきます","ご案内させられます"],"correct":"ご案内いたします","distractors":{"ご案内(あんない)なさいます":{"nuanceExplanation":"💡 Good guess! But 'Goannai nasaru' is an honorific. 💡 Context Map: [自分/ウチ] 💁‍♂️ ➡️ 🏢 [お客様/ソト]\n*You* are the one guiding the VIP. Execute the humble format 'Go ~ itasu' (ご案内いたします) to finish strong! 🏆","followUpQuestionId":"n3_hono_020_followup"},"ご案内(あんない)いただきます":{"nuanceExplanation":"💡 Nice try! But this means 'you guide me (and I receive it)'. The logic is inverted!"},"ご案内(あんない)させられます":{"nuanceExplanation":"💡 Wow, good attempt, but this translates to 'I am forced to guide you'. Highly inappropriate for a client tour!"}},"explanation":{"en":"The missing word is ご案内いたします (goannai itashimasu), a humble form of 案内する (annai suru - to guide/show). It means 'I will humbly guide/show you'. You use it when you are guiding someone, showing respect to the person you are guiding. Example: 会議室へご案内いたします。(I will humbly guide you to the meeting room.)","ja":"「ご案内いたします」は「案内する」の謙譲語です。自分が相手を案内する際に使い、敬意を表します。例：会議室へご案内いたします。"}},
  {"id":"n3_hono_021","type":"grammar_adaptive","baseGrammar":"承知(しょうち)いたす / かしこまる","scenarioCategory":"office_boss","japanese":"【社内(しゃない)：上司(じょうし)からの指示(しじ)に対(たい)して】\n「部長(ぶちょう)、明日の会議(かいぎ)の資料(しりょう)の件(けん)ですね。（　　　）。すぐに準備(じゅんび)にとりかかります。」","english":"[Internal: Responding to a superior's instruction]\n'Manager, regarding the documents for tomorrow's meeting, I have understood (humble). I will start preparing right away.'","options":["承知いたしました","了解いたしました","ご承知しました","おわかりになりました"],"correct":"承知いたしました","distractors":{"了解(りょうかい)いたしました":{"nuanceExplanation":"💡 Extremely common trap! 'Ryoukai' means 'I give you permission' or 'Copy that'. It is slightly condescending. NEVER use it for superiors! 💡 Pro Tip: Alway upgrade to 'Shouchi itashimashita'!","followUpQuestionId":"n3_hono_021_followup"},"ご承知(しょうち)しました":{"nuanceExplanation":"💡 Good guess! But 'Go-shouchi' is used when asking if the *other* person knows ('Go-shouchi desu ka?'). When YOU understand, it's just 'Shouchi itashimashita'."},"おわかりになりました":{"nuanceExplanation":"💡 Oops! This means 'Did you honorably understand?' You are answering for yourself!"}},"explanation":{"en":"The missing word is 承知いたしました (shouchi itashimashita), a humble form of わかる (wakaru - to understand) or 知る (shiru - to know). It means 'I have humbly understood/acknowledged'. You use it when you understand or acknowledge something said by a superior. Example: ご指示、承知いたしました。(I have humbly understood your instructions.)","ja":"「承知いたしました」は「わかる」「知る」の謙譲語です。上司や取引先の指示を理解した際に使います。例：ご指示、承知いたしました。"}},
  {"id":"n3_hono_022","type":"grammar_adaptive","baseGrammar":"お考(かんが)えになる / 存(ぞん)じる","scenarioCategory":"client_meeting","japanese":"【社外(しゃがい)：お客様(きゃくさま)に意見(いけん)を聞(き)く】\n「弊社(へいしゃ)のこちらの新(あたら)しいプランについて、佐藤様(さとうさま)はどのようにお（　　　）でしょうか。」","english":"[External: Asking a client's opinion]\n'Regarding our company's new plan here, what do you think (honorific), Mr. Sato?'","options":["考えになります","存じます","思われます","考えいたします"],"correct":"考えになります","distractors":{"存(ぞん)じます":{"nuanceExplanation":"💡 Nice attempt! 'Zonjiru' is humble. 💡 Context Map: [自分/ウチ] 🧠 ⬅️ 🗣️ [お客様/ソト]\nThe client is thinking, so elevate them with 'o-kangae ni naru'.","followUpQuestionId":"n3_hono_022_followup"},"思(おも)われます":{"nuanceExplanation":"💡 Good try! While 'omowareru' is a light honorific passive, 'okangae ni naru' is the professional golden standard for asking opinions."},"考(かんが)えいたします":{"nuanceExplanation":"💡 Oops! 'O ~ itasu' is a humble structure. Never force the VIP client into a humble structure!"}},"explanation":{"en":"The missing word is お思い (omoi), which forms the honorific expression お思いでしょうか (o-omoi deshou ka), an honorific form of 思う (omou - to think). It means 'What do you honorably think?'. You use it when asking a superior or customer for their opinion, showing respect. Example: この件についてどのようにお思いでしょうか。(What do you honorably think about this matter?)","ja":"「お思いでしょうか」は「思う」の尊敬語です。相手の意見を尋ねる際に使い、敬意を表します。例：この件をどのようにお思いでしょうか。"}},
  {"id":"n3_hono_023","type":"grammar_adaptive","baseGrammar":"お掛(か)けになる / 座(すわ)らせていただく","scenarioCategory":"office_reception","japanese":"【社外(しゃがい)：お客様(きゃくさま)を部屋(へや)に通(とお)す】\n「どうぞ、こちらのソファーにお（　　　）ください。」","english":"[External: Ushering a client into a room]\n'Please, sit (honorific) on this sofa right here.'","options":["掛け","座り","座られ","掛かり"],"correct":"掛け","distractors":{"座(すわ)り":{"nuanceExplanation":"💡 Logic-wise it makes sense, but 'O-suwari kudasai' sounds heavily like a command you give to a pet dog! 🐕 For VIPs, always use 'O-kake ni naru' (To hang oneself elegantly upon a chair).","followUpQuestionId":"n3_hono_023_followup"},"座(すわ)られ":{"nuanceExplanation":"💡 Nice attempt! While 'suwarareru' is honorific passive, it doesn't fit the 'O ~ kudasai' request format perfectly. 'Okake kudasai' is vastly superior here."},"掛(か)かりに":{"nuanceExplanation":"💡 Careful! 'Kakaru' (to take time/money) is intransitive. 'Kakeru' (to lay upon) is what you want!"}},"explanation":{"en":"The missing word is おかけください (okake kudasai), an honorific imperative form of 座る (suwaru - to sit). It means 'Please honorably sit'. You use it when inviting a superior or customer to sit, showing respect. Example: どうぞ、椅子におかけください。(Please, honorably take a seat on the chair.)","ja":"「おかけください」は「座る」の尊敬語の依頼形です。相手に座ることを促す際に使います。例：どうぞ、椅子におかけください。"}},
  {"id":"n3_hono_024","type":"grammar_adaptive","baseGrammar":"お尋(たず)ねになる / 伺(うかが)う","scenarioCategory":"client_meeting","japanese":"【社外(しゃがい)：商談中(しょうだんちゅう)に】\n「すみません、この新製品(しんせいひん)のデータについて、ひとつ（　　　）もよろしいでしょうか。」","english":"[External: During a meeting]\n'Excuse me, may I ask (humble) one question regarding this new product's data?'","options":["伺って","お尋ねになって","ご質問されて","お聞きになって"],"correct":"伺って","distractors":{"お尋(たず)ねになって":{"nuanceExplanation":"💡 Good try! 💡 Context Map: [自分/ウチ] 🗣️❓ ➡️ 🏢 [お客様/ソト]\n*You* are asking the question. You must humble yourself with 'ukagau' (which doubles as 'to ask' and 'to visit'!).","followUpQuestionId":"n3_hono_024_followup"},"ご質問(しつもん)されて":{"nuanceExplanation":"💡 Nice attempt! 'Saretemo' implies 'May I be questioned'. You want to do the questioning!"},"お聞(き)きになって":{"nuanceExplanation":"💡 Oops! 'O~ni naru' elevates the client, but YOU are asking the question!"}},"explanation":{"en":"The missing word is お伺いしても (oukagai shitemo), a humble form of 聞く (kiku - to ask/listen) or 訪ねる (tazuneru - to visit). Often used as 'お伺いしてもよろしいでしょうか'. It means 'May I humbly ask/visit?'. You use it when you ask a question or visit someone, showing respect. Example: ひとつ質問をお伺いしてもよろしいでしょうか。(May I humbly ask one question?)","ja":"「お伺いしても」は「聞く」「訪ねる」の謙譲語です。自分が質問したり訪問したりする際に、相手への敬意を表します。例：質問をお伺いしてもよろしいでしょうか。"}},
  {"id":"n3_hono_025","type":"grammar_adaptive","baseGrammar":"お受(う)け取(と)りになる / 拝受(はいじゅ)する","scenarioCategory":"email_reply","japanese":"【社外(しゃがい)：お客様(きゃくさま)のメールの返信(へんしん)】\n「昨日(きのう)お送(おく)りいただいた契約書(けいやくしょ)の原本(げんぽん)ですが、本日(ほんじつ)たしかに（　　　）いたしました。」","english":"[External: Replying to client's email]\n'Regarding the original contract you sent yesterday, I certainly received (humble) it today.'","options":["拝受","お受け取り","ご査収","頂戴に"],"correct":"拝受","distractors":{"お受(う)け取(と)り":{"nuanceExplanation":"💡 'O-uketori itashimashita' is technically a humble form, but 💡 Pro Tip: In formal business correspondence for documents, the Sino-Japanese words 'Haiju' (拝受) or 'Juryou' (受領) are the undisputed professional standards!","followUpQuestionId":"n3_hono_025_followup"},"ご査収(さしゅう)":{"nuanceExplanation":"💡 Brilliant business word! But 'go-sashuu' means 'Please thoroughly check this file I attached'. It is an action the *client* does."},"頂戴(ちょうだい)に":{"nuanceExplanation":"💡 Nice attempt! 'Choudai itashimashita' is okay for gifts, but for business documents, 'Haiju' is the elite word!"}},"explanation":{"en":"The missing word is 拝受いたしました (haiju itashimashita), a humble form of 受け取る (uketoru - to receive). It means 'I have humbly received'. You use it when you receive something, especially documents or official items, from a superior or client, showing respect. Example: 資料を確かに拝受いたしました。(I have certainly humbly received the document.)","ja":"「拝受いたしました」は「受け取る」の謙譲語です。特に書類などを受け取った際に、相手への敬意を表します。例：資料を拝受いたしました。"}},
  {"id":"n3_hono_026","type":"grammar_adaptive","baseGrammar":"お届(とど)けする / ご送付(そうふ)いただく","scenarioCategory":"office_gift","japanese":"【社外(しゃがい)：お客様(きゃくさま)への電話(でんわ)】\n「ご注文(ちゅうもん)いただいた商品(しょうひん)は、明日(あす)の午前中(ごぜんちゅう)にご自宅(じたく)へ（　　　）。」","english":"[External: Call to a customer]\n'I will deliver (humble) the products you ordered to your home tomorrow morning.'","options":["お届けいたします","お届けになります","ご送付いただきます","お送りになります"],"correct":"お届けいたします","distractors":{"お届(とど)けになります":{"nuanceExplanation":"💡 Nice try! But 'O~ni naru' is honorific. 💡 Context Map: [自分/ウチ] 🚚 ➡️ 🏠 [お客様/ソト]\n*Your* company is doing the delivery. Lower your action with 'O-todoke itasu'!","followUpQuestionId":"n3_hono_026_followup"},"ご送付(そうふ)いただきます":{"nuanceExplanation":"💡 Oops! This means 'I receive the sending from you'. But you are the one sending it to the client!"},"お送(おく)りになります":{"nuanceExplanation":"💡 Ah, 'O~ ni naru' again! Elevates the client when YOU are doing the action. Don't elevate yourself!"}},"explanation":{"en":"The missing word is お届けいたします (otodoke itashimasu), a humble form of 届ける (todokeru - to deliver). It means 'I will humbly deliver'. You use it when you deliver something to a superior or customer, showing respect. Example: ご注文の商品を本日中にお届けいたします。(I will humbly deliver the ordered product within today.)","ja":"「お届けいたします」は「届ける」の謙譲語です。自分が相手に物を届ける際に、敬意を表します。例：商品を本日中にお届けいたします。"}},
  {"id":"n3_hono_027","type":"grammar_adaptive","baseGrammar":"お手伝(てつだ)いする / お手伝(てつだ)いいただく","scenarioCategory":"office_meeting","japanese":"【社内(しゃない)：上司(じょうし)に対(たい)して】\n「部長(ぶちょう)、お忙(いそが)しそうですね。何(なに)か私(わたし)に（　　　）できることはありませんか？」","english":"[Internal: Addressing the boss]\n'Manager, you look busy. Is there anything I can help (humble) you with?'","options":["お手伝い","ご協力","お助け","お助かり"],"correct":"お手伝い","distractors":{"ご協力(きょうりょく)":{"nuanceExplanation":"💡 Very close! 'Gokyouryoku' is usually what you ask the *client* or *boss* to provide you. When YOU do the helping, 'otetsudai suru' is the standard humility.","followUpQuestionId":"n3_hono_027_followup"},"お助(たす)け":{"nuanceExplanation":"💡 Good logic! However, 'Otasuke' sounds wildly dramatic (like saving someone's life). stick to 'otetsudai'."},"お助(だす)かり":{"nuanceExplanation":"💡 Oops! 'Tasukaru' is intransitive (to be saved). Cannot be used here!"}},"explanation":{"en":"The missing word is お手伝い (otetsudai), which forms the humble expression お手伝いできますか (otetsudai dekimasu ka), a humble form of 手伝う (tetsudau - to help). It means 'Can I humbly help?'. You use it when you offer to help a superior or client, showing respect. Example: 何か私にお手伝いできることはありますか。(Is there anything I can humbly help you with?)","ja":"「お手伝い」は「手伝う」の謙譲語です。上司や相手に手助けを申し出る際に使います。例：何か私にお手伝いできることはありますか。"}},
  {"id":"n3_hono_028","type":"grammar_adaptive","baseGrammar":"ご利用(りよう)になる / 使(つか)わせていただく","scenarioCategory":"office_boss","japanese":"【社内(しゃない)：上司(じょうし)の備品(びひん)を使(つか)う時(とき)】\n「部長(ぶちょう)、申(もう)し訳(わけ)ありませんが、このプリンターを少々(しょうしょう)（　　　）よろしいでしょうか。」","english":"[Internal: Using boss's equipment]\n'Manager, I am sorry, but may I humbly use this printer for a moment?'","options":["使わせていただいて","お使いして","ご利用させて","ご使いになって"],"correct":"使わせていただいて","distractors":{"お使(つか)いして":{"nuanceExplanation":"💡 A very tricky one! Usually 'O ~ suru' is humble. But 'otsukai' means 'running an errand'! Therefore, 'Tsukawasete itadaku' (receive the favor of being allowed to use) is the impeccable choice.","followUpQuestionId":"n3_hono_028_followup"},"ご利用(りよう)させて":{"nuanceExplanation":"💡 Good logic! But 'gariyou' is generally used to elevate the client's action. Applying it to yourself feels unnatural."},"ご使(つか)いになって":{"nuanceExplanation":"💡 Oops! 'O ~ ni naru' elevates the action. You are the one using it, don't elevate yourself!"}},"explanation":{"en":"The missing word is お借りしても (okari shitemo), a humble form of 借りる (kariru - to borrow). Often used as 'お借りしてもよろしいでしょうか'. It means 'May I humbly borrow?'. You use it when you ask permission to borrow something from a superior, showing respect. Example: このペンを少々お借りしてもよろしいでしょうか。(May I humbly borrow this pen for a moment?)","ja":"「お借りしても」は「借りる」の謙譲語です。上司や相手のものを借りる許可を求める際に使います。例：このペンをお借りしてもよろしいでしょうか。"}},
  {"id":"n3_hono_029","type":"grammar_adaptive","baseGrammar":"お買(か)い上(あ)げになる / 買(か)わせていただく","scenarioCategory":"client_visit","japanese":"【社外(しゃがい)：店舗(てんぽ)でお客様(きゃくさま)に】\n「本日は弊社(へいしゃ)の製品(せいひん)を（　　　）、誠(まこと)にありがとうございます。」","english":"[External: To a customer at a store]\n'Thank you very much for generously buying (honorific) our product today.'","options":["お買い上げいただき","買わせていただき","お買いして","お買われになり"],"correct":"お買い上げいただき","distractors":{"買(か)わせていただき":{"nuanceExplanation":"💡 Interesting logic! But 'Kawasete itadaku' means 'I received the favor of you letting ME buy it.' The customer is the one buying!","followUpQuestionId":"n3_hono_029_followup"},"お買(か)いして":{"nuanceExplanation":"💡 Oops! 'O ~ suru' is humble. You must not humble the customer's sacred act of purchasing your product!"},"お買(か)われになり":{"nuanceExplanation":"💡 Nice attempt, but this combines 'Kawareru' (passive/honorific) with 'O~ni naru' (honorific). Double honorific is not natural here. 'O-kaiage' is the gold standard noun for retail."}},"explanation":{"en":"The missing word is お買い上げ (okaage), which forms the honorific expression お買い上げいただき (okaage itadaki), an honorific form of 買う (kau - to buy). It means 'honorably buying'. You use it when referring to a superior or customer buying something, showing respect to them. Example: 商品をお買い上げいただき、誠にありがとうございます。(Thank you very much for honorably buying our product.)","ja":"「お買い上げ」は「買う」の尊敬語です。お客様が商品を買ってくれたことに対し、敬意を表します。例：商品をお買い上げいただき、ありがとうございます。"}},
  {"id":"n3_hono_030","type":"grammar_adaptive","baseGrammar":"お休(やす)みになる / 休(やす)ませていただく","scenarioCategory":"office_boss","japanese":"【社内(しゃない)：上司(じょうし)への連絡(れんらく)】\n「大変(たいへん)申(もう)し訳(わけ)ございません。熱(ねつ)が下(さ)がらないため、本日(ほんじつ)は一日(いちにち)（　　　）もよろしいでしょうか。」","english":"[Internal: Contacting the boss]\n'I am very sorry. My fever will not go down, so may I receive the favor of resting (humble) for the day?'","options":["休ませていただいて","お休みして","お休みになられて","休まされて"],"correct":"休ませていただいて","distractors":{"お休(やす)みして":{"nuanceExplanation":"💡 Very common mistake! 'O-yasumi suru' sounds a bit childish (like kindergarten). In business, 'yasumasete itadaku' (receiving permission to rest) is the ironclad rule.","followUpQuestionId":"n3_hono_030_followup"},"お休(やす)みになられて":{"nuanceExplanation":"💡 Oops! 'O~ni naru' elevates the action. YOU are taking the day off. Do not elevate your own nap!"},"休(やす)まされて":{"nuanceExplanation":"💡 'Yasumasareru' means 'forced to take a break'. You are requesting one, not being forced!"}},"explanation":{"en":"The missing word is お休みさせて (oyasumi sasete), which forms the humble expression お休みさせていただく (oyasumi sasete itadaku), a humble form of 休む (yasumu - to rest). It means 'May I humbly be allowed to rest'. You use it when you ask for permission to rest or take time off from a superior, showing respect. Example: 本日は早退をお休みさせていただいてもよろしいでしょうか。(May I humbly be allowed to leave early today?)","ja":"「お休みさせて」は「休む」の謙譲語「休ませていただく」の一部です。自分が休む許可を上司に求める際に使います。例：本日はお休みさせていただいてもよろしいでしょうか。"}},
  {"id":"n3_hono_031","type":"grammar_adaptive","baseGrammar":"頂戴(ちょうだい)する / お受(う)けとりになる","scenarioCategory":"client_meeting","japanese":"【社外(しゃがい)：お客様(きゃくさま)から名刺(めいし)や書類(しょるい)を渡(わた)された時(とき)】\n「はい、確(たし)かに（　　　）いたしました。ありがとうございます。」","english":"[External: Given a business card or document by a client]\n'Yes, I have certainly received (humble) it. Thank you.'","options":["頂戴","おもらわれ","ご見学","お受け取り"],"correct":"頂戴","distractors":{"お受(う)け取(と)り":{"nuanceExplanation":"💡 Very polite trap! 'O~ni naru' is honorific. 💡 Context Map: [自分/ウチ] 🤲 ⬅️ 🪪 [お客様/ソト]\n*You* are receiving the item! Use the absolute maximum humble form 'Choudai itasu' for physical objects like cards/gifts.","followUpQuestionId":"n3_hono_031_followup"},"おもらわれ":{"nuanceExplanation":"💡 Logic-wise it works, but adding passive/honorific '-reru' to 'morau' is structurally awkward in formal Japanese."},"ご見学(けんがく)":{"nuanceExplanation":"💡 'Kengaku' means 'to tour/observe'. You don't tour a business card!"}},"explanation":{"en":"The missing word is 「拝受(はいじゅ)」. 「拝受いたしました」 is a humble expression for \"I humbly received.\" It's used in business settings, especially when receiving documents, business cards, or emails from a client or superior, to politely confirm receipt and show respect. It's a more formal and humble alternative to 「受け取りました」.","ja":"「拝受」は「受け取る」の謙譲語。お客様から書類などを受け取った際に使う丁寧な表現です。"}},
  {"id":"n3_hono_032","type":"grammar_adaptive","baseGrammar":"お詫(わ)び申(もう)し上(あ)げる","scenarioCategory":"email_reply","japanese":"【社外(しゃがい)：重大(じゅうだい)なクレーム対応(たいおう)】\n「この度(たび)は多大(ただい)なるご迷惑(めいわく)をおかけし、深(ふか)く（　　　）。」","english":"[External: Handling a major complaint]\n'I deeply apologize (humble) for causing you a great deal of trouble this time.'","options":["お詫び申し上げます","お謝りいたします","謝罪なさいます","お詫びになります"],"correct":"お詫び申し上げます","distractors":{"お謝(あやま)りいたします":{"nuanceExplanation":"💡 Good logic! However, the word 'ayamaru' is too casual for serious business apologies. Always upgrade 'Ayamaru' (to apologize) to 'Owabi moushiageru' (to humbly offer apologies)!","followUpQuestionId":"n3_hono_032_followup"},"謝罪(しゃざい)なさいます":{"nuanceExplanation":"💡 Careful! 'Nasaimasu' is honorific. You are the one apologizing, not the VIP client!"},"お詫(わ)びになります":{"nuanceExplanation":"💡 Too polite! 'O~ni naru' elevates the action. You are humbling yourself."}},"explanation":{"en":"The missing phrase is 「お詫(わ)び申(もう)し上(あ)げます」. This is a humble and very formal way to say \"I apologize.\" It's essential in business situations, especially when handling serious complaints or acknowledging significant trouble caused to a client. It conveys deep and sincere regret, far beyond a simple 「ごめんなさい」.","ja":"「お詫び申し上げます」は「謝る」の謙譲語。深く謝罪する気持ちを伝える、非常に丁寧な表現です。"}},
  {"id":"n3_hono_033","type":"grammar_adaptive","baseGrammar":"お呼(よ)びになる / お呼(よ)びする","scenarioCategory":"office_boss","japanese":"【社内(しゃない)：上司(じょうし)に呼(よ)ばれた時(とき)】\n「部長(ぶちょう)、私(わたし)をお（　　　）でしょうか。」","english":"[Internal: When called by the boss]\n'Manager, did you call (honorific) me?'","options":["呼びになりました","呼びしました","呼ばれました","呼んでいただきました"],"correct":"呼びになりました","distractors":{"呼(よ)びしました":{"nuanceExplanation":"💡 Critical Trap! 'O ~ suru' is humble. 💡 Context Map: [部長/上司] 🗣️ ➡️ 🏃‍♂️ [自分/ウチ]\nWho did the calling? The Boss! Elevate them with 'O-yobi ni naru'!","followUpQuestionId":"n3_hono_033_followup"},"呼(よ)ばれました":{"nuanceExplanation":"💡 Grammatically okay (honorific passive), but 'O-yobi ni naru' sounds vastly more professional in standard business scenes."},"呼(よ)んでいただきました":{"nuanceExplanation":"💡 Oops! This translates to 'I received the favor of you calling me (and I am grateful)'. Too unnatural for a direct daily question!"}},"explanation":{"en":"The missing word is 「お呼(よ)び」. 「お呼びでしょうか」 is an honorific expression meaning \"Were you calling for me?\" or \"Did you call me?\" It's used to politely inquire if a superior (like a manager) was summoning you, showing respect for their position. It's much more polite than 「呼(よ)びましたか？」.","ja":"「お呼びでしょうか」は「呼ぶ」の尊敬語。上司が自分を呼んだかを敬意をもって尋ねる表現です。"}},
  {"id":"n3_hono_034","type":"grammar_adaptive","baseGrammar":"でいらっしゃる / でございます","scenarioCategory":"telephone_reception","japanese":"【社外(しゃがい)：電話(でんわ)の取(と)り次(つ)ぎ】\n「お電話(でんわ)代(か)わりました。私(わたし)、営業部(えいぎょうぶ)の田中(たなか)（　　　）。」","english":"[External: Transferring a call]\n'I have taken over the call. I am (humble state) Tanaka from the sales department.'","options":["でございます","でいらっしゃいます","であります","です"],"correct":"でございます","distractors":{"でいらっしゃいます":{"nuanceExplanation":"💡 Extremely common trap! 'De irassharu' is honorific. 💡 Context Map: [自分/ウチ] 🧍‍♂️\nYou are introducing YOURSELF. You must use the humble/super-polite 'de gozaimasu'!","followUpQuestionId":"n3_hono_034_followup"},"であらせられます":{"nuanceExplanation":"💡 Way too polite! This is used for emperors or deities. A modern office client will be terrified!"},"です":{"nuanceExplanation":"💡 A bit too plain. When representing your company on the phone, 'de gozaimasu' makes you sound like a high-level professional."}},"explanation":{"en":"The missing word is 「でございます」. This is a humble and polite form of 「です」, used when stating one's name or affiliation in formal business settings, especially when speaking to external parties like clients over the phone. It elevates the listener while showing humility about oneself.","ja":"「でございます」は「です」の謙譲語。社外の人に対し、自分の名前を伝える際に使う丁寧な表現です。"}},
  {"id":"n3_hono_035","type":"grammar_adaptive","baseGrammar":"よろしいでしょうか / 構(かま)いません","scenarioCategory":"client_meeting","japanese":"【社外(しゃがい)：お客様(きゃくさま)の都合(つごう)を聞(き)く】\n「次回の打(う)ち合(あ)わせですが、来週(らいしゅう)の火曜日(かようび)で（　　　）か？」","english":"[External: Asking a client's convenience]\n'Regarding the next meeting, would next Tuesday be acceptable (honorific condition)?'","options":["よろしいでしょう","いいでしょう","構いません","大丈夫でしょう"],"correct":"よろしいでしょう","distractors":{"構(かま)いません":{"nuanceExplanation":"💡 Massive Business Trap! 'Kamaimasen' means 'I don't mind'. It is a top-down phrase. Never use it to ask or grant a client permission! 💡 Pro Tip: 'Yoroshii deshou ka' is the golden phrase.","followUpQuestionId":"n3_hono_035_followup"},"いいでしょう":{"nuanceExplanation":"💡 Too casual! 'Ii deshou ka' belongs in daily life, not in strict B2B scenarios."},"大丈夫(だいじょうぶ)でしょう":{"nuanceExplanation":"💡 'Daijoubu' is extremely ambiguous and often considered unprofessional by older generations in Japan."}},"explanation":{"en":"The missing phrase is 「よろしいでしょうか」. This is a highly polite and honorific way to ask \"Is that alright?\" or \"Is that acceptable?\" It's commonly used when asking about a client's or superior's convenience, schedule, or preference, indicating respect and careful consideration for their circumstances. It's much more formal than 「いいですか？」.","ja":"「よろしいでしょうか」は「良いですか」の丁寧語。「〜で問題ないか」と相手に敬意をもって尋ねます。"}},
  {"id":"n3_hono_036","type":"grammar_adaptive","baseGrammar":"恐(おそ)れ入(い)りますが","scenarioCategory":"office_reception","japanese":"【社外(しゃがい)：クッション言葉(ことば)・お客様(きゃくさま)に尋(たず)ねる】\n「（　　　）、お名前(なまえ)とご用件(ようけん)をお伺(うかが)いしてもよろしいでしょうか。」","english":"[External: Cushion word - asking a client]\n'Excuse me (I am terrified to ask), but may I ask your name and your business here?'","options":["恐れ入りますが","すみませんが","ご面倒ですが","あいにくですが"],"correct":"恐れ入りますが","distractors":{"すみませんが":{"nuanceExplanation":"💡 Perfect logic, but 'Sumimasen ga' is for daily life. 💡 Pro Vocabulary: In business, replace 'Sumimasen ga' entirely with 'Osore irimasu ga' (I am trembling with awe, but...)!","followUpQuestionId":"n3_hono_036_followup"},"ご面倒(めんどう)ですが":{"nuanceExplanation":"💡 Good guess! But 'Gomendou desu ga' (It is a hassle for you, but) is used when making them DO a physical task like filling out a form, not just asking their name."},"あいにくですが":{"nuanceExplanation":"💡 Oops! 'Ainiku' means 'unfortunately (I cannot meet your expectations)'. Used when denying a request!"}},"explanation":{"en":"The missing phrase is 「恐(おそ)れ入(い)りますが」. This is a very common \"cushion word\" (クッション言葉) meaning \"Excuse me, but...\" or \"I'm sorry to trouble you, but...\" It's used to soften the tone before making a request, asking a question, or delivering potentially difficult news to a client or superior, showing politeness and deference.","ja":"「恐れ入りますが」は依頼や質問前のクッション言葉。相手への配慮を示す丁寧な表現です。"}},
  {"id":"n3_hono_037","type":"grammar_adaptive","baseGrammar":"お手数(てすう)をおかけしますが","scenarioCategory":"email_reply","japanese":"【社外(しゃがい)：お客様(きゃくさま)に作業(さぎょう)をお願(ねが)いする】\n「（　　　）、こちらの書類(しょるい)にご記入(きにゅう)の上(うえ)、ご返送(へんそう)いただけますでしょうか。」","english":"[External: Asking a client to do a task]\n'I am sorry to take up your time/cause you, but could you fill out this document and send it back?'","options":["お手数をおかけしますが","ご面倒をおかけしますが","ご不便をおかけしますが","恐縮ですが"],"correct":"お手数をおかけしますが","distractors":{"ご面倒(めんどう)をおかけしますが":{"nuanceExplanation":"💡 Very close! 'Mendou' implies the task is genuinely annoying. 💡 Pro Vocabulary: 'O-tessu' (taking the hands/time) is the absolute standard and most elegant way to apologize for making a client work.","followUpQuestionId":"n3_hono_037_followup"},"ご不便(ふべん)をおかけしますが":{"nuanceExplanation":"💡 Nice attempt! 'Fuben' (inconvenience) is used when a system goes down or a facility is closed."},"恐(おそ)縮(しゅく)ですが":{"nuanceExplanation":"💡 Good logic! 'Kyoushuku' works well for general requests, but when giving them a physical/clerical task like 'filling out a form', 'O-tesuu' is king!"}},"explanation":{"en":"The missing phrase is 「恐縮(きょうしゅく)ですが」. This is another \"cushion word\" similar to 「恐れ入りますが」, meaning \"I'm sorry, but I'm deeply grateful/humbled to ask...\" It's used when making a request that might inconvenience the other person, conveying a sense of being indebted or apologetic for imposing upon them. It softens the request.","ja":"「恐縮ですが」は相手に依頼する際のクッション言葉。相手への手間をかけることへの申し訳なさを表します。"}},
  {"id":"n3_hono_038","type":"grammar_adaptive","baseGrammar":"あいにく","scenarioCategory":"telephone_reception","japanese":"【社外(しゃがい)：お客様(きゃくさま)の希望(きぼう)に沿(そ)えない時(とき)】\n「誠(まこと)に恐(おそ)れ入(い)りますが、ご指定(してい)の商品(しょうひん)は（　　　）品切(しなぎ)れとなっております。」","english":"[External: When unable to meet customer's wish]\n'I am truly sorry, but unfortunately the product you specified is out of stock.'","options":["あいにく","残念ながら","悪いですが","運悪く"],"correct":"あいにく","distractors":{"残念(ざんねん)ながら":{"nuanceExplanation":"💡 Perfect meaning, but a bit dramatic! 💡 Pro Vocabulary: In B2B situations, 'Ainiku' (unfortunately/as luck would have it) softens the blow of a refusal beautifully without sounding overly emotional.","followUpQuestionId":"n3_hono_038_followup"},"悪(わる)いですが":{"nuanceExplanation":"💡 Too casual! Sounds like 'My bad, but...' Keep it out of the boardroom!"},"運悪(うんわる)く":{"nuanceExplanation":"💡 Too literal! 'Un waruku' (with bad luck) makes it sound like your company is cursed."}},"explanation":{"en":"The missing word is 「あいにく」. This means \"unfortunately\" or \"regrettably.\" It's used to express regret when you cannot meet a request or when something undesirable has happened, often preceding a polite refusal or explanation in business communication. It softens the bad news.","ja":"「あいにく」は「残念ながら」の意味。相手の期待に応えられない時に使う、丁寧な言葉です。"}},
  {"id":"n3_hono_039","type":"grammar_adaptive","baseGrammar":"差(さ)し支(つか)えなければ","scenarioCategory":"client_meeting","japanese":"【社外(しゃがい)：お客様(きゃくさま)の連絡先(れんらくさき)を聞(き)く】\n「（　　　）、本件(ほんけん)について後日(ごじつ)ご連絡(れんらく)するため、お電話番号(でんわばんごう)を伺(うかが)えますか。」","english":"[External: Asking a client's contact info]\n'If you don't mind (if it does not hinder you), could I ask for your phone number so we can contact you later regarding this matter?'","options":["差し支えなければ","問題がなければ","よろしければ","よろしかったら"],"correct":"差し支えなければ","distractors":{"よろしければ":{"nuanceExplanation":"💡 Good guess! 'Yoroshikereba' works, but it's a bit light for asking personal information. 💡 Pro Vocabulary: 'Sashitsukae nakereba' (If it poses no obstacle/inconvenience) is the ultimate respectful way to ask for a favor or private data.","followUpQuestionId":"n3_hono_039_followup"},"問題(もんだい)がなければ":{"nuanceExplanation":"💡 Clear logic, but slightly too direct. 'Sashitsukae' implies a delicate consideration of their boundaries."},"よろしかったら":{"nuanceExplanation":"💡 Too casual! This is the infamous 'baito keigo' (part-time job Japanese). Avoid in formal business!"}},"explanation":{"en":"The missing phrase is 「差(さ)し支(つか)えなければ」. This means \"If it's not inconvenient for you\" or \"If you don't mind.\" It's a very polite and deferential way to ask for personal information or make a request, implying that the other person is free to refuse without offense. It shows great consideration for their circumstances.","ja":"「差し支えなければ」は「問題なければ」の意味。相手に何かを尋ねる際の配慮を示す丁寧な言葉です。"}},
  {"id":"n3_hono_040","type":"grammar_adaptive","baseGrammar":"お忙(いそが)しいところ","scenarioCategory":"company_tour","japanese":"【社外(しゃがい)：お客様(きゃくさま)が来社(らいしゃ)した時(とき)の第一声(だいいっせい)】\n「本日は（　　　）、弊社(へいしゃ)までお越(こ)しいただき誠(まこと)にありがとうございます。」","english":"[External: First words when a client visits]\n'Thank you very much for coming to our company today despite you being in a busy place/time.'","options":["お忙しいところ","忙しいのに","お時間がないのに","ご多忙の中で"],"correct":"お忙しいところ","distractors":{"忙(いそが)しいのに":{"nuanceExplanation":"💡 Grammar is true, but tone is a disaster! '~noni' implies complaining or surprise. 💡 Pro Vocabulary: Always package gratitude with 'O-isogashii tokoro' (At a time when you are busy).","followUpQuestionId":"n3_hono_040_followup"},"お時間(じかん)がないのに":{"nuanceExplanation":"💡 Too blunt! Don't directly declare that the client 'has no time'. Respectfully address their 'busy state'."},"ご多忙(たぼう)の中で":{"nuanceExplanation":"💡 Very close! In writing, 'Gotabou no naka' is used, but in spoken conversation, 'Oisogashii tokoro' is much more natural."}},"explanation":{"en":"The missing phrase is 「お忙(いそが)しいところ」. This literally means \"in your busy time/place.\" It's a standard polite greeting and expression of thanks when a client or important guest visits, acknowledging that they took time out of their busy schedule to come. It conveys a deep sense of welcome and respect.","ja":"「お忙しいところ」は、忙しい中を訪問してくれた相手への感謝と敬意を表す言葉です。"}},
  {"id":"n3_hono_041","type":"grammar_adaptive","baseGrammar":"ご足労(そくろう)をおかけしました","scenarioCategory":"client_visit","japanese":"【社内(しゃない)：来社(らいしゃ)してくださったお客様(きゃくさま)へ】\n「本日は遠(とお)いところ、（　　　）。さっそくですが会議室(かいぎしつ)へご案内(あんない)いたします。」","english":"[Internal: To a client who visited our company]\n'Thank you for taking the trouble to come from so far away today. I will guide you to the meeting room immediately.'","options":["ご足労をおかけしました","ご来店いただき","お疲れ様でした","よく来てくださいました"],"correct":"ご足労をおかけしました","distractors":{"お疲(つか)れ様(さま)でした":{"nuanceExplanation":"💡 Extremely common mistake! 'Otsukaresama' is for colleagues (Uchi) who worked hard. NEVER use it for clients! 💡 Pro Vocabulary: Deploy 'Go-sokurou wo okake shimashita' (I apologize for making your feet work to come here) for ultimate VIP respect.","followUpQuestionId":"n3_hono_041_followup"},"ご来店(らいてん)いただき":{"nuanceExplanation":"💡 'Goraiten' means 'coming to the store'. Usually, formal B2B offices are not 'shops/stores'."},"よく来(き)てくださいました":{"nuanceExplanation":"💡 A bit too warm and casual! It sounds like a grandmother welcoming her grandchildren."}},"explanation":{"en":"The missing phrase is 「ご足労(そくろう)いただきありがとうございます」. 「ご足労」 refers to the trouble or effort taken to travel somewhere. This phrase expresses gratitude to a guest, especially a client, who has made an effort to visit from afar. It acknowledges their journey and shows sincere appreciation for their effort.","ja":"「ご足労」は遠方から来る労力を表す謙譲語。お客様への感謝と労をねぎらう表現です。"}},
  {"id":"n3_hono_042","type":"grammar_adaptive","baseGrammar":"お待(ま)たせいたしました","scenarioCategory":"office_reception","japanese":"【社外(しゃがい)：受付(うけつけ)でお客様(きゃくさま)を呼(よ)ぶ時(とき)】\n「大変(たいへん)（　　　）。担当(たんとう)の山田(やまだ)が参(まい)りました。」","english":"[External: Calling a client at reception]\n'We have kept you waiting greatly. The person in charge, Yamada, has arrived.'","options":["お待たせいたしました","お待ちいたしました","お待たれしました","お待ちどうさまでした"],"correct":"お待たせいたしました","distractors":{"お待(ま)ちいたしました":{"nuanceExplanation":"💡 Grammar trap! 'Omachi itasu' means *I* HUMBLY WAITED. But the client is the one who waited! You made them wait, so it's 'Omatase-itashimashita'.","followUpQuestionId":"n3_hono_042_followup"},"お待(ま)ちどうさまでした":{"nuanceExplanation":"💡 Too casual! This is what a ramen shop owner says when serving noodles. Keep it out of the executive suite!"},"お待(ま)たれしました":{"nuanceExplanation":"💡 'Matare' is a broken passive construction in this formal context."}},"explanation":{"en":"The missing phrase is 「お待(ま)たせいたしました」. This is a very polite and humble apology meaning \"I am very sorry to have kept you waiting.\" It's a standard phrase used in customer service and business settings when someone has been delayed or kept waiting, showing consideration for their time.","ja":"「お待たせいたしました」は、お客様を待たせたことへの謝罪の丁寧な表現です。"}},
  {"id":"n3_hono_043","type":"grammar_adaptive","baseGrammar":"ご査収(さしゅう)のほど","scenarioCategory":"email_reply","japanese":"【社外(しゃがい)：メールで請求書(せいきゅうしょ)などのファイルをお送(おく)りする時(とき)】\n「本日(ほんじつ)、今月分(こんげつぶん)の請求書(せいきゅうしょ)をPDFで添付(てんぷ)いたしました。（　　　）よろしくお願(ねが)い申(もう)し上(あ)げます。」","english":"[External: Emailing a file like an invoice]\n'Today, I have attached this month's invoice as a PDF. Please respectfully check and receive it.'","options":["ご査収のほど","ご確認してください","見てくださいますよう","お受け取りのほど"],"correct":"ご査収のほど","distractors":{"ご確認(かくにん)してください":{"nuanceExplanation":"💡 'Gokakunin shite kudasai' is grammatically okay but sounds a bit like an order. 💡 Pro Vocabulary: Deploy 'Go-sashuu no hodo' (Please check and receive the contents). It is the absolute king of email attachments!","followUpQuestionId":"n3_hono_043_followup"},"お受(う)け取(と)りのほど":{"nuanceExplanation":"💡 'O-uketori' means to simply receive. 'Sashuu' specifically includes the meaning of 'checking the contents inside'."},"見(み)てくださいますよう":{"nuanceExplanation":"💡 Too casual. Always use formal Sino-Japanese words (Kango) like 'Kakunin' or 'Sashuu' in written business Japanese."}},"explanation":{"en":"The missing phrase is 「ご査収(さしゅう)のほど」. 「ご査収」 is a formal and humble request for the recipient to check, confirm, and receive a document. 「ご査収のほどよろしくお願い申し上げます」 is a very common polite closing phrase in business emails when attaching files like invoices or reports for the recipient's review and acknowledgment.","ja":"「ご査収」は添付書類の確認・受領を依頼する際の丁寧語。ビジネスメールで使われます。"}},
  {"id":"n3_hono_044","type":"grammar_adaptive","baseGrammar":"よろしいでしょうか","scenarioCategory":"telephone_reception","japanese":"【社外(しゃがい)：内容(ないよう)の最終確認(さいしゅうかくにん)をする時(とき)】\n「それでは、ご注文(ちゅうもん)いただいた商品はAタイプの青色(あおいろ)で（　　　）？」","english":"[External: Final confirmation of contents]\n'Well then, the product you ordered is the A-type in blue, is that correct?'","options":["よろしいでしょうか","よろしかったでしょうか","いいでしょうか","問題ないですか"],"correct":"よろしいでしょうか","distractors":{"よろしかったでしょうか":{"nuanceExplanation":"💡 Massive Baito-Keigo Trap! Making it past tense ('yoroshikatta') when confirming a current fact is considered extremely unprofessional by Japanese business standards. Always use the present tense 'yoroshii deshou ka'!","followUpQuestionId":"n3_hono_044_followup"},"いいでしょうか":{"nuanceExplanation":"💡 Too casual! Upgrade 'ii' directly to 'yoroshii' for instant business elegance."},"問題(もんだい)ないですか":{"nuanceExplanation":"💡 Direct and a bit aggressive. Asking 'Is there no problem?' puts defensive pressure on the client."}},"explanation":{"en":"The missing phrase is 「よろしかったでしょうか」. This is a polite way to confirm something that was previously discussed or agreed upon, meaning \"Was that correct?\" or \"Was that alright?\" It shows carefulness and respect when making a final check with a client or superior about previously stated details.","ja":"「よろしかったでしょうか」は、過去の確認事項を丁寧に再確認する表現です。"}},
  {"id":"n3_hono_045","type":"grammar_adaptive","baseGrammar":"誠(まこと)にありがとうございます","scenarioCategory":"client_meeting","japanese":"【社外(しゃがい)：プロジェクトが成功(せいこう)して感謝(かんしゃ)を伝(つた)える時(とき)】\n「この度(たび)は弊社(へいしゃ)を全面的(ぜんめんてき)にサポートしていただき、（　　　）。」","english":"[External: Expressing gratitude after a successful project]\n'Thank you truly (humbly) for supporting our company fully this time.'","options":["誠にありがとうございます","本当にありがとうございます","感謝いたします","ありがとうございます"],"correct":"誠にありがとうございます","distractors":{"本当(ほんとう)にありがとうございます":{"nuanceExplanation":"💡 'Hontou ni' is perfectly fine, but slightly conversational. 💡 Pro Vocabulary: In highly formal B2B writing/speeches, use 'Makoto ni' (truly/sincerely) to sound incredibly professional.","followUpQuestionId":"n3_hono_045_followup"},"感謝(かんしゃ)いたします":{"nuanceExplanation":"💡 'Kansha itashimasu' is polite, but it lacks the depth of 'Makoto ni arigatou gozaimasu' or 'Kansha moushiagemasu' (which is the ultimate humble form)."},"ありがとうございます":{"nuanceExplanation":"💡 Too standard for a major project success. Add the intensifier 'Makoto ni' to show deep respect."}},"explanation":{"en":"The missing phrase is 「心(こころ)より感謝(かんしゃ)申(もう)し上(あ)げます」. This is a highly formal and humble expression meaning \"I express my heartfelt gratitude.\" It's used in significant business contexts to convey profound appreciation for substantial support or contributions, showing the utmost respect to the other party.","ja":"「心より感謝申し上げます」は、深い感謝の気持ちを伝える最上級の敬語です。"}},
  {"id":"n3_hono_046","type":"grammar_adaptive","baseGrammar":"引(ひ)き続(つづ)きよろしくお願(ねが)い申(もう)し上(あ)げます","scenarioCategory":"email_reply","japanese":"【社外(しゃがい)：ビジネスメールの最後(さいご)の一文(いちぶん)】\n「それでは、今後(こんご)とも（　　　）。」","english":"[External: The final sentence of a business email]\n'Well then, please continue to treat us well (humble) going forward.'","options":["変わらぬお引き立てを賜りますようお願い申し上げます","引き続きよろしくお願いします","これからもよろしくです","今後もよろしくお願いいたします"],"correct":"変わらぬお引き立てを賜りますようお願い申し上げます","distractors":{"引(ひ)き続(つづ)きよろしくお願(ねが)いします":{"nuanceExplanation":"💡 'Yoroshiku onegai shimasu' is polite enough for daily life, but 💡 Pro Vocabulary: At the absolute end of a highly formal email, use the stunning set phrase 'Kawaranu o-hikitate wo tamawarimasu you onegai moushiagemasu' (We humbly request your continued patronage).","followUpQuestionId":"n3_hono_046_followup"},"今後(こんご)もよろしくお願(ねが)いいたします":{"nuanceExplanation":"💡 'Itashimasu' is humble, but the 'O-hikitate wo tamawaru' phrase is the highest rank of corporate elegance."},"これからもよろしくです":{"nuanceExplanation":"💡 Way too casual! Only use this in a gaming chat!"}},"explanation":{"en":"This is a standard polite closing phrase used in business correspondence. It expresses a humble wish for continued good relations or cooperation with the recipient. You use it at the end of business emails or letters to politely request ongoing support, cooperation, or good treatment, signifying a desire for a favorable relationship into the future. Example: 「それでは、今後ともよろしくお願いいたします。」","ja":"ビジネスメールの結びで、今後も良好な関係や協力を願う際に使われる丁寧な表現です。 例： 「それでは、今後ともよろしくお願いいたします。」"}},
  {"id":"n3_hono_047","type":"grammar_adaptive","baseGrammar":"折(お)り返(かえ)しご連絡(れんらく)いたします","scenarioCategory":"telephone_reception","japanese":"【社外(しゃがい)：担当者(たんとうしゃ)が不在(ふざい)で、後(あと)で電話(でんわ)をかけ直(なお)させる時(とき)】\n「担当(たんとう)の山田(やまだ)が戻(もど)りましたら、すぐに（　　　）。」","english":"[External: When the PIC is out, promising to call back]\n'When the person in charge, Yamada, returns, he will call you back (humble) immediately.'","options":["折り返しご連絡させます","折り返しご連絡いたします","折り返しお電話なさいます","折り返しお電話になります"],"correct":"折り返しご連絡させます","distractors":{"折(お)り返(かえ)しご連絡(れんらく)いたします":{"nuanceExplanation":"💡 A very tricky trap! 'Itashimasu' means 'I will do it'. But Yamada is the one calling back! Since Yamada is Uchi, you make him do it: 'Go-renraku sasemasu' (I will make him contact you).","followUpQuestionId":"n3_hono_047_followup"},"折(お)り返(かえ)しお電話(でんわ)なさいます":{"nuanceExplanation":"💡 Oops! 'Nasaru' is honorific. Yamada is Uchi, so you must lower him!"},"折(お)り返(かえ)しお電話(でんわ)になります":{"nuanceExplanation":"💡 'O~ni naru' elevates the action. You cannot elevate Yamada in front of a client!"}},"explanation":{"en":"This phrase is used by an office worker to inform a caller that the responsible person is currently unavailable but will contact them shortly after returning. You use it when you are receiving a call for someone who is out of the office, promising on their behalf that they will make a return call or contact as soon as they are back. Example: 「担当の山田が戻りましたら、すぐにご連絡いたします。」","ja":"担当者が不在の場合に、戻り次第こちらから連絡することを丁寧に伝える表現です。 例： 「担当の山田が戻りましたら、すぐにご連絡いたします。」"}},
  {"id":"n3_hono_048","type":"grammar_adaptive","baseGrammar":"〜とお伝(つた)えいただけますでしょうか","scenarioCategory":"message_relay","japanese":"【社外(しゃがい)：電話(でんわ)の相手(あいて)に伝言(でんごん)をお願(ねが)いする時(とき)】\n「恐(おそ)れ入(い)りますが、田中様(たなかさま)に、会議(かいぎ)の資料(しりょう)は予定通(よていどお)り準備(じゅんび)できたと（　　　）。」","english":"[External: Asking the receiver to pass a message]\n'Excuse me, but could you please pass the message (honorific) to Mr. Tanaka that the meeting documents are ready as planned?'","options":["お伝えいただけますでしょうか","お伝えいたしますでしょうか","申し伝えますでしょうか","申し上げますでしょうか"],"correct":"お伝えいただけますでしょうか","distractors":{"申(もう)し伝(つた)えますでしょうか":{"nuanceExplanation":"💡 Tricky trap! 'Moushitsutaeru' is humble (Uchi -> Uchi). 💡 Context Map: [自分/ウチ] 📞 ➡️ 🗣️[電話口の相手/ソト]\n*The receiver* is doing the passing! So you must respectfully ask them to do it with 'O-tsutae itadakemasu deshou ka' (Could I receive your generous action of passing).","followUpQuestionId":"n3_hono_048_followup"},"お伝(つた)えいたしますでしょうか":{"nuanceExplanation":"💡 'Itasu' is humble. You are asking if *I* should pass the message. But you want the person on the phone to do it!"},"申(もう)し上(あ)げますでしょうか":{"nuanceExplanation":"💡 'Moushiageru' just means 'to say humbly'. It lacks the nuance of 'relaying' (tsutaeru) a specific message."}},"explanation":{"en":"This phrase is used when you want to politely ask the person you are speaking with on the phone to relay a message to a third party. Preceded by 「恐れ入りますが」 (Excuse me, but), you use this to humbly request that the listener perform the action of passing on information to someone else honorifically. Example: 「恐れ入りますが、田中様に、会議の資料は予定通り準備できたとお伝えいただけますでしょうか。」","ja":"電話の相手に、第三者への伝言を非常に丁寧に依頼する際に使います。 例： 「恐れ入りますが、田中様に、会議の資料は予定通り準備できたとお伝えいただけますでしょうか。」"}},
  {"id":"n3_hono_049","type":"grammar_adaptive","baseGrammar":"突然の〜となり、誠に申し訳ございません","scenarioCategory":"email_reply","japanese":"【社外(しゃがい)：何(なに)の前触(まえぶ)れもなくメールで仕事(しごと)を依頼(いらい)する時(とき)】\n「（　　　）、本日はAプロジェクトの件(けん)でご相談(そうだん)がございます。」","english":"[External: Emailing a work request out of the blue]\n'I am truly sorry this comes as a sudden contact, but today I have a consultation regarding Project A.'","options":["突然のご連絡となり、誠に申し訳ございません","いきなり連絡してすみません","急にメールしてごめんなさい","お忙しいところびっくりさせて恐縮です"],"correct":"突然のご連絡となり、誠に申し訳ございません","distractors":{"いきなり連絡(れんらく)してすみません":{"nuanceExplanation":"💡 'Ikinari' and 'Sumimasen' are too casual. 💡 Pro Vocabulary: The ironclad business set phrase for cold emails is 'Totsuzen no gorenraku to nari, makoto ni moushiwake gozaimasen'. Memorize the entire block!","followUpQuestionId":"n3_hono_049_followup"},"急(きゅう)にメールしてごめんなさい":{"nuanceExplanation":"💡 'Gomen nasai' is forbidden in professional business! It sounds extremely immature."},"お忙(いそが)しいところびっくりさせて恐縮(きょうしゅく)です":{"nuanceExplanation":"💡 'Bikkuri saseru' (surprising you) is too emotional/dramatic. Keep it strictly professional."}},"explanation":{"en":"This is an introductory phrase used in business emails to apologize for making an unannounced or sudden contact, especially when initiating a new topic or request. It is a polite way to start an email when you are contacting someone without prior arrangement, acknowledging that your message might be unexpected or an imposition. Example: 「突然のご連絡で恐縮ですが、本日はAプロジェクトの件でご相談がございます。」","ja":"事前の連絡なしに急に連絡をする際に、その非礼を詫びる丁寧なメールの冒頭表現です。 例： 「突然のご連絡で恐縮ですが、本日はAプロジェクトの件でご相談がございます。」"}},
  {"id":"n3_hono_050","type":"grammar_adaptive","baseGrammar":"貴社(きしゃ)の益々(ますます)のご発展(はってん)をお祈(いの)り申(もう)し上(あ)げます","scenarioCategory":"email_reply","japanese":"【社外(しゃがい)：新年の挨拶(あいさつ)や、取引(とりひき)後(ご)の非常(ひじょう)に丁寧(ていねい)な手紙(てがみ)の最後(さいご)】\n「末筆(まっぴつ)ではございますが、（　　　）。」","english":"[External: End of a New Year's greeting or a very formal letter]\n'Please excuse the briefness of my pen (standard closer), but I pray (humble) for the ever-increasing development of your esteemed company.'","options":["貴社の益々のご発展をお祈り申し上げます","御社がこれからも成長するよう祈っております","あなたの会社がもっと成功するよう願っています","これからも一緒に頑張りましょう"],"correct":"貴社の益々のご発展をお祈り申し上げます","distractors":{"御社(おんしゃ)がこれからも成長(せいちょう)するよう祈(いの)っております":{"nuanceExplanation":"💡 Extremely high-level trap! 'Onsha' (御社) is for SPOKEN language. In written letters/emails, you MUST use 'Kisha' (貴社). 💡 Pro Vocabulary: Lock in the entire legendary set phrase: 'Kisha no masumasu no go-hatten wo oinori moushiagemasu'!","followUpQuestionId":"n3_hono_050_followup"},"あなたの会社(かいしゃ)がもっと成功(せいこう)するよう願(ねが)っています":{"nuanceExplanation":"💡 Way too direct! 'Anata' is rarely used in business, and writing out 'success' lacks the refined poetic touch of 'Go-hatten' (Development/expansion)."},"これからも一緒(いっしょ)に頑張(がんば)りましょう":{"nuanceExplanation":"💡 Too sweaty and casual! You aren't playing on the same sports team. Maintain a highly respectful distance."}},"explanation":{"en":"This is a very formal closing phrase, often used in highly polite business letters, New Year's greetings, or other formal correspondence. It expresses a humble wish for the recipient company's continued prosperity and development. It usually follows 「末筆ではございますが」 (a humble phrase meaning \"though this is the last of my writing/a postscript\"). Example: 「末筆ではございますが、貴社の益々のご発展をお祈り申し上げます。」","ja":"新年の挨拶や非常に丁寧な手紙の結びで、相手企業のさらなる発展を謙虚に願う最上級の敬語表現です。 例： 「末筆ではございますが、貴社の益々のご発展をお祈り申し上げます。」"}},
];

export const n3_business_honorifics_followup = [
  {
    "id": "n3_hono_001_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：お客様(きゃくさま)への返事(へんじ)】\n「はい、先(さき)ほどお送(おく)りいただいたメールの資料(しりょう)は、確(たし)かに（　　　）。」",
    "english": "[External: Replying to a client]\n'Yes, I have certainly looked at (humble) the document in the email you sent earlier.'",
    "options": [
      "拝見(はいけん)しました",
      "ご覧(らん)になりました",
      "拝見(はいけん)されました",
      "お見(み)せしました"
    ],
    "correct": "拝見(はいけん)しました",
    "distractors": {
      "ご覧(らん)になりました": {
        "nuanceExplanation": "💡 Nice try! 💡 Context Map: [自分/ウチ] 👀 ➡️ 🏢 [お客様/ソト]\nThe actor looking at the document is *you*. Humbly use 'haiken suru'!"
      }
    },
    "explanation": {
      "en": "The correct option is '拝見しました'. 「拝見する」 is the humble form (kenjougo) of 「見る」 (to see/look). It is used to show respect to the other party (such as a client or superior) by humbling your own action of looking at or reviewing their materials/emails. In the context of '\\'Yes, I have certainly looked at (humble) the document in the email you sent earlier.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「拝見しました」です。「拝見する」は「見る」の謙譲語で、自分の「見る」という行為をへりくだることで、相手（お客様や上司）への敬意を表します。 「「はい、先(さき)ほどお送(おく)りいただいたメールの資料(しりょう)は、確(たし)かに（　　　）。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_002_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：受付(うけつけ)での対応(たいおう)】\n「いらっしゃいませ。本日(ほんじつ)、弊社(へいしゃ)の社長(しゃちょう)にご用件(ようけん)があって（　　　）のは、A社(しゃ)の佐藤様(さとうさま)ですね。」",
    "english": "[External: Reception]\n'Welcome. You are Mr. Sato from Company A, who has come (honorific) to see our president today, correct?'",
    "options": [
      "いらっしゃった",
      "参(まい)った",
      "伺(うかが)った",
      "お越(こ)しした"
    ],
    "correct": "いらっしゃった",
    "distractors": {
      "参(まい)った": {
        "nuanceExplanation": "💡 Close! 💡 Context Map: [自社の社長/ウチ] 🏢 ⬅️🚶‍♂️ [お客様/ソト]\nThe actor 'coming' is the client (Soto). Honor them with 'irassharu'!"
      },
      "伺(うかが)った": {
        "nuanceExplanation": "💡 Good guess! But 'ukagau' is deeply humble. You must not humble the VIP client!"
      },
      "お越(こ)しした": {
        "nuanceExplanation": "💡 Nice attempt! The correct honorific noun is 'okoshi ni natta', not 'okoshi shita' (which mixes honorific and humble structures)."
      }
    },
    "explanation": {
      "en": "The correct option is 'いらっしゃった'. 「いらっしゃる」 is the honorific form (sonkeigo) of 「いる」 (to be), 「行く」 (to go), and 「来る」 (to come). It elevates the action of the other party (client, superior, or guest) to show respect. In the context of '\\'Welcome. You are Mr. Sato from Company A, who has come (honorific) to see our president today, correct?\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「いらっしゃった」です。「いらっしゃる」は「いる」「行く」「来る」の尊敬語で、相手（お客様、上司、ゲストなど）の行為に対して敬意を表し、高めて表現します。 「「いらっしゃいませ。本日(ほんじつ)、弊社(へいしゃ)の社長(しゃちょう)にご用件(ようけん)があって（　　　）のは、A社(しゃ)の佐藤様(さとうさま)ですね。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_003_followup",
    "type": "grammar_recovery",
    "japanese": "【社内(しゃない)：同僚(どうりょう)との会話(かいわ)】\n「この美味(おい)しいお菓子(かし)は、出張(しゅっちょう)のお土産(みやげ)として課長(かちょう)が（　　　）ものです。」",
    "english": "[Internal: Conversing with a colleague]\n'These delicious sweets are what the Section Manager gave us (honorific) as a souvenir from his business trip.'",
    "options": [
      "くださった",
      "いただいた",
      "もらった",
      "さしあげた"
    ],
    "correct": "くださった",
    "distractors": {
      "いただいた": {
        "nuanceExplanation": "💡 Nice try! Look at the particle '課長【が】' (The boss is the subject). Since the boss gave it, use 'kudasaru'. 💡 Pro Tip: 'A が kudasaru' vs 'A から itadaku'."
      }
    },
    "explanation": {
      "en": "The correct option is 'くださった'. 「くださる」 is the honorific form (sonkeigo) of 「くれる」 (to give to me). It elevates the action of a superior or client giving something to you, showing gratitude and respect. In the context of '\\'These delicious sweets are what the Section Manager gave us (honorific) as a souvenir from his business trip.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「くださった」です。「くださる」は「くれる」の尊敬語で、上司やお客様が自分に対して何かを与えてくれた行為を高め、感謝と敬意を込めて表現します。 「「この美味(おい)しいお菓子(かし)は、出張(しゅっちょう)のお土産(みやげ)として課長(かちょう)が（　　　）ものです。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_004_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：お客様(きゃくさま)への返事(へんじ)】\n「はい、御社(おんしゃ)の素晴(すば)らしい新製品(しんせいひん)のうわさは、私(わたし)もよく（　　　）。」",
    "english": "[External: Replying to a client]\n'Yes, I also know (humble) well the rumors about your company's wonderful new product.'",
    "options": [
      "存(ぞん)じ上(あ)げております",
      "ご存(ぞん)じです",
      "知(し)られております",
      "わかっております"
    ],
    "correct": "存(ぞん)じ上(あ)げております",
    "distractors": {
      "ご存(ぞん)じです": {
        "nuanceExplanation": "💡 Look closely! 💡 Context Map: [自分/ウチ] 🧠 ➡️ 🏢 [お客様の新製品/ソト]\nThe subject knowing the product is *you*. Use 'zonjiagete-orimasu'!"
      }
    },
    "explanation": {
      "en": "The correct option is '存じ上げております'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'Yes, I also know (humble) well the rumors about your company\\'s wonderful new product.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「存じ上げております」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「はい、御社(おんしゃ)の素晴(すば)らしい新製品(しんせいひん)のうわさは、私(わたし)もよく（　　　）。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_005_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：受付(うけつけ)でお客様(きゃくさま)を迎(むか)える】\n「お待(ま)ちしておりました。A社(しゃ)の田中様(たなかさま)で（　　　）ね。どうぞ奥(おく)の部屋(へや)へお入(はい)りください。」",
    "english": "[External: Welcoming a client at reception]\n'We have been expecting you. You are Mr. Tanaka from Company A (honorific), correct? Please enter the room at the back.'",
    "options": [
      "いらっしゃいます",
      "おります",
      "おられます",
      "いられます"
    ],
    "correct": "いらっしゃいます",
    "distractors": {
      "おります": {
        "nuanceExplanation": "💡 Almost! 💡 Context Map: [自分/ウチ] 🏢 ⬅️ 🚶‍♂️ [お客様/ソト]\nTanaka is Soto (Outside). Elevate him using the beautiful honorific 'irasshaimasu'."
      }
    },
    "explanation": {
      "en": "The correct option is 'いらっしゃいます'. 「いらっしゃる」 is the honorific form (sonkeigo) of 「いる」 (to be), 「行く」 (to go), and 「来る」 (to come). It elevates the action of the other party (client, superior, or guest) to show respect. In the context of '\\'We have been expecting you. You are Mr. Tanaka from Company A (honorific), correct? Please enter the room at the back.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「いらっしゃいます」です。「いらっしゃる」は「いる」「行く」「来る」の尊敬語で、相手（お客様、上司、ゲストなど）の行為に対して敬意を表し、高めて表現します。 「「お待(ま)ちしておりました。A社(しゃ)の田中様(たなかさま)で（　　　）ね。どうぞ奥(おく)の部屋(へや)へお入(はい)りください。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_006_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：お客様(きゃくさま)への質問(しつもん)】\n「こちらの書類(しょるい)には、ボールペンでサインを（　　　）か？」",
    "english": "[External: Asking a client]\n'Will you sign (honorific) these documents with a ballpoint pen?'",
    "options": [
      "なさいます",
      "いたします",
      "させられます",
      "あらせられます"
    ],
    "correct": "なさいます",
    "distractors": {
      "いたします": {
        "nuanceExplanation": "💡 Nice guess! 💡 Context Map: [自分/ウチ] 📄 ⬅️ 🖊️ [お客様/ソト]\nThe client (Soto) is signing. Elevate their action immediately with 'nasaimasu'!"
      },
      "させられます": {
        "nuanceExplanation": "💡 Oops! That means 'will you be forced to sign'. Too aggressive for a client!"
      }
    },
    "explanation": {
      "en": "The correct option is 'なさいます'. 「なさる」 or 「なさいます」 is the honorific form (sonkeigo) of 「する」 (to do). It elevates the actions or tasks performed by a superior or client, showing respect to their position. In the context of '\\'Will you sign (honorific) these documents with a ballpoint pen?\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「なさいます」です。「なさる/なさいます」は「する」の尊敬語で、上司やお客様が「する（行う）」という行為に対して敬意を表し、高めて表現します。 「「こちらの書類(しょるい)には、ボールペンでサインを（　　　）か？」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_007_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：お客様(きゃくさま)への挨拶(あいさつ)】\n「本日(ほんじつ)は遠(とお)いところをお越(こ)しいただき、心(こころ)より感謝(かんしゃ)（　　　）。」",
    "english": "[External: Greeting a client]\n'I would like to express (humble) my heartfelt gratitude to you for coming from so far away today.'",
    "options": [
      "申(もう)し上(あ)げます",
      "おっしゃいます",
      "申(もう)されます",
      "言(い)われます"
    ],
    "correct": "申(もう)し上(あ)げます",
    "distractors": {
      "おっしゃいます": {
        "nuanceExplanation": "💡 Very close! Who is expressing gratitude? It's *you* (Uchi). Humbly serve them your gratitude with 'moushiagemasu'. 💡 Pro Tip: 'Kansha moushiageru' is a pro-level set phrase."
      }
    },
    "explanation": {
      "en": "The correct option is '申し上げます'. 「申し上げる」 or 「申す」 is the humble form (kenjougo) of 「言う」 (to say). It humbles your own action of speaking or introducing yourself, showing respect to the listener. In the context of '\\'I would like to express (humble) my heartfelt gratitude to you for coming from so far away today.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「申し上げます」です。「申し上げる/申す」は「言う」の謙譲語で、自分が「言う（伝える）」または自己紹介する行為をへりくだることで、聞き手に対する敬意を表します。 「「本日(ほんじつ)は遠(とお)いところをお越(こ)しいただき、心(こころ)より感謝(かんしゃ)（　　　）。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_008_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：謝罪(しゃざい)の場面(ばめん)】\n「この度(たび)は弊社(へいしゃ)の製品(せいひん)でご迷惑(めいわく)をおかけし、深(ふか)くお詫(わ)び（　　　）。」",
    "english": "[External: Apologizing]\n'I deeply apologize (humble) for causing you trouble with our product this time.'",
    "options": [
      "申(もう)し上(あ)げます",
      "申(もう)します",
      "おっしゃいます",
      "いらっしゃいます"
    ],
    "correct": "申(もう)し上(あ)げます",
    "distractors": {
      "申(もう)します": {
        "nuanceExplanation": "💡 Almost! When conveying actions like apologies or thanks *to* a client, 'moushiageru' is the brilliant choice. 💡 Pro Tip: 'Owabi moushiagemasu' (I offer my apologies)."
      }
    },
    "explanation": {
      "en": "The correct option is '申し上げます'. 「申し上げる」 or 「申す」 is the humble form (kenjougo) of 「言う」 (to say). It humbles your own action of speaking or introducing yourself, showing respect to the listener. In the context of '\\'I deeply apologize (humble) for causing you trouble with our product this time.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「申し上げます」です。「申し上げる/申す」は「言う」の謙譲語で、自分が「言う（伝える）」または自己紹介する行為をへりくだることで、聞き手に対する敬意を表します。 「「この度(たび)は弊社(へいしゃ)の製品(せいひん)でご迷惑(めいわく)をおかけし、深(ふか)くお詫(わ)び（　　　）。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_009_followup",
    "type": "grammar_recovery",
    "japanese": "【社内(しゃない)：上司(じょうし)への確認(かくにん)】\n「部長(ぶちょう)、今後(こんご)の会社(かいしゃ)のスケジュール変更(へんこう)についてのニュースは、もう（　　　）ましたか？」",
    "english": "[Internal: Checking with the manager]\n'Manager, have you already heard (honorific) the news about the future changes to the company schedule?'",
    "options": [
      "お聞(き)きになり",
      "伺(うかが)い",
      "拝見(はいけん)し",
      "おっしゃり"
    ],
    "correct": "お聞(き)きになり",
    "distractors": {
      "伺(うかが)い": {
        "nuanceExplanation": "💡 Close! 💡 Context Map: [自分/ウチ] 🗣️ ➡️ 👂 [部長/上司]\nThe Manager (Soto-in-this-context) is listening. Elevate them with 'okiki ni naru'."
      }
    },
    "explanation": {
      "en": "The correct option is 'お聞きになり'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'Manager, have you already heard (honorific) the news about the future changes to the company schedule?\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「お聞きになり」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「部長(ぶちょう)、今後(こんご)の会社(かいしゃ)のスケジュール変更(へんこう)についてのニュースは、もう（　　　）ましたか？」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_010_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：お客様(きゃくさま)の予定(よてい)を聞(き)く】\n「田中社長(たなかしゃちょう)は、本日(ほんじつ)は何時(なんじ)ごろオフィスへ（　　　）ご予定(よてい)でしょうか？」",
    "english": "[External: Asking a client's schedule]\n'Around what time does President Tanaka plan to return (honorific) to the office today?'",
    "options": [
      "お戻(もど)りになる",
      "戻(もど)る",
      "お戻(もど)りする",
      "お帰(かえ)りする"
    ],
    "correct": "お戻(もど)りになる",
    "distractors": {
      "戻(もど)る": {
        "nuanceExplanation": "💡 Nice try, but 💡 Context Map: [自分/ウチ] 🏢 ⬅️ 🚶‍♂️ [社長/ソト]\nPresident Tanaka is Soto. Give him full VIP treatment with 'omodori ni naru'!"
      },
      "お戻(もど)りする": {
        "nuanceExplanation": "💡 Careful! 'O ~ suru' is the formula for humble verbs. Never humble the VIP President!"
      },
      "お帰(かえ)りする": {
        "nuanceExplanation": "💡 Good guess, but this is also a humble structure! Always elevate the client with 'O ~ ni naru'."
      }
    },
    "explanation": {
      "en": "The correct option is 'お戻りになる'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'Around what time does President Tanaka plan to return (honorific) to the office today?\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「お戻りになる」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「田中社長(たなかしゃちょう)は、本日(ほんじつ)は何時(なんじ)ごろオフィスへ（　　　）ご予定(よてい)でしょうか？」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_011_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：会食(かいしょく)の席(せき)で】\n「このお寿司(すし)、とても有名(ゆうめい)なお店(みせ)のものだそうですね。それでは、遠慮(えんりょ)なく（　　　）。」",
    "english": "[External: At a business dinner]\n'I heard this sushi is from a very famous restaurant. Well then, I will eat (humble) without hesitation.'",
    "options": [
      "いただきます",
      "召(め)し上(あ)がります",
      "お食(た)べになります",
      "お食(た)べします"
    ],
    "correct": "いただきます",
    "distractors": {
      "召(め)し上(あ)がります": {
        "nuanceExplanation": "💡 Good guess! 💡 Context Map: [自分/ウチ] 😋 ⬅️ 🍣 [会食/ソト]\n*You* are eating. Never honor yourself. Humbly dive in with 'itadakimasu'!"
      }
    },
    "explanation": {
      "en": "The correct option is 'いただきます'. 「いただく」 is the humble form (kenjougo) of 「もらう」 (to receive) or 「食べる/飲む」 (to eat/drink). It humbles your own action of receiving or consuming, showing respect to the giver or host. In the context of '\\'I heard this sushi is from a very famous restaurant. Well then, I will eat (humble) without hesitation.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「いただきます」です。「いただく」は「もらう」の謙譲語で、自分が物を受け取る行為をへりくだって表現し、贈り主に対する敬意を表します。 「「このお寿司(すし)、とても有名(ゆうめい)なお店(みせ)のものだそうですね。それでは、遠慮(えんりょ)なく（　　　）。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_012_followup",
    "type": "grammar_recovery",
    "japanese": "【社内(しゃない)：上司(じょうし)への質問(しつもん)】\n「部長(ぶちょう)、明日(あす)の午後(ごご)はA社(しゃ)の担当者(たんとうしゃ)に（　　　）予定(よてい)でしたか？」",
    "english": "[Internal: Asking a boss]\n'Manager, were you planning to meet (honorific) with the person in charge from Company A tomorrow afternoon?'",
    "options": [
      "お会(あ)いになる",
      "お目(め)にかかる",
      "お顔(かお)を見(み)る",
      "ご覧(らん)になる"
    ],
    "correct": "お会(あ)いになる",
    "distractors": {
      "お目(め)にかかる": {
        "nuanceExplanation": "💡 Close! Because the Manager is performing the action, elevate him with the pristine honorific 'oai ni naru'!"
      }
    },
    "explanation": {
      "en": "The correct option is 'お会いになる'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'Manager, were you planning to meet (honorific) with the person in charge from Company A tomorrow afternoon?\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「お会いになる」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「部長(ぶちょう)、明日(あす)の午後(ごご)はA社(しゃ)の担当者(たんとうしゃ)に（　　　）予定(よてい)でしたか？」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_013_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：展示会(てんじかい)でお客様(きゃくさま)に尋(たず)ねる】\n「こちらが最新(さいしん)のカタログですが、もう（　　　）ましたか？」",
    "english": "[External: Asking a client at an exhibition]\n'Here is our latest catalog. Have you already seen (honorific) it?'",
    "options": [
      "ご覧(らん)になり",
      "お目(め)にかけ",
      "拝見(はいけん)され",
      "お見(み)せになり"
    ],
    "correct": "ご覧(らん)になり",
    "distractors": {
      "お目(め)にかけ": {
        "nuanceExplanation": "💡 Almost! 💡 Context Map: [自分/ウチ] 📖 ⬅️ 👀 [お客様/ソト]\nThe client is the one viewing it. Honor them profoundly with 'goran ni naru'."
      }
    },
    "explanation": {
      "en": "The correct option is 'ご覧になり'. 「ご覧になる」 is the honorific form (sonkeigo) of 「見る」 (to see/look). It is used to show high respect to a superior or client when referring to their action of looking at or reviewing something. In the context of '\\'Here is our latest catalog. Have you already seen (honorific) it?\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「ご覧になり」です。「ご覧になる」は「見る」の尊敬語で、目上の人やお客様が「見る」という行為に対して敬意を表すために使用します。 「「こちらが最新(さいしん)のカタログですが、もう（　　　）ましたか？」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_014_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：お客様(きゃくさま)にお願(ねが)いする時(とき)】\n「恐(おそ)れ入(い)りますが、こちらの資料(しりょう)を作成(さくせい)するために、御社(おんしゃ)の昔(むかし)のデータを少(すこ)し（　　　）いただくことは可能(かのう)でしょうか。」",
    "english": "[External: Asking a client]\n'Excuse me, but to create this document, would it be possible to graciously borrow (humble) your company's old data?'",
    "options": [
      "拝借(はいしゃく)させて",
      "お借(か)りになられて",
      "ご利用(りよう)させて",
      "ご使用(しよう)させて"
    ],
    "correct": "拝借(はいしゃく)させて",
    "distractors": {
      "お借(か)りになられて": {
        "nuanceExplanation": "💡 Good guess! 'Okari ni naru' means the client is borrowing. Since YOU borrow their data, stack 'Haishaku' with 'saseru'!"
      }
    },
    "explanation": {
      "en": "The correct option is '拝借させて'. 「拝借する」 is the humble form (kenjougo) of 「借りる」 (to borrow). It humbles your own action of borrowing something from a superior or client, showing respect and appreciation. In the context of '\\'Excuse me, but to create this document, would it be possible to graciously borrow (humble) your company\\'s old data?\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「拝借させて」です。「拝借する」は「借りる」の謙譲語で、自分が相手から物を「借りる」という行為をへりくだり、相手に対する敬意と感謝を示します。 「「恐(おそ)れ入(い)りますが、こちらの資料(しりょう)を作成(さくせい)するために、御社(おんしゃ)の昔(むかし)のデータを少(すこ)し（　　　）いただくことは可能(かのう)でしょうか。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_015_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：お客様(きゃくさま)への手紙(てがみ)の末尾(まつび)】\n「それでは、田中様(たなかさま)のお越(こ)しを、社員一同(しゃいんいちどう)心(こころ)より（　　　）おります。」",
    "english": "[External: End of a letter to a client]\n'Well then, all our employees are sincerely waiting (humble) for Mr. Tanaka's arrival.'",
    "options": [
      "お待(ま)ち申(もう)し上(あ)げて",
      "お待(ま)ちになって",
      "待(ま)たれて",
      "お待(ま)たせして"
    ],
    "correct": "お待(ま)ち申(もう)し上(あ)げて",
    "distractors": {
      "お待(ま)ちになって": {
        "nuanceExplanation": "💡 Almost! 💡 Context Map: [社員/ウチ] 🙇‍♂️ ➡️ 🏢 [お客様/ソト]\nThe employees (Uchi) are doing the waiting. You must humbly use 'omachi moushiageru'."
      }
    },
    "explanation": {
      "en": "The correct option is 'お待ち申し上げて'. 「申し上げる」 or 「申す」 is the humble form (kenjougo) of 「言う」 (to say). It humbles your own action of speaking or introducing yourself, showing respect to the listener. In the context of '\\'Well then, all our employees are sincerely waiting (humble) for Mr. Tanaka\\'s arrival.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「お待ち申し上げて」です。「申し上げる/申す」は「言う」の謙譲語で、自分が「言う（伝える）」または自己紹介する行為をへりくだることで、聞き手に対する敬意を表します。 「「それでは、田中様(たなかさま)のお越(こ)しを、社員一同(しゃいんいちどう)心(こころ)より（　　　）おります。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_016_followup",
    "type": "grammar_recovery",
    "japanese": "【社内(しゃない)：上司(じょうし)への確認(かくにん)】\n「部長(ぶちょう)、昨日(きのう)報告(ほうこく)したクレーム対応(たいおう)の書類(しょるい)は、もう（　　　）でしょうか。」",
    "english": "[Internal: Checking with the boss]\n'Manager, have you already read (honorific) the claim response document I reported yesterday?'",
    "options": [
      "お読(よ)みになりました",
      "拝読(はいどく)された",
      "お読(よ)みした",
      "ご覧(らん)した"
    ],
    "correct": "お読(よ)みになりました",
    "distractors": {
      "拝読(はいどく)された": {
        "nuanceExplanation": "💡 Careful! 💡 Context Map: [自分/ウチ] 👓 ⬅️ 📄 [上司の書類]\n'Haidoku' is strictly humble for *your own* reading. Never aim it at your boss!"
      }
    },
    "explanation": {
      "en": "The correct option is 'お読みになりました'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'Manager, have you already read (honorific) the claim response document I reported yesterday?\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「お読みになりました」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「部長(ぶちょう)、昨日(きのう)報告(ほうこく)したクレーム対応(たいおう)の書類(しょるい)は、もう（　　　）でしょうか。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_017_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：相手(あいて)に伝(つた)えてもらうようお願(ねが)いする】\n「恐(おそ)れ入(い)りますが、田中様(たなかさま)がお戻(もど)りになりましたら、私(わたし)から電話(でんわ)があったことのみ（　　　）いただけますでしょうか。」",
    "english": "[External: Asking the receiver to pass a message]\n'Excuse me, but when Mr. Tanaka returns, could you please pass on the message (honorific request) that I called?'",
    "options": [
      "お伝(つた)え",
      "申(もう)し伝(つた)え",
      "おっしゃり",
      "ご報告(ほうこく)なさい"
    ],
    "correct": "お伝(つた)え",
    "distractors": {
      "申(もう)し伝(つた)え": {
        "nuanceExplanation": "💡 Almost! 💡 Context Map: [自分/ウチ] 📞 ⬅️ 🗣️ [受付/ソト]\nThe person on the phone is doing the passing. Warmly ask them with 'otsutae itadaku'!"
      }
    },
    "explanation": {
      "en": "The correct option is 'お伝え'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'Excuse me, but when Mr. Tanaka returns, could you please pass on the message (honorific request) that I called?\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「お伝え」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「恐(おそ)れ入(い)りますが、田中様(たなかさま)がお戻(もど)りになりましたら、私(わたし)から電話(でんわ)があったことのみ（　　　）いただけますでしょうか。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_018_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：パーティーの案内(あんない)】\n「当日(とうじつ)のドレスコードはございませんので、どうぞお好(す)きな服(ふく)を（　　　）お越(こ)しください。」",
    "english": "[External: Party invitation]\n'There is no dress code for the day, so please come wearing (honorific) whatever clothes you like.'",
    "options": [
      "お召(め)しになって",
      "お召(め)しして",
      "着(き)ておりまして",
      "お着(き)せになって"
    ],
    "correct": "お召(め)しになって",
    "distractors": {
      "お召(め)しして": {
        "nuanceExplanation": "💡 Nice try! Let's lock in 'omeshi ni naru'—it's the unquestioned king of honoring a client's choice of clothing! 'Suru' makes it humble."
      }
    },
    "explanation": {
      "en": "The correct option is 'お召しになって'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'There is no dress code for the day, so please come wearing (honorific) whatever clothes you like.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「お召しになって」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「当日(とうじつ)のドレスコードはございませんので、どうぞお好(す)きな服(ふく)を（　　　）お越(こ)しください。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_019_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：打(う)ち合(あ)わせの別(わか)れ際(ぎわ)】\n「では、来週(らいしゅう)の会議(かいぎ)の日程(にってい)が決(き)まり次第(しだい)、改(あらた)めて私(わたし)から（　　　）。」",
    "english": "[External: End of a meeting]\n'Well then, as soon as the date for next week's meeting is decided, I will respectfully contact you (humble) again.'",
    "options": [
      "ご連絡(れんらく)いたします",
      "ご連絡(れんらく)くださいます",
      "ご連絡(れんらく)なさいます",
      "ご連絡(れんらく)いただきます"
    ],
    "correct": "ご連絡(れんらく)いたします",
    "distractors": {
      "ご連絡(れんらく)くださいます": {
        "nuanceExplanation": "💡 Close! 💡 Context Map: [自分/ウチ] 📞 ➡️ 🏢 [お客様/ソト]\n*You* (Uchi) are doing the contacting now. Humbly declare it with 'gorenraku itashimasu'!"
      }
    },
    "explanation": {
      "en": "The correct option is 'ご連絡いたします'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'Well then, as soon as the date for next week\\'s meeting is decided, I will respectfully contact you (humble) again.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「ご連絡いたします」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「では、来週(らいしゅう)の会議(かいぎ)の日程(にってい)が決(き)まり次第(しだい)、改(あらた)めて私(わたし)から（　　　）。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_020_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：展示会(てんじかい)で】\n「あちらのブースでは、弊社(へいしゃ)の一番(いちばん)詳(くわ)しい技術(ぎじゅつ)スタッフが新製品(しんせいひん)を（　　　）ので、ぜひお立(た)ち寄(よ)りください。」",
    "english": "[External: At an exhibition]\n'At that booth over there, our most knowledgeable technical staff will guide you (humble), so please be sure to drop by.'",
    "options": [
      "ご案内(あんない)いたします",
      "ご案内(あんない)なさいます",
      "ご案内(あんない)いただきます",
      "ご案内(あんない)させられます"
    ],
    "correct": "ご案内(あんない)いたします",
    "distractors": {
      "ご案内(あんない)なさいます": {
        "nuanceExplanation": "💡 So close! Even though the technical staff is an expert, they are still Uchi (Inside). You must humbly declare their action with 'goannai itashimasu'!"
      }
    },
    "explanation": {
      "en": "The correct option is 'ご案内いたします'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'At that booth over there, our most knowledgeable technical staff will guide you (humble), so please be sure to drop by.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「ご案内いたします」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「あちらのブースでは、弊社(へいしゃ)の一番(いちばん)詳(くわ)しい技術(ぎじゅつ)スタッフが新製品(しんせいひん)を（　　　）ので、ぜひお立(た)ち寄(よ)りください。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_021_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：お客様(きゃくさま)の予約(よやく)を受(う)け付(つ)ける時(とき)】\n「はい、（　　　）。それでは、14時に3名様(めいさま)でお席(せき)をご用意(ようい)いたします。」",
    "english": "[External: Accepting a customer's reservation]\n'Yes, certainly (humble). Well then, I will prepare a table for three at 14:00.'",
    "options": [
      "かしこまりました",
      "了解(りょうかい)しました",
      "おわかりしました",
      "ご承知(しょうち)しました"
    ],
    "correct": "かしこまりました",
    "distractors": {
      "了解(りょうかい)しました": {
        "nuanceExplanation": "💡 Close! But 'Ryoukai' is strictly forbidden for clients. Use 'Kashikomarimashita' (I respectfully obey) to score maximum politeness points!"
      }
    },
    "explanation": {
      "en": "The correct option is 'かしこまりました'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'Yes, certainly (humble). Well then, I will prepare a table for three at 14:00.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「かしこまりました」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「はい、（　　　）。それでは、14時に3名様(めいさま)でお席(せき)をご用意(ようい)いたします。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_022_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：自分(じぶん)の意見(いけん)を言(い)う】\n「私(わたし)といたしましては、このデザインが最も今(いま)の市場(しじょう)に合(あ)っていると（　　　）。」",
    "english": "[External: Stating one's own opinion]\n'As for me, I think (humble) this design best suits the current market.'",
    "options": [
      "存(ぞん)じます",
      "お考(かんが)えになります",
      "思(おも)われます",
      "お思(おも)いします"
    ],
    "correct": "存(ぞん)じます",
    "distractors": {
      "お考(かんが)えになります": {
        "nuanceExplanation": "💡 Almost! 💡 Context Map: [自分/ウチ] 🗣️ ➡️ 🧠 [お客様/ソト]\n*You* are expressing your thought. Humbly present it with 'zonjimasu'!"
      }
    },
    "explanation": {
      "en": "The correct option is '存じます'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'As for me, I think (humble) this design best suits the current market.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「存じます」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「私(わたし)といたしましては、このデザインが最も今(いま)の市場(しじょう)に合(あ)っていると（　　　）。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_023_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：面接(めんせつ)や商談(しょうだん)で】\n「本日はよろしくお願いいたします。（　　　）いただきます。」",
    "english": "[External: At an interview or meeting]\n'Thank you for your time today. I will humbly take a seat (humble).' ",
    "options": [
      "座(すわ)らせて",
      "お掛(か)けさせて",
      "座(すわ)って",
      "お座(すわ)りして"
    ],
    "correct": "座(すわ)らせて",
    "distractors": {
      "お掛(か)けさせて": {
        "nuanceExplanation": "💡 Good guess, but 'kakeru' is used to elevate others. For yourself, humbly receiving permission to sit via 'suwarasete itadaku' is perfect."
      }
    },
    "explanation": {
      "en": "The correct option is '座らせて'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'Thank you for your time today. I will humbly take a seat (humble).\\' ', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「座らせて」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「本日はよろしくお願いいたします。（　　　）いただきます。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_024_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：お客様(きゃくさま)の様子(ようそ)を見(み)て】\n「お客様(きゃくさま)、何(なに)かお困(こま)りでしょうか。私(わたし)に（　　　）たいことがございましたら、遠慮(えんりょ)なくおっしゃってください。」",
    "english": "[External: Seeing a client searching for something]\n'Client, are you having trouble? If there is anything you would like to ask (honorific) me, please don't hesitate to say so.'",
    "options": [
      "お尋(たず)ねになり",
      "伺(うかが)い",
      "ご質問(しつもん)し",
      "お聞(き)きし"
    ],
    "correct": "お尋(たず)ねになり",
    "distractors": {
      "伺(うかが)い": {
        "nuanceExplanation": "💡 Almost! 💡 Context Map: [自分/ウチ] 👂 ⬅️ 🗣️❓ [お客様/ソト]\nThe client is the one with the question. Honor their action with 'otazune ni naru'!"
      }
    },
    "explanation": {
      "en": "The correct option is 'お尋ねになり'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'Client, are you having trouble? If there is anything you would like to ask (honorific) me, please don\\'t hesitate to say so.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「お尋ねになり」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「お客様(きゃくさま)、何(なに)かお困(こま)りでしょうか。私(わたし)に（　　　）たいことがございましたら、遠慮(えんりょ)なくおっしゃってください。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_025_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：お客様(きゃくさま)へ確認(かくにん)】\n「先日(せんじつ)お送(おく)りしたお見積書(みつもりしょ)は、もう無事(ぶじ)に（　　　）でしょうか？」",
    "english": "[External: Checking with the client]\n'Have you safely received (honorific) the estimate I sent the other day?'",
    "options": [
      "お受(う)け取(と)りになりました",
      "拝受(はいじゅ)されました",
      "ご査収(さしゅう)しました",
      "お受(う)けになりました"
    ],
    "correct": "お受(う)け取(と)りになりました",
    "distractors": {
      "拝受(はいじゅ)されました": {
        "nuanceExplanation": "💡 So close! But 'haiju' is strictly humble. Don't use a humble word base and slap a passive honorific '-sareru' on it! Stick to 'O-uketori ni naru'."
      }
    },
    "explanation": {
      "en": "The correct option is 'お受け取りになりました'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'Have you safely received (honorific) the estimate I sent the other day?\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「お受け取りになりました」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「先日(せんじつ)お送(おく)りしたお見積書(みつもりしょ)は、もう無事(ぶじ)に（　　　）でしょうか？」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_026_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：お客様(きゃくさま)にお願(ねが)いする】\n「お手数(てすう)ですが、こちらの用紙(ようし)にサインをして、弊社(へいしゃ)まで（　　　）ようお願(ねが)いいたします。」",
    "english": "[External: Asking a client]\n'I am sorry to trouble you, but please sign this paper and send (honorific receiving) it to our company.'",
    "options": [
      "ご返送(へんそう)いただく",
      "ご返送(へんそう)いたす",
      "お送(おく)りする",
      "お届(とど)けくださる"
    ],
    "correct": "ご返送(へんそう)いただく",
    "distractors": {
      "ご返送(へんそう)いたす": {
        "nuanceExplanation": "💡 Good logic! But the client is sending it, and you are receiving it. So you want them to do it -> 'go-hensou itadaku' (I humbly receive your returning it)!"
      }
    },
    "explanation": {
      "en": "The correct option is 'ご返送いただく'. 「いただく」 is the humble form (kenjougo) of 「もらう」 (to receive) or 「食べる/飲む」 (to eat/drink). It humbles your own action of receiving or consuming, showing respect to the giver or host. In the context of '\\'I am sorry to trouble you, but please sign this paper and send (honorific receiving) it to our company.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「ご返送いただく」です。「いただく」は「もらう」の謙譲語で、自分が物を受け取る行為をへりくだって表現し、贈り主に対する敬意を表します。 「「お手数(てすう)ですが、こちらの用紙(ようし)にサインをして、弊社(へいしゃ)まで（　　　）ようお願(ねが)いいたします。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_027_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：お客様(きゃくさま)にお願(ねが)いする】\n「調査(ちょうさ)のため、アンケートへの（　　　）をよろしくお願(ねが)いいたします。」",
    "english": "[External: Asking a client]\n'For our research, we ask for your cooperation (honorific) with the survey.'",
    "options": [
      "ご協力(きょうりょく)",
      "お手伝(てつだ)い",
      "お助(たす)け",
      "ご応援(おうえん)"
    ],
    "correct": "ご協力(きょうりょく)",
    "distractors": {
      "お手伝(てつだ)い": {
        "nuanceExplanation": "💡 Nice attempt! When asking a client to help *you*, 'go-kyouryoku' (cooperation) is far more professional than 'tetsudai' (which feels like a daily chore)."
      }
    },
    "explanation": {
      "en": "The correct option is 'ご協力'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'For our research, we ask for your cooperation (honorific) with the survey.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「ご協力」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「調査(ちょうさ)のため、アンケートへの（　　　）をよろしくお願(ねが)いいたします。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_028_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：お客様(きゃくさま)への機能(きのう)案内(あんない)】\n「こちらのアプリは、オンラインであればいつでも無料(むりょう)で（　　　）ことができます。」",
    "english": "[External: Guiding a client]\n'You can use (honorific) this app for free anytime as long as you are online.'",
    "options": [
      "ご利用(りよう)いただく",
      "使(つか)わせていただく",
      "お使(つか)いする",
      "ご使用(しよう)させる"
    ],
    "correct": "ご利用(りよう)いただく",
    "distractors": {
      "使(つか)わせていただく": {
        "nuanceExplanation": "💡 Wait, think about who is doing the action! 💡 Context Map: [アプリ/ウチ] 📱 ⬅️ 👆 [お客様/ソト]\nThe client is using it, so offer it to them with 'go-riyou itadaku'."
      }
    },
    "explanation": {
      "en": "The correct option is 'ご利用いただく'. 「いただく」 is the humble form (kenjougo) of 「もらう」 (to receive) or 「食べる/飲む」 (to eat/drink). It humbles your own action of receiving or consuming, showing respect to the giver or host. In the context of '\\'You can use (honorific) this app for free anytime as long as you are online.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「ご利用いただく」です。「いただく」は「もらう」の謙譲語で、自分が物を受け取る行為をへりくだって表現し、贈り主に対する敬意を表します。 「「こちらのアプリは、オンラインであればいつでも無料(むりょう)で（　　　）ことができます。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_029_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：打(う)ち合(あ)わせ後(ご)、駅(えき)に向(む)かう途中(とちゅう)で】\n「すみません、喉(のど)が渇(かわ)いたので、あそこのコンビニで水(みず)を（　　　）もよろしいでしょうか。」",
    "english": "[External: Walking to the station with a client]\n'Excuse me, I'm thirsty, so may I respectfully buy (humble) water at that convenience store over there?'",
    "options": [
      "買(か)わせていただいて",
      "お買(か)い上(あ)げになって",
      "お買(か)われになって",
      "お買(か)いして"
    ],
    "correct": "買(か)わせていただいて",
    "distractors": {
      "お買(か)いして": {
        "nuanceExplanation": "💡 Good try! But 'O-kai suru' sounds very unnatural. Requesting permission to act via '~ sasete itadaku' is perfect for this."
      }
    },
    "explanation": {
      "en": "The correct option is '買わせていただいて'. 「いただく」 is the humble form (kenjougo) of 「もらう」 (to receive) or 「食べる/飲む」 (to eat/drink). It humbles your own action of receiving or consuming, showing respect to the giver or host. In the context of '\\'Excuse me, I\\'m thirsty, so may I respectfully buy (humble) water at that convenience store over there?\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「買わせていただいて」です。「いただく」は「もらう」の謙譲語で、自分が物を受け取る行為をへりくだって表現し、贈り主に対する敬意を表します。 「「すみません、喉(のど)が渇(かわ)いたので、あそこのコンビニで水(みず)を（　　　）もよろしいでしょうか。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_030_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：旅行代理店(りょこうだいりてん)がお客様(きゃくさま)に】\n「こちらのお部屋(へや)が、今回(こんかい)お客様(きゃくさま)が（　　　）スイートルームでございます。」",
    "english": "[External: Travel agent to client]\n'This room here is the suite where you will be resting (honorific) this time.'",
    "options": [
      "お休(やす)みになる",
      "休(やす)まれる",
      "休(やす)ませていただく",
      "お連(つ)れになる"
    ],
    "correct": "お休(やす)みになる",
    "distractors": {
      "休(やす)ませていただく": {
        "nuanceExplanation": "💡 Wait, who is resting? The client! Never use 'itadaku' (I receive) when talking about the client's own majestic action of resting."
      }
    },
    "explanation": {
      "en": "The correct option is 'お休みになる'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'This room here is the suite where you will be resting (honorific) this time.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「お休みになる」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「こちらのお部屋(へや)が、今回(こんかい)お客様(きゃくさま)が（　　　）スイートルームでございます。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_031_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：お客様(きゃくさま)へ渡(わた)す時(とき)】\n「こちらの記念品(きねんひん)は、ぜひご家族(かぞく)の皆様(みなさま)で（　　　）ください。」",
    "english": "[External: Handing something to a client]\n'Please have everyone in your family receive (honorific) this souvenir.'",
    "options": [
      "お受(う)け取(と)り",
      "頂戴(ちょうだい)して",
      "お受(う)けして",
      "おもらわれ"
    ],
    "correct": "お受(う)け取(と)り",
    "distractors": {
      "頂戴(ちょうだい)して": {
        "nuanceExplanation": "💡 Oops! 'Choudai suru' is deeply humble. The client's family should NEVER be ordered to be humble!"
      }
    },
    "explanation": {
      "en": "The correct option is 'お受け取り'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'Please have everyone in your family receive (honorific) this souvenir.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「お受け取り」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「こちらの記念品(きねんひん)は、ぜひご家族(かぞく)の皆様(みなさま)で（　　　）ください。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_032_followup",
    "type": "grammar_recovery",
    "japanese": "【社内(しゃない)：上司(じょうし)に対(たい)しての軽(かる)いミス】\n「部長(ぶちょう)、先程(さきほど)のメールの件(けん)、間違(まちが)えて送(おく)ってしまいました。誠(まこと)に（　　　）。」",
    "english": "[Internal: Minor mistake to the boss]\n'Manager, regarding the earlier email, I sent it by mistake. I am truly sorry (polite).' ",
    "options": [
      "申(もう)し訳(わけ)ございません",
      "お詫(わ)びなさいました",
      "謝罪(しゃざい)なさいます",
      "お許(ゆる)しください"
    ],
    "correct": "申(もう)し訳(わけ)ございません",
    "distractors": {
      "お詫(わ)びなさいました": {
        "nuanceExplanation": "💡 Oops! 'Nasaru' is honorific. Do not elevate your own apology!"
      }
    },
    "explanation": {
      "en": "The correct option is '申し訳ございません'. 「申し上げる」 or 「申す」 is the humble form (kenjougo) of 「言う」 (to say). It humbles your own action of speaking or introducing yourself, showing respect to the listener. In the context of '\\'Manager, regarding the earlier email, I sent it by mistake. I am truly sorry (polite).\\' ', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「申し訳ございません」です。「申し上げる/申す」は「言う」の謙譲語で、自分が「言う（伝える）」または自己紹介する行為をへりくだることで、聞き手に対する敬意を表します。 「「部長(ぶちょう)、先程(さきほど)のメールの件(けん)、間違(まちが)えて送(おく)ってしまいました。誠(まこと)に（　　　）。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_033_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：お客様(きゃくさま)をご案内(あんない)する時(とき)】\n「準備(じゅんび)が整(ととの)いましたら、すぐにお（　　　）ますので、こちらでお待(ま)ちください。」",
    "english": "[External: Guiding a client]\n'As soon as preparations are complete, I will humbly call you, so please wait here.'",
    "options": [
      "呼(よ)びし",
      "呼(よ)びになり",
      "呼(よ)ばれ",
      "呼(よ)んでいただき"
    ],
    "correct": "呼(よ)びし",
    "distractors": {
      "呼(よ)びになり": {
        "nuanceExplanation": "💡 Almost! 💡 Context Map: [自分/ウチ] 🗣️ ➡️ 🧑‍💼 [お客様/ソト]\n*You* are calling them. Humble yourself with 'O-yobi shimasu'!"
      }
    },
    "explanation": {
      "en": "The correct option is '呼びし'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'As soon as preparations are complete, I will humbly call you, so please wait here.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「呼びし」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「準備(じゅんび)が整(ととの)いましたら、すぐにお（　　　）ますので、こちらでお待(ま)ちください。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_034_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：受付(うけつけ)での応対(おうたい)】\n「いらっしゃいませ。本日(ほんじつ)14時(じ)にお約束(やくそく)の、A社(しゃ)の佐藤様(さとうさま)（　　　）ね。お待(ま)ちしておりました。」",
    "english": "[External: Reception]\n'Welcome. You are (honorific state) Mr. Sato from Company A, who has an appointment at 14:00, correct? We have been expecting you.'",
    "options": [
      "でいらっしゃいます",
      "でございます",
      "であらせられます",
      "であります"
    ],
    "correct": "でいらっしゃいます",
    "distractors": {
      "でございます": {
        "nuanceExplanation": "💡 Close! You are talking about the VIP client. Do not humble them! Use the dazzling honorific 'De irasshaimasu'!"
      }
    },
    "explanation": {
      "en": "The correct option is 'でいらっしゃいます'. 「いらっしゃる」 is the honorific form (sonkeigo) of 「いる」 (to be), 「行く」 (to go), and 「来る」 (to come). It elevates the action of the other party (client, superior, or guest) to show respect. In the context of '\\'Welcome. You are (honorific state) Mr. Sato from Company A, who has an appointment at 14:00, correct? We have been expecting you.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「でいらっしゃいます」です。「いらっしゃる」は「いる」「行く」「来る」の尊敬語で、相手（お客様、上司、ゲストなど）の行為に対して敬意を表し、高めて表現します。 「「いらっしゃいませ。本日(ほんじつ)14時(じ)にお約束(やくそく)の、A社(しゃ)の佐藤様(さとうさま)（　　　）ね。お待(ま)ちしておりました。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_035_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：お客様(きゃくさま)から許可(きょか)を求(もと)められた時(とき)】\nお客様：クレジットカードで支払(しはら)ってもいいですか？\nあなた：「はい、（　　　）。」",
    "english": "[External: When asked for permission by a client]\nClient: Can I pay with credit card?\nYou: 'Yes, it is perfectly fine/no problem (polite).' ",
    "options": [
      "問題(もんだい)ございません",
      "構(かま)いません",
      "よろしいです",
      "大丈夫(だいじょうぶ)です"
    ],
    "correct": "問題(もんだい)ございません",
    "distractors": {
      "構(かま)いません": {
        "nuanceExplanation": "💡 Be careful! Even when you grant permission, 'Kamaimasen' feels like 'I'll allow it'. Say 'Mondai gozaimasen' (There is no problem) instead!"
      }
    },
    "explanation": {
      "en": "The correct option is '問題ございません'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of 'Client: Can I pay with credit card?\nYou: \\'Yes, it is perfectly fine/no problem (polite).\\' ', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「問題ございません」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「お客様：クレジットカードで支払(しはら)ってもいいですか？\nあなた：「はい、（　　　）。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_036_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：電話(でんわ)で相手(あいて)の声(こえ)が聞(き)き取(と)れない時(とき)】\n「少々(しょうしょう)お電話(でんわ)が遠(とお)いようです。（　　　）、もう一度(いちど)お名前(なまえ)をおっしゃっていただけますか。」",
    "english": "[External: When the phone line is bad]\n'The line seems a bit distant. Excuse me, but could you say your name once more?'",
    "options": [
      "恐(おそ)れ入(い)りますが",
      "すみませんが",
      "わざわざですが",
      "残念(ざんねん)ですが"
    ],
    "correct": "恐(おそ)れ入(い)りますが",
    "distractors": {
      "すみませんが": {
        "nuanceExplanation": "💡 Stick to your VIP vocabulary! Whenever you bother a client to repeat something, deploy 'Osore irimasu ga'!"
      }
    },
    "explanation": {
      "en": "The correct option is '恐れ入りますが'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'The line seems a bit distant. Excuse me, but could you say your name once more?\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「恐れ入りますが」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「少々(しょうしょう)お電話(でんわ)が遠(とお)いようです。（　　　）、もう一度(いちど)お名前(なまえ)をおっしゃっていただけますか。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_037_followup",
    "type": "grammar_recovery",
    "japanese": "【社内(しゃない)：他部署(たぶしょ)の人(ひと)にデータ入力(にゅうりょく)を頼(たの)む】\n「お忙(いそが)しいところ（　　　）、このエクセルに最新(さいしん)の数値を入力していただけますか。」",
    "english": "[Internal: Asking another department to input data]\n'I'm sorry to cause you trouble while you are busy, but could you input the latest numbers into this Excel?'",
    "options": [
      "お手数(てすう)をおかけしますが",
      "ご都合(つごう)が悪(わる)ければ",
      "迷惑(めいわく)ですが",
      "残念(ざんねん)ですが"
    ],
    "correct": "お手数(てすう)をおかけしますが",
    "distractors": {
      "迷惑(めいわく)ですが": {
        "nuanceExplanation": "💡 Oops! Saying 'this is meiwaku (annoying/bothersome)' directly is too blunt! Use the polished cushion word 'O-tesuu wo okake shimasu ga'."
      }
    },
    "explanation": {
      "en": "The correct option is 'お手数をおかけしますが'. 「おかけください」 is an honorific form (sonkeigo) of 「座る」 (to sit) or 「座りかける」. It is used to politely invite a client or superior to sit down, showing respect and consideration. In the context of '\\'I\\'m sorry to cause you trouble while you are busy, but could you input the latest numbers into this Excel?\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「お手数をおかけしますが」です。「おかけください」は「座る」の尊敬語の依頼表現で、お客様や上司に座ることを促す際に、相手への配慮と敬意を示します。 「「お忙(いそが)しいところ（　　　）、このエクセルに最新(さいしん)の数値を入力していただけますか。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_038_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：電話(でんわ)の取(と)り次(つ)ぎで不在(ふざい)の時(とき)】\n「申(もう)し訳(わけ)ございません。担当(たんとう)の山田(やまだ)は（　　　）席(せき)を外(はず)しております。」",
    "english": "[External: When the person is out during a call]\n'I am sorry. The person in charge, Yamada, is unfortunately away from his desk.'",
    "options": [
      "あいにく",
      "残念(ざんねん)ながら",
      "仕方(しかた)なく",
      "どうしても"
    ],
    "correct": "あいにく",
    "distractors": {
      "残念(ざんねん)ながら": {
        "nuanceExplanation": "💡 Close! But you aren't weeping tears of sadness that Yamada is in the bathroom! 'Ainiku' lightly and professionally states the bad timing."
      }
    },
    "explanation": {
      "en": "The correct option is 'あいにく'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'I am sorry. The person in charge, Yamada, is unfortunately away from his desk.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「あいにく」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「申(もう)し訳(わけ)ございません。担当(たんとう)の山田(やまだ)は（　　　）席(せき)を外(はず)しております。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_039_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：お客様(きゃくさま)の事情(じじょう)を深(ふか)く聞(き)く時(とき)】\n「もし（　　　）、今回(こんかい)ご契約(けいやく)を見送(みおく)られた理由(りゆう)をお聞かせいただけますでしょうか。」",
    "english": "[External: Asking a client deeply about their situation]\n'If you do not mind, could you let us hear the reason you held off on the contract this time?'",
    "options": [
      "差(さ)し支(つか)えなければ",
      "言(い)いたければ",
      "悪(わる)くなければ",
      "ご自由(じゆう)に"
    ],
    "correct": "差(さ)し支(つか)えなければ",
    "distractors": {
      "言(い)いたければ": {
        "nuanceExplanation": "💡 Oops! 'Iitakereba' means 'If you WANT to say it'. Extremely abrasive to a client!"
      }
    },
    "explanation": {
      "en": "The correct option is '差し支えなければ'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'If you do not mind, could you let us hear the reason you held off on the contract this time?\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「差し支えなければ」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「もし（　　　）、今回(こんかい)ご契約(けいやく)を見送(みおく)られた理由(りゆう)をお聞かせいただけますでしょうか。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_040_followup",
    "type": "grammar_recovery",
    "japanese": "【社内(しゃない)：上司(じょうし)に書類(しょるい)のチェックを頼(たの)む時(とき)】\n「部長(ぶちょう)、（　　　）大変(たいへん)恐縮(きょうしゅく)ですが、こちらの企画書(きかくしょ)をご確認(かくにん)いただけますか。」",
    "english": "[Internal: Asking boss to check a document]\n'Manager, I am terrified to ask when you are so busy, but could you check this proposal?'",
    "options": [
      "お忙(いそが)しいところ",
      "忙(いそが)しいのに",
      "お暇(ひま)なときに",
      "手(て)が空(あ)いていれば"
    ],
    "correct": "お忙(いそが)しいところ",
    "distractors": {
      "お暇(ひま)なときに": {
        "nuanceExplanation": "💡 Danger! 'Ohima na toki ni' implies your boss has 'free time' (hima) to slack off. Always assume they are busy!"
      }
    },
    "explanation": {
      "en": "The correct option is 'お忙しいところ'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'Manager, I am terrified to ask when you are so busy, but could you check this proposal?\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「お忙しいところ」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「部長(ぶちょう)、（　　　）大変(たいへん)恐縮(きょうしゅく)ですが、こちらの企画書(きかくしょ)をご確認(かくにん)いただけますか。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_041_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：お客様(きゃくさま)のオフィスを訪問(ほうもん)した時(とき)】\n「本日はお忙(いそが)しいところ、（　　　）誠(まこと)にありがとうございます。」",
    "english": "[External: When visiting a client's office]\n'Thank you very much for generously making time for us today while you are busy.'",
    "options": [
      "お時間(じかん)をいただき",
      "ご足労(そくろう)をおかけし",
      "お待(ま)たせいたし",
      "お越(こ)しいただき"
    ],
    "correct": "お時間(じかん)をいただき",
    "distractors": {
      "ご足労(そくろう)をおかけし": {
        "nuanceExplanation": "💡 Wait! *You* went to *their* office. So they didn't walk anywhere! Thus, you say 'O-jikan wo itadaki' (for generously giving me your time)."
      }
    },
    "explanation": {
      "en": "The correct option is 'お時間をいただき'. 「いただく」 is the humble form (kenjougo) of 「もらう」 (to receive) or 「食べる/飲む」 (to eat/drink). It humbles your own action of receiving or consuming, showing respect to the giver or host. In the context of '\\'Thank you very much for generously making time for us today while you are busy.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「お時間をいただき」です。「いただく」は「もらう」の謙譲語で、自分が物を受け取る行為をへりくだって表現し、贈り主に対する敬意を表します。 「「本日はお忙(いそが)しいところ、（　　　）誠(まこと)にありがとうございます。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_042_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：長(なが)い期間(きかん)お待(ま)たせした事(こと)への謝罪(しゃざい)】\n「長(なが)い間(あいだ)（　　　）、誠(まこと)に申(もう)し訳(わけ)ございません。ようやく新製品(しんせいひん)が完成(かんせい)いたしました。」",
    "english": "[External: Apologizing for a long wait]\n'We are truly sorry to have kept you waiting for a long time. The new product is finally complete.'",
    "options": [
      "お待(ま)たせしてしまい",
      "お待(ま)ちしてしまい",
      "お待(ま)たれてしまい",
      "待(ま)たせていて"
    ],
    "correct": "お待(ま)たせしてしまい",
    "distractors": {
      "お待(ま)ちしてしまい": {
        "nuanceExplanation": "💡 Again, 'Omachi suru' means YOU wait! 'Omatase suru' means making the other person wait."
      }
    },
    "explanation": {
      "en": "The correct option is 'お待たせしてしまい'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'We are truly sorry to have kept you waiting for a long time. The new product is finally complete.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「お待たせしてしまい」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「長(なが)い間(あいだ)（　　　）、誠(まこと)に申(もう)し訳(わけ)ございません。ようやく新製品(しんせいひん)が完成(かんせい)いたしました。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_043_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：修正(しゅうせい)したファイルをお送(おく)りする時(とき)】\n「ご指摘(してい)いただいた箇所(かしょ)を修正(しゅうせい)し、再送(さいそう)いたしました。（　　　）よろしくお願(ねが)いいたします。」",
    "english": "[External: Sending a corrected file]\n'I have corrected the points you pointed out and resent it. Please respectfully check and receive it.'",
    "options": [
      "ご査収(さしゅう)のほど",
      "お直(なお)しのほど",
      "見(み)ていただきますよう",
      "お受(う)け取(と)りのほど"
    ],
    "correct": "ご査収(さしゅう)のほど",
    "distractors": {
      "お直(なお)しのほど": {
        "nuanceExplanation": "💡 Oops! 'O-naoshi' means 'getting it fixed'. You already fixed it, now they just need to check and receive it ('Go-sashuu')!"
      }
    },
    "explanation": {
      "en": "The correct option is 'ご査収のほど'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'I have corrected the points you pointed out and resent it. Please respectfully check and receive it.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「ご査収のほど」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「ご指摘(してい)いただいた箇所(かしょ)を修正(しゅうせい)し、再送(さいそう)いたしました。（　　　）よろしくお願(ねが)いいたします。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_044_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：請求書(せいきゅうしょ)の宛名(あてな)を聞(き)く時(とき)】\n「請求書(せいきゅうしょ)のお宛名(あてな)は、株式会社(かぶしきがいしゃ)ABC様(さま)で（　　　）。」",
    "english": "[External: Asking the billing name]\n'Regarding the billing name on the invoice, it is for ABC Co., Ltd., is that correct?'",
    "options": [
      "お間違(まちが)いないでしょうか",
      "よろしかったでしょうか",
      "間違(まちが)っていませんか",
      "問題(もんだい)ないでしょうか"
    ],
    "correct": "お間違(まちが)いないでしょうか",
    "distractors": {
      "よろしかったでしょうか": {
        "nuanceExplanation": "💡 You fell for the baito-keigo again! Never drift into the past tense. Use present tense confirmations like 'O-machigai nai deshou ka'."
      }
    },
    "explanation": {
      "en": "The correct option is 'お間違いないでしょうか'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'Regarding the billing name on the invoice, it is for ABC Co., Ltd., is that correct?\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「お間違いないでしょうか」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「請求書(せいきゅうしょ)のお宛名(あてな)は、株式会社(かぶしきがいしゃ)ABC様(さま)で（　　　）。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_045_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：お客様(きゃくさま)からの特別(とくべつ)な配慮(はいりょ)に対(たい)して】\n「このような素晴らしい機会(きかい)をいただき、（　　　）深(ふか)く感謝(かんしゃ)申(もう)し上(あ)げます。」",
    "english": "[External: To a client's special consideration]\n'We truly and deeply express our gratitude (humble) for giving us such a wonderful opportunity.'",
    "options": [
      "誠(まこと)に",
      "本当(ほんとう)に",
      "ものすごく",
      "とても"
    ],
    "correct": "誠(まこと)に",
    "distractors": {
      "本当(ほんとう)に": {
        "nuanceExplanation": "💡 Let's upgrade! Before 'fukaku kansha moushiagemasu', the highly formal adverb 'Makoto ni' is the perfect pairing."
      }
    },
    "explanation": {
      "en": "The correct option is '誠に'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'We truly and deeply express our gratitude (humble) for giving us such a wonderful opportunity.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「誠に」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「このような素晴らしい機会(きかい)をいただき、（　　　）深(ふか)く感謝(かんしゃ)申(もう)し上(あ)げます。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_046_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：通常(つうじょう)のやり取(と)りメールの末尾(まつび)】\n「ご不明(ふめい)な点(てん)がございましたらご連絡(れんらく)ください。引(ひ)き続(つづ)き（　　　）。」",
    "english": "[External: End of a regular exchange email]\n'If you have any questions, please contact us. Please continue to treat us well (humble).'",
    "options": [
      "よろしくお願(ねが)い申(もう)し上(あ)げます",
      "よろしくお願(ねが)いします",
      "よろしくです",
      "お願(ねが)いされます"
    ],
    "correct": "よろしくお願(ねが)い申(もう)し上(あ)げます",
    "distractors": {
      "よろしくお願(ねが)いします": {
        "nuanceExplanation": "💡 Good, but 'Moushiagemasu' (I humbly bring up this request) is the standard for B2B emails. Always maximize respect at the very end of an email."
      }
    },
    "explanation": {
      "en": "The correct option is 'よろしくお願い申し上げます'. 「申し上げる」 or 「申す」 is the humble form (kenjougo) of 「言う」 (to say). It humbles your own action of speaking or introducing yourself, showing respect to the listener. In the context of '\\'If you have any questions, please contact us. Please continue to treat us well (humble).\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「よろしくお願い申し上げます」です。「申し上げる/申す」は「言う」の謙譲語で、自分が「言う（伝える）」または自己紹介する行為をへりくだることで、聞き手に対する敬意を表します。 「「ご不明(ふめい)な点(てん)がございましたらご連絡(れんらく)ください。引(ひ)き続(つづ)き（　　　）。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_047_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：自分(じぶん)が後(あと)でかけ直(なお)す時(とき)】\n「申(もう)し訳(わけ)ございません、ただいま他(ほか)の電話(でんわ)に出(で)ておりますため、10分後(ぷんご)に私(わたし)から（　　　）。」",
    "english": "[External: When you will call back later]\n'I apologize, but I am on another call right now, so I will respectfully call you back (humble) in 10 minutes.'",
    "options": [
      "折(お)り返(かえ)しご連絡(れんらく)いたします",
      "折(お)り返(かえ)しご連絡(れんらく)させます",
      "折(お)り返(かえ)しお電話(でんわ)なさいます",
      "折(お)り返(かえ)しお電話(でんわ)になります"
    ],
    "correct": "折(お)り返(かえ)しご連絡(れんらく)いたします",
    "distractors": {
      "折(お)り返(かえ)しご連絡(れんらく)させます": {
        "nuanceExplanation": "💡 Wait! *You* are calling back, so you don't 'force yourself' to do it. Just humbly state 'itashimasu'!"
      }
    },
    "explanation": {
      "en": "The correct option is '折り返しご連絡いたします'. This question tests your understanding of honorific (sonkeigo) and humble (kenjougo) speech in business settings. Analyzing whether the subject of the action is you ('Uchi') or the client/boss ('Soto') is crucial to choosing the correct verb form. In the context of '\\'I apologize, but I am on another call right now, so I will respectfully call you back (humble) in 10 minutes.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「折り返しご連絡いたします」です。この問題は、ビジネスシーンにおける尊敬語と謙譲語の適切な使い分けを問うものです。動作を行う主体が自分（ウチ）か、目上の人やお客様（ソト）かを見極めることが正解を導く鍵となります。 「「申(もう)し訳(わけ)ございません、ただいま他(ほか)の電話(でんわ)に出(で)ておりますため、10分後(ぷんご)に私(わたし)から（　　　）。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_048_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：自分(じぶん)が伝言(でんごん)を預(あず)かる時(とき)】\n「承知(しょうち)いたしました。たしかに担当(たんとう)の山田(やまだ)へ（　　　）。」",
    "english": "[External: When you receive a message to pass on]\n'Understood. I will certainly pass the message (humble) to the person in charge, Yamada.'",
    "options": [
      "申(もう)し伝(つた)えいたします",
      "お伝(つた)えいただきます",
      "お伝(つた)えなさいます",
      "言(い)っておきます"
    ],
    "correct": "申(もう)し伝(つた)えいたします",
    "distractors": {
      "お伝(つた)えいただきます": {
        "nuanceExplanation": "💡 Careful! *You* are the one passing the message to Yamada. You must humble yourself with 'Moushitsutaeru'!"
      }
    },
    "explanation": {
      "en": "The correct option is '申し伝えいたします'. 「申し上げる」 or 「申す」 is the humble form (kenjougo) of 「言う」 (to say). It humbles your own action of speaking or introducing yourself, showing respect to the listener. In the context of '\\'Understood. I will certainly pass the message (humble) to the person in charge, Yamada.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「申し伝えいたします」です。「申し上げる/申す」は「言う」の謙譲語で、自分が「言う（伝える）」または自己紹介する行為をへりくだることで、聞き手に対する敬意を表します。 「「承知(しょうち)いたしました。たしかに担当(たんとう)の山田(やまだ)へ（　　　）。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_049_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：急(きゅう)に変更(へんこう)が生(しょう)じた時(とき)】\n「（　　　）、明日(あす)の会議(かいぎ)の開始時間(かいしじかん)を10分(ぷん)遅(おく)らせていただけないでしょうか。」",
    "english": "[External: When a sudden change occurs]\n'I am truly sorry for the sudden request, but could we delay tomorrow's meeting start time by 10 minutes?'",
    "options": [
      "急(きゅう)なお願(ねが)いとなり、誠(まこと)に申(もう)し訳(わけ)ございません",
      "いきなり変(か)えてしまってすみません",
      "突然(とつぜん)変(か)わってごめんなさい",
      "急(いそ)いでいるのにすみません"
    ],
    "correct": "急(きゅう)なお願(ねが)いとなり、誠(まこと)に申(もう)し訳(わけ)ございません",
    "distractors": {
      "いきなり変(か)えてしまってすみません": {
        "nuanceExplanation": "💡 B2B emails are brutal unforgiving environments. Do not use 'ikinari'. Buffer the blow with 'Kyuu na onegai to nari...' (As this becomes a sudden request...)."
      }
    },
    "explanation": {
      "en": "The correct option is '急なお願いとなり、誠に申し訳ございません'. 「申し上げる」 or 「申す」 is the humble form (kenjougo) of 「言う」 (to say). It humbles your own action of speaking or introducing yourself, showing respect to the listener. In the context of '\\'I am truly sorry for the sudden request, but could we delay tomorrow\\'s meeting start time by 10 minutes?\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「急なお願いとなり、誠に申し訳ございません」です。「申し上げる/申す」は「言う」の謙譲語で、自分が「言う（伝える）」または自己紹介する行為をへりくだることで、聞き手に対する敬意を表します。 「「（　　　）、明日(あす)の会議(かいぎ)の開始時間(かいしじかん)を10分(ぷん)遅(おく)らせていただけないでしょうか。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  },
  {
    "id": "n3_hono_050_followup",
    "type": "grammar_recovery",
    "japanese": "【社外(しゃがい)：お客様(きゃくさま)個人(こじん)の健康(けんこう)を祈(いの)る手紙(てがみ)の最後(さいご)】\n「最後(さいご)になりますが、佐藤様(さとうさま)の（　　　）。」",
    "english": "[External: End of a letter praying for a client's personal health]\n'Finally, I humbly pray for Mr. Sato's continued health and success.'",
    "options": [
      "益々(ますます)のご健勝(けんしょう)とご多幸(たこう)をお祈(いの)り申(もう)し上(あ)げます",
      "これからも元気(げんき)でいることを祈(いの)っています",
      "絶対(ぜったい)に病気(びょうき)にならないでください",
      "今後(こんご)の健康(けんこう)を期待(きたい)しています"
    ],
    "correct": "益々(ますます)のご健勝(けんしょう)とご多幸(たこう)をお祈(いの)り申(もう)し上(あ)げます",
    "distractors": {
      "これからも元気(げんき)でいることを祈(いの)っています": {
        "nuanceExplanation": "💡 Beautiful sentiment, but not suitable for B2B. Use 'Go-kenshou to Go-takou' (Health and broad happiness) for individuals!"
      }
    },
    "explanation": {
      "en": "The correct option is '益々のご健勝とご多幸をお祈り申し上げます'. 「申し上げる」 or 「申す」 is the humble form (kenjougo) of 「言う」 (to say). It humbles your own action of speaking or introducing yourself, showing respect to the listener. In the context of '\\'Finally, I humbly pray for Mr. Sato\\'s continued health and success.\\'', you are applying this respectful/humble framing.",
      "ja": "正しい選択肢は「益々のご健勝とご多幸をお祈り申し上げます」です。「申し上げる/申す」は「言う」の謙譲語で、自分が「言う（伝える）」または自己紹介する行為をへりくだることで、聞き手に対する敬意を表します。 「「最後(さいご)になりますが、佐藤様(さとうさま)の（　　　）。」」というビジネスシーンにおいて、正しい主客・敬譲の関係を表すために最適です。"
    }
  }
];
