import fs from 'fs';

const cacheFile = './graded_readers_generated_cache.json';
const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));

const story37 = [
  {
    "id": "gr_n5_181",
    "type": "reading",
    "category": "graded_reader",
    "passage": "金太郎(きんたろう)は山(やま)の中(なか)で暮(く)らす元気(げんき)な男(おとこ)の子(こ)でした。毎日(まいにち)、山(やま)の動物(どうぶつ)たちと遊(あそ)んでいました。",
    "pronunciation": "きんたろう は やま の なか で くらす げんきな おとこのこ でした。まいにち、やま の どうぶつたち と あそんでいました。",
    "question": "金太郎はどこで暮らしていましたか。",
    "answers": ["山(やま)の中(なか)"],
    "wrong_answers": ["海(うみ)の近く(ちかく)", "大き(おおき)な町(まち)", "学校(がっこう)の中(なか)"],
    "english": "Kintaro was a lively boy who lived in the mountains. Every day, he played with the mountain animals.",
    "japanese": "元気な男の子の金太郎は、山の中で動物たちと毎日遊んで暮らしていました。",
    "explanation": {
      "en": "The passage says '山(やま)の中(なか)で暮(く)らす' (living in the mountains).",
      "ja": "文章の中に「山の中で暮らす」とあります。"
    }
  },
  {
    "id": "gr_n5_182",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある日(ひ)、森(もり)の中で大きな(おおきな)黒い(くろい)熊(くま)に出会い(であい)ました。熊(くま)は金太郎(きんたろう)と相撲(すもう)をして力(ちから)を比べ(くらべ)たいと言(い)いました。",
    "pronunciation": "あるひ、もり の なか で おおきな くろい くま に であいました。くま は きんたろう と すもう を して ちから を くらべたい と いいました。",
    "question": "熊は金太郎と何をしたいと言いましたか。",
    "answers": ["相撲(すもう)"],
    "wrong_answers": ["かけっこ", "かくれんぼ", "美味しい(おいしい)ご飯(ごはん)を食べる(たべる)こと"],
    "english": "One day, he met a large black bear in the forest. The bear said he wanted to test his strength by wrestling (Sumo) with Kintaro.",
    "japanese": "ある日、森で大きな黒い熊に会い、熊は金太郎と相撲で力比べをしたいと言いました。",
    "explanation": {
      "en": "The passage states '熊(くま)は金太郎(きんたろう)と相撲(すもう)をして' (the bear wanted to do Sumo with Kintaro).",
      "ja": "文章の中に「相撲をして力を比べたい」とあります。"
    }
  },
  {
    "id": "gr_n5_183",
    "type": "reading",
    "category": "graded_reader",
    "passage": "金太郎(きんたろう)と熊(くま)は「はっけよい、のこった！」と相撲(すもう)を始め(はじめ)ました。二人(ふたり)とも強かっ(つよかっ)たですが、最後(さいご)に金太郎(きんたろう)が勝ち(かち)ました。",
    "pronunciation": "きんたろう と くま は はっけよい、のこった！ と すもう を はじめました。ふたり とも つよかった です が、さいご に きんたろう が かちました。",
    "question": "相撲はどちらが勝ちましたか。",
    "answers": ["金太郎(きんたろう)"],
    "wrong_answers": ["熊(くま)", "二人(ふたり)とも負(ま)けた", "ウサギ"],
    "english": "Kintaro and the bear started Sumo, calling out 'Hakkeyoi, nokotta!' Both were strong, but in the end, Kintaro won.",
    "japanese": "二人は相撲を始め、どちらも強かったものの、最後に金太郎が勝利しました。",
    "explanation": {
      "en": "The passage says '最後(さいご)に金太郎(きんたろう)が勝ち(かち)ました' (in the end, Kintaro won).",
      "ja": "文章の中に「最後に金太郎が勝ちました」とあります。"
    }
  },
  {
    "id": "gr_n5_184",
    "type": "reading",
    "category": "graded_reader",
    "passage": "熊(くま)は金太郎(きんたろう)の強さ(つよさ)にびっくりして、金太郎(きんたろう)のことが大好(だいす)きになりました。そして、二(ふた)人は一番(いちばん)の友達(ともだち)になりました。",
    "pronunciation": "くま は きんたろう の つよさ に びっくり して、きんたろう の こと が だいすき に なりました。そして、ふたり は いちばん の ともだち に なりました。",
    "question": "熊は相撲のあと、どうなりましたか。",
    "answers": ["金太郎(きんたろう)と一番(いちばん)の友達(ともだち)になった"],
    "wrong_answers": ["怒って(おこって)森(もり)へ逃げ(にげ)た", "泣き(なき)ながら家に(いえに)帰っ(かえっ)た", "相撲(すもう)をもう一度(いちど)した"],
    "english": "The bear was surprised by Kintaro's strength and grew to really like him. And so, the two became best friends.",
    "japanese": "熊は金太郎の強さに驚き、彼のことが大好きになって一番の親友になりました。",
    "explanation": {
      "en": "The passage says '二(ふた)人は一番(いちばん)の友達(ともだち)になりました' (the two became best friends).",
      "ja": "文章の中に「二人は一番の友達になりました」とあります。"
    }
  },
  {
    "id": "gr_n5_185",
    "type": "reading",
    "category": "graded_reader",
    "passage": "金太郎(きんたろう)は熊(くま)の背中(せなか)に乗って(のって)、山(やま)の中(なか)を元気(げんき)に走り回っ(はしりまわっ)ました。山(やま)の動物(どうぶつ)たちはみんな仲良く(なかよく)幸せ(しあわせ)に暮(く)らしました。",
    "pronunciation": "きんたろう は くま の せなか に のって、やま の なか を げんき に はしりまわりました。やま の どうぶつたち は みんな なかよく しあわせ に くらしました。",
    "question": "金太郎はどこに乗りましたか。",
    "answers": ["熊(くま)の背中(せなか)"],
    "wrong_answers": ["木(き)の上(うえ)", "鳥(とり)の背中(せなか)", "馬(うま)の背中(せなか)"],
    "english": "Kintaro rode on the bear's back and ran around the mountains energetically. All the mountain animals lived together in harmony and happiness.",
    "japanese": "金太郎は熊の背中に乗って元気よく走り回り、山の動物たちは皆仲良く幸せに暮らしました。",
    "explanation": {
      "en": "The passage states '熊(くま)の背中(せなか)に乗って(のって)' (riding on the bear's back).",
      "ja": "文章の中に「熊の背中に乗って」とあります。"
    }
  }
];

const story38 = [
  {
    "id": "gr_n5_186",
    "type": "reading",
    "category": "graded_reader",
    "passage": "羊(ひつじ)を守る(まもる)仕事(しごと)をする男(おとこ)の子(こ)がいました。毎日(まいにち)同じ(おなじ)仕事(しごと)で、男(おとこ)の子(こ)はとても退屈(たいくつ)していました。",
    "pronunciation": "ひつじ を ままもる しごと を する おとこのこ が いました。まいにち おなじ しごと で、おとこのこ は とても たいくつ していました。",
    "question": "男の子は毎日どんな仕事をしていましたか。",
    "answers": ["羊(ひつじ)を守る(まもる)仕事(しごと)"],
    "wrong_answers": ["木(き)を切る(きる)仕事(しごと)", "パンを売る(うる)仕事(しごと)", "魚(さかな)を釣る(つる)仕事(しごと)"],
    "english": "There was a boy whose job was to guard the sheep. With the same work every day, the boy was very bored.",
    "japanese": "羊の番をする男の子がいましたが、毎日同じ日常でとても退屈していました。",
    "explanation": {
      "en": "The passage says '羊(ひつじ)を守る(まもる)仕事(しごと)をする' (doing the job of guarding sheep).",
      "ja": "文章の中に「羊を守る仕事をする男の子がいました」とあります。"
    }
  },
  {
    "id": "gr_n5_187",
    "type": "reading",
    "category": "graded_reader",
    "passage": "男(おとこ)の子(こ)は嘘(うそ)をつくことを思いつき(おもいつき)ました。「大変(たいへん)だ！ 狼(おおかみ)が来た(きた)ぞ！」と叫び(さけび)ました。村人(むらびと)たちは驚いて(おどろいて)急いで(いそいで)助け(たすけ)に来(き)ました。",
    "pronunciation": "おとこのこ は うそ を つく こと を おもいつきました。たいへんだ！ おおかみ が きた ぞ！ と さけびました。むらびとたち は おどろいて いそいで たすけ に きました。",
    "question": "男の子は村の人たちに何と言って叫びましたか。",
    "answers": ["「狼(おおかみ)が来た(きた)ぞ！」"],
    "wrong_answers": ["「お金(おかね)が落ち(おち)ているぞ！」", "「お祭り(おまつり)が始まる(はじまる)ぞ！」", "「羊(ひつじ)が逃げ(にげ)たぞ！」"],
    "english": "The boy thought of telling a lie. 'Oh no! A wolf has come!' he shouted. The villagers were startled and rushed to help.",
    "japanese": "男の子はいたずらを思いつき、「狼が来た！」と叫んで、村の人々を驚かせて呼び寄せました。",
    "explanation": {
      "en": "The passage says '「大変(たいへん)だ！ 狼(おおかみ)が来た(きた)ぞ！」と叫び(さけび)ました' (shouted 'Oh no! A wolf has come!').",
      "ja": "文章の中に「狼が来たぞ！と叫びました」とあります。"
    }
  },
  {
    "id": "gr_n5_188",
    "type": "reading",
    "category": "graded_reader",
    "passage": "しかし、そこには狼(おおかみ)はいませんでした。男(おとこ)の子(こ)は「だまされたね！」と大笑い(おおわらい)しました。村人(むらびと)たちは怒って(おこって)帰って(かえって)いきました。",
    "pronunciation": "しかし、そこ には おおかみ は いませんでした。おとこのこ は だまされた ね！ と おおわらい しました。むらびとたち は おこって かえっていきました。",
    "question": "助けに来た村人たちはどうしましたか。",
    "answers": ["怒って(おこって)帰って(かえって)いった"],
    "wrong_answers": ["一緒に(いっしょに)大笑い(おおわらい)した", "羊(ひつじ)を全部(ぜんぶ)買っ(かっ)た", "狼(おおかみ)を探し(さがし)続けた(つづけた)"],
    "english": "However, there was no wolf there. The boy laughed out loud, saying 'You got tricked!' The villagers left in anger.",
    "japanese": "しかし狼はおらず、だまされたと分かった村人たちは怒って帰っていきました。",
    "explanation": {
      "en": "The passage states '村人(むらびと)たちは怒って(おこって)帰って(かえって)いきました' (The villagers left in anger).",
      "ja": "文章の中に「村人たちは怒って帰っていきました」とあります。"
    }
  },
  {
    "id": "gr_n5_189",
    "type": "reading",
    "category": "graded_reader",
    "passage": "次(つぎ)の日(ひ)も、男(おとこ)の子(こ)はまた「狼(おおかみ)だ！」と叫び(さけび)ました。村人(むらびと)たちはまた助け(たすけ)に来(き)ましたが、やっぱり嘘(うそ)でした。村人(むらびと)たちは男(おとこ)の子(こ)の言う(いう)ことを信じ(しんじ)なくなりました。",
    "pronunciation": "つぎ の ひ も、おとこのこ は また おおかみ だ！ と さけびました。むらびとたち は また たすけ に きましたが、やっぱり うそ でした。むらびとたち は おとこのこ の いう こと を しんじなくなりました。",
    "question": "二回目の嘘の後、村人たちはどうなりましたか。",
    "answers": ["男(おとこ)の子(こ)の言う(いう)ことを信じ(しんじ)なくなった"],
    "wrong_answers": ["男(おとこ)の子(こ)にご褒美(ほうび)をあげた", "警察(けいさつ)を呼んだ(よんだ)", "もっと早く(はやく)走る(はしる)練習(れんしゅう)をした"],
    "english": "The next day, the boy shouted 'Wolf!' again. The villagers came to help once more, but it was another lie. The villagers stopped believing what the boy said.",
    "japanese": "翌日も同じ嘘をついたため、村人たちはついに男の子の言うことを信じなくなってしまいました。",
    "explanation": {
      "en": "The passage says '村人(むらびと)たちは男(おとこ)の子(こ)の言う(いう)ことを信じ(しんじ)なくなりました' (The villagers stopped believing what the boy said).",
      "ja": "文章の中に「村人たちは男の子の言うことを信じなくなりました」とあります。"
    }
  },
  {
    "id": "gr_n5_190",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある日(ひ)、本物(ほんもの)の狼(おおかみ)が来(き)ました。男(おとこ)の子(こ)は「本当(ほんとう)に狼(おおかみ)が来た(きた)！」と叫び(さけび)ましたが、誰も(だれも)助け(たすけ)に来(き)ませんでした。男(おとこ)の子(こ)は嘘(うそ)をついたことを後悔(こうかい)しました。",
    "pronunciation": "あるひ、ほんもの の おおかみ が きました。おとこのこ は ほんとう に おおかみ が きた！ と さけびました が、だれ も たすけ に きませんでした。おとこのこ は うそ を ついた こと を こうかい しました。",
    "question": "本物の狼が来たとき、どうして誰も助けに来なかったのですか。",
    "answers": ["また嘘(うそ)だとみんなが思った(おもった)から"],
    "wrong_answers": ["村人(むらびと)がみんな寝て(ねて)いたから", "狼(おおかみ)が村(むら)を襲って(おそって)いたから", "男(おとこ)の子(こ)の声(こえ)が小さかっ(ちいさかっ)たから"],
    "english": "One day, a real wolf came. The boy screamed 'The wolf has really come!' but nobody came to help him. The boy deeply regretted telling lies.",
    "japanese": "ある日、本物の狼が現れましたが、また嘘だと思った村人は誰も助けに来ず、男の子は嘘を後悔しました。",
    "explanation": {
      "en": "Because of his previous lies, the villagers assumed it was another joke. The passage implies they didn't believe him.",
      "ja": "日頃の嘘のせいで、また嘘だと思われて誰も助けに来ませんでした。"
    }
  }
];

const story39 = [
  {
    "id": "gr_n5_191",
    "type": "reading",
    "category": "graded_reader",
    "passage": "大きくて(おおきくて)強い(つよい)ライオンが寝て(ねて)いました。小さな(ちいさな)ネズミがライオンの背中(せなか)を走って(はしって)しまい、ライオンは目を(めを)覚まし(さまし)ました。",
    "pronunciation": "おおきくて つよい らいおん が ねていました。ちいさな ねずみ が らいおん の せなか を はしって しまい、らいおん は め を さましました。",
    "question": "ライオンはどうして目を覚ましましたか。",
    "answers": ["小さな(ちいさな)ネズミが背中(せなか)を走った(はしった)から"],
    "wrong_answers": ["雷(かみなり)が鳴った(なった)から", "お腹(おなか)が空いた(すいた)から", "朝(あさ)になったから"],
    "english": "A big, strong lion was sleeping. A tiny mouse ran across the lion's back, and the lion woke up.",
    "japanese": "眠っていた大きくて強いライオンは、小さなネズミが背中を走ったために目を覚ましてしまいました。",
    "explanation": {
      "en": "The passage says '小さな(ちいさな)ネズミがライオンの背中(せなか)を走って(はしって)しまい' (a tiny mouse ran across the lion's back).",
      "ja": "文章の中に「小さなネズミがライオンの背中を走ってしまい」とあります。"
    }
  },
  {
    "id": "gr_n5_192",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ライオンはネズミを捕まえ(つかまえ)ました。ネズミは「逃がして(にがして)くれたら、いつかあなたを助け(たすけ)ます」と言(い)いました。ライオンは笑い(わらい)ながらネズミを放し(はなし)ました。",
    "pronunciation": "らいおん は ねずみ を つかまえました。ねずみ は にがして くれたら、いつか あなた を たすけます と いいました。らいおん は わらい ながら ねずみ を はなしました。",
    "question": "ネズミは捕まったとき、ライオンに何と言いましたか。",
    "answers": ["「いつかあなたを助け(たすけ)ます」"],
    "wrong_answers": ["「美味しい(おいしい)チーズをあげます」", "「私(わたし)と勝負(しょうぶ)しましょう」", "「ごめんなさい」だけ言(い)った"],
    "english": "The lion caught the mouse. The mouse said, 'If you let me go, I will save you someday.' The lion laughed and let the mouse go.",
    "japanese": "捕まったネズミが「いつか助けます」と言うと、ライオンは面白がって逃がしてあげました。",
    "explanation": {
      "en": "The passage says '「逃がして(にがして)くれたら、いつかあなたを助け(たすけ)ます」と言(い)いました' (If you let me go, I will save you someday).",
      "ja": "文章の中に「いつかあなたを助けますと言いました」とあります。"
    }
  },
  {
    "id": "gr_n5_193",
    "type": "reading",
    "category": "graded_reader",
    "passage": "数日(すうじつ)後(ご)、ライオンは猟師(りょうし)の罠(わな)（大きな(おおきな)網(あみ)）に引っかかり(ひっかかり)ました。ライオンは動け(うごけ)なくなり、「助けて(たすけて)くれ！」と大きな(おおきな)声(こえ)で叫び(さけび)ました。",
    "pronunciation": "すうじつご、らいおん は りょうし の わな（おおきな あみ）に ひっかかりました。らいおん は うごけなくなり、たすけて くれ！ と おおきな こえ で さけびました。",
    "question": "ライオンはどうして動けなくなりましたか。",
    "answers": ["猟師(りょうし)の罠(わな)（網(あみ)）に引っかかった(ひっかかった)から"],
    "wrong_answers": ["病気(びょうき)になったから", "深い(ふかい)穴(あな)に落ちた(おちた)から", "眠く(ねむく)なったから"],
    "english": "A few days later, the lion got caught in a hunter's trap (a big net). The lion couldn't move and roared loudly, 'Help me!'",
    "japanese": "数日後、ライオンは猟師のネット罠にかかって動けなくなり、大声で助けを求めました。",
    "explanation": {
      "en": "The passage states '猟師(りょうし)の罠(わな)（大きな(おおきな)網(あみ)）に引っかかり(ひっかかり)ました' (got caught in a hunter's trap).",
      "ja": "文章の中に「猟師の罠（大きな網）に引っかかりました」とあります。"
    }
  },
  {
    "id": "gr_n5_194",
    "type": "reading",
    "category": "graded_reader",
    "passage": "その声(こえ)を聞いた(きいた)ネズミが走って(はしって)来(き)ました。ネズミは鋭い(するどい)歯(は)で網(あみ)を一生懸命(いっしょうけんめい)噛み切り(かみきり)ました。",
    "pronunciation": "その こえ を きいた ねずみ が はしって きました。ねずみ は するどい は で あみ を いっしょうけんめい かみきりました。",
    "question": "ネズミは何を使って網を切りましたか。",
    "answers": ["鋭い(するどい)歯(は)"],
    "wrong_answers": ["ハサミ", "尖った(とがった)石(いし)", "木の(き)枝(えだ)"],
    "english": "Hearing the roar, the mouse ran over. The mouse nibbled diligently at the net with its sharp teeth and cut it.",
    "japanese": "声を聞きつけたネズミが駆けつけ、鋭い歯でネットを必死に噛み切りました。",
    "explanation": {
      "en": "The passage states 'ネズミは鋭い(するどい)歯(は)で網(あみ)を一生懸命(いっしょうけんめい)噛み切り(かみきり)ました' (chewed the net with its sharp teeth).",
      "ja": "文章の中に「鋭い歯で網を一生懸命噛み切りました」とあります。"
    }
  },
  {
    "id": "gr_n5_195",
    "type": "reading",
    "category": "graded_reader",
    "passage": "網(あみ)が破れて(やぶれて)、ライオンは外(そと)に出る(でる)ことができました。「小さく(ちいさく)ても強い(つよい)友達(ともだち)だね、ありがとう」とライオンはネズミに感謝(かんしゃ)しました。",
    "pronunciation": "あみ が やぶれて、らいおん は そと に でる こと が できました。ちいさくても つよい ともだち だ ね、ありがとう と らいおん は ねずみ に かんしゃ しました。",
    "question": "ライオンはネズミに何と言いましたか。",
    "answers": ["「小さく(ちいさく)ても強い(つよい)友達(ともだち)だね、ありがとう」"],
    "wrong_answers": ["「もう背中(せなか)を走ら(はしら)ないでね」", "「お腹(おなか)が空いた(すいた)から食べ(たべ)ちゃうよ」", "「また明日(あした)遊(あそ)ぼう」"],
    "english": "The net broke, and the lion was able to get out. 'You are a strong friend despite being small. Thank you,' the lion expressed gratitude to the mouse.",
    "japanese": "罠から抜け出せたライオンは、小さなネズミに「小さくても強い友達だ」と心から感謝しました。",
    "explanation": {
      "en": "The passage says '「小さく(ちいさく)ても強い(つよい)友達(ともだち)だね、ありがとう」' (You are a strong friend despite being small. Thank you).",
      "ja": "文章の中に「小さくても強い友達だね、ありがとうとライオンはネズミに感謝しました」とあります。"
    }
  }
];

const story40 = [
  {
    "id": "gr_n5_196",
    "type": "reading",
    "category": "graded_reader",
    "passage": "美しくて(うつくしくて)優しい(やさしい)ベルという女の子(おんなのこ)がいました。ベルは本(ほん)を読む(よむ)ことが大好き(だいすき)で、お父さん(おとうさん)と二人(ふたり)で静か(しずか)に暮(く)らしていました。",
    "pronunciation": "うつくしくて やさしい べる という おんなのこ が いました。べる は ほん を よむ こと が だいすき で、おとうさん と ふたり で しずか に くらしていました。",
    "question": "ベルは何をすることが大好きでしたか。",
    "answers": ["本(ほん)を読む(よむ)こと"],
    "wrong_answers": ["ドレスを着る(きる)こと", "料理(りょうり)をすること", "相撲(すもう)をすること"],
    "english": "There was a beautiful and kind girl named Belle. Belle loved reading books very much, and lived quietly with her father.",
    "japanese": "美しく優しいベルは本を読むことが大好きな女の子で、お父さんと二人で静かに暮らしていました。",
    "explanation": {
      "en": "The passage states 'ベルは本(ほん)を読む(よむ)ことが大好き(だいすき)で' (Belle loved reading books very much).",
      "ja": "文章の中に「ベルは本を読むことが大好きで」とあります。"
    }
  },
  {
    "id": "gr_n5_197",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ある日(ひ)、お父さん(おとうさん)が森(もり)で迷って(まよって)恐ろしい(おそろしい)野獣(やじゅう)の城(しろ)に捕まり(つかまり)ました。ベルはお父さん(おとうさん)の代わりに(かわりに)城(しろ)に残る(のこる)と約束(やくそく)しました。",
    "pronunciation": "あるひ、おとうさん が もり で まよって おそろしい やじゅう の しろ に つかまりました。べる は おとうさん の かわり に しろ に のこる と やくそく しました。",
    "question": "ベルはどうしてお城に残ることになりましたか。",
    "answers": ["お父さん(おとうさん)を助ける(たすける)ため"],
    "wrong_answers": ["お城(しろ)が綺麗(きれい)だったから", "野獣(やじゅう)が怖かっ(こわかっ)たから", "本(ほん)がたくさんあったから"],
    "english": "One day, her father got lost in the forest and was captured in the terrifying Beast's castle. Belle promised to stay in the castle in place of her father.",
    "japanese": "森で迷い野獣の城に捕らえられたお父さんを救うため、ベルは代わりに自分が城に残る約束をしました。",
    "explanation": {
      "en": "Belle traded her freedom for her father's, staying in the castle 'お父さん(おとうさん)の代わりに(かわりに)' (in place of her father) to save him.",
      "ja": "捕まったお父さんを助けるため、ベルは「お父さんの代わりに城に残る」ことを選びました。"
    }
  },
  {
    "id": "gr_n5_198",
    "type": "reading",
    "category": "graded_reader",
    "passage": "最初(さいしょ)は野獣(やじゅう)が怖かっ(こわかっ)たベルですが、一緒(いっしょ)に暮らす(くらす)うちに野獣(やじゅう)の優しい(やさしい)心(こころ)に気づき(きづき)ました。二(ふた)人は毎日(まいにち)楽しく(たのしく)話(はな)しました。",
    "pronunciation": "さいしょ は やじゅう が こわかった べる です が、いっしょ に くらす うち に やじゅう の やさしい こころ に きづきました。ふたり は まいにち たのしく はなしました。",
    "question": "ベルは一緒に暮らすうちに何に気づきましたか。",
    "answers": ["野獣(やじゅう)の優しい(やさしい)心(こころ)"],
    "wrong_answers": ["野獣(やじゅう)の恐ろしい(おそろしい)牙(きば)", "お城(しろ)の宝物(たからもの)", "お父さん(おとうさん)の嘘(うそ)"],
    "english": "At first, Belle was afraid of the Beast, but as they lived together, she noticed the Beast's kind heart. The two spoke happily every day.",
    "japanese": "最初は野獣を恐れていたベルでしたが、共に暮らす中で彼の持つ優しい心に気づき、仲良くなっていきました。",
    "explanation": {
      "en": "The passage says '野獣(やじゅう)の優しい(やさしい)心(こころ)に気づき(きづき)ました' (she noticed the Beast's kind heart).",
      "ja": "文章の中に「野獣の優しい心に気づきました」とあります。"
    }
  },
  {
    "id": "gr_n5_199",
    "type": "reading",
    "category": "graded_reader",
    "passage": "お父さん(おとうさん)が病気(びょうき)だと知った(しった)ベルは、一度(いちど)家に(いえに)帰り(かえり)ました。でも、「必ず(かならず)戻り(もどり)ます」と野獣(やじゅう)に約束(やくそく)しました。",
    "pronunciation": "おとうさん が びょうき だ と しった べる は、いちど いえ に かえりました。でも、かならず もどります と やじゅう に やくそく しました。",
    "question": "ベルはどうして一度家に帰りましたか。",
    "answers": ["お父さん(おとうさん)が病気(びょうき)になったから"],
    "wrong_answers": ["美味しい(おいしい)おにぎりを食べる(たべる)ため", "野獣(やじゅう)と喧嘩(けんか)したから", "パレードを見る(みる)ため"],
    "english": "Learning that her father was ill, Belle returned home once. However, she promised the Beast, 'I will definitely return.'",
    "japanese": "お父さんが病気だと知ったベルは一時帰宅することにしましたが、「必ず戻る」と野獣に約束しました。",
    "explanation": {
      "en": "The passage states 'お父さん(おとうさん)が病気(びょうき)だと知った(しった)ベルは' (Belle, learning her father was sick).",
      "ja": "文章の中に「お父さんが病気だと知ったベルは、一度家に帰りました」とあります。"
    }
  },
  {
    "id": "gr_n5_200",
    "type": "reading",
    "category": "graded_reader",
    "passage": "ベルが城(しろ)に戻る(もどる)と、野獣(やじゅう)が倒れて(たおれて)いました。ベルが「あなたを愛して(あいして)います」と泣く(なく)と、野獣(やじゅう)は美しい(うつくしい)王子様(おうじさま)に変身(へんしん)しました。",
    "pronunciation": "べる が しろ に もどる と、やじゅう が たおれていました。べる が あなた を あいしています と なく と、やじゅう は うつくしい おうじさま に へんしん しました。",
    "question": "ベルが「愛しています」と言うと、野獣はどうなりましたか。",
    "answers": ["美しい(うつくしい)王子様(おうじさま)に変身(へんしん)した"],
    "wrong_answers": ["怒って(おこって)消えた(きえた)", "大きな(おおきな)熊(くま)になった", "パレードを始めた(はじめた)"],
    "english": "When Belle returned to the castle, the Beast was collapsed. As Belle wept saying 'I love you,' the Beast transformed into a beautiful prince.",
    "japanese": "ベルが戻ると野獣は倒れており、ベルが「愛しています」と涙を流すと、野獣は美しい王子様の姿に戻りました。",
    "explanation": {
      "en": "The passage explains '野獣(やじゅう)は美しい(うつくしい)王子様(おうじさま)に変身(へんしん)しました' (the Beast transformed into a beautiful prince).",
      "ja": "文章の中に「野獣は美しい王子様に変身しました」とあります。"
    }
  }
];

cache.n5['37'] = story37;
cache.n5['38'] = story38;
cache.n5['39'] = story39;
cache.n5['40'] = story40;

fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), 'utf8');
console.log("Successfully appended stories 37 to 40 to cache!");
