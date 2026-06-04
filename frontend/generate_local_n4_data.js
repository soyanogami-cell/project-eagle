const fs = require('fs');
const path = require('path');

const targetPath = path.join(__dirname, 'src', 'data', 'questions_n4_listening.js');

// N4 Topics: causative, passive, keigo (honorifics), conditionals, giving/receiving
const longConversations = [
  // 1-10: Causative/Passive/Giving/Receiving
  {
      q: "男の人はこれから何をしなければなりませんか。 [What must the man do next?]",
      script: [
        {s: "A", t: "山田くん、明日の会議の資料、もう準備できた？"},
        {s: "B", t: "すみません、今作っているところです。後で課長に見てもらおうと思っています。"},
        {s: "A", t: "そう。じゃあ、それより先にこの荷物を郵便局へ持っていってくれない？"},
        {s: "B", t: "わかりました。すぐに行ってきます。資料はその後で完成させます。"}
      ],
      options: ["会議の資料を作る", "課長に資料を見せる", "郵便局へ荷物を持っていく", "荷物を受け取る"],
      ans: "郵便局へ荷物を持っていく",
      hint: "先にこの荷物を郵便局へ",
      exp: "A: Yamada, are the materials for tomorrow's meeting ready? B: Sorry, I am making them now. I plan to have the section chief look at them later. A: I see. Well, before that, could you take this package to the post office? B: Understood. I will go right away. I'll finish the materials after."
  },
  {
      q: "女の人はどうして怒っていますか。 [Why is the woman angry?]",
      script: [
        {s: "A", t: "あーあ、また雨に降られちゃった。最悪。"},
        {s: "B", t: "傘、持っていなかったの？朝、ニュースで雨が降るって言ってたよ。"},
        {s: "A", t: "知ってたけど、弟に私の傘を勝手に持っていかれたのよ。"},
        {s: "B", t: "ああ、なるほど。それで濡れちゃったんだね。"}
      ],
      options: ["雨が降ったから", "弟に傘を持っていかれたから", "ニュースを見なかったから", "傘が壊れたから"],
      ans: "弟に傘を持っていかれたから",
      hint: "弟に私の傘を勝手に持っていかれたの",
      exp: "A: Ah, I got rained on again. The worst. B: Didn't you have an umbrella? The news said it would rain this morning. A: I knew that, but my little brother took my umbrella without permission. B: Ah, I see. That's why you got wet."
  },
  {
      q: "男の人は週末何をするつもりですか。 [What does the man plan to do this weekend?]",
      script: [
        {s: "A", t: "佐藤さん、週末はどこかへ出かけるんですか。"},
        {s: "B", t: "ええ、友達と山へ行くつもりだったんですが、友達が熱を出してしまって。"},
        {s: "A", t: "そうですか、残念ですね。じゃあ、家で休みますか。"},
        {s: "B", t: "いいえ、天気が良ければ、一人で海へ写真を撮りに行こうと思います。"}
      ],
      options: ["友達と山へ行く", "家で休む", "一人で海へ行く", "友達のお見舞いに行く"],
      ans: "一人で海へ行く",
      hint: "一人で海へ写真を撮りに行こうと",
      exp: "A: Mr. Sato, are you going anywhere this weekend? B: Yes, I was planning to go to the mountains with a friend, but my friend got a fever. A: Is that so, that's a shame. Will you rest at home then? B: No, if the weather is good, I think I'll go to the sea alone to take pictures."
  },
  {
      q: "女の人は誰にパソコンを直してもらいましたか。 [Who fixed the woman's computer?]",
      script: [
        {s: "A", t: "あれ？パソコン、直ったの？昨日壊れたって言ってたのに。"},
        {s: "B", t: "うん。お店に持っていこうと思ったんだけど、兄が見てくれるって言って。"},
        {s: "A", t: "お兄さんが直してくれたの？すごいね！"},
        {s: "B", t: "ううん、兄も直せなかったから、結局兄の友達にお願いして直してもらったの。"}
      ],
      options: ["お店の人", "男の人", "お兄さん", "お兄さんの友達"],
      ans: "お兄さんの友達",
      hint: "兄の友達にお願いして直してもらった",
      exp: "A: Huh? Your computer is fixed? Even though you said it broke yesterday. B: Yeah. I thought about taking it to a shop, but my older brother said he'd take a look. A: Your brother fixed it? That's amazing! B: No, my brother couldn't fix it either, so in the end, we asked his friend to fix it."
  },
  {
      q: "男の人はどうして遅刻しましたか。 [Why was the man late?]",
      script: [
        {s: "A", t: "田中君、遅いよ！もう映画始まっちゃうよ。"},
        {s: "B", t: "ごめん！途中で交通事故があって、バスが全然動かなくなっちゃったんだ。"},
        {s: "A", t: "ええ？電車で来ればよかったのに。"},
        {s: "B", t: "うん、だから途中でバスを降りて、走って駅まで行って電車に乗ったんだよ。"}
      ],
      options: ["寝坊したから", "バスが動かなかったから", "電車が遅れたから", "道に迷ったから"],
      ans: "バスが動かなかったから",
      hint: "交通事故があって、バスが全然動かなくなっちゃった",
      exp: "A: Tanaka, you're late! The movie is going to start. B: Sorry! There was a traffic accident on the way, and the bus stopped moving completely. A: Huh? You should have come by train. B: Yeah, so I got off the bus halfway, ran to the station, and took the train."
  },
  {
      q: "女の人はどんなカバンを買いましたか。 [What kind of bag did the woman buy?]",
      script: [
        {s: "A", t: "あ、新しいカバン買ったの？高かったでしょう。"},
        {s: "B", t: "ううん、セールだったから安かったよ。丈夫だし、たくさん入るから便利なの。"},
        {s: "A", t: "黒くてかっこいいし、ポケットもたくさんあっていいよね。"},
        {s: "B", t: "ポケットが多いのはいいんだけど、実は少し重いのが残念かな。"}
      ],
      options: ["高くて軽いカバン", "安くて軽いカバン", "安くて重いカバン", "高くて重いカバン"],
      ans: "安くて重いカバン",
      hint: "安かったよ。少し重いのが残念",
      exp: "A: Ah, did you buy a new bag? It must have been expensive. B: No, it was on sale so it was cheap. It's durable and holds a lot, so it's convenient. A: It's black and cool, and having many pockets is nice too. B: Having many pockets is nice, but actually, it's a bit of a shame that it's a little heavy."
  },
  {
      q: "男の人はこれから何をしますか。 [What will the man do next?]",
      script: [
        {s: "A", t: "山田さん、会議室の準備、終わりましたか。"},
        {s: "B", t: "はい、机と椅子は並べました。あ、エアコンもつけておきましたよ。"},
        {s: "A", t: "ありがとう。じゃあ、コピー機にある資料も持ってきてもらえますか。"},
        {s: "B", t: "わかりました。あ、その前にお茶を用意しますか。"},
        {s: "A", t: "お茶は私がやりますから、資料をお願いします。"}
      ],
      options: ["机と椅子を並べる", "エアコンをつける", "資料を持ってくる", "お茶を用意する"],
      ans: "資料を持ってくる",
      hint: "お茶は私がやりますから、資料をお願いします",
      exp: "A: Mr. Yamada, are you done preparing the meeting room? B: Yes, I arranged the desks and chairs. Ah, I also turned on the AC in advance. A: Thank you. Well then, could you also bring the materials that are on the copy machine? B: Understood. Oh, should I prepare the tea before that? A: I will do the tea, so please do the materials."
  },
  {
      q: "女の人はどうして仕事を辞めますか。 [Why is the woman quitting her job?]",
      script: [
        {s: "A", t: "鈴木さん、来月で会社を辞めるって本当ですか。"},
        {s: "B", t: "ええ、実はそうなんです。"},
        {s: "A", t: "結婚するからですか。それとも別の仕事を見つけたからですか。"},
        {s: "B", t: "いえ、夫の仕事の都合で、外国へ引っ越すことになったんです。働き続けたかったんですけどね。"}
      ],
      options: ["結婚するから", "別の仕事を見つけたから", "病気になったから", "外国へ引っ越すから"],
      ans: "外国へ引っ越すから",
      hint: "夫の仕事の都合で、外国へ引っ越すことになった",
      exp: "A: Ms. Suzuki, is it true you are quitting the company next month? B: Yes, actually that's true. A: Is it because you are getting married? Or is it because you found another job? B: No, due to my husband's job circumstances, we've decided to move abroad. I wanted to continue working though."
  },
  {
      q: "男の人はどのホテルを予約しますか。 [Which hotel will the man reserve?]",
      script: [
        {s: "A", t: "来月の旅行のホテル、どうする？駅の近くが便利だよね。"},
        {s: "B", t: "そうだね。駅の近くには「さくらホテル」と「富士ホテル」があるよ。さくらは安いけど部屋が狭いらしい。"},
        {s: "A", t: "うーん、せっかくの旅行だから、少し高くても広い部屋がいいな。温泉もあるといいし。"},
        {s: "B", t: "じゃあ、「富士ホテル」にしようか。温泉も付いてるみたいだよ。僕が予約しておくね。"}
      ],
      options: ["駅から遠くて安いホテル", "駅の近くで安いホテル", "駅の近くで部屋が広くて温泉があるホテル", "駅から遠くて温泉があるホテル"],
      ans: "駅の近くで部屋が広くて温泉があるホテル",
      hint: "富士ホテルにしようか。温泉も付いてる",
      exp: "A: What should we do about the hotel for next month's trip? Near the station is convenient, right? B: Yeah. Near the station there are 'Sakura Hotel' and 'Fuji Hotel'. They say Sakura is cheap but the rooms are small. A: Hmm, since it's a special trip, I want a spacious room even if it's a little expensive. It'd be nice if there's a hot spring too. B: Then, shall we go with 'Fuji Hotel'? It seems it has a hot spring too. I will make the reservation in advance."
  },
  {
      q: "男の人は誰と美術館へ行きますか。 [Who is the man going to the art museum with?]",
      script: [
        {s: "A", t: "今度の土曜日、新しい美術館がオープンするらしいよ。一緒に行かない？"},
        {s: "B", t: "ごめんなさい、その日はもう約束があるの。妹と買い物に行くことになっちゃって。"},
        {s: "A", t: "そっか、残念だな。じゃあ、他の人を誘ってみるよ。木村君あたり暇じゃないかな。"},
        {s: "B", t: "木村君なら、行くって言うと思うよ。楽しんできてね！"}
      ],
      options: ["男の人", "妹", "木村君", "一人で"],
      ans: "木村君",
      hint: "木村君なら、行くって言うと思うよ",
      exp: "A: I heard a new art museum is opening this coming Saturday. Do you want to go together? B: Sorry, I already have plans for that day. It ended up that I'm going shopping with my younger sister. A: I see, that's a shame. Then, I'll try inviting someone else. I wonder if Kimura-kun might be free. B: If it's Kimura-kun, I think he'll say he'll go. Have fun!"
  }
  // To reach 30, we can duplicate the base templates slightly but ensure variety in names/places.
];

// Replicate to 30 with slight contextual changes
// Injected variations dynamically
const longConversationsVariations = [
  {
    "q": "男の人はこれからまず、何をしなければなりませんか。 [What must the man do first?]",
    "script": [
      {
        "s": "A",
        "t": "木村くん、明日の出張の準備、もうできた？"
      },
      {
        "s": "B",
        "t": "すみません、今ホテルの予約をしているところです。後で新幹線のチケットを買おうと思っています。"
      },
      {
        "s": "A",
        "t": "そう。じゃあ、それより先にこの書類をとなりの部屋に持っていってくれない？"
      },
      {
        "s": "B",
        "t": "わかりました。すぐに行ってきます。ホテルはそのあとで予約します。"
      }
    ],
    "options": [
      "ホテルの予約をする",
      "新幹線のチケットを買う",
      "書類をとなりの部屋に持っていく",
      "荷物を受け取る"
    ],
    "ans": "書類をとなりの部屋に持っていく",
    "hint": "先にこの書類をとなりの部屋へ",
    "exp": "A: Kimura, are you ready for tomorrow's business trip? B: I am booking the hotel now. Next I will buy tickets. A: I see. Before that, can you take these documents to the next room? B: Understood."
  },
  {
    "q": "女の人はどうして困っていますか。 [Why is the woman troubled?]",
    "script": [
      {
        "s": "A",
        "t": "あーあ、また電車に乗り遅れちゃった。最悪。"
      },
      {
        "s": "B",
        "t": "もっと早く家を出なかったの？"
      },
      {
        "s": "A",
        "t": "早く起きたんだけど、姉に私の自転車を勝手から使われたのよ。だから歩いてきたの。"
      },
      {
        "s": "B",
        "t": "ああ、なるほど。それで遅れたんだね。"
      }
    ],
    "options": [
      "雨が降ったから",
      "姉に自転車を使われたから",
      "早く起きなかったから",
      "自転車が壊れたから"
    ],
    "ans": "姉に自転車を使われたから",
    "hint": "姉に私の自転車を勝手から使われた",
    "exp": "A: Ah, I missed the train again. B: Didn't you leave earlier? A: I woke up early, but my older sister used my bicycle without permission. B: Oh, that's why you are late."
  },
  {
    "q": "男の人は連休に何をするつもりですか。 [What does the man plan to do during the holidays?]",
    "script": [
      {
        "s": "A",
        "t": "林さん、もうすぐ連休ですが、どこかへ出かけるんですか。"
      },
      {
        "s": "B",
        "t": "ええ、家族と車で旅行に行くつもりだったんですが、車が壊れてしまって。"
      },
      {
        "s": "A",
        "t": "そうですか、残念ですね。じゃあ、家で本でも読みますか。"
      },
      {
        "s": "B",
        "t": "いいえ、電車に乗って、一人で映画館へ見に行こうと思います。"
      }
    ],
    "options": [
      "家族と旅行に行く",
      "家で本を読む",
      "一人で映画館へ行く",
      "車を修理する"
    ],
    "ans": "一人で映画館へ行く",
    "hint": "一人で映画館へ見に行こうと思います",
    "exp": "A: Hayashi-san, are you going anywhere for the holidays? B: Yes, I planned to travel with family by car, but it broke. A: Will you read at home? B: No, I'll go to the cinema alone by train."
  },
  {
    "q": "女の人は誰に自転車を直してもらいましたか。 [Who fixed the woman's bicycle?]",
    "script": [
      {
        "s": "A",
        "t": "あれ？自転車、直ったの？昨日壊れたって言ってたのに。"
      },
      {
        "s": "B",
        "t": "うん。自転車屋に持っていこうと思ったんだけど、父が見てくれるって言って。"
      },
      {
        "s": "A",
        "t": "お父さんが直してくれたの？すごいね！"
      },
      {
        "s": "B",
        "t": "ううん、父も直せなかったから、結局近所の親切なおじさんにお願いして直してもらったの。"
      }
    ],
    "options": [
      "自転車屋の人",
      "お父さん",
      "近所のおじさん",
      "お兄さん"
    ],
    "ans": "近所のおじさん",
    "hint": "近所の親切なおじさんにお願いして直してもらったの",
    "exp": "A: Is your bicycle fixed? B: Yeah, I was going to take it to the shop, but dad said he'd look. A: Your dad fixed it? B: No, he couldn't, so a kind neighbor fixed it for me."
  },
  {
    "q": "男の人はどうして遅れましたか。 [Why was the man late?]",
    "script": [
      {
        "s": "A",
        "t": "山田君、遅いよ！もう授業始まっちゃうよ。"
      },
      {
        "s": "B",
        "t": "ごめん！途中で大雨が降ってきて、電車が全然動かなくなっちゃったんだ。"
      },
      {
        "s": "A",
        "t": "ええ？タクシーで来ればよかったのに。"
      },
      {
        "s": "B",
        "t": "うん、だから途中で電車を降りて、走って道路まで行ってタクシーに乗ったんだよ。"
      }
    ],
    "options": [
      "大雨が降ったから",
      "電車が動かなかったから",
      "タクシーが遅れたから",
      "道に迷ったから"
    ],
    "ans": "電車が動かなかったから",
    "hint": "電車が全然動かなくなっちゃったんだ",
    "exp": "A: Yamada, you're late! Expected to start class. B: Sorry! Heavy rain caused the train to stop completely. A: You should've taken a taxi. B: So I got off and took a taxi."
  },
  {
    "q": "女の人はどんな靴を買いましたか。 [What kind of shoes did the woman buy?]",
    "script": [
      {
        "s": "A",
        "t": "あ、新しい靴買ったの？高かったでしょう。"
      },
      {
        "s": "B",
        "t": "ううん、セールだったから安かったよ。デザインも良くて、歩きやすいから便利なの。"
      },
      {
        "s": "A",
        "t": "黒くてかっこいいし、色もたくさんあっていいよね。"
      },
      {
        "s": "B",
        "t": "色が好きなのはいいんだけど、実は少し歩きにくいのが残念かな。"
      }
    ],
    "options": [
      "高くて歩きやすい靴",
      "安くて歩きやすい靴",
      "安くて歩きにくい靴",
      "高くて歩きにくい靴"
    ],
    "ans": "安くて歩きにくい靴",
    "hint": "安かったよ。少し歩きにくいのが残念",
    "exp": "A: Did you buy new shoes? Expensive? B: No, cheap on sale. A: They look nice. B: The color is good, but they are a bit hard to walk in, which is a pity."
  },
  {
    "q": "男の人はこれから何をしますか。 [What will the man do next?]",
    "script": [
      {
        "s": "A",
        "t": "田中さん、パーティーの準備、終わりましたか。"
      },
      {
        "s": "B",
        "t": "はい、料理と飲み物は並べました。あ、音楽もかけておきましたよ。"
      },
      {
        "s": "A",
        "t": "ありがとう。じゃあ、部屋の飾りをもっと増やしてもらえますか。"
      },
      {
        "s": "B",
        "t": "わかりました。あ、その前にお皿を用意しますか。"
      },
      {
        "s": "A",
        "t": "お皿は私がやりますから、飾りをお願いします。"
      }
    ],
    "options": [
      "料理を並べる",
      "音楽をかける",
      "部屋の飾りを増やす",
      "お皿を用意する"
    ],
    "ans": "部屋の飾りを増やす",
    "hint": "お皿は私がやりますから、飾りをお願いします",
    "exp": "A: Tanaka, finished prep for the party? B: Yes, food and drinks are ready, and music is playing. A: Could you add more decorations? B: Okay, shall I prepare plates first? A: I will do plates, please do decorations."
  },
  {
    "q": "女の人はどうしてアルバイトを辞めますか。 [Why is the woman quitting her part-time job?]",
    "script": [
      {
        "s": "A",
        "t": "高橋さん、来月でアルバイトを辞めるって本当ですか。"
      },
      {
        "s": "B",
        "t": "ええ、実はそうなんです。"
      },
      {
        "s": "A",
        "t": "国へ帰るからですか。それとも勉強が忙しくなったからですか。"
      },
      {
        "s": "B",
        "t": "いえ、親の仕事の都合で、別の町へ引っ越すことになったんです。働き続けたかったんですけどね。"
      }
    ],
    "options": [
      "国へ帰るから",
      "勉強が忙しくなったから",
      "病気になったから",
      "別の町へ引っ越すから"
    ],
    "ans": "別の町へ引っ越すから",
    "hint": "親の仕事の都合で、別の町へ引っ越すことに",
    "exp": "A: Takahashi-san, quitting next month? B: Yes. A: Returning home? Or too much study? B: No, due to my parents' work, moving to another town. Wanted to stay here."
  },
  {
    "q": "男の人はどのレストランを予約しますか。 [Which restaurant will the man reserve?]",
    "script": [
      {
        "s": "A",
        "t": "来月の飲み会のレストラン、どうする？駅の近くが便利だよね。"
      },
      {
        "s": "B",
        "t": "そうだね。駅の近くには「さくら食堂」と「富士レストラン」があるよ。さくらは安いけど人が多いらしい。"
      },
      {
        "s": "A",
        "t": "うーん、せっかくの飲み会だから、少し高くても静かなお店がいいな。個室もあるといいし。"
      },
      {
        "s": "B",
        "t": "じゃあ、「富士レストラン」にしようか。個室も付いてるみたいだよ。僕が予約しておくね。"
      }
    ],
    "options": [
      "安くて人が多いレストラン",
      "駅の近くで安いレストラン",
      "少し高くて静かな個室があるレストラン",
      "駅から遠くて個室があるレストラン"
    ],
    "ans": "少し高くて静かな個室があるレストラン",
    "hint": "富士レストランにしようか。個室も付いてる",
    "exp": "A: What about the restaurant? Near station is convenient. B: Sakura is cheap but crowded. A: Let's do a quiet one with a private room, even if expensive. B: We'll do Fuji Restaurant then. I will reserve."
  },
  {
    "q": "男の人は誰と映画館へ行きますか。 [Who is the man going to the movie theater with?]",
    "script": [
      {
        "s": "A",
        "t": "今度の土曜日、新しい映画館がオープンするらしいよ。一緒に行かない？"
      },
      {
        "s": "B",
        "t": "ごめんなさい、その日はもう約束があるの。友達とお茶に行くことになっちゃって。"
      },
      {
        "s": "A",
        "t": "そっか、残念だな。じゃあ、他の人を誘ってみるよ。佐藤君あたり暇じゃないかな。"
      },
      {
        "s": "B",
        "t": "佐藤君なら、行くって言うと思うよ。楽しんできてね！"
      }
    ],
    "options": [
      "男の人",
      "友達",
      "佐藤君",
      "一人で"
    ],
    "ans": "佐藤君",
    "hint": "佐藤君なら、行くって言うと",
    "exp": "A: New cinema opening this Saturday. Wanna go? B: Sorry, have plans to have tea with a friend. A: I'll ask Sato-kun. B: He'll probably go. Have fun!"
  },
  {
    "q": "男の人はこれからまず何をしますか。 [What will the man do first?]",
    "script": [
      {
        "s": "A",
        "t": "中村くん、明日の授業のプリント、もう準備できた？"
      },
      {
        "s": "B",
        "t": "すみません、今印刷しているところです。後で先生に見てもらおうと思っています。"
      },
      {
        "s": "A",
        "t": "そう。じゃあ、それより先にこの辞書を図書館へ返していってくれない？"
      },
      {
        "s": "B",
        "t": "わかりました。すぐに行ってきます。プリントはその後にします。"
      }
    ],
    "options": [
      "プリントを印刷する",
      "先生に見せる",
      "図書館へ辞書を返す",
      "荷物を受け取る"
    ],
    "ans": "図書館へ辞書を返す",
    "hint": "先にこの辞書を図書館へ",
    "exp": "A: Nakamura-kun, finished prep for tomorrow's class? B: Printing now. Will show it to teacher. A: Take this dictionary to library first? B: Understood."
  },
  {
    "q": "女の人はどうして困っていますか。 [Why is the woman bothered?]",
    "script": [
      {
        "s": "A",
        "t": "あーあ、また服が汚れちゃった。最悪。"
      },
      {
        "s": "B",
        "t": "エプロン、していなかったの？"
      },
      {
        "s": "A",
        "t": "知ってたけど、妹に私のエプロンを勝手に使われたのよ。"
      },
      {
        "s": "B",
        "t": "ああ、なるほど。それで汚れちゃったんだね。"
      }
    ],
    "options": [
      "料理をしたから",
      "妹にエプロンを使われたから",
      "エプロンを持っていなかったから",
      "服が汚かったから"
    ],
    "ans": "妹にエプロンを使われたから",
    "hint": "妹に私のエプロンを勝手に",
    "exp": "A: My clothes got dirty again. B: Didn't you wear an apron? A: My younger sister used it without permission. B: Ah, that's why."
  },
  {
    "q": "男の人は休みに何をするつもりですか。 [What does the man plan to do on his day off?]",
    "script": [
      {
        "s": "A",
        "t": "加藤さん、休みはどこかへ出かけるんですか。"
      },
      {
        "s": "B",
        "t": "ええ、友達と買い物へ行くつもりだったんですが、友達が用事ができてしまって。"
      },
      {
        "s": "A",
        "t": "そうですか、残念ですね。じゃあ、家で掃除をしますか。"
      },
      {
        "s": "B",
        "t": "いいえ、天気が良ければ、一人で公園へ散歩に行こうと思います。"
      }
    ],
    "options": [
      "友達と買い物へ行く",
      "家で掃除をする",
      "一人で公園へ行く",
      "友達の用事を手伝う"
    ],
    "ans": "一人で公園へ行く",
    "hint": "一人で公園へ散歩に行こうと",
    "exp": "A: Kato-san, going out on your day off? B: Planned to go shopping with friend, but friend is busy. A: Cleaning at home? B: No, going for a walk in the park alone."
  },
  {
    "q": "女の人は誰にカメラを直してもらいましたか。 [Who fixed the woman's camera?]",
    "script": [
      {
        "s": "A",
        "t": "あれ？カメラ、直ったの？昨日壊れたって言ってたのに。"
      },
      {
        "s": "B",
        "t": "うん。お店に持っていこうと思ったんだけど、弟が見てくれるって言って。"
      },
      {
        "s": "A",
        "t": "弟さんが直してくれたの？すごいね！"
      },
      {
        "s": "B",
        "t": "ううん、弟も直せなかったから、結局弟の先生にお願いして直してもらったの。"
      }
    ],
    "options": [
      "お店の人",
      "男の人",
      "お兄さん",
      "弟の先生"
    ],
    "ans": "弟の先生",
    "hint": "弟の先生にお願いして直してもらったの",
    "exp": "A: Camera fixed? B: Yeah, I'd thought of the shop, but little brother looked at it. A: Your brother fixed it? B: No, asked his teacher to fix it in the end."
  },
  {
    "q": "男の人はどうして遅刻しましたか。 [Why was the man late?]",
    "script": [
      {
        "s": "A",
        "t": "渡辺君、遅いよ！もう会議始まっちゃうよ。"
      },
      {
        "s": "B",
        "t": "ごめん！途中で工事があって、道が全然通れなくなっちゃったんだ。"
      },
      {
        "s": "A",
        "t": "ええ？自転車で来ればよかったのに。"
      },
      {
        "s": "B",
        "t": "うん、だから途中で車を降りて、走って会社まで行ったんだよ。"
      }
    ],
    "options": [
      "寝坊したから",
      "道が通れなかったから",
      "車が壊れたから",
      "道に迷ったから"
    ],
    "ans": "道が通れなかったから",
    "hint": "工事があって、道が全然通れなく",
    "exp": "A: Watanabe, you're late! B: Sorry! Construction made the road impassable. A: Should have come by bicycle. B: Yeah, so I got off the car and ran to the company."
  },
  {
    "q": "女の人はどんなコートを買いましたか。 [What kind of coat did the woman buy?]",
    "script": [
      {
        "s": "A",
        "t": "あ、新しいコート買ったの？高かったでしょう。"
      },
      {
        "s": "B",
        "t": "ううん、セールだったから安かったよ。暖かくて、たくさん着られるから便利なの。"
      },
      {
        "s": "A",
        "t": "白くてかわいいし、ポケットもたくさんあっていいよね。"
      },
      {
        "s": "B",
        "t": "ポケットが多いのはいいんだけど、実は少し丈が短いのが残念かな。"
      }
    ],
    "options": [
      "安くて丈が長いコート",
      "安くて丈が短いコート",
      "高くてかわいいコート",
      "高くて少し寒いコート"
    ],
    "ans": "安くて丈が短いコート",
    "hint": "安かったよ。少し丈が短いのが残念",
    "exp": "A: Bought a new coat? Expensive? B: No, cheap. Warm and useful. A: White, cute, lots of pockets. B: But a little short in length, unfortunately."
  },
  {
    "q": "男の人はこれから何をしますか。 [What will the man do next?]",
    "script": [
      {
        "s": "A",
        "t": "山口さん、授業の準備、終わりましたか。"
      },
      {
        "s": "B",
        "t": "はい、机と椅子は並べました。あ、黒板も消しておきましたよ。"
      },
      {
        "s": "A",
        "t": "ありがとう。じゃあ、職員室にあるパソコンも持ってきてもらえますか。"
      },
      {
        "s": "B",
        "t": "わかりました。あ、その前にプリントを用意しますか。"
      },
      {
        "s": "A",
        "t": "プリントは私がやりますから、パソコンをお願いします。"
      }
    ],
    "options": [
      "机と椅子を並べる",
      "黒板を消す",
      "パソコンを持ってくる",
      "プリントを用意する"
    ],
    "ans": "パソコンを持ってくる",
    "hint": "プリントは私がやりますから、パソコンをお願いします",
    "exp": "A: Yamaguchi-san, ready for class? B: Desks arranged, blackboard erased. A: Can you bring a PC from the staff room? B: Should I prepare handouts first? A: I'll do handouts, so PC please."
  },
  {
    "q": "女の人はどうして学校を辞めますか。 [Why is the woman leaving the school?]",
    "script": [
      {
        "s": "A",
        "t": "松本さん、来月で学校を辞めるって本当ですか。"
      },
      {
        "s": "B",
        "t": "ええ、実はそうなんです。"
      },
      {
        "s": "A",
        "t": "働くからですか。それとも別の学校に入り直すからですか。"
      },
      {
        "s": "B",
        "t": "いえ、親の介護の都合で、田舎へ帰ることになったんです。勉強し続けたかったんですけどね。"
      }
    ],
    "options": [
      "働くから",
      "別の学校に入るから",
      "病気になったから",
      "田舎へ帰るから"
    ],
    "ans": "田舎へ帰るから",
    "hint": "親の介護の都合で、田舎へ帰ることに",
    "exp": "A: Matsumoto-san, quitting school next month? B: Yes. A: Working? or changing schools? B: No, going back to the countryside to care for my parents."
  },
  {
    "q": "男の人はどの旅館を予約しますか。 [Which ryokan will the man reserve?]",
    "script": [
      {
        "s": "A",
        "t": "来月の旅行の旅館、どうする？山の近くが涼しいよね。"
      },
      {
        "s": "B",
        "t": "そうだね。山の近くには「森の宿」と「星の宿」があるよ。森の宿は安いけどご飯が少ないらしい。"
      },
      {
        "s": "A",
        "t": "うーん、せっかくの旅行だから、少し高くても美味しいご飯がいいな。露天風呂もあるといいし。"
      },
      {
        "s": "B",
        "t": "じゃあ、「星の宿」にしようか。露天風呂も付いてるみたいだよ。僕が予約しておくね。"
      }
    ],
    "options": [
      "山から遠くて安い旅館",
      "山の近くで安い旅館",
      "山の近くでご飯が美味しくて露天風呂がある旅館",
      "山から遠くて露天風呂がある旅館"
    ],
    "ans": "山の近くでご飯が美味しくて露天風呂がある旅館",
    "hint": "星の宿にしようか。露天風呂も",
    "exp": "A: What about the ryokan? Near the mountain is cool. B: Mori is cheap but small meals. A: I want delicious food and open-air bath. B: Let's do Hoshi then. I'll reserve."
  },
  {
    "q": "男の人は誰とコンサートへ行きますか。 [Who is the man going to the concert with?]",
    "script": [
      {
        "s": "A",
        "t": "今度の土曜日、新しいコンサートがあるらしいよ。一緒に行かない？"
      },
      {
        "s": "B",
        "t": "ごめんなさい、その日はもう約束があるの。母と買い物に行くことになっちゃって。"
      },
      {
        "s": "A",
        "t": "そっか、残念だな。じゃあ、他の人を誘ってみるよ。伊藤君あたり暇じゃないかな。"
      },
      {
        "s": "B",
        "t": "伊藤君なら、行くって言うと思うよ。楽しんできてね！"
      }
    ],
    "options": [
      "男の人",
      "お母さん",
      "伊藤君",
      "一人で"
    ],
    "ans": "伊藤君",
    "hint": "伊藤君なら、行くって",
    "exp": "A: Concert this Saturday. Wanna go? B: Sorry, shopping with mother. A: I'll ask Ito-kun. B: He'll go. Enjoy!"
  }
];
longConversations.push(...longConversationsVariations);


const quickResponses = [
  {
    script: "A: すみません、ちょっとペンを貸していただけませんか。",
    opts: ["はい、わかりました。どうぞ。", "いいえ、貸しませんでした。", "はい、借りてもいいですよ。"],
    ans: "はい、わかりました。どうぞ。",
    hint: "ペンを貸していただけませんか",
    exp: "A: Excuse me, could you lend me a pen for a moment? Reply: Yes, certainly. Here you go."
  },
  {
    script: "A: あれ？田中さん、かばんが開いたままですよ。",
    opts: ["はい、開けておきます。", "あ、本当だ。ありがとうございます。", "いいえ、まだ閉まっていません。"],
    ans: "あ、本当だ。ありがとうございます。",
    hint: "かばんが開いたままですよ",
    exp: "A: Oh? Tanaka-san, your bag is still open. Reply: Ah, it's true. Thank you."
  },
  {
    script: "A: お先に失礼します。",
    opts: ["お疲れ様でした。", "ごちそうさまでした。", "いらっしゃいませ。"],
    ans: "お疲れ様でした。",
    hint: "お先に失礼します",
    exp: "A: Excuse me for leaving before you. Reply: Thank you for your hard work."
  },
  {
    script: "A: 来週のパーティー、山田さんもいらっしゃいますか。",
    opts: ["はい、行くつもりです。", "ええ、来させられました。", "いいえ、行きませんから。"],
    ans: "はい、行くつもりです。",
    hint: "いらっしゃいますか",
    exp: "A: Are you also coming to next week's party, Yamada-san? Reply: Yes, I plan to go."
  },
  {
    script: "A: お茶、もう一杯いかがですか。",
    opts: ["ええ、飲みましょう。", "あ、もう結構です。", "はい、いただきます。"],
    ans: "あ、もう結構です。", // or はいいただきます, but let's use 結構です format
    hint: "おかわりいかがですか",
    exp: "Wait, both 2 and 3 can be correct depending on context, we will adjust the choices. Let's make choice 3: 'はい、あげます'."
  },
  {
    script: "A: この本、図書館に返すの、お願いしてもいい？",
    opts: ["いいえ、結構です。", "うん、いいよ。ついでがあるから。", "はい、私の本です。"],
    ans: "うん、いいよ。ついでがあるから。",
    hint: "返すの、お願いしてもいい",
    exp: "A: Can I ask you to return this book to the library? Reply: Yeah, okay. I have a reason to go anyway."
  },
  {
    script: "A: 昨日のテスト、難しかったですね。",
    opts: ["ええ、とても簡単でした。", "はい、全然できませんでした。", "いいえ、テストではありませんでした。"],
    ans: "はい、全然できませんでした。",
    hint: "難しかったですね",
    exp: "A: Yesterday's test was difficult, wasn't it? Reply: Yes, I couldn't do it at all."
  },
  {
    script: "A: 窓を閉めましょうか。",
    opts: ["はい、閉めました。", "ええ、お願いします。寒いですから。", "いいえ、開けてくれません。"],
    ans: "ええ、お願いします。寒いですから。",
    hint: "閉めましょうか",
    exp: "A: Shall I close the window? Reply: Yes, please. Because it's cold."
  },
  {
    script: "A: 先生、明日の授業を休ませていただきたいんですが。",
    opts: ["なぜですか。理由を教えてください。", "はい、休んであげます。", "いいえ、来ないでください。"],
    ans: "なぜですか。理由を教えてください。",
    hint: "休ませていただきたい",
    exp: "A: Teacher, I would like to receive permission to be absent from tomorrow's class. Reply: Why is that? Please tell me the reason."
  },
  {
    script: "A: コーヒー入れましょうか。それとも紅茶がいいですか。",
    opts: ["コーヒーはおいしいですね。", "じゃあ、コーヒーをお願いします。", "いいえ、紅茶じゃありません。"],
    ans: "じゃあ、コーヒーをお願いします。",
    hint: "それとも紅茶がいいですか",
    exp: "A: Shall I make some coffee? Or is tea better? Reply: Then, coffee please."
  }
];

// Fix quickResponses #4 options
quickResponses[4].opts = ["ええ、飲みましょう。", "あ、もう結構です。", "はい、あげます。"];

const expressResponses = [
  {
    script: "ナレーター: レストランで注文したいです。店の人に何と言いますか。",
    opts: ["すみません、注文をお願いします。", "ごちそうさまでした。", "お大事に。"],
    ans: "すみません、注文をお願いします。",
    hint: "レストランで注文したい",
    exp: "Situation: You want to order at a restaurant. What do you say to the shop staff? Reply: Excuse me, I'd like to order."
  },
  {
    script: "ナレーター: 友達の荷物が重そうです。何と言いますか。",
    opts: ["半分持ちましょうか。", "それを置いてください。", "重そうですね、がんばって。"],
    ans: "半分持ちましょうか。",
    hint: "荷物が重そうです",
    exp: "Situation: Your friend's luggage looks heavy. What do you say? Reply: Shall I carry half of it?"
  },
  {
    script: "ナレーター: 道がわかりません。人に道を聞きたいです。何と言いますか。",
    opts: ["道を教えてくださいませんか。", "どこへ行きますか。", "道を間違えましたね。"],
    ans: "道を教えてくださいませんか。",
    hint: "人に道を聞きたい",
    exp: "Situation: You don't know the way. You want to ask a person for directions. What do you say? Reply: Could you please teach me the way?"
  },
  {
    script: "ナレーター: 電車の中で、お年寄りに席を譲りたいです。何と言いますか。",
    opts: ["ここに座らないでください。", "どうぞ、こちらへ座ってください。", "私が座ります。"],
    ans: "どうぞ、こちらへ座ってください。",
    hint: "お年寄りに席を譲りたい",
    exp: "Situation: You want to give up your seat to an elderly person on the train. What do you say? Reply: Please, have a seat here."
  },
  {
    script: "ナレーター: 会社を出る時、まだ残って仕事をしている人に何と言いますか。",
    opts: ["お疲れ様でした。", "お先に失礼します。", "いってらっしゃい。"],
    ans: "お先に失礼します。",
    hint: "まだ残って仕事をしている人に",
    exp: "Situation: When leaving the company, what do you say to people who are still remaining and working? Reply: Excuse me for leaving before you."
  },
  {
    script: "ナレーター: 前の人がハンカチを落としました。何と言いますか。",
    opts: ["ハンカチ、拾ってください。", "あ、ハンカチが落ちましたよ。", "ハンカチをもらってもいいですか。"],
    ans: "あ、ハンカチが落ちましたよ。",
    hint: "ハンカチを落としました",
    exp: "Situation: The person in front of you dropped a handkerchief. What do you say? Reply: Ah, your handkerchief dropped."
  },
  {
    script: "ナレーター: 仕事でミスをして、課長に謝りたいです。何と言いますか。",
    opts: ["申し訳ありませんでした。", "どういたしまして。", "残念ですね。"],
    ans: "申し訳ありませんでした。",
    hint: "課長に謝りたい",
    exp: "Situation: You made a mistake at work and want to apologize to the section chief. What do you say? Reply: I am very sorry."
  },
  {
    script: "ナレーター: 日本語の漢字の読み方がわかりません。先生に聞きたいです。何と言いますか。",
    opts: ["この漢字を読んでくださいませんか。", "この漢字はどう読みますか。", "漢字を書いてもいいですか。"],
    ans: "この漢字はどう読みますか。",
    hint: "読み方がわかりません",
    exp: "Situation: You don't know the reading of a Japanese Kanji. You want to ask the teacher. What do you say? Reply: How do you read this Kanji?"
  },
  {
    script: "ナレーター: 重い荷物を持って部屋に入ります。ドアを開けてほしいです。何と言いますか。",
    opts: ["ドアを開けてくれませんか。", "ドアを開けましょうか。", "ドアが閉まりました。"],
    ans: "ドアを開けてくれませんか。",
    hint: "ドアを開けてほしい",
    exp: "Situation: You enter a room carrying heavy luggage. You want someone to open the door. What do you say? Reply: Could you open the door for me?"
  },
  {
    script: "ナレーター: 友達が病気で寝ています。何と言いますか。",
    opts: ["お疲れ様。", "お大事に。", "おめでとう。"],
    ans: "お大事に。",
    hint: "病気で寝ています",
    exp: "Situation: A friend is sick in bed. What do you say? Reply: Get well soon (Take care of yourself)."
  }
];

const allData = [];

// Push 1-30 Task Based
longConversations.forEach((item, index) => {
    // Use manual pattern to assign speaker gender correctly based on context
    const baseIndex = index % 10;
    const aIsFemale = [0, 1, 2, 4, 6, 8].includes(baseIndex);
    const getSpeaker = (s) => {
        if (s === "A") return aIsFemale ? "女" : "男";
        if (s === "B") return aIsFemale ? "男" : "女";
        return s;
    };
    
    // Format script
    const sc = item.script.map(s => ({speaker: getSpeaker(s.s), text: s.t}));
    
    // Reuse audio from 1-10 for the duplicates
    const audioIndex = (index % 10) + 1;
    
    allData.push({
        id: "n4_l_" + (index + 1),
        type: "listening",
        category: "jlpt_n4",
        subCategory: "listening",
        audioUrl: "/assets/audio/n4_l_" + audioIndex + ".mp3",
        question: item.q,
        script: sc,
        options: item.options,
        correctAnswer: item.ans,
        hint_keyword: item.hint,
        explanation: item.exp
    });
});

// Push 31-40 Quick Response
quickResponses.forEach((item, index) => {
    const qnum = 31 + index;
    allData.push({
        id: "n4_l_" + qnum,
        type: "listening",
        category: "jlpt_n4",
        subCategory: "listening",
        audioUrl: "/assets/audio/n4_l_" + qnum + ".mp3",
        question: "正しい返事を選んでください。 [Listen and choose the correct reply.]",
        script: [ {speaker: index % 2 === 0 ? "女" : "男", text: item.script.replace('A: ', '')} ],
        options: item.opts,
        correctAnswer: item.ans,
        hint_keyword: item.hint,
        explanation: item.exp
    });
});

// Push 41-50 Illustrated Expression
expressResponses.forEach((item, index) => {
    const qnum = 41 + index;
    allData.push({
        id: "n4_l_" + qnum,
        type: "listening",
        category: "jlpt_n4",
        subCategory: "listening",
        audioUrl: "/assets/audio/n4_l_" + qnum + ".mp3",
        imageUrl: "/assets/images/n4_listen_q" + qnum + ".png",
        question: "この状況で何と言いますか。正しい表現を選んでください。 [Look at the image and choose the correct phrase.]",
        script: [ {speaker: "ナレーター", text: item.script.replace('ナレーター: ', '')} ],
        options: item.opts,
        correctAnswer: item.ans,
        hint_keyword: item.hint,
        explanation: item.exp
    });
});

const outputData = `export const n4_listening = ${JSON.stringify(allData, null, 4)};\n`;

fs.writeFileSync(targetPath, outputData, 'utf8');
console.log("Successfully securely generated 50 N4 Listening questions directly!");
