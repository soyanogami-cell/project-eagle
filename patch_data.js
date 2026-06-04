const fs = require('fs');

const variations = [
  // 11 (Variation of 1)
  {
      q: "男の人はこれからまず、何をしなければなりませんか。 [What must the man do first?]",
      script: [
        {s: "A", t: "木村くん、明日の出張の準備、もうできた？"},
        {s: "B", t: "すみません、今ホテルの予約をしているところです。後で新幹線のチケットを買おうと思っています。"},
        {s: "A", t: "そう。じゃあ、それより先にこの書類をとなりの部屋に持っていってくれない？"},
        {s: "B", t: "わかりました。すぐに行ってきます。ホテルはそのあとで予約します。"}
      ],
      options: ["ホテルの予約をする", "新幹線のチケットを買う", "書類をとなりの部屋に持っていく", "荷物を受け取る"],
      ans: "書類をとなりの部屋に持っていく",
      hint: "先にこの書類をとなりの部屋へ",
      exp: "A: Kimura, are you ready for tomorrow's business trip? B: I am booking the hotel now. Next I will buy tickets. A: I see. Before that, can you take these documents to the next room? B: Understood."
  },
  // 12 (Variation of 2)
  {
      q: "女の人はどうして困っていますか。 [Why is the woman troubled?]",
      script: [
        {s: "A", t: "あーあ、また電車に乗り遅れちゃった。最悪。"},
        {s: "B", t: "もっと早く家を出なかったの？"},
        {s: "A", t: "早く起きたんだけど、姉に私の自転車を勝手から使われたのよ。だから歩いてきたの。"},
        {s: "B", t: "ああ、なるほど。それで遅れたんだね。"}
      ],
      options: ["雨が降ったから", "姉に自転車を使われたから", "早く起きなかったから", "自転車が壊れたから"],
      ans: "姉に自転車を使われたから",
      hint: "姉に私の自転車を勝手から使われた",
      exp: "A: Ah, I missed the train again. B: Didn't you leave earlier? A: I woke up early, but my older sister used my bicycle without permission. B: Oh, that's why you are late."
  },
  // 13 (Variation of 3)
  {
      q: "男の人は連休に何をするつもりですか。 [What does the man plan to do during the holidays?]",
      script: [
        {s: "A", t: "林さん、もうすぐ連休ですが、どこかへ出かけるんですか。"},
        {s: "B", t: "ええ、家族と車で旅行に行くつもりだったんですが、車が壊れてしまって。"},
        {s: "A", t: "そうですか、残念ですね。じゃあ、家で本でも読みますか。"},
        {s: "B", t: "いいえ、電車に乗って、一人で映画館へ見に行こうと思います。"}
      ],
      options: ["家族と旅行に行く", "家で本を読む", "一人で映画館へ行く", "車を修理する"],
      ans: "一人で映画館へ行く",
      hint: "一人で映画館へ見に行こうと思います",
      exp: "A: Hayashi-san, are you going anywhere for the holidays? B: Yes, I planned to travel with family by car, but it broke. A: Will you read at home? B: No, I'll go to the cinema alone by train."
  },
  // 14 (Variation of 4)
  {
      q: "女の人は誰に自転車を直してもらいましたか。 [Who fixed the woman's bicycle?]",
      script: [
        {s: "A", t: "あれ？自転車、直ったの？昨日壊れたって言ってたのに。"},
        {s: "B", t: "うん。自転車屋に持っていこうと思ったんだけど、父が見てくれるって言って。"},
        {s: "A", t: "お父さんが直してくれたの？すごいね！"},
        {s: "B", t: "ううん、父も直せなかったから、結局近所の親切なおじさんにお願いして直してもらったの。"}
      ],
      options: ["自転車屋の人", "お父さん", "近所のおじさん", "お兄さん"],
      ans: "近所のおじさん",
      hint: "近所の親切なおじさんにお願いして直してもらったの",
      exp: "A: Is your bicycle fixed? B: Yeah, I was going to take it to the shop, but dad said he'd look. A: Your dad fixed it? B: No, he couldn't, so a kind neighbor fixed it for me."
  },
  // 15 (Variation of 5)
  {
      q: "男の人はどうして遅れましたか。 [Why was the man late?]",
      script: [
        {s: "A", t: "山田君、遅いよ！もう授業始まっちゃうよ。"},
        {s: "B", t: "ごめん！途中で大雨が降ってきて、電車が全然動かなくなっちゃったんだ。"},
        {s: "A", t: "ええ？タクシーで来ればよかったのに。"},
        {s: "B", t: "うん、だから途中で電車を降りて、走って道路まで行ってタクシーに乗ったんだよ。"}
      ],
      options: ["大雨が降ったから", "電車が動かなかったから", "タクシーが遅れたから", "道に迷ったから"],
      ans: "電車が動かなかったから",
      hint: "電車が全然動かなくなっちゃったんだ",
      exp: "A: Yamada, you're late! Expected to start class. B: Sorry! Heavy rain caused the train to stop completely. A: You should've taken a taxi. B: So I got off and took a taxi."
  },
  // 16 (Variation of 6)
  {
      q: "女の人はどんな靴を買いましたか。 [What kind of shoes did the woman buy?]",
      script: [
        {s: "A", t: "あ、新しい靴買ったの？高かったでしょう。"},
        {s: "B", t: "ううん、セールだったから安かったよ。デザインも良くて、歩きやすいから便利なの。"},
        {s: "A", t: "黒くてかっこいいし、色もたくさんあっていいよね。"},
        {s: "B", t: "色が好きなのはいいんだけど、実は少し歩きにくいのが残念かな。"}
      ],
      options: ["高くて歩きやすい靴", "安くて歩きやすい靴", "安くて歩きにくい靴", "高くて歩きにくい靴"],
      ans: "安くて歩きにくい靴",
      hint: "安かったよ。少し歩きにくいのが残念",
      exp: "A: Did you buy new shoes? Expensive? B: No, cheap on sale. A: They look nice. B: The color is good, but they are a bit hard to walk in, which is a pity."
  },
  // 17 (Variation of 7)
  {
      q: "男の人はこれから何をしますか。 [What will the man do next?]",
      script: [
        {s: "A", t: "田中さん、パーティーの準備、終わりましたか。"},
        {s: "B", t: "はい、料理と飲み物は並べました。あ、音楽もかけておきましたよ。"},
        {s: "A", t: "ありがとう。じゃあ、部屋の飾りをもっと増やしてもらえますか。"},
        {s: "B", t: "わかりました。あ、その前にお皿を用意しますか。"},
        {s: "A", t: "お皿は私がやりますから、飾りをお願いします。"}
      ],
      options: ["料理を並べる", "音楽をかける", "部屋の飾りを増やす", "お皿を用意する"],
      ans: "部屋の飾りを増やす",
      hint: "お皿は私がやりますから、飾りをお願いします",
      exp: "A: Tanaka, finished prep for the party? B: Yes, food and drinks are ready, and music is playing. A: Could you add more decorations? B: Okay, shall I prepare plates first? A: I will do plates, please do decorations."
  },
  // 18 (Variation of 8)
  {
      q: "女の人はどうしてアルバイトを辞めますか。 [Why is the woman quitting her part-time job?]",
      script: [
        {s: "A", t: "高橋さん、来月でアルバイトを辞めるって本当ですか。"},
        {s: "B", t: "ええ、実はそうなんです。"},
        {s: "A", t: "国へ帰るからですか。それとも勉強が忙しくなったからですか。"},
        {s: "B", t: "いえ、親の仕事の都合で、別の町へ引っ越すことになったんです。働き続けたかったんですけどね。"}
      ],
      options: ["国へ帰るから", "勉強が忙しくなったから", "病気になったから", "別の町へ引っ越すから"],
      ans: "別の町へ引っ越すから",
      hint: "親の仕事の都合で、別の町へ引っ越すことに",
      exp: "A: Takahashi-san, quitting next month? B: Yes. A: Returning home? Or too much study? B: No, due to my parents' work, moving to another town. Wanted to stay here."
  },
  // 19 (Variation of 9)
  {
      q: "男の人はどのレストランを予約しますか。 [Which restaurant will the man reserve?]",
      script: [
        {s: "A", t: "来月の飲み会のレストラン、どうする？駅の近くが便利だよね。"},
        {s: "B", t: "そうだね。駅の近くには「さくら食堂」と「富士レストラン」があるよ。さくらは安いけど人が多いらしい。"},
        {s: "A", t: "うーん、せっかくの飲み会だから、少し高くても静かなお店がいいな。個室もあるといいし。"},
        {s: "B", t: "じゃあ、「富士レストラン」にしようか。個室も付いてるみたいだよ。僕が予約しておくね。"}
      ],
      options: ["安くて人が多いレストラン", "駅の近くで安いレストラン", "少し高くて静かな個室があるレストラン", "駅から遠くて個室があるレストラン"],
      ans: "少し高くて静かな個室があるレストラン",
      hint: "富士レストランにしようか。個室も付いてる",
      exp: "A: What about the restaurant? Near station is convenient. B: Sakura is cheap but crowded. A: Let's do a quiet one with a private room, even if expensive. B: We'll do Fuji Restaurant then. I will reserve."
  },
  // 20 (Variation of 10)
  {
      q: "男の人は誰と映画館へ行きますか。 [Who is the man going to the movie theater with?]",
      script: [
        {s: "A", t: "今度の土曜日、新しい映画館がオープンするらしいよ。一緒に行かない？"},
        {s: "B", t: "ごめんなさい、その日はもう約束があるの。友達とお茶に行くことになっちゃって。"},
        {s: "A", t: "そっか、残念だな。じゃあ、他の人を誘ってみるよ。佐藤君あたり暇じゃないかな。"},
        {s: "B", t: "佐藤君なら、行くって言うと思うよ。楽しんできてね！"}
      ],
      options: ["男の人", "友達", "佐藤君", "一人で"],
      ans: "佐藤君",
      hint: "佐藤君なら、行くって言うと",
      exp: "A: New cinema opening this Saturday. Wanna go? B: Sorry, have plans to have tea with a friend. A: I'll ask Sato-kun. B: He'll probably go. Have fun!"
  },
  // 21 (Variation 2 of 1)
  {
      q: "男の人はこれからまず何をしますか。 [What will the man do first?]",
      script: [
        {s: "A", t: "中村くん、明日の授業のプリント、もう準備できた？"},
        {s: "B", t: "すみません、今印刷しているところです。後で先生に見てもらおうと思っています。"},
        {s: "A", t: "そう。じゃあ、それより先にこの辞書を図書館へ返していってくれない？"},
        {s: "B", t: "わかりました。すぐに行ってきます。プリントはその後にします。"}
      ],
      options: ["プリントを印刷する", "先生に見せる", "図書館へ辞書を返す", "荷物を受け取る"],
      ans: "図書館へ辞書を返す",
      hint: "先にこの辞書を図書館へ",
      exp: "A: Nakamura-kun, finished prep for tomorrow's class? B: Printing now. Will show it to teacher. A: Take this dictionary to library first? B: Understood."
  },
  // 22 (Variation 2 of 2)
  {
      q: "女の人はどうして困っていますか。 [Why is the woman bothered?]",
      script: [
        {s: "A", t: "あーあ、また服が汚れちゃった。最悪。"},
        {s: "B", t: "エプロン、していなかったの？"},
        {s: "A", t: "知ってたけど、妹に私のエプロンを勝手に使われたのよ。"},
        {s: "B", t: "ああ、なるほど。それで汚れちゃったんだね。"}
      ],
      options: ["料理をしたから", "妹にエプロンを使われたから", "エプロンを持っていなかったから", "服が汚かったから"],
      ans: "妹にエプロンを使われたから",
      hint: "妹に私のエプロンを勝手に",
      exp: "A: My clothes got dirty again. B: Didn't you wear an apron? A: My younger sister used it without permission. B: Ah, that's why."
  },
  // 23 (Variation 2 of 3)
  {
      q: "男の人は休みに何をするつもりですか。 [What does the man plan to do on his day off?]",
      script: [
        {s: "A", t: "加藤さん、休みはどこかへ出かけるんですか。"},
        {s: "B", t: "ええ、友達と買い物へ行くつもりだったんですが、友達が用事ができてしまって。"},
        {s: "A", t: "そうですか、残念ですね。じゃあ、家で掃除をしますか。"},
        {s: "B", t: "いいえ、天気が良ければ、一人で公園へ散歩に行こうと思います。"}
      ],
      options: ["友達と買い物へ行く", "家で掃除をする", "一人で公園へ行く", "友達の用事を手伝う"],
      ans: "一人で公園へ行く",
      hint: "一人で公園へ散歩に行こうと",
      exp: "A: Kato-san, going out on your day off? B: Planned to go shopping with friend, but friend is busy. A: Cleaning at home? B: No, going for a walk in the park alone."
  },
  // 24 (Variation 2 of 4)
  {
      q: "女の人は誰にカメラを直してもらいましたか。 [Who fixed the woman's camera?]",
      script: [
        {s: "A", t: "あれ？カメラ、直ったの？昨日壊れたって言ってたのに。"},
        {s: "B", t: "うん。お店に持っていこうと思ったんだけど、弟が見てくれるって言って。"},
        {s: "A", t: "弟さんが直してくれたの？すごいね！"},
        {s: "B", t: "ううん、弟も直せなかったから、結局弟の先生にお願いして直してもらったの。"}
      ],
      options: ["お店の人", "男の人", "お兄さん", "弟の先生"],
      ans: "弟の先生",
      hint: "弟の先生にお願いして直してもらったの",
      exp: "A: Camera fixed? B: Yeah, I'd thought of the shop, but little brother looked at it. A: Your brother fixed it? B: No, asked his teacher to fix it in the end."
  },
  // 25 (Variation 2 of 5)
  {
      q: "男の人はどうして遅刻しましたか。 [Why was the man late?]",
      script: [
        {s: "A", t: "渡辺君、遅いよ！もう会議始まっちゃうよ。"},
        {s: "B", t: "ごめん！途中で工事があって、道が全然通れなくなっちゃったんだ。"},
        {s: "A", t: "ええ？自転車で来ればよかったのに。"},
        {s: "B", t: "うん、だから途中で車を降りて、走って会社まで行ったんだよ。"}
      ],
      options: ["寝坊したから", "道が通れなかったから", "車が壊れたから", "道に迷ったから"],
      ans: "道が通れなかったから",
      hint: "工事があって、道が全然通れなく",
      exp: "A: Watanabe, you're late! B: Sorry! Construction made the road impassable. A: Should have come by bicycle. B: Yeah, so I got off the car and ran to the company."
  },
  // 26 (Variation 2 of 6)
  {
      q: "女の人はどんなコートを買いましたか。 [What kind of coat did the woman buy?]",
      script: [
        {s: "A", t: "あ、新しいコート買ったの？高かったでしょう。"},
        {s: "B", t: "ううん、セールだったから安かったよ。暖かくて、たくさん着られるから便利なの。"},
        {s: "A", t: "白くてかわいいし、ポケットもたくさんあっていいよね。"},
        {s: "B", t: "ポケットが多いのはいいんだけど、実は少し丈が短いのが残念かな。"}
      ],
      options: ["安くて丈が長いコート", "安くて丈が短いコート", "高くてかわいいコート", "高くて少し寒いコート"],
      ans: "安くて丈が短いコート",
      hint: "安かったよ。少し丈が短いのが残念",
      exp: "A: Bought a new coat? Expensive? B: No, cheap. Warm and useful. A: White, cute, lots of pockets. B: But a little short in length, unfortunately."
  },
  // 27 (Variation 2 of 7)
  {
      q: "男の人はこれから何をしますか。 [What will the man do next?]",
      script: [
        {s: "A", t: "山口さん、授業の準備、終わりましたか。"},
        {s: "B", t: "はい、机と椅子は並べました。あ、黒板も消しておきましたよ。"},
        {s: "A", t: "ありがとう。じゃあ、職員室にあるパソコンも持ってきてもらえますか。"},
        {s: "B", t: "わかりました。あ、その前にプリントを用意しますか。"},
        {s: "A", t: "プリントは私がやりますから、パソコンをお願いします。"}
      ],
      options: ["机と椅子を並べる", "黒板を消す", "パソコンを持ってくる", "プリントを用意する"],
      ans: "パソコンを持ってくる",
      hint: "プリントは私がやりますから、パソコンをお願いします",
      exp: "A: Yamaguchi-san, ready for class? B: Desks arranged, blackboard erased. A: Can you bring a PC from the staff room? B: Should I prepare handouts first? A: I'll do handouts, so PC please."
  },
  // 28 (Variation 2 of 8)
  {
      q: "女の人はどうして学校を辞めますか。 [Why is the woman leaving the school?]",
      script: [
        {s: "A", t: "松本さん、来月で学校を辞めるって本当ですか。"},
        {s: "B", t: "ええ、実はそうなんです。"},
        {s: "A", t: "働くからですか。それとも別の学校に入り直すからですか。"},
        {s: "B", t: "いえ、親の介護の都合で、田舎へ帰ることになったんです。勉強し続けたかったんですけどね。"}
      ],
      options: ["働くから", "別の学校に入るから", "病気になったから", "田舎へ帰るから"],
      ans: "田舎へ帰るから",
      hint: "親の介護の都合で、田舎へ帰ることに",
      exp: "A: Matsumoto-san, quitting school next month? B: Yes. A: Working? or changing schools? B: No, going back to the countryside to care for my parents."
  },
  // 29 (Variation 2 of 9)
  {
      q: "男の人はどの旅館を予約しますか。 [Which ryokan will the man reserve?]",
      script: [
        {s: "A", t: "来月の旅行の旅館、どうする？山の近くが涼しいよね。"},
        {s: "B", t: "そうだね。山の近くには「森の宿」と「星の宿」があるよ。森の宿は安いけどご飯が少ないらしい。"},
        {s: "A", t: "うーん、せっかくの旅行だから、少し高くても美味しいご飯がいいな。露天風呂もあるといいし。"},
        {s: "B", t: "じゃあ、「星の宿」にしようか。露天風呂も付いてるみたいだよ。僕が予約しておくね。"}
      ],
      options: ["山から遠くて安い旅館", "山の近くで安い旅館", "山の近くでご飯が美味しくて露天風呂がある旅館", "山から遠くて露天風呂がある旅館"],
      ans: "山の近くでご飯が美味しくて露天風呂がある旅館",
      hint: "星の宿にしようか。露天風呂も",
      exp: "A: What about the ryokan? Near the mountain is cool. B: Mori is cheap but small meals. A: I want delicious food and open-air bath. B: Let's do Hoshi then. I'll reserve."
  },
  // 30 (Variation 2 of 10)
  {
      q: "男の人は誰とコンサートへ行きますか。 [Who is the man going to the concert with?]",
      script: [
        {s: "A", t: "今度の土曜日、新しいコンサートがあるらしいよ。一緒に行かない？"},
        {s: "B", t: "ごめんなさい、その日はもう約束があるの。母と買い物に行くことになっちゃって。"},
        {s: "A", t: "そっか、残念だな。じゃあ、他の人を誘ってみるよ。伊藤君あたり暇じゃないかな。"},
        {s: "B", t: "伊藤君なら、行くって言うと思うよ。楽しんできてね！"}
      ],
      options: ["男の人", "お母さん", "伊藤君", "一人で"],
      ans: "伊藤君",
      hint: "伊藤君なら、行くって",
      exp: "A: Concert this Saturday. Wanna go? B: Sorry, shopping with mother. A: I'll ask Ito-kun. B: He'll go. Enjoy!"
  }
];

let content = fs.readFileSync(__dirname + '/frontend/generate_local_n4_data.js', 'utf8');

// Replace Q4 translation bug
content = content.replace(
  "Who got the woman's computer fixed?",
  "Who fixed the woman's computer?"
);

// We need to replace the longBase loop
const loopSyntaxRegex = /const longBase = \[\.\.\.longConversations\];\s*for\(let i=10; i<30; i\+\+\) \{[\s\S]*?\}/g;

const replacementLoop = `// Injected variations dynamically
const longConversationsVariations = ${JSON.stringify(variations, null, 2)};
longConversations.push(...longConversationsVariations);
`;

content = content.replace(loopSyntaxRegex, replacementLoop);

fs.writeFileSync(__dirname + '/frontend/generate_local_n4_data.js', content, 'utf8');
console.log("Successfully patched generate script with 20 real variations.");
