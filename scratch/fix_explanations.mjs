import fs from 'fs';
import path from 'path';

const conjugationsFile = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/questions_n5_conjugations.js';
const greetingsFile = '/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/frontend/src/data/questions_n5_greetings.js';

const conjExplanations = {
  n5_conj_31: {
    en: "「飲んで ください」 means \"Please drink.\" It is the polite request pattern 「〜て ください」 combined with the て-form of the verb 「飲む」 (to drink), which is 「飲んで」. It is commonly used when offering a drink or instructing someone to take medicine.",
    ja: "「飲んで ください」は「飲んでください」という意味で、丁寧な依頼を表します。動詞「飲む」のて形である「飲んで」に「ください」を接続した形です。"
  },
  n5_conj_32: {
    en: "「聞いて ください」 means \"Please listen\" or \"Please ask.\" It is formed by attaching 「ください」 to 「聞いて」, the て-form of the verb 「聞く」 (to listen/ask). Depending on the context, it asks someone to pay attention to audio or to ask a question.",
    ja: "「聞いて ください」は「聞いてください」という意味で、丁寧な依頼を表します。動詞「聞く」（聴く・尋ねる）のて形である「聞いて」に「ください」が接続しています。"
  },
  n5_conj_33: {
    en: "「座って ください」 translates to \"Please sit down\" or \"Please take a seat.\" It combines the て-form of the Group 1 (u-verb) 「座る」 (to sit), which is 「座って」, with 「ください」 to form a polite command/request.",
    ja: "「座って ください」は「座ってください」という意味の丁寧な依頼です。「座る」（座る・着席する）のて形である「座って」を使っています。"
  },
  n5_conj_34: {
    en: "「立って ください」 means \"Please stand up.\" It utilizes the polite request pattern 「〜て ください」 with 「立って」, the て-form of the Group 1 verb 「立つ」 (to stand).",
    ja: "「立って ください」は「立ってください」と、起立を丁寧にお願いする表現です。「立つ」のて形である「立って」に接続します。"
  },
  n5_conj_35: {
    en: "「走って います」 means \"I am running\" or \"is running.\" The pattern 「〜て います」 denotes an ongoing progressive action. It combines the て-form of the verb 「走る」 (to run), which is 「走って」, with 「います」.",
    ja: "「走って います」は「走っている」という現在進行中の動作を表します。「〜て います」の形で、動詞「走る」のて形「走って」を使用します。"
  },
  n5_conj_36: {
    en: "「話して います」 means \"I am speaking\" or \"currently talking.\" It uses the present progressive pattern 「〜て います」 with 「話して」, the て-form of the Group 1 verb 「話す」 (to speak/talk).",
    ja: "「話して います」は「話している」という意味で、会話が現在進行中であることを表します。「話す」のて形「話して」に「います」を接続します。"
  },
  n5_conj_37: {
    en: "「歩いて います」 means \"I am walking\" or \"currently walking.\" It uses the present progressive pattern 「〜て います」 combined with 「歩いて」, the て-form of the verb 「歩く」 (to walk).",
    ja: "「歩いて います」は「歩いている」と、歩行の動作が進行中であることを示します。動詞「歩く」のて形「歩いて」を使用します。"
  },
  n5_conj_38: {
    en: "「遊んで います」 means \"I am playing\" or \"currently hanging out/playing.\" It combines the progressive pattern 「〜て います」 with 「遊んで」, which is the て-form of the Group 1 verb 「遊ぶ」 (to play/have fun).",
    ja: "「遊んで います」は「遊んでいる」という意味で、現在遊んだり楽しんだりしている状態を表します。「遊ぶ」のて形「遊んで」を使用します。"
  },
  n5_conj_39: {
    en: "「持って きて ください」 means \"Please bring it\" or \"Please bring (something) here.\" It combines the compound verb 「持ってくる」 (to bring: 「持つ」 to hold + 「来る」 to come) in its て-form 「持ってきて」 with the polite request 「ください」.",
    ja: "「持って きて ください」は「持ってきてください」と、物を持ってくるよう丁寧にお願いする表現です。「持ってくる」のて形である「持ってきて」を使います。"
  },
  n5_conj_40: {
    en: "「ここに 来て ください」 translates to \"Please come here.\" It combines the destination particle 「に」 with 「ここ」 (here) and 「来て ください」, the polite request form of the irregular verb 「来る」 (to come), whose て-form is 「来て」.",
    ja: "「ここに 来て ください」は「ここに来てください」という意味です。「来る」のて形である「来て」に「ください」を繋げた丁寧な招き・指示の表現です。"
  },
  n5_conj_41: {
    en: "「走らないで ください」 means \"Please do not run.\" This is a polite negative request. It is formed by taking the ない-form of 「走る」 (to run), which is 「走らない」, and appending 「で ください」.",
    ja: "「走らないで ください」は「走らないでください」と、走ることを丁寧に禁止・制止する表現です。「走る」の否定形（ない形）である「走らない」に「で ください」を接続します。"
  },
  n5_conj_42: {
    en: "「触らないで ください」 translates to \"Please do not touch.\" This polite negative request is formed by adding 「で ください」 to 「触らない」, the negative (ない) form of the verb 「触る」 (to touch).",
    ja: "「触らないで ください」は「触らないでください」と、触ることを丁寧に禁止する表現です。「触る」の否定形「触らない」に「で ください」を接続します。"
  },
  n5_conj_43: {
    en: "「食べないで ください」 means \"Please do not eat.\" It uses the polite negative request pattern 「〜ないで ください」, attaching it to 「食べない」, the negative (ない) form of the Group 2 verb 「食べる」 (to eat).",
    ja: "「食べないで ください」は「食べないでください」と、食べる行為を丁寧に制止する表現です。「食べる」の否定形「食べない」に「で ください」を接続します。"
  },
  n5_conj_44: {
    en: "「入らないで ください」 translates to \"Please do not enter.\" This polite negative request uses the negative form 「入らない」 of the Group 1 verb 「入る」 (to enter, conjugate as an u-verb) combined with 「で ください」.",
    ja: "「入らないで ください」は「入らないでください」と、立ち入りを丁寧に禁止する表現です。「入る」の否定形「入らない」に「で ください」を接続します。"
  },
  n5_conj_45: {
    en: "「使わないで ください」 means \"Please do not use.\" It uses the polite negative request pattern 「〜ないで ください」, attaching it to 「使わない」, which is the negative (ない) form of the verb 「使う」 (to use).",
    ja: "「使わないで ください」は「使わないでください」という意味です。「使う」の否定形である「使わない」に「で ください」を接続し、使用の禁止を丁寧に表します。"
  },
  n5_conj_46: {
    en: "「聞いた ことが あります」 means \"I have heard it\" or \"I have had the experience of hearing/asking.\" The pattern 「〜た ことが あります」 expresses past experience using the past-tense plain form (た-form) of the verb, which is 「聞いた」 for 「聞く」 (to hear/listen).",
    ja: "「〜た ことが あります」は過去の経験を表す表現です。「聞いた ことが あります」は「聞いたことがある」という意味で、動詞「聞く」のた形を使用しています。"
  },
  n5_conj_47: {
    en: "「泳いだ ことが あります」 translates to \"I have swum before.\" It combines the experience pattern 「〜た ことが あります」 with 「泳いだ」, the past-tense plain form (た-form) of the verb 「泳ぐ」 (to swim).",
    ja: "「泳いだ ことが あります」は「泳いだことがある」という過去の経験を表します。「泳ぐ」のた形である「泳いだ」に「ことが あります」を接続します。"
  },
  n5_conj_48: {
    en: "「飲んだ ことが あります」 means \"I have drunk it\" or \"I have had the experience of drinking this.\" It is formed by attaching the experience pattern 「〜た ことが あります」 to 「飲んだ」, the past-tense plain form (た-form) of 「飲む」 (to drink).",
    ja: "「飲んだ ことが あります」は「飲んだことがある」という飲酒・飲料摂取の過去の経験を表します。「飲む」のた形「飲んだ」を使用します。"
  },
  n5_conj_49: {
    en: "「作った ことが あります」 translates to \"I have made it\" or \"I have experience making it.\" It uses the experience pattern 「〜た ことが あります」 attached to 「作った」, the past-tense plain form (た-form) of 「作る」 (to make/create).",
    ja: "「作った ことが あります」は「作ったことがある」という製作や調理の過去の経験を表します。「作る」のた形「作った」を使用します。"
  },
  n5_conj_50: {
    en: "「走った ことが あります」 means \"I have run before.\" It combines the experience pattern 「〜た ことが あります」 with 「走った」, which is the past-tense plain form (た-form) of the verb 「走る」 (to run).",
    ja: "「走った ことが あります」は「走ったことがある」という走行の過去の経験を表します。「走る」のた形である「走った」を使用します。"
  },
  n5_conj_51: {
    en: "「料理を 作る ことが できます」 translates to \"I can cook\" or \"I am capable of preparing meals.\" The grammar pattern 「〜こと が できます」 expresses ability or potential, attached to the dictionary (plain) form of the verb 「作る」 (to make/cook).",
    ja: "「〜こと が できます」は能力や可能性を表す表現です。「料理を 作る ことが できます」は「料理を作ることができる」という意味で、「作る」の辞書形を使用します。"
  },
  n5_conj_52: {
    en: "「車を 運転する ことが できます」 means \"I can drive a car.\" The ability/potential pattern 「〜こと が できます」 is attached directly to the dictionary form of the する-verb 「運転する」 (to drive).",
    ja: "「車を 運転する ことが できます」は「車の運転ができる」という能力を表します。動詞「運転する」の辞書形（原形）に「ことが できます」を接続します。"
  },
  n5_conj_53: {
    en: "「漢字を 読む ことが できます」 means \"I can read kanji.\" This sentence combines the direct object 「漢字を」 with the ability/potential pattern 「〜こと が できます」 attached to the dictionary form of the verb 「読む」 (to read).",
    ja: "「漢字を 読む ことが できます」は「漢字が読める」という読解の能力を表します。動詞「読む」の辞書形に接続します。"
  },
  n5_conj_54: {
    en: "「ピアノを 弾く ことが できます」 means \"I can play the piano.\" It expresses musical ability by attaching 「ことが できます」 to 「弾く」, the dictionary form of the verb 「弾く」 (to play stringed/keyboard instruments).",
    ja: "「ピアノを 弾く ことが できます」は「ピアノが弾ける」という演奏の能力を表します。「弾く」の辞書形に接続します。"
  },
  n5_conj_55: {
    en: "「食べる 前に」 means \"Before eating.\" The grammar pattern 「[Verb Dictionary Form] + 前に」 is used to describe an action that takes place prior to another action. Here, it attaches to the dictionary form of 「食べる」 (to eat).",
    ja: "「〜前に」は「〜する前に」という意味で、動作の順序を表します。「食べる 前に」は「食べる前に」と、食事の前のタイミングを示します。動詞の辞書形に接続します。"
  },
  n5_conj_56: {
    en: "「出かける 前に」 translates to \"Before going out\" or \"Before leaving.\" The grammar point 「〜前に」 (before) is attached directly to the dictionary form of the Group 2 verb 「出かける」 (to go out/leave).",
    ja: "「出かける 前に」は「外出する前に」という意味です。「出かける」の辞書形に「前に」を接続し、出かける前に行う動作や状態を表します。"
  },
  n5_conj_57: {
    en: "「本を 読む 前に」 translates to \"Before reading a book.\" The sequential pattern 「〜前に」 (before) is appended to the dictionary form of the verb 「読む」 (to read), specifying that the book reading has not yet happened.",
    ja: "「本を 読む 前に」は「本を読む前に」という意味で、読書する前に行う動作を表現します。「読む」の辞書形を使用します。"
  },
  n5_conj_58: {
    en: "「歌ったり 踊ったり します」 means \"I do things like singing and dancing.\" The representative listing pattern 「〜たり 〜たり します」 uses the past-tense plain form (た-form) of verbs (e.g., 「歌う」 -> 「歌ったり」, 「踊る」 -> 「踊ったり」) to list non-exhaustive actions.",
    ja: "「〜たり 〜たり します」は、並列して動作の例を挙げる代表的な表現です。「歌ったり 踊ったり します」は「歌うことや踊ることをする」という意味で、た形に「り」を付けます。"
  },
  n5_conj_59: {
    en: "「走ったり 泳いだり します」 translates to \"I do things like running and swimming.\" This uses the 「〜たり 〜たり します」 pattern to mention physical activities as examples. It uses the past-tense plain form (た-form) of 「走る」 (-> 走ったり) and 「泳ぐ」 (-> 泳いだり).",
    ja: "「走ったり 泳いだり します」は「走ったり泳いだりする」という意味です。複数の動作（走る、泳ぐ）を並列して例示し、最後に「します」でまとめます。"
  },
  n5_conj_60: {
    en: "「映画を 見たり 音楽を 聴いたり します」 translates to \"I do things like watching movies and listening to music.\" It lists recreational activities using the representative pattern 「〜たり 〜たり します」, based on the た-form of 「見る」 (-> 見たり) and 「聴く」 (-> 聴いたり).",
    ja: "「映画を 見たり 音楽を 聴いたり します」は「映画を見たり音楽を聴いたりする」という意味で、余暇の活動を例示する表現です。た形に「り」をつけて並べます。"
  },
  n5_conj_61: {
    en: "「水が 飲みたいです」 means \"I want to drink water.\" The suffix 「〜たい」 expresses desire and is attached to the ます-stem of the verb (e.g., 「飲みます」 -> 「飲み」). The object of desire can be marked with either the particle 「を」 or 「が」 (which emphasizes the object).",
    ja: "「〜たいです」は願望を表す表現で、動詞の「ます形」の語幹に接続します。「飲む」のます形「飲みます」から「飲み」に「たいです」を接続した形です。欲しい対象を「が」で示すことができます。"
  },
  n5_conj_62: {
    en: "「新しい 服が 買いたいです」 translates to \"I want to buy new clothes.\" The desire suffix 「〜たい」 is attached to the ます-stem of the verb 「買う」 (to buy), which is 「買い」. The target of desire is marked by 「が」, preceding 「買いたいです」.",
    ja: "「新しい 服が 買いたいです」は「新しい服を買いたい」という購買の願望を表します。動詞「買う」のます形語幹「買い」に「たいです」を接続しています。"
  },
  n5_conj_63: {
    en: "「映画が 見たいです」 translates to \"I want to watch a movie.\" It is formed by attaching the desire suffix 「〜たいです」 to the ます-stem of the Group 2 verb 「見る」 (to see/watch), which is 「見」.",
    ja: "「映画が 見たいです」は「映画を見たい」という視聴の願望を表します。動詞「見る」のます形語幹「見」に「たいです」を繋げた形です。"
  },
  n5_conj_64: {
    en: "「早く 帰りたいです」 means \"I want to go home early.\" The adverb 「早く」 (early/quickly) modifies 「帰りたいです」, which is formed by attaching 「たいです」 to the ます-stem 「帰り」 of the verb 「帰る」 (to return/go home).",
    ja: "「早く 帰りたいです」は「早く帰りたい」という帰宅の願望を表します。動詞「帰る」のます形語幹「帰り」に「たいです」を接続した形です。「早く」は副詞です。"
  },
  n5_conj_65: {
    en: "「休みたく ないです」 means \"I do not want to rest\" or \"I don't want to take a break.\" This is the negative desire form. You change the desire suffix 「〜たい」 to 「〜たくない」 and add 「です」. Here it's based on 「休む」 (to rest) -> 「休みたい」 -> 「休みたくない」.",
    ja: "「〜たく ないです」は願望の否定を表します。「休む」の願望形「休みたい」の「い」を「く」に変えて「ないです」を接続した形です。"
  },
  n5_conj_66: {
    en: "「お茶を 飲みましょう」 translates to \"Let's drink tea.\" The grammar suffix 「〜ましょう」 is used to invite someone to do an action or to suggest doing something together. It is attached to the ます-stem of the verb 「飲む」 (to drink), which is 「飲み」.",
    ja: "「〜ましょう」は、聞き手を積極的に誘ったり、提案したりする表現です。「お茶を 飲みましょう」は「お茶を飲もう」という意味で、「飲む」のます形語幹「飲み」に接続します。"
  },
  n5_conj_67: {
    en: "「一緒に 勉強しませんか」 translates to \"Won't you study with me?\" or \"Would you like to study together?\" The negative question pattern 「〜ませんか」 is a highly polite invitation. It is attached to the ます-stem of the する-verb 「勉強する」 (to study), which is 「勉強し」.",
    ja: "「〜ませんか」は、相手を気遣いながら丁寧に勧誘・招待する表現です。「勉強する」のます形語幹「勉強し」に接続します。「一緒に」は「共に」という意味です。"
  },
  n5_conj_68: {
    en: "「散歩に 行きましょう」 means \"Let's go for a walk.\" It combines 「散歩」 (walk/stroll), the movement goal particle 「に」, and 「行きましょう」 (let's go), which is the suggestive/invitational 「〜ましょう」 form of the verb 「行く」 (to go).",
    ja: "「散歩に 行きましょう」は「散歩に行こう」と、一緒に散歩することを提案する表現です。「行く」のます形語幹「行き」に「ましょう」が接続しています。"
  },
  n5_conj_69: {
    en: "「ここで 食べませんか」 translates to \"Won't you eat here?\" or \"Would you like to eat here?\" It uses the action location particle 「で」 with 「ここ」 (here), and the polite invitation pattern 「〜ませんか」 attached to the ます-stem of 「食べる」 (to eat), which is 「食べ」.",
    ja: "「ここで 食べませんか」は「ここで食べましょう」と相手の意向を伺いながら丁寧に提案・勧誘する表現です。「食べる」のます形語幹に「ませんか」が接続します。"
  },
  n5_conj_70: {
    en: "「ここで 座っても いいですか」 means \"May I sit here?\" or \"Is it okay to sit here?\" The pattern 「〜ても いいですか」 is used to ask for permission. It attaches 「も いいですか」 to the て-form of the verb 「座る」 (to sit), which is 「座って」.",
    ja: "「〜ても いいですか」は、相手に許可を求める時の表現です。動詞「座る」のて形「座って」に「も いいですか」を接続した形です。"
  },
  n5_conj_71: {
    en: "「この本を 借りても いいですか」 translates to \"May I borrow this book?\" It asks for permission using the 「〜ても いいですか」 pattern, attached to the て-form of the Group 2 verb 「借りる」 (to borrow), which is 「借りて」.",
    ja: "「この本を 借りても いいですか」は「この本を借りていいですか」と許可を求める丁寧な表現です。「借りる」のて形「借りて」に接続します。"
  },
  n5_conj_72: {
    en: "「ここで 走っては いけません」 means \"You must not run here.\" The pattern 「〜ては いけません」 expresses strong prohibition (must not do). It is formed by taking the て-form of the verb 「走る」 (to run), which is 「走って」, and adding 「は いけません」.",
    ja: "「〜ては いけません」は強い禁止（〜してはだめです）を表します。「走る」のて形「走って」に「は いけません」を接続し、特定の場所での走行禁止を示します。"
  },
  n5_conj_73: {
    en: "「携帯電話を 使っては いけません」 translates to \"You must not use mobile phones.\" It uses the prohibition pattern 「〜ては いけません」 attached to the て-form of the verb 「使う」 (to use), which is 「使って」.",
    ja: "「携帯電話を 使っては いけません」は「携帯電話を使ってはいけない」という規則や強い禁止を表します。「使う」のて形「使って」に接続します。"
  },
  n5_conj_74: {
    en: "「寒く なりました」 translates to \"It became cold\" or \"It has gotten cold.\" When expressing a change of state with an い-adjective like 「寒い」 (cold), you change the final 「い」 to 「く」 and add 「なる」 (to become). 「なりました」 is the polite past tense of 「なる」.",
    ja: "い形容詞の「なる」（変化）への接続は、「い」を「く」に変えて「なります」に繋げます。「寒い」が「寒く なりました」となり、「寒くなった」という状態の変化を示します。"
  },
  n5_conj_75: {
    en: "「上手に なりました」 means \"I became good at it\" or \"I have improved.\" For な-adjectives like 「上手」 (skillful/good at), you express change of state by adding 「に」 before the verb 「なる」 (to become).",
    ja: "な形容詞の「なる」への接続は、語幹に「に」を加えて「なります」に繋げます。「上手（な）」が「上手に なりました」となり、スキルの上達や変化を示します。"
  },
  n5_conj_76: {
    en: "「静かに なりました」 means \"It became quiet.\" It describes a transition to a quiet state. Since 「静か」 is a な-adjective, it takes the particle 「に」 before the past-tense change verb 「なりました」 (became).",
    ja: "「静かに なりました」は「静かになった」という意味で、周囲の環境や状態の変化を表します。な形容詞「静か（な）」に「に なりました」を接続します。"
  },
  n5_conj_77: {
    en: "「暗く なりました」 means \"It became dark\" or \"It has grown dark.\" It modifies the い-adjective 「暗い」 (dark) by changing 「い」 to 「く」 and attaching the past-tense change verb 「なりました」 (became).",
    ja: "「暗く なりました」は「暗くなった」と、明るさの変化を表します。い形容詞「暗い」の語尾「い」を「く」に変えて「なりました」を接続します。"
  },
  n5_conj_78: {
    en: "「結婚 して います」 means \"I am married.\" While 「〜て います」 can represent a progressive action, here it represents a continuous state resulting from a past action (getting married). It uses the て-form of the する-verb 「結婚する」, which is 「結婚して」.",
    ja: "「結婚 して います」は「結婚している」という意味で、結婚した結果の「状態の継続」を表します。する動詞「結婚する」のて形である「結婚して」に「います」を接続します。"
  },
  n5_conj_79: {
    en: "「知って います」 translates to \"I know\" or \"I am aware.\" The verb 「知る」 (to get to know) is a Group 1 verb, and its state-of-knowing must be expressed using the 「〜て います」 pattern as 「知っています」. Note that the negative form \"I don't know\" is usually 「知りません」.",
    ja: "「知って います」は「知っている」という意味で、知識を持っている状態を表します。「知る」のて形「知って」を使用します。※「知らない」の時は「知りません」になります。"
  },
  n5_conj_80: {
    en: "「毎日 走って います」 translates to \"I run every day.\" Here, the progressive pattern 「〜て います」 is used to describe a habitual, repeated action that occurs regularly over time, paired with the adverb 「毎日」 (every day).",
    ja: "「毎日 走って います」は「毎日走っている」と、習慣的な反復動作を表します。動詞「走る」のて形「走って」に「います」を繋げた形です。"
  },
  n5_conj_81: {
    en: "「ご飯を 食べてから 出かけます」 means \"I go out after eating.\" The grammar pattern 「〜てから」 specifies that one action occurs after another. It is formed by attaching 「から」 to the て-form of the first verb 「食べる」 (to eat), which is 「食べて」.",
    ja: "「〜てから」は、ある動作が終わった後に次の動作を行う（〜した後に）という時系列順の表現です。「食べる」のて形「食べて」に「から」を接続します。"
  },
  n5_conj_82: {
    en: "「手を 洗ってから 食べます」 means \"I eat after washing my hands.\" It uses the sequential pattern 「〜てから」 (after doing...) attached to the て-form of the verb 「洗う」 (to wash), which is 「洗って」.",
    ja: "「手を 洗ってから 食べます」は「手を洗った後に食べる」という順序を表します。動詞「洗う」のて形である「洗って」に「から」を接続します。"
  },
  n5_conj_83: {
    en: "「宿題を してから 遊びます」 translates to \"I play after doing homework.\" The sequential pattern 「〜てから」 is attached to 「して」, which is the て-form of 「する」 (to do), forming 「してから」 (after doing).",
    ja: "「宿題を してから 遊びます」は「宿題をした後に遊ぶ」という意味で、義務を済ませてからレジャーを行う順序を示します。「する」のて形「して」に「から」を接続します。"
  },
  n5_conj_84: {
    en: "「起きて ください」 means \"Please wake up\" or \"Please get up.\" It is a polite request formed by attaching 「ください」 to 「起きて」, the て-form of the Group 2 verb 「起きる」 (to wake up/get up).",
    ja: "「起きて ください」は「起きてください」と、起床や起き上がることを丁寧にお願いする表現です。「起きる」のて形「起きて」に接続します。"
  },
  n5_conj_85: {
    en: "「電気を 消して ください」 means \"Please turn off the light.\" It is a polite request combining the direct object 「電気を」 (light) with 「消して ください」, which uses the て-form of 「消す」 (to turn off/extinguish) which is 「消して」.",
    ja: "「電気を 消して ください」は「電気を消してください」と、消灯を丁寧にお願いする表現です。動詞「消す」のて形である「消して」に「ください」を接続します。"
  },
  n5_conj_86: {
    en: "「ドアを 閉めて ください」 translates to \"Please close the door.\" It is a polite request using the て-form of the Group 2 verb 「閉める」 (to close), which is 「閉めて」, followed by 「ください」.",
    ja: "「ドアを 閉めて ください」は「ドアを閉めてください」という意味の丁寧な依頼表現です。「閉める」のて形である「閉めて」に接続します。"
  },
  n5_conj_87: {
    en: "「薬を 飲んで ください」 means \"Please take the medicine.\" In Japanese, you use the verb 「飲む」 (to drink/swallow) for taking medicine. It is combined here with the polite request pattern 「〜て ください」.",
    ja: "「薬を 飲んで ください」は「薬を飲んでください（服用してください）」と丁寧にお願いする表現です。日本語では薬に対して「飲む」を使うため、て形の「飲んで」に「ください」を繋げます。"
  },
  n5_conj_88: {
    en: "「笑わないで ください」 translates to \"Please do not laugh.\" It is a polite negative request that combines the negative (ない) form of the Group 1 verb 「笑う」 (to laugh), which is 「笑わない」, with 「で ください」.",
    ja: "「笑わないで ください」は「笑わないでください」と、笑うことを丁寧に制止する表現です。「笑う」の否定形（ない形）である「笑わない」に「で ください」を接続します。"
  },
  n5_conj_89: {
    en: "「遅く ならないで ください」 translates to \"Please don't be late\" or \"Please do not become late.\" It combines the change adverb 「遅く」 (late) with the polite negative request 「ならないで ください」, using the negative form of 「なる」 (to become), which is 「ならない」.",
    ja: "「遅く ならないで ください」は「遅くならないでください（遅れないでください）」という意味です。動詞「なる」の否定形「ならない」に「で ください」を接続しています。"
  },
  n5_conj_90: {
    en: "「泣かないで ください」 means \"Please do not cry.\" This polite negative request is formed by taking the negative (ない) form of 「泣く」 (to cry), which is 「泣かない」, and attaching 「で ください」.",
    ja: "「泣かないで ください」は「泣かないでください」と、泣く行為を丁寧に制止したり慰めたりする表現です。「泣く」の否定形「泣かない」を使用します。"
  },
  n5_conj_91: {
    en: "「買った ことが ありません」 translates to \"I have never bought (something).\" This pattern expresses a lack of experience. It attaches the negative experience suffix 「ことが ありません」 to the past-tense plain form (た-form) of 「買う」 (to buy), which is 「買った」.",
    ja: "「〜た ことが ありません」は過去の経験の否定（一度も〜したことがない）を表す表現です。「買う」のた形「買った」に「ことが ありません」を接続します。"
  },
  n5_conj_92: {
    en: "「乗った ことが ありません」 means \"I have never ridden (something).\" It describes lacking the experience of boarding or riding a vehicle, using the past-tense plain form (た-form) of the verb 「乗る」 (to ride/board), which is 「乗った」.",
    ja: "「乗った ことが ありません」は「（乗り物に）乗ったことが一度もない」という経験の否定を表します。動詞「乗る」のた形「乗った」に接続します。"
  },
  n5_conj_93: {
    en: "「ギターを 弾く ことが できます」 means \"I can play the guitar.\" The ability pattern 「〜こと が できます」 is attached to the dictionary form of the verb 「弾く」 (to play stringed instruments).",
    ja: "「ギターを 弾く ことが できます」は「ギターが弾ける」という演奏 of 能力を表します。「弾く」の辞書形に「ことが できます」を接続します。"
  },
  n5_conj_94: {
    en: "「自転車に 乗る ことが できます」 means \"I can ride a bicycle.\" It indicates the physical ability to ride a bike by appending 「ことが できます」 to 「乗る」, the dictionary form of the verb 「乗る」 (to ride).",
    ja: "「自転車に 乗る ことが できます」は「自転車に乗ることができる」という能力を表します。動詞「乗る」の辞書形に「ことが できます」を接続します。"
  },
  n5_conj_95: {
    en: "「友達に 会いたいです」 means \"I want to meet my friend.\" The desire suffix 「〜たいです」 is attached to the ます-stem of 「会う」 (to meet), which is 「会い」. The target person whom you want to meet is marked with the particle 「に」.",
    ja: "「友達に 会いたいです」は「友達に会いたい」という対面の願望を表します。動詞「会う」のます形語幹「会い」に「たいです」を接続し、会う対象を助詞「に」で表します。"
  },
  n5_conj_96: {
    en: "「医者に なりたいです」 translates to \"I want to become a doctor.\" It expresses a career aspiration. It attaches the desire suffix 「〜たいです」 to 「なり」, the ます-stem of the transition verb 「なる」 (to become).",
    ja: "「医者に なりたいです」は「医者になりたい」という将来の夢や変化の願望を表します。名詞「医者」のあとに「になりたいです」を接続します。"
  },
  n5_conj_97: {
    en: "「テニスを しましょう」 translates to \"Let's play tennis.\" The cohortative/suggestive suffix 「〜ましょう」 is attached to 「し」, the ます-stem of the verb 「する」 (to do), forming a polite invitation or suggestion to play.",
    ja: "「テニスを しましょう」は「テニスをしよう」と一緒にスポーツをすることを提案する表現です。「する」のます形語幹「し」に「ましょう」が接続した形です。"
  },
  n5_conj_98: {
    en: "「窓を 開けても いいですか」 translates to \"May I open the window?\" This phrase asks for permission politely. It is formed by attaching 「も いいですか」 to 「開けて」, the て-form of the verb 「開ける」 (to open).",
    ja: "「〜ても いいですか」は相手に許可を求める際の丁寧な表現です。動詞「開ける」のて形である「開けて」に接続します。"
  },
  n5_conj_99: {
    en: "「この水は 飲んでは いけません」 means \"You must not drink this water.\" The pattern 「〜ては いけません」 denotes prohibition. Here, it is attached to the て-form of the verb 「飲む」 (to drink), which is 「飲んで」.",
    ja: "「〜ては いけません」は強い禁止（〜してはだめ）を表す表現です。動詞「飲む」のて形「飲んで」に「は いけません」を接続し、飲料の禁止を伝えています。"
  },
  n5_conj_100: {
    en: "「日本語が 上手に なりたいです」 translates to \"I want to become good at Japanese.\" The transition verb 「なる」 (to become) is combined with the desire suffix 「〜たいです」 as 「なりたいです」. The な-adjective 「上手」 takes the particle 「に」.",
    ja: "「日本語が 上手に なりたいです」は「日本語が上手になりたい」という上達への願望を表します。な形容詞「上手（な）」の語幹に「になりたいです」を接続します。"
  }
};

const greetExplanations = {
  n5_g_31: {
    en: "「お先に 失礼します」 is a polite and standard set phrase used when you leave an office or social gathering before other people. 「お先に」 means \"ahead\" or \"beforehand,\" and 「失礼します」 means \"I am going to commit a rudeness (by leaving).\" The common reply to this from colleagues is 「お疲れ様でした」.",
    ja: "職場や集まりから他の人より先に退室・退社する時に使う非常に一般的な挨拶です。「お先に（失礼します）」と言うことで、先に帰る無礼を詫びる意味が含まれます。"
  },
  n5_g_32: {
    en: "「お久しぶりです」 means \"Long time no see\" or \"It has been a while.\" You use this greeting when you meet someone you haven't seen for a significant period (typically months or years). The prefix 「お」 and suffix 「です」 make it polite. For friends, you can casually say 「久しぶり！」 (Hisashiburi!).",
    ja: "しばらく会っていなかった人に再会した時に使う挨拶です。「お〜です」の形にすることで丁寧な表現になっています。親しい間柄では「久しぶり！」とカジュアルに言うことができます。"
  },
  n5_g_33: {
    en: "「よろしく お願いします」 is one of the most versatile and essential phrases in Japanese. It means \"Please look after me,\" \"I look forward to working with you,\" or \"Please do this favor for me.\" It is used during self-introductions, when starting a task with others, or when making requests.",
    ja: "自己紹介、仕事の依頼、共同作業の開始など、あらゆる場面で用いられる非常に重要な言葉です。相手に対して良好な関係や配慮をお願いするニュアンスがあります。"
  },
  n5_g_34: {
    en: "「かしこまりました」 is an extremely polite way of saying \"Certainly,\" \"I understand,\" or \"Understood.\" It is primarily used in business settings, hospitality (by shop or restaurant staff), or when speaking to a superior to show respect and acknowledge an instruction.",
    ja: "ビジネスシーンや接客業などで、上司や顧客の指示・要望を承諾したことを伝える極めて丁寧な表現です。「わかりました」の謙譲表現に当たります。"
  },
  n5_g_35: {
    en: "「いい 天気 ですね」 means \"Nice weather, isn't it?\" It is a friendly, conversational phrase used to make small talk or break the ice when greeting someone on a pleasant day. The sentence-ending particle 「ね」 invites agreement.",
    ja: "天気の良い日に、挨拶や世間話のきっかけ（アイスブレイク）として頻繁に使われる親しみやすい表現です。文末の「ね」は共感を誘う役割を持っています。"
  },
  n5_g_36: {
    en: "「 大丈夫 ですか」 translates to \"Are you okay?\" or \"Is it alright?\" It is a kind phrase used to ask about someone's well-being, to check if they need help, or to confirm if a situation or proposal is acceptable to them.",
    ja: "相手の体調や状況を気遣う時に使う言葉です。「平気ですか？」「問題ありませんか？」と尋ねる際に広く使われます。"
  },
  n5_g_37: {
    en: "「気をつけて」 means \"Be careful\" or \"Take care.\" It is a warm, casual parting phrase said to family, friends, or guests when they depart, wishing them a safe journey. In formal situations, you should say 「気をつけてください」 (Ki o tsukete kudasai).",
    ja: "外出する人や旅立つ人に向けて「安全に行ってね」という気遣いを込めてかける言葉です。より丁寧にするには「気をつけてください」と言います。"
  },
  n5_g_38: {
    en: "「どうも ありがとう」 means \"Thank you very much\" or \"Thanks a lot.\" Adding 「どうも」 (indeed/very much) to 「ありがとう」 makes the expression of gratitude warmer and slightly more polite, though it remains a friendly/casual phrase. Use 「どうもありがとうございます」 for full politeness.",
    ja: "親しい間柄で感謝を伝える表現です。「ありがとう」に「どうも」を付けることで感謝の度合いを強めています。より丁寧にする場合は「どうもありがとうございます」と言います。"
  },
  n5_g_39: {
    en: "「お邪魔します」 literally means \"I am going to get in your way\" or \"Excuse me for intruding.\" It is a crucial set phrase said immediately upon stepping inside someone else's house or office as a guest to show respect and apologize for the interruption.",
    ja: "他人の家や部屋、オフィスに入る瞬間に発するマナーとしての挨拶です。「あなたの空間にお邪魔させていただきます」という謙虚な気持ちを表します。"
  },
  n5_g_40: {
    en: "「お待たせしました」 means \"Sorry to keep you waiting\" or \"Thank you for waiting.\" It is a standard polite phrase used by shop/restaurant staff, business hosts, or friends upon arriving to meet someone who was waiting for them.",
    ja: "相手を待たせてしまった時に、「お待たせして申し訳ありません」「待っていてくれてありがとうございます」という謝罪と感謝を伝える丁寧な挨拶です。"
  },
  n5_g_41: {
    en: "「失礼します」 literally means \"I am going to commit a rudeness.\" It is a very common polite phrase used when entering a room (like a teacher's office), hanging up the phone, or walking past someone in a tight space. It serves as \"Excuse me\" or \"Goodbye\" in formal settings.",
    ja: "入室する時、退出する時、電話を切る時などに使う礼儀正しい表現です。「礼儀を欠いた行動をします」と事前に断ることで、相手への敬意を示します。"
  },
  n5_g_42: {
    en: "「どうぞ お座り ください」 translates to \"Please sit down\" or \"Please have a seat.\" It combines the encouraging adverb 「どうぞ」 (please/go ahead) with the polite request 「お座りください」, which is the respectful form of 「座る」 (to sit).",
    ja: "相手に対して席を勧める時の丁寧な表現です。「どうぞ」と「お座りください（座ってくださいの敬語表現）」を組み合わせることで、非常に親切で上品な響きになります。"
  },
  n5_g_43: {
    en: "「少々 お待ち ください」 is a very polite business/hospitality phrase meaning \"Please wait a moment.\" 「少々」 means \"a little/briefly,\" and 「お待ちください」 is the respectful request form of 「待つ」 (to wait). It is gentler and more formal than 「ちょっと待ってください」.",
    ja: "ビジネスや店舗での接客でよく使われる、「少しの間お待ちください」という極めて丁寧な表現です。「ちょっと待ってください」よりもフォーマルな表現です。"
  },
  n5_g_44: {
    en: "「もしもし」 is the standard Japanese greeting used exclusively on the telephone when answering a call or checking if the other person can hear you. It is derived from the verb 「申す」 (mousu - to speak humbly). It is not used for face-to-face greetings.",
    ja: "電話での通話開始時や、回線の調子を確かめる時に使われる専用の挨拶表現です。謙譲語である「申す（もうす）」の言い回しに由来しています。対面の会話では使いません。"
  },
  n5_g_45: {
    en: "「いらっしゃい」 is a friendly, casual way of welcoming someone into your home or shop. It is a shorter, warmer version of 「いらっしゃいませ」, typically used among family, friends, or in small, casual neighborhood stores.",
    ja: "家にお客さんや友人を招き入れる時や、親しい店で客を迎える時のカジュアルな歓迎表現です。「ようこそ来てくださいました」という意味です。"
  },
  n5_g_46: {
    en: "「お会い できて うれしいです」 means \"I am glad to meet you\" or \"I am happy that we could meet.\" It uses the humble form of 「会う」 (to meet), which is 「お会いする」, combined with the potential form 「できて」 (to be able to) and 「うれしいです」 (happy).",
    ja: "「会うことができて嬉しい」という喜びを相手に伝える丁寧な挨拶です。初対面や、久しぶりに会った相手に対して好意を表す際に非常に有効です。"
  },
  n5_g_47: {
    en: "「また 来週」 translates to \"See you next week.\" It is a common, casual parting phrase used among classmates, colleagues, or friends whom you expect to see again next week. 「また」 means \"again,\" and 「来週」 means \"next week.\"",
    ja: "来週また顔を合わせる予定がある相手（友人、同僚、クラスメイトなど）に使うカジュアルな別れの挨拶です。「また（再び）」と「来週」を組み合わせています。"
  },
  n5_g_48: {
    en: "「頑張って ください」 translates to \"Please do your best\" or \"Good luck.\" It combines theて-form of the verb 「頑張る」 (to persevere/do one's best), which is 「頑張って」, with 「ください」 to politely encourage someone before an exam, game, or challenging task.",
    ja: "試験やスポーツ、仕事などを控えた相手を鼓舞し、応援するための丁寧な表現です。「頑張る」のて形に「ください」を接続します。"
  },
  n5_g_49: {
    en: "「お誕生日 おめでとう」 translates to \"Happy Birthday.\" 「お誕生日」 means \"birthday\" (politely prefixed with 「お」), and 「おめでとう」 means \"congratulations.\" To make it formal (e.g., for superiors/teachers), you add 「ございます」 at the end: 「お誕生日おめでとうございます」.",
    ja: "誕生日の人を祝うための代表的な挨拶です。「お誕生日」に「おめでとう」を接続した形です。目上の人や丁寧に言う場合は、語尾に「ございます」を付けて「お誕生日おめでとうございます」と言います。"
  },
  n5_g_50: {
    en: "「あけまして おめでとう ございます」 is the traditional and polite greeting used to say \"Happy New Year\" in Japan. It is expressed once the new year has officially begun (never before). 「あけまして」 refers to the dawning/opening of the new year.",
    ja: "新年が明けた後に交わされる、最も代表的で丁寧な年頭の挨拶表現です。年が明ける前に言ってはいけないというマナーがあります。"
  }
};

function processFile(filePath, varName, explanations) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Let's find each question object and inject explanations
  // Since the files are structured as arrays of JS objects, we can parse them, or use a regex to update them safely.
  // Since we want to preserve exact formatting (including comments, etc.), we can parse the content into an array using a safe function execution,
  // or we can parse it and regenerate the whole array cleanly.
  // Wait! Let's just parse the content and write it back, as it is a pure JS file exporting a single variable.
  // Let's do a robust replacement by searching for each object by id and replacing/appending the explanation key.
  
  for (const [id, exp] of Object.entries(explanations)) {
    // Find the exact line matching this id
    const regex = new RegExp(`(\\{\\s*id:\\s*['"]${id}['"].*?)(\\s*\\})`);
    if (regex.test(content)) {
      const expStr = `, explanation: { en: ${JSON.stringify(exp.en)}, ja: ${JSON.stringify(exp.ja)} }`;
      // Let's check if explanation already exists (it shouldn't, but just in case)
      if (!content.includes(`id: '${id}'`) && !content.includes(`id: "${id}"`)) {
        console.warn(`Could not find unique id reference for ${id}`);
      }
      content = content.replace(regex, (match, p1, p2) => {
        if (p1.includes('explanation:')) {
          // If explanation is already there, don't double add
          return match;
        }
        return `${p1}${expStr}${p2}`;
      });
    } else {
      console.error(`ID ${id} not found in ${filePath} via regex!`);
    }
  }

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated ${filePath} successfully.`);
}

processFile(conjugationsFile, 'n5_conjugations', conjExplanations);
processFile(greetingsFile, 'n5_greetings', greetExplanations);
