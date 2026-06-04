import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story26 = [
  {
    "id": "gr_n1_126",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『草枕(くさまくら)』は、明治時代(めいじじだい)に夏目漱石(なつめそうせき)によって書かれた(かかれた)、「智に(ちに)働けば(はたらけば)角が(かどが)立つ(たつ)。情に(じょうに)棹させば(さおさせば)流される(ながされる)。意地を(いじお)通せば(とおせば)窮屈だ(きゅうくつだ)。兎角に(とかくに)人の(ひとの)世は(よは)住みにくい(すみにくい)」というあまりにも高名な(こうめいな)冒頭で(ぼうとうで)始まる(はじまる)、日本近代文学(にほんきんだいぶんがく)随一の(ずいいちの)芸術派小説(げいじゅつはしょうせつ)である。主人公の(しゅじんこうの)旅の画家は(たびのがかは)、この住みにくい世俗の(せぞくの)煩わしさから(わずらわしさから)逃れ(のがれ)、自然のなかで(自然のなかで)「非人情(ひにんじょう)」の美の(びの)境地に(きょうちに)遊ぼうと(あそぼうと)山路を登っていた(のぼっていた)。",
    "pronunciation": "くさまくら は、めいじじだい に なつめそうせき によって かかれた、ちに はたらけば かど が たつ。じょう に さおさせば ながされる。いじ を とおせば きゅうくつ だ...",
    "question": "『草枕』のあまりにも有名な冒頭において、著者である漱石が「住みにくい」と表現した人間の世を生きる上での三つの教訓は何ですか。",
    "answers": ["智に働くと角が立ち、情に棹させば流され、意地を通すと窮屈になるということ"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』の(の)ようにお初の足を床下から喉に押し当てて心中を誓い合うこと", "『蟹工船(かにこうせん)』の(の)ように航海法や工場法の適用を受けない無法地帯で徹底的に搾取されること", "『耳なし芳一(みみなしほういち)』の(の)ように全身に般若心経を書き写すが、耳だけを書き忘れてちぎり取られること"],
    "english": "'Grass Pillow' (Kusamakura) is a preeminent artistic novel of modern Japanese literature written by Natsume Soseki in the Meiji period, beginning with the highly famous opening lines: 'Approach everything rationally, and you become harsh. Pole along the stream of emotion, and you are swept away. Assert your will, and you are constrained. In any case, this human world is a difficult place to live.' The protagonist, a traveling artist, climbs a mountain path to escape the hassles of this difficult secular world and play in the aesthetic realm of 'non-human sentiment' (hi-ninjo) amidst nature.",
    "japanese": "夏目漱石の「智に働けば角が立つ…」のあまりにも高名な書き出しで知られる『草枕』。世俗を離れて芸術のユートピア「非人情」の美を求める画家の山越えの物語です。",
    "explanation": {
      "en": "The passage details the famous opening text representing the three lessons: '智に(ちに)働けば(はたらけば)角が(かどが)立つ(たつ)...情に(じょうに)棹させば(さおさせば)流される(ながされる)...意地を(いじお)通せば(とおせば)窮屈だ(きゅうくつだ)...'.",
      "ja": "文章の中に「智に働けば角が立つ。情に棹させば流される。意地を通せば窮屈だ。兎角に人の世は住みにくい」とあります。"
    }
  },
  {
    "id": "gr_n1_127",
    "type": "reading",
    "category": "graded_reader",
    "passage": "画家は(がかは)山奥の(やまおくの)静かな(しずかな)温泉宿(おんせんやど)・那古井(なごい)に到着し(とうちゃくし)、そこで(そこで)現実の(げんじつの)人間関係の(にんげんかんけいの)ドロドロした(どろどろした)感情に(かんじょうに)巻き込まれず(まきこまれず)、すべてを(すべてお)画の(えの)「客観的な(きゃっかんてきな)素材(そざい)」としてのみ見る(みる)という「非人情(ひにんじょう)」の実験を(じっけんお)開始した(かいしした)。画家にとって(画家にとって)芸術とは(芸術とは)、現実の(げんじつの)苦しみや(くるしみや)怒りを(いかりお)美的な(びてきな)超然とした(ちょうぜんとした)態度で(たいどで)包み込み(つつみこみ)、鑑賞する(かんしょうする)ための「精神の(せいしんの)避難所(ひなんじょ)」であったのだった。",
    "pronunciation": "がか は やまおく の しずかな おんせんやど なごい に とうちゃく し、そこで げんじつ の にんげんかんけい の どろどろした...",
    "question": "那古井の温泉宿に到着した画家にとって、芸術とは現実に対してどのような役割を果たすものでしたか。",
    "answers": ["現実の感情に巻き込まれず、美的に超然として鑑賞するための精神の避難所"],
    "wrong_answers": ["『放浪記(ほうろうき)』の(の)ように「女給や工場労働に従事して、一日数銭のパンを買うための実生活の糧」", "『外科室(げかしつ)』の(の)ように「麻酔なしでメスを胸部に突き刺して手術を行い、愛を告白して急死するための舞台」", "『山椒魚(さんしょううお)』の(の)ように「棲家である岩屋の出入り口を体で塞いで、蛙を何年も閉じ込めておくための牢獄」"],
    "english": "The artist arrived at a quiet hot spring inn called Nagoi deep in the mountains, starting an experiment of 'hi-ninjo' (non-human sentiment) where he avoided being drawn into the messy, realistic emotions of human relations and viewed everything solely as 'objective materials' for painting. To the artist, art was a 'sanctuary of the mind' to wrap real-world suffering and anger in an aesthetically aloof attitude and appreciate it.",
    "japanese": "画家は那古井の宿で、現実の俗情に巻き込まれずにすべてをキャンバスの絵の具や景色として眺める「非人情」という美の実験を企てます。",
    "explanation": {
      "en": "To the artist, art served as a sanctuary to objectively appreciate reality without emotional entanglement: 'すべてを(すべてお)画の(えの)「客観的な(きゃっかんてきな)素材(そざい)」としてのみ見る...「精神の(せいしんの)避難所(ひなんじょ)」であった...'.",
      "ja": "文章の中に「すべてを画の『客観的な素材』としてのみ見るという『非人情』の実験を開始した。画家にとって芸術とは...鑑賞するための『精神の避難所』であった」とあります。"
    }
  },
  {
    "id": "gr_n1_128",
    "type": "reading",
    "category": "graded_reader",
    "passage": "那古井の(なごいの)宿には(やどには)、離婚して(りこんして)実家に(じっかに)戻ってきた(もどってきた)美しいが(うつくしいが)どこか(どこか)世間の(せけんの)常識を(じょうしきお)超越した(ちょうえつした)不思議な(ふしぎな)女性・那美が(なみが)いた。彼女は(かのじょは)画家の(がかの)部屋の(へやの)前に(まえに)突如(とつじょ)現れては(あらわれては)謎めいた(なぞめいた)行動を(こうどうお)とり、画家を(がかお)からかった。那美は(なみは)周囲から(しゅういから)「狂って(くるって)いる」と噂されて(うわさされて)いたが、画家は(がかは)彼女の(かのじょの)なかに(なかに)「オフィーリア(おふぃーりあ)」のような(ような)西洋的で(せいようてきで)詩的な(してきな)「幻想美(げんそうび)」を見出し(みいだし)、彼女を(かのじょお)画に(えに)描きたい(えがきたい)と強く(つよく)渇望する(かつぼうする)ようになるのだった。",
    "pronunciation": "なごい の やど には、りこん して じっか に もどってきた うつくしい が どこか せけん の じょうしき を ちょうえつ した...",
    "question": "画家は、那古井の宿の謎めいた女性・那美の姿の中に、どのような絵画的な「美」を見出しましたか。",
    "answers": ["「オフィーリア」のような西洋的で詩的な「幻想美」"],
    "wrong_answers": ["『痴人の愛(ちじんのあい)』の(の)「ナオミ」のような、ダンスと英語を習って家計を浪費するモダンガールの「肉体美」", "『曾根崎心中(そねざきしんじゅう)』の(の)「お初」のような、曾根崎の森の松の木の下で剃刀で喉を突く「心中美」", "『無法地帯(むほうちたい)』の(の)「博光丸」のように、糞壺と呼ばれる船底でカニの缶詰を作る「労働美」"],
    "english": "At the Nagoi inn was Nami, a beautiful yet mysterious woman who had divorced and returned to her family home, somewhat transcending the common sense of the world. She suddenly appeared in front of the artist's room, acting enigmatically and teasing him. Although Nami was rumored to be 'mad' by those around her, the artist discovered in her a Western, poetic 'fantasy beauty' like 'Ophelia' and strongly craved to paint her.",
    "japanese": "宿の主人である出戻りのじゃじゃ馬娘・那美は、画家の前に突如現れては翻弄します。画家は彼女に、ミレーの絵画に描かれるオフィーリアの面影を重ね合わせます。",
    "explanation": {
      "en": "The artist recognized an Ophelia-like poetic beauty in Nami: '那美の(なみの)なかに(なかに)「オフィーリア(おふぃーりあ)」のような(ような)西洋的で(せいようてきで)詩的な(してきな)「幻想美(げんそうび)」を見出し(みいだし)...'.",
      "ja": "文章の中に「画家は彼女のなかに『オフィーリア』のような西洋的で詩的な『幻想美』を見出し、彼女を画に描きたいと強く渇望するようになるのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_129",
    "type": "reading",
    "category": "graded_reader",
    "passage": "しかし、画家は(がかは)那美を(なみお)画に(えに)描こう(えがこう)とするたびに(するたびに)、どうしても(どうしても)傑作(けっさく)として完成(かんせい)させることができなかった。なぜなら(なぜなら)、那美の(なみの)美しさは(うつくしさは)完璧だった(かんぺきだった)が、彼女の(かのじょの)表情(ひょうじょう)には(には)「ある重要な(あるじゅうような)感情(かんじょう)」が欠けて(かけて)いたからである。それは、現実の(げんじつの)人間の(にんげんの)悲しみや(かなしみや)他者への(たしゃへの)深い共感から(ふかいきょうかんから)生まれる(うまれる)「憐れみ(あわれみ)」の表情だった。那美の(なみの)強気で(つよきで)冷ややかな(ひややかな)美のなかには(びのなかには)、「憐れみ(あわれみ)」が一切(いっさい)存在しない(そんざいしない)ため、画は(えは)未完成の(みかんせいの)まま(まま)留まっていた(とどまっていた)。",
    "pronunciation": "しかし、がか は なみ を え に えがこう とする たびに、どうしても けっさく として かんせい させることができなかった。",
    "question": "画家が那美の肖像画を傑作として完成させられなかった、那美の表情に欠けていた「重要な感情」とは何でしたか。",
    "answers": ["現実の悲しみや共感から生まれる「憐れみ」の感情"],
    "wrong_answers": ["『黒蜥蜴(くろとかげ)』の(の)ように「エジプトの星という巨大な宝石を盗むための狂おしい『強欲』の感情」", "『耳なし芳一(みみなしほういち)』の(の)ように「般若心経を書き忘れた耳を亡霊にちぎり取られる『恐怖』の感情」", "『蟹工船(かにこうせん)』の(の)ように「極寒の海でストライキを敢行して支配を打破しようとする『怒り』の感情」"],
    "english": "However, whenever the artist tried to paint Nami, he could not complete it as a masterpiece. This was because although Nami's beauty was flawless, 'a certain crucial emotion' was missing from her expression. It was the expression of 'pity' (awaremi) born of real human sorrow and deep empathy for others. In Nami's strong and cold beauty, 'pity' did not exist at all, leaving the painting incomplete.",
    "japanese": "那美の美は完璧ながら、その強情な表情には、人間の深淵に宿るべき「憐れみ（慈愛・同情）」が不足しており、画家は彼女の傑作画を描きあぐねていました。",
    "explanation": {
      "en": "The missing piece to complete the painting was the expression of pity: '那美の(なみの)表情(ひょうじょう)には...「憐れみ(あわれみ)」の表情だった...画は(えは)未完成の(みかんせいの)まま(まま)...'.",
      "ja": "文章の中に「彼女の表情には『ある重要な感情』が欠けていたからである。それは、現実の人間の悲しみや他者への深い共感から生まれる『憐れみ』の表情だった」とあります。"
    }
  },
  {
    "id": "gr_n1_130",
    "type": "reading",
    "category": "graded_reader",
    "passage": "物語の(ものがたりの)結末において(けつまつにおいて)、画家と(がかと)那美は(なみは)、日露戦争の(にちろせんそうの)戦地へと(せんちへと)旅立つ(たびだつ)那美の(なみの)従弟の(いとこの)久一を(きゅういちお)見送る(みおくる)ために駅へ(えきへ)行った。そこで(そこで)那美は(なみは)、見送りの(みおくりの)人混みの(ひとごみの)なかで(なかで)、落ちぶれて(おちぶれて)満州へ(まんしゅうへ)渡る(わたる)元夫の(もとおっとの)悲惨な(ひさんな)姿を一瞬(いっしゅん)目撃した(もくげきした)。その瞬間(そのしゅんかん)、那美の(なみの)顔に(かおに)かつてない(かつてない)深い「憐れみ(あわれみ)」の表情が(ひょうじょうが)浮かび上がった(うかびあがった)。それを見た(みた)画家は(がかは)、「それだ！ それで画が(えが)描ける(えがける)！」と心の中で(こころのなかで)狂喜した(きょうきした)のだった。「非人情(ひにんじょう)」の画家が(がかご)、現実の( げんじつの)「人間的な(にんげんてきな)憐れみ(あわれみ)」によって(によって)真の(しんの)芸術を(げいじゅつお)完成(かんせい)させる、漱石文学の(そうせきぶんがくの)至高の(しこうの)美しき(うつくしき)大団円(だいだんえん)である。",
    "pronunciation": "ものがたり の けつまつ において、がか と なみ は、にちろせんそう の せんち へと たびだつ なみ の いとこ の きゅういち を...",
    "question": "駅での見送りの際、那美の顔に浮かんだ「憐れみ」の表情を目撃した画家は、どのような芸術的確信を得ましたか。",
    "answers": ["「それだ！ それで画が描ける！」と、真の芸術を完成させる確信を得て狂喜した"],
    "wrong_answers": ["「やはり芸術よりも、満州に渡って兵士としてカニの缶詰を作るべきだ」という確信", "「那美は本当に狂ってしまったから、般若心経を全身に書いて耳をちぎるべきだ」という確信", "「那美と一緒に曾根崎の森の松の木の下で、剃刀で心中して永遠の愛を遂げよう」という確信"],
    "english": "In the story's conclusion, the artist and Nami went to the station to see off Nami's cousin, Kyuichi, who was departing for the battlefields of the Russo-Japanese War. There, amidst the crowds, Nami caught a brief glimpse of the tragic figure of her ruined ex-husband crossing to Manchuria. At that moment, an unprecedented expression of deep 'pity' surfaced on Nami's face. Witnessing this, the artist was overjoyed in his heart, 'That's it! Now I can paint!' A supreme, beautiful conclusion of Soseki's literature, where the 'hi-ninjo' artist completes true art through realistic, human pity.",
    "japanese": "見送りの駅で、零落して満州へ向かう元夫の悲哀を見つめた那美の顔に、宿命の「憐れみ」が兆した瞬間、画家はついに美の極致を捉え、画が完成することを確信します。",
    "explanation": {
      "en": "Upon seeing her display pity for her ex-husband, the artist knew he could finally complete the painting: '那美の(なみの)顔に(かおに)かつてない(かつてない)深い「憐れみ(あわれみ)」の表情が...画家は(がかは)、「それだ！ それで画が(えが)描ける(えがける)！」...'.",
      "ja": "文章の中に「その瞬間、那美の顔にかつてない深い『憐れみ』の表情が浮かび上がった。それを見た画家は、『それだ！ それで画が描ける！』と心の中で狂喜したのだった」とあります。"
    }
  }
];

const story27 = [
  {
    "id": "gr_n1_131",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『痴人の愛(ちじんのあい)』は、大正から(たいしょうから)昭和初期(しょうわしょき)にかけて谷崎潤一郎(たにざきじゅんいちろう)によって書かれた(かかれた)、日本耽美主義文学(にほんたんびしゅぎぶんがく)の(の)金字塔(きんじとう)である。真面目で(まじめで)堅物な(かたぶつな)電気技師の(でんきぎしの)河合譲治は(かわいじょうじは)、カフェで(かふぇで)女給を(じょきゅうお)していた(していた)粗野で(そやで)貧しいが(まずしいが)どこか(どこか)西洋人風の(せいようじんふうの)容姿を持つ(ようしおもつ)十五歳(じゅうごさい)の少女・ナオミに出会う(であう)。譲治は(じょうじは)彼女を(かのじょお)引き取り(ひきとり)、「自分の(じぶんの)手で(てで)モダンな(もだんな)理想の(りそうの)西洋風美女に(せいようふうびじょに)育て上げる(そだてあげる)」という奇妙な(きみょうな)共同生活(きょうどうせいかつ)をスタート(すたーと)させるのだった。",
    "pronunciation": "ちじんのあい は、たいしょう から しょうわしょき に かけて たにざきじゅんいちろう によって かかれた...",
    "question": "『痴人の愛』の主人公である河合譲治が、カフェの女給であったナオミを引き取って始めた奇妙な計画とは何でしたか。",
    "answers": ["ナオミを自分の手でモダンで理想的な西洋風の美女に育て上げること"],
    "wrong_answers": ["『草枕(くさまくら)』の(の)ように「那古井の温泉宿の床下に隠れて、非人情の画を描くための実験をすること」", "『曾根崎心中(そねざきしんじゅう)』の(の)ように「お初の足を喉に押し当てて、曾根崎の森の松の木の下で心中すること」", "『蟹工船(かにこうせん)』の(の)ように「博光丸の船底の糞壺で、暴力的な浅川監督に対してストライキを企てること」"],
    "english": "'A Fool's Love' (Chijin no Ai) is a milestone of Japanese aesthetic literature written by Junichiro Tanizaki from the Taisho to the early Showa period. Joji Kawai, a serious and stiff electrical engineer, met Naomi, a crude and poor 15-year-old girl working as a cafe waitress who had a somewhat Western appearance. Joji took her in, starting a strange communal life to 'raise her into a modern, ideal Western-style beauty by his own hands.'",
    "japanese": "谷崎潤一郎の唯美主義・デカダンスを代表する『痴人の愛』。28歳の堅物エンジニア譲治が、カフェで出会った幼いナオミを引き取り、理想の西洋風美女へ調教・育成しようと目論みます。",
    "explanation": {
      "en": "Joji aimed to raise Naomi into his ideal modern Westernized beauty: '河合譲治は(かわいじょうじは)...「自分の(じぶんの)手で(てで)モダンな(もだんな)理想の(りそうの)西洋風美女に(せいようふうびじょに)育て上げる(そだてあげる)」...'.",
      "ja": "文章の中に「譲治は彼女を引き取り、『自分の手でモダンな理想の西洋風美女に育て上げる』という奇妙な共同生活をスタートさせるのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_132",
    "type": "reading",
    "category": "graded_reader",
    "passage": "譲治は(じょうじは)、ナオミに(なおみに)高価な(こうかな)洋服を(ようふくお)買い与え(かいあたえ)、英語や(えいごや)ピアノ(ぴあの)、社交ダンス(しゃこうだんす)を習わせる(ならわせる)など、惜しみなく(おしみなく)大金を(たいきんお)投資した(とうこうした)。ナオミは(なおみは)譲治の(じょうじの)望み通り(のぞみどおり)に、急速に(きゅうそくに)洗練された(せんれんされた)モダンガール(もだんがーる)へと(へと)変貌していく(へんぼうしていく)。しかし(しかし)、譲治が(じょうじが)彼女を(かのじょお)「自分の(じぶんの)人形(にんぎょう)」として愛玩しよう(あいがんしよう)とするあまりに(あまりに)、立場は(たちばは)徐々に(じょじょに)逆転し(ぎゃくてんし)、譲治の(じょうじの)心は(こころは)ナオミの(なおみの)肉体美と(にくたいびと)我がままに(わがままに)完全に(かんぜんに)支配され(しはいされ)始めていく(はじめていく)のだった。",
    "pronunciation": "じょうじ は、なおみ に こうかな ようふく を かいあたえ、えいご や ぴあの、しゃこうだんす を ならわせる...",
    "question": "ナオミを理想の女性にするために投資を重ねた譲治ですが、その後、二人の関係はどうなり始めましたか。",
    "answers": ["立場が徐々に逆転し、譲治の心がナオミの肉体美と我がままに完全に支配され始めた"],
    "wrong_answers": ["『耳なし芳一(みみなしほういち)』の(の)ように「ナオミの全身に般若心経を書き、耳だけをちぎり取る関係になり始めた」", "『外科室(げかしつ)』の(の)ように「麻酔なしで高峰医師の手術を受け、雅子夫人がその日のうちに絶命する関係になり始めた」", "『暗夜行路(あんやこうろ)』の(の)ように「鳥取県の大山(だいせん)に登って、二人で大自然と一体化する超脱の関係になり始めた」"],
    "english": "Joji invested large sums of money without stint, buying expensive Western clothes for Naomi and having her learn English, piano, and social dance. As Joji wished, Naomi rapidly transformed into a sophisticated modern girl. However, because Joji doted on her too much as 'his doll,' their positions gradually reversed, and Joji's mind began to be completely dominated by Naomi's physical beauty and selfishness.",
    "japanese": "譲治の過剰な投資により、ナオミは妖艶なモダンガールへと成長しますが、歪んだ盲愛のあまり、主従関係は徐々に逆転。譲治はナオミの「奴隷」となり果てていきます。",
    "explanation": {
      "en": "Their dynamic shifted, and Joji became dominated by Naomi's charm and whims: '立場は(たちばは)徐々に(じょじょに)逆転し(ぎゃくてんし)、譲治の(じょうじの)心は(こころは)ナオミの(なおみの)肉体美と(にくたいびと)我がままに(わがままに)完全に(かんぜんに)支配され...'.",
      "ja": "文章の中に「立場は徐々に逆転し、譲治の心はナオミの肉体美と我がままに完全に支配され始めていくのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_133",
    "type": "reading",
    "category": "graded_reader",
    "passage": "成長した(せいちょうした)ナオミは(なおみは)、譲治の(じょうじの)知らない(しらない)ところで(ところで)贅沢な(ぜいたくな)暮らしに(くらしに)耽溺し(たんできし)、さらに(さらに)譲治の(じょうじの)英語教師(えいごきょうし)である(である)外国人(がいこくじん)や、学生の(がくせいの)熊谷ら(くまがいら)無数の(むすうの)若い(わかい)男たちと(おとこたちと)浮気(うわき)を繰り返す(くりかえす)のだった。譲治の(じょうじの)財産を(ざいさんお)貪り(むさぼり)ながら、平然と(へいぜんと)嘘を(うそお)ついて(ついて)裏切り(うらぎり)を重ねる(かさねる)ナオミ(なおみ)。ついに(ついに)不貞の(ふていの)決定的な(けっていてきな)証拠を(しょうこお)掴んだ(つかんだ)譲治は(じょうじは)、激しい(はげしい)屈辱と(くつじょくと)怒りの(いかりの)なかで(なかで)、ナオミを(なおみお)家から(いえから)追い出す(おいだす)ことを決意する(けついする)のだった。",
    "pronunciation": "せいちょう した なおみ は、じょうじ の しらない ところ で ぜいたくな くらし に たんでき し、さらに...",
    "question": "譲治の財産を浪費して成長したナオミが、譲治の裏で繰り返していた卑劣な裏切りとは何でしたか。",
    "answers": ["贅沢な暮らしに耽溺し、複数の若い男たちと平然と浮気を繰り返していたこと"],
    "wrong_answers": ["『蟹工船(かにこうせん)』の(の)ように「浅川監督の暴力に耐えかねて、全員で駆逐艦を乗っ取るストライキを行っていたこと」", "『曾根崎心中(そねざきしんじゅう)』の(の)ように「九平次から預かった大事な不渡り手形を、床下で足の指先で踏み潰していたこと」", "『羅生門(らしょうもん)』の(の)ように「羅生門の二階で死人の髪をむしり取って、カツラを作って大儲けしていたこと」"],
    "english": "Naomi, having grown, indulged in a luxurious lifestyle behind Joji's back, and repeatedly committed infidelities with numerous young men, including Joji's English teacher and a student named Kumagai. While devouring Joji's wealth, Naomi calmly lied and repeated her betrayals. Finally grabbing decisive evidence of her unfaithfulness, Joji, in intense humiliation and anger, resolved to kick Naomi out of the house.",
    "japanese": "美貌に知恵をつけたナオミは、贅沢三昧の末、学生の熊谷や外国人教師ら複数の男たちと奔放な浮気を繰り返し、譲治を平然と騙し続けます。",
    "explanation": {
      "en": "Naomi spent his money and cheated on Joji with several men: '贅沢な(ぜいたくな)暮らしに(くらしに)耽溺し(たんできし)、さらに...無数の(むすうの)若い(わかい)男たちと(おとこたちと)浮気(うわき)を繰り返す(くりかえす)...'.",
      "ja": "文章の中に「成長したナオミは、譲治の知らないところで贅沢な暮らしに耽溺し、さらに譲治の英語教師である外国人や、学生の熊谷ら無数の若い男たちと浮気を繰り返すのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_134",
    "type": "reading",
    "category": "graded_reader",
    "passage": "しかし、ナオミが(なおみが)いない(いない)生活の(せいかつの)なかで(なかで)、譲治は(じょうじは)激しい(はげしい)孤独と(こどくと)、ナオミの(なおみの)妖艶な(ようえんな)肉体への(にくたいへの)強烈な(きょうれつな)飢えに(うえに)苦しんだ(くるしんだ)。しばらくして(しばらくして)、ナオミは(なおみは)悪びれる(わるびれる)様子もなく(ようすもなく)「戻ってきて(もどってきて)あげてもいい(あげてもいい)」と譲治の(じょうじの)前に(まえに)現れる(あらわれる)。彼女の(かのじょの)傲慢で(ごうまんで)冷ややかな(ひややかな)美しさと(うつくしさと)、圧倒的な(あっとうてきな)官能の(かんのうの)前に(まえに)、譲治の(じょうじの)理性を(りせいお)保つ(たもつ)壁は(かべは)木っ端微塵に(こっぱみじんに)崩壊(ほうかい)し、彼は(かれは)ひざまずいて(ひざまずいて)彼女を(かのじょお)迎え入れる(むかえいる)のだった。",
    "pronunciation": "しかし、なおみ が いない せいかつ の なか で、じょうじ は はげしい こどく と、なおみ の ようえんな...",
    "question": "ナオミを追い出した譲治ですが、戻ってきたナオミを前にした際、彼の理性はどうなりましたか。",
    "answers": ["ナオミの妖艶な美しさと官能の前に理性が完全に崩壊し、ひざまずいて迎え入れてしまった"],
    "wrong_answers": ["『坊っちゃん(ぼっちゃん)』の(の)ように「布団の中にイナゴが大量に放たれているのを発見し、大激怒して追い返した」", "『草枕(くさまくら)』の(の)ように「那美の表情に憐れみが足りないことに気づき、非人情の画を描くのを断念した」", "『耳なし芳一(みみなしほういち)』の(の)ように「般若心経を全身に隙間なく書き写し、怨霊の武士から見えないように防いだ」"],
    "english": "However, in a life without Naomi, Joji suffered from intense loneliness and a powerful craving for Naomi's voluptuous body. After a while, Naomi appeared before Joji without any sign of regret, saying 'I might come back to you.' Before her arrogant, cold beauty and overwhelming sensuality, the wall of Joji's rationality collapsed to pieces, and he knelt down to welcome her back.",
    "japanese": "ナオミ無しの孤独に耐えかねた譲治は、戻ってきたナオミの圧倒的な色気と傲慢な美の前に屈服。プライドも理性も全て捨て去り、彼女を迎え入れます。",
    "explanation": {
      "en": "Faced with her returning, Joji's rationality shattered and he surrendered: '彼女の(かのじょの)傲慢で(ごうまんで)冷ややかな(ひややかな)美しさと(うつくしさと)、圧倒的な(あっとうてきな)官能の(かんのうの)前に(まえに)...理性を(りせいお)保つ(たもつ)壁は(かべは)木っ端微塵に(こっぱみじんに)崩壊(ほうかい)...'.",
      "ja": "文章の中に「彼女の傲慢で冷ややかな美しさと、圧倒的な官能の前に、譲治の理性を保つ壁は木っ端微塵に崩壊し、彼はひざまずいて彼女を迎え入れるのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_135",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『痴人の愛(ちじんのあい)』の(の)結末において(けつまつにおいて)、譲治は(じょうじは)ナオミと(なおみと)正式に(せいしきに)結婚(けっこん)したものの、それは(それは)対等な(たいとうな)夫婦関係(ふうふかんけい)ではなく(ではなく)、「ナオミという(なおみという)絶対的(ぜったいてき)女王(じょおう)に(に)仕える(つかえる)忠実な(ちゅうじつな)奴隷(どれい)」としての(としての)生活の(せいかつの)始まりだった。ナオミが(なおみが)他の(ほかの)若い(わかい)男たちと(おとこたちと)遊ぶ(あそぶ)ための(ための)莫大な(ばくだいな)資金を(しきんお)稼ぎ(かせぎ)、彼女に(かのじょに)足蹴に(あしげに)されながら(されながら)も「私は(わたしは)この上なく(このうえなく)幸福だ(こうふくだ)」と恍惚とする(こうこつとする)譲治(じょうじ)の姿は(すがたは)、悪魔的(あくまてき)な肉体の(にくたいの)魅力への(みりょくへの)耽溺と(たんできと)理性の(りせいの)敗北を(はいぼくお)描ききった(えがききった)谷崎文学の(たにざきぶんがくの)究極の(きゅうきょくの)傑作である。",
    "pronunciation": "ちじんのあい の けつまつ において、じょうじ は なおみ と せいしき に けっこん したもの の、それは...",
    "question": "物語の結末において、正式に結婚した二人の関係性と、譲治自身の精神状態はどのようになっていましたか。",
    "answers": ["ナオミを絶対的女王とする忠実な奴隷となり、足蹴にされながらもこの上ない幸福を感じていた"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』の(の)ようにお初の足を自分の喉に押し当てて心中し、名誉を証明した", "『蟹工船(かにこうせん)』の(の)ように浅川監督を殴り倒し、労働時間の短縮を勝ち取って労働争議に勝利した", "『暗夜行路(あんやこうろ)』の(の)ように大自然と完全に一体化し、すべての人間不信から超脱した"],
    "english": "In the conclusion of 'A Fool's Love,' Joji legally married Naomi, but it was not an equal marital relationship; rather, it was the start of a life as a 'faithful slave serving the absolute queen, Naomi.' Earning huge sums of money for Naomi to play with other young men, and even while kicked by her, Joji ecstatically says, 'I am happier than ever.' His figure represents the ultimate masterpiece of Tanizaki's literature, fully depicting the defeat of reason and indulgence in the devilish charms of the flesh.",
    "japanese": "結末において、譲治はナオミの愛人たちとの同居すら認め、彼女の踏み台・下僕となることに無上の快楽を見出します。肉体の誘惑に対する理性の完全敗北を示す名作の終局です。",
    "explanation": {
      "en": "Joji became Naomi's slave, finding happiness in being treated poorly by her: '「ナオミという(なおみという)絶対的(ぜったいてき)女王(じょおう)に(に)仕える(つかえる)忠実な(ちゅうじつな)奴隷(どれい)」としての(としての)生活...足蹴に(あしげに)されながら(されながら)も「私は(わたしは)この上なく(このうえなく)幸福だ(こうふくだ)」...'.",
      "ja": "文章の中に「譲治はナオミと正式に結婚したものの、それは対等な夫婦関係ではなく、『ナオミという絶対的女王に仕える忠実な奴隷』としての生活の始まりだった。ナオミが他の若い男たちと遊ぶための莫大な資金を稼ぎ、彼女に足蹴にされながらも『私はこの上なく幸福だ』と恍惚とする」とあります。"
    }
  }
];

const story28 = [
  {
    "id": "gr_n1_136",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『放浪記(ほうろうき)』は、昭和時代(しょうわじだい)に林芙美子(はやしふみこ)によって書かれた(かかれた)、「私は(わたしは)宿命的に(しゅくめいてきに)放浪者である(ほうろうしゃである)。私は(わたしは)古里を(ふるさとを)持たない(もたない)。私の(わたしの)古里は(ふるさとは)、親の(おやの)行商の(ぎょうしょうの)背中の(せなかの)カゴの(かごの)なかの(なかの)暗い(くらい)夜(よる)であった」というあまりにも叙情的で(じょじょうてきで)劇的な(げきてきな)書き出しで(かきだしで)始まる(はじまる)自伝的小説(じでんてきしょうせつ)である。芙美子は(ふみこは)幼少期から(ようしょうきから)各地を(かくちお)転々とし(てんてんとし)、底辺の(ていへんの)生活の(せいかつの)なかで(なかで)生き抜くための(いきぬくための)強靭な(きょうじんな)生命力を(せいめいりょくお)培った(つちかった)のだった。",
    "pronunciation": "ほうろうき は、しょうわじだい に はやしふみこ によって かかれた、わたし は しゅくめいてき に ほうろうしゃ である...",
    "question": "林芙美子の『放浪記』の有名な書き出しにおいて、彼女は自分の「古里（ふるさと）」をどのような場所であったと表現していますか。",
    "answers": ["親の行商の背中のカゴの中の暗い夜"],
    "wrong_answers": ["『雪国(ゆきぐに)』の(の)ように「国境の長いトンネルを抜けた先の夜の底が白くなった温泉街」", "『草枕(くさまくら)』の(の)ように「智に働けば角が立つ山路を登った先にある那古井の温泉宿」", "『外科室(げかしつ)』の(の)ように「高峰医師が麻酔なしのメスを貴船雅子の胸に突き刺した手術室のベッド」"],
    "english": "'Diary of a Vagabond' (Horoki) is an autobiographical novel written by Fumiko Hayashi in the Showa period, beginning with the highly lyrical and dramatic lines: 'I am a vagabond by fate. I have no hometown. My hometown was the dark night inside the basket on the back of my parents' peddling.' From her childhood, Fumiko moved from place to place, cultivating a tough vitality to survive within the bottom of society.",
    "japanese": "林芙美子の自伝的名作『放浪記』。九州各地を流浪した過酷な幼少期を持ち、「私は宿命的に放浪者である」と宣言する無頼な抒情が満ち溢れた日記体小説です。",
    "explanation": {
      "en": "The passage highlights the famous opening describing her childhood hometown: '私の(わたしの)古里は(ふるさとは)、親の(おやの)行商の(ぎょうしょうの)背中の(せなかの)カゴの(かごの)なかの(なかの)暗い(くらい)夜(よる)であった...'.",
      "ja": "文章の中に「私は宿命的に放浪者である。私は古里を持たない。私の古里は、親の行商の背中のカゴのなかの暗い夜であった」とあります。"
    }
  },
  {
    "id": "gr_n1_137",
    "type": "reading",
    "category": "graded_reader",
    "passage": "大正末期(たいしょうまっき)から昭和初期の(しょうわしょきの)大都会(だいとかい)・東京(とうきょう)へ(へと)流れてきた(ながれてきた)芙美子は(ふみこは)、女給(じょきゅう)や(や)セルロイド工場の(工場の)女工(じょこう)、事務所の(じむしょの)タイピスト(たいぴすと)など(など)をしながら(しながら)、一日数銭の(すうせんの)食費にも(しょくひにも)窮する(きゅうする)極限の(きょくげんの)貧乏生活を(びんぼうせいかつお)送った(おくった)。家賃も(やちんも)払えず(はらえず)アパートを(あぱーとお)追い出され(おいだされ)、毎日(まいにち)飢えと(うえと)寒さに(さむさに)震えながら(ふるえながら)も、彼女は(かのじょは)社会の(しゃかいの)最底辺の(さいていへんの)リアルな(りあるな)人間の(にんげんの)営みを(いとなみお)日記に(にっきに)書き留め(かきとめ)続けたのだった。",
    "pronunciation": "たいしょうまっき から しょうわしょき の だいとかい とうきょう へと ながれてきた ふみこ は、じょきゅう や...",
    "question": "東京へ流れてきた芙美子は、どのような労働に従事し、どのような極限の困窮生活を送っていましたか。",
    "answers": ["女給や工場女工、タイピストなどをし、一日数銭の食費にも窮する生活"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』の(の)ように「醤油屋の奉公人として、親友の九平次から預かった公金を一時的に貸し付ける生活」", "『黒蜥蜴(くろとかげ)』の(の)ように「暗黒街の女王として、エジプトの星という巨大な宝石をクルーザーのアジトに隠す生活」", "『耳なし芳一(みみなしほういち)』の(の)ように「阿弥陀寺の盲目の琵琶法師として、夜な夜な安徳天皇の墓の前で平家物語を歌う生活」"],
    "english": "Arriving in the metropolis of Tokyo from the late Taisho to the early Showa period, Fumiko worked as a cafe waitress, a celluloid factory worker, and an office typist, leading a life of extreme poverty struggling even to find a few cents for daily food. Unable to pay rent and kicked out of apartments, shivering with hunger and cold daily, she continued to write down the realistic activities of humans at the very bottom of society in her diary.",
    "japanese": "上京した芙美子は様々な職業を転々としながら、その日暮らしの極貧生活を送ります。衣食住にも事欠くドン底の日常が、生々しいリアリズムで克明に綴られます。",
    "explanation": {
      "en": "She worked various jobs while barely affording food: '女給(じょきゅう)や(や)セルロイド工場の(工場の)女工(じょこう)...一日数銭の(すうせんの)食費にも(しょくひにも)窮する(きゅうする)極限の(きょくげんの)貧乏生活(びんぼうせいかつ)...'.",
      "ja": "文章の中に「芙美子は、女給やセルロイド工場の女工、事務所のタイピストなどをしながら、一日数銭の食費にも窮する極限の貧乏生活を送った」とあります。"
    }
  },
  {
    "id": "gr_n1_138",
    "type": "reading",
    "category": "graded_reader",
    "passage": "どれほど(どれほど)飢えて(うえて)いても、芙美子の(ふみこの)心は(こころは)決して(けっして)絶望に(ぜつぼうに)屈しなかった(くっしなかった)。彼女は(かのじょは)深夜(しんや)、ろうそくの(ろうそくの)薄暗い(うすぐらい)火のなかで(ひのなかで)「書くこと(かくこと)」に凄まじい(すさまじい)情熱を(じょうねつお)注ぎ続けた(そそぎつづけた)。「私は(わたしは)書くことによって(かくことによって)、この地獄の(じごくの)ような(ような)貧しさと(まずしさと)孤独から(こどくから)抜け出す(ぬけだす)のだ。ペンこそが(ぺんこそが)私の(わたしの)唯一の(ゆいいつの)武器だ(ぶきだ)」と、彼女は(かのじょは)飢えを(うえお)忘れる(わすれる)ように(ように)激しく(はげしく)詩や(しや)原稿を(げんこうお)書きなぐる(かきなぐる)のだった。それは(それは)まさに(まさに)魂の(たましいの)叫び(さけび)だった。",
    "pronunciation": "どれほど うえて いても、ふみこ の こころ は けっして ぜつぼう に くっしなかった。かのじょ は しんや...",
    "question": "極限の飢えと困窮のなかで、芙美子が深夜に「唯一の武器」として凄まじい情熱を注ぎ続けた行為は何でしたか。",
    "answers": ["深夜の薄暗いろうそくの火の中で、詩や小説を書き殴ること"],
    "wrong_answers": ["『山椒魚(さんしょううお)』の(の)ように「岩屋の出入り口に挟まった蛙を、棒で突いていじめること」", "『こころ(kokoro)』の(の)ように「親友の裏切りを悔やみ、剃刀で頸動脈を切り裂いて自殺を図ること」", "『蟹工船(かにこうせん)』の(の)ように「帝国海軍の駆逐艦に対して、赤旗を振って降伏の合図を送ること」"],
    "english": "No matter how starved she was, Fumiko's mind never yielded to despair. Late at night, under the dim light of a candle, she continued to pour her fierce passion into 'writing.' Exclaiming 'By writing, I will escape this hellish poverty and loneliness! The pen is my sole weapon,' she furiously scribbled poetry and manuscripts as if to forget her hunger. It was truly the cry of her soul.",
    "japanese": "どれほど飢えようとも、「書くこと」の執念だけは消えません。薄暗い電灯の下で深夜にペンを握り、自らを救済するための魂の散文を書き殴り続けます。",
    "explanation": {
      "en": "She channeled her pain and hunger into raw writing: '深夜(しんや)、ろうそくの(ろうそくの)薄暗い(うすぐらい)火のなかで(ひのなかで)「書くこと(かくこと)」に凄まじい(すさまじい)情熱(じょうねつ)...激しく(はげしく)詩や(しや)原稿を(げんこうお)書きなぐる(かきなぐる)...'.",
      "ja": "文章の中に「彼女は深夜、ろうそくの薄暗い火のなかで『書くこと』に凄まじい情熱を注ぎ続けた」とあります。"
    }
  },
  {
    "id": "gr_n1_139",
    "type": "reading",
    "category": "graded_reader",
    "passage": "芙美子は(ふみこは)数々の(かずかずの)男たちと(おとこたちと)出会い(であい)、同棲(どうせい)しては(しては)手酷い(てひどい)裏切り(うらぎり)や(や)別れを(わかれお)経験した(けいけんした)。詩人(しじん)を気取る(きどる)男たちの(おとこたちの)身勝手さ(みがってさ)や、女の(おんなの)才能を(さいのうお)嫉妬する(しっとする)態度に(たいどに)深く(ふかく)傷つき(きずつき)ながらも、彼女は(かのじょは)「男に(おとこに)依存して(いぞんして)泣き寝入り(なきねいり)するような(ような)古臭い(ふるくさい)女には(おんなには)絶対にならない(ぜったいにならない)。私は(わたしは)自分の足で(じぶんのあしで)立ち(たち)、自分の(じぶんの)力で(ちからで)運命を(うんめいお)切り開いていく(きりひらいていく)」と、近代的な(きんだいてきな)自己の(じこの)尊厳と(そんげんと)自立を(じりつお)高らかに(たからかに)宣言(せんげん)するのだった。",
    "pronunciation": "ふみこ は かずかず の おとこたち と であい、どうせい しては てひどい うらぎり や わかれ を けいけん した。",
    "question": "身勝手な男たちとの恋愛の破局や裏切りのなかで、芙美子が強く宣言した近代的な自立の意志は何でしたか。",
    "answers": ["男に依存せず、自分の足で立ち、自分の力で運命を切り開くという強い自立の意志"],
    "wrong_answers": ["『痴人の愛(ちじんのあい)』の(の)「譲治」のように「ナオミの忠実な奴隷として、足蹴にされながら恍惚とする意志」", "『曾根崎心中(そねざきしんじゅう)』の(の)「お初」のように「徳兵衛と一緒に曾根崎の森の松の木の下で剃刀で心中する意志」", "『草枕(くさまくら)』の(の)「那美」のように「満州に渡る元夫を見て、一切の憐れみを持たずに嘲笑し続ける意志」"],
    "english": "Fumiko met and lived with various men, only to experience harsh betrayals and breakups. Though deeply hurt by the selfishness of men posing as poets and their jealousy toward women's talent, she proudly declared her modern dignity and independence: 'I will never become an old-fashioned woman who relies on men and cries herself to sleep. I will stand on my own feet and carve out my destiny with my own power.'",
    "japanese": "男たちの身勝手な裏切りや暴力に遭うも、芙美子は決してへこたれません。「男にぶら下がって泣くような女にはならない」と、自立への凄まじい覚悟を叫びます。",
    "explanation": {
      "en": "She resolved to rely solely on herself and build her own destiny: '「男に(おとこに)依存して(いぞんして)...女には(おんなには)絶対にならない(ぜったいにならない)。私は(わたしは)自分の足で(じぶんのあしで)立ち(たち)、自分の(じぶんの)力で(ちからで)運命を(うんめいお)切り開いていく(きりひらいていく)」...'.",
      "ja": "文章の中に「彼女は『男に依存して泣き寝入りするような古臭い女には絶対にならない。私は自分の足で立ち、自分の力で運命を切り開いていく』と、近代的な自己の尊厳と自立を高らかに宣言するのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_140",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ついに(ついに)彼女の(かのじょの)書いた(かいた)『放浪記(ほうろうき)』が(が)世間に(せけんに)認められ(みとめられ)、爆発的な(ばくはつてきな)大ベストセラー(だいべすとせらー)となった。初めて(はじめて)手にする(てにする)多額の(たがくの)原稿料の(げんこうりょうの)お札を(おさつお)前にして(まえにして)、芙美子は(ふみこは)「はたらけど(はたらけど)はたらけど(はたらけど)猶(なお)わが(わが)生活(くらし)楽に(らくに)ならざり(ならざり)」という啄木の(たくぼくの)悲しい(かなしい)短歌を(たんかお)思い出し(おもいだし)ながら、ついに(ついに)運命に(うんめいに)勝利した(しょうりした)喜びと(よろこびと)安堵に(あんどに)涙する(なみだする)のだった。激しい(はげしい)貧困と(ひんこんと)孤独を(こどくお)乗り越え(のりこえ)、自由を(じゆうお)勝ち取った(かちとった)女性の(じょせいの)力強い(ちからづよい)魂を(たましいお)描く、日本文学の(にほんぶんがくの)偉大な(いだいな)金字塔(きんじとう)である。",
    "pronunciation": "ついに かのじょ の かいた ほうろうき が せけん に みとめられ、ばくはつてきな だいべすとせらー となった。",
    "question": "『放浪記』が大ベストセラーとなり、原稿料を手にした芙美子は、どのような短歌を思い出して涙しましたか。",
    "answers": ["石川啄木の「はたらけどはたらけど猶わが生活楽にならざり」という短歌"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』の(の)「この世の名残り、夜も旅、行く野辺の秋の露の消え去る運命」という道行の短歌", "『草枕(くさまくら)』の(の)「智に働けば角が立つ、情に棹させば流される、意地を通せば窮屈だ」という短歌", "『無法地帯(むほうちたい)』の(の)「極寒の海でストライキを敢行して、全員で浅川監督を殴り倒す天罰」という短歌"],
    "english": "Finally, the 'Diary of a Vagabond' she wrote was recognized by the public, becoming an explosive mega-bestseller. Facing the large sum of manuscript fees in cash for the first time, Fumiko cried in joy and relief at finally triumphing over her fate, recalling Takuboku's sad tanka poem: 'No matter how I work, how I work, still my life grows no easier; I gaze at my hands.' A great monument of Japanese literature depicting a woman's powerful soul winning freedom by overcoming severe poverty and loneliness.",
    "japanese": "ついに小説が世に認められ大ベストセラーに。莫大な原稿料を目の前にした芙美子は、かつての飢餓の日々を想起し、運命に克ち誇り高く涙を流す感動のフィナーレです。",
    "explanation": {
      "en": "Fumiko cried with joy upon becoming a bestseller, remembering Takuboku's poem on working to no avail: '芙美子は(ふみこは)「はたらけど(はたらけど)はたらけど(はたらけど)猶(なお)わが(わが)生活(くらし)楽に(らくに)ならざり(ならざり)」という啄木の(たくぼくの)悲しい(かなしい)短歌(たんか)を思い出し...'.",
      "ja": "文章の中に「初めて手にする多額の原稿料のお札を前にして、芙美子は『はたらけどはたらけど猶わが生活楽にならざり』という啄木の悲しい短歌を思い出しながら、ついに運命に勝利した喜びと安堵に涙するのだった」とあります。"
    }
  }
];

const story29 = [
  {
    "id": "gr_n1_141",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『山椒魚(さんしょううお)』は、昭和時代(しょうわじだい)に井伏鱒二(いぶしますじ)によって書かれた(かかれた)、「山椒魚(さんしょううお)は(は)悲しんだ(かなしんだ)。彼は(かれは)その棲家である(すみかである)岩屋の(いわやの)出入り口が(でいりぐちが)狭すぎて(せますぎて)、外へ(そとへ)出られなくなってしまったのだ(でられなくなってしまったのだ)」という非常に(ひじょうに)ユーモラス(ゆーもらす)かつ(および)不条理な(ふじょうりな)状況(じょうきょう)から始まる(はじまる)日本近代短編小説(にほんきんだいたんぺんしょうせつ)の(の)絶対的名作である(ぜったいてきめいさくである)。岩屋の(いわやの)なかで(なかで)二年間(にねんかん)も(も)のんびり暮らして(くらして)いた山椒魚は(さんしょううおは)、ある日(あるひ)自分の(じぶんの)頭が(あたまが)発育しすぎて(はついくしすぎて)出られなくなった(でられなくなった)現実に(げんじつに)直面した(ちょくめんした)のだった。",
    "pronunciation": "さんしょううお は、しょうわじだい に いぶしますじ によって かかれた、さんしょううお は かなしんだ。かれ は その すみか である...",
    "question": "『山椒魚』の冒頭において、山椒魚が悲しみ、かつ愕然としたあまりにも不条理な現実とは何でしたか。",
    "answers": ["二年間暮らすうちに頭が大きくなりすぎ、岩屋の出口が狭くて外へ出られなくなった現実"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』の(の)ように「九平次から預かった借用書が偽物だと言われ、お初の足を喉に押し当てて心中せねばならない現実」", "『蟹工船(かにこうせん)』の(の)ように「カムチャツカの極寒の海で、浅川監督からカニの缶詰加工のストライキを強要される現実」", "『耳なし芳一(みみなしほういち)』の(の)ように「全身に般若心経を書き写したが、両耳にだけ書くのを忘れてちぎり取られる現実」"],
    "english": "'Salamander' (Sanshouo) is an absolute masterpiece of modern Japanese short stories written by Masuji Ibuse in the Showa period, starting from the highly humorous and absurd situation: 'The salamander was sad. He could no longer get out because the entrance to his rock cave home was too narrow.' Having lived leisurely inside the rock cave for two years, the salamander one day confronted the reality that his head had grown too large for him to escape.",
    "japanese": "井伏鱒二のユーモアとペーソスが同居した初期の傑作『山椒魚』。自分の頭が大きくなりすぎ、2年間住み慣れた暗い岩屋の出口から二度と外へ出られなくなった悲劇の開幕です。",
    "explanation": {
      "en": "The salamander realized he was trapped in his cave because his head grew too big: 'その棲家である(すみかである)岩屋の(いわやの)出入り口が(でいりぐちが)狭すぎて(せますぎて)、外へ(そとへ)出られなくなってしまった...'.",
      "ja": "文章の中に「山椒魚は悲しんだ。彼はその棲家である岩屋の出入り口が狭すぎて、外へ出られなくなってしまったのだ...ある日自分の頭が発育しすぎて出られなくなった現実に直面したのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_142",
    "type": "reading",
    "category": "graded_reader",
    "passage": "脱出を(だっしゅつお)図る(はかる)がどうしても(どうしても)岩屋から(いわやから)抜け出せない(ぬけだせない)山椒魚は(さんしょううおは)、「俺は(おれは)一生(いっしょう)この暗闇の(くらやみの)なかで(なかで)生きていく(いきいていく)しかないのか」と激しい(はげしい)孤独と(こどくと)絶望に(ぜつぼうに)襲われた(おそわれた)。外を(そとお)優雅に(ゆうがに)泳ぎ回る(およぎまわる)メダカたちや、渦巻く(うずまく)水流を(すいりゅうお)楽しげに(たのしげに)浮遊する(ふゆうする)小さな(ちいさな)水生昆虫(すいせいこんちゅう)の姿を見つめながら(みつめながら)、山椒魚は(さんしょううおは)彼らに(かれらに)対して(たいして)激しい(はげしい)羨望(せんぼう)と(と)ねじくれた(ねじくれた)怒りを(いかりお)募らせていく(つのらせていく)のだった。",
    "pronunciation": "だっしゅつ を はかる が どうしても いわや から ぬけだせない さんしょううお は、おれ は いっしょう この くらやみ の なか で...",
    "question": "岩屋に閉じ込められた山椒魚は、外の水中を自由に動くメダカや昆虫たちを見て、どのような感情を募らせましたか。",
    "answers": ["自由な生き物たちに対する激しい羨望と、ねじくれた暗い怒り"],
    "wrong_answers": ["『放浪記(ほうろうき)』の(の)ように「ペンを唯一の武器にして、深夜にろうそくの火で詩を書きなぐるための情熱」", "『外科室(げかしつ)』の(の)ように「小石川植物園で一度だけ目を合わせた高峰医師に対する、麻酔なしの手術の合意」", "『草枕(くさまくら)』の(の)ように「那美の表情に憐れみが浮かんだのを見て、真の非人情の芸術を完成させるための歓喜」"],
    "english": "Attempting to escape but utterly unable to slip out of the rock cave, the salamander was seized by intense loneliness and despair, 'Must I live in this darkness for the rest of my life?' Watching the small fish swimming gracefully outside and the tiny aquatic insects floating happily in the swirling currents, the salamander harbored intense envy and twisted anger toward them.",
    "japanese": "外を自由に泳ぎ回る小魚やエビたちを羨み、己の不運を呪うあまり、山椒魚の心はしだいに醜い嫉妬と怨嗟に歪んでいきます。",
    "explanation": {
      "en": "The trapped salamander felt deep envy and bitter anger toward free creatures: '外を(そとお)優雅に(ゆうがに)泳ぎ回る(およぎまわる)メダカたち...彼らに(かれらに)対して(たいして)激しい(はげしい)羨望(せんぼう)と(と)ねじくれた(ねじくれた)怒り(いかり)...'.",
      "ja": "文章の中に「外を優雅に泳ぎ回るメダカたちや、渦巻く水流を楽しげに浮遊する小さな水生昆虫の姿を見つめながら…山椒魚は彼らに対して激しい羨望とねじくれた怒りを募らせていくのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_143",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある日(あるひ)、岩屋の(いわやの)なかに(なかに)一匹の(いっぴきの)「蛙(かえる)」が(が)うっかり迷い込んで(まよいこんで)きた。山椒魚は(さんしょううおは)、「ちょうどいい(ちょうどいい)！ お前も(おまえも)俺と(おれと)同じ(おなじ)地獄を(じごくお)味わえ(あじわえ)！」と、自分の(じぶんの)大きな(おおきな)体で(からだで)岩屋の(いわやの)出入り口を(でいりぐちお)完全に(かんぜんに)塞ぎ(ふさぎ)、蛙が(かえるが)外へ(そとへ)逃げ出す(にげだす)のを悪意を(あくいお)持って(もって)妨害した(ぼうがいした)のだった。こうして(こうして)、山椒魚によって(によって)岩屋に(いわやに)強制的に(きょうせいてきに)閉じ込められた(とじこめられた)蛙との(かえるとの)間で(あいだで)、不条理で(ふじょうりで)気まずい(きまずい)二匹の(にひきの)監禁生活(かんきんせいかつ)が始まってしまうのだった(はじまってしまうのだった)。",
    "pronunciation": "あるひ、いわや の なか に いっぴき の かえる が うっかり まよいこんできた。さんしょううお は、ちょうどいい...",
    "question": "岩屋に迷い込んできた蛙に対し、悪意を抱いた山椒魚はどのような極めて意地悪な行動をとりましたか。",
    "answers": ["大きな体で岩屋の出入り口を完全に塞ぎ、蛙を外へ逃がさずに閉じ込めたこと"],
    "wrong_answers": ["『曾根崎心中(そねざきしんじゅう)』の(の)ように「お初の足を喉に押し当てて、心中する覚悟があるかを問い詰めたこと」", "『耳なし芳一(みみなしほういち)』の(の)ように「蛙の全身に般若心経の経文を書き、耳だけを忘れてちぎり取ったこと」", "『痴人の愛(ちじんのあい)』の(の)ように「高価な洋服を買い与えて、英語や社交ダンスを教えてモダンな蛙にしたこと」"],
    "english": "One day, a single frog accidentally wandered into the rock cave. The salamander muttered, 'Perfect! You too shall taste the same hell as me!' and completely blocked the entrance of the cave with his huge body, maliciously preventing the frog from escaping. In this way, an absurd and awkward life of confinement began between the two creatures, with the frog forced into the cave by the salamander.",
    "japanese": "そこへ飛び込んできた一匹のカエル。山椒魚は「お前もこの地獄の孤独を味わえ」とばかりに、出口をふさいでカエルを閉じ込め、不毛な監禁の連帯関係を強要します。",
    "explanation": {
      "en": "The salamander blocked the exit, locking the frog inside: '大きな(おおきな)体で(からだで)岩屋の(いわやの)出入り口を(でいりぐちお)完全に(かんぜんに)塞ぎ(ふさぎ)、蛙が(かえるが)外へ(そとへ)逃げ出す(にげだす)のを悪意(あくい)を持って妨害(ぼうがい)...'.",
      "ja": "文章の中に「山椒魚は、『ちょうどいい！ お前も俺と同じ地獄を味わえ！』と、自分の大きな体で岩屋の出入り口を完全に塞ぎ、蛙が外へ逃げ出すのを悪意を持って妨害したのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_144",
    "type": "reading",
    "category": "graded_reader",
    "passage": "閉じ込められた(とじこめられた)蛙は(かえるは)激怒し(げきどし)、「ここを(ここお)通せ(とおせ)！」と叫んだ(さけんだ)が、山椒魚は(さんしょううおは)「絶対に通さない(ぜったいにとおさない)！」と言い張って(いいはって)拒否した(きょひした)。二匹は(にひきは)岩屋の(いわやの)狭い(せまい)空間で(くうかんで)、何日も(なんにちも)何ヶ月も(なんかげつも)お互いを(おたがいお)激しく(はげしく)罵り合い(ののしりあい)、意地を(いじお)張り続けた(はりつづけた)。しかし(しかし)、時は(ときは)無情に(むじょうに)流れ(ながれ)、二匹は(にひきは)逃げ出す(にげだす)こともできず(できず)、ただひたすら(ひたすら)岩屋の(いわやの)なかで(なかで)衰弱(すいじゃく)していくだけだった。怒りも(いかりも)憎しみも(にくしみも)、時間の(じかんの)経過と(けいかと)共に(ともに)虚しく(むなしく)冷えていく(ひえていく)のだった。",
    "pronunciation": "とじこめられた かえる は げきど し、ここ を とおせ と さけんだ が、さんしょううお は ぜったいに とおさない と...",
    "question": "岩屋に閉じ込められた二匹は、長い時間の中でお互いにどのように過ごし、どうなっていきましたか。",
    "answers": ["狭い空間で激しく罵り合い、意地を張り続けたが、時間の経過と共に衰弱していった"],
    "wrong_answers": ["『蟹工船(かにこうせん)』の(の)ように「一緒に帝国海軍の駆逐艦に対してストライキを宣言し、労働時間の短縮を勝ち取った」", "『黒蜥蜴(くろとかげ)』の(の)ように「エジプトの星という巨大な宝石を奪還し、明智小五郎の前で毒を煽って自決した」", "『草枕(くさまくら)』の(の)ように「那美の表情に憐れみが浮かぶのを待ち、真の非人情の芸術を完成させて脱出した」"],
    "english": "The trapped frog was furious, shouting 'Let me pass!' but the salamander obstinately refused, 'I will never let you pass!' For days and months, the two fiercely cursed each other in the narrow space of the rock cave, asserting their wills. However, time flowed mercilessly, and unable to escape, the two simply continued to weaken within the cave. Their anger and hatred grew vainly cold with the passage of time.",
    "japanese": "「出してくれ」「いや出さぬ」と、狭い岩屋の中で意地を張って罵り合う二匹。しかし出口のない時間の前に、怒りも衰え、ただ飢えと衰弱だけが進んでいきます。",
    "explanation": {
      "en": "They cursed each other but slowly withered as time passed: '二匹は(にひきは)岩屋の(いわやの)狭い(せまい)空間(くうかん)で...お互いを(おたがいお)激しく(はげしく)罵り合い(ののしりあい)...ただひたすら(ひたすら)...衰弱(すいじゃく)していくだけだった...'.",
      "ja": "文章の中に「二匹は岩屋の狭い空間で、何日も何ヶ月もお互いを激しく罵り合い、意地を張り続けた。しかし、時は無情に流れ、二匹は逃げ出すこともできず、ただひたすら岩屋のなかで衰弱していくだけだった」とあります。"
    }
  },
  {
    "id": "gr_n1_145",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『山椒魚(さんしょううお)』の(の)結末において(けつまつにおいて)、ついに(ついに)飢えと(いうえと)衰弱で(すいじゃくで)動けなくなり(うごけなくなり)、死を(しお)覚悟した(かくごした)山椒魚は(さんしょううおは)、目の前の(めのまえの)蛙に(かえるに)「お前は(おまえは)さっきから(さっきから)何を(なにお)考えているのか(かんがえているのか)」と悲しげに(かなしげに)問いかけた(といかけた)。すると(すると)蛙は(かえるは)、「今でも(いまでも)お前を(おまえお)怒ってはいないさ(おこってはいないさ)」と静かに(しずかに)答える(こたえる)のだった。憎しみと(にくしみと)意地の(いじの)果てに(はてに)訪れた(おとずれた)、この極限の(きょくげんの)和解と(わかいと)深い(ふかい)孤独は(こどくは)、今なお多くの(おおくの)読者に(どくしゃに)深い(ふかい)感動と(かんどうと)余韻を(よいんお)残し続けている(のこしつづけている)。",
    "pronunciation": "さんしょううお の けつまつ において、ついに うえ と すいじゃく で うごけなくなり、し を かくご した...",
    "question": "ついに死を覚悟した山椒魚の問いかけに対し、蛙が最期に残した静かで感動的なセリフは何でしたか。",
    "answers": ["「今でもお前を怒ってはいないさ」というセリフ"],
    "wrong_answers": ["「一切は過ぎていきます。これで私はカニの缶詰加工に復帰できます」というセリフ", "「来年の今月今夜の月を、私の涙で曇らせて見せるさ」というセリフ", "「風立ちぬ、いざ生きめやも、お前と一緒に心中する覚悟はあるさ」というセリフ"],
    "english": "In the conclusion of 'Salamander,' finally unable to move from hunger and exhaustion and prepared for death, the salamander sadly asked the frog, 'What have you been thinking about all this time?' The frog quietly replied, 'Even now, I am not angry with you.' This extreme reconciliation and deep loneliness that arrived at the end of hatred and stubbornness continues to leave deep emotion and resonance in many readers.",
    "japanese": "死を直前にして、山椒魚の「お前は今何を考えているのか」という問いに対し、カエルが呟いた「今でもお前を怒ってはいないさ」。憎しみを越えた哀しき和解で幕を閉じます。",
    "explanation": {
      "en": "The frog quietly forgave the salamander at the very end: '蛙は(かえるは)、「今でも(いまでも)お前を(おまえお)怒ってはいないさ(おこってはいないさ)」と静かに(しずかに)答える(こたえる)...'.",
      "ja": "文章の中に「ついに飢えと衰弱で動けなくなり、死を覚悟した山椒魚は、目の前の蛙に『お前はさっきから何を考えているのか』と悲しげに問いかけた。すると蛙は、『今でもお前を怒ってはいないさ』と静かに答えるのだった」とあります。"
    }
  }
];

const story30 = [
  {
    "id": "gr_n1_146",
    "type": "reading",
    "category": "graded_reader",
    "passage": "『風土(ふうど)』は、昭和初期(しょうわしょき)に日本を(にほんお)代表する(だいひょうする)哲学者(てつがくしゃ)・和辻哲郎(わつじてつろう)によって書かれた(かかれた)、気候や(きこうや)自然環境（風土）が(が)人間の(にんげんの)思想や(しそうや)文化(ぶんか)、自己了解の(じこりょうかいの)あり方に(ありかたに)いかなる(いかなる)影響を(えいきょうお)与えるか(あたえるか)を深く(ふかく)考察した(こうさつした)比較文化論・環境哲学の(かんきょうてつがくの)不朽の(ふきゅうの)最高傑作である(さいこうけっさくである)。和辻は(わつじは)、「風土とは(風土とは)単なる(たんなる)客観的な(きゃっかんてきな)自然環境ではなく(しぜんかんきょうではなく)、人間が(にんげんが)自己を(じこお)発見する(はっけんする)ための主観的・歴史的関係の(しゅかんてきれきしてきかんけいの)表現である(ひょうげんである)」と説いたのだった(といたのだった)。",
    "pronunciation": "ふうど は、しょうわしょき に にほん を だいひょう する てつがくしゃ わつじてつろう によって かかれた...",
    "question": "和辻哲郎がその名著『風土』において主張した、「風土」という概念の本当の定義は何ですか。",
    "answers": ["単なる客観的な自然環境ではなく、人間が自己を発見するための主観的・歴史的関係の表現"],
    "wrong_answers": ["『蟹工船(かにこうせん)』の(の)ように「航海法や工場法の適用を受けない、極寒のカムチャツカの無法地帯の監獄」", "『曾根崎心中(そねざきしんじゅう)』の(の)ように「醤油屋の奉公人と遊女が、義理と人情に引き裂かれて心中を遂げる曾根崎の森」", "『耳なし芳一(みみなしほういち)』の(の)ように「阿弥陀寺の盲目の琵琶法師が、無数の鬼火に囲まれて平家物語を歌う安徳天皇の墓地」"],
    "english": "'Climate and Culture' (Fudo) is an immortal masterpiece of comparative cultural theory and environmental philosophy written by the leading Japanese philosopher Tetsuro Watsuji in the early Showa period, deeply examining how climate and natural environment (fudo) influence human thought, culture, and self-understanding. Watsuji asserted, 'Climate is not merely an objective natural environment, but rather an expression of the subjective and historical relationship through which humans discover themselves.'",
    "japanese": "和辻哲郎の代表的倫理学書・文化論『風土』。気候や地理的環境が、そこに暮らす人間の性格や文化、歴史をどう規定するかを「モンスーン」「砂漠」「牧場」の3タイプに分類した画期的な日本思想史の名著です。",
    "explanation": {
      "en": "Watsuji defined climate as a subjective, historical expression rather than just nature: '「風土とは(風土とは)単なる(たんなる)客観的な(きゃっかんてきな)自然環境ではなく(しぜんかんきょうではなく)...主観的・歴史的関係(しゅかんてきれきしてきかんけい)の表現(ひょうげん)...'.",
      "ja": "文章の中に「和辻は、『風土とは単なる客観的な自然環境ではなく、人間が自己を発見するための主観的・歴史的関係の表現である』と説いたのだった」とあります。"
    }
  },
  {
    "id": "gr_n1_147",
    "type": "reading",
    "category": "graded_reader",
    "passage": "和辻は(わつじは)地球上の(ちきゅうじょうの)風土を(ふうどお)三つの(みつの)典型に(てんけいに)分類した(ぶんるいした)。第一の(だいいちの)典型は(てんけいは)、日本を(にほんお)含む(ふくむ)東アジアの(ひがしあじあの)「モンスーン(もんすーん)型」である。この風土は(ふうどは)湿潤で(しつじゅんで)台風や(たいふうや)洪水などの(こうずいなどの)急激な(きゅうげきな)自然の(しぜんの)変化に(へんかに)富んで(とんで)いるため、そこに(そこに)住む人々の(すむひとびとの)性格は(せいかは)自然に対して(しぜんにたいして)「受容的(じゅようてき)かつ(および)忍耐強い(にんたいづよい)」ものとなり、同時に(どうじに)突発的な(とっぱつてきな)感情の(かんじょうの)熱狂を(ねっきょうお)内に秘める(うちにひめる)という特徴を(とくちょうお)持つ(もつ)と分析したのだった(ぶんせきしたのだった)。",
    "pronunciation": "わつじ は ちきゅうじょう の ふうど を みつ の てんけい に ぶんるい した。だいいち の てんけい は...",
    "question": "日本を含むアジアの「モンスーン型」風土において、急激な気候変化がそこに住む人々の性格に与えた特徴は何ですか。",
    "answers": ["自然に対して「受容的かつ忍耐強く」、内に突発的な感情の熱狂を秘める性格"],
    "wrong_answers": ["『痴人の愛(ちじんのあい)』の(の)「譲治」のように「ナオミの肉体美の奴隷となり、足蹴にされながら恍惚とする」性格", "『外科室(げかしつ)』の(の)「貴船雅子」のように「全身麻酔を拒絶し、麻酔なしでメスを突き刺されて死ぬのを幸せとする」性格", "『山椒魚(さんしょううお)』の(の)ように「岩屋の出口に挟まって外へ出られず、迷い込んできた蛙を道連れにして閉じ込める」性格"],
    "english": "Watsuji classified the climates of the earth into three major types. The first type is the 'Monsoon' type of East Asia, including Japan. Because this climate is humid and rich in sudden natural changes such as typhoons and floods, he analyzed that the character of the people living there becomes 'receptive and patient' toward nature, while simultaneously harboring sudden emotional outbursts of passion within.",
    "japanese": "第一のタイプは日本を含む「モンスーン型」。台風や梅雨など湿潤で圧倒的な自然の猛威にさらされるため、アジアの人々は自然に対して「受容的で忍耐強く」、内面的に熱情を秘める気質を持つとします。",
    "explanation": {
      "en": "Monsoon climate breeds a passive yet passionate character due to volatile weather: '「モンスーン(もんすーん)型」...「受容的(じゅようてき)かつ(および)忍耐強い(にんたいづよい)」...突発的な(とっぱつてきな)感情の(かんじょうの)熱狂(ねっきょう)を内に秘める...'.",
      "ja": "文章の中に「第一の典型は、日本を含む東アジアの『モンスーン型』である。この風土は...人々の性格は自然に対して『受容的かつ忍耐強い』ものとなり、同時に突発的な感情の熱狂を内に秘めるという特徴を持つと分析した」とあります。"
    }
  },
  {
    "id": "gr_n1_148",
    "type": "reading",
    "category": "graded_reader",
    "passage": "第二の(だいにの)典型は(てんけいは)、中東や(ちゅうとうや)北アフリカの(きたあふりかの)「砂漠(さばく)型」風土である。この風土は(ふうどは)一切の(いっさいの)湿気や(しっきや)植物の(しょくぶつの)恵みを(めぐみお)拒絶し(きょぜつし)、死と隣り合わせの(しとなりあわせの)乾いた(かわいた)荒野が(こうやが)無限に(むげんに)広がって(ひろがって)いる。そのため、そこに(そこに)生きる(いきる)人々の(ひとびとの)精神は(せいしんは)自然と(しぜんと)激しく(はげしく)対立し(たいりつし)、「対立を(たいりつお)克服する(こくふくする)ための合理的な(ごうりてきな)闘争力(とうそうりょく)」を研ぎ澄まし(とぎすまし)、神を(かみお)唯一の(ゆいいつの)絶対的な(ぜったいてきな)支配者として(しはいしゃとして)仰ぐ(あおぐ)一神教の(いっしんきょうの)文化を(ぶんかお)形成したと(けいせいしたと)和辻は(わつじは)指摘した(してきした)。",
    "pronunciation": "だいに の てんけい は、ちゅうとう や きたあふりか の さばくがた ふうど である。この ふうど は...",
    "question": "一切の湿気を拒絶する「砂漠型」風土は、そこに生きる人々の精神と宗教文化にいかなる影響を与えましたか。",
    "answers": ["自然と激しく対立する合理的な闘争力を研ぎ澄まし、絶対的な一神教文化を形成した"],
    "wrong_answers": ["『放浪記(ほうろうき)』の(の)ように「深夜に薄暗いろうそくの火で詩を書き殴り、石川啄木の短歌を思い出して涙する多神教文化」", "『草枕(くさまくら)』の(の)ように「那美の表情に憐れみが浮かび上がるのを待ち、真の非人情の芸術を完成させる美学文化」", "『無法地帯(むほうちたい)』の(の)ように「博光丸の船底の糞壺で、暴力的な浅川監督に対して労働争議を結成する社会主義文化」"],
    "english": "The second type is the 'Desert' type climate of the Middle East and North Africa. This climate rejects all moisture and the blessings of vegetation, with dry, deadly wastelands spreading infinitely. Consequently, the spirit of the people living there sharply opposes nature, sharpening a 'rational fighting power to overcome opposition,' and forming a monotheistic culture that looks up to God as the sole, absolute ruler.",
    "japanese": "第二のタイプは「砂漠型」。死と隣り合わせの乾燥した荒野ゆえ、人間は自然と闘争せざるを得ず、人間同士の結束や、絶対者（一神教の神）を仰ぐ強固で合理的な意志を育みます。",
    "explanation": {
      "en": "Desert climates demand struggle against nature, fostering monotheistic and rational characteristics: '「砂漠(さばく)型」風土...自然と(しぜんと)激しく(はげしく)対立(たいりつ)し...合理的な(ごうりてきな)闘争力(とうそうりょく)...一神教(いっしんきょう)の文化...'.",
      "ja": "文章の中に「第二の典型は、中東や北アフリカの『砂漠型』風土である。…そのため、そこに生きる人々の精神は自然と激しく対立し、『対立を克服するための合理的な闘争力』を研ぎ澄まし、神を唯一の絶対的な支配者として仰ぐ一神教の文化を形成したと和辻は指摘した」とあります。"
    }
  },
  {
    "id": "gr_n1_149",
    "type": "reading",
    "category": "graded_reader",
    "passage": "第三の(だいさんの)典型は(てんけいは)、ヨーロッパの(よーろっぱの)「牧場(まきば)型」風土である。この風土は(ふうどは)適度な(てきどな)湿気と(しっきと)温暖な(おんだんな)気候を(きこうお)持ち(もち)、雑草が(ざっそうが)生い茂る(おいしげる)ことのない(ない)「支配・管理しやすい(しはいかんりしやすい)従順な(じゅうじゅんな)自然(しぜん)」が特徴である(とくちょうである)。そのため、そこに(そこに)住む(すむ)人々は(ひとびとは)自然を(しぜんお)恐れる(おそれる)ことなく(なく)客観的に(きゃっかんてきに)観察(かんさつ)し、自然を(しぜんお)合理的に(ごうりてきに)制御する(せいぎょする)「近代科学(きんだいかがく)」や「論理的思考(ろんりてきしこう)」を合理主義のもとに(のもとに)発展(はってん)させたのだと(させたのだと)和辻は(わつじは)考察した(こうさつした)。",
    "pronunciation": "だいさん の てんけい は、よーろっぱ の まきばがた ふうど である。この ふうど は...",
    "question": "雑草が生い茂ることのない「牧場型」風土は、ヨーロッパの人々の自然観や学問にいかなる影響を与えましたか。",
    "answers": ["自然を恐れずに客観観察し、合理的に制御する近代科学や論理的思考を発展させた"],
    "wrong_answers": ["『外科室(げかしつ)』の(の)ように「麻酔なしでメスを胸部に突き刺して手術を行い、愛を叫んで急死するロマン主義」", "『曾根崎心中(そねざきしんじゅう)』の(の)ように「お初の足を床下から喉に押し当てて、死出の道行を歩んで心中する悲劇主義」", "『無法地帯(むほうちたい)』の(の)ように「駆逐艦の兵士たちに逮捕されることを恐れ、再び不屈の闘志を持って立ち上がるプロレタリア主義」"],
    "english": "The third type is the 'Meadow' (pasture) type climate of Europe. This climate possesses moderate humidity and a mild temperature, characterized by a 'submissive nature that is easy to dominate and manage,' where weeds do not grow rampant. As a result, the people living there objectively observe nature without fear, developing 'modern science' and 'logical thinking' to rationally control nature based on rationalism.",
    "japanese": "第三のタイプはヨーロッパの「牧場型」。雑草がはびこらず従順で管理しやすい自然環境であるため、人間は自然を恐怖せず、客観的に観察・制御する科学的・論理的思考を発達させました。",
    "explanation": {
      "en": "Meadow climates allowed for easy management of nature, fostering objective science and logic: '「牧場(まきば)型」風土...「支配・管理しやすい(しはいかんりしやすい)従順な(じゅうじゅんな)自然(しぜん)」...合理的に(ごうりてきに)制御(せいぎょ)する「近代科学(きんだいかがく)」や「論理的思考(ろんりてきしこう)」...'.",
      "ja": "文章の中に「第三の典型は、ヨーロッパの『牧場型』風土である。…そのため、そこに住む人々は自然を恐れることなく客観的に観察し、自然を合理的に制御する『近代科学』や『論理的思考』を合理主義のもとに発展させたのだと和辻は考察した」とあります。"
    }
  },
  {
    "id": "gr_n1_150",
    "type": "reading",
    "category": "graded_reader",
    "passage": "結論として(けつろんとして)和辻は(わつじは)、「風土(ふうど)」とは(とは)単に(たんに)人間を(にんげんお)外側から(そとがわから)規定する(きていする)客観的(きゃっかんてき)自然(しぜん)ではなく(ではなく)、人間が(にんげんが)歴史的(れきしてき)・共同社会的(きょうどうしゃかいてき)に自己を(じこお)客観化(きゃっかんか)した「歴史そのもの(れきしそのもの)」であると論じた(ろんじた)。我々は(われわれは)自分たちの(じぶんたちの)属する(ぞくする)風土を(ふうどお)理解する(りかいする)ことによって(によって)初めて(はじめて)、自己の(じこの)本質を(ほんしつお)真に(しんに)了解できる(りょうかいできる)のだという、人間の(にんげんの)存在論的(そんざいろんてき)な深い哲学の(てつがくの)結論は(けつろんは)、今なお現代思想の(げんだいしそうの)なかで(なかで)極めて高い(きわめてたかい)評価を(ひょうかお)受け続けている(うけつづけている)。",
    "pronunciation": "けつろん として わつじ は、ふうど とは たんに にんげん を そとがわ から きてい する...",
    "question": "和辻哲郎が『風土』の結論において論じた、我々人間が自己の本質を本当に理解するための重要な鍵は何ですか。",
    "answers": ["自分たちの属する風土（主観的・歴史的共同体）を正しく理解すること"],
    "wrong_answers": ["『痴人の愛(ちじんのあい)』の(の)ように「ナオミという絶対的女王の忠実な奴隷となり、足蹴にされて恍惚とすること」", "『山椒魚(さんしょううお)』の(の)ように「死を覚悟した際に、蛙から今でも怒ってはいないという和解の言葉を聞くこと」", "『放浪記(ほうろうき)』の(の)ように「飢えと貧困の放浪生活を乗り越え、石川啄木の短歌を思い出して涙を流すこと」"],
    "english": "In conclusion, Watsuji argued that 'climate' is not merely an objective nature defining humans from the outside, but rather 'history itself,' in which humans objectively express themselves historically and communally. His ontological, deep philosophical conclusion—that only by understanding the climate to which we belong can we truly comprehend our own essence—remains highly acclaimed in modern thought.",
    "japanese": "風土とは人間が自らの歴史や共同体社会を表現した「歴史そのもの」であるという結論。自己を知るためには、自らを生んだ風土の精神構造を理解せねばならないとする存在論的倫理学の極致です。",
    "explanation": {
      "en": "We can only understand our essence through our climate and history: '我々は(われわれは)自分たちの(じぶんたちの)属する(ぞくする)風土を(ふうどお)理解する(りかいする)ことによって(によって)初めて(はじめて)、自己の(じこの)本質(ほんしつ)を真に(しんに)了解できる(りょうかいできる)...'.",
      "ja": "文章の中に「我々は自分たちの属する風土を理解することによって初めて、自己の本質を真に了解できるのだという、人間の存在論的な深い哲学の結論」とあります。"
    }
  }
];

// Append them to the cache object under n1
cache.n1['26'] = story26;
cache.n1['27'] = story27;
cache.n1['28'] = story28;
cache.n1['29'] = story29;
cache.n1['30'] = story30;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log("Successfully appended stories 26 to 30 for N1 to cache!");
