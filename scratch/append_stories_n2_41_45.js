import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story41 = [
  {
    "id": "gr_n2_201",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『歌行燈(うたあんどん)』は、明治時代(めいじじだい)に泉鏡花(いずみきょうか)によって書かれた(かかれた)、伝統芸能の(でんとうげいのうの)「謡曲(ようきょく)」の(の)美(び)と芸の(げいの)執念を(しゅうねんお)描いた(えがいた)日本近代文学の(にほんきんだいぶんがくの)名作(めいさく)である。能楽の(のうがくの)名門の(めいもんの)跡取りである(あととりである)恩地喜多八(おんじきたはち)は、あまりにも(あまりにも)芸に(げいに)対して(たいして)プライドが(ぷらいどが)高く(たかく)、ある日(あるひ)、他人の(たにんの)下手な(へたな)謡を(うたいお)厳しく(きびしく)批判して(ひはんして)しまった。",
    "pronunciation": "うたあんどん は、めいじじだい に いずみきょうか によって かかれた、でんとうげいのう の ようきょく の び と げい の しゅうねん を えがいた にほんきんだいぶんがく の めいさく である。のうがく の めいもん の あととり である おんじきたはち は...",
    "question": "『歌行燈』の主人公である恩地喜多八は、どのような性格で、何をしてしまいましたか。",
    "answers": ["芸(げい)へのプライドが極めて高く、他人の下手な謡(うたい)を厳しく批判してしまった"],
    "wrong_answers": ["『金色夜叉(こんじきやしゃ)』の(の)ように(ように)「ダイヤモンドの指輪に目が眩み、恋人を裏切って富豪の息子と結婚してしまった」", "『破戒(はかい)』の(の)ように(ように)「小学校の生徒たちの前で、自分が被差別部落出身であることを涙ながらに暴露した」", "『風立ちぬ(かぜたちぬ)』の(の)ように(ように)「結核を患った婚約者と共に、八ヶ岳のサナトリウムへ行って看病した」"],
    "english": "'Song of the Lantern' (Uta Andon) is a classic of modern Japanese literature written by Kyoka Izumi in the Meiji period, depicting the beauty of traditional 'yokyoku' (Noh chanting) and obsession with art. Kitahachi Onji, the heir of an elite Noh family, was extremely proud of his art and, one day, severely criticized another person's poor chanting.",
    "japanese": "泉鏡花の芸道小説の傑作『歌行燈』。能楽の家元の子・喜多八が、傲慢さから他流の謡を侮辱したことで義父に勘当され、旅芸人として放浪する中での芸の再生と恋を描きます。",
    "explanation": {
      "en": "Kitahachi was highly proud and criticized someone else's Noh chanting: '恩地喜多八(おんじきたはち)は...プライドが(ぷらいどが)高く(たかく)...他人の(たにんの)下手な(へたな)謡を(うたいお)厳しく(きびしく)批判(ひはん)...'.",
      "ja": "文章の中に「恩地喜多八は、あまりにも芸に対してプライドが高く、ある日、他人の下手な謡を厳しく批判してしまった」とあります。"
    }
  },
  {
    "id": "gr_n2_202",
    "type": "reading",
    "category": "graded_reader",
    "passage": "その批判(ひはん)が喜多八の(きたはちの)義父(ぎふ)であり芸の(げいの)師匠である(ししょうである)恩地源三郎の(おんじげんざぶろうの)怒りを(いかりお)買い(かい)、喜多八は(きたはちは)家門から(かもんから)勘当(かんどう)（絶縁(ぜつえん)）されてしまう。すべてを失い(うしない)旅芸人として(たびげいにんとして)各地を(かくちお)放浪する(ほうろうする)ことになった喜多八(きたはち)。ある夜(あるよ)、桑名の(くわなの)古びた(ふるびた)宿屋で(やどやで)、「歌行燈(うたあんどん)」（美しい(うつくしい)行燈の(あんどんの)光(ひかり)の下(した)で謡を(うたいお)歌うこと(うたうこと)）の(の)神秘的な(しんぴてきな)美しさの(うつくしさの)なかに身を(みを)置く(おく)のだった。",
    "pronunciation": "その ひはん が きたはち の ぎふ であり げい の ししょう である おんじげんざぶろう の いかり を かい、きたはち は かもん から かんどう されてしまう。すべて を うしない たびげいにん として かくち を ほうろう することになった きたはち。",
    "question": "他人の謡を批判した結果、喜多八は義父からどうされ、どのような生活を送ることになりましたか。",
    "answers": ["義父(ぎふ)から勘当（絶縁）され、旅芸人(たびげいにん)として各地を放浪する生活"],
    "wrong_answers": ["『山月記(さんげつき)』の(の)ように(ように)「人間から虎に変身させられ、中国の深い山奥で羊を飼って暮らす生活」", "『生れ出づる悩み(うまれいづるなやみ)』の(の)ように(ように)「北海道の荒々しい海で、毎日命がけで網を引いて家族を支える生活」", "『不如帰(ほととぎす)』の(の)ように(ように)「結核にかかったお宮と強制的に離婚させられ、逗子の別荘に監禁される生活」"],
    "english": "That criticism provoked the anger of Kitahachi's adoptive father and art master, Genzaburo Onji, leading to Kitahachi being disowned (severed) from the family. Having lost everything, Kitahachi wandered various regions as a traveling performer. One night, at an old inn in Kuwana, he found himself amidst the mysterious beauty of 'Uta Andon' (chanting under the beautiful light of a paper lantern).",
    "japanese": "義父の激怒により勘当された喜多八は、三味線弾きとなって落ちぶれ、伊勢桑名の宿で情緒溢れる行燈の明かりの下、芸の本質を見つめ直します。",
    "explanation": {
      "en": "Kitahachi was disowned and wandered as a traveling performer: '恩地源三郎の(おんじげんざぶろうの)怒りを(いかりお)買い(かい)、喜多八は(きたはちは)家門から(かもんから)勘当(かんどう)...旅芸人として(たびげいにんとして)各地を(かくちお)放浪(ほうろう)...'.",
      "ja": "文章の中に「恩地源三郎の怒りを買い、喜多八は家門から勘当（絶縁）されてしまう。すべてを失い旅芸人として各地を放浪することになった喜多八」とあります。"
    }
  },
  {
    "id": "gr_n2_203",
    "type": "reading",
    "category": "graded_reader",
    "passage": "その宿屋で(やどやで)喜多八は(きたはちは)、かつて義父の(ぎふの)厳しい(きびしい)芸の(げいの)無理解によって(むりかいによって)心中(しんじゅう)を試み(こころみ)、盲目と(もうもくと)なってしまった旅芸人の(たびげいにんの)美しき(うつくしき)娘(むすめ)・お袖(おそで)に出会う(であう)。お袖は(おそでは)、悲惨な(ひさんな)運命の(うんめいの)なかで親を(おやお)亡くし(なくし)、今は(いまは)一人で(ひとりで)三味線を(しゃみせんお)弾き(ひき)ながら放浪(ほうろう)していた。彼女の(かのじょの)哀しい(かなしい)身の上と(みのうえと)美しい(うつくしい)姿に(すがたに)、喜多八の(きたはちの)心は(こころは)激しく(はげしく)揺さぶられる(ゆさぶられる)のだった。",
    "pronunciation": "その やどや で きたはち は、かつて ぎふ の きびしい げい の むりかい によって しんじゅう を こころみ、もうもく と なってしまった たびげいにん の うつくしき むすめ おそで に であう。",
    "question": "喜多八が宿屋で出会った、盲目の旅芸人の娘・お袖はどのような過酷な過去を背負っていましたか。",
    "answers": ["義父の芸の無理解(むりかい)により心中を試みて盲目(もうもく)になり、親を亡くした過去"],
    "wrong_answers": ["『不如帰(ほととぎす)』の(の)ように(ように)「夫の武男が日清戦争へ行っている間に、冷酷な義母のせいで強制的に離婚された過去」", "『破戒(はかい)』の(の)ように(ように)「被差別部落の出身であることを小学校の教室で生徒たちに暴露して免職された過去」", "『細雪(ささめゆき)』の(の)ように(ように)「四姉妹の三女として、何度も上品なお見合いを繰り返したもののすべて破談になった過去」"],
    "english": "At that inn, Kitahachi encountered Osode, a beautiful daughter of a traveling performer who had attempted double suicide due to his adoptive father's severe misunderstanding of art and became blind. Having lost her parents in her tragic fate, Osode was now wandering alone, playing the shamisen. Kitahachi's heart was violently shaken by her sad background and beautiful figure.",
    "japanese": "宿で出会ったお袖は、かつて喜多八の義父の冷酷な仕打ちにより恋人と無理心中を図って失明し、親とも死別した孤独な三味線弾きの娘でした。",
    "explanation": {
      "en": "Osode became blind after a double suicide attempt caused by Genzaburo: '義父の(ぎふの)...芸の(げいの)無理解によって(むりかいによって)心中(しんじゅう)を試み(こころみ)、盲目と(もうもくと)なってしまった...お袖(おそで)に出会う(であう)...'.",
      "ja": "文章の中に「喜多八は、かつて義父の厳しい芸の無理解によって心中を試み、盲目となってしまった旅芸人の美しき娘・お袖に出会う。お袖は、悲惨な運命のなかで親を亡くし」とあります。"
    }
  },
  {
    "id": "gr_n2_204",
    "type": "reading",
    "category": "graded_reader",
    "passage": "お袖の(おそでの)なかに(なかに)「真実の(しんじつの)美しい(うつくしい)芸の(げいの)魂(たましい)」を見出した(みいだした)喜多八(きたはち)は、彼女に(かのじょに)対して(たいして)自分の(じぶんの)能楽の(のうがくの)技術を(ぎじゅつお)すべて教え(おしえ)込み(こみ)、彼女の(かのじょの)三味線と(しゃみせんと)自分の(じぶんの)謡(うたい)を(を)見事に(みごとに)調和(ちょうわ)させようと(させようと)熱心に(ねっしんに)稽古(けいこ)を重ねる(かさねる)。行燈の(あんどんの)微かな(かすかな)光の(ひかりの)なか、お袖が(おそでが)奏でる(かなでる)哀しくも(かなしくも)力強い(ちからづよい)三味線の(しゃみせんの)響き(ひびき)と、喜多八の(きたはちの)魂の(たましいの)謡(うたい)が(が)一つに(ひとつに)融け合う(とけあう)場面(ばめん)は、芸道(げいどう)の(の)極致(きょくち)を描く名シーンである(めいしーんである)。",
    "pronunciation": "おそで の なか に しんじつ の うつくしい げい の たましい を みいだした きたはち は、かのじょ に たいして じぶん の のうがく の ぎじゅつ を すべて おしえこみ...",
    "question": "喜多八とお袖は、行燈の光のなかでどのような稽古を重ね、美しい芸を調和させましたか。",
    "answers": ["お袖(おそで)の哀しく力強い三味線と、喜多八(きたはち)の魂の謡(うたい)を一つに融け合わせる稽古"],
    "wrong_answers": ["『走れメロス(はしれめろす)』の(の)ように(ように)「激流を泳ぎ渡り、山賊を撃退しながら約束の刑場へ走り込む訓練」", "『檸檬(れもん)』の(の)ように(ように)「丸善の画集の城の上に黄金色のレモンを置き、それが時限爆弾になるのを想像する訓練」", "『高野聖(こうやひじり)』の(の)ように(ように)「飛騨の山奥の女女主人の宿で、夜通し経を唱えて動物に変えられるのを防ぐ訓練」"],
    "english": "Finding a 'true, beautiful soul of art' in Osode, Kitahachi trained her intensely, teaching her all of his Noh techniques to beautifully harmonize her shamisen and his chanting. Under the faint light of the paper lantern, the scene where the sad yet powerful resonance of Osode's shamisen and Kitahachi's soulful chanting melted together is a famous scene portraying the pinnacle of the artistic path.",
    "japanese": "喜多八はお袖の芸の天分を見抜き、彼女の三味線に合わせて自身の魂の謡を響かせ、芸道の極致において心と技を一つに響かせ合います。",
    "explanation": {
      "en": "Their training fused Osode's shamisen and Kitahachi's chanting: 'お袖が(おそでが)奏でる(かなでる)哀しくも(かなしくも)力強い(ちからづよい)三味線の(しゃみせんの)響き(ひびき)と、喜多八の(きたはちの)魂の(たましいの)謡(うたい)が(が)一つに(ひとつに)融け合う(とけあう)場面(ばめん)...'.",
      "ja": "文章の中に「行燈の微かな光のなか、お袖が奏でる哀しくも力強い三味線の響きと、喜多八の魂の謡が一つに融け合う場面は、芸道の極致を描く名シーンである」とあります。"
    }
  },
  {
    "id": "gr_n2_205",
    "type": "reading",
    "category": "graded_reader",
    "passage": "喜多八と(きたはちと)お袖の(おそでの)完璧な(かんぺきな)芸の(げいの)調和を(ちょうわお)耳にした(みにした)義父・源三郎は(げんざぶろうは)、ついに喜多八の(きたはちの)芸の(げいの)成長(せいちょう)と魂の(たましいの)成熟を(せいじゅくお)認め(みとめ)、かつてお袖の(おそでの)親を(おやお)追い詰めた(おいつめた)自分の(じぶんの)冷酷さを(れいこくさを)深く(ふかく)後悔(こうかい)して謝罪する(しゃざいする)。喜多八は(きたはちは)勘当を(かんどうお)解かれ(とかれ)、お袖と(おそでと)共に(ともに)美しい(うつくしい)伝統芸能の(でんとうげいのうの)光の(ひかりの)なかで、新たな(あらたな)芸の(げいの)道へと(みちへと)歩み出す(あゆみだす)のだった。鏡花(きょうか)独特の(どくとくの)流麗な(りゅうれいな)美文(びぶん)で綴られた(つづられた)傑作である。",
    "pronunciation": "きたはち と おそで の かんぺきな げい の ちょうわ を みにした ぎふ げんざぶろう は、ついに きたはち の げい の せいちょう と たましい の せいじゅく を みとめ...",
    "question": "『歌行燈』の結末において、二人の芸を聴いた義父・源三郎はどうし、喜多八はどうなりましたか。",
    "answers": ["義父(ぎふ)は喜多八の芸を認めて過去を謝罪(しゃざい)し、喜多八は勘当(かんどう)を解かれてお袖と共に歩み出した"],
    "wrong_answers": ["『不如帰(ほととぎす)』の(の)ように(ように)「義父はお袖を強制的に離婚させて逗子の海岸へ追放し、喜多八はお墓の前で泣き崩れた」", "『破戒(はかい)』の(の)ように(ように)「義父は喜多八が被差別部落の出身であることを暴露し、喜多八はお袖と共にテキサスへ旅立った」", "『山月記(さんげつき)』の(の)ように(ように)「義父は怒りのあまり巨大な虎に変身して月に向かって咆哮し、喜多八とお袖を食べてしまった」"],
    "english": "Hearing the perfect artistic harmony of Kitahachi and Osode, the adoptive father Genzaburo finally recognized Kitahachi's artistic growth and maturity of soul, deeply regretting and apologizing for his past coldness that had driven Osode's parents to despair. Kitahachi's disownment was lifted, and together with Osode, he stepped forward onto a new path of art within the light of beautiful traditional performance. A masterpiece written in Kyoka's uniquely elegant style.",
    "japanese": "二人の神がかった合奏を聴いた義父・源三郎は、己の過去の傲慢さを悔いて喜多八の勘当を解き、喜多八とお袖の芸の未来が開ける感動的結末です。",
    "explanation": {
      "en": "The father forgave Kitahachi and apologized, and Kitahachi's disownment was lifted: '源三郎は...喜多八の(きたはちの)芸の(げいの)成長(せいちょう)...認め(みとめ)...謝罪する(しゃざいする)。喜多八は(きたはちは)勘当を(かんどうお)解かれ(とかれ)、お袖と(おそでと)共に(ともに)...歩み出す(あゆみだす)...'.",
      "ja": "文章の中に「喜多八とお袖の完璧な芸の調和を耳にした義父・源三郎は、ついに喜多八の芸の成長と魂の成熟を認め、かつてお袖の親を追い詰めた自分の冷酷さを深く後悔して謝罪する。喜多八は勘当を解かれ、お袖と共に...新たな芸の道へと歩み出すのだった」とあります。"
    }
  }
];

const story42 = [
  {
    "id": "gr_n2_206",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『城の崎にて(きのさきにて)』は、大正時代(たいしょうじだい)に志賀直哉(しがなおや)によって書かれた(かかれた)、生(せい)と死(し)の境界(きょうかい)を見つめる(みつめる)「心境小説(しんきょうしょうせつ)」の最高峰(さいこうほう)の名作である。主人公の(しゅじんこうの)「私(わたし)」は、山手線の(やまのてせんの)電車に(でんしゃに)撥ねられて(はねられて)大怪我を(おおけがお)負い(おい)、九死に一生を得た(きゅうしにいっしょうをえた)後(のち)、怪我の(けがの)養生(ようじょう)（体を休めて治すこと）のために兵庫県の(ひょうごけんの)城崎温泉(きのさきおんせん)へと一人で(ひとりで)出かける(でかける)のだった。",
    "pronunciation": "きのさきにて は、たいしょうじだい に しがなおや によって かかれた、せい と し の きょうかい を みつめる しんきょうしょうせつ の さいこうほう の めい作 である。しゅじんこう の わたし は...",
    "question": "『城の崎にて』の主人公の「私」は、どのような事故に遭って大怪我をし、養生のためにどこを訪れましたか。",
    "answers": ["山手線(やまのてせん)の電車に撥ねられる事故に遭い、兵庫県の「城崎温泉(きのさきおんせん)」を訪れた"],
    "wrong_answers": ["『不如帰(ほととぎす)』の(の)ように(ように)「日清戦争の戦地で軍艦の砲撃に遭い、神奈川県の逗子海岸を訪れた」", "『風立ちぬ(かぜたちぬ)』の(の)ように(ように)「結核を患い、八ヶ岳の高原にあるサナトリウムを訪れた」", "『破戒(はかい)』の(の)ように(ように)「政敵の卑劣な策略により猪子蓮太郎が暗殺され、アメリカのテキサスを訪れた」"],
    "english": "'At Kinosaki' (Kinosaki ni te) is a masterpiece of the 'Shinkyo Shosetsu' (state-of-mind novel) written by Naoya Shiga in the Taisho period, reflecting on the boundary between life and death. The protagonist, 'I,' was hit by a Yamanote Line train and severely injured, narrowly escaping death, and then went alone to Kinosaki Onsen in Hyogo Prefecture to recuperate (rest and heal the body).",
    "japanese": "志賀直哉が自身の体験に基づき執筆した心境小説の最高峰『城の崎にて』。電車事故で瀕死の重傷を負った主人公が、城崎温泉で静養する中で動物たちの死を目撃し、生死の本質に迫ります。",
    "explanation": {
      "en": "The narrator was hit by a train and went to Kinosaki Onsen to heal: '山手線の(やまのてせんの)電車に(でんしゃに)撥ねられて(はねられて)大怪我を(おおけがお)負い(おい)...兵庫県の(ひょうごけんの)城崎温泉(きのさきおんせん)へと...'.",
      "ja": "文章の中に「主人公の『私』は、山手線の電車に撥ねられて大怪我を負い、九死に一生を得た後、怪我の養生（体を休めて治すこと）のために兵庫県の城崎温泉へと一人で出かけるのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_207",
    "type": "reading",
    "category": "graded_reader",
    "passage": "温泉街(おんせんがい)で静かに(しずかに)過ごす(すごす)「私(わたし)」は、ある日の(あるひの)朝(あさ)、宿の(やどの)屋根に(やねに)止まった(とまった)一匹の(いっぴきの)「蜂(はち)」が死んでいる(しんでいる)のを見つける(みつける)。他の(ほかの)蜂たちが(はちたちが)忙しく(いそがしく)飛び回って(とびまわって)生きている(いきている)なか、その死んだ(しんだ)蜂(はち)だけは(だけは)冷たく(つめたく)動かない(うごかない)。夕方(ゆうがた)に見ると(みると)、死んだ(しんだ)蜂(はち)は(は)屋根から(やねから)地面に(じめんに)落ちて(おちて)いた。「私(わたし)」はその静かな(しずかな)死(し)を見つめながら、「死ぬ(しぬ)ということは(ということは)あのように(あのように)静かな(しずかな)もので、少しも(すこしも)騒がしくない(さわがしくない)のだ」と奇妙な(きみょうな)親しみ(したしみ)を感じる(かんじる)のだった。",
    "pronunciation": "おんせんがい で しずかに すごす わたし は、あるひ の あさ、やど の やね に とまった いっぴき の はち が しんでいる のを みつける。おおく の はちたちが いそがしく とびまわっている なか...",
    "question": "宿の屋根で死んでいた一匹の蜂を見つめた「私」は、死についてどのような感覚を抱きましたか。",
    "answers": ["「死はとても静かなもので、少しも騒がしくない」という奇妙な親しみ"],
    "wrong_answers": ["『走れメロス(はしれめろす)』の(の)ように(ように)「死ぬのが恐ろしくなり、何としても約束を守って生き延びねばならないという激しい恐怖」", "『山月記(さんげつき)』の(の)ように(ように)「人間から虎に変身して完全に人間の意識が消え去っていくことへの恐ろしい焦り」", "『金色夜叉(こんじきやしゃ)』の(の)ように(ように)「来年の今月今夜の月を涙で曇らせて見せるという激しい復讐への執念」"],
    "english": "Spending time quietly in the hot spring town, 'I' discovered one morning a single 'bee' that had died, resting on the inn's roof. While other bees flew around busily living, that dead bee alone was cold and motionless. Looking in the evening, the dead bee had fallen from the roof to the ground. Staring at this quiet death, 'I' felt a strange familiarity: 'Dying is something quiet like that, not noisy at all.'",
    "japanese": "静養中のお玉が見出したのは、屋根の上で死んでいた一匹の蜂でした。活発に動く他の蜂たちと対比され、死骸となった蜂の圧倒的な静寂に、語り手は静かな安息を見出します。",
    "explanation": {
      "en": "He felt that death was quiet and peaceful, rather than terrifying: '死んだ(しんだ)蜂(はち)を見つめながら、「死ぬ(しぬ)ということは(ということは)あのように(あのように)静かな(しずかな)もので、少しも(すこしも)騒がしくない(さわがしくない)のだ」と奇妙な(きみょうな)親しみ(したしみ)...'.",
      "ja": "文章の中に「『私』はその静かな死を見つめながら、『死ぬということはあのように静かなもので、少しも騒がしくないのだ』と奇妙な親しみを感じるのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_208",
    "type": "reading",
    "category": "graded_reader",
    "passage": "別の日(べつのひ)、「私(わたし)」は小川の(おがわの)ほとりで(ほとりで)多くの(おおくの)人々が(ひとびとが)大騒ぎ(おおさわぎ)しているのを見る(みる)。人々は(ひとびとは)、水の中に(みずのなかに)落ちた(おちた)一匹の(いっぴきの)「鼠(ねずみ)」を虐めて(いじめて)殺そうと(ころそうと)していた。首に(くびに)魚の(さかなの)骨が(ほねが)刺さった(ささった)その鼠は(ねずみは)、水面を(すいめんお)必死に(ひっしに)泳ぎ(およぎ)回り(まわり)、川岸に(かわぎしに)這い上がろうと(はいあがろうと)もがいていた(もがいていた)が、最後は(さいごは)石を(いしお)投げつけられて(なげつけられて)死んで(しんで)しまう。「私(わたし)」はその必死に(ひっしに)生にしがみつく(せいにしがみつく)鼠の(ねずみの)姿に(すがたに)、かつて電車事故の(でんしゃじこの)瞬間に(しゅんかんに)必死に(ひっしに)生きようと(いきようと)もがいた(もがいた)自分自身を(じぶんじしんお)重ね合わせて(かさねあわせて)強く(つよく)胸を(むねお)痛める(いためる)のだった。",
    "pronunciation": "べつのひ、わたし は おがわ の ほとり で おおく の ひとびと が おおさわぎ している のを みる。ひとびとは、みず の なかに おちた いっぴき の ねずみ を いじめて ころそうと していた。",
    "question": "人々によって川に落とされ、虐殺された鼠の必死にもがく姿を見て、「私」は自分自身のどのような経験を重ねましたか。",
    "answers": ["電車事故(でんしゃじこ)の瞬間に、自分が必死に生きようともがいた経験"],
    "wrong_answers": ["『生れ出づる悩み(うまれいづるなやみ)』の(の)ように(ように)「北海道の厳しい海で、網を引くために毎日命がけで荒波と戦った経験」", "『破戒(はかい)』の(の)ように(ように)「被差別部落の出身であることが生徒たちにバレないように、毎日嘘をついて過ごした経験」", "『走れメロス(はしれめろす)』の(の)ように(ように)「激流を泳ぎ渡り、山賊を必死に撃退して約束の刑場へ走り続けた経験」"],
    "english": "On another day, 'I' saw a crowd making a big fuss by the stream. The people were tormenting and trying to kill a single 'rat' that had fallen into the water. The rat, with a fishbone stuck in its neck, swam desperately and struggled to climb up the riverbank, but was finally struck by a thrown stone and died. Staring at the rat clinging desperately to life, 'I' overlapped my own experience of struggling desperately to live during the train accident, deeply pained.",
    "japanese": "川で首に串を刺されたドブネズミが、人々から石を投げられ、必死にもがいて溺死する様を目撃した「私」は、死に物狂いで生へ執着する醜さと、事故当時の己のあがきを重ねます。",
    "explanation": {
      "en": "The rat's struggle reminded him of his own panic during the train accident: '必死に(ひっしに)生にしがみつく(せいにしがみつく)鼠の(ねずみの)姿に(すがたに)、かつて電車事故の(でんしゃじこの)瞬間に(しゅんかんに)必死に(ひっしに)生きようと(いきようと)もがいた(もがいた)自分自身を(じぶんじしんお)重ね合わせて...'.",
      "ja": "文章の中に「『私』はその必死に生にしがみつく鼠の姿に、かつて電車事故の瞬間に必死に生きようともがいた自分自身を重ね合わせて強く胸を痛めるのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_209",
    "type": "reading",
    "category": "graded_reader",
    "passage": "さらにある夕方(ゆうがた)、「私(わたし)」は道端の(みちばたの)川の(かわの)石の上に(いしのうえに)止まっている(とまっている)一匹の(いっぴきの)「イモリ(いもり)」を見つける。彼は(かれは)他意はなく(たいはなく)、「あのイモリ(いもり)を(を)ちょっと驚かせて(おどろかせて)水の中に(みずのなかに)落として(おとして)やろう」と思い(おもい)、近くの(ちかくの)小さな(ちいさな)石を(いしお)投げて(なげて)みた。しかし、その石は(いしは)不運にも(ふうんにも)イモリの(いもりの)頭に(あたまに)直接(ちょくせつ)当たって(あたって)しまう。イモリは(いもりは)一瞬の(いっしゅんの)うちに(うちに)死んで(しんで)動かなくなった(うごかなくなった)。まったく予想外の(よそうがいの)突然の(とつぜんの)「イモリ(いもり)の(の)死(し)」に、「私(わたし)」は激しい(はげしい)不気味さと(ぶきみさと)憐れみを(あわれみお)覚える(おぼえる)のだった。",
    "pronunciation": "さらに ある ゆうがた、わたし は みちばた の かわ の いし の うえ に とまっている いっぴき の いもり を みつける。かれ は たい は なく、あの いもり を ちょっと おどろかせて みず の なかに おとしてやろう と おもい...",
    "question": "「私」が冗談半分で小さな石を投げた結果、イモリの運命はどうなりましたか。",
    "answers": ["石が(いしが)不運にも(ふうんにも)イモリの頭に直接当たり、一瞬(いっしゅん)のうちに死んでしまった"],
    "wrong_answers": ["『檸檬(れもん)』の(の)ように(ように)「石がレモン爆弾に変化し、大爆発してイモリは丸善の画集の城の上に吹き飛んだ」", "『たけくらべ』の(の)ように(ように)「石を美登利が助けて投げ返してくれ、二人は言葉も交わさずに仲良くお寺の修行へ行った」", "『走れメロス(はしれめろす)』の(の)ように(ように)「石を避けてイモリは川を氾濫させて泳ぎ渡り、期限までにシラクスの刑場へ滑り込んだ」"],
    "english": "Furthermore, one evening, 'I' discovered a single 'newt' resting on a stone in a roadside stream. With no malice, thinking 'I will startle that newt and drop it into the water,' 'I' threw a small stone near it. However, the stone unfortunately struck the newt's head directly. The newt died in an instant and stopped moving. At this completely unexpected, sudden 'death of the newt,' 'I' was struck by a fierce creepiness and pity.",
    "japanese": "さらに「私」が小石を投げて脅かそうとした際、偶然石が頭部に直撃し、静かに即死したイモリ。この偶然による突然の死に、彼は生命の脆さを痛感します。",
    "explanation": {
      "en": "The thrown stone accidentally hit the newt, instantly killing it: '投げて(なげて)みた。しかし、その石は(いしは)不運にも(ふうんにも)イモリの(いもりの)頭に(あたまに)直接(ちょくせつ)当たって(あたって)しまう。イモリは(いもりは)一瞬の(いっしゅんの)うちに(うちに)死んで(しんで)...'.",
      "ja": "文章の中に「近くの小さな石を投げてみた。しかし、その石は不運にもイモリの頭に直接当たってしまう。イモリは一瞬のうちに死んで動かなくなった」とあります。"
    }
  },
  {
    "id": "gr_n2_210",
    "type": "reading",
    "category": "graded_reader",
    "passage": "死んだ(しんだ)蜂(はち)、殺された(ころされた)鼠(ねずみ)、そして偶然(ぐうぜん)殺して(ころして)しまったイモリ(いもり)。これら三つの(みっつの)「小動物の(しょうどうぶつの)死(し)」を見つめる(みつめる)ことで、「私(わたし)」は生きている(いきている)自分と(じぶんと)、死んでしまった(しんでしまった)彼らとの(かれらとの)差(さ)は、実は(じつは)ほんの(ほんの)少しの(すこしの)「偶然(ぐうぜん)」でしかなく、生(せい)と死(し)は紙一重で(かみひとえで)あると深く(ふかく)悟る(さとる)のだった。自分は(じぶんは)ただ偶然に(ぐうぜんに)生き残って(いきのこって)いるだけなのだという、謙虚で(けんきょで)静かな(しずかな)諦め(あきらめ)のような心境(しんきょう)に達した(たっした)「私(わたし)」は、養生を(りょうようお)終えて(おえて)東京へ(とうきょうへ)と帰る(かえる)のだった。日本文学の(にほんぶんがくの)奇跡的な(きせきてきな)心境小説の名作である。",
    "pronunciation": "しんだ はち、ころされた ねずみ、そして ぐうぜん ころしてしまった いもり。これら みっつ の しょうどうぶつ の し を みつめる こと で、わたし は いきている じぶん と...",
    "question": "三つの動物の死を見つめることで、「私」が最終的に悟った生と死の本質は何ですか。",
    "answers": ["生きている自分と死んだ彼らの差(さ)は「偶然」であり、生と死は紙一重(かみひとえ)であるということ"],
    "wrong_answers": ["『金色夜叉(こんじきやしゃ)』の(の)ように(ように)「人間にとって最も重要なのはお金であり、高利貸しとして他人を追い詰めて生きるべきだ」ということ", "『不如帰(ほととぎす)』の(の)ように(ように)「家制度の圧迫に屈して『女には生まれまい』と叫びながら他界するのが聖なる愛である」ということ", "『破戒(はかい)』の(の)ように(ように)「どんなことがあっても出自を隠し通し、最後に暴露してテキサスへ逃亡するのが本当の人生である」ということ"],
    "english": "The dead bee, the killed rat, and the newt accidentally killed. By staring at these three 'deaths of small animals,' 'I' deeply realized that the difference between the living self and the dead animals was actually only a tiny 'accident,' and that life and death are separated by a hair's breadth. Reaching a state of mind of humble, quiet resignation—that he was merely surviving by pure chance—'I' finished the recuperation and returned to Tokyo. A miraculous masterpiece of state-of-mind fiction in Japanese literature.",
    "japanese": "生と死の境界は絶対的なものではなく、偶然によって選別されているに過ぎないという虚無と諦観。生かされていることへの厳粛な受容に至る心境で、静養を切り上げ帰途につきます。",
    "explanation": {
      "en": "The author realized that life and death are separated by chance and separated only by a paper-thin margin: '生きている(いきている)自分と(じぶんと)、死んでしまった(しんでしまった)彼らとの(かれらとの)差(さ)は、実は(じつは)ほんの(ほんの)少しの(すこしの)「偶然(ぐうぜん)」でしかなく、生(せい)と死(し)は紙一重(かみひとえ)であると深く(ふかく)悟る(さとる)...'.",
      "ja": "文章の中に「これら三つの『小動物の死』を見つめることで、『私』は生きている自分と、死んでしまった彼らとの差は、実はほんの少しの『偶然』でしかなく、生と死は紙一重であると深く悟るのだった」とあります。"
    }
  }
];

const story43 = [
  {
    "id": "gr_n2_211",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『和解(わかい)』は、大正時代(たいしょうじだい)に志賀直哉(しがなおや)によって書かれた(かかれた)、長年(ながねん)にわたる実の(じつの)父親との(ちちおやとの)深刻な(しんこくな)不和(ふわ)と葛藤(かっとう)、そしてその劇的な(げきてきな)解決(かいけつ)を描いた(えがいた)極めて(きわめて)感動的な(かんどうてきな)名作(めいさく)である。主人公の(しゅじんこうの)「私(わたし)」は、文学(ぶんがく)の道に進む(すすむ)ことや(ことや)、自分の(じぶんの)結婚(けっこん)などを巡って(めぐって)、実父である(じっぷである)直温(なおはる)と激しく(はげしく)対立(たいりつ)し、長年(ながねん)にわたり完全に(かんぜんに)絶縁(ぜつえん)（勘当）状態にあった。",
    "pronunciation": "わかい は、たいしょうじだい に しがなおや によって かかれた、ながねん に わたる じつ の ちちおや との しんこくな ふわ と かっとう、そして その げきてきな かいけつ を えがいた きわめて かんどうてきな めいさく である。",
    "question": "『和解』の主人公の「私」は、どのような理由から長年にわたり父親と完全に絶縁（勘当）していましたか。",
    "answers": ["文学(ぶんがく)の道に進む(すすむ)ことや、自分の結婚(けっこん)を巡って(めぐって)激しく対立したため"],
    "wrong_answers": ["『金色夜叉(こんじきやしゃ)』の(の)ように(ように)「高利貸しの仕事でお宮を足蹴にし、お宮の手紙をすべて破り捨てたため」", "『破戒(はかい)』の(の)ように(ように)「被差別部落の出身であることを小学校の生徒たちの前で勝手に暴露したため」", "『生れ出づる悩み(うまれいづるなやみ)』の(の)ように(ように)「北海道の厳しい海で、漁師として毎日命がけで網を引くのを拒否したため」"],
    "english": "'Reconciliation' (Wakai) is an exceptionally moving masterpiece written by Naoya Shiga during the Taisho period, depicting his long-standing severe discord and conflict with his biological father, and its dramatic resolution. The protagonist, 'I,' clashed intensely with his father, Naoharu, over his career in literature and his own marriage, remaining completely disowned (estranged) for many years.",
    "japanese": "志賀直哉の私小説の金字塔『和解』。作家である「私」が、自らの創作活動や婚姻を否定し続ける厳格な実父・直温との十数年に及ぶ葛藤、そして和解を遂げるまでの実録小説です。",
    "explanation": {
      "en": "The narrator was estranged from his father due to disagreements over literature and marriage: '文学(ぶんがく)の道に進む(すすむ)ことや(ことや)、自分の(じぶんの)結婚(けっこん)などを巡って(めぐって)、実父である(じっぷである)直温(なおはる)と激しく(はげしく)対立(たいりつ)し...'.",
      "ja": "文章の中に「主人公の『私』は、文学の道に進むことや、自分の結婚などを巡って、実父である直温と激しく対立し、長年にわたり完全に絶縁（勘当）状態にあった」とあります。"
    }
  },
  {
    "id": "gr_n2_212",
    "type": "reading",
    "category": "graded_reader",
    "passage": "絶縁中(ぜつえんちゅう)、「私(わたし)」には最愛の(さいあいの)長女(ちょうじょ)・慧子(さとこ)が誕生(たんじょう)する。しかし、慧子(さとこ)は生まれて(うまれて)わずか二ヶ月(にかげつ)で、原因不明の(げんいんふめいの)病気のために(ために)突然(とつぜん)亡くなって(なくなって)しまうのだった。わが子の(わがこの)あまりにも(あまりにも)早すぎる(はやすぎる)悲惨な(ひさんな)死に(しに)、「私(わたし)」と妻は(つまは)激しい(はげしい)悲しみに(かなしみに)打ちひしがれ(うちひしがれ)、毎日(まいにち)泣き崩れる(なきくずれる)日々を(ひびお)送る。この辛い(つらい)「命の(いのちの)喪失(そうしつ)」が、「私(わたし)」の心のなかの(こころのなかの)頑なな(かたくなな)父親への(ちちおやへの)憎しみを(にくしみお)少しずつ(すこしずつ)変化(へんか)させていくのだった。",
    "pronunciation": "ぜつえんちゅう、わたし には さいあい の ちょうじょ さとこ が たんじょう する。しかし、さとこ は うまれて わずか にかげつ で、げんいんふめい の びょうき の ために とつぜん なくなって しまうのだった。",
    "question": "絶縁中に誕生した最愛の長女・慧子はその後どうなり、それは「私」の心にどのような変化をもたらしましたか。",
    "answers": ["生後わずか二ヶ月で急死(きゅうし)し、その悲しみが父親への頑なな憎しみを変化させていった"],
    "wrong_answers": ["『不如帰(ほととぎす)』の(の)ように(ように)「結核にかかり、義母のしげによって強制的に離婚させられて逗子へ追放された」", "『たけくらべ』の(の)ように(ように)「遊女になる準備のための髪上げを行い、勝ち気だったのに急に口数が少なくなった」", "『走れメロス(はしれめろす)』の(の)ように(ように)「無事に結婚式を挙げて、メロスがシラクスの刑場へ走って救出してくれた」"],
    "english": "During the estrangement, his beloved eldest daughter, Satoko, was born. However, Satoko suddenly passed away at only two months of age due to an unexplained illness. Devastated by the tragically premature and miserable death of their child, 'I' and his wife spent their days collapsed in weeping. This painful 'loss of life' gradually began to transform the stubborn hatred toward his father inside his heart.",
    "japanese": "静養中に誕生した長女・慧子が乳児の内に急死するという悲劇が起きます。愛娘の死の絶望を経て、語り手は生命の尊厳を痛感し、父に対する凝り固まった敵意を弛緩させ始めます。",
    "explanation": {
      "en": "His eldest daughter's sudden death at two months softened his stubborn hatred toward his father: '慧子(さとこ)は生まれて(うまれて)わずか二ヶ月(にかげつ)で...突然(とつぜん)亡くなって(なくなって)しまう...この辛い(つらい)「命の(いのちの)喪失(そうしつ)」が...父親への(ちちおやへの)憎しみを(にくしみお)少しずつ(すこしずつ)変化(へんか)...'.",
      "ja": "文章の中に「しかし、慧子は生まれてわずか二ヶ月で、原因不明の病気のために突然亡くなってしまうのだった。...この辛い『命の喪失』が、『私』の心のなかの頑なな父親への憎しみを少しずつ変化させていくのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_213",
    "type": "reading",
    "category": "graded_reader",
    "passage": "長女の(ちょうじょの)死の後(しののち)、「私(わたし)」には再び(ふたび)新しい(あたらしい)命(いのち)である(である)次女(じじょ)が誕生(たんじょう)し、家庭に(かていに)少しずつ(すこしずつ)平穏が(へいおんが)戻る(もどる)。しかし、実父との(じっぷとの)不和が(ふわが)解決していない(かいけつしていない)事実は(じじつは)、「私(わたし)」の精神を(せいしんお)常に(つねに)圧迫し(あっぱくし)続けていた。ある日(あるひ)、「私(わたし)」は親戚たちの(しんぞくたちの)度重なる(たびかさなる)仲介(ちゅうかい)もあり、「もうこれ以上(いじょう)憎しみ(にくしみ)を続けるのは(つづけるのは)やめよう。父に(ちちに)会って(あって)直接(ちょくせつ)話を(はなしお)しよう」と強く(つよく)決意する(けついする)に達したのだった。",
    "pronunciation": "ちょうじょ の し の のち、わたし には ふたび あたらしい いのち である じじょ が たんじょう し、かていに すこしずつ へいおん が もどる。しかし、じっぷ との ふわ が かいけつ していない じじつ は...",
    "question": "次女の誕生で平穏を取り戻した「私」が、実父と直接会って話そうと決意した精神的理由は何ですか。",
    "answers": ["父親との不和が解決(かいけつ)していない事実が、常に精神(せいしん)を圧迫し続けていたから"],
    "wrong_answers": ["『山月記(さんげつき)』の(の)ように(ように)「自分が今にも虎に変身して、父親を食べてしまうかもしれないという恐怖があったから」", "『破戒(はかい)』の(の)ように(ように)「自分が被差別部落出身であることを父親から暴露され、今すぐテキサスへ行くしかなかったから」", "『檸檬(れもん)』の(の)ように(ように)「実家が丸善の画集の城のように重苦しく、一個のレモンをそこに置いて爆発させたかったから」"],
    "english": "Following the death of his eldest daughter, his second daughter was born, bringing peace back to the household little by little. However, the fact that the discord with his father remained unresolved constantly weighed on his mind. One day, partly due to the repeated mediation of relatives, 'I' reached the strong resolution: 'Let us stop this hatred. I will meet my father and speak with him directly.'",
    "japanese": "次女の無事な出産後、親族の奔走もあって、父親との長年の不通が自分の創造的・精神的エネルギーを著しく消耗させていることに気づき、直接対話を決意します。",
    "explanation": {
      "en": "The unresolved conflict with his father pressured his mind constantly: '実父との(じっぷとの)不和が(ふわが)解決していない(かいけつしていない)事実は(じじつは)、「私(わたし)」の精神を(せいしんお)常に(つねに)圧迫し(あっぱくし)続けていた...'.",
      "ja": "文章の中に「しかし、実父との不和が解決していない事実は、『私』の精神を常に圧迫し続けていた。ある日、『私』は...『もうこれ以上憎しみを続けるのはやめよう。父に会って直接話をしよう』と強く決意するに達したのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_214",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ついに「私(わたし)」は東京の(とうきょうの)実家を(じっかお)訪ね(たずね)、十数年ぶりに(じゅうすうねんぶりに)父親の(ちちおやの)直温と(なおはると)再会(さいかい)する。かつてあれほど頑なで(かたくなで)恐ろしかった(おそろしかった)父親だったが、再会した(さいかいした)彼は(かれは)すっかり年老いて(としおいて)小さく(ちいさく)なっていた。父親もまた(ちちおやもまた)、長年の(ながねんの)息子との(むすことの)不和(ふわ)を後悔(こうかい)しており、二人は(ふたりは)言葉を(ことばお)交わす(かわす)うちに(うちに)長年の(ながねんの)憎しみが(にくしみが)雪のように(ゆきのように)溶けて(とけて)いくのを実感(じっかん)するのだった。",
    "pronunciation": "ついに わたし は とうきょう の じっか を たずね、じゅうすうねんぶり に ちちおや の なおはる と さいかい する。かつて あれほど かたくな で おそろしかった ちちおや だった が、さいかい した かれ は すっかり としおいて ちいさくなっていた。",
    "question": "十数年ぶりに実家で父親と再会した「私」は、父親の様子と二人の関係にどのような変化を感じましたか。",
    "answers": ["父親は(ちちおやは)年老いて(としおいて)小さくなっており、長年の憎しみが雪(ゆき)のように溶けていくのを感じた"],
    "wrong_answers": ["『金色夜叉(こんじきやしゃ)』の(の)ように(ように)「父親はお宮のダイヤモンドの指輪をはめて喜多八を激しく足蹴にし、お互いに憎しみが増大した」", "『不如帰(ほととぎす)』の(の)ように(ように)「父親は義母のしげと一緒に浪子の強制離婚手続きを済ませ、さらに激しい口論になった」", "『走れメロス(はしれめろす)』の(の)ように(ように)「父親は人間不信の暴君になっており、私を身代わりにしてセリヌンティウスを殺そうとした」"],
    "english": "Finally, 'I' visited the family home in Tokyo, reuniting with his father Naoharu for the first time in over a decade. Although he had once been so stubborn and terrifying, the father reunited was now completely aged and shrunken. The father also regretted the long-standing discord, and as they exchanged words, they felt their years of hatred melting away like snow.",
    "japanese": "再会した父は以前の威圧感を失って白髪交じりの老人となっており、二人は短い言葉を重ねる中で、氷解するように和解の安堵を得ます。",
    "explanation": {
      "en": "His father had aged, and as they talked, their long-held hatred melted like snow: '再会した(さいかいした)彼は(かれは)すっかり年老いて(としおいて)小さく(ちいさく)なっていた...長年の(ながねんの)憎しみが(にくしみが)雪のように(ゆきのように)溶けて(とけて)いくのを実感(じっかん)...'.",
      "ja": "文章の中に「かつてあれほど頑なで恐ろしかった父親だったが、再会した彼はすっかり年老いて小さくなっていた。...二人は言葉を交わすうちに長年の憎しみが雪のように溶けていくのを実感するのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_215",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『和解(わかい)』の(の)結末は(けつまは)、父親と(ちちおやと)「私(わたし)」の(の)家族(かぞく)全員が(ぜんいんが)集まり(あつまり)、穏やかに(おだやかに)食事を(しょくじお)する極めて(きわめて)幸福で(こうふくで)静かな(しずかな)場面で(ばめんで)終わる。志賀直哉の(しがなおやの)実生活の(じつせいかつの)出来事を(できごとお)ありのままに(ありのままに)記述した(きじゅつした)本作は(ほんさくは)、日本私小説(にほんししょうせつ)の最高傑作として(さいこうけっさくとして)名高い(なだかい)。冷徹な(れいてくな)観察眼と(かんさつがんと)、魂の(たましいの)救済を(きゅうさいお)描いた(えがいた)この作品は(さくひんは)、家族の(かぞくの)絆を(きずなお)問いかける(といかける)不朽の名作として(ふきゅうのめいさくとして)今も読み継がれている。 (よみつがれている)",
    "pronunciation": "わかい の けつまつ は、ちちおや と わたし の かぞく ぜんいん が あつまり、おだやかに しょくじ を する きわめて こうふく で しずかな ばめんで おわる。",
    "question": "『和解』の結末はどのような場面で締めくくられ、この作品は日本文学史上どう評価されていますか。",
    "answers": ["家族全員で穏やかに食事を(しょくじお)する幸福な場面で終わり、日本「私小説」の最高傑作と評価されている"],
    "wrong_answers": ["『破戒(はかい)』の(の)ように「瀬川丑松がテキサスへ旅立った後、父親が座敷牢で孤独に狂死する悲惨な場面」で終わり、社会告発小説と評価されている", "『風立ちぬ(かぜたちぬ)』の(の)ように「サナトリウムの白樺林の中で、節子が息を引き取って私が永遠に一人で小説を書く場面」で終わり、純愛小説と評価されている", "『山月記(さんげつき)』の(の)ように「李徴の虎が月に咆哮し、袁嵚がそれを見て涙を流しながら長安へ帰る場面」で終わり、中国歴史小説と評価されている"],
    "english": "The conclusion of 'Reconciliation' ends with a highly happy and quiet scene where the father and 'I's entire family gather to dine peacefully. Portraying Naoya Shiga's real-life events exactly as they happened, this work is renowned as the peak masterpiece of Japanese 'I-novels' (Shi-shosetsu). Portraying cold observation and the salvation of the soul, it remains read today as an immortal masterpiece questioning family ties.",
    "japanese": "一族全員が揃い、かつての確執が嘘のように和やかな夕食会を共にする大団円。完璧な筆力で自己の家庭の真実を告白した、私小説の至高の成功作です。",
    "explanation": {
      "en": "The novel ends happily with a peaceful family dinner, celebrated as the best of Japanese Shi-shosetsu: '父親と(ちちおやと)「私(わたし)」の(の)家族(かぞく)全員が(ぜんいんが)集まり(あつまり)、穏やかに(おだやかに)食事を(しょくじお)する極めて(きわめて)幸福で(こうふくで)静かな(しずかな)場面で(ばめんで)終わる。日本の(にほんの)私小説の(ししょうせつの)最高傑作(さいこうけっさく)...'.",
      "ja": "文章の中に「『和解』の結末は、父親と『私』の家族全員が集まり、穏やかに食事をする極めて幸福で静かな場面で終わる。志賀直哉の実生活の出来事をありのままに記述した本作は、日本私小説の最高傑作として名高い」とあります。"
    }
  }
];

const story44 = [
  {
    "id": "gr_n2_216",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『春(はる)』は、明治時代(めいじじだい)に島崎藤村(しまざきとうそん)によって書かれた(かかれた)、明治二十年代の(めいじにじゅうねんだいの)若き(わかき)文学青年たちの(ぶんがくせいねんたちの)情熱(じょうねつ)と挫折を(ざせつお)描いた(えがいた)青春小説(せいしゅんしょうせつ)の名作である。主人公の(しゅじんこうの)岸本捨吉(きしもとすてきち)（藤村自身が(とうそんじしんが)モデル(もでる)）は、伝説的な(でんせつてきな)雑誌(ざっし)『文学界(ぶんがくかい)』の(の)仲間たち(なかまたち)と共に(ともに)、新しい(あたらしい)理想的な(りそうてきな)芸術(げいじゅつ)の創造に(そうぞうに)向けて(むけて)熱い(あつい)日々を(ひびお)送って(おくって)いた。",
    "pronunciation": "はる は、めいじじだい に しまざきとうそん によって かかれた、めいじ にじゅうねんだい の わかき ぶんがく せいねんたち の じょうねつ と ざせつ を えがいた せいしゅんしょうせつ の めいさく である。",
    "question": "『春』の主人公である岸本捨吉は、どのような仲間たちと共に熱い青春の日々を送っていましたか。",
    "answers": ["雑誌「文学界(ぶんがくかい)」の仲間たちと共に、新しい理想の芸術を追い求める日々"],
    "wrong_answers": ["『機械(きかい)』の(の)ように(ように)「メッキ工場の職人の仲間たちと共に、硫酸や塩酸を使ってスプーンを磨きまくる日々」", "『浮雲(うきぐも)』の(の)ように(ように)「役所から免職された仲間たちと共に、お世辞を言って上司に取り入る世渡り術を磨く日々」", "『歌行燈(うたあんどん)』の(の)ように(ように)「能楽の名門の仲間たちと共に、お袖の三味線に合わせて夜通し謡を唱える日々」"],
    "english": "'Spring' (Haru) is a classic youth novel written by Toson Shimazaki in the Meiji period, portraying the passion and setbacks of young literary youths of the Meiji 20s. The protagonist, Sutekichi Kishimoto (modeled after Toson himself), spent hot days together with comrades of the legendary magazine 'Bungakukai' (The Literary World), seeking the creation of a new, ideal art.",
    "japanese": "島崎藤村の自伝的青春小説『春』。明治20年代に近代日本のロマン主義運動を牽引した「文学界」の若者たち（北村透谷、馬場孤蝶ら）の、理想的な夢と悲劇的な挫折を描きます。",
    "explanation": {
      "en": "Kishimoto spent his youth with collaborators of the magazine 'Bungakukai': '岸本捨吉(きしもとすてきち)...『文学界(ぶんがくかい)』の(の)仲間たち(なかまたち)と共に(ともに)、新しい(あたらしい)理想的な(りそうてきな)芸術(げいじゅつ)の創造(そうぞう)...'.",
      "ja": "文章の中に「主人公の岸本捨吉（藤村自身がモデル）は、伝説的な雑誌『文学界』の仲間たちと共に、新しい理想的な芸術の創造に向けて熱い日々を送っていた」とあります。"
    }
  },
  {
    "id": "gr_n2_217",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『文学界(ぶんがくかい)』の(の)中心(ちゅうしん)人物であり(じんぶつであり)、「私(わたし)」の(の)親友(しんゆう)である青木駿雄(あおきはやお)（天才詩人(てんさいしじん)・北村透谷が(きたむらとうこくが)モデル）は、あまりにも(あまりにも)純粋な(じゅんすいな)理想主義(りそうしゅぎ)と、激しい(はげしい)精神の(せいしんの)葛藤に(かっとうに)苦しんで(くるしんで)いた。彼は(かれは)「現実の(げんじつの)醜い(みにくい)社会(しゃかい)のなかで、どうやって純粋な(じゅんすいな)精神の(せいしんの)真実(しんじつ)を貫き(つらぬき)、芸術(げいじゅつ)を創造(そうぞう)すべきか」と毎日(まいにち)絶望的な(ぜつぼうてきな)思索を(しさくお)重ねる(かさねる)のだった。",
    "pronunciation": "ぶんがくかい の ちゅうしん じんぶつ であり、わたし の しんゆう である あおきはやお は、あまり にも じゅんすいな りそうしゅぎ と、はげしい せいしん の かっとう に くるしんでいた。",
    "question": "『文学界』の中心人物であり、天才詩人のモデルである青木駿雄は、どのような葛藤に毎日苦しんでいましたか。",
    "answers": ["「現実の(げんじつの)醜い(みにくい)社会のなかで、どうやって純粋な(じゅんすいな)精神(せいしん)と芸術を貫くべきか」という葛藤"],
    "wrong_answers": ["『和解(わかい)』の(の)ように(ように)「長女の慧子が生まれてすぐに死んでしまった悲しみを、どうやって父親に謝罪して許してもらうべきか」という葛藤", "『城の崎にて(きのさきにて)』の(の)ように(ように)「電車事故で負った大怪我の養生中に、偶然投げて殺してしまったイモリの死の不気味さにどう立ち向かうべきか」という葛藤", "『金色夜叉(こんじきやしゃ)』の(の)ように(ように)「お宮がダイヤモンドの指輪に目が眩んで自分を裏切った恨みを、どうやってヤミ金の高利貸しとして復讐すべきか」という葛藤"],
    "english": "Aoyagi Hayao (modeled after the genius poet Tokoku Kitamura), the central figure of 'Bungakukai' and 'I's close friend, suffered from an overly pure idealism and fierce spiritual conflict. He spent every day in despairing thought: 'In this ugly real society, how can I preserve the truth of a pure spirit and create art?'",
    "japanese": "グループの精神的指導者である青木（北村透谷）は、あまりにも過敏な感受性と高潔な理想のあまり、俗世の不条理との調和に破綻し、鬱状態に沈みます。",
    "explanation": {
      "en": "Aoyagi struggled with maintaining spiritual purity and art inside a flawed society: '「現実の(げんじつの)醜い(みにくい)社会(しゃかい)のなかで、どうやって純粋な(じゅんすいな)精神(せいしん)の真実(しんじつ)を貫き(つらぬき)、芸術(げいじゅつ)を創造(そうぞう)すべきか」...'.",
      "ja": "文章の中に「彼は『現実の醜い社会のなかで、どうやって純粋な精神の真実を貫き、芸術を創造すべきか』と毎日絶望的な思索を重ねるのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_218",
    "type": "reading",
    "category": "graded_reader",
    "passage": "主人公の(しゅじんこうの)岸本捨吉(きしもとすてきち)もまた、自分の(じぶんの)愛(あい)と芸術の(げいじゅつの)狭間で(はざまで)深く(ふかく)悩んでいた(なやんでいた)。彼は(かれは)教え子である(おしえごである)美しい(うつくしい)女性との(じょせいとの)許されざる(ゆるされざる)恋愛の(れんあいの)苦しみの(くるしみの)ために、すべてを投げ出して(なげだして)関西へ(かんさいへ)と逃亡(とうぼう)する。彼らの(かれらの)「青春(せいしゅん)」は、決して(けっして)楽しい(たのしい)だけの(だけの)ものではなく、常に(つねに)内面の(ないめんの)焦りと(あせりと)挫折、そして社会的な(しゃかいてきな)無理解との(むりかいとの)孤独な(こどくな)戦い(たたかい)であった。",
    "pronunciation": "しゅじんこう の きしもとすてきち も また、じぶん の あい と げいじゅつ の はざま で ふかく なやんでいた。かれ は おしえご である うつくしい じょせい との ゆるされざる れんあい の くるしみ の ために...",
    "question": "主人公の岸本捨吉は、どのような内面的な苦しみから関西へ逃亡することになりましたか。",
    "answers": ["教え子の(おしえごの)女性(じょせい)との許されざる(ゆるされざる)恋愛の(れんあいの)苦しみ"],
    "wrong_answers": ["『破戒(はかい)』の(の)ように(ように)「被差別部落の出身であることが同僚の小学校教師にバレそうになった」苦しみ", "『生れ出づる悩み(うまれいづるなやみ)』の(の)ように(ように)「北海道の漁師たちから『絵なんか金にならない道楽だ』と馬鹿にされた」苦しみ", "『蜜柑(みかん)』の(の)ように(ように)「汽車の二等客車の中が石炭の黒い煤煙でいっぱいになり、息苦しくて咳き込んだ」苦しみ"],
    "english": "The protagonist, Sutekichi Kishimoto, also suffered deeply between his love and art. Due to the pain of an unforgivable romance with his beautiful student, he abandoned everything and fled to the Kansai region. Their 'youth' was never merely fun; it was always a lonely fight against internal impatience, setbacks, and societal lack of understanding.",
    "japanese": "捨吉（藤村）もまた、自身の姪であり教え子である女性との禁断の愛に苦悶し、罪悪感からすべてを放棄して逃避行を試みるなど、傷だらけの青春を迷走します。",
    "explanation": {
      "en": "Kishimoto fled to Kansai due to an forbidden love with his student: '教え子である(おしえごである)美しい(うつくしい)女性との(じょせいとの)許されざる(ゆるされざる)恋愛(れんあい)の苦しみの(くるしみの)ために...関西へ(かんさいへ)と逃亡(とうぼう)...'.",
      "ja": "文章の中に「彼は教え子である美しい女性との許されざる恋愛の苦しみのために、すべてを投げ出して関西へと逃亡する」とあります。"
    }
  },
  {
    "id": "gr_n2_219",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ついに耐えかねた(たえかねた)親友(しんゆう)・青木駿雄(あおきはやお)は、わずか二十五歳(にじゅうごさい)という若さで(わかさで)自ら(みずから)命を(いのちお)絶ってしまう（自殺する(じさつする)こと）。あまりにも(あまりにも)早く(はやく)悲劇的な(ひげきてきな)天才詩人の(てんさいしじんの)最期に(さいごに)、岸本(きしもと)をはじめとする(をはじめとする)『文学界(ぶんがくかい)』の(の)仲間たちは(なかまたちは)激しい(はげしい)精神的(せいしんてき)衝撃(しょうげき)を受け(うけ)、彼らの(かれらの)「美しき(うつくしき)春の(はるの)時代(じだい)」は完全に(かんぜんに)終わりを(おわりお)告げるのだった。若き(わかき)理想主義の(りそうしゅぎの)死(し)を厳粛に(げんしゅくに)描く(えがく)場面は(ばめんは)深い(ふかい)感銘を(かんめいお)与える。",
    "pronunciation": "ついに たえかねた しんゆう あおきはやお は、わずか にじゅうごさい と いう わかさ で みずから いのち を たってしまう。あまり にも はやく ひげきてきな てんさい しじん の さいご に...",
    "question": "『春』のなかで起きる最も衝撃的な事件と、それによって何が終わりを告げましたか。",
    "answers": ["親友の青木駿雄が二十五歳で自殺(じさつ)し、彼らの「美しき春の時代」が完全に終わった"],
    "wrong_answers": ["『走れメロス(はしれめろす)』の(の)ように「メロスが約束に間に合わずセリヌンティウスが死刑になり、王政復古の夢が完全に終わった」", "『金色夜叉(こんじきやしゃ)』の(の)ように「お宮が熱海の海岸で貫一を足蹴にしてダイヤモンドの指輪を盗み、貫一の学生生活が完全に終わった」", "『山月記(さんげつき)』の(の)ように「李徴が役人を辞めた後、大軍を率いる匈奴の将軍になって長安の街を焼き払って全てが終わった」"],
    "english": "Finally unable to bear it, his best friend Hayao Aoyagi cut short his own life at the young age of only twenty-five. At the tragically premature end of the genius poet, Sutekichi and other Bungakukai comrades were violently shocked, and their 'beautiful era of spring' came to an absolute end. The scene solemnly depicting the death of young idealism leaves a profound impression.",
    "japanese": "理想の崩壊に絶望した青木（透谷）は、25歳で自ら縊死を遂げます。指導者を失った仲間たちの「若きロマン主義の春」は、あまりにも早く残酷に終わりを迎えます。",
    "explanation": {
      "en": "Hayao's suicide at twenty-five marked the end of their 'spring' era: '青木駿雄(あおきはやお)は、わずか二十五歳(にじゅうごさい)...自ら(みずから)命を(いのちお)絶ってしまう...彼らの(かれらの)「美しき(うつくしき)春の(はるの)時代(じだい)」は完全に(かんぜんに)終わり(おわり)...'.",
      "ja": "文章の中に「ついに耐えかねた親友・青木駿雄は、わずか二十五歳という若さで自ら命を絶ってしまう。あまりにも早く悲劇的な天才詩人の最期に、岸本をはじめとする『文学界』の仲間たちは激しい精神的衝撃を受け、彼らの『美しき春の時代』は完全に終わりを告げるのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_220",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『春(はる)』というタイトルは(たいとるは)、単なる(たんなる)季節(きせつ)ではなく、人生の(じんせいの)なかで最も(もっとも)瑞々しく(みずみずしく)理想に(りそうに)燃える(もえる)「青春(せいしゅん)」のきらめきと(きらめきと)、それが(それが)冬の(ふゆの)嵐の(あらしの)ように(ように)一瞬で(いっしゅんで)散りゆく(ちりゆく)哀しさを(かなしさを)象徴(しょうちょう)している。島崎藤村が(しまざきとうそんが)自分の(じぶんの)若き(わかき)日々(ひび)をリアルに(りあるに)振り返り(ふりかえり)、近代(きんだい)日本の(にほんの)知識人たちの(ちしきじんたちの)魂の(たましいの)歴史を(れきしお)刻み込んだ(きざみこんだ)超名作である。",
    "pronunciation": "はる と いう たいとる は、たんなる きせつ では なく、じんせい の なか で もっとも みずみずしく りそう に もえる せいしゅん の きらめき と...",
    "question": "『春』というタイトルは、この小説のなかで何を象徴していますか。",
    "answers": ["最も理想に燃える「青春」のきらめきと、それが一瞬で散りゆく哀しさ"],
    "wrong_answers": ["『不如帰(ほととぎす)』の(の)ように「浪子が結核を治して、川島武男と川島家の本陣で幸せに暮らす未来の春」", "『たけくらべ』の(の)ように「美登利が髪上げをして、吉原遊廓のトップ遊女としてデビューする門出の春」", "『破戒(はかい)』の(の)ように「瀬川丑松がテキサスの日本人開拓地で、大金持ちになって父親の墓を再建する春」"],
    "english": "The title 'Spring' symbolizes not merely a season, but the sparkle of 'youth' when one is freshest and burning with ideals, and the sorrow of it scattering in an instant like a winter storm. It is a masterpiece where Toson Shimazaki realistically reflected on his own young days, engraving the history of the souls of modern Japanese intellectuals.",
    "japanese": "『春』とは、理想に燃えつつも脆く崩れ去った「青春」そのものであり、若者たちの挫折の傷跡を叙情的な写実主義で記録した、藤村文学を代表する自伝的大作です。",
    "explanation": {
      "en": "The title 'Spring' represents the brilliant yet short-lived period of passionate youth: '「青春(せいしゅん)」のきらめきと(きらめきと)、それが(それが)冬の(ふゆの)嵐の(あらしの)ように(ように)一瞬で(いっしゅんで)散りゆく(ちりゆく)哀しさを(かなしさを)象徴(しょうちょう)...'.",
      "ja": "文章の中に「『春』というタイトルは、単なる季節ではなく、人生のなかで最も瑞々しく理想に燃える『青春』のきらめきと、それが冬の嵐のように一瞬で散りゆく哀しさを象徴している」とあります。"
    }
  }
];

const story45 = [
  {
    "id": "gr_n2_221",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『機械(きかい)』は、昭和時代(しょうわじだい)に横光利一(よこみつりいち)によって書かれた(かかれた)、人間の(にんげんの)心理の(しんりの)限界(げんかい)と冷酷な(れいこくな)物理法則が(ぶつりほうそくが)織りなす(おりなす)悲劇を(ひげきお)描いた(えがいた)新感覚派の(しんかんかくはの)最高傑作(さいこうけっさく)である。主人公の(しゅじんこうの)「私(わたし)」は、町工場(まちこうば)のネームプレート(ねーむぷれーと)を製造する(せいぞうする)小さな(ちいさな)メッキ工場(めっきこうば)で、職人として(しょくにんとして)働き(はたらき)始めるのだった。",
    "pronunciation": "きかい は、しょうわじだい に よこみつりいち によって かかれた、にんげん の しんり の げんかい と れいこくな ぶつりほうそく が おりなす ひげき を えがいた しんかんかくは の さいこうけっさく である。",
    "question": "『機械』の主人公の「私」は、どのような場所で職人として働き始めましたか。",
    "answers": ["町工場(まちこうば)のネームプレートを製造する、小さな「メッキ工場(こうば)」"],
    "wrong_answers": ["『生れ出づる悩み(うまれいづるなやみ)』の(の)ように「北海道の荒々しい海で、毎日命がけで網を引く大きな漁船」", "『風立ちぬ(かぜたちぬ)』の(の)ように「八ヶ岳の美しい高原にある、結核患者のための清潔なサナトリウム」", "『夜明け前(よあけまえ)』の(の)ように「木曽の馬籠宿で、大名たちが宿泊する豪華で素朴な本陣問屋」"],
    "english": "'Machine' (Kikai) is the supreme masterpiece of the Neo-Sensualist school (Shin-kankakuha) written by Riichi Yokomitsu in the Showa period, depicting a tragedy woven by the limits of human psychology and cold physical laws. The protagonist, 'I,' began working as a craftsman in a small electroplating workshop manufacturing metal nameplates.",
    "japanese": "昭和初期の新感覚派作家・横光利一の傑作『機械』。劇薬を使用する狭いメッキ工場を舞台に、職人たちの間に生まれる見えない相互不信と、彼らを支配する「工場という機械」の論理を分析的文体で描きます。",
    "explanation": {
      "en": "The narrator began working at a small electroplating factory making nameplates: 'ネームプレート(ねーむぷれーと)を製造する(せいぞうする)小さな(ちいさな)メッキ工場(めっきこうば)で、職人として(しょくにんとして)働き(はたらき)始める...'.",
      "ja": "文章の中に「主人公の『私』は、町工場のネームプレートを製造する小さなメッキ工場で、職人として働き始めるのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_222",
    "type": "reading",
    "category": "graded_reader",
    "passage": "工場には(こうばには)、変わり者だが(かわりものだが)独自の(どくじの)メッキ技術を(めっきぎゅつお)持つ(もつ)主人(しゅじん)（社長(しゃちょう)）と、先発の(せんぱつの)職人である(しょくにんである)軽部(かるべ)がいた。軽部(かるべ)は、極めて(きわめて)乱暴で(らんぼうで)感情の(かんじょうの)起伏が(きふくが)激しい(はげしい)男だった。彼は(かれは)新入りの(しんいりの)「私(わたし)」を(を)強く(つよく)敵視し(てきしし)、毎日(まいにち)怒鳴り散らし(どなりちらし)て暴力を(ぼうりょくお)振るう(ふるう)が、一方で(いっぽうで)、「私(わたし)」が自分の(じぶんの)技術を(ぎじゅつお)盗まない(ぬすまない)と分かると(わかると)、奇妙な(きみょうな)連帯感を(れんたいかんお)見せるなど、予測不能の(よそくふのうの)行動をとるのだった。",
    "pronunciation": "こうば には、かわりもの だが どくじ の めっきぎじゅつ を もつ しゅじん しゃちょう と、せんぱつ の しょくにん である かるべ が いた。かるべ は、きわめて らんぼう で かんじょう の きふく が はげしい おとこ だった。",
    "question": "先発の職人である軽部はどのような性格で、新入りの「私」に対してどう接しましたか。",
    "answers": ["乱暴(らんぼう)で感情的(かんじょうてき)な男で、「私」を敵視(てきし)して暴力を振るうが、後に奇妙な連帯感を見せた"],
    "wrong_answers": ["『走れメロス(はしれめろす)』の(の)セリヌンティウスのように、最初から私を全面的に信頼し、命を人質に差し出してくれた", "『友情(ゆうじょう)』の大宮のように、常に洗練されて紳士的に接し、私の恋を応援するためにパリへ留学してくれた", "『山月記(さんげつき)』の袁嵚のように、私の詩の才能を絶賛し、私が虎に変身しないように毎日看病してくれた"],
    "english": "In the workshop, there were the owner (president), who was eccentric but possessed unique plating skills, and Karube, a senior craftsman. Karube was an extremely violent man with volatile emotions. He strongly antagonized the newcomer, 'I,' shouting and exerting violence daily, but on the other hand, once he realized 'I' would not steal his skills, he showed a strange sense of solidarity, acting unpredictably.",
    "japanese": "先輩職人の軽部は凶暴で猜疑心が強く、後輩の「私」に対して脅迫と暴力を加えつつも、どこか人間的な甘えや連帯感を抱く不安定な男でした。",
    "explanation": {
      "en": "Karube was a violent and emotional senior worker who eventually bonded slightly with the narrator: '軽部(かるべ)は、極めて(きわめて)乱暴で(らんぼうで)感情の(かんじょうの)起伏が(きふくが)激しい(はげしい)男だった。...強く(つよく)敵視し(てきしし)...奇妙な(きみょうな)連帯感を(れんたいかんお)見せる...'.",
      "ja": "文章の中に「軽部は、極めて乱暴で感情の起伏が激しい男だった。彼は新入りの『私』を強く敵視し、毎日怒鳴り散らして暴力を振るうが、一方で、『私』が自分の技術を盗まないと分かると、奇妙な連帯感を見せるなど」とあります。"
    }
  },
  {
    "id": "gr_n2_223",
    "type": "reading",
    "category": "graded_reader",
    "passage": "さらにそこへ(そこへ)、もう一人の(もうひとりの)新しい(あたらしい)職人(しょくにん)・屋敷(やしき)が入ってくる(はいってくる)。屋敷は(やしきは)、軽部とは(かるべとは)対照的に(たいしょうてきに)、極めて(きわめて)頭が(あたまが)良く(よく)合理的で(ごうりてきで)世渡り上手(よわたりじょうず)の男だった。彼は(かれは)主人の(しゅじんの)信頼を(しんらいお)勝ち得て(かちえて)工場を(こうばお)支配(しはい)しようとし、さらには(さらには)工場の(こうばの)極秘の(ごくひの)メッキ製法を(せいほうお)盗んで(ぬすんで)他の(ほかの)工場へ(こうばへ)売ろうと(うろうと)画策(かくさつ)する。これによって(によって)、工場内の(こうばないの)人間関係は(にんげんかんけいは)一気に(いっきに)疑心暗鬼の(ぎしんあんきの)泥沼へと(どろぬまへと)変化(へんか)するのだった。",
    "pronunciation": "さらに そこ へ、もう ひとり の あたらしい しょくにん やしき が はいってくる。やしき は、かるべ とは たいしょうてき に、きわめて あたま が よく ごうりてき で よわたりじょうず の おとこ だった。",
    "question": "後から入ってきた職人の屋敷はどのような人物で、それによって工場はどう変化しましたか。",
    "answers": ["合理的(ごうりてき)で要領が良く、メッキ製法(せいほう)を盗もうとしたため、工場内は疑心暗鬼の(ぎしんあんきの)泥沼になった"],
    "wrong_answers": ["『細雪(ささめゆき)』の(の)ように(ように)「非常に上品で優雅な人物で、お見合いのお祝いのために美しい花見を企画した」", "『破戒(はかい)』の(の)ように(ように)「高潔な思想家で、自分が被差別部落出身であることを公表して差別と戦い、暗殺された」", "『高野聖(こうやひじり)』の(の)ように(ように)「旅の僧侶で、夜通し経を唱えることで工場の機械が爆発するのを防いでくれた」"],
    "english": "Then, another new craftsman, Yashiki, entered. Yashiki was, in contrast to Karube, extremely smart, rational, and smooth-tongued. He attempted to win the owner's trust to dominate the factory, and plotted to steal the secret plating recipe to sell to another workshop. Due to this, the human relations inside the factory instantly devolved into a swamp of mutual distrust.",
    "japanese": "後から入った能率的な職人・屋敷は、軽部や「私」と対立し、工場の秘伝のメッキ技術を掠め取ろうと冷徹な頭脳戦を展開し、工場は疑心暗鬼に包まれます。",
    "explanation": {
      "en": "Yashiki was highly rational and plotted to steal secrets, breeding total paranoia: '屋敷は(やしきは)...極めて(きわめて)頭が(あたまが)良く(よく)合理的で(ごうりてきで)...メッキ製法を(せいほうお)盗んで(ぬすんで)...疑心暗鬼の(ぎしんあんきの)泥沼(どろぬま)...'.",
      "ja": "文章の中に「屋敷は、軽部とは対照的に、極めて頭が良く合理的で世渡り上手の男だった。彼は...極秘のメッキ製法を盗んで他の工場へ売ろうと画策する。これによって、工場内の人間関係は一気に疑心暗鬼の泥沼へと変化するのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_224",
    "type": "reading",
    "category": "graded_reader",
    "passage": "メッキ工場(めっきこうば)のなかでは、硫酸や(りゅうさんや)塩酸、そして(そして)猛毒の(もうどくの)シアン化カリウム(しあんかかりうむ)（青酸カリ(せいさんかり)）などの(などの)危険な(きけんな)化学薬品が(かがくやくひんが)日常的に(にちじょうてきに)使われて(つかわれて)いた。暗い(くらい)工場の(こうばの)なかで、飛び散る(とびちる)薬品の(やくひんの)匂い(におい)と(と)機械の(きかいの)回転する(かいてんする)音が(おとが)、職人たちの(しょくにんたちの)精神を(せいしんお)さらに狂わせて(くるわせて)いく。彼らは(かれらは)お互いに(おたがいに)相手を(あいてお)監視し(かんしし)、「誰かが(だれかが)自分を(じぶんお)毒殺(どくさつ)しようと(しようと)狙って(ねらって)いるのではないか」という恐ろしい(おそろしい)幻想に(げんそうに)支配されて(しはいされて)いくのだった。",
    "pronunciation": "めっきこうば の なか では、りゅうさん や えんさん、そして もうどく の しあんかかりうむ せいさんかり などの きけんな かがくやくひん が にちじょうてき に つかわれていた。",
    "question": "工場内で日常的に使われていた危険な薬品と、職人たちが支配されていった恐ろしい幻想は何ですか。",
    "answers": ["硫酸(りゅうさん)や猛毒の青酸カリなどの薬品で、「誰かが自分を毒殺(どくさつ)しようとしている」という幻想"],
    "wrong_answers": ["『檸檬(れもん)』の(の)レモン爆弾で、「丸善の画集の城の上にレモンを置けば丸善が木っ端微塵に吹き飛ぶ」という幻想", "『蜜柑(みかん)』の(の)蜜柑で、「汽車の客車から黄金色の蜜柑を投げれば、見送りの弟たちが大喜びする」という幻想", "『走れメロス(はしれめろす)』の(の)清水で、「岩の隙間から湧き出る冷たい水を飲めば、すべての人間不信が治る」という幻想"],
    "english": "Inside the plating factory, dangerous chemical substances such as sulfuric acid, hydrochloric acid, and the deadly potassium cyanide (cyanide) were used daily. In the dark workshop, the smell of splashing chemicals and the sound of rotating machinery further drove the craftsmen's minds mad. They monitored one another, ruled by the terrifying illusion: 'Is someone aiming to poison me?'",
    "japanese": "狭く換気の悪い作業場には青酸カリや塩酸などの劇薬が充満し、肉体的な中毒と閉塞感から、職人たちは「誰かが自分を殺そうとしている」という狂気の被害妄想に取り憑かれます。",
    "explanation": {
      "en": "Dangerous chemicals like cyanide bred mutual paranoia among workers that they would be poisoned: '硫酸や(りゅうさんや)...猛毒の(もうどくの)シアン化カリウム...「誰かが(だれかが)自分を(じぶんお)毒殺(どくさつ)しようと(しようと)狙って(ねらって)いるのではないか」という恐ろしい(おそろしい)幻想(げんそう)...'.",
      "ja": "文章の中に「メッキ工場のなかでは、硫酸や塩酸、そして猛毒のシアン化カリウム（青酸カリ）などの危険な化学薬品が日常的に使われていた。...『誰かが自分を毒殺しようと狙っているのではないか』という恐ろしい幻想に支配されていくのだった」とあります。"
    }
  },
  {
    "id": "gr_n2_225",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある夜(あるよ)、ついに悲劇が(ひげきが)起こる(おこる)。極度に(きょくどに)泥酔した(でいすいした)軽部(かるべ)と屋敷が(やしきが)工場で(こうばで)作業を(さぎょうお)していた際(さい)、誰の(だれの)手によってか(てによってか)青酸カリが(せいさんかりが)コップの(こっぷの)酒の中に(さけのなかに)混入(こんにゅう)し、屋敷(やしき)はそれを(それを)飲んで(のんで)突然死んで(しんで)しまう。「私(わたし)」は「軽部が(かるべが)わざと(わざと)殺した(ころした)のか、屋敷(やしき)が自分で(じぶんで)誤って(あやまって)飲んだ(のんだ)のか、あるいは(あるいは)自分が(じぶんが)無意識の(むいしきの)うちに(うちに)混入(こんにゅう)したのか」と自問(じもん)する。人間を(にんげんお)「機械(きかい)」のように(ように)動かす(うごかす)工場の(こうばの)論理(ろんり)のなかで、誰もが(だれもが)有罪であり(ゆうざいであり)誰もが(だれもが)無罪である(むざいである)という、圧倒的な(あっとうてきな)不条理で(ふじょうりで)冷徹な(れいてくな)結末(けつまつ)は、近代(きんだい)心理小説(しんりしょうせつ)の最高峰(さいこうほう)として高く(たかく)評価されている(ひょうかされている)。",
    "pronunciation": "あるよ、ついに ひげき が おこる。きょくど に でいすい した かるべ と やしき が こうば で さぎょう を していた さい、だれのてによってか せいさんかり が こっぷ の さけ の なかに こんにゅう し...",
    "question": "『機械』の衝撃的な結末において、屋敷はなぜ死に、「私」はどのような冷徹な結論に達しましたか。",
    "answers": ["酒の中に青酸カリが混入(こんにゅう)して屋敷が急死し、「誰もが有罪(ゆうざい)で誰もが無罪(むざい)」という不条理に達した"],
    "wrong_answers": ["『不如帰(ほととぎす)』の(の)ように「屋敷が結核で血を吐いて死に、お墓の前で全員が涙を流して『女には生まれまい』と叫び合う」結論に達した", "『山月記(さんげつき)』の(の)ように「屋敷が巨大な虎に変身して月に向かって咆哮し、軽部と私を食べて闇の中へ消えていった」結論に達した", "『破戒(はかい)』の(の)ように「屋敷が自分が被差別部落出身であることを生徒たちの前で暴露し、私と一緒にテキサスへ旅立った」結論に達した"],
    "english": "One night, tragedy finally strikes. While the heavily intoxicated Karube and Yashiki are working, potassium cyanide is somehow mixed into a cup of sake by someone's hand, and Yashiki drinks it and dies suddenly. 'I' asks myself: 'Did Karube kill him on purpose, did Yashiki drink it by mistake, or did I unconsciously slip it in?' In the factory logic that moves humans like 'machines,' the cold, absurd conclusion that everyone is guilty yet everyone is innocent is highly acclaimed as the peak of modern psychological fiction.",
    "japanese": "深夜、泥酔した軽部と屋敷の争いの最中、酒に青酸カリが混入し屋敷が急死します。「私」は、軽部の殺意か、屋敷の過失か、あるいは「私」が無意識に殺したのかを確定できず、全ては工場の「機械的力学」の偶然に支配されていたという戦慄の不条理で終わります。",
    "explanation": {
      "en": "Yashiki died of cyanide poisoning, leaving the narrator unable to determine if it was murder, suicide, or an accident, concluding everyone is both guilty and innocent: '青酸カリが(せいさんかりが)...酒の中に(さけのなかに)混入(こんにゅう)し、屋敷(やしき)は...突然死んで(しんで)...誰もが(だれもが)有罪であり(ゆうざいであり)誰もが(だれもが)無罪である(むざいである)...'.",
      "ja": "文章の中に「酒の中に青酸カリが混入し、屋敷はそれを飲んで突然死んでしまう。私の手によってか...誰もが有罪であり誰もが無罪であるという、圧倒的な不条理で冷徹な結末」とあります。"
    }
  }
];

cache.n2['41'] = story41;
cache.n2['42'] = story42;
cache.n2['43'] = story43;
cache.n2['44'] = story44;
cache.n2['45'] = story45;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log('Successfully appended stories 41 to 45 for N2 to cache!');
