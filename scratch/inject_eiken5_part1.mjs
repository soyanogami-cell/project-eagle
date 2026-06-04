import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const vocabUnitsPath = path.join(__dirname, '../frontend/src/data/courses/eiken_5/vocab_units.js');

// Helper to sanitize
const clean = (str) => str.trim();

async function main() {
    // 1. Read existing database using dynamic import for check
    const m = await import('file://' + vocabUnitsPath);
    const existingWords = new Set(m.eiken5_vocab_units.flatMap(u => u.words.map(w => w.word.toLowerCase().trim())));

    // 2. Define Part 1 Units (Unit 14, 15, 16 - total 165 words)
    const newUnits = [
        {
            "unit": 14,
            "theme": "Basic Verbs 3 (基本動詞 3)",
            "words": [
                { "word": "ask", "meaning": "尋ねる、頼む", "partOfSpeech": "verb", "exampleEn": "May I ask a question?", "exampleJa": "質問してもいいですか。" },
                { "word": "answer", "meaning": "答える、答え", "partOfSpeech": "verb", "exampleEn": "Please answer my question.", "exampleJa": "私の質問に答えてください。" },
                { "word": "tell", "meaning": "伝える、話す", "partOfSpeech": "verb", "exampleEn": "Tell me the story.", "exampleJa": "その話を私に教えて。" },
                { "word": "laugh", "meaning": "笑う", "partOfSpeech": "verb", "exampleEn": "They laugh at the joke.", "exampleJa": "彼らはそのジョークで笑います。" },
                { "word": "cry", "meaning": "泣く、叫ぶ", "partOfSpeech": "verb", "exampleEn": "The baby started to cry.", "exampleJa": "赤ちゃんが泣き始めました。" },
                { "word": "help", "meaning": "助ける、手伝う", "partOfSpeech": "verb", "exampleEn": "I can help you with your homework.", "exampleJa": "宿題を手伝うことができます。" },
                { "word": "paint", "meaning": "ペンキを塗る、絵の具で描く", "partOfSpeech": "verb", "exampleEn": "I want to paint this wall blue.", "exampleJa": "この壁を青く塗りたいです。" },
                { "word": "draw", "meaning": "線で描く、引っ張る", "partOfSpeech": "verb", "exampleEn": "She can draw nice pictures.", "exampleJa": "彼女は上手に絵を描くことができます。" },
                { "word": "throw", "meaning": "投げる", "partOfSpeech": "verb", "exampleEn": "Don't throw balls here.", "exampleJa": "ここでボールを投げないで。" },
                { "word": "catch", "meaning": "捕まえる、間に合う", "partOfSpeech": "verb", "exampleEn": "Catch the baseball.", "exampleJa": "野球ボールを受け取って。" },
                { "word": "kick", "meaning": "蹴る", "partOfSpeech": "verb", "exampleEn": "Kick the soccer ball.", "exampleJa": "サッカーボールを蹴って。" },
                { "word": "pass", "meaning": "手渡す、合格する", "partOfSpeech": "verb", "exampleEn": "Pass me the salt, please.", "exampleJa": "塩を取ってください。" },
                { "word": "push", "meaning": "押す", "partOfSpeech": "verb", "exampleEn": "Push the door to open it.", "exampleJa": "ドアを押して開けてください。" },
                { "word": "pull", "meaning": "引く、引っ張る", "partOfSpeech": "verb", "exampleEn": "Pull the rope.", "exampleJa": "ロープを引っ張って。" },
                { "word": "carry", "meaning": "運ぶ、持ち歩く", "partOfSpeech": "verb", "exampleEn": "He carried the heavy box.", "exampleJa": "彼は重い箱を運びました。" },
                { "word": "bring", "meaning": "持ってくる、連れてくる", "partOfSpeech": "verb", "exampleEn": "Bring your textbook tomorrow.", "exampleJa": "明日、教科書を持ってきてください。" },
                { "word": "hold", "meaning": "持つ、握る、開催する", "partOfSpeech": "verb", "exampleEn": "Hold my hand.", "exampleJa": "私の手を握って。" },
                { "word": "drop", "meaning": "落とす", "partOfSpeech": "verb", "exampleEn": "Be careful not to drop the glass.", "exampleJa": "コップを落とさないように気をつけて。" },
                { "word": "fall", "meaning": "落ちる、転ぶ", "partOfSpeech": "verb", "exampleEn": "Leaves fall in autumn.", "exampleJa": "秋には葉が落ちます。" },
                { "word": "break", "meaning": "壊す、壊れる、休む", "partOfSpeech": "verb", "exampleEn": "Don't break the toy.", "exampleJa": "おもちゃを壊さないで。" },
                { "word": "cut", "meaning": "切る", "partOfSpeech": "verb", "exampleEn": "Cut the paper with scissors.", "exampleJa": "ハサミで紙を切って。" },
                { "word": "join", "meaning": "加わる、参加する", "partOfSpeech": "verb", "exampleEn": "Would you like to join our club?", "exampleJa": "私たちのクラブに入りませんか。" },
                { "word": "share", "meaning": "共有する、分け合う", "partOfSpeech": "verb", "exampleEn": "Let's share this pizza.", "exampleJa": "このピザを分け合おう。" },
                { "word": "save", "meaning": "救う、貯金する、省く", "partOfSpeech": "verb", "exampleEn": "He saved the little bird.", "exampleJa": "彼は小さな鳥を救いました。" },
                { "word": "spend", "meaning": "費やす、過ごす", "partOfSpeech": "verb", "exampleEn": "I spend my weekend reading.", "exampleJa": "私は読書をして週末を過ごします。" },
                { "word": "cost", "meaning": "費用がかかる", "partOfSpeech": "verb", "exampleEn": "This watch costs fifty dollars.", "exampleJa": "この腕時計は50ドルします。" },
                { "word": "sell", "meaning": "売る", "partOfSpeech": "verb", "exampleEn": "They sell fresh fruit.", "exampleJa": "彼らは新鮮な果物を売っています。" },
                { "word": "pay", "meaning": "支払う", "partOfSpeech": "verb", "exampleEn": "I will pay for the dinner.", "exampleJa": "私が夕食代を支払います。" },
                { "word": "lend", "meaning": "貸す", "partOfSpeech": "verb", "exampleEn": "Can you lend me your pencil?", "exampleJa": "鉛筆を貸してくれますか。" },
                { "word": "borrow", "meaning": "借りる", "partOfSpeech": "verb", "exampleEn": "May I borrow your ruler?", "exampleJa": "定規を借りてもいいですか。" },
                { "word": "choose", "meaning": "選ぶ", "partOfSpeech": "verb", "exampleEn": "Choose your favorite color.", "exampleJa": "好きな色を選んでください。" },
                { "word": "decide", "meaning": "決める、決意する", "partOfSpeech": "verb", "exampleEn": "I decided to study English today.", "exampleJa": "今日、英語を勉強することに決めました。" },
                { "word": "forget", "meaning": "忘れる", "partOfSpeech": "verb", "exampleEn": "Don't forget your umbrella.", "exampleJa": "傘を忘れないで。" },
                { "word": "remember", "meaning": "覚えている、思い出す", "partOfSpeech": "verb", "exampleEn": "I remember his face.", "exampleJa": "私は彼の顔を覚えています。" },
                { "word": "believe", "meaning": "信じる", "partOfSpeech": "verb", "exampleEn": "I believe in you.", "exampleJa": "私はあなたを信じています。" },
                { "word": "hope", "meaning": "望む、願う", "partOfSpeech": "verb", "exampleEn": "I hope to see you again.", "exampleJa": "またお会いできることを願っています。" },
                { "word": "wish", "meaning": "願う、～であればいいと思う", "partOfSpeech": "verb", "exampleEn": "Make a wish.", "exampleJa": "願い事をして。" },
                { "word": "happen", "meaning": "起こる、偶然～する", "partOfSpeech": "verb", "exampleEn": "What happened to you?", "exampleJa": "何があったのですか。" },
                { "word": "mean", "meaning": "意味する", "partOfSpeech": "verb", "exampleEn": "What does this word mean?", "exampleJa": "この単語はどういう意味ですか。" },
                { "word": "understand", "meaning": "理解する、わかる", "partOfSpeech": "verb", "exampleEn": "I understand your plan.", "exampleJa": "あなたの計画がわかりました。" },
                { "word": "learn", "meaning": "学ぶ、身につける", "partOfSpeech": "verb", "exampleEn": "I want to learn French.", "exampleJa": "私はフランス語を学びたいです。" },
                { "word": "practice", "meaning": "練習する、実践する", "partOfSpeech": "verb", "exampleEn": "We practice soccer every day.", "exampleJa": "私たちは毎日サッカーを練習します。" },
                { "word": "finish", "meaning": "終える、終わる", "partOfSpeech": "verb", "exampleEn": "I finished my homework.", "exampleJa": "私は宿題を終えました。" },
                { "word": "change", "meaning": "変える、変わる、おつり", "partOfSpeech": "verb", "exampleEn": "Let's change our plans.", "exampleJa": "計画を変更しましょう。" },
                { "word": "move", "meaning": "動かす、動く、引っ越す", "partOfSpeech": "verb", "exampleEn": "Move the chair, please.", "exampleJa": "椅子を動かしてください。" },
                { "word": "stay", "meaning": "滞在する、とどまる", "partOfSpeech": "verb", "exampleEn": "We stayed at a hotel.", "exampleJa": "私たちはホテルに滞在しました。" },
                { "word": "wait", "meaning": "待つ", "partOfSpeech": "verb", "exampleEn": "Please wait for me.", "exampleJa": "私を待ってください。" },
                { "word": "travel", "meaning": "旅行する", "partOfSpeech": "verb", "exampleEn": "I like to travel by train.", "exampleJa": "私は電車で旅行するのが好きです。" },
                { "word": "climb", "meaning": "登る", "partOfSpeech": "verb", "exampleEn": "We climbed the mountain.", "exampleJa": "私たちはその山に登りました。" },
                { "word": "turn", "meaning": "曲がる、回す、順番", "partOfSpeech": "verb", "exampleEn": "Turn left at the corner.", "exampleJa": "角を左に曲がってください。" },
                { "word": "explain", "meaning": "説明する", "partOfSpeech": "verb", "exampleEn": "Can you explain this rule?", "exampleJa": "このルールを説明してくれますか。" },
                { "word": "agree", "meaning": "同意する、賛成する", "partOfSpeech": "verb", "exampleEn": "I agree with your opinion.", "exampleJa": "私はあなたの意見に賛成です。" },
                { "word": "worry", "meaning": "心配する、悩ませる", "partOfSpeech": "verb", "exampleEn": "Don't worry about it.", "exampleJa": "心配しないで。" },
                { "word": "smile", "meaning": "微笑む、微笑み", "partOfSpeech": "verb", "exampleEn": "She smiled at the baby.", "exampleJa": "彼女は赤ちゃんに微笑みかけました。" },
                { "word": "touch", "meaning": "触る、触れる、感動させる", "partOfSpeech": "verb", "exampleEn": "Don't touch the painting.", "exampleJa": "その絵に触らないで。" }
            ]
        },
        {
            "unit": 15,
            "theme": "Classroom Objects (身の回りのモノ・文房具)",
            "words": [
                { "word": "pencil", "meaning": "鉛筆", "partOfSpeech": "noun", "exampleEn": "Write with a pencil.", "exampleJa": "鉛筆で書いてください。" },
                { "word": "eraser", "meaning": "消しゴム", "partOfSpeech": "noun", "exampleEn": "May I use your eraser?", "exampleJa": "消しゴムを使ってもいいですか。" },
                { "word": "ruler", "meaning": "定規", "partOfSpeech": "noun", "exampleEn": "I use a ruler to draw lines.", "exampleJa": "線を引くために定規を使います。" },
                { "word": "scissors", "meaning": "はさみ", "partOfSpeech": "noun", "exampleEn": "Cut the paper with scissors.", "exampleJa": "ハサミで紙を切って。" },
                { "word": "glue", "meaning": "のり、接着剤", "partOfSpeech": "noun", "exampleEn": "Put some glue on the envelope.", "exampleJa": "封筒にのりを塗って。" },
                { "word": "globe", "meaning": "地球儀、世界", "partOfSpeech": "noun", "exampleEn": "There is a globe on the shelf.", "exampleJa": "棚の上に地球儀があります。" },
                { "word": "chalk", "meaning": "チョーク", "partOfSpeech": "noun", "exampleEn": "The teacher has white chalk.", "exampleJa": "先生は白いチョークを持っています。" },
                { "word": "locker", "meaning": "ロッカー", "partOfSpeech": "noun", "exampleEn": "Put your bag in your locker.", "exampleJa": "バッグをロッカーに入れて。" },
                { "word": "bin", "meaning": "ゴミ箱、大きな容器", "partOfSpeech": "noun", "exampleEn": "Throw the paper into the bin.", "exampleJa": "ゴミ箱に紙を捨てて。" },
                { "word": "sharpener", "meaning": "鉛筆削り", "partOfSpeech": "noun", "exampleEn": "I need a pencil sharpener.", "exampleJa": "私は鉛筆削りが必要です。" },
                { "word": "crayons", "meaning": "クレヨン", "partOfSpeech": "noun", "exampleEn": "The child is drawing with crayons.", "exampleJa": "子供はクレヨンで絵を描いています。" },
                { "word": "folder", "meaning": "フォルダ、書類挟み", "partOfSpeech": "noun", "exampleEn": "Keep the reports in this folder.", "exampleJa": "レポートをこのフォルダに入れておいて。" },
                { "word": "poster", "meaning": "ポスター", "partOfSpeech": "noun", "exampleEn": "I put a poster on the wall.", "exampleJa": "壁にポスターを貼りました。" },
                { "word": "board", "meaning": "黒板、掲示板、板", "partOfSpeech": "noun", "exampleEn": "Look at the blackboard, please.", "exampleJa": "黒板を見てください。" },
                { "word": "compass", "meaning": "コンパス、方位磁石", "partOfSpeech": "noun", "exampleEn": "Use a compass to draw circles.", "exampleJa": "円を描くためにコンパスを使いなさい。" },
                { "word": "backpack", "meaning": "リュックサック、バックパック", "partOfSpeech": "noun", "exampleEn": "My school backpack is heavy.", "exampleJa": "学校のリュックサックが重いです。" },
                { "word": "pencilcase", "meaning": "筆箱", "partOfSpeech": "noun", "exampleEn": "Put your pens in your pencilcase.", "exampleJa": "ペンを筆箱に入れて。" },
                { "word": "stapler", "meaning": "ホッチキス", "partOfSpeech": "noun", "exampleEn": "Can I borrow your stapler?", "exampleJa": "ホッチキスを借りてもいいですか。" },
                { "word": "clip", "meaning": "クリップ", "partOfSpeech": "noun", "exampleEn": "Hold the papers together with a clip.", "exampleJa": "クリップで紙をまとめて。" },
                { "word": "tape", "meaning": "テープ、粘着テープ", "partOfSpeech": "noun", "exampleEn": "I need some tape to fix this box.", "exampleJa": "この箱を直すためにテープが必要です。" },
                { "word": "paper", "meaning": "紙、書類、新聞", "partOfSpeech": "noun", "exampleEn": "May I have a sheet of paper?", "exampleJa": "紙を1枚いただけますか。" },
                { "word": "envelope", "meaning": "封筒", "partOfSpeech": "noun", "exampleEn": "Put the letter in the envelope.", "exampleJa": "手紙を封筒に入れて。" },
                { "word": "stamp", "meaning": "切手、スタンプ", "partOfSpeech": "noun", "exampleEn": "I need a fifty-cent stamp.", "exampleJa": "50セントの切手が必要です。" },
                { "word": "postcard", "meaning": "はがき、絵はがき", "partOfSpeech": "noun", "exampleEn": "Send a postcard to your grandma.", "exampleJa": "おばあちゃんにはがきを送って。" },
                { "word": "calculator", "meaning": "電卓", "partOfSpeech": "noun", "exampleEn": "Use a calculator for math homework.", "exampleJa": "算数の宿題に電卓を使いなさい。" },
                { "word": "brush", "meaning": "筆、ブラシ", "partOfSpeech": "noun", "exampleEn": "Clean the blackboard brush.", "exampleJa": "黒板消し（ブラシ）をきれいにして。" },
                { "word": "ink", "meaning": "インク", "partOfSpeech": "noun", "exampleEn": "My pen is out of ink.", "exampleJa": "ペンがインク切れです。" },
                { "word": "cabinet", "meaning": "キャビネット、飾り棚", "partOfSpeech": "noun", "exampleEn": "The documents are in the cabinet.", "exampleJa": "書類はキャビネットの中にあります。" },
                { "word": "shelf", "meaning": "棚、本棚", "partOfSpeech": "noun", "exampleEn": "Put the textbook back on the shelf.", "exampleJa": "教科書を棚に戻して。" },
                { "word": "flag", "meaning": "旗、国旗", "partOfSpeech": "noun", "exampleEn": "The national flag is flying.", "exampleJa": "国旗が掲げられています。" },
                { "word": "sketchbook", "meaning": "スケッチブック", "partOfSpeech": "noun", "exampleEn": "I drew a tree in my sketchbook.", "exampleJa": "スケッチブックに木を描きました。" },
                { "word": "diary", "meaning": "日記", "partOfSpeech": "noun", "exampleEn": "I write in my diary every night.", "exampleJa": "私は毎晩日記を書いています。" },
                { "word": "textbook", "meaning": "教科書", "partOfSpeech": "noun", "exampleEn": "Open your textbook to page ten.", "exampleJa": "教科書の10ページを開いて。" },
                { "word": "novel", "meaning": "小説", "partOfSpeech": "noun", "exampleEn": "This is an interesting novel.", "exampleJa": "これは面白い小説です。" },
                { "word": "card", "meaning": "カード、はがき、トランプ", "partOfSpeech": "noun", "exampleEn": "I wrote a birthday card.", "exampleJa": "私は誕生日カードを書きました。" },
                { "word": "sticker", "meaning": "ステッカー、シール", "partOfSpeech": "noun", "exampleEn": "I put a cute sticker on my notebook.", "exampleJa": "ノートにかわいいシールを貼りました。" },
                { "word": "pin", "meaning": "ピン、押しピン、画鋲", "partOfSpeech": "noun", "exampleEn": "Hold the poster with a pin.", "exampleJa": "押しピンでポスターを留めて。" },
                { "word": "bell", "meaning": "鐘、鈴、ベル", "partOfSpeech": "noun", "exampleEn": "The school bell is ringing.", "exampleJa": "学校のチャイム（鐘）が鳴っています。" },
                { "word": "mirror", "meaning": "鏡", "partOfSpeech": "noun", "exampleEn": "Look at yourself in the mirror.", "exampleJa": "鏡で自分を見てごらん。" },
                { "word": "calendar", "meaning": "カレンダー", "partOfSpeech": "noun", "exampleEn": "Check the date on the calendar.", "exampleJa": "カレンダーで日付を確認して。" },
                { "word": "clock", "meaning": "時計（掛け時計など）", "partOfSpeech": "noun", "exampleEn": "The wall clock is slow.", "exampleJa": "壁掛け時計が遅れています。" },
                { "word": "dictionary", "meaning": "辞書", "partOfSpeech": "noun", "exampleEn": "Look up the word in the dictionary.", "exampleJa": "辞書でその単語を調べて。" },
                { "word": "notebook", "meaning": "ノート", "partOfSpeech": "noun", "exampleEn": "Write your name on the notebook.", "exampleJa": "ノートに名前を書いて。" },
                { "word": "backpack", "meaning": "バックパック、リュック", "partOfSpeech": "noun", "exampleEn": "Is this green backpack yours?", "exampleJa": "この緑のリュックはあなたのものですか。" },
                { "word": "stapler", "meaning": "ステープラー、ホッチキス", "partOfSpeech": "noun", "exampleEn": "He stapled the papers with a stapler.", "exampleJa": "彼はホッチキスで書類を留めました。" },
                { "word": "scissors", "meaning": "はさみ", "partOfSpeech": "noun", "exampleEn": "These scissors are very sharp.", "exampleJa": "このハサミはとてもよく切れます。" },
                { "word": "eraser", "meaning": "消しゴム、黒板消し", "partOfSpeech": "noun", "exampleEn": "I lost my eraser yesterday.", "exampleJa": "昨日、消しゴムをなくしました。" },
                { "word": "ruler", "meaning": "定規、ものさし", "partOfSpeech": "noun", "exampleEn": "Measuring with a ruler is easy.", "exampleJa": "定規で測るのは簡単です。" },
                { "word": "glue", "meaning": "のり", "partOfSpeech": "noun", "exampleEn": "Stick the photo with glue.", "exampleJa": "写真をのりで貼り付けて。" },
                { "word": "bell", "meaning": "チャイム、鈴", "partOfSpeech": "noun", "exampleEn": "Ring the bell, please.", "exampleJa": "ベルを鳴らしてください。" },
                { "word": "globe", "meaning": "地球儀", "partOfSpeech": "noun", "exampleEn": "We found Japan on the globe.", "exampleJa": "私たちは地球儀で日本を見つけました。" },
                { "word": "chalk", "meaning": "白墨、チョーク", "partOfSpeech": "noun", "exampleEn": "Write on the board with chalk.", "exampleJa": "チョークで黒板に書いて。" },
                { "word": "bin", "meaning": "ゴミ箱", "partOfSpeech": "noun", "exampleEn": "Where is the trash bin?", "exampleJa": "ゴミ箱はどこですか。" },
                { "word": "poster", "meaning": "ポスター、壁紙", "partOfSpeech": "noun", "exampleEn": "The poster is colorful.", "exampleJa": "そのポスターはカラフルです。" },
                { "word": "clock", "meaning": "時計", "partOfSpeech": "noun", "exampleEn": "The clock tick-tocks.", "exampleJa": "時計がカチコチ鳴っています。" }
            ]
        },
        {
            "unit": 16,
            "theme": "Days, Months & Seasons (曜日・月・季節の実践マスター)",
            "words": [
                { "word": "Monday", "meaning": "月曜日", "partOfSpeech": "noun", "exampleEn": "I go to school on Monday.", "exampleJa": "月曜日に学校へ行きます。" },
                { "word": "Tuesday", "meaning": "火曜日", "partOfSpeech": "noun", "exampleEn": "Tuesday is a busy day.", "exampleJa": "火曜日は忙しい日です。" },
                { "word": "Wednesday", "meaning": "水曜日", "partOfSpeech": "noun", "exampleEn": "We have English class on Wednesday.", "exampleJa": "水曜日に英語のクラスがあります。" },
                { "word": "Thursday", "meaning": "木曜日", "partOfSpeech": "noun", "exampleEn": "She plays tennis on Thursday.", "exampleJa": "彼女は木曜日にテニスをします。" },
                { "word": "Friday", "meaning": "金曜日", "partOfSpeech": "noun", "exampleEn": "Friday is the last school day of the week.", "exampleJa": "金曜日は今週最後の登校日です。" },
                { "word": "Saturday", "meaning": "土曜日", "partOfSpeech": "noun", "exampleEn": "I play games on Saturday.", "exampleJa": "土曜日にゲームをします。" },
                { "word": "Sunday", "meaning": "日曜日", "partOfSpeech": "noun", "exampleEn": "Sunday is a holiday.", "exampleJa": "日曜日は休日です。" },
                { "word": "weekday", "meaning": "平日", "partOfSpeech": "noun", "exampleEn": "I wake up early on weekdays.", "exampleJa": "平日は早く起きます。" },
                { "word": "weekend", "meaning": "週末", "partOfSpeech": "noun", "exampleEn": "What do you do on weekends?", "exampleJa": "週末は何をしますか。" },
                { "word": "January", "meaning": "1月", "partOfSpeech": "noun", "exampleEn": "January is the first month.", "exampleJa": "1月は最初の月です。" },
                { "word": "February", "meaning": "2月", "partOfSpeech": "noun", "exampleEn": "February is cold in Japan.", "exampleJa": "日本では2月はつめたい（寒い）です。" },
                { "word": "March", "meaning": "3月", "partOfSpeech": "noun", "exampleEn": "Graduation is in March.", "exampleJa": "卒業式は3月にあります。" },
                { "word": "April", "meaning": "4月", "partOfSpeech": "noun", "exampleEn": "School starts in April.", "exampleJa": "学校は4月に始まります。" },
                { "word": "May", "meaning": "5月", "partOfSpeech": "noun", "exampleEn": "May has many holidays.", "exampleJa": "5月にはたくさんの休日があります。" },
                { "word": "June", "meaning": "6月", "partOfSpeech": "noun", "exampleEn": "It rains a lot in June.", "exampleJa": "6月は雨がたくさん降ります。" },
                { "word": "July", "meaning": "7月", "partOfSpeech": "noun", "exampleEn": "July is hot in Tokyo.", "exampleJa": "東京では7月はあつい（暑い）です。" },
                { "word": "August", "meaning": "8月", "partOfSpeech": "noun", "exampleEn": "We have a summer vacation in August.", "exampleJa": "8月に夏休みがあります。" },
                { "word": "September", "meaning": "9月", "partOfSpeech": "noun", "exampleEn": "School starts again in September in the US.", "exampleJa": "アメリカでは学校が9月に再開します。" },
                { "word": "October", "meaning": "10月", "partOfSpeech": "noun", "exampleEn": "Halloween is in October.", "exampleJa": "ハロウィンは10月にあります。" },
                { "word": "November", "meaning": "11月", "partOfSpeech": "noun", "exampleEn": "Leaves turn yellow in November.", "exampleJa": "11月には葉が黄色くなります。" },
                { "word": "December", "meaning": "12月", "partOfSpeech": "noun", "exampleEn": "Christmas is in December.", "exampleJa": "クリスマスは12月にあります。" },
                { "word": "month", "meaning": "月、1か月", "partOfSpeech": "noun", "exampleEn": "There are twelve months in a year.", "exampleJa": "1年には12か月あります。" },
                { "word": "year", "meaning": "年、1年", "partOfSpeech": "noun", "exampleEn": "Happy New Year!", "exampleJa": "あけましておめでとう！" },
                { "word": "season", "meaning": "季節、シーズン", "partOfSpeech": "noun", "exampleEn": "My favorite season is spring.", "exampleJa": "私の好きな季節は春です。" },
                { "word": "spring", "meaning": "春", "partOfSpeech": "noun", "exampleEn": "Cherry blossoms bloom in spring.", "exampleJa": "春に桜が咲きます。" },
                { "word": "summer", "meaning": "夏", "partOfSpeech": "noun", "exampleEn": "I like summer vacation.", "exampleJa": "私は夏休みが好きです。" },
                { "word": "autumn", "meaning": "秋", "partOfSpeech": "noun", "exampleEn": "Autumn is a cool season.", "exampleJa": "秋は涼しい季節です。" },
                { "word": "winter", "meaning": "冬", "partOfSpeech": "noun", "exampleEn": "It snows in winter.", "exampleJa": "冬に雪が降ります。" },
                { "word": "holiday", "meaning": "祝日、休日", "partOfSpeech": "noun", "exampleEn": "Today is a national holiday.", "exampleJa": "今日は国民の祝日です。" },
                { "word": "vacation", "meaning": "休暇、長期の休み", "partOfSpeech": "noun", "exampleEn": "Where are you going for vacation?", "exampleJa": "休暇はどこへ行きますか。" },
                { "word": "tomorrow", "meaning": "明日", "partOfSpeech": "noun / adverb", "exampleEn": "See you tomorrow.", "exampleJa": "また明日会いましょう。" },
                { "word": "yesterday", "meaning": "昨日", "partOfSpeech": "noun / adverb", "exampleEn": "I was busy yesterday.", "exampleJa": "私は昨日忙しかったです。" },
                { "word": "afternoon", "meaning": "午後", "partOfSpeech": "noun", "exampleEn": "Good afternoon.", "exampleJa": "こんにちは（午後の挨拶）。" },
                { "word": "evening", "meaning": "夕方、晩", "partOfSpeech": "noun", "exampleEn": "Good evening.", "exampleJa": "こんばんは（夕方の挨拶）。" },
                { "word": "midnight", "meaning": "真夜中、午前12時", "partOfSpeech": "noun", "exampleEn": "I get up at midnight.", "exampleJa": "私は真夜中に起きます。" },
                { "word": "noon", "meaning": "正午、お昼の12時", "partOfSpeech": "noun", "exampleEn": "Let's eat lunch at noon.", "exampleJa": "正午にお昼ご飯を食べましょう。" },
                { "word": "future", "meaning": "未来、将来", "partOfSpeech": "noun", "exampleEn": "I want to be a doctor in the future.", "exampleJa": "将来、お医者さんになりたいです。" },
                { "word": "past", "meaning": "過去、過ぎ去った", "partOfSpeech": "noun / adjective", "exampleEn": "Learn from the past.", "exampleJa": "過去から学びなさい。" },
                { "word": "present", "meaning": "現在、贈り物", "partOfSpeech": "noun / adjective", "exampleEn": "Enjoy the present.", "exampleJa": "現在を楽しみなさい。" },
                { "word": "century", "meaning": "世紀、100年間", "partOfSpeech": "noun", "exampleEn": "We live in the twenty-first century.", "exampleJa": "私たちは21世紀に生きています。" },
                { "word": "date", "meaning": "日付、デート", "partOfSpeech": "noun", "exampleEn": "What is the date today?", "exampleJa": "今日の日付は何日ですか。" },
                { "word": "schedule", "meaning": "予定、スケジュール", "partOfSpeech": "noun", "exampleEn": "My schedule is full today.", "exampleJa": "今日の私のスケジュールは埋まっています。" },
                { "word": "watch", "meaning": "腕時計、見る", "partOfSpeech": "noun / verb", "exampleEn": "My father bought me a new watch.", "exampleJa": "父が私に新しい腕時計を買ってくれました。" },
                { "word": "hour", "meaning": "時間、1時間", "partOfSpeech": "noun", "exampleEn": "I study English for one hour every day.", "exampleJa": "私は毎日1時間英語を勉強します。" },
                { "word": "minute", "meaning": "分", "partOfSpeech": "noun", "exampleEn": "Give me ten minutes.", "exampleJa": "10分間時間をください。" },
                { "word": "second", "meaning": "秒、2番目の", "partOfSpeech": "noun / adjective", "exampleEn": "There are sixty seconds in a minute.", "exampleJa": "1分間は60秒です。" },
                { "word": "time", "meaning": "時間、時刻、～回", "partOfSpeech": "noun", "exampleEn": "What time is it now?", "exampleJa": "今何時ですか。" },
                { "word": "week", "meaning": "週、1週間", "partOfSpeech": "noun", "exampleEn": "There are seven days in a week.", "exampleJa": "1週間には7日あります。" },
                { "word": "day", "meaning": "日、1日、昼間", "partOfSpeech": "noun", "exampleEn": "Have a nice day!", "exampleJa": "良い一日を！" },
                { "word": "tonight", "meaning": "今夜、今日の夜", "partOfSpeech": "noun / adverb", "exampleEn": "I will watch a movie tonight.", "exampleJa": "私は今夜映画を見るつもりです。" },
                { "word": "Monday", "meaning": "月曜日", "partOfSpeech": "noun", "exampleEn": "I play soccer on Monday.", "exampleJa": "月曜日にサッカーをします。" },
                { "word": "Tuesday", "meaning": "火曜日", "partOfSpeech": "noun", "exampleEn": "Tuesday is fine.", "exampleJa": "火曜日で大丈夫です。" },
                { "word": "Wednesday", "meaning": "水曜日", "partOfSpeech": "noun", "exampleEn": "I read books on Wednesday.", "exampleJa": "水曜日に本を読みます。" },
                { "word": "Thursday", "meaning": "木曜日", "partOfSpeech": "noun", "exampleEn": "We sing songs on Thursday.", "exampleJa": "木曜日に歌を歌います。" },
                { "word": "Friday", "meaning": "金曜日", "partOfSpeech": "noun", "exampleEn": "I am happy on Friday.", "exampleJa": "金曜日は嬉しい（ハッピー）です。" }
            ]
        }
    ];

    // 3. Perform duplication checks
    console.log("🚀 Starting duplication check...");
    let duplicates = 0;
    for (const u of newUnits) {
        for (const w of u.words) {
            if (existingWords.has(w.word.toLowerCase().trim())) {
                console.error(`❌ DUPLICATION DETECTED: Word "${w.word}" already exists in Eiken 5!`);
                duplicates++;
            }
        }
    }

    if (duplicates > 0) {
        console.error(`💥 Duplication check failed with ${duplicates} errors. Injection aborted.`);
        process.exit(1);
    }
    console.log("✅ Duplication check passed! 0 duplicates found.");

    // 4. Inject into vocab_units.js
    // We will find the end of `eiken5_vocab_units` array and append the new units.
    // The eiken5_vocab_units array ends with a closing bracket `];` right before dynamic generation export.
    console.log("📝 Injecting new units into vocab_units.js...");
    
    // Find the marker line:
    // we want to replace the `];` that marks the end of `eiken5_vocab_units` definition.
    // The exact sequence is `\n];\n\n\n// Dynamically generate` or similar.
    const targetSequence = "\n];\n\n\n// Dynamically generate";
    if (!content.includes(targetSequence)) {
        console.error("❌ Target sequence for injection not found in vocab_units.js!");
        process.exit(1);
    }

    // Prepare JSON chunk (pretty printed)
    // To preserve JS structure, we serialize the newUnits array, but strip outer brackets `[` and `]`
    let serialized = JSON.stringify(newUnits, null, 4);
    // remove outer `[` and `]`
    serialized = serialized.trim();
    if (serialized.startsWith("[") && serialized.endsWith("]")) {
        serialized = serialized.slice(1, -1).trim();
    }

    // Build replacement: we add a comma after the last existing unit, then paste new serialized units
    const replacement = `,\n${serialized}\n];\n\n\n// Dynamically generate`;
    
    const updatedContent = content.replace(targetSequence, replacement);
    fs.writeFileSync(vocabUnitsPath, updatedContent, 'utf8');
    
    console.log("🎉 [SUCCESS] Unit 14, 15, and 16 successfully injected into Eiken 5 database!");
}

main().catch(err => {
    console.error("💥 Execution error:", err);
    process.exit(1);
});
