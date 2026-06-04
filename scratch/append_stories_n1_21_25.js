import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story21 = [
  {
    "id": "gr_n1_101",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『蟹工船(かにこうせん)』は、昭和初期(しょうわしょき)に小林多喜二(こばやしたきじ)によって書かれた(かかれた)、日本プロレタリア文学(にほんぷろれたりあぶんがく)の最高峰(さいこうほう)に位置する(いちする)不朽の(ふきゅうの)名作(めいさく)である。カムチャツカ半島の(はんとうの)極寒の(ごっかんの)海へと(うみへと)出航した(しゅっこうした)カニの缶詰加工船(かんづめかこうせん)「博光丸(はっこうまる)」は、航海法(こうかいほう)や工場法(こうじょうほう)の適用を(てきようお)受けない(うけない)無法地帯の(むほうちたいの)巨大な(きょだいな)「監獄(かんごく)」であり、労働者たちは(ろうどうしゃたちは)暗く(くらく)不衛生な(ふえいせいな)糞壺(くそつぼ)と呼ばれる(よばれる)船底で(せんていで)過酷な(かこくな)労働に(ろうどうに)耐えていた(たえていた)。",
    "pronunciation": "かにこうせん は、しょうわしょき に こばやしたきじ によって かかれた、にほん ぷろれたりあ ぶんがく の さいこうほう に いちする ふきゅう の めいさく である。かむちゃつかはんとう の ごっかん の うみ へと...",
    "question": "『蟹工船』の舞台である博光丸は、どのような法律上の理由から「無法地帯の監獄」となっていましたか。",
    "answers": ["航海法や工場法の適用を受けない船であったため"],
    "wrong_answers": ["『羅生門(らしょうもん)』の(の)ように「死体から髪を引き抜く老婆が船長を務めていたため」", "『阿部一族(あべいちぞく)』の(の)ように「殉死を禁止された家臣たちが反乱を起こして乗っ取っていたため」", "『黒蜥蜴(くろとかげ)』の(の)ように「エジプトの星と呼ばれる巨大な宝石を隠すアジトになっていたため」"],
    "english": "'The Crab Cannery Ship' (Kani Kosen) is an immortal masterpiece of Japanese proletarian literature written by Takiji Kobayashi in the early Showa period. The Hakuko Maru, a crab cannery ship that set sail for the freezing seas of the Kamchatka Peninsula, was a huge 'prison' in a lawless zone exempt from the application of navigation and factory laws, where laborers endured harsh work in a dark, unhygienic ship bottom called 'kusotsubo' (shithole).",
    "japanese": "小林多喜二の最高傑作『蟹工船』。カムチャツカの極寒の海で蟹を捕り、缶詰を製造する船「博光丸」は、労働法の適用外であることを盾に、恐るべき搾取が行われる監獄船でした。",
    "explanation": {
      "en": "The passage explains that the ship was a lawless prison because it did not fall under the navigation or factory laws: '航海法(こうかいほう)や工場法(こうじょうほう)の適用を(てきようお)受けない(うけない)無法地帯(むほうちたい)...'.",
      "ja": "文章の中に「航海法や工場法の適用を受けない無法地帯の巨大な『監獄』であり」とあります。"
    }
  },
  {
    "id": "gr_n1_102",
    "type": "reading",
    "category": "graded_reader",
    "passage": "博光丸(はっこうまる)の実権を(じっけんお)握る(にぎる)冷酷な(れいこくな)監督(かんとく)・浅川(あさかわ)は、「帝国(ていこく)の国策(こくさく)のため、命を(いのちお)惜しまず(おしまず)蟹を(かにお)獲れ(とれ)」と労働者たちを(ろうどうしゃたちお)鞭(むち)や暴力で(ぼうりょくで)容赦なく(ようしゃなく)支配した(しはいした)。病気で(びょうきで)倒れた(たおれた)少年工(しょうねんこう)や、極限の(きょくげんの)疲労で(ひろうで)動けない(うごけない)者に対しても(ものにたいしても)、浅川は(あさかわは)「怠け者(なまけもの)め！」と罵倒して(ばとうして)殴りつけ(なぐりつけ)、人間を(にんげんお)ただの使い捨ての(つかいすての)歯車として(はぐるまとして)徹底的に(てっていてきに)搾取(さくしゅ)し続けた(つづけた)のだった。",
    "pronunciation": "はっこうまる の じっけん を にぎる れいこくな かんとく あさかわ は、ていこく の こくさく の ため、いのち を おしまず かに を とれ と ろうどうしゃたち を むち や ぼうりょく で...",
    "question": "博光丸を実質的に支配する監督の浅川は、病気や疲労で倒れた労働者たちに対してどのような非人間的態度をとりましたか。",
    "answers": ["怠け者と罵倒して暴力を振るい、使い捨ての歯車として徹底的に搾取した"],
    "wrong_answers": ["『坊っちゃん(ぼっちゃん)』の(の)「赤シャツ」のように「おとなしくマドンナの話をしながら、遠くの温泉地の病院へ手配してあげた」", "『舞姫(まいひめ)』の(の)「太田豊太郎」のように「エリスの精神病を治すためにベルリンの温かい医師を自費で雇った」", "『曾根崎心中(そねざきしんじゅう)』の(の)「徳兵衛」のように「愛するお初のために借用書を偽造した九平次を涙ながらに許した」"],
    "english": "Asakawa, the ruthless supervisor who held the real power of Hakuko Maru, controlled the laborers mercilessly with whips and violence, shouting 'Catch crabs without sparing your lives for the national policy!' Even toward sick young boys or those unable to move due to extreme exhaustion, Asakawa cursed them as lazy and beat them, thoroughly exploiting humans as mere disposable gears.",
    "japanese": "非情な監督・浅川は、国策を大義名分にして過酷な超時間労働を強要し、動けなくなった者を鞭打ち、暴力によって人間を極限まで使い潰そうとします。",
    "explanation": {
      "en": "Asakawa treated laborers as disposable gears, beating and exploiting them: '浅川は(あさかわは)「怠け者(なまけもの)め！」と罵倒して(ばとうして)殴りつけ(なぐりつけ)...使い捨ての(つかいすての)歯車(はぐるま)として徹底的に(てっていてきに)搾取(さくしゅ)...'.",
      "ja": "文章の中に「病気で倒れた少年工や、極限の疲労で動けない者に対しても、浅川は『怠け者め！』と罵倒して殴りつけ、人間をただの使い捨ての歯車として徹底的に搾取し続けた」とあります。"
    }
  },
  {
    "id": "gr_n1_103",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある吹雪の(ふぶきの)日(ひ)、博光丸の(はっこうまるの)近くを(ちかくお)航行していた(こうこうしていた)別の(べつの)川崎船(かわさきぶね)（小型漁船(こがたぎょせん)）が遭難し(そうなんし)、労働者たちの(ろうどうしゃたちの)救助要請の(きゅうじょようせいの)叫び声が(さけびごえが)響いた(ひびいた)。しかし浅川は(あさかわは)、「救助に(きゅうじょに)時間を(じかんお)費やす(ついやす)くらいなら、一個でも(いっこでも)多くの(おおくの)蟹缶を(かにかんお)作った(つくった)ほうが儲かる(もうかる)」と言い放ち(いいはなち)、救助を(きゅうじょお)冷酷に(れいこくに)見送った(みおくった)。この命を(いのちお)軽視する(けいしする)無慈悲な(むじひな)事件(じけん)をきっかけに、労働者たちの(ろうどうしゃたちの)怒りは(いかりは)沸点に(ふってんに)達し(たっし)、連帯の(れんたいの)絆が(きずなが)急速に(きゅうそくに)固まっていく(かたまっていく)のだった。",
    "pronunciation": "ある ふぶき の ひ、はっこうまる の ちかく を こうこう していた べつ の かわさきぶね が そうなん し、ろうどうしゃたち の きゅうじょようせい の さけびごえ が ひびいた。",
    "question": "別の船が遭難した際、監督の浅川が救助を拒否したあまりにも冷酷な理由は何ですか。",
    "answers": ["人間の救助よりも、蟹の缶詰を一個でも多く作るほうが儲かるため"],
    "wrong_answers": ["『走れメロス(はしれめろす)』の(の)ように「メロスが日没までに到着しないと、セリヌンティウスが身代わりとして処刑されてしまうから」", "『外科室(げかしつ)』の(の)ように「高峰医師が麻酔なしのメスを胸部に突き刺して手術を開始してしまったから」", "『夜叉ヶ池(やしゃがいけ)』の(の)ように「一日三度の鐘を鳴らすのを忘れたため、池の底から大洪水が溢れ出したから」"],
    "english": "One blizzardy day, another Kawasaki boat (a small fishing vessel) sailing near Hakuko Maru met with disaster, and the cries of laborers requesting rescue echoed. However, Asakawa declared, 'Rather than spending time on rescue, it is more profitable to make even one more can of crab,' and coldly refused to help. Triggered by this ruthless incident that disregarded human life, the laborers' anger reached a boiling point, and the bonds of solidarity rapidly hardened.",
    "japanese": "遭難した仲間を見捨てるという浅川の極限の冷酷さに直面し、それまで絶望し従っていた労働者たちの心に「人間としての尊厳」を取り戻す怒りの炎が灯ります。",
    "explanation": {
      "en": "Asakawa claimed canned crab was more profitable than saving human lives: '「救助に(きゅうじょに)時間を(じかんお)費やす(ついやす)くらいなら、一個でも(いっこでも)多くの(おおくの)蟹缶を(かにかんお)作った(つくった)ほうが儲かる(もうかる)」と言い放ち...'.",
      "ja": "文章の中に「浅川は、『救助に時間を費やすくらいなら、一個でも多くの蟹缶を作ったほうが儲かる』と言い放ち、救助を冷酷に見送った」とあります。"
    }
  },
  {
    "id": "gr_n1_104",
    "type": "reading",
    "category": "graded_reader",
    "passage": "「俺たちは(おれたちは)人間だ(にんげんだ)！ 奴隷では(どれいでは)ない！」と、一人の(ひとりの)労働者の(ろうどうしゃの)呼びかけ(よびかけ)に応じた(おうじた)全員が(ぜんいんが)立ち上がり(たちあがり)、ついに(ついに)博光丸(はっこうまる)で前代未聞の(ぜんだいみもんの)大規模な(だいきぼな)ストライキ（争議(そうぎ)）が結成された(けっせいされた)。労働者たちは(ろうどうしゃたちは)一致団結して(いっちだんけつして)作業を(さぎょうお)放棄し(ほうきし)、「浅川の(あさかわの)暴力(ぼうりょく)停止(ていし)」「労働時間の(ろうどうじかんの)短縮(たんしゅく)」「食料の(しょくりょうの)改善(かいぜん)」を要求して(ようきゅうして)激しく(はげしく)抵抗した(ていこうした)。これに焦った(あせった)浅川は(あさかわは)無力化(むりょくか)し、ついに労働者の(ろうどうしゃの)力で(ちからで)支配を(しはいお)打破した(だはした)かに見えた(みえた)。",
    "pronunciation": "おれたち は にんげん だ どれい では ない と、ひとり の ろうどうしゃ の よびかけ に おうじた ぜんいん が たちあがり、ついに はっこうまる で...",
    "question": "労働者たちが一致団結してストライキ（争議）を起こした際、彼らが監督に求めた主な要求は何でしたか。",
    "answers": ["暴力の停止、労働時間の短縮、および食料の改善要求"],
    "wrong_answers": ["『金色夜叉(こんじきやしゃ)』の(の)ように「お宮が履いているダイヤモンドの指輪と、高利貸しの株分けを要求すること」", "『羅生門(らしょうもん)』の(の)ように「死体から衣服を剥ぎ取って、羅生門の雨をしのぐための新しい住処を要求すること」", "『山月記(さんげつき)』の(の)ように「自分の詩が教科書に採用されることと、虎の姿から人間に戻る薬を要求すること」"],
    "english": "'We are humans! Not slaves!' In response to one laborer's call, everyone stood up, and unprecedented large-scale strike was organized on Hakuko Maru. Unifying as one, the laborers abandoned their duties, fiercely resisting and demanding 'an end to Asakawa's violence,' 'reduction of working hours,' and 'improvement of food.' Panicked, Asakawa was rendered powerless, and it seemed the laborers had broken his dominance with their own power.",
    "japanese": "「私たちは人間だ、スパイダー（搾取者）ではない」と団結した労働者たちは、ついにストライキを敢行。暴力の停止や待遇改善を要求し、無力化した浅川を圧倒します。",
    "explanation": {
      "en": "Laborers stopped working and demanded better conditions and an end to abuse: '一致団結して(いっちだんけつして)作業を(さぎょうお)放棄(ほうき)し、「浅川の(あさかわの)暴力(ぼうりょく)停止(ていし)」「労働時間の(ろうどうじかんの)短縮(たんしゅく)」「食料の(しょくりょうの)改善(かいぜん)」を要求...'.",
      "ja": "文章の中に「労働者たちは一致団結して作業を放棄し、『浅川の暴力停止』『労働時間の短縮』『食料の改善』を要求して激しく抵抗した」とあります。"
    }
  },
  {
    "id": "gr_n1_105",
    "type": "reading",
    "category": "graded_reader",
    "passage": "しかし、浅川の(あさかわの)要請によって(ようせいによって)介入した(かいにゅうした)帝国海軍の(ていこくかいぐんの)駆逐艦(くちくかん)から(から)兵士たちが(へいしたちが)乗り込んできて(のりこんできて)、ストライキの(すとらいきの)指導者たちを(しどうしゃたちお)非情にも(ひじょうにも)逮捕して(たいほして)連れ去ってしまった(つれさってしまった)。「国軍(こくぐん)は自分たちの(じぶんたちの)味方ではない(みかたではない)」と悟った(さとった)労働者たちは(ろうどうしゃたちは)、一度は(いちどは)敗北した(はいぼくした)ものの、「もう一度(もういちど)！」と再び(ふたたび)立ち上がる(たちあがる)不屈の(ふくつの)闘志を(とうしお)胸に(むねに)秘める(ひめる)のだった。搾取される(さくしゅされる)弱者の(じゃくしゃの)連帯と(れんたいと)魂の(たましいの)覚醒を(かくせいお)描く、大正・昭和(たいしょうしょうわ)の最高傑作である。",
    "pronunciation": "しかし、あさかわ の ようせい によって かいにゅう した ていこくかいぐん の くちくかん から へいしたち が のりこんできて、すとらいき の しどうしゃたち を...",
    "question": "軍の介入によってストライキが鎮圧された後、労働者たちはどのような強い決意を新たに抱きましたか。",
    "answers": ["「もう一度！」と、再び不屈の闘志を持って立ち上がる決意"],
    "wrong_answers": ["「やはりカニの缶詰作りに命を捧げることが、自分の人生の幸福だ」と監督に従属する決意", "「大坂の曾根崎へ逃亡し、お初と一緒に心中して永遠の楽園を目指そう」という決意", "「大山(だいせん)に登って大自然と一体化し、俗世の労働などすべて忘れ去ろう」という決意"],
    "english": "However, military soldiers from an Imperial Navy destroyer, intervening at Asakawa's request, boarded and ruthlessly arrested and took away the strike leaders. Realizing that the military was not on their side, the laborers, though defeated once, harbored an indomitable fighting spirit to rise 'once more!' in their hearts. A supreme Showa masterpiece depicting the solidarity of the exploited weak and the awakening of their souls.",
    "japanese": "国家権力の暴力（軍隊）によりストは鎮圧され指導者は連行されますが、労働者たちは「国家は労働者の味方ではない」と本質を理解し、「もう一度！」と再起の闘志を誓うプロレタリア文学の記念碑的結末です。",
    "explanation": {
      "en": "Despite temporary defeat, the laborers vowed to strike again: '一度は(いちどは)敗北した(はいぼくした)ものの、「もう一度(もういちど)！」と再び(ふたたび)立ち上がる(たちあがる)不屈の(ふくつの)闘志(とうし)...'.",
      "ja": "文章の中に「一度は敗北したものの、『もう一度！』と再び立ち上がる不屈の闘志を胸に秘めるのだった」とあります。"
    }
  }
];

const story22 = [
  {
    "id": "gr_n1_106",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『曾根崎心中(そねざきしんじゅう)』は、江戸時代(えどじだい)に近松門左衛門(ちかまつもんざえもん)によって書かれた(かかれた)、大坂(おおさか)で起きた(おきた)実際の(じっさいの)心中事件を(しんじゅうじけんお)元にした(もとにした)日本伝統芸能(にほんでんとうげいのう)・人形浄瑠璃(にんぎょうじょうるり)の不朽の(ふきゅうの)金字塔(きんじとう)である。醤油屋の(しょうゆやの)真面目な(まじめな)奉公人である(ほうこくにんである)徳兵衛(とくべえ)と、新地天満屋の(しんちてんまやの)美しい(うつくしい)遊女・お初は(おはつは)深く(ふかく)愛し合って(あいあって)いた。しかし徳兵衛は(とくべえは)、伯父から(おじから)望まない(のぞまない)縁談を(えんだんお)押し付けられ(おしつけられ)、断ったために(ことわったために)強引に(ごういんに)金を(かねお)返せ(かえせ)と迫られる(せまられる)過酷な(かこくな)境遇に(きょうぐうに)立たされていた(たたされていた)。",
    "pronunciation": "そねざきしんじゅう は、えどじだい に ちかまつもんざえもん によって かかれた、おおさか で おきた じっさい の しんじゅうじけん を もと に した...",
    "question": "『曾根崎心中』の主人公である徳兵衛と、彼が深く愛し合っていた遊女のお初は、どのような身分の人物でしたか。",
    "answers": ["徳兵衛は醤油屋の奉公人、お初は天満屋の遊女"],
    "wrong_answers": ["徳兵衛は博光丸の監督、お初は蟹の缶詰加工工場の女工", "徳兵衛は精神病を患う東京の学生、お初はベルリンのサナトリウムのエリス", "徳兵衛は小石川植物園の高峰医師、お初は結核を患う伯爵夫人の雅子"],
    "english": "'The Love Suicides at Sonezaki' (Sonezaki Shinju) is an immortal milestone of traditional Japanese puppet theater (Ningyo Joruri) written by Monzaemon Chikamatsu in the Edo period, based on a real suicide incident that occurred in Osaka. Tokubei, a serious apprentice at a soy sauce shop, and Ohatsu, a beautiful courtesan of the Temmaya in Shinchi, were deeply in love. However, Tokubei was placed in a harsh situation, forced by his uncle to accept an unwanted marriage proposal, and pressed to return money when he refused.",
    "japanese": "近松門左衛門の人形浄瑠璃を代表する傑作世話物『曾根崎心中』。大阪船場の醤油屋の丁稚・徳兵衛と、天満屋の遊女・お初の義理と人情に引き裂かれた悲恋を描きます。",
    "explanation": {
      "en": "The passage introduces Tokubei as an apprentice at a soy sauce shop ('醤油屋の(しょうゆやの)奉公人(ほうこくにん)') and Ohatsu as a beautiful courtesan ('新地天満屋の(しんちてんまやの)遊女・お初(おはつ)').",
      "ja": "文章の中に「醤油屋の真面目な奉公人である徳兵衛と、新地天満屋の美しい遊女・お初は深く愛し合っていた」とあります。"
    }
  },
  {
    "id": "gr_n1_107",
    "type": "reading",
    "category": "graded_reader",
    "passage": "徳兵衛は(とくべえは)なんとか金を(かねお)工面した(くめんした)が、親友の(しんゆうの)油屋の(あぶらやの)九平次(くへいじ)から「どうしても(どうしても)今日(きょう)中に(じゅうに)返済しなければ(へんさいしなければ)不渡りを(ふわたりお)出す(だす)」と泣きつかれ(なきつかれ)、預かった(あずかった)大事な(だいじな)金を(かねお)一時的に(いちじてきに)貸して(かして)あげた。しかし、期日に(きじつに)なって金を(かねお)返せ(かえせ)と迫った(せまった)徳兵衛(とくべえ)に対し、九平次は(くへいじは)手のひらを返し(てのひらをかえし)、「俺は(おれは)金を(かねお)借りていない(かりていない)！ この借用書の(しゃくようしょの)印鑑は(いんかんは)偽物だ(にせものだ)！」と言い放ち(いいはなち)、衆人の(しゅうじんの)前で(まえで)徳兵衛を(とくべえお)ペテン師扱い(ぺてんしあつかい)して激しく(はげしく)殴打した(おうだした)のだった。",
    "pronunciation": "とくべえ は なんとか かね を くめん したが、しんゆう の あぶらや の くへいじ から どうしても きょうじゅう に へんさい しなければ...",
    "question": "徳兵衛が親切心から金を貸した親友の九平次は、返済を求められた際にどのような卑劣な裏切りの行動をとりましたか。",
    "answers": ["金を借りていないと言い張り、借用書の印は偽物だと叫んで徳兵衛をペテン師扱いし、殴り倒した"],
    "wrong_answers": ["『蟹工船(かにこうせん)』の(の)「浅川」のように「帝国海軍の駆逐艦を呼んで、徳兵衛を船底の監獄へと逮捕させた」", "『こころ(kokoro)』の(の)「K」のように「お嬢さんへの愛を精神的向上心と矛盾すると非難し、剃刀で自殺した」", "『坊っちゃん(ぼっちゃん)』の(の)「山嵐」のように「イナゴを布団に入れられたことを怒り、赤シャツ教頭に天罰だと言ってパンチした」"],
    "english": "Tokubei managed to scrape the money together, but when his best friend Kuheiji, an oil merchant, pleaded that he would go bankrupt unless he paid a debt today, Tokubei temporarily lent him the precious money. However, when Tokubei pressed for the return on the due date, Kuheiji turned tables: 'I never borrowed money! The seal on this bond is a fake!' and violently beat Tokubei, treating him as a swindler in front of a crowd.",
    "japanese": "徳兵衛は親友の九平次に騙し取られ、衆人環視の中で公金詐欺の濡れ衣を着せられて無残に殴打され、社会的な信用と尊厳をすべて喪失させられます。",
    "explanation": {
      "en": "Kuheiji falsely claimed that Tokubei's document was forged and assaulted him: '九平次は(くへいじは)...「俺は(おれは)金を(かねお)借りていない(かりていない)！ この借用書の(しゃくようしょの)印鑑は(いんかんは)偽物だ(にせものだ)！」と言い放ち...徳兵衛を(とくべえお)ペテン師扱い(ぺてんしあつかい)して激しく(はげしく)殴打した(おうだした)...'.",
      "ja": "文章の中に「九平次は手のひらを返し、『俺は金を借りていない！ この借用書の印鑑は偽物だ！』と言い放ち、衆人の前で徳兵衛をペテン師扱いして激しく殴打した」とあります。"
    }
  },
  {
    "id": "gr_n1_108",
    "type": "reading",
    "category": "graded_reader",
    "passage": "騙し取られた(だましとられた)金も(かねも)戻らず(もどらず)、ペテン師の(ぺてんしの)汚名を(おめいお)着せられた(きせられた)徳兵衛は(とくべえは)、死をもって(しをもって)身の潔白を(みのけっぱくお)証明する(しょうめいする)しかないと覚悟する(かくごする)。彼は(かれは)夜陰に紛れて(やいんにまぎれて)お初の(おはつの)いる天満屋(てんまや)へ忍び込み(しのびこみ)、彼女の(かのじょの)縁側の(えんがわの)床下に(ゆかしたに)隠れた(かくれた)。お初は(おはつは)店を(みせお)訪れた(おとずれた)九平次が(くへいじが)徳兵衛の(とくべえの)悪口を(わるくちお)叩く(たたく)のを聞きながら(ききながら)、床下の(ゆかしたの)徳兵衛に(とくべえに)「死ぬ覚悟は(しぬかくごは)あるか」と足の指先で(あしのゆびさきで)問いかけ(といかけ)、徳兵衛は(とくべえは)彼女の(かのじょの)足を(あしお)自分ののどに(じぶんののどに)押し当てて(おしあてて)固い死の(かたいしの)合意を(ごういお)交わすのだった(かわすのだった)。",
    "pronunciation": "だましとられた かね も もどらず、ぺてんし の おめい を きせられた とくべえ は、し を もって みのけっぱく を しょうめい するしかない と かくごする。",
    "question": "お初が店で九平次の悪口を聞いている際、床下に隠れた徳兵衛とどのように言葉を使わずに心中を約束しましたか。",
    "answers": ["お初が足先で「死ぬ覚悟があるか」と問い、徳兵衛はお初の足を自分の喉に当てて死の合意を示した"],
    "wrong_answers": ["『羅生門(らしょうもん)』の(の)ように「死体から引き抜いた髪で編んだ太い蜘蛛の糸を床下から垂らして、一緒に極楽へ登る合意をした」", "『舞姫(まいひめ)』の(の)ように「お嬢さんを精神病治療のためのベルリン行きの汽車に乗せるために、床下から切符を指先に挟んで渡した」", "『高瀬舟(たかせぶね)』の(の)ように「弟が自殺するために首に当てた鋭い剃刀を、床下の隙間から庄兵衛にそっと手渡した」"],
    "english": "With the swindled money gone and accused as a swindler, Tokubei resolved that there was no way to prove his innocence but through death. Slipping into the Temmaya under cover of night, he hid under the floorboards of the veranda. Listening to Kuheiji badmouthing Tokubei, Ohatsu asked Tokubei under the floorboards if he was prepared to die by touching him with her foot, and Tokubei pressed her foot to his throat, exchanging a firm pact of suicide.",
    "japanese": "徳兵衛は身の潔白を示すために死を覚悟し、お初のいる店へ。縁側の下に潜む徳兵衛に、お初は「死ぬ覚悟」を足で問い、徳兵衛は彼女の足を喉にあてて従容と死の沈黙の合意を交わします。",
    "explanation": {
      "en": "Ohatsu used her foot to ask Tokubei if he was ready to die, and he pressed her foot to his throat: '床下の(ゆかしたの)徳兵衛に(とくべえに)「死ぬ覚悟は(しぬかくごは)あるか」と足の指先で(あしのゆびさきで)問いかけ(といかけ)、徳兵衛は(とくべえは)彼女の(かのじょの)足を(あしお)自分ののどに(じぶんののどに)押し当てて...'.",
      "ja": "文章の中に「お初は店を訪れた九平次が徳兵衛の悪口を叩くのを聞きながら、床下の徳兵衛に『死ぬ覚悟はあるか』と足の指先で問いかけ、徳兵衛は彼女の足を自分ののどに押し当てて固い死の合意を交わすのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_109",
    "type": "reading",
    "category": "graded_reader",
    "passage": "深夜(しんや)、二人は(ふたりは)手を取り合って(てをとりあって)天満屋(てんまや)を抜け出し(ぬけだし)、曾根崎の(そねざきの)露天神の(つゆのてんじんの)森へと(もりへと)死出の旅路である(しでのたびじである)「道行(みちゆき)」を歩み始めた(あゆみはじめた)。「この世の(このよの)名残り(なごり)、夜も(よるも)旅(たび)、行く(いく)野辺の(のべの)秋の(あきの)露(つゆ)の消え去る(きえさる)運命(うんめい)」というあまりにも美しく(うつくしく)哀切な(あいせつな)語り(かたり)にのせて、二人は(ふたりは)互いの(たがいの)手を(てお)しっかりと握りしめ(にぎりしめ)、来世での(らいせでの)結ばれを(むすばれお)祈りながら(いのりながら)暗い森の奥へと(くらいもりのおくへと)進んでいく(すすんでいく)のだった。",
    "pronunciation": "しんや、ふたり は て を とりあって てんまや を ぬけだし、そねざき の つゆのてんじん の もり へと しでのたびじ である みちゆき を あゆみはじめた。",
    "question": "徳兵衛とお初が、曾根崎の森へと死出の旅路を向かう場面は、伝統芸能において何と呼ばれていますか。",
    "answers": ["「道行(みちゆき)」"],
    "wrong_answers": ["「言文一致(げんぶんいっち)」", "「精神的向上心(せいしんてきこうじょうしん)」", "「超脱(ちょうだつ)の境地(きょうち)」"],
    "english": "Late at night, the two held hands and slipped out of the Temmaya, walking toward the forest of Tsuyu no Tenjin in Sonezaki, embarking on the 'Michiyuki' (the journey to death). Accompanied by the extremely beautiful and sorrowful narrative, 'A farewell to this world, the night is also a traveler, heading for the fields where autumn dew vanishes,' the two held hands tightly, praying to be united in the next life as they walked deep into the dark forest.",
    "japanese": "深夜、二人は天満屋を抜け出し、曾根崎の天神の森へと向かいます。この心中への旅路を描く「道行」の文章は、哀切極まる日本の韻文・情緒表現の極致として語り継がれます。",
    "explanation": {
      "en": "The journey to death is referred to as 'Michiyuki': '曾根崎の(そねざきの)露天神の(つゆのてんじんの)森へと(もりへと)死出の旅路である(しでのたびじである)「道行(みちゆき)」を歩み始めた(あゆみはじめた)...'.",
      "ja": "文章の中に「曾根崎の露天神の森へと死出の旅路である『道行(みちゆき)』を歩み始めた」とあります。"
    }
  },
  {
    "id": "gr_n1_110",
    "type": "reading",
    "category": "graded_reader",
    "passage": "露天神の(つゆのてんじんの)森の(もりの)松の木の下で(まつのきのしたで)、徳兵衛は(とくべえは)お初を(おはつお)木に(きに)縛り(しばり)、愛する(あいする)彼女の(かのじょの)胸に(むねに)涙ながらに(なみだながらに)剃刀を(かみそりお)突き立て(つきたて)、自らも(みずからも)また喉を(のどお)突いて(ついて)後を追った(あとをおった)。この「義理と人情に(ぎりとにんじょうに)引き裂かれた(ひきさかれた)」若い(わかい)男女が(だんじょが)永遠の(えいえんの)愛を(あいを)誓って(ちかって)命を絶つ(いのちおたつ)凄惨で(せいさんで)情熱的な(じょうねつてきな)結末は(けつまつは)、当時の(とうじの)人々に(ひとびとに)熱狂的な(ねっきょうてきな)衝撃を(しょうげきお)与え(あたえ)、今なお古典芸能の(こてんげいのうの)至高の(しこうの)傑作として(けっさくとして)上演され(じょうえんされ)続けている。",
    "pronunciation": "つゆのてんじん の もり の まつのき の した で、とくべえ は お初 を き に しばり、あいする かのじょ の むね に...",
    "question": "『曾根崎心中』の結末において、お初と徳兵衛は曾根崎の森の松の木の下でどのような最期を遂げましたか。",
    "answers": ["徳兵衛がお初を木に縛り、涙ながらに剃刀でお初の胸を突き、自らも喉を突いて心中を遂げた"],
    "wrong_answers": ["『山月記(さんげつき)』の(の)ように「お初が巨大な虎に変身し、徳兵衛を喰い殺して闇の山奥へ逃亡した」", "『蟹工船(かにこうせん)』の(の)ように「浅川監督の暴力に耐えかねて、全員で一致団結してストライキを行い、お初が釈放された」", "『羅生門(らしょうもん)』の(の)ように「死体から髪を引き抜く老婆を殴り倒し、お初の衣服を剥ぎ取って逃げ去った」"],
    "english": "Under the pine tree in the forest of Tsuyu no Tenjin, Tokubei bound Ohatsu to the tree and, through tears, plunged a razor into the breast of his beloved, then stabbed his own throat to follow her. This gruesome yet passionate ending, where a young man and woman torn between duty and emotion take their own lives swearing eternal love, gave a sensational impact to people of the time, and continues to be performed as a supreme masterpiece.",
    "japanese": "神聖な森の木の下で、お初を木に縛りつけ、涙ながらにその胸に刃を突き立て、己もまた自決する徳兵衛。究極の愛の結末は、江戸の人々に熱狂と涙をもたらしました。",
    "explanation": {
      "en": "Tokubei bound Ohatsu and stabbed her chest with a razor before committing suicide himself: '徳兵衛は(とくべえは)お初を(おはつお)木に(きに)縛り(しばり)、愛する(あいする)彼女の(かのじょの)胸に(むねに)涙ながらに(なみだながらに)剃刀を(かみそりお)突き立て(つきたて)...'.",
      "ja": "文章の中に「徳兵衛はお初を木に縛り、愛する彼女の胸に涙ながらに剃刀を突き立て、自らもまた喉を突いて後を追った」とあります。"
    }
  }
];

const story23 = [
  {
    "id": "gr_n1_111",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『怪談(かいだん)・耳なし芳一(みみなしほういち)』は、明治時代(めいじじだい)にギリシャ生まれの(ぎりしゃうまれの)日本研究家(にほんけんきゅうか)・小泉八雲(こいずみやくも)（ラフカディオ・ハーン(らふかでぃお・はーん)）によって書かれた(かかれた)、壇ノ浦の(だんのうらの)合戦(かっせん)で没落した(ぼつらくした)平家一門の(へいけいちもんの)怨霊の(おんりょうの)怪異を(かいいお)瑞々しく(みずみずしく)描いた(えがいた)世界的に(せかいてきに)高名な(こうめいな)短編小説(たんぺんしょうせつ)である。阿弥陀寺に(あみだじに)暮らす(くらす)盲目の(もうもくの)琵琶法師(びわほうし)・芳一は(ほういちは)、「平家物語(へいけものがたり)」の琵琶の(びわの)弾き語りが(ひきがたりが)誰よりも(だれよりも)素晴らしく(すばらしく)、とりわけ(とりわけ)壇ノ浦の(だんのうらの)戦いの(たたかいの)哀切な(あいせつな)描写は(びょうしゃは)聴く者の(きくものの)涙を(なみだお)誘わずにはおかなかった(さそわずにはおかなかった)。",
    "pronunciation": "かいだん みみなしほういち は、めいじじだい に ぎりしゃ うまれ の にほんけんきゅうか こいずみやくも によって かかれた...",
    "question": "阿弥陀寺に住む盲目の琵琶法師・芳一は、何の物語の弾き語りにおいて人々を感動させていましたか。",
    "answers": ["「平家物語(へいけものがたり)」の壇ノ浦の戦いの描写"],
    "wrong_answers": ["『坊っちゃん(ぼっちゃん)』の(の)「イナゴを宿直室の布団に投げ入れられた中学生たちの闘争」", "『蟹工船(かにこうせん)』の(の)「博光丸の船底でカニの缶詰を製造するプロレタリアの合唱」", "『曾根崎心中(そねざきしんじゅう)』の(の)「徳兵衛とお初が心中するために天満屋を抜け出す道行の唄」"],
    "english": "'Kwaidan: Hoichi the Earless' is a globally renowned short story written in the Meiji period by Greek-born Japanologist Lafcadio Hearn (Yakumo Koizumi), vividly depicting the eerie haunting of the spirits of the Heike clan who perished at the Battle of Dan-no-ura. Hoichi, a blind Biwa player living at Amidaji Temple, was unrivaled in chanting the 'Tale of the Heike' to the lute, especially his sorrowful recitation of Dan-no-ura, which never failed to draw tears.",
    "japanese": "小泉八雲が採集した日本の怪談の白眉『耳なし芳一』。平家一門が滅亡した壇ノ浦の近くの阿弥陀寺で、盲目の琵琶の名手・芳一を巡って起きる怪異譚です。",
    "explanation": {
      "en": "Hoichi excelled at reciting the Battle of Dan-no-ura from the 'Tale of the Heike': '盲目の(もうもくの)琵琶法師(びわほうし)・芳一は(ほういちは)、「平家物語(へいけものがたり)」の琵琶の(びわの)弾き語りが...壇ノ浦の(だんのうらの)戦いの(たたかいの)哀切な(あいせつな)描写...'.",
      "ja": "文章の中に「阿弥陀寺に暮らす盲目の琵琶法師・芳一は、『平家物語』の琵琶の弾き語りが誰よりも素晴らしく、とりわけ壇ノ浦の戦いの哀切な描写は聴く者の涙を誘わずにはおかなかった」とあります。"
    }
  },
  {
    "id": "gr_n1_112",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある夜(あるよ)、住職が(じゅうしょくが)留守の(るすの)間に(あいに)、芳一の(ほういちの)前に(まえに)甲冑を(かっちゅうお)着た(きた)謎の(なぞの)武士が(ぶしが)現れた(あらわれた)。武士は(ぶしは)「高貴な(こうきな)身分の(みぶんの)お方が(おかたが)貴殿の(きでんの)平家物語を(へいけものがたりお)聴きたがっている(ききたがっている)」と芳一を(ほういちお)連れ去った(つれさった)。芳一は(ほういちは)豪華な(ごうかな)大広間で(おおひろまで)壇ノ浦の(だんのうらの)合戦を(かっせんお)弾き語り(ひきがたり)、周囲から(しゅういから)多くの(おおくの)人々が(ひとびとが)むせび泣く(むせびなく)声を聞いた(こえおきいた)。それ以来(いらい)、芳一は(ほういちは)誰にも(だれにも)秘密で(ひみつで)毎夜(まいよ)外出しては(がいしゅつしては)琵琶を(びわお)奏でる(かなでる)ようになるのだった。",
    "pronunciation": "あるよ、じゅうしょく が るす の あいだ に、ほういち の まえ に かっちゅう を きた なぞ の ぶし が あらわれた。",
    "question": "謎の甲冑の武士に連れ出された芳一は、どのような場所でどのような出来事を体験していましたか。",
    "answers": ["多くの人々がむせび泣く大広間で、壇ノ浦の合戦を弾き語った"],
    "wrong_answers": ["『舞姫(まいひめ)』の(の)ように「ベルリンの暗い居酒屋でお嬢さんと出会い、一緒にワルツを踊り狂った」", "『外科室(げかしつ)』の(の)ように「全身麻酔を拒否した伯爵夫人が、胸部を手術されるのを手伝った」", "『羅生門(らしょうもん)』の(の)ように「羅生門の二階で死人の髪を抜いている老婆を殴り倒し、衣服を奪い取った」"],
    "english": "One night, while the head priest was away, a mysterious samurai in armor appeared before Hoichi. The samurai declared, 'A lord of high rank wishes to hear your Tale of the Heike,' and led Hoichi away. Hoichi recited the Battle of Dan-no-ura in a grand, spacious hall, hearing the weeping voices of many people around him. From then on, Hoichi kept it secret and went out every night to play the Biwa.",
    "japanese": "留守中に現れた謎の武士に招かれ、高貴な人々が集う屋敷（と芳一が信じる場所）で琵琶を奏で、毎夜のようにそこへ通うようになります。",
    "explanation": {
      "en": "Hoichi performed in a large hall filled with weeping guests: '芳一は(ほういちは)豪華な(ごうかな)大広間で(おおひろまで)壇ノ浦の(だんのうらの)合戦を(かっせんお)弾き語り(ひきがたり)、周囲から(しゅういから)多くの(おおくの)人々が(ひとびとが)むせび泣く(むせびなく)声を聞いた(こえおきいた)...'.",
      "ja": "文章の中に「芳一は豪華な大広間で壇ノ浦の合戦を弾き語り、周囲から多くの人々がむせび泣く声を聞いた」とあります。"
    }
  },
  {
    "id": "gr_n1_113",
    "type": "reading",
    "category": "graded_reader",
    "passage": "芳一の(ほういちの)毎夜の(まいよの)奇妙な(きみょうな)外出を(がいしゅつお)怪しんだ(あやしんだ)阿弥陀寺の(あみだじの)寺男たちは(てらおとこたちは)、土砂降りの(どしゃぶりの)雨の夜(あめのよ)に芳一の(ほういちの)後を(あとお)追った(おった)。すると(すると)彼らは(かれらは)、驚愕すべき(きょうがくすべき)恐ろしい(おそろしい)光景(こうけい)を目撃した(めげきした)。芳一は(ほういちは)、平家一門の(へいけいちもんの)墓地である(ぼちである)「安徳天皇(あんとくてんのう)」の御陵の前で(ごりょうのまえで)、無数の(むすうの)鬼火に(おにびに)囲まれながら(かこまれながら)、取り憑かれた(とりつかれた)ように(ように)凄惨な(せいさんな)表情で(ひょうじょうで)琵琶の(びわの)弦を(げんお)かき鳴らして(かきならして)いたのだった。彼は(かれは)人間の(にんげんの)屋敷ではなく(やしきではなく)、平家の(へいけの)怨霊たちに(おんりょうたちに)呼び出されていた(よびだされていた)のだった。",
    "pronunciation": "ほういち の まいよ の きみょうな がいしゅつ を あやしんだ あみだじ の てらおとこたちは、どしゃぶり の あめのよ に...",
    "question": "雨の夜に芳一の後を追った寺男たちが目撃した、驚愕すべき恐ろしい光景とは何でしたか。",
    "answers": ["安徳天皇の墓の前で、無数の鬼火に囲まれながら琵琶を弾き狂う芳一の姿"],
    "wrong_answers": ["『暗夜行路(あんやこうろ)』の(の)ように「鳥取県の大山(だいせん)の山頂で、大自然と一体になって超脱の境地に達した芳一の姿」", "『蟹工船(かにこうせん)』の(の)ように「浅川監督をロープで縛り上げ、船底の不衛生な部屋に閉じ込めて歌う芳一の姿」", "『曾根崎心中(そねざきしんじゅう)』の(の)ように「曾根崎の天神の森で、愛するお初を木に縛りつけて剃刀で心中する芳一の姿」"],
    "english": "Sensing something strange in Hoichi's nightly disappearances, the temple servants of Amidaji pursued him on a night of pouring rain. There, they witnessed a terrifying, shocking sight. In front of the imperial tomb of Emperor Antoku, the graveyard of the Heike clan, Hoichi was playing the Biwa like one possessed, surrounded by countless demon fires (onibi). He had not been summoned to a human mansion, but by the vengeful ghosts of the Heike.",
    "japanese": "不審に思った寺の男たちが追跡すると、土砂降りの中、お墓（安徳天皇の墓所）の前で、無数の怪しい鬼火に包まれながら琵琶を弾き鳴らす芳一を発見します。",
    "explanation": {
      "en": "The servants saw Hoichi playing for the ghosts at the Emperor's tomb: '安徳天皇(あんとくてんのう)」の御陵の前で(ごりょうのまえで)、無数の(むすうの)鬼火に(おにびに)囲まれながら(かこまれながら)、取り憑かれた(とりつかれた)ように(ように)琵琶の(びわの)弦を(げんお)かき鳴らして(かきならして)いた...'.",
      "ja": "文章の中に「芳一は、平家一門の墓地である『安徳天皇』の御陵の前で、無数の鬼火に囲まれながら、取り憑かれたように凄惨な表情で琵琶の弦をかき鳴らしていたのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_114",
    "type": "reading",
    "category": "graded_reader",
    "passage": "事態の(じたいの)深刻さを(しんこくさお)察した(さっした)住職は(じゅうしょくは)、「このままでは(このままでは)芳一は(ほういちは)怨霊に(おんりょうに)魂を(たましいお)連れ去られて(つれさられて)殺されてしまう(ころされてしまう)」と危機感を(ききかんお)抱いた(いだいた)。そこで住職は(じゅうしょくは)、芳一の(ほういちの)肉体を(にくたいお)怨霊の(おんりょうの)目から(めから)見えなく(みえなく)するために、彼の(かれの)頭から(あたまから)足の裏に(あしのうらに)いたるまで、全身に(ぜんしんに)隙間なく(すきまなく)「般若心経(はんにゃしんぎょう)」の経文を(きょうもんお)書き写した(かきうつした)。しかし、急いで(いそいで)作業を(さぎょうお)行った(おこなった)ため、うっかり芳一の(ほういちの)両方の(りょうほうの)「耳(みみ)」にだけ経文を(きょうもんお)書き忘れる(かきわすれる)という、決定的な(けっていたきな)ミスを(みすお)犯してしまった(おかしてしまった)のだった。",
    "pronunciation": "じたい の しんこくさ を さっした じゅうしょく は、このままでは ほういち は おんりょう に たましい を つれさられて...",
    "question": "住職は芳一の体を怨霊から守るために般若心経を全身に書きましたが、そこでの重大な失敗は何でしたか。",
    "answers": ["うっかり芳一の「耳」にだけ経文を書き忘れてしまったこと"],
    "wrong_answers": ["『金閣寺(きんかくじ)』の(の)ように「金閣を美の極限として鑑賞するために、般若心経ではなく金箔を体に貼ったこと」", "『舞姫(まいひめ)』の(の)ように「エリスを説得するための手紙を、般若心経の代わりに体に書き写したこと」", "『蟹工船(かにこうせん)』の(の)ように「ストライキのためのスローガンを、般若心経の代わりに英語で書き写したこと」"],
    "english": "Sensing the gravity of the situation, the head priest felt a sense of crisis, 'At this rate, Hoichi's soul will be taken by the ghosts and he will be killed.' To make Hoichi's body invisible to the spirits, the priest painted the letters of the 'Heart Sutra' (Heart Sutra) all over his body, from head to the soles of his feet. However, due to the hurried work, they carelessly made a critical error—forgetting to write the sutra on Hoichi's 'ears' alone.",
    "japanese": "住職は芳一の命を守るため、全身に魔除けの般若心経を書く秘術を施します。しかし、うっかり「両耳」にだけ書き忘れる致命的ミスを冒します。",
    "explanation": {
      "en": "The priest forgot to write the sutra on Hoichi's ears: 'うっかり芳一の(ほういちの)両方の(りょうほうの)「耳(みみ)」にだけ経文を(きょうもんお)書き忘れる(かきわすれる)という、決定的な(けっていたきな)ミス...'.",
      "ja": "文章の中に「うっかり芳一の両方の『耳』にだけ経文を書き忘れるという、決定的なミスを犯してしまったのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_115",
    "type": "reading",
    "category": "graded_reader",
    "passage": "その夜(そのよ)、再び(ふたたび)現れた(あらわれた)怨霊の(おんりょうの)武士は(ぶしは)、経文の(きょうもんの)魔力によって(によって)芳一の(ほういちの)姿を(すがたお)見る(みる)ことができなかった。しかし、暗闇の(くらやみの)なかに(なかに)ぽつんと(ぽつんと)二つの(ふたつの)「耳(みみ)」だけが(だけが)浮いて(ういて)いるのを発見した(はっけんした)武士は(ぶしは)、「芳一の(ほういちの)体は(からは)ないが、耳だけがある(みみだけがある)。これを(これを)主君への(しゅくんへの)演奏の(えんそうの)証拠として(しょうことして)持ち帰ろう(もちかえろう)」と、芳一の(ほういちの)両耳を(りょうみみを)むしり取って(むしりとって)去った(さった)。芳一は(ほういちは)命だけは(いのちだけは)助かった(たすかった)ものの、以後「耳なし芳一(みみなしほういち)」と呼ばれる(よばれる)ようになり、その数奇な(すうきな)名声は(めいせいは)天下に(てんかに)広まるのだった(ひろまるのだった)。",
    "pronunciation": "そのよ、ふたたび あらわれた おんりょう の ぶし は、きょうもん の まりょく によって ほういち の すがた を...",
    "question": "芳一を呼び出しに来た武士の怨霊は、般若心経の魔力の中で何を発見し、どのような行動をとりましたか。",
    "answers": ["暗闇に浮く「耳」だけを発見し、主君への証拠として芳一の両耳をちぎって持ち去った"],
    "wrong_answers": ["『山月記(さんげつき)』の(の)ように「巨大な虎の姿を発見し、お釈迦様が垂らした蜘蛛の糸を噛みちぎって逃げ去った」", "『外科室(げかしつ)』の(の)ように「麻酔なしでメスを握る高峰医師を発見し、お初の足を喉に押し当てて心中した」", "『蟹工船(かにこうせん)』の(の)ように「ストライキを主導した博光丸の労働者を発見し、駆逐艦の牢獄へと連れ去った」"],
    "english": "That night, the ghostly samurai returned but could not see Hoichi's body due to the sutra's power. However, finding only two 'ears' floating in the darkness, the samurai muttered, 'Hoichi's body is gone, but his ears are here. I will take them back to my lord as proof of performance,' and ripped Hoichi's ears off. Although Hoichi's life was spared, he became known as 'Earless Hoichi,' and his bizarre fame spread throughout the land.",
    "japanese": "怨霊の武士には、経文の力で芳一の全身が消え、「耳」だけが浮いて見えました。武士はその耳をちぎり取って持ち去り、芳一は耳を失うも一命を取り留めました。",
    "explanation": {
      "en": "The ghost saw only the ears and ripped them off as proof: '暗闇の(くらやみの)なかに(なかに)ぽつんと(ぽつんと)二つの(ふたつの)「耳(みみ)」だけが...芳一の(ほういちの)両耳を(りょうみみを)むしり取って(むしりとって)去った(さった)...'.",
      "ja": "文章の中に「暗闇のなかにぽつんと二つの『耳』だけが浮いているのを発見した武士は…芳一の両耳をむしり取って去った」とあります。"
    }
  }
];

const story24 = [
  {
    "id": "gr_n1_116",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『外科室(げかしつ)』は、明治時代(めいじじだい)に泉鏡花(いずみきょうか)によって書かれた(かかれた)、日本近代文学の(にほんきんだいぶんがくの)「耽美主義(たんびしゅぎ)」および(および)観念小説(かんねんしょうせつ)の(の)最高峰に(さいこうほうに)位置する(いちする)不朽の(ふきゅうの)名作(めいさく)である。医学士(いがくし)の高峰(たかみね)が執刀する(しっとうする)息詰まる(いきづまる)外科室(げかしつ)で、手術を(しゅじゅつお)控えた(ひかえた)高貴な(こうきな)伯爵夫人(はくしゃくふじん)・貴船雅子は(きふねまさこは)、胸部の(きょうぶの)大手術である(だいしゅじゅつである)にもかかわらず、全身麻酔の(ぜんしんますいの)使用を(しようお)頑なに(かたくに)拒絶(きょぜつ)していたのだった。",
    "pronunciation": "げかしつ は、めいじじだい に いずみきょうか によって かかれた、にほんきんだいぶんがく の たんびしゅぎ および...",
    "question": "『外科室』の冒頭において、手術を受ける伯爵夫人の貴船雅子は、どのような驚くべき要求を頑なに行いましたか。",
    "answers": ["胸部の大手術であるにもかかわらず、全身麻酔の使用を頑なに拒否した"],
    "wrong_answers": ["『蟹工船(かにこうせん)』の(の)ように「博光丸の船底でカニの缶詰を製造するストライキを外科室で行うよう要求した」", "『曾根崎心中(そねざきしんじゅう)』の(の)ように「九平次から騙し取られた金を取り返すために、お初と曾根崎の森で心中することを要求した」", "『耳なし芳一(みみなしほういち)』の(の)ように「全身に般若心経を隙間なく書き写し、両耳だけをちぎり取ってほしいと要求した」"],
    "english": "'The Operating Room' (Gekashitsu) is an immortal masterpiece of Japanese modern literature in aestheticism and conceptual novels, written by Kyoka Izumi in the Meiji period. In the suffocating operating room where medical graduate Takamine is to perform surgery, the noble Countess Masako Kifune obstinately rejected the use of general anesthesia despite undergoing major chest surgery.",
    "japanese": "泉鏡花のロマンティシズムが極限に達した短編『外科室』。麻酔をかければ心の中の秘密が漏れてしまうと拒むヒロイン・貴船雅子と、若き高峰医師の、崇高で凄絶な愛のドラマです。",
    "explanation": {
      "en": "The countess firmly rejected general anesthesia for her major surgery: '伯爵夫人(はくしゃくふじん)・貴船雅子は(きふねまさこは)...全身麻酔の(ぜんしんますいの)使用を(しようお)頑なに(かたくに)拒絶(きょぜつ)していたのだった...'.",
      "ja": "文章の中に「伯爵夫人・貴船雅子は、胸部の大手術であるにもかかわらず、全身麻酔の使用を頑なに拒絶していたのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_117",
    "type": "reading",
    "category": "graded_reader",
    "passage": "雅子が(まさこが)頑なに(かたくに)麻酔を(ますいお)拒むのには(こばむのには)、命よりも(いのちよりも)重い(おもい)理由があった(りゆうがあった)。彼女は(かのじょは)「麻酔を(ますいお)かけられて(かけられて)意識が(いしきが)朦朧と(もうろうと)したとき、心の中に(こころのなかに)深く(ふかく)秘めている(ひめている)『ある男性への(あるだんせいへの)狂おしい(くるおしい)純愛の(じゅんあいの)秘密(ひみつ)』を、誰かの前で(だれかのまえで)口走って(くちばしって)しまうくらいなら、このまま(このまま)麻酔なしの(ますいなしの)激痛の中で(げきつうのなかで)死んだ(しんだ)ほうがはるかに(はるかに)幸せだ(しあわせだ)」と静かに(しずかに)高峰医師に(たかみねいしに)宣言した(せんげんした)のだった。",
    "pronunciation": "まさこ が かたくに ますい を こばむ の には、いのち より も おもい りゆう が あった。かのじょ は ますい を かけられて...",
    "question": "雅子夫人が全身麻酔を拒絶した、彼女にとって「命よりも重い」切実な理由とは何でしたか。",
    "answers": ["意識が朦朧とした際に、心に秘めたある男性への純愛の秘密を口走るのを恐れたため"],
    "wrong_answers": ["『羅生門(らしょうもん)』の(の)ように「手術費用を払うために、死体の髪から衣服を剥ぎ取って売らなければならなかったため」", "『舞姫(まいひめ)』の(の)ように「ベルリンの精神病院の費用が足りず、太田豊太郎を官僚の世界へ復帰させたかったため」", "『阿部一族(あべいちぞく)』の(の)ように「殉死が禁止された藩の中で、一族全員で戦って割腹自殺をする覚悟を決めていたため」"],
    "english": "Masako had a reason heavier than life for her obstinacy. She quietly declared to Dr. Takamine, 'If, while under anesthesia and my consciousness is hazy, I should blurt out the secret of my mad, pure love for a certain man, I would far rather die in the agonizing pain without anesthesia.'",
    "japanese": "雅子は、昏睡の中で心に秘める最愛の男（高峰）への熱情を口走って「秘密」が汚されることを恐れ、死をも厭わず麻酔なしの手術を望みます。",
    "explanation": {
      "en": "She feared revealing her secret love under anesthesia: '「麻酔を(ますいお)かけられて(かけられて)意識が(いしきが)朦朧と(もうろうと)したとき...『ある男性への(あるだんせいへの)純愛の(じゅんあいの)秘密(ひみつ)』を...口走って(くちばしって)しまうくらいなら...'.",
      "ja": "文章の中に「麻酔をかけられて意識が朦朧としたとき、心の中に深く秘めている『ある男性への狂おしい純愛の秘密』を、誰かの前で口走ってしまうくらいなら、このまま麻酔なしの激痛の中で死んだほうがはるかに幸せだ」とあります。"
    }
  },
  {
    "id": "gr_n1_118",
    "type": "reading",
    "category": "graded_reader",
    "passage": "高峰医師が(たかみねいしが)外科室に(げかしつに)入ってきた(はいってきた)瞬間、二人の(ふたりの)間には(あいだには)言葉にならない(ことばにならない)激しい(はげしい)精神的(せいしんてき)衝撃が(しょうげきが)走った(はしった)。実は(じつは)九年前(きゅうねんまえ)、高峰(たかみね)と雅子は(まさこは)小石川の(こいしかわの)植物園で(しょくぶつえんで)一度だけ(いちどだけ)偶然に(ぐうぜんに)目を(めお)合わせ(あわせ)、一言も(ひとことも)言葉を(ことばお)交わさなかった(かわさなかった)にもかかわらず、互いの(たがいの)魂が(たましいが)結ばれる(むすばれる)ほどの(ほどの)宿命的な(しゅくめいてきな)恋に(こいに)落ちていた(おちていた)のだった。その「狂おしい(くるおしい)秘密の(ひみつの)恋の(こいの)相手(あいて)」こそが、目の前の(めのまえの)高峰医師(たかみねいし)その人(ひと)だったのだ。",
    "pronunciation": "たかみね いし が げかしつ に はいってきた しゅんかん、ふたり の あいだ には ことば に ならない はげしい...",
    "question": "高峰医師と雅子夫人の間に存在していた、九年前の小石川植物園での宿命的な過去とは何でしたか。",
    "answers": ["一度だけ偶然に目を合わせ、一言も交わさずに魂で宿命的な恋に落ちたこと"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』の(の)ように「九平次から偽の借用書で金を騙し取られ、床下で足の指先で心中を約束したこと」", "『蟹工船(かにこうせん)』の(の)ように「博光丸の船底の暗い糞壺で、浅川監督に対して激しいストライキの盟約を結んだこと」", "『金閣寺(きんかくじ)』の(の)ように「金閣があまりにも美しいため、二人で金閣に火を放って無理心中しようと誓い合ったこと」"],
    "english": "The moment Dr. Takamine entered the operating room, a wordless, intense mental shock ran between them. Actually, nine years ago, Takamine and Masako had met eyes just once by chance at Koishikawa Botanical Garden, and though they never exchanged a word, they had fallen into a fatal love that bound their souls. The subject of her 'mad, secret love' was none other than Dr. Takamine before her eyes.",
    "japanese": "九年前のつつじの季節、小石川植物園で一瞬視線を交わしただけの二人。生涯でただ一度、言葉も交わさぬまま、魂の深淵で結ばれた相手こそが高峰でした。",
    "explanation": {
      "en": "They had fallen in love nine years prior through a single glance without words: '高峰(たかみね)と雅子は(まさこは)小石川の(こいしかわの)植物園で(しょくぶつえんで)一度だけ(いちどだけ)偶然に(ぐうぜんに)目を(めお)合わせ(あわせ)、一言も(ひとことも)言葉を(ことばお)交わさなかった(かわさなかった)...'.",
      "ja": "文章の中に「高峰と雅子は小石川の植物園で一度だけ偶然に目を合わせ、一言も言葉を交わさなかったにもかかわらず、互いの魂が結ばれるほどの宿命的な恋に落ちていたのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_119",
    "type": "reading",
    "category": "graded_reader",
    "passage": "相手が(あいてが)高峰(たかみね)であることを知った(しった)雅子夫人は(まさこふじんは)、彼の(かれの)手による(てによる)「麻酔なしの(ますいなしの)執刀(しっとう)」を受け入れる(うけいれる)決意を(けついお)固めた(かためた)。高峰もまた(たかみねもまた)、彼女の(かのじょの)言葉を(ことばお)超えた(こえた)激しい(はげしい)愛の(あいの)覚悟を(かくごお)受け止め(うけとめ)、震える(ふるえる)手を(てお)制御して(せいぎょして)メスを(めすお)握った(にぎった)。外科室(げかしつ)の全員が(ぜんいんが)息をのむなか(いきをのむなか)、麻酔の(ますいの)ない剥き出しの(むきだしの)肉体に(にくたいに)冷たい(つめたい)メスが(めすが)突き刺さり(つきささり)、手術は(しゅじゅつは)極限の(きょくげんの)緊張と(きんちょうと)沈黙の(ちんもくの)なかで進められた(すすめられた)のだった。",
    "pronunciation": "あいて が たかみね である こと を しった まさこふじん は、かれ の て による ますいなし の しっとう を...",
    "question": "高峰医師が自分の愛した人だと知った雅子夫人が、手術に対して下した壮絶な決意は何でしたか。",
    "answers": ["高峰医師の手による「麻酔なしの執刀」を受け入れること"],
    "wrong_answers": ["『坊っちゃん(ぼっちゃん)』の(の)ように「イナゴが布団に入っていると叫んで宿直室から逃亡すること」", "『舞姫(まいひめ)』の(の)ように「エリスをベルリンに残して、太田豊太郎を日本行きの汽車に乗せること」", "『耳なし芳一(みみなしほういち)』の(の)ように「般若心経を全身に隙間なく書き写して、両方の耳だけを高峰に差し出すこと」"],
    "english": "Learning that the surgeon was Takamine, Countess Masako resolved to accept the 'anesthesia-free operation' by his hands. Takamine also embraced her intense resolve of love beyond words, controlled his trembling hands, and gripped the scalpel. As everyone in the operating room held their breath, the cold scalpel pierced her raw, unanesthetized body, and the surgery proceeded under extreme tension and silence.",
    "japanese": "雅子は高峰の手による麻酔なしの手術を決意し、高峰もその愛に応え、己の動揺を殺して刃を握ります。凄絶な沈黙と痛みの極限の中で手術が始まります。",
    "explanation": {
      "en": "Masako resolved to let Takamine operate without anesthesia: '相手が(あいてが)高峰(たかみね)であることを知った(しった)雅子夫人は(まさこふじんは)、彼の(かれの)手による(てによる)「麻酔なしの(ますいなしの)執刀(しっとう)」を受け入れる(うけいれる)決意...'.",
      "ja": "文章の中に「相手が高峰であることを知った雅子夫人は、彼の手による『麻酔なしの執刀』を受け入れる決意を固めた」とあります。"
    }
  },
  {
    "id": "gr_n1_120",
    "type": "reading",
    "category": "graded_reader",
    "passage": "激痛の(げきつうの)なかで(なかで)、雅子夫人は(まさこふじんは)ついに(ついに)高峰の(たかみねの)手を(てお)握り(にぎり)、「私は(わたしは)あなたを(あなたお)愛して(あいして)死にます(しにます)」と微笑みながら(ほほえみながら)囁き(ささやき)、高峰もまた(たかみねもまた)「私も(わたしも)あなたを(あなたお)忘れません(わすれません)」と応じた(おうじた)。手術は(しゅじゅつは)無事に(むじに)成功した(せいこうした)ものの、雅子夫人は(まさこふじんは)その日の(そのひの)うちに(うちに)絶命し(ぜつめいし)、高峰もまた(たかみねもまた)九日後に(ここのかごに)彼女の(かのじょの)後を追って(あとをおって)急死した(きゅうしした)。「肉体を(にくたいお)超えた(こえた)至高の(しこうの)精神の(せいしんの)純愛(じゅんあい)」を描く、鏡花の(きょうかの)あまりにも美しく(うつくしく)哀切な(あいせつな)究極の(きゅうきょくの)ロマン主義の(ろまんしゅぎの)結晶である。",
    "pronunciation": "げきつう の なか で、まさこふじん は ついに たかみね の て を にぎり、わたし は あなた を あいして...",
    "question": "『外科室』の悲劇的で美しい結末において、雅子夫人と高峰医師のその後の運命はどうなりましたか。",
    "answers": ["雅子夫人はその日のうちに絶命し、高峰医師も九日後に彼女の後を追って急死した"],
    "wrong_answers": ["『山月記(さんげつき)』の(の)ように「雅子が巨大な虎に変身して高峰を殺し、お釈迦様が垂らした蜘蛛の糸を登って極楽へ消え去った」", "『蟹工船(かにこうせん)』の(の)ように「二人は博光丸の労働者と連帯して、ストライキを大成功させてカムチャツカの海を支配した」", "『曾根崎心中(そねざきしんじゅう)』の(の)ように「二人は九平次の裏切りを許し、三人で大坂の醤油屋の奉公人として一生を仲良く過ごした」"],
    "english": "Amidst the agonizing pain, Masako finally grasped Takamine's hand, whispering with a smile, 'I die loving you,' and Takamine responded, 'I, too, will never forget you.' Although the surgery was successful, Countess Masako died that very day, and Takamine also died suddenly nine days later, following her. A crystal of Kyoka's extremely beautiful and sorrowful ultimate romanticism, depicting a supreme pure love transcending the physical body.",
    "japanese": "「私はあなたを愛して死にます」と言い残して絶命した雅子と、その九日後に後を追うように急死した高峰。肉体の苦痛をも凌駕する魂の純愛を描いた究極のロマンティシズムです。",
    "explanation": {
      "en": "Masako died that day and Takamine followed her in death nine days later: '雅子夫人は(まさこふじんは)その日の(そのひの)うちに(うちに)絶命し(ぜつめいし)、高峰もまた(たかみねもまた)九日後に(ここのかごに)彼女の(かのじょの)後を追って(あとをおって)急死した(きゅうしした)...'.",
      "ja": "文章の中に「手術は無事に成功したものの、雅子夫人はその日のうちに絶命し、高峰もまた九日後に彼女の後を追って急死した」とあります。"
    }
  }
];

const story25 = [
  {
    "id": "gr_n1_121",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『黒蜥蜴(くろとかげ)』は、昭和時代(しょうわじだい)に江戸川乱歩(えどがわらんぽ)によって書かれた(かかれた)、美貌と(びぼうと)天才的(てんさいてき)頭脳を(ずのうお)併せ持つ(あわせもつ)暗黒街の(あんこくがいの)女王(じょおう)と名探偵の(めいたんていの)息詰まる(いきづまる)心理戦を(しんりせんお)描いた(えがいた)日本探偵小説(にほんたんていしょうせつ)の(の)絶対的最高傑作である(ぜったいてきさいこうけっさくである)。「美しき犯罪(うつくしきはんざい)」を追求する(ついきゅうする)怪盗(かいとう)・黒蜥蜴は(くろとかげは)、宝石商の(ほうせきしょうの)極上の(ごくじょうの)ダイヤ「エジプトの星(えじぷとのほし)」と、彼の(かれの)美しい(うつくしい)娘・早苗を(さなえお)誘拐することを(ゆうかいすることを)大胆にも(だいたんにも)予告する(よこくする)のだった。",
    "pronunciation": "くろとかげ は、しょうわじだい に えどがわらんぽ によって かかれた、びぼう と てんさいてき ずのう を あわせもつ...",
    "question": "『黒蜥蜴』の悪のヒロインである「黒蜥蜴」は、宝石商に対してどのような大胆な誘拐と強盗の予告をしましたか。",
    "answers": ["極上のダイヤ「エジプトの星」と、美しい娘・早苗の誘拐予告"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』の(の)ように「お初の足を床下から喉に押し当てて、心中する偽の誓約書の偽造予告」", "『蟹工船(かにこうせん)』の(の)ように「博光丸の船底でカニの缶詰の製造作業を永久にボイコットするストライキ予告」", "『耳なし芳一(みみなしほういち)』の(の)ように「般若心経を全身に隙間なく書き写して、両耳だけを引きちぎって持ち去る予告」"],
    "english": "'The Black Lizard' (Kurotokage) is the absolute masterpiece of Japanese detective fiction written by Ranpo Edogawa in the Showa period, depicting the suffocating psychological battle between the Queen of the Underworld possessing both beauty and genius brain, and a master detective. Pursuing 'beautiful crimes,' the phantom thief Black Lizard boldly declared her plan to kidnap the jewel merchant's supreme diamond 'Star of Egypt' and his beautiful daughter, Sanae.",
    "japanese": "江戸川乱歩の通俗長編の最高峰にして、美とデカダンスを追求する怪盗「黒蜥蜴」と名探偵・明智小五郎の対決を描いた『黒蜥蜴』。三島由紀夫の戯曲化でも有名な大人気作です。",
    "explanation": {
      "en": "The Black Lizard threatened to steal the 'Star of Egypt' and kidnap the merchant's daughter Sanae: 'ダイヤ「エジプトの星(えじぷとのほし)」と、彼の(かれの)美しい(うつくしい)娘・早苗を(さなえお)誘拐することを(ゆうかいすることを)...'.",
      "ja": "文章の中に「怪盗・黒蜥蜴は、宝石商の極上のダイヤ『エジプトの星』と、彼の美しい娘・早苗を誘拐することを大胆にも予告するのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_122",
    "type": "reading",
    "category": "graded_reader",
    "passage": "この危機に(ききに)対し(たいし)、宝石商は(ほうせきしょうは)日本を(にほんお)代表する(だいひょうする)孤高の(こここの)名探偵・明智小五郎に(あけちこごろうに)早苗の(さなえの)護衛と(ごえいと)ダイヤの(だいやの)警備を(けいびお)依頼した(いらいした)。ホテルで(ほてるで)早苗の(さなえの)監視を(かんしお)行う(おこなう)明智の(あけちの)前に(まえに)、緑川夫人と(みどりかわふじんと)名乗る(なのる)上品な(じょうひんな)大富豪の(だいふごうの)女性が(じょせいが)現れる(あらわれる)。鋭い(するどい)観察力を(かんさつりょくお)持つ(もつ)明智は(あけちは)、この緑川夫人こそが(みどりかわふじんこそが)変装した(へんそうした)宿敵の(しゅくてきの)黒蜥蜴である(くろとかげである)ことを見抜く(みぬく)が、黒蜥蜴もまた(くろとかげもまた)明智の(あけちの)正体を(しょうたいお)察し(さっし)、息詰まる(いきづまる)心理戦が(しんりせんが)火花を散らす(ひばなをちらす)のだった。",
    "pronunciation": "この きき に たいし、ほうせきしょう は にほん を だいひょう する ここう の めいたんてい あけちこごろう に...",
    "question": "早苗の護衛のために雇われた明智小五郎は、ホテルに現れた「緑川夫人」の正体が誰であることを見抜きましたか。",
    "answers": ["変装した宿敵である「黒蜥蜴(くろとかげ)」"],
    "wrong_answers": ["『舞姫(まいひめ)』の(の)「エリス」", "『外科室(げかしつ)』の(の)「貴船雅子」", "『曾根崎心中(そねざきしんじゅう)』の(の)「お初」"],
    "english": "Against this crisis, the jewel merchant requested the protection of Sanae and the security of the diamond from Kogoro Akechi, the solitary master detective representing Japan. Before Akechi keeping watch over Sanae at the hotel, a wealthy, elegant woman calling herself Madame Midorikawa appeared. Akechi, with sharp observation, saw through that Madame Midorikawa was his nemesis Black Lizard in disguise, but Black Lizard also sensed Akechi's identity, sparking a suffocating psychological battle.",
    "japanese": "宝石商の依頼を受けた名探偵・明智小五郎の前に、「緑川夫人」と称するパトロンが現れます。明智は即座に彼女が「黒蜥蜴」の変装であることを見抜き、スリリングな頭脳戦が火蓋を切ります。",
    "explanation": {
      "en": "Akechi realized Madame Midorikawa was the Black Lizard in disguise: '鋭い(するどい)観察力を(かんさつりょくお)持つ(もつ)明智は(あけちは)、この緑川夫人こそが(みどりかわふじんこそが)変装した(へんそうした)宿敵の(しゅくてきの)黒蜥蜴である(くろとかげである)ことを見抜く(みぬく)...'.",
      "ja": "文章の中に「鋭い観察力を持つ明智は、この緑川夫人こそが変装した宿敵の黒蜥蜴であることを見抜く」とあります。"
    }
  },
  {
    "id": "gr_n1_123",
    "type": "reading",
    "category": "graded_reader",
    "passage": "黒蜥蜴は(くろとかげは)驚くべき(おどろくべき)変装と(へんそうと)罠を(わなお)張り巡らせ(はりめぐらせ)、明智の(あけちの)裏をかいて(うらをかいて)ついに早苗を(さなえお)誘拐することに(ゆうかいすることに)成功した(せいこうした)。彼女は(かのじょは)早苗を(さなえお)自分の(じぶんの)豪華な(ごうかな)アジトである(あじとである)クルーザー（高級船(こうきゅうせん)）のサロンへと(さろんへと)監禁し(かんきんし)、勝利を(しょうりお)確信して(かくしんして)高笑いした(たかわらいした)。しかし、明智(あけち)はすでに(すでに)黒蜥蜴の(くろとかげの)手下の一人に(てしたのひとりに)変装して(へんそうして)船内に(せんないに)潜入して(せんにゅうして)おり、彼女の(かのじょの)背後に(はいごに)音もなく(おともなく)忍び寄っていた(しのびよっていた)のだった。",
    "pronunciation": "くろとかげ は おどろくべき へんそう と わな を はりめぐらせ、あけち の うらをかいて ついに...",
    "question": "早苗の誘拐に一度は成功しクルーザーへ監禁した黒蜥蜴ですが、名探偵の明智はどのような対抗手段を裏で実行していましたか。",
    "answers": ["黒蜥蜴の手下の一人に変装し、すでに船内へと潜入していた"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』の(の)ように「床下に隠れて、足の指先でお初の喉を押し当てていた」", "『蟹工船(かにこうせん)』の(の)ように「帝国海軍の駆逐艦を呼び寄せ、クルーザーを砲撃して沈没させた」", "『耳なし芳一(みみなしほういち)』の(の)ように「全身に般若心経を書き、耳だけをクルーザーの錨に結びつけておいた」"],
    "english": "Deploying astonishing disguises and traps, the Black Lizard outwitted Akechi and successfully kidnapped Sanae at last. She confined Sanae in the salon of her luxurious hideout, a cruiser, laughing in her certainty of victory. However, Akechi had already disguised himself as one of the Black Lizard's henchmen and infiltrated the ship, silently creeping up behind her.",
    "japanese": "一歩先んじた黒蜥蜴は、早苗を連れて豪華客船のアジトへ逃亡。しかし明智はすでに手下の部下に化けて背後に迫っており、その執念と欺瞞力で黒蜥蜴を圧倒します。",
    "explanation": {
      "en": "Akechi had already boarded the ship disguised as one of her henchmen: '明智(あけち)はすでに(すでに)黒蜥蜴の(くろとかげの)手下の一人に(てしたのひとりに)変装して(へんそうして)船内に(せんないに)潜入(せんにゅう)...'.",
      "ja": "文章の中に「しかし、明智はすでに黒蜥蜴の手下の一人に変装して船内に潜入しており、彼女の背後に音もなく忍び寄っていたのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_124",
    "type": "reading",
    "category": "graded_reader",
    "passage": "美しき(うつくしき)犯罪の(はんざいの)女王(じょおう)と、正義の(せいぎの)名探偵(めいたんてい)。二人は(ふたりは)敵同士であり(てきどうしであり)ながら、互いの(たがいの)高い(たかい)知性と(ちせいと)美意識に(びいしきに)対して(たいして)奇妙な(きみょうな)敬意と(けいいと)、言葉にできない(ことばにできない)ロマンチックな(ろまんちっくな)感情を(かんじょうお)抱き合って(いだきあって)いた。黒蜥蜴は(くろとかげは)「私の(わたしの)美しい(うつくしい)獲物の(えものの)中に(なかに)、あなたという(あなたという)名探偵も(めいたんていも)加えたい(くわえたい)」と耽溺する(たんできする)ように(ように)語り(かたり)、明智もまた(あけちもまた)彼女の(かのじょの)持つ(もつ)悪の(あくの)美学に(びがくに)強く(つよく)惹かれていく(ひかれていく)のを自覚する(じかくする)のだった。",
    "pronunciation": "うつくしき はんざい の じょおう と、せいぎ の めいたんてい。ふたり は てきどうし であり ながら、たがい の...",
    "question": "宿敵同士である黒蜥蜴と明智小五郎の間には、どのような奇妙な感情の交流が芽生え始めていましたか。",
    "answers": ["お互いの高い知性と美意識に対する敬意、および言葉にできないロマンチックな惹かれ合い"],
    "wrong_answers": ["『蟹工船(かにこうせん)』の(の)「浅川」に対する「人間を歯車のように徹底的に搾取するための同盟関係」", "『外科室(げかしつ)』の(の)「貴船雅子」に対する「麻酔なしでメスを手術室で突き刺して無理心中をするための同意関係」", "『金閣寺(きんかくじ)』の(の)「溝口」に対する「金閣があまりにも美しいため、二人で放火して自殺をするための師弟関係」"],
    "english": "The Queen of beautiful crime and the detective of justice. Although they were enemies, they held a strange respect and indescribable romantic feelings for each other's high intelligence and aesthetic sense. The Black Lizard spoke indulgently, 'I want to add you, the master detective, to my collection of beautiful prey,' and Akechi, too, realized he was strongly attracted to her aesthetic of evil.",
    "japanese": "追う者と追われる者でありながら、互いの無類の知性と強烈な美学を理解し合い、二人の間には奇妙な愛着と、耽美的な恋愛感情が芽生えます。",
    "explanation": {
      "en": "They shared a mutual respect and a romantic draw despite being on opposite sides of the law: '互いの(たがいの)高い(たかい)知性と(ちせいと)美意識に(びいしきに)対して(たいして)奇妙な(きみょうな)敬意と(けいいと)、言葉にできない(ことばにできない)ロマンチックな(ろまんちっくな)感情...'.",
      "ja": "文章の中に「二人は敵同士でありながら、互いの高い知性と美意識に対して奇妙な敬意と、言葉にできないロマンチックな感情を抱き合っていた」とあります。"
    }
  },
  {
    "id": "gr_n1_125",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ついに明智小五郎の(あけちこごろうの)知略が(ちりゃくが)上回り(うわまわり)、早苗と(さなえと)ダイヤ「エジプトの星(えじぷとのほし)」は(は)無事に(むじに)奪還された(だっかんされた)。敗北を(はいぼくお)悟った(さとった)黒蜥蜴は(くろとかげは)、自尊心を(じそんしんお)貫き(つらぬき)、「あなたという(あなたという)名探偵に(めいたんていに)破れた(やぶれた)のなら(のなら)本望だ(ほんもうだ)」と微笑み(ほほえみ)、明智の(あけちの)目の前で(めのまえで)毒薬を(どくやくお)煽って(あおって)美しく(うつくしく)自決した(じけつした)のだった。明智が(あけちが)「彼女は(かのじょは)私の(わたしの)愛した(あいした)唯一の(ゆいいつの)女性だ(じょせいだ)」と悲痛に(ひつうに)呟く(つぶやく)結末は(けつまつは)、怪奇と(かいきと)美の(びの)融合した(ゆうごうした)究極の(きゅうきょくの)ロマンとして(ろまんとして)今なお高く(たかく)絶賛されている(ぜっさんされている)。",
    "pronunciation": "ついに あけちこごろう の ちりゃく が うわまわり、さなえ と だいや えじぷとのほし は むじに だっかん された。",
    "question": "名探偵の前に敗北を悟った黒蜥蜴が、自分の美学とプライドを貫くためにとった最期の行動は何でしたか。",
    "answers": ["明智の目の前で微笑みながら毒薬を煽り、美しく自決した"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』の(の)ように「曾根崎の天神の森で、お初の手を縛りつけて剃刀で心中した」", "『蟹工船(かにこうせん)』の(の)ように「浅川監督と和解し、博光丸の船底で再びカニの缶詰加工に従事した」", "『耳なし芳一(みみなしほういち)』の(の)ように「般若心経の書かれていない耳だけをちぎり取って、逃亡した」"],
    "english": "Finally, Akechi's strategy triumphed, and Sanae and the 'Star of Egypt' were safely recovered. Realizing her defeat, the Black Lizard, keeping her pride, smiled, 'If I am defeated by a master detective like you, it is my wish,' and beautifully committed suicide by taking poison in front of Akechi. The ending, where Akechi mutters in pain, 'She was the only woman I ever loved,' remains highly acclaimed as the ultimate romance of mystery and beauty.",
    "japanese": "明智の完璧な勝利の前に敗北を認めた黒蜥蜴は、明智に看取られながら毒を飲み、自らの犯罪美学を貫いて美しく散ります。「明智小五郎が唯一愛した女」の悲しい最期です。",
    "explanation": {
      "en": "The Black Lizard poisoned herself to preserve her pride: '敗北を(はいぼくお)悟った(さとった)黒蜥蜴は(くろとかげは)...明智の(あけちの)目の前で(めのまえで)毒薬を(どくやくお)煽って(あおって)美しく(うつくしく)自決した(じけつした)のだった...'.",
      "ja": "文章の中に「敗北を悟った黒蜥蜴は、自尊心を貫き、『あなたという名探偵に破れたのなら本望だ』と微笑み、明智の目の前で毒薬を煽って美しく自決したのだった」とあります。"
    }
  }
];

// Append them to the cache object under n1
cache.n1['21'] = story21;
cache.n1['22'] = story22;
cache.n1['23'] = story23;
cache.n1['24'] = story24;
cache.n1['25'] = story25;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log("Successfully appended stories 21 to 25 for N1 to cache!");
