import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story36 = [
  {
    "id": "gr_n2_176",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『高野聖(こうやひじり)』は、明治時代(めいじじだい)に泉鏡花(いずみきょうか)によって書かれた(かかれた)、怪奇(かいき)と幻想の(げんそうの)美(び)を極めた(きわめた)日本近代文学の(にほんきんだいぶんがくの)名作(めいさく)である。旅の僧である(たびのそうである)宗朝(しゅうちょう)は、険しい(けわしい)飛騨の(ひだの)山越えの(やまごえの)途中に(とちゅうに)、まるで別世界のような(べつせかいのような)美しい(うつくしい)渓谷(けいこく)のなかに建つ(たつ)一軒家(いっけんや)にたどり着いた。そこで彼は(かれは)、息をのむほど(いきをのむほど)妖艶で(ようえんで)美しい(うつくしい)孤高の(こここの)女主人に(おんなしゅじんに)出会う(であう)のだった。",
    "pronunciation": "こうやひじり は、めいじじだい に いずみきょうか によって かかれた、かいき と げんそう の び を きわめた にほんきんだいぶんがく の めいさく である。たび の そう である しゅうちょう は...",
    "question": "『高野聖』の主人公である旅の僧・宗朝は、飛騨の険しい山奥のどこで、どのような人物に出会いましたか。",
    "answers": ["美しい(うつくしい)渓谷(けいこく)のなかに建つ(たつ)一軒家(いっけんや)で、息をのむほど妖艶な(ようえんな)女主人に出会った"],
    "wrong_answers": ["『不如帰(ほととぎす)』の(の)ように(ように)「逗子の海岸にある療養所」で、肺病を患う美しい浪子に出会った", "『蜜柑(みかん)』の(の)ように(ように)「横須賀を出発する汽車の二等客車」で、あかぎれの手をした田舎の少女に出会った", "『走れメロス(はしれめろす)』の(の)ように(ように)「シラクスの街にある刑場」で、処刑されるのを待っている親友のセリヌンティウスに出会った"],
    "english": "'The Holy Man of Mount Koya' (Koya Hijiri) is a masterpiece of modern Japanese literature written by Kyoka Izumi in the Meiji period, representing the pinnacle of bizarre and fantastical beauty. Shucho, a traveling monk, reached an isolated house standing inside a beautiful valley like another world during a harsh crossing of the Hida mountains. There, he encountered an breathtakingly voluptuous and beautiful female owner.",
    "japanese": "泉鏡花の浪漫主義文学の頂点『高野聖』は、高野山の旅僧・宗朝が、飛騨の深山で遭遇した怪しくも美しい魔性の女との妖異な体験を回想する怪奇ファンタジーです。",
    "explanation": {
      "en": "The traveling monk encountered a voluptuous woman in an isolated house in a beautiful valley: '美しい(うつくしい)渓谷(けいこく)のなかに建つ(たつ)一軒家(いっけんや)...妖艶で(ようえんで)美しい(うつくしい)孤高の(こここの)女主人(おんなしゅじん)に出会う(であう)...'.",
      "ja": "文章の中に「旅の僧である宗朝は、険しい飛騨の山越えの途中に、まるで別世界のような美しい渓谷のなかに建つ一軒家にたどり着いた。そこで彼は、息をのむほど妖艶で美しい孤高の女主人に出会うのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_177",
    "type": "reading",
    "category": "graded_reader",
    "passage": "その美しい(うつくしい)女主人(おんなしゅじん)には、恐ろしい(おそろしい)魔力が(まりょくが)あった。彼女は(かのじょは)自分の(じぶんの)家に(いえに)泊まった(とまった)男たちを(おとこたちお)、その情欲や(じょうよくや)邪心(じゃしん)に応じて(おうじて)、馬や(うまや)豚(ぶた)、あるいは猿などの(さるなどの)「動物(どうぶつ)」に変えて(かえて)しまう魔女だった。女主人の(おんなしゅじんの)周囲に(しゅういに)群がる(むらがる)奇妙な(きみょうな)動物たちは(どうぶつたちは)、かつて彼女の(かのじょの)美しさに(うつくしさに)溺れて(おぼれて)欲望に(よくぼうに)狂った(くるった)男たちの(おとこたちの)哀れな(あわれな)成れの果て(なれのはて)だったのだ。",
    "pronunciation": "その うつくしい おんなしゅじん には、おそろしい まりょく が あった。かのじょ は じぶん の いえ に とまった おとこたち を、その じょうよく や じゃしん に おうじて、うま や ぶた、あるいは さる などの どうぶつ に かえてしまう まじょ だった。",
    "question": "美しい女主人にはどのような恐ろしい魔力があり、彼女の周囲にいる動物たちの正体は何でしたか。",
    "answers": ["男を動物に(どうぶつに)変える(かえる)魔力があり、動物たちは欲望に(よくぼうに)溺れた男たちの成れの果てだった"],
    "wrong_answers": ["『山月記(さんげつき)』の(の)ように(ように)「男を役人に変える魔力があり、動物たちは詩人になろうとして挫折した袁嵚たちの正体だった」", "『破戒(はかい)』の(の)ように(ように)「男の出自を暴く魔力があり、動物たちは瀬川丑松を告発しようとした同僚たちの正体だった」", "『風立ちぬ(かぜたちぬ)』の(の)ように(ように)「結核をたちまち完治させる魔力があり、動物たちはサナトリウムの医師や看護師たちの正体だった」"],
    "english": "The beautiful female owner possessed a terrifying magic. She was a witch who transformed the men staying at her house into animals like horses, pigs, or monkeys, depending on their lust and wicked hearts. The strange animals flocking around the woman were the pitiful remnants of the men who had once drowned in her beauty and gone mad with desire.",
    "japanese": "女は、誘惑に負けて邪心を抱いた男たちを獣の姿に変えて支配する恐るべき魔女であり、彼女の周りの獣はかつての男たちの無残な姿でした。",
    "explanation": {
      "en": "She possessed magic to turn lustful men into animals: '男たちを(おとこたちお)...動物(どうぶつ)に変えて(かえて)しまう魔女だった。周囲に(しゅういに)群がる(むらがる)...かつて彼女の(かのじょの)美しさに(うつくしさに)溺れて(おぼれて)欲望に(よくぼうに)狂った(くるった)男たちの(おとこたちの)哀れな(あわれな)成れの果て(なれのはて)...'.",
      "ja": "文章の中に「彼女は自分の家に泊まった男たちを、その情欲や邪心に応じて、馬や豚、あるいは猿などの『動物』に変えてしまう魔女だった。女主人の周囲に群がる奇妙な動物たちは、かつて彼女の美しさに溺れて欲望に狂った男たちの哀れな成れの果てだった」とあります。"
    }
  },
  {
    "id": "gr_n2_178",
    "type": "reading",
    "category": "graded_reader",
    "passage": "宗朝(しゅうちょう)もまた、女主人の(おんなしゅじんの)神秘的で(しんぴてきで)妖艶な(ようえんな)美しさに(うつくしさに)深く(ふかく)心を(こころお)奪われ(うばわれ)、激しい(はげしい)情欲の(じょうよくの)誘惑に(ゆうわくに)駆られる(かられる)。しかし、彼は(かれは)仏門に(ぶつもんに)身を置く(みをおく)高潔な(こうけつな)修行僧(しゅぎょうそう)であった。彼は(かれは)自分の(じぶんの)邪心を(じゃしんお)必死に(ひっしに)抑え(おさえ)、夜通し(よどおし)一心に(いっしんに)経を(きょうお)唱え(となえ)続ける(つづける)ことで、誘惑と(ゆうわくと)魔力に(まりょくに)抵抗(ていこう)しようと(しようと)格闘する(かくとうする)のだった。",
    "pronunciation": "しゅうちょう も また、おんなしゅじん の しんぴてき で ようえんな うつくしさ に ふかく こころ を うばわれ、はげしい じょうよく の ゆうわく に かられる。しかし、かれ は ぶつもん に み を おく こうけつな しゅぎょうそう であった。",
    "question": "女主人の妖艶な美しさに心を奪われかけた宗朝は、どのようにして魔力の誘惑に抵抗しましたか。",
    "answers": ["仏門に(ぶつもんに)身を置く(みをおく)僧として、夜通し(よどおし)一心に(いっしんに)経を(きょうお)唱え(となえ)続けた"],
    "wrong_answers": ["『生れ出づる悩み(うまれいづるなやみ)』の(の)ように(ように)「漁師として生きるのをやめ、東京へ行って画家として成功する決意を語り続けた」", "『檸檬(れもん)』の(の)ように(ように)「一個の冷たいレモンを画集の城の上にそっと置き、爆発するのを期待して立ち去った」", "『風立ちぬ(かぜたちぬ)』の(の)ように(ように)「八ヶ岳の美しいサナトリウムの白樺林の中で、小説をひたすら執筆し続けた」"],
    "english": "Shucho was also deeply enchanted by the mysterious and voluptuous beauty of the female owner, driven by the temptation of intense lust. However, he was a noble monk devoted to Buddhism. Fighting desperately to suppress his wicked thoughts and chanting scriptures single-mindedly throughout the night, he struggled to resist the temptation and her magic.",
    "japanese": "宗朝もまた女のただならぬ色香に迷いますが、修行僧としての本分を辛うじて保ち、経文を念じ続けることで己の獣性を封じ込めます。",
    "explanation": {
      "en": "As a monk, he resisted by chanting scriptures all night: '仏門に(ぶつもんに)身を置く(みをおく)高潔な(こうけつな)修行僧(しゅぎょうそう)であった。彼は...夜通し(よどおし)一心に(いっしんに)経を(きょうお)唱え(となえ)続ける(つづける)ことで...'.",
      "ja": "文章の中に「しかし、彼は仏門に身を置く高潔な修行僧であった。彼は自分の邪心を必死に抑え、夜通し一心に経を唱え続けることで、誘惑と魔力に抵抗しようと格闘するのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_179",
    "type": "reading",
    "category": "graded_reader",
    "passage": "朝が(あさが)来ると(くると)、宗朝の(しゅうちょうの)清らかな(きよらかな)仏力と(ぶつりょくと)強い(つよい)信仰心によって(しんこうしんによって)、女主人は(おんなしゅじんは)彼を(かれお)動物に(どうぶつに)変える(かえる)ことを諦めた(あきらめた)。それどころか(それどころか)、自分の(じぶんの)醜い(みにくい)魔力に(まりょくに)屈しなかった(くっしなかった)高潔な(こうけつな)宗朝に(しゅうちょうに)対して(たいして)、彼女は(かのじょは)深く(ふかく)感服し(かんぷくし)、最後は(さいごは)川を(かわお)渡る(わたる)ための(ための)正しい(ただしい)道(みち)を教えて(おしえて)彼を(かれお)安全に(あんぜんに)送り出すのだった。",
    "pronunciation": "あさ が くると、しゅうちょう の きよらかな ぶつりょく と つよい しんこうしん によって、おんなしゅじん は かれ を どうぶつ に かえる こと を あきらめた。",
    "question": "清らかな宗朝の信仰心に感服した女主人は、翌朝彼に対してどのような態度をとりましたか。",
    "answers": ["彼を動物に変えるのを諦め(あきらめ)、正しい(ただしい)帰り道を教えて安全に送り出した"],
    "wrong_answers": ["『山月記(さんげつき)』の(の)ように(ように)「二度とこの道を通るなと激しく咆哮し、襲いかかって彼を食べてしまった」", "『破戒(はかい)』の(の)ように(ように)「瀬川丑松の出自が被差別部落であることを暴露し、学校を辞めさせてテキサスへ追放した」", "『不如帰(ほととぎす)』の(の)ように(ように)「あなたは川島家の恥だと叫び、強制的に離婚を突きつけて逗子の海へ追いやった」"],
    "english": "When morning arrived, due to Shucho's pure Buddhist power and strong faith, the female owner gave up on turning him into an animal. On the contrary, she deeply admired the noble Shucho who did not succumb to her ugly magic, and in the end, she taught him the correct path to cross the river and safely sent him off.",
    "japanese": "翌朝、僧の気高さに打たれた女は、彼に魔力をかけることなく、山を抜ける安全なルートを指し示して静かに送り出します。",
    "explanation": {
      "en": "She admired his purity, spared him, and guided his way out: '女主人は(おんなしゅじんは)彼を(かれお)動物に(どうぶつに)変える(かえる)ことを諦めた(あきらめた)...高潔な(こうけつな)宗朝に(しゅうちょうに)対して...正しい(ただしい)道(みち)を教えて(おしえて)彼を(かれお)安全に(あんぜんに)送り出すのだった'.",
      "ja": "文章の中に「宗朝の清らかな仏力と強い信仰心によって、女主人は彼を動物に変えることを諦めた。...高潔な宗朝に対して、彼女は深く感服し、最後は川を渡るための正しい道を教えて彼を安全に送り出すのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_180",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『高野聖(こうやひじり)』の(の)魅力は(みりょくは)、現実(げんじつ)と非現実の(ひげんじつの)境界線が(きょうかいせんが)曖昧に(あいまいに)なる幻想的な(げんそうてきな)自然描写と(しぜんびょうしゃと)、鏡花(きょうか)独特の(どくとくの)絢爛豪華で(けんらんごうかで)美しい(うつくしい)日本語の(にほんごの)響き(ひびき)にある。山奥の(やまおくの)美しい(うつくしい)魔女と(まじょと)旅の僧との(たびのそうとの)緊張感(きんちょうかん)あふれる関係は(かんけいは)、怪奇小説(かいきしょうせつ)でありながら(でありながら)一種の(いっしゅの)至高の(しこうの)美(び)を提示(ていじ)し、今なお極めて(きわめて)高く(たかく)評価されている(ひょうかされている)。",
    "pronunciation": "こうやひじり の みりょく は、げんじつ と ひげんじつ の きょうかいせん が あいまい に なる げんそうてきな しぜんびょうしゃ と、きょうか どくとく の けんらんごうか で うつくしい にほんご の ひびき に ある。",
    "question": "『高野聖』が近代文学史上で今なお極めて高く評価されている魅力は何ですか。",
    "answers": ["現実と非現実の境界が曖昧な幻想的自然描写と、絢爛豪華で(けんらんごうかで)美しい日本語の響き"],
    "wrong_answers": ["『それから』の(の)ように(ように)「明治の知識人がニートとして暮らす退屈さを克明に描いたリアリズム描写」", "『生れ出づる悩み(うまれいづるなやみ)』の(の)ように(ように)「漁師として働くか画家として生きるかの生々しい社会的経済描写」", "『蜜柑(みかん)』の(の)ように(ように)「汽車の黒い煤煙と黄金色の蜜柑のコントラストだけを淡々と描いた記録描写」"],
    "english": "The charm of 'The Holy Man of Mount Koya' lies in the fantastical nature descriptions where the boundary between reality and unreality becomes blurry, and in Kyoka's uniquely gorgeous and beautiful ring of the Japanese language. The tense relationship between the beautiful witch of the deep mountains and the traveling monk presents a supreme beauty despite being a gothic novel, highly acclaimed to this day.",
    "japanese": "鏡花流の流麗で絢爛たる擬古文調の文体と、日本古来の妖異の世界観が見事に融合した、幻想文学史上最大の傑作として讃えられています。",
    "explanation": {
      "en": "The novel is praised for its gorgeous language and boundary-blurring dreamlike nature descriptions: '現実(げんじつ)と非現実の(ひげんじつの)境界線が(きょうかいせんが)曖昧に(あいまいに)なる幻想的な(げんそうてきな)自然描写と(しぜんびょうしゃと)、鏡花(きょうか)独特の(どくとくの)絢爛豪華で(けんらんごうかで)美しい(うつくしい)日本語の(にほんごの)響き(ひびき)...'.",
      "ja": "文章の中に「『高野聖』の魅力は、現実と非現実の境界線が曖昧になる幻想的な自然描写と、鏡花独特の絢爛豪華で美しい日本語の響きにある」とあります。"
    }
  }
];

const story37 = [
  {
    "id": "gr_n2_181",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『夜明け前(よあけまえ)』は、昭和時代(しょうわじだい)に島崎藤村(しまざきとうそん)によって書かれた(かかれた)、幕末(ばくまつ)から明治維新の(めいじいしんの)激動の(げきどうの)歴史(れきし)に翻弄された(ほんろうされた)男の(おとこの)生涯を描く(えがく)超大作(ちょうたいさく)歴史小説(れきししょうせつ)である。物語は(ものは)「木曾路は(きそじは)すべて山の中である(やまのなかである)」という極めて(きわめて)高名な(こうめいな)一文から(いちぶんから)始まる(はじまる)。主人公の(しゅじんこうの)青山半蔵(あおやまはんぞう)は、木曽の(きその)馬籠宿の(まごめじゅくの)本陣(ほんじん)（高級な(こうきゅうな)宿場(しゅくば)）の主(ぬし)として、新しい(あたらしい)時代の(じだいの)到来を(とうらいお)待ち望んで(まちのぞんで)いた。",
    "pronunciation": "よあけまえ は、しょうわじだい に しまざきとうそん によって かかれた、ばくまつ から めいじいしん の げきどう の れきし に ほんろう された おとこ の しょうがい を えがく ちょうたいさく れきししょうせつ である。ものがたり は きそじ は すべて やまのなか である と いう...",
    "question": "『夜明け前』の物語の冒頭を飾る、近代文学史上極めて高名な一文は何ですか。",
    "answers": ["「木曾路(きそじ)はすべて山の中(やまのなか)である」"],
    "wrong_answers": ["「風立ちぬ(かぜたちぬ)、いざ生きめやも(いきめやも)」", "「ああ、つらい、つらい。もう女(おんな)なんぞに生まれは(うまれは)しませんよ」", "「臆病(おくびょう)な自尊心(じそんしん)と尊大(そんだい)な羞恥心(しゅうちしん)」"],
    "english": "'Before the Dawn' (Yoakemae) is a monumental historical novel written by Toson Shimazaki in the Showa period, portraying the life of a man tossed by the turbulent history of the late Tokugawa shogunate and Meiji Restoration. The story begins with the highly famous line: 'All of Kisoji is in the mountains.' The protagonist, Hanzo Aoyama, as the head of the Magome honjin (an elite post-town inn) in Kiso, eagerly anticipated the arrival of a new era.",
    "japanese": "島崎藤村が父・島崎正樹をモデルに執筆した歴史巨編『夜明け前』。馬籠宿の本陣問屋・青山半蔵を主人公に、激動の維新期を駆け抜け、最後は絶望して狂死する知識人の悲劇を、「木曾路はすべて山の中である」の有名な書き出しで始めます。",
    "explanation": {
      "en": "The famous opening sentence is 'All of Kisoji is in the mountains': '物語は(ものは)「木曾路は(きそじは)すべて山の中である(やまのなかである)」という極めて(きわめて)高名な(こうめいな)一文(いちぶん)から始まる(はじまる)'.",
      "ja": "文章の中に「物語は『木曾路はすべて山の中である』という極めて高名な一文から始まる」とあります。"
    }
  },
  {
    "id": "gr_n2_182",
    "type": "reading",
    "category": "graded_reader",
    "passage": "青山半蔵(あおやまはんぞう)は、江戸時代(えどじだい)の古い(ふるい)封建制度に(ほうけんせいどに)よって苦しむ(くるしむ)農民や(のうみんや)庶民を(しょみんお)救う(すくう)ためには、王政復古(おうせいふっこ)（天皇の(てんのうの)政治に(せいじに)戻す(もどす)こと）が必要(ひつよう)であるという「平田国学(ひらたこくがく)」の理想(りそう)を熱狂的に(ねっきょうてきに)信じて(しんじて)いた。彼は(かれは)「徳川幕府が(とくがわばくふが)倒れ(たおれ)、新しい(あたらしい)天皇の(てんのうの)政府が(せいふが)できれば(できれば)、日本は(にほんは)古い(ふるい)特権制度が(とっけんせいどが)廃止(はいし)されてありのままの自然な(しぜんな)古代の(こだいの)理想郷(りそうきょう)に戻る(もどる)のだ」と純粋に(じゅんすいに)夢見て(ゆめみて)いたのだった。",
    "pronunciation": "あおやまはんぞう は、えどじだい の ふるい ほうけんせいど に よって くるしむ のうみん や しょみん を すくう ためには、おうせいふっこ てんのう の せいじ に もどす こと が ひつよう である と いう ひらたこくがく の りそう を...",
    "question": "青山半蔵が熱狂的に信じていた、日本の古い封建制度から庶民を救うための理想の学問は何ですか。",
    "answers": ["王政復古(おうせいふっこ)により古代の理想郷を目指す「平田国学(ひらたこくがく)」"],
    "wrong_answers": ["『破戒(はかい)』の(の)ように(ように)「どんなことがあっても出自を隠す瀬川丑松の父親の教育」", "『生れ出づる悩み(うまれいづるなやみ)』の(の)ように(ように)「漁師の労働を絶対に辞めず、北海道の海でひたすら網を引く実学」", "『高野聖(こうやひじり)』の(の)ように(ように)「山奥の妖艶な美女の宿で、経を唱えて動物に変えられるのを防ぐ仏教」"],
    "english": "Hanzo Aoyama passionately believed in the ideals of 'Hirata Kokugaku' (national learning), asserting that a restoration of imperial rule (returning politics to the Emperor) was necessary to rescue farmers and commoners suffering under the old feudal system of the Edo period. He purely dreamed: 'If the Tokugawa Shogunate falls and a new imperial government is established, Japan's old privilege system will be abolished, returning to a natural, ancient utopia.'",
    "japanese": "半蔵は、国学者として平田篤胤の思想に深く傾倒し、王政復古こそが古い封建的圧制から万民を解放し、清らかな古代精神を復活させる道だと盲信していました。",
    "explanation": {
      "en": "Hanzo believed in Hirata Kokugaku to save commoners: '天皇の(てんのうの)政治に(せいじに)戻す(もどす)こと）が必要(ひつよう)であるという「平田国学(ひらたこくがく)」の理想(りそう)を熱狂的に(ねっきょうてきに)信じて(しんじて)いた...'.",
      "ja": "文章の中に「青山半蔵は、江戸時代の古い封建制度によって苦しむ農民や庶民を救うためには、王政復古（天皇の政治に戻すこと）が必要であるという『平田国学』の理想を熱狂的に信じていた」とあります。"
    }
  },
  {
    "id": "gr_n2_183",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ついに明治維新が(めいじいしんが)成り(なり)、「夜明け(よあけ)」が訪れた(おとずれた)かに見えた(みえた)。しかし、新しい(あたらしい)明治政府が(めいじせいふが)進めた(すすめた)のは、西洋化(せいようか)と近代化(きんだいか)、そして富国強兵の(ふこくきょうへいの)ための(ための)冷酷な(れいこくな)中央集権体制(ちゅうおうしゅうけんたいせい)であった。半蔵が(はんぞうが)夢見た(ゆめみた)「ありのままの古代の(こだいの)素朴な(そぼくな)暮らし(くらし)」は完全に(かんぜんに)踏みにじられ(ふみにじられ)、木曽の(きその)山林は(さんりんは)政府の(せいふの)国有地として(こくゆうちとして)没収(ぼっしゅう)され、農民たちは(のうみんたちは)江戸時代よりも(えどじだいよりも)重い(おもい)税金(ぜいきん)に苦しむ(くるしむ)ことになったのである。",
    "pronunciation": "ついに めいじいしん が なり、よあけ が おとずれた かに みえた。しかし、あたらしい めいじせいふ が すすめた のは、せいようか と きんだいか、そして ふこくきょうへい の ための れいこくな ちゅうおうしゅうけんたいせい であった。",
    "question": "明治維新の後に成立した明治政府が進めた現実の政策と、それに対する半蔵の夢はどうなりましたか。",
    "answers": ["政府は西洋化・中央集権(ちゅうおうしゅうけん)を進め、半蔵の夢見た古代素朴の理想は完全に踏みにじられた"],
    "wrong_answers": ["政府は国学の理想郷を全国に樹立し、半蔵の夢見た古代素朴の理想は完璧に実現された", "政府は『細雪(ささめゆき)』のように蒔岡家の豪華なお花見を国費で援助し、半蔵も京都で大喜びした", "政府は『走れメロス(はしれめろす)』のように人間不信の王を死刑にし、メロスとセリヌンティウスを総理大臣にした"],
    "english": "Finally, the Meiji Restoration was accomplished, and it seemed as if 'the dawn' had arrived. However, what the new Meiji government promoted was Westernization, modernization, and a cold centralized system for enriching the country and strengthening the military. The 'natural, ancient, simple life' Hanzo dreamed of was completely trampled; the forests of Kiso were confiscated as national land, and the farmers suffered under heavier taxes than in the Edo period.",
    "japanese": "しかし維新後の現実は、徹底的な西洋化と官僚主義的近代化であり、林野を国有化された地元民は窮乏し、半蔵の素朴な復古思想は政府によって冷酷に黙殺されます。",
    "explanation": {
      "en": "The government pushed modernization, shattering Hanzo's dream: '新しい(あたらしい)明治政府が(めいじせいふが)進めた(すすめた)のは、西洋化(せいようか)と近代化(きんだいか)...半蔵が(はんぞうが)夢見た(ゆめみた)「ありのままの古代の(こだいの)素朴な(そぼくな)暮らし(くらし)」は完全に(かんぜんに)踏みにじられ(ふみにじられ)...'.",
      "ja": "文章の中に「しかし、新しい明治政府が進めたのは、西洋化と近代化、そして富国強兵のための冷酷な中央集権体制であった。半蔵が夢見た『ありのままの古代の素朴な暮らし』は完全に踏みにじられ」とあります。"
    }
  },
  {
    "id": "gr_n2_184",
    "type": "reading",
    "category": "graded_reader",
    "passage": "信じていた(しんじていた)維新(いしん)の裏切り(うらぎり)に、半蔵の(はんぞうの)心は(こころは)深く(ふかく)傷つき(きづつき)、絶望(ぜつぼう)へと向かう(むかう)。彼は(かれは)政府の(せいふの)高官に対して(たいして)直接(ちょくせつ)抗議の(こうぎの)手紙を(てがみお)書いたり(かいたり)、国学の(こくがくの)尊さを(とうとさお)叫ん(さけん)だが、すべて無視(むし)され、社会的な(しゃかいてきな)立場(たちば)も失う(うしなう)。「夜明け前(よあけまえ)」の最も(もっとも)暗い(くらい)混沌の(こんとんの)なかで、理想と(りそうと)現実の(げんじつの)恐ろしい(おそろしい)ギャップに(ぎゃっぷに)耐えかねた(たえかねた)半蔵は(はんぞうは)、ついに正気を(しょうきお)失い(うしない)、狂気の(きょうきの)闇へと(やみへと)落ちていくのだった。",
    "pronunciation": "しんじていた いしん の うらぎり に、はんぞう の こころ は ふかく きずつき、ぜつぼう へ と むかう。かれ は せいふ の こうかん に たいして ちょくせつ こうぎ の てがみ を かいたり、こくがく の とうとさ を さけんだ が...",
    "question": "維新の現実に絶望し、すべての抗議を無視された青山半蔵の精神はどうなりましたか。",
    "answers": ["理想と現実の恐ろしいギャップに耐えかねて、ついに正気(しょうき)を失い狂気へと落ちた"],
    "wrong_answers": ["『山月記(さんげつき)』の(の)ように(ように)「一匹の巨大な虎に変身し、夜中に月に向かって吠えるようになった」", "『檸檬(れもん)』の(の)ように(ように)「一個のレモンを丸善の画集の城の上に置いて、爽快な気分で立ち去った」", "『風立ちぬ(かぜたちぬ)』の(の)ように(ように)「サナトリウムの美しい白樺林の中で、小説を執筆して穏やかな心を取り戻した」"],
    "english": "Devastated by the betrayal of the Restoration he believed in, Hanzo's heart fell into deep despair. He wrote letters of protest directly to high government officials and cried out the preciousness of national learning, but all was ignored, and he lost his social standing. In the darkest chaos 'before the dawn,' unable to bear the terrifying gap between ideal and reality, Hanzo finally lost his sanity and fell into the darkness of madness.",
    "japanese": "自らのすべての建議が無視され、本陣としての家名も没落した半蔵は、時代の変革の濁流の中で精神に異常をきたし、狂気へと狂い堕ちていきます。",
    "explanation": {
      "en": "Hanzo lost his mind due to the painful chasm between his ideals and reality: '理想と(りそうと)現実の(げんじつの)恐ろしい(おそろしい)ギャップに(ぎゃっぷに)耐えかねた(たえかねた)半蔵は(はんぞうは)、ついに正気を(しょうきお)失い(うしない)、狂気の(きょうきの)闇へと(やみへと)落ちていく...'.",
      "ja": "文章の中に「『夜明け前』の最も暗い混沌のなかで、理想と現実の恐ろしいギャップに耐えかねた半蔵は、ついに正気を失い、狂気の闇へと落ちていくのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_185",
    "type": "reading",
    "category": "graded_reader",
    "passage": "狂気に(きょうきに)陥った(おちいった)半蔵は(はんぞうは)、自宅の(じたくの)座敷牢に(ざしきろうに)閉じ込められ(とじこめられ)、悲惨な(ひさんな)監禁(かんきん)生活の(せいかつの)なかで、かつての(かつての)美しい(うつくしい)木曽の(きその)山々を(やまやまお)思い出しながら(おもいだしながら)、孤独に(こどくに)息を引き取る(いきをひきとる)のだった。「夜明け前(よあけまえ)」というタイトルは(たいとるは)、日本が(にほんが)近代(きんだい)へと向かう(むかう)過渡期(かとき)の暗闇(くらやみ)を象徴(しょうちょう)している。一人の(ひとりの)高潔な(こうけつな)知識人の(ちしきじんの)挫折(ざせつ)を通じて(つうじて)、近代(きんだい)日本(にほん)の誕生の(たんじょうの)不条理を(ふじょうりお)告発した(こくはつした)、島崎藤村の(しまざきとうそんの)最高傑作である(さいこうけっさくである)。",
    "pronunciation": "きょうき に おちいった はんぞう は、じたく の ざしきろう に とじこめられ、ひさんな かんきん せいかつ の なか で、かつて の うつくしい きそ の やまやま を おもいだしながら、こどく に いきをひきとる のだった。",
    "question": "『夜明け前』の結末において、座敷牢に閉じ込められた半蔵はどうなり、このタイトルは何を象徴していますか。",
    "answers": ["孤独に(こどくに)息を引き取り(いきをひきとり)、「近代日本が誕生する過渡期の暗闇」を象徴している"],
    "wrong_answers": ["『走れメロス(はしれめろす)』の(の)ように(ように)「王宮に走って王を説得し、改心した王と共に総理大臣になるハッピーエンド」を象徴している", "『破戒(はかい)』の(の)ように(ように)「生徒たちの前で自分が被差別部落出身であることを告白し、テキサスへと旅立つ自由」を象徴している", "『不如帰(ほととぎす)』の(の)ように(ように)「『女には生まれまい』と叫びながら他界した浪子の墓の前で再会を誓う愛」を象徴している"],
    "english": "Upset in mind, Hanzo was confined in a barred room at home, and in his tragic imprisonment, passed away in loneliness while recalling the beautiful Kiso mountains of his past. The title 'Before the Dawn' symbolizes the darkness of the transition period as Japan headed toward modernization. Through the failure of a noble intellectual, it accused the absurdity of modern Japan's birth, standing as Toson Shimazaki's supreme masterpiece.",
    "japanese": "最後は家族によって座敷牢へ幽閉され、そのまま寂しく狂死を遂げた半蔵。彼が夢見た維新は結局、古い美しさを破壊する暗黒の「夜明け前」に過ぎなかったという、近代史の深淵を描いた超大作です。",
    "explanation": {
      "en": "Hanzo died in confinement, with the title symbolizing the dark birth of modern Japan: '座敷牢に(ざしきろうに)閉じ込められ(とじこめられ)...孤独に(こどくに)息を引き取る(いきをひきとる)...日本が(にほんが)近代(きんだい)へと向かう(むかう)過渡期(かとき)の暗闇(くらやみ)を象徴(しょうちょう)...'.",
      "ja": "文章の中に「狂気に陥った半蔵は、自宅の座敷牢に閉じ込められ...孤独に息を引き取るのだった。『夜明け前』というタイトルは、日本が近代へと向かう過渡期の暗闇を象徴している」とあります。"
    }
  }
];

const story38 = [
  {
    "id": "gr_n2_186",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『浮雲(うきぐも)』は、明治時代(めいじじだい)に二葉亭四迷(ふたばていしめい)によって書かれた(かかれた)、日本で(にほんんで)最初(さいしょ)の「言文一致(げんぶんいっち)」（話し言葉で(はなしことばで)文章を書く(かく)こと）の近代写実主義小説(きんだいしゃじつしゅぎしょうせつ)である。主人公の(しゅじんこうの)内海文三(うつみぶんぞう)は、極めて(きわめて)真面目(まじめ)で自尊心の(じそんしんの)強い(つよい)若者だったが、役人の(やくにんの)世界での(せかいでの)要領の(ようりょうの)悪さの(わるさの)ために、突如(とつじょ)免職(めんしょく)（クビに(くびに)なること）されてしまうのだった。",
    "pronunciation": "うきぐも は、めいじじだい に ふたばていしめい によって かかれた、にほん で さいしょ の げんぶんいっち の きんだい しゃじつしゅぎ しょうせつ である。しゅじんこう の うつみぶんぞう は...",
    "question": "『浮雲』は日本初のどのような形式の小説で、主人公の内海文三はどのような人物ですか。",
    "answers": ["「言文一致(げんぶんいっち)」の近代写実主義小説で、真面目(まじめ)だが免職(めんしょく)された若者"],
    "wrong_answers": ["『高野聖(こうやひじり)』の(の)ような「絢爛豪華な漢文調の怪奇幻想小説」で、飛騨の山奥で女主人に恋する僧侶", "『夜明け前(よあけまえ)』の(の)ような「平田国学の理想に燃える歴史小説」で、木曽の本陣問屋の主である青山半蔵", "『風立ちぬ(かぜたちぬ)』の(の)ような「結核の治療を記録した高原小説」で、サナトリウムで節子を優しく看病する小説家"],
    "english": "'Drifting Clouds' (Ukigumo) is Japan's first modern realist novel written in the colloquial style (Genbun Itchi—writing sentences as spoken language), authored by Shimei Futabatei in the Meiji period. The protagonist, Bunzo Utsumi, was an exceptionally serious young man with strong self-esteem, but due to his lack of tact in the bureaucratic world, he was suddenly dismissed from his government post.",
    "japanese": "二葉亭四迷の『浮雲』は、口語文体で書かれた日本最初の近代写実小説です。融通が利かず、近代的な正義感に燃える主人公・内海文三が、官庁のリストラに遭って免職されるところから物語は展開します。",
    "explanation": {
      "en": "The novel is the first written in Genbun Itchi (colloquial language), featuring the dismissed Bunzo Utsumi: '日本で(にほんんで)最初(さいしょ)の「言文一致(げんぶんいっち)」...近代写実主義小説(きんだいしゃじつしゅぎしょうせつ)...内海文三(うつみぶんぞう)は...免職(めんしょく)...'.",
      "ja": "文章の中に「『浮雲』は、明治時代に二葉亭四迷によって書かれた、日本で最初の『言文一致』（話し言葉で文章を書くこと）の近代写実主義小説である。主人公の内海文三は、極めて真面目で自尊心の強い若者だったが、役人の世界での要領の悪さのために、突如免職されてしまうのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_187",
    "type": "reading",
    "category": "graded_reader",
    "passage": "文三(ぶんぞう)が居候(いそうろう)（お世話に(おせわに)なっていること）している叔母の(おばの)お政(おまさ)は、極めて(きわめて)世俗的で(せぞくてきで)功利的な(こうりてきな)女性だった。彼女は(かのじょは)文三が(ぶんぞうが)役人(やくにん)だったときは(ときは)、自分の(じぶんの)娘である(むすめである)お勢(おせい)と彼を(かれお)結婚(けっこん)させようと大歓迎(だいかんげい)していた。しかし、文三が(ぶんぞうが)失職した(しっしょくした)と知る(しる)やいなや(やいなや)、お政は(おまさは)態度を(たいどお)豹変(ひょうへん)させ、冷酷な(れいこくな)言葉で(ことばで)彼を(かれお)責め立て(せめたて)、邪魔者(じゃまもの)扱い(あつかい)し始めるのだった。",
    "pronunciation": "ぶんぞう が いそうろう している おば の おまさ は、きわめて せぞくてき で こうりてきな じょせい だった。かのじょ は ぶんぞう が やくにん だった とき は、じぶん の むすめ である おせい と かれ を けっこん させよう と だいかんげい していた。",
    "question": "文三が居候する叔母のお政は、文三が免職されたと知ってどのような態度に変えましたか。",
    "answers": ["態度を豹変(ひょうへん)させ、冷酷な(れいこくな)言葉で彼を責めて邪魔者(じゃまもの)扱いした"],
    "wrong_answers": ["『細雪(ささめゆき)』の(の)ように(ように)「とても心配し、すぐに自分の妹の雪子とのお見合いを豪華な料亭で手配してくれた」", "『たけくらべ』の(の)ように(ように)「下駄の鼻緒が切れた彼のために、紅い端切れを投げて優しく助けてくれた」", "『蜜柑(みかん)』の(の)ように(ように)「彼の喉の渇きを癒すために、黄金色の美しい蜜柑をたくさん剥いて食べさせてくれた」"],
    "english": "Omasa, the aunt with whom Bunzo was staying, was an extremely secular and pragmatic woman. When Bunzo was a government official, she welcomed him warmly, intending to marry him to her daughter, Osei. However, the moment she learned of Bunzo's job loss, Omasa instantly changed her attitude, rebuking him with cold words and starting to treat him as a nuisance.",
    "japanese": "文三が身を寄せる叔母・お政は打算的な人物であり、文三が失職した途端に冷遇し始め、彼を「役立たずの穀潰し」と罵ります。",
    "explanation": {
      "en": "His aunt Omasa instantly turned hostile upon learning he lost his job: '文三が(ぶんぞうが)失職した(しっしょくした)と知る(しる)やいなや(やいなや)...態度を(たいどお)豹変(ひょうへん)させ、冷酷な(れいこくな)言葉で(ことばで)彼を(かれお)責め立て(せめたて)、邪魔者(じゃまもの)扱い(あつかい)し始める...'.",
      "ja": "文章の中に「しかし、文三が失職したと知るやいなや、お政は態度を豹変させ、冷酷な言葉で彼を責め立て、邪魔者扱いし始めるのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_188",
    "type": "reading",
    "category": "graded_reader",
    "passage": "そんな文三の(ぶんぞうの)前に(まえに)、かつての(かつての)同僚(どうりょう)であり親友(しんゆう)の本田昇(ほんだのぼる)が現れる(あらわれる)。昇は(のぼるは)、文三とは(ぶんぞうとは)対照的に(たいしょうてきに)、お世辞が(おせじが)上手で(じょうずで)上司に(じょうしに)取り入る(とりいる)のが得意な(とくいな)世渡り上手(よわたりじょうず)の男だった。昇は(のぼるは)文三の(ぶんぞうの)クビを(くびお)同情する(どうじょうする)ふりをしながら、お政の(おまさの)家(いえ)に頻繁に(ひんぱんに)出入り(でいり)し、その巧みな(たくみな)世渡り術で(よわたりじゅつで)お政と(おまさと)娘の(むすめの)お勢の(おせいの)心を(こころお)つかんで(つかんで)いくのだった。",
    "pronunciation": "そんな ぶんぞう の まえ に、かつて の どうりょう であり しんゆう の ほんだのぼる が あらわれる。のぼる は、ぶんぞう とは たいしょうてき に、おせじ が じょうず で じょうし に とりいる のが とくいな よわたりじょうず の おとこ だった。",
    "question": "文三とは対照的な、世渡り上手な本田昇はどのような人物で、どうやってお政たちの心をつかみましたか。",
    "answers": ["お世辞が(おせじが)上手で上司に取り入るのが得意(とくい)で、巧みな世渡り術で心をつかんだ"],
    "wrong_answers": ["『走れメロス(はしれめろす)』の(の)セリヌンティウスのように、親友のために命を人質として差し出す誠実な石工", "『友情(ゆうじょう)』の大宮のように、親友の恋を応援するために自ら進んで日本を離れパリへ留学する紳士", "『山月記(さんげつき)』の袁嵚のように、虎になった親友の詩を涙ながらに書き留めて妻子を助ける真面目な役人"],
    "english": "Before the dejected Bunzo, his former colleague and friend Noboru Honda appeared. In contrast to Bunzo, Noboru was a smooth talker and a master of social climbing, adept at currying favor with superiors. Pretending to sympathize with Bunzo's dismissal, Noboru frequently visited Omasa's house, capturing the hearts of both Omasa and her daughter, Osei, with his clever survival tactics.",
    "japanese": "文三の元同僚・本田昇は、お世辞と要領の良さで出世する俗物であり、失脚した文三を見下しながら、お政の家に入り込んでお政やお勢を籠絡していきます。",
    "explanation": {
      "en": "Noboru Honda was a flatterer who won over Omasa and Osei: '本田昇(ほんだのぼる)...お世辞が(おせじが)上手で(じょうずで)上司に(じょうしに)取り入る(とりいる)のが得意な(とくいな)世渡り上手(よわたりじょうず)...お政と(おまさと)娘の(むすめの)お勢の(おせいの)心を(こころお)つかんで(つかんで)いく...'.",
      "ja": "文章の中に「昇は、文三とは対照的に、お世辞が上手で上司に取り入るのが得意な世渡り上手の男だった。昇は...その巧みな世渡り術でお政と娘のお勢の心をつかんでいくのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_189",
    "type": "reading",
    "category": "graded_reader",
    "passage": "文三が(ぶんぞうが)愛して(あいして)いた従姉妹の(いとこの)お勢(おせい)は、新しい(あたらしい)西洋の(せいようの)思想(しそう)に憧れる(あこがれる)「モダンガール(もだんがーる)」の先駆者(せんくしゃ)だった。彼女は(かのじょは)最初は(さいしょは)文三の(ぶんぞうの)真面目さ(まじめさ)に惹かれて(ひかれて)いたが、お世辞が(おせじが)上手で(じょうずで)英語を(えいごお)話し(はなし)スマートに(すまーとに)振る舞う(ふるまう)本田昇に(ほんだのぼるに)次第に(しだいに)心惹かれて(こころひかれて)いく。自分の(じぶんの)失業と(しつぎょうと)、愛する(あいする)お勢の(おせいの)心が(こころが)昇へと(のぼるへと)移って(うつって)いくのを目の当たりに(めのあたりに)した文三(ぶんぞう)は、激しい(はげしい)嫉妬と(しっとと)無力感に(むりょくかんに)苦しむのだった。",
    "pronunciation": "ぶんぞう が あいしていた いとこ の おせい は、あたらしい せいよう の しそう に あこがれる もだんがーる の せんくしゃ だった。かのじょ は さいしょ は ぶんぞう の まじめさ に ひかれていた が...",
    "question": "文三が愛していたお勢はどのような女性で、なぜ本田昇に惹かれていきましたか。",
    "answers": ["西洋思想に(せいようしそうに)憧れる(あこがれる)女性で、お世辞が上手でスマートな本田昇に心惹かれた"],
    "wrong_answers": ["『破戒(はかい)』の(の)ように(ように)「被差別部落の出身であることに深く悩み、瀬川丑松と一緒にテキサスへ行く女性」", "『風立ちぬ(かぜたちぬ)』の(の)ように(ように)「肺結核を患い、八ヶ岳のサナトリウムの白樺林の中で微笑み続ける可憐な女性」", "『不如帰(ほととぎす)』の(の)ように(ように)「厳しい義母のせいで強制的に離婚させられ、逗子の海岸で血を吐きながら泣き崩れる女性」"],
    "english": "Osei, the cousin Bunzo loved, was a pioneer of the 'modern girl' who admired new Western ideals. Although initially attracted to Bunzo's seriousness, she was gradually drawn to Noboru Honda, who spoke English and behaved in a sophisticated manner. Facing his unemployment and watching the heart of his beloved Osei drift toward Noboru, Bunzo suffered from intense jealousy and powerlessness.",
    "japanese": "西洋かぶれの「モダンガール」であるお勢は、文三の愚直さに退屈し、英語を混ぜて知的に振る舞う本田昇に浮気心を抱き、文三を絶望させます。",
    "explanation": {
      "en": "Osei was attracted to the Westernized and smooth Noboru: '西洋の(せいようの)思想(しそう)に憧れる(あこがれる)「モダンガール(もだんがーる)」...お世辞が(おせじが)上手で(じょうずで)英語を(えいごお)話し(はなし)スマートに(すまーとに)振る舞う(ふるまう)本田昇に(ほんだのぼるに)次第に(しだいに)心惹かれて(こころひかれて)いく...'.",
      "ja": "文章の中に「文三が愛していた従姉妹のお勢は、新しい西洋の思想に憧れる『モダンガール』の先駆者だった。彼女は最初は文三の真面目さに惹かれていたが、お世辞が上手で英語を話しスマートに振る舞う本田昇に次第に心惹かれていく」とあります。"
    }
  },
  {
    "id": "gr_n2_190",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『浮雲(うきぐも)』の(の)ラストは(らすとは)、とても曖昧で(あいまいで)現実的(げんじつてき)である。本田昇は(ほんだのぼるは)他の(ほかの)女性と(じょせいと)親しく(したしく)なり、お勢は(おせいは)昇に(のぼるに)見捨てられ(みすてられ)かける。文三は(ぶんぞうは)お勢への(おせいへの)愛を(あいお)断ち切れず(たちきれず)、「彼女の(かのじょの)目が(めが)再び(ふたび)自分に(じぶんに)向く(むく)のを待つ(まつ)べきか、それとも(それとも)この家を(いえお)出て行く(でていく)べきか」と部屋の(へやの)なかで悶々と(もんもんと)悩み続ける(なやみつづける)場面で(ばめんで)唐突に(とうとつに)終わる(おわる)。この「解決しない(かいけつしない)終わり方(おわりかた)」こそが、日本の(にほんの)近代リアリズムの(きんだいりありずむの)誕生(たんじょう)を示し(しめし)、今も高い(たかい)文学的(ぶんがくてき)価値(かち)を認められている。 (みとめられている)",
    "pronunciation": "うきぐも の らすと は、とても あいまい で げんじつてき である。ほんだのぼる は ほかの じょせい と したしく なり、おせい は のぼる に みすてられかける。ぶんぞう は おせい へ の あい を たちきれず...",
    "question": "『浮雲』のラストシーンは、どのような特徴的な終わり方をしており、何を示していますか。",
    "answers": ["悶々(もんもん)と悩み続ける部屋のなかで唐突に終わる「解決しない終わり方」で、近代リアリズムの誕生を示している"],
    "wrong_answers": ["『走れメロス(はしれめろす)』の(の)ように(ように)「セリヌンティウスと強く殴り合い、王様が感動してハッピーエンドになる」終わり方", "『金閣寺(きんかくじ)』の(の)ように(ように)「金閣に火を放った後、裏山でタバコを吸いながら『生きよう』と誓う」終わり方", "『破戒(はかい)』の(の)ように(ように)「自分が被差別部落出身であることを生徒たちに告白し、テキサスへと力強く旅立つ」終わり方"],
    "english": "The ending of 'Drifting Clouds' is highly ambiguous and realistic. Noboru Honda grows close to another woman, and Osei is about to be abandoned by Noboru. Bunzo, unable to sever his love for Osei, is endlessly agonizing in his room, 'Should I wait for her gaze to turn to me again, or should I leave this house?' when the story abruptly ends. This 'unresolved ending' signifies the birth of modern Japanese realism, recognized for high literary value today.",
    "japanese": "文三はお勢を諦めきれず、家を出ることもできず、ただ薄暗い二階の部屋で悶々と決断を先送りする、徹底的にリアルで非英雄的な結末で終わります。",
    "explanation": {
      "en": "The novel ends abruptly without a resolution, marking the start of Japanese realism: '「解決しない(かいけつしない)終わり方(おわりかた)」こそが、日本の(にほんの)近代リアリズムの(きんだいりありずむの)誕生(たんじょう)を示し(しめし)...'.",
      "ja": "文章の中に「文三はお勢への愛を断ち切れず、『彼女の目が再び自分に向くのを待つべきか、それともこの家を出て行くべきか』と部屋のなかで悶々と悩み続ける場面で唐突に終わる。この『解決しない終わり方』こそが、日本の近代リアリズムの誕生を示し」とあります。"
    }
  }
];

const story39 = [
  {
    "id": "gr_n2_191",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『金色夜叉(こんじきやしゃ)』は、明治時代(めいじじだい)に尾崎紅葉(おざきこうよう)によって書かれた(かかれた)、愛(あい)と裏切り(うらぎり)、そして復讐(ふくしゅう)の悲劇を(ひげきお)描いた(えがいた)明治文学(めいじぶんがく)最大の(さいだいの)ベストセラー(べすとせらー)小説である。秀才の(しゅうさいの)学生・間貫一(はざまかんいち)と、美しい(うつくしい)鴫沢宮(しぎさわみや)（お宮(おみや)）は、将来を(しょうらいお)誓い合った(ちかいあった)恋人同士(こいびとどうし)だった。しかし、ある日(あるひ)お宮は(おみやは)、大富豪の(だいふごうの)息子が(むすこが)はめていた(はめていた)眩しい(まばゆい)「ダイヤモンドの(だいやもんどの)指輪(ゆびわ)」の魔力(まりょく)に目が眩み(めがくらみ)、貫一を(かんいちお)裏切って(うらぎって)富豪の(ふごうの)もとへ(もとへ)嫁ぐ(とつぐ)ことを決めてしまうのだった。",
    "pronunciation": "こんじきやしゃ は、めいじじだい に おざきこうよう によって かかれた、あい と うらぎり、そして ふくしゅう の ひげき を えがいた めいじぶんがく さいだい の べすとせらー しょうせつ である。しゅうさい の がくせい はざまかんいち と...",
    "question": "『金色夜叉』のヒロイン・お宮は、何に目が眩んで恋人の間貫一を裏切り、富豪のもとへ嫁ぐ決意をしましたか。",
    "answers": ["大富豪の(だいふごうの)息子がはめていた眩しい(まばゆい)「ダイヤモンドの(だいやもんどの)指輪」"],
    "wrong_answers": ["『檸檬(れもん)』の(の)ように(ように)「果物屋の寺三で売られていた一個の冷たくて美しい黄金色のレモン」", "『蜜柑(みかん)』の(の)ように(ように)「トンネルを抜けた瞬間に窓から投げられた黄金色の蜜柑の輝き」", "『たけくらべ』の(の)ように(ように)「霜の降る朝に門の中にそっと置かれていた一輪の水仙の造花の美しさ」"],
    "english": "'The Golden Demon' (Konjiki Yasha) is the biggest best-selling novel of Meiji literature written by Koyo Ozaki during the Meiji period, depicting a tragedy of love, betrayal, and revenge. Kanichi Hazama, a brilliant student, and Miya Shigisawa (Omiya), a beautiful woman, were lovers who had promised their future. However, one day Omiya's eyes were blinded by the magic of a dazzling 'diamond ring' worn by a wealthy man's son, deciding to betray Kanichi and marry the rich man.",
    "japanese": "尾崎紅葉の明治最大の大衆向けメロドラマ『金色夜叉』。相思相愛の間貫一と鴫沢宮（お宮）ですが、お宮が富豪・荒尾譲の放つダイヤモンドの輝きに魂を奪われ、貫一を裏切る場面から悲劇が始まります。",
    "explanation": {
      "en": "Omiya betrayed Kanichi for a rich man's dazzling diamond ring: '大富豪の(だいふごうの)息子が(むすこが)はめていた(はめていた)眩しい(まばゆい)「ダイヤモンドの(だいやもんどの)指輪(ゆびわ)」の魔力(まりょく)に目が眩み(めがくらみ)...'.",
      "ja": "文章の中に「しかし、ある日お宮は、大富豪の息子がはめていた眩しい『ダイヤモンドの指輪』の魔力に目が眩み、貫一を裏切って富豪のもとへ嫁ぐことを決めてしまうのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_192",
    "type": "reading",
    "category": "graded_reader",
    "passage": "お宮の(おみやの)裏切りを(うらぎりお)知った(しった)貫一は(かんいちは)、怒りと(いかりと)悲しみの(かなしみの)あまり激怒し(げきどし)、熱海の(あたみの)海岸で(かいがんで)彼女を(かのじょお)問い詰める(といつめる)。すがりついて(すがりついて)泣きながら(なきながら)謝る(あやまる)お宮を(おみやお)、貫一は(かんいちは)「お前は(おまえは)金が(かねが)欲しい(ほしい)のか！」と冷酷に(れいこくに)突き放し(つきはなし)、「来年の(らいねんの)今月今夜の(こんげつこんやの)月を(つきお)私の(わたしの)涙で(なみだで)曇らせて(くもらせて)みせる！」と叫んで(さけんで)彼女を(かのじょお)足蹴にし(あしげにし)、去っていった(さっていった)。熱海の(あたみの)海岸の(かいがんの)この場面は(ばめんは)、明治文学史上で最も(もっとも)有名な(ゆうめいな)別れの名場面(わかれのめいばめん)である。",
    "pronunciation": "おみや の うらぎり を しった かんいち は、いかり と かなしみ の あまり げきど し、あたみ の かいがん で かのじょ を といつめる。すがりついて なきながら あやまる おみや を...",
    "question": "熱海の海岸で、許しを請うお宮を足蹴にして去る貫一が放った、最も高名な捨て台詞は何ですか。",
    "answers": ["「来年(らいねん)の今月今夜の月を私の涙(なみだ)で曇らせてみせる！」"],
    "wrong_answers": ["「ああ、つらい、つらい。もう女(おんな)なんぞに生まれは(うまれは)しませんよ」", "「風立ちぬ(かぜたちぬ)、いざ生きめやも(いきめやも)、さあ生きよう！」", "「お前が(おまえが)被差別部落出身であることを、今すぐ全校生徒の前で告白して土下座しろ！」"],
    "english": "Learning of Omiya's betrayal, Kanichi, filled with rage and sorrow, confronted her on the beach of Atami. Coldly pushing away Omiya, who clung to him weeping and apologizing, Kanichi kicked her away and shouted: 'I will cloud the moon of this month and tonight next year with my tears!' and left. This scene on the beach of Atami is the most famous scene of parting in Meiji literary history.",
    "japanese": "熱海の海岸での貫一とお宮の問答。「来年の今月今夜の月を...」とお宮を蹴り飛ばして別れる場面は、大正・昭和に至るまで新派劇などで演じ続けられた国民的名場面です。",
    "explanation": {
      "en": "Kanichi kicked her on Atami beach, yelling he would cloud the moon next year with his tears: '「来年の(らいねんの)今月今夜の(こんげつこんやの)月を(つきお)私の(わたしの)涙で(なみだで)曇らせて(くもらせて)みせる！」と叫んで(さけんで)彼女を(かのじょお)足蹴にし(あしげにし)...'.",
      "ja": "文章の中に「『来年の今月今夜の月を私の涙で曇らせてみせる！』と叫んで彼女を足蹴にし、去っていった。熱海の海岸のこの場面は、明治文学史上で最も有名な別れの名場面である」とあります。"
    }
  },
  {
    "id": "gr_n2_193",
    "type": "reading",
    "category": "graded_reader",
    "passage": "お宮を(おみやお)激しく(はげしく)憎み(にくみ)、人間と(にんげんと)愛を(あいお)信じる(しんじる)ことをやめた(やめた)貫一(かんいち)は、学問を(がくもんお)捨て(すて)、「金色夜叉(こんじきやしゃ)」（金を(かねお)愛する(あいする)冷酷な(れいこくな)悪魔(あくま)）として生きる(いきる)道を選択した(せんたくした)。彼は(かれは)世間から(せけんから)最も(もっとも)嫌われる(きらわれる)冷酷非情な(れいこくひじょうな)高利貸し(こうりがし)（ヤミ金(やみきん)の(の)手先(てさき)）となり、他人を(たにんお)徹底的に(てっていてきに)追い詰めて(おいつめて)お金を(おかねお)回収する(かいしゅうする)ことで、精神の(せいしんの)復讐を(ふくしゅうお)果たすのだった。",
    "pronunciation": "おみや を はげしく にくみ、にんげん と あい を しんじる こと を やめた かんいち は、がくもん を すて、こんじきやしゃ かね を あいする れいこくな あくま として いきる みち を せんたくした。",
    "question": "愛に絶望した貫一は、学問を捨ててどのような職業を選び、「金色夜叉」となりましたか。",
    "answers": ["世間(せけん)から最も嫌われる、冷酷非情(れいこくひじょう)な「高利貸し」の職業"],
    "wrong_answers": ["『破戒(はかい)』の(の)ように(ように)「信州の小学校で、子供たちに勉強を教える真面目な小学校教師」の職業", "『生れ出づる悩み(うまれいづるなやみ)』の(の)ように(ように)「北海道の荒々しい海で、毎日命がけで網を引く貧しい漁師」の職業", "『夜明け前(よあけまえ)』の(の)ように(ように)「木曽の馬籠宿で、大名たちが宿泊する豪華な本陣問屋の主人」の職業"],
    "english": "Kanichi, hating Omiya intensely and ceasing to believe in humans and love, abandoned his studies and chose the path of living as a 'Golden Demon' (a cold demon who loves money). He became a ruthless and cold-hearted usurer (an agent for loan sharks), the most hated occupation in society, taking his mental revenge by thoroughly cornering others to collect money.",
    "japanese": "人間不信に陥った貫一は、自らも社会の悪鬼である「金色夜叉（高利貸し）」へと成り下がり、人々の血肉を吸う無慈悲な金取り立てを行う復讐鬼となります。",
    "explanation": {
      "en": "Despairing of love, Kanichi chose to become a ruthless moneylender: '「金色夜叉(こんじきやしゃ)」（金を(かねお)愛する(あいする)冷酷な(れいこくな)悪魔(あくま)）として生きる...冷酷非情な(れいこくひじょうな)高利貸し(こうりがし)...'.",
      "ja": "文章の中に「人間と愛を信じることをやめた貫一は、学問を捨て、『金色夜叉』（金を愛する冷酷な悪魔）として生きる道を選択した。彼は世間から最も嫌われる冷酷非情な高利貸し（ヤミ金の手先）となり」とあります。"
    }
  },
  {
    "id": "gr_n2_194",
    "type": "reading",
    "category": "graded_reader",
    "passage": "一方(いっぽう)、富豪の(ふごうの)もとへ(もとへ)嫁いだ(とついだ)お宮(おみや)だったが、愛の(あいの)ない結婚生活に(せいかつに)深く(ふかく)後悔(こうかい)していた。貫一を(かんいちお)深く(ふかく)傷つけて(きずつけて)裏切った(うらぎった)罪悪感から(ざいあくかんから)、彼女は(かのじょは)毎日(まいにち)涙を(なみだお)流し(ながし)て暮らし(くらし)、病気(びょうき)を患って(わずらって)やつれ果てて(やつれはてて)いく。お宮は(おみやは)何度も(なんども)貫一に(かんいちに)手紙を(てがみお)書いて(かいて)謝罪し(しゃざいし)、「もう一度(いちど)やり直したい(やりなおしたい)」と訴える(うったえる)が、復讐心に(ふくしゅうしんに)凝り固まった(こりかたまった)貫一は(かんいちは)、その手紙を(てがみお)すべて破り捨てる(やぶりすてる)のだった。",
    "pronunciation": "いっぽう、ふごう の もと へ とついだ おみや だった が、あい の ない けっこんせいかつ に ふかく こうかい していた。かんいち を ふかく きずつけて うらぎった ざいあくかん から、かのじょ は まいにち なみだ を ながして くらし...",
    "question": "富豪に嫁いだお宮はどのような結婚生活を送り、貫一への手紙はどうなりましたか。",
    "answers": ["愛のない結婚を深く後悔(こうかい)して病気がちになり、貫一への手紙はすべて破り捨てられた"],
    "wrong_answers": ["『細雪(ささめゆき)』の(の)ように(ように)「毎年お花見に行く優雅な生活を送り、お見合いは大成功した」", "『友情(ゆうじょう)』の(の)ように(ように)「大宮と一緒にパリへ行って結婚し、野島からは心から祝福された」", "『蜜柑(みかん)』の(の)ように(ように)「汽車の二等客車で弟たちへ黄金色の蜜柑を投げまくる楽しい生活を送った」"],
    "english": "Meanwhile, although Omiya had married the wealthy man, she deeply regretted her loveless marriage. Due to her guilt over deeply hurting and betraying Kanichi, she spent every day weeping, growing ill and worn out. Omiya wrote letters to Kanichi repeatedly to apologize and plead to start over, but Kanichi, frozen in his vengeful heart, tore up all her letters.",
    "japanese": "一方、金目当てで嫁いだお宮は愛のない家庭で心身を病み、自責の念から貫一に何度も詫び状を出しますが、復讐心に囚われた貫一は手紙を無視し続けます。",
    "explanation": {
      "en": "Omiya deeply regretted her loveless marriage and her letters were discarded: '愛の(あいの)ない結婚生活に(せいかつに)深く(ふかく)後悔(こうかい)...手紙を(てがみお)書いて(かいて)...貫一は(かんいちは)、その手紙を(てがみお)すべて破り捨てる(やぶりすてる)...'.",
      "ja": "文章の中に「一方、富豪のもとへ嫁いだお宮だったが、愛のない結婚生活に深く後悔していた。...お宮は何度も貫一に手紙を書いて謝罪し...貫一は、その手紙をすべて破り捨てるのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_195",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『金色夜叉(こんじきやしゃ)』は、尾崎紅葉が(おざきこうようが)執筆(しっぴつ)の途中で(とちゅうで)病死した(びょうした)ため、未完の(みかんの)まま(まま)絶筆(ぜっぴつ)となった。しかし、貫一が(かんいちが)お宮の(おみやの)真剣な(しんけんな)悔恨の(かいこんの)涙を(なみだお)知り(しり)、復讐の(ふくしゅうの)虚しさに(むなしさに)気づき(きづき)始める(はじめる)兆しを(きざしお)見せた(みせた)ところで終わる(おわる)。お金(おかね)という物質的価値と(ぶっしつてきかちと)、人間の(にんげんの)真実の(しんじつの)愛(あい)との(との)対立を(たいりつお)描いた(えがいた)、明治時代を(めいじじだいお)代表する(だいひょうする)超ヒット(ちょうひっと)国民的(こくみんてき)メロドラマの(めろどらまの)最高傑作である。",
    "pronunciation": "こんじきやしゃ は、おざきこうよう が しっぴつ の とちゅう で びょうし した ため、みかん の まま ぜっぴつ と なった。しかし、かんいち が おみや の しんけんな かいこん の なみだ を しり...",
    "question": "『金色夜叉』は最終的にどのような形で連載が終わり、何をテーマとして描いていましたか。",
    "answers": ["紅葉の病死により未完(みかん)で終わり、「お金の物質的価値と、人間の真実の愛との対立」を描いた"],
    "wrong_answers": ["『走れメロス(はしれめろす)』の(の)ように(ように)「期限までに戻った貫一を王が称え、全員で大喜びする完全な大団円」で終わった", "『破戒(はかい)』の(の)ように(ように)「貫一が自分が被差別部落出身であることを暴露してテキサスへ旅立つ劇的な独立」を描いた", "『風立ちぬ(かぜたちぬ)』の(の)ように(ように)「お宮がサナトリウムの美しい白樺林の中で微笑みながら眠る聖なる愛」を描いた"],
    "english": "'The Golden Demon' was left unfinished due to Koyo Ozaki's death from illness during its writing. However, it ends just as Kanichi learns of Omiya's sincere tears of remorse, beginning to show signs of realizing the emptiness of revenge. Depicting the conflict between the material value of money and the true love of humans, it is the peak masterpiece of Meiji's super-hit national melodrama.",
    "japanese": "尾崎紅葉の逝去により本作は未完の絶筆となりましたが、貫一がお宮の真心の悔恨を知り、悪鬼から人間へと回帰する兆候の場面で終わる、明治期最大の国民的ロングセラーです。",
    "explanation": {
      "en": "Koyo Ozaki's death left it incomplete, exploring the clash between money and love: '尾崎紅葉が(おざきこうようが)執筆(しっぴつ)の途中で(とちゅうで)病死した(びょうした)ため、未完の(みかんの)まま(まま)絶筆(ぜっぴつ)...お金(おかね)という物質的価値と(ぶっしつてきかちと)、人間の(にんげんの)真実の(しんじつの)愛(あい)との(との)対立を(たいりつお)描いた...'.",
      "ja": "文章の中に「『金色夜叉』は、尾崎紅葉が執筆の途中で病死したため、未完のまま絶筆となった。しかし...お金という物質的価値と、人間の真実の愛との対立を描いた」とあります。"
    }
  }
];

const story40 = [
  {
    "id": "gr_n2_196",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『雁(がん)』は、明治時代(めいじじだい)に森鴎外(もりおうがい)によって書かれた(かかれた)、不条理な(ふじょうりな)運命と(うんめいと)切ない(せつない)片思いの(かたおもいの)すれ違いを(すれちがいお)描いた(えがいた)日本近代文学の(にほんきんだいぶんがくの)名作(めいさく)である。美しく(うつくしく)従順な(じゅうじゅんな)女性・お玉(おたま)は、貧しい(まずしい)年老いた(としおいた)父親を(ちちおやお)養う(やしなう)ために、やむを得ず(えず)「末造(すえぞう)」という裕福な(ゆうふくな)男の(おとこの)「妾(めかけ)」（本妻(ほんさい)以外の(いがいの)愛人(あいじん)）になる道を選択した(せんたくした)のだった。",
    "pronunciation": "がん は、めいじじだい に もりおうがい によって かかれた、ふじょうりな うんめい と せつない かたおもい の すれちがい を えがいた にほんきんだいぶんがく の めいさく である。うつくしく じゅうじゅんな じょせい おたま は...",
    "question": "『雁』のヒロイン・お玉は、なぜ裕福な男の「妾」（愛人）になりましたか。",
    "answers": ["貧しい(まずしい)年老いた(としおいた)父親を(ちちおやお)養う(やしなう)ための、やむを得ない選択"],
    "wrong_answers": ["『金色夜叉(こんじきやしゃ)』の(の)ように(ように)「大富豪の息子の眩しいダイヤモンドの指輪に目が眩んで、貫一を裏切った」ため", "『細雪(ささめゆき)』の(の)ように(ように)「お見合いが何度も破談になり、東京の結婚式へ行く豪華な汽車に乗る」ため", "『たけくらべ』の(の)ように(ように)「勝ち気でお転婆な性格だから、大人の残酷な吉原遊廓のトップ遊女になる」ため"],
    "english": "'Wild Geese' (Gan) is a classic of modern Japanese literature written by Ogai Mori during the Meiji period, portraying the conflict between unreasonable fate and a sad, missed unrequited love. The beautiful and submissive woman, Otama, had no choice but to choose the path of becoming the 'concubine' (mistress besides the official wife) of a wealthy man named Suezou to support her poor, aged father.",
    "japanese": "森鴎外の写実的傑作『雁』。無垢で美しいお玉は、極貧の父親に人並みの老後を送らせるため、不本意ながら悪名高い金貸し・末造の「妾」という境遇に身を落とします。",
    "explanation": {
      "en": "Otama became a mistress to support her poor elderly father: '美しく(うつくしく)従順な(じゅうじゅんな)女性・お玉(おたま)は、貧しい(まずしい)年老いた(としおいた)父親を(ちちおやお)養う(やしなう)ために、やむを得ず(えず)...「妾(めかけ)」...'.",
      "ja": "文章の中に「美しく従順な女性・お玉は、貧しい年老いた父親を養うために、やむを得ず『末造』という裕福な男の『妾』（本妻以外の愛人）になる道を選択したのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_197",
    "type": "reading",
    "category": "graded_reader",
    "passage": "妾(めかけ)となったお玉(おたま)だったが、囲われている(かこわれている)屋敷の(やしきの)近所の人々(きんじょのひとびと)から「日陰の身(ひかげのみ)」として蔑まれ(さげすまれ)、孤独に(こどくに)暮らしていた。さらに、優しく(やさしく)紳士的(しんしてき)に見えた(みえた)末造(すえぞう)の正体(しょうたい)が、実は(じつは)世間から(せけんから)最も(もっとも)激しく(はげしく)嫌われている(きらわれている)「強欲な(ごうよくな)高利貸し(こうりがし)」であることを知り(しり)、お玉は(おたまは)自分が(じぶんが)汚い(きたない)お金で(おかねで)養われている(やしなわれている)事実に(じじつに)深く(ふかく)傷つく(きづつく)のだった。",
    "pronunciation": "めかけ と なった おたま だった が、かこわれている やしき の きんじょ の ひとびと から ひかげのみ として さげすまれ、こどく に くらしていた。さらに、やさしく しんしてき に みえた すえぞう の しょうたい が...",
    "question": "お玉は、自分を養っている末造の真の職業が何であることを知り、深く傷つきましたか。",
    "answers": ["世間から最も激しく嫌われている「強欲な高利貸し」"],
    "wrong_answers": ["『破戒(はかい)』の(の)ように(ように)「被差別部落の出身であることを隠して働く真面目な小学校教師」", "『生れ出づる悩み(うまれいづるなやみ)』の(の)ように(ように)「荒狂う北海道の海で命がけで網を引く貧しい漁師」", "『風立ちぬ(かぜたちぬ)』の(の)ように(ように)「結核に冒された婚約者の菜穂子をサナトリウムで看病する小説家」"],
    "english": "Though she became a concubine, Otama was despised by the neighbors of the house where she was kept as a 'woman of the shade,' living in loneliness. Furthermore, learning that the seemingly gentle and gentlemanly Suezou's true identity was actually a 'greedy usurer,' who was most intensely hated in society, Otama was deeply hurt by the fact that she was supported by dirty money.",
    "japanese": "囲われの身として近隣から蔑まれるお玉ですが、末造の正体が強欲な「高利貸し（高利の金貸し）」であり、自らが社会的弱者の涙金で養われていると知って苦悩します。",
    "explanation": {
      "en": "Otama discovered that Suezou was a greedy usurer: '末造(すえぞう)の正体(しょうたい)が、実は(じつは)世間から(せけんから)最も(もっとも)激しく(はげしく)嫌われている(きらわれている)「強欲な(ごうよくな)高利貸し(こうりがし)」であることを知り(しり)...'.",
      "ja": "文章の中に「優しく紳士的に見えた末造の正体が、実は世間から最も激しく嫌われている『強欲な高利貸し』であることを知り、お玉は自分が汚いお金で養われている事実に深く傷つくのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_198",
    "type": "reading",
    "category": "graded_reader",
    "passage": "お玉は(おたまは)毎日のように(まいにちのように)屋敷の(やしきの)前を通る(とおる)、東京帝国大学(とうきょうていこくだいがく)の美しく(うつくしく)知的な(ちてきな)学生・岡田(おかだ)に密かに(ひそかに)目を(めお)留める(とめる)ようになる。お玉の(おたまの)美しさに(うつくしさに)岡田(おかだ)もまた気づき(きづき)、二人は(ふたりは)言葉こそ(ことばこそ)交わさない(かわさない)ものの、視線を(しせんお)交わし合う(かわしあう)だけで(だけで)お互いに(おたがいに)淡い(あわい)恋心を(こいごころお)抱く(いだく)ようになっていった。岡田は(おかだは)お玉にとって(おたまにとって)、日陰の(ひかげの)不自由な(ふじゆうな)生活から(せいかつから)救い出してくれる(すくいだしてくれる)かもしれない「希望の光(きぼうのひかり)」だった。",
    "pronunciation": "おたま は まいにち の ように やしき の まえ を とおる、とうきょうていこくだいがく の うつくしく ちてきな がくせい おかだ に ひそかに め を とめる よう に なる。おかだ も また きづき...",
    "question": "お玉が密かに目を留め、日陰の生活から自分を救い出してくれるかもしれない希望の光と感じた人物は誰ですか。",
    "answers": ["毎日屋敷の前を通る、東京帝国大学の学生である岡田(おかだ)"],
    "wrong_answers": ["『金色夜叉(こんじきやしゃ)』の(の)ように(ように)「ダイヤモンドの指輪をはめてお宮を誘惑した大富豪の息子」", "『山月記(さんげつき)』の(の)ように(ように)「役人を辞めて詩人になったものの、狂気で虎になってしまった李徴」", "『走れメロス(はしれめろす)』の(の)ように(ように)「人間不信のために多くの人々を処刑し続けている暴君ディオニス王」"],
    "english": "Otama secretly noticed Okada, a beautiful and intellectual student of Tokyo Imperial University, who passed by her villa almost daily. Okada also noticed Otama's beauty, and though they did not exchange words, by merely exchanging glances, they came to harbor a faint romantic interest in each other. To Otama, Okada was the 'light of hope' that might rescue her from her shaded, unfree life.",
    "japanese": "不自由な境遇から解き放たれることを望むお玉は、毎日散歩で通りかかる東大生の岡田を密かに慕い、岡田も彼女を美しく見つめ、無言の交感が芽生えます。",
    "explanation": {
      "en": "She secretly loved a student named Okada who walked by: '東京帝国大学(とうきょうていこくだいがく)の美しく(うつくしく)知的な(ちてきな)学生・岡田(おかだ)に密かに(ひそかに)目を(めお)留める(とめる)...お互いに(おたがいに)淡い(あわい)恋心を(こいごころお)抱く(いだく)...'.",
      "ja": "文章の中に「お玉は毎日のように屋敷の前を通る、東京帝国大学の美しく知的な学生・岡田に密かに目を留めるようになる」とあります。"
    }
  },
  {
    "id": "gr_n2_199",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある日(あるひ)、岡田(おかだ)と友人が(ゆうじんが)お玉の(おたまの)屋敷の(やしきの)近くの(ちかくの)不忍池(しのばずのいけ)を歩いて(あるいて)いた際(さい)、一匹の(いっぴきの)「雁(がん)」（渡り鳥(わたりどり)）が水面を(すいめんお)泳いで(およいで)いた。岡田の(おかだの)友人が(ゆうじんが)ふざけて(ふざけて)石を(いしお)投げた(なげて)ところ、その石が(いしが)不運にも(ふうんにも)雁に(がんに)当たって(あたって)殺して(ころして)しまう。この無慈悲な(むじひな)雁の(がんの)死は(しは)、お玉が(おたまが)岡田との(おかだとの)愛を(あいお)実らせる(みのらせる)ことなく、不条理な(ふじょうりな)運命によって(によって)日陰の身の(ひかげのみの)まま(まま)殺されていく(ころされていく)彼女の(かのじょの)未来(みらい)を暗に(あんに)象徴(しょうちょう)していた。",
    "pronunciation": "あるひ、おかだ と ゆうじん が おたま の やしき の ちかく の しのばずのいけ を あるいていた さい、いっぴき の がん わたりどり が すいめん を およいでいた。おかだ の ゆうじん が ふざけて いし を なげた ところ...",
    "question": "不忍池で岡田の友人が石を投げて「雁」を殺してしまった出来事は、何を象徴していましたか。",
    "answers": ["不条理(ふじょうり)な運命によって日陰の(ひかげの)まま愛を実らせられないお玉の悲しい未来"],
    "wrong_answers": ["『檸檬(れもん)』の(の)ように(ように)「黄金色のレモン爆弾によって丸善が木っ端微塵に吹き飛ぶ痛快な未来」", "『たけくらべ』の(の)ように(ように)「お寺の息子である信如が旅立つ朝、門に一輪の水仙が差し込まれる寂しい思い出」", "『走れメロス(はしれめろす)』の(の)ように(ように)「激流を泳ぎ渡り、山賊を撃退して約束通り刑場へ到着する勝利の未来」"],
    "english": "One day, as Okada and his friend walked along Shinobazu Pond near Otama's villa, a single 'wild goose' (gan—a migratory bird) was swimming. When Okada's friend playfully threw a stone, it unfortunately struck the goose and killed it. This merciless death of the goose implicitly symbolized her future, where Otama, unable to bring her love with Okada to fruition, would be killed off under her shaded status by an absurd fate.",
    "japanese": "岡田の友人が戯れに投げた石が、池の「雁」に当たって絶命する不吉なエピソード。それは、古い封建社会という「偶然の石」に当たって死んでいくお玉の運命のメタファーです。",
    "explanation": {
      "en": "The death of the wild goose symbolized Otama's sad future under her blocked status: 'この無慈悲な(むじひな)雁の(がんの)死は(しは)、お玉が(おたまが)岡田との(おかだとの)愛を(あいお)実らせる(みのらせる)ことなく...日陰の身の(ひかげのみの)まま...彼女の(かのじょの)未来(みらい)を暗に(あんに)象徴(しょうちょう)...'.",
      "ja": "文章の中に「この無慈悲な雁の死は、お玉が岡田との愛を実らせることなく、不条理な運命によって日陰の身のまま殺されていく彼女の未来を暗に象徴していた」とあります。"
    }
  },
  {
    "id": "gr_n2_200",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ついにお玉は(おたまは)勇気を出して(ゆうきおだして)、末造が(すえぞうが)不在の(ふざいの)夜に(よるに)岡田を(おかだお)屋敷に(やしきに)招き(まねき)、愛を(あいお)打ち明けよう(うちあけよう)とする。しかし、不運にも(ふうんにも)岡田(おかだ)はまさにその翌日に(よくじつに)ヨーロッパへ(よーろっぱへ)と留学(りゅうがく)する日程が(にっていが)決定(けってい)しており、さらに別の(べつの)出来事によって(によって)二人は(ふたりは)すれ違い(すれちがい)、話す(はなす)こともできないまま岡田は(おかだは)日本を(にほんお)去る。二人の(ふたりの)淡い(あわい)初恋は(はつこいは)永遠に(えいえんに)失われ(うしなわれ)、お玉は(おたまは)再び(ふたび)日陰の(ひかげの)人生へと(じんせいへと)引き戻される(ひきもどされる)切ない(せつない)ラスト(らすと)である。明治の(めいじの)情景(じょうけい)を美しく(うつくしく)切り取った(きりとった)超名作である。",
    "pronunciation": "ついに おたま は ゆうき を だして、すえぞう が ふざい の よる に おかだ を やしき に まねき、あい を うちあけよう と する。しかし、ふうん にも おかだ は まさに その よくじつ に よーろっぱ へ と りゅうがく する...",
    "question": "お玉が岡田に愛を告白しようとした夜、どのような冷酷なすれ違いが起きて恋が永久に失われましたか。",
    "answers": ["岡田(おかだ)が翌日にヨーロッパへ(よーろっぱへ)留学(りゅうがく)することになり、話せないまま日本を去った"],
    "wrong_answers": ["岡田(おかだ)が『金色夜叉(こんじきやしゃ)』の(の)ようにダイヤモンドに目が眩み、お宮を連れて熱海へ逃げ出した", "岡田(おかだ)が『山月記(さんげつき)』の(の)ように突然巨大な虎に変身し、月に吠えながら不忍池に飛び込んだ", "岡田(おかだ)が『破戒(はかい)』の(の)ように自分が被差別部落出身であることを暴露し、お玉を残してテキサスへ旅立った"],
    "english": "Finally, Otama plucked up her courage, intending to invite Okada to the villa on a night Suezou was absent to confess her love. However, unfortunately, Okada was scheduled to study in Europe the very next day, and due to another event, the two missed each other, and Okada left Japan without them even speaking. Their faint first love was lost forever, and Otama was pulled back into her shaded life. A tragic masterpiece beautifully capturing Meiji landscapes.",
    "japanese": "お玉が勇気を出して岡田を招き入れようとした夜、岡田は突然欧州留学が決まり、すれ違いのまま洋上へと旅立ち、お玉の淡い希望は永久に閉ざされる余情的な幕切れです。",
    "explanation": {
      "en": "Okada had to depart for Europe the next day, parting them forever: '岡田(おかだ)はまさにその翌日に(よくじつに)ヨーロッパへ(よーろっぱへ)と留学(りゅうがく)する日程が(にっていが)決定(けってい)しており...話す(はなす)こともできないまま岡田は(おかだは)日本を(にほんお)去る...'.",
      "ja": "文章の中に「しかし、不運にも岡田はまさにその翌日にヨーロッパへと留学する日程が決定しており、さらに別の出来事によって二人はすれ違い、話すこともできないまま岡田は日本を去る」とあります。"
    }
  }
];

cache.n2['36'] = story36;
cache.n2['37'] = story37;
cache.n2['38'] = story38;
cache.n2['39'] = story39;
cache.n2['40'] = story40;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log('Successfully appended stories 36 to 40 for N2 to cache!');
