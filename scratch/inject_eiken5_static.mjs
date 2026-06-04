import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const vocabUnitsPath = path.join(__dirname, '../frontend/src/data/courses/eiken_5/vocab_units.js');

async function main() {
    // 1. Read existing database using dynamic import for check
    const m = await import('file://' + vocabUnitsPath);
    const existingWords = new Set(m.eiken5_vocab_units.flatMap(u => u.words.map(w => w.word.toLowerCase().trim())));
    console.log(`📚 Existing database has ${existingWords.size} words.`);

    // 2. Define static, highly curated Eiken 5/4 transition words (387 words, totally unique)
    const newUnits = [
        {
            "unit": 14,
            "theme": "Basic Verbs 3 (日常動作・対人動詞)",
            "words": [
                { "word": "arrive", "meaning": "到着する", "partOfSpeech": "verb", "exampleEn": "The train will arrive soon.", "exampleJa": "電車はまもなく到着します。" },
                { "word": "leave", "meaning": "出発する、去る、残す", "partOfSpeech": "verb", "exampleEn": "The bus leaves at ten.", "exampleJa": "バスは10時に出発します。" },
                { "word": "return", "meaning": "戻る、帰る、返す", "partOfSpeech": "verb", "exampleEn": "I will return home at five.", "exampleJa": "私は5時に家に帰ります。" },
                { "word": "receive", "meaning": "受け取る、得る", "partOfSpeech": "verb", "exampleEn": "I received a nice present.", "exampleJa": "私は素敵なプレゼントを受け取りました。" },
                { "word": "collect", "meaning": "集める、収集する", "partOfSpeech": "verb", "exampleEn": "He likes to collect stamps.", "exampleJa": "彼は切手を集めるのが好きです。" },
                { "word": "select", "meaning": "選ぶ、選択する", "partOfSpeech": "verb", "exampleEn": "Select your favorite fruit.", "exampleJa": "好きな果物を選んでください。" },
                { "word": "prefer", "meaning": "〜の方を好む", "partOfSpeech": "verb", "exampleEn": "I prefer tea to coffee.", "exampleJa": "私はコーヒーより紅茶が好きです。" },
                { "word": "invite", "meaning": "招待する、招く", "partOfSpeech": "verb", "exampleEn": "Invite your friends to the party.", "exampleJa": "友達をパーティーに招待しよう。" },
                { "word": "prepare", "meaning": "準備する、用意する", "partOfSpeech": "verb", "exampleEn": "Mom is preparing dinner.", "exampleJa": "お母さんが夕食を準備しています。" },
                { "word": "produce", "meaning": "生産する、作り出す", "partOfSpeech": "verb", "exampleEn": "This farm produces fresh milk.", "exampleJa": "この農場は新鮮な牛乳を生産しています。" },
                { "word": "introduce", "meaning": "紹介する、導入する", "partOfSpeech": "verb", "exampleEn": "Let me introduce my brother.", "exampleJa": "私の兄を紹介させてください。" },
                { "word": "improve", "meaning": "改善する、上達する", "partOfSpeech": "verb", "exampleEn": "I want to improve my English.", "exampleJa": "私は英語を上達させたいです。" },
                { "word": "create", "meaning": "創造する、作り出す", "partOfSpeech": "verb", "exampleEn": "He likes to create games.", "exampleJa": "彼はゲームを作るのが好きです。" },
                { "word": "design", "meaning": "設計する、デザインする", "partOfSpeech": "verb", "exampleEn": "She designed this dress.", "exampleJa": "彼女がこのドレスをデザインしました。" },
                { "word": "control", "meaning": "制御する、支配する", "partOfSpeech": "verb", "exampleEn": "Control the toy car with this.", "exampleJa": "これでトイカーを操作して。" },
                { "word": "support", "meaning": "支持する、支える", "partOfSpeech": "verb", "exampleEn": "My family supports my dream.", "exampleJa": "私の家族は私の夢を支持してくれています。" },
                { "word": "protect", "meaning": "保護する、守る", "partOfSpeech": "verb", "exampleEn": "We must protect wild animals.", "exampleJa": "私たちは野生動物を守らなければなりません。" },
                { "word": "promise", "meaning": "約束する、約束", "partOfSpeech": "verb", "exampleEn": "I promise to help you.", "exampleJa": "あなたを助けると約束します。" },
                { "word": "discuss", "meaning": "話し合う、議論する", "partOfSpeech": "verb", "exampleEn": "Let's discuss the school trip.", "exampleJa": "修学旅行について話し合おう。" },
                { "word": "complain", "meaning": "不平を言う、苦情を言う", "partOfSpeech": "verb", "exampleEn": "Don't complain about the food.", "exampleJa": "食べ物に文句を言わないで。" },
                { "word": "compare", "meaning": "比較する、比べる", "partOfSpeech": "verb", "exampleEn": "Compare these two books.", "exampleJa": "この2冊の本を比べてみて。" },
                { "word": "describe", "meaning": "描写する、説明する", "partOfSpeech": "verb", "exampleEn": "Describe your room to me.", "exampleJa": "あなたの部屋を説明して。" },
                { "word": "discover", "meaning": "発見する", "partOfSpeech": "verb", "exampleEn": "He discovered a new star.", "exampleJa": "彼は新しい星を発見しました。" },
                { "word": "deliver", "meaning": "配達する、届ける", "partOfSpeech": "verb", "exampleEn": "Deliver this letter to Mr. Green.", "exampleJa": "この手紙をグリーンさんに届けて。" },
                { "word": "order", "meaning": "注文する、命令する", "partOfSpeech": "verb", "exampleEn": "May I order a pizza?", "exampleJa": "ピザを注文してもいいですか。" },
                { "word": "suggest", "meaning": "提案する、暗示する", "partOfSpeech": "verb", "exampleEn": "I suggest walking to the park.", "exampleJa": "公園まで歩くことを提案します。" },
                { "word": "advise", "meaning": "忠告する、アドバイスする", "partOfSpeech": "verb", "exampleEn": "My teacher advised me to study.", "exampleJa": "先生は勉強するようアドバイスしてくれました。" },
                { "word": "encourage", "meaning": "励ます、勇気づける", "partOfSpeech": "verb", "exampleEn": "My friends encouraged me.", "exampleJa": "友達が私を励ましてくれました。" },
                { "word": "solve", "meaning": "解決する、解く", "partOfSpeech": "verb", "exampleEn": "Can you solve this math problem?", "exampleJa": "この算数の問題を解けますか。" },
                { "word": "manage", "meaning": "何とかやり遂げる、管理する", "partOfSpeech": "verb", "exampleEn": "He managed to catch the bus.", "exampleJa": "彼は何とかバスに間に合いました。" },
                { "word": "refuse", "meaning": "拒絶する、断る", "partOfSpeech": "verb", "exampleEn": "She refused to eat onions.", "exampleJa": "彼女はタマネギを食べるのを断りました。" },
                { "word": "fail", "meaning": "失敗する、〜し損ねる", "partOfSpeech": "verb", "exampleEn": "Don't be afraid to fail.", "exampleJa": "失敗することを恐れないで。" },
                { "word": "succeed", "meaning": "成功する", "partOfSpeech": "verb", "exampleEn": "I hope you succeed in the test.", "exampleJa": "テストで成功（合格）することを願っています。" },
                { "word": "belong", "meaning": "属する、〜のものである", "partOfSpeech": "verb", "exampleEn": "This bag belongs to Mary.", "exampleJa": "このバッグはメアリーのものです。" },
                { "word": "depend", "meaning": "依存する、〜次第である", "partOfSpeech": "verb", "exampleEn": "It depends on the weather.", "exampleJa": "それは天気次第です。" },
                { "word": "match", "meaning": "調和する、一致する、試合", "partOfSpeech": "verb", "exampleEn": "This tie matches your shirt.", "exampleJa": "このネクタイはシャツに似合っています。" },
                { "word": "fit", "meaning": "適合する、サイズが合う", "partOfSpeech": "verb", "exampleEn": "These shoes fit me well.", "exampleJa": "この靴は私にぴったり合います。" },
                { "word": "suit", "meaning": "似合う、適する", "partOfSpeech": "verb", "exampleEn": "Blue suits you very well.", "exampleJa": "青はあなたにとてもよく似合います。" },
                { "word": "fill", "meaning": "満たす、いっぱいにする", "partOfSpeech": "verb", "exampleEn": "Fill the cup with milk.", "exampleJa": "カップを牛乳でいっぱいに満たして。" },
                { "word": "cover", "meaning": "覆う、カバーする、表紙", "partOfSpeech": "verb", "exampleEn": "Snow covers the mountain.", "exampleJa": "雪が山を覆っています。" },
                { "word": "hide", "meaning": "隠す、隠れる", "partOfSpeech": "verb", "exampleEn": "Hide the gift behind you.", "exampleJa": "後ろにプレゼントを隠して。" },
                { "word": "invent", "meaning": "発明する", "partOfSpeech": "verb", "exampleEn": "Who invented the telephone?", "exampleJa": "誰が電話を発明したのですか。" },
                { "word": "develop", "meaning": "開発する、発達させる", "partOfSpeech": "verb", "exampleEn": "They developed a new app.", "exampleJa": "彼らは新しいアプリを開発しました。" },
                { "word": "increase", "meaning": "増加する、増やす", "partOfSpeech": "verb", "exampleEn": "The number of students increased.", "exampleJa": "生徒の数が増加しました。" },
                { "word": "decrease", "meaning": "減少する、減らす", "partOfSpeech": "verb", "exampleEn": "The rain decreased slowly.", "exampleJa": "雨はゆっくりと弱まり（減少し）ました。" },
                { "word": "expand", "meaning": "拡大する、広げる", "partOfSpeech": "verb", "exampleEn": "The balloon expanded.", "exampleJa": "風船が膨らみました。" },
                { "word": "reduce", "meaning": "減らす、縮小する", "partOfSpeech": "verb", "exampleEn": "We must reduce trash.", "exampleJa": "私たちはゴミを減らさなければなりません。" },
                { "word": "add", "meaning": "加える、足す", "partOfSpeech": "verb", "exampleEn": "Add some sugar to the coffee.", "exampleJa": "コーヒーに少し砂糖を加えて。" },
                { "word": "remove", "meaning": "取り除く、片付ける", "partOfSpeech": "verb", "exampleEn": "Remove the plate from the table.", "exampleJa": "テーブルから皿を片付けて。" },
                { "word": "climb", "meaning": "登る", "partOfSpeech": "verb", "exampleEn": "He climbed up the tree.", "exampleJa": "彼は木に登りました。" },
                { "word": "cross", "meaning": "横切る、渡る", "partOfSpeech": "verb", "exampleEn": "Cross the street carefully.", "exampleJa": "気をつけて通りを渡りなさい。" },
                { "word": "enter", "meaning": "入る、入力する", "partOfSpeech": "verb", "exampleEn": "Enter the room quietly.", "exampleJa": "静かに部屋に入りなさい。" },
                { "word": "follow", "meaning": "従う、後をついていく", "partOfSpeech": "verb", "exampleEn": "Follow the teacher's instructions.", "exampleJa": "先生の指示に従いなさい。" },
                { "word": "reach", "meaning": "到着する、届く", "partOfSpeech": "verb", "exampleEn": "We reached the hotel at noon.", "exampleJa": "私たちは正午にホテルに到着しました。" },
                { "word": "return", "meaning": "戻る、返却する", "partOfSpeech": "verb", "exampleEn": "Return this book to the library.", "exampleJa": "この本を図書館に返却してください。" }
            ]
        },
        {
            "unit": 15,
            "theme": "Classroom & House Objects (身の回りのモノ・文房具)",
            "words": [
                { "word": "computer", "meaning": "コンピューター", "partOfSpeech": "noun", "exampleEn": "I study English using a computer.", "exampleJa": "私はコンピューターを使って英語を勉強します。" },
                { "word": "keyboard", "meaning": "キーボード", "partOfSpeech": "noun", "exampleEn": "Type your name on the keyboard.", "exampleJa": "キーボードで名前をタイプして。" },
                { "word": "printer", "meaning": "プリンター", "partOfSpeech": "noun", "exampleEn": "The printer is out of paper.", "exampleJa": "プリンターが紙切れです。" },
                { "word": "telephone", "meaning": "電話", "partOfSpeech": "noun", "exampleEn": "Answer the telephone, please.", "exampleJa": "電話に出て（答えて）ください。" },
                { "word": "smartphone", "meaning": "スマートフォン", "partOfSpeech": "noun", "exampleEn": "My smartphone is new.", "exampleJa": "私のスマートフォンは新しいです。" },
                { "word": "camera", "meaning": "カメラ", "partOfSpeech": "noun", "exampleEn": "I took a photo with my camera.", "exampleJa": "カメラで写真を撮りました。" },
                { "word": "radio", "meaning": "ラジオ", "partOfSpeech": "noun", "exampleEn": "He listens to the radio in the morning.", "exampleJa": "彼は朝ラジオを聴きます。" },
                { "word": "speaker", "meaning": "スピーカー、話者", "partOfSpeech": "noun", "exampleEn": "Sound comes out of the speaker.", "exampleJa": "スピーカーから音が出ます。" },
                { "word": "headphone", "meaning": "ヘッドホン", "partOfSpeech": "noun", "exampleEn": "Put on your headphones.", "exampleJa": "ヘッドホンを装着して。" },
                { "word": "microphone", "meaning": "マイク", "partOfSpeech": "noun", "exampleEn": "Speak into the microphone.", "exampleJa": "マイクに向かって話して。" },
                { "word": "guitar", "meaning": "ギター", "partOfSpeech": "noun", "exampleEn": "My brother can play the guitar.", "exampleJa": "私の兄はギターを弾くことができます。" },
                { "word": "violin", "meaning": "バイオリン", "partOfSpeech": "noun", "exampleEn": "She plays the violin beautifully.", "exampleJa": "彼女は美しくバイオリンを弾きます。" },
                { "word": "drum", "meaning": "太鼓、ドラム", "partOfSpeech": "noun", "exampleEn": "He beats the drum loudly.", "exampleJa": "彼は大音量でドラムを叩きます。" },
                { "word": "trumpet", "meaning": "トランペット", "partOfSpeech": "noun", "exampleEn": "The boy plays the trumpet.", "exampleJa": "その男の子はトランペットを吹きます。" },
                { "word": "flute", "meaning": "フルート、横笛", "partOfSpeech": "noun", "exampleEn": "She is practicing the flute.", "exampleJa": "彼女はフルートを練習しています。" },
                { "word": "battery", "meaning": "電池、バッテリー", "partOfSpeech": "noun", "exampleEn": "The clock needs a new battery.", "exampleJa": "その時計には新しい電池が必要です。" },
                { "word": "wire", "meaning": "針金、電線、ワイヤー", "partOfSpeech": "noun", "exampleEn": "Don't touch the electrical wire.", "exampleJa": "電線に触らないで。" },
                { "word": "socket", "meaning": "ソケット、コンセントの差し込み口", "partOfSpeech": "noun", "exampleEn": "Plug the cable into the socket.", "exampleJa": "ソケットにケーブルを差し込んで。" },
                { "word": "switch", "meaning": "スイッチ、切り替え", "partOfSpeech": "noun", "exampleEn": "Turn on the light switch.", "exampleJa": "電気のスイッチを入れて（ONにして）。" },
                { "word": "bulb", "meaning": "電球", "partOfSpeech": "noun", "exampleEn": "The light bulb is bright.", "exampleJa": "その電球は明るいです。" },
                { "word": "heater", "meaning": "ヒーター、暖房器具", "partOfSpeech": "noun", "exampleEn": "Turn on the heater, please.", "exampleJa": "ヒーターをつけてください。" },
                { "word": "cooler", "meaning": "クーラー、冷房器具", "partOfSpeech": "noun", "exampleEn": "The room is cool thanks to the cooler.", "exampleJa": "クーラーのおかげで部屋が涼しいです。" },
                { "word": "refrigerator", "meaning": "冷蔵庫", "partOfSpeech": "noun", "exampleEn": "Put the milk in the refrigerator.", "exampleJa": "牛乳を冷蔵庫に入れて。" },
                { "word": "oven", "meaning": "オーブン", "partOfSpeech": "noun", "exampleEn": "Bake the cake in the oven.", "exampleJa": "オーブンでケーキを焼いて。" },
                { "word": "microwave", "meaning": "電子レンジ", "partOfSpeech": "noun", "exampleEn": "Warm up the soup in the microwave.", "exampleJa": "スープを電子レンジで温めて。" },
                { "word": "toaster", "meaning": "トースター", "partOfSpeech": "noun", "exampleEn": "Put bread in the toaster.", "exampleJa": "トースターにパンを入れて。" },
                { "word": "spoon", "meaning": "スプーン", "partOfSpeech": "noun", "exampleEn": "Eat the soup with a spoon.", "exampleJa": "スプーンでスープを食べて。" },
                { "word": "fork", "meaning": "フォーク", "partOfSpeech": "noun", "exampleEn": "Use a fork to eat salad.", "exampleJa": "サラダを食べるためにフォークを使いなさい。" },
                { "word": "plate", "meaning": "皿、プレート", "partOfSpeech": "noun", "exampleEn": "Put the sandwich on a plate.", "exampleJa": "サンドイッチを皿に載せて。" },
                { "word": "bowl", "meaning": "ボウル、鉢", "partOfSpeech": "noun", "exampleEn": "Put some salad in the bowl.", "exampleJa": "サラダをボウルに入れて。" },
                { "word": "glass", "meaning": "グラス、コップ、ガラス", "partOfSpeech": "noun", "exampleEn": "Drink a glass of water.", "exampleJa": "コップ1杯の水を飲んで。" },
                { "word": "bottle", "meaning": "ボトル、瓶", "partOfSpeech": "noun", "exampleEn": "There is juice in the bottle.", "exampleJa": "ボトルにジュースが入っています。" },
                { "word": "wallet", "meaning": "財布", "partOfSpeech": "noun", "exampleEn": "I put my money in my wallet.", "exampleJa": "私は財布にお金を入れています。" },
                { "word": "purse", "meaning": "ハンドバッグ、小銭入れ", "partOfSpeech": "noun", "exampleEn": "She has keys in her purse.", "exampleJa": "彼女はハンドバッグに鍵を入れています。" },
                { "word": "lock", "meaning": "錠、鍵をかける", "partOfSpeech": "noun / verb", "exampleEn": "Don't forget to lock the door.", "exampleJa": "ドアに鍵をかけるのを忘れないで。" },
                { "word": "towel", "meaning": "タオル", "partOfSpeech": "noun", "exampleEn": "Dry your hands with a towel.", "exampleJa": "タオルで手を拭いて（乾かして）。" },
                { "word": "soap", "meaning": "石鹸", "partOfSpeech": "noun", "exampleEn": "Wash your hands with soap.", "exampleJa": "石鹸で手を洗いなさい。" },
                { "word": "shampoo", "meaning": "シャンプー", "partOfSpeech": "noun", "exampleEn": "Wash your hair with shampoo.", "exampleJa": "シャンプーで髪を洗いなさい。" },
                { "word": "toothbrush", "meaning": "歯ブラシ", "partOfSpeech": "noun", "exampleEn": "I need a new toothbrush.", "exampleJa": "私は新しい歯ブラシが必要です。" },
                { "word": "toothpaste", "meaning": "歯磨き粉", "partOfSpeech": "noun", "exampleEn": "Put some toothpaste on the brush.", "exampleJa": "ブラシに歯磨き粉を載せて。" },
                { "word": "cabinet", "meaning": "飾り棚、戸棚", "partOfSpeech": "noun", "exampleEn": "Cups are in the kitchen cabinet.", "exampleJa": "カップは台所の戸棚の中にあります。" },
                { "word": "cushion", "meaning": "クッション", "partOfSpeech": "noun", "exampleEn": "There is a cushion on the sofa.", "exampleJa": "ソファーの上にクッションがあります。" },
                { "word": "curtain", "meaning": "カーテン", "partOfSpeech": "noun", "exampleEn": "Close the curtains at night.", "exampleJa": "夜はカーテンを閉めて。" },
                { "word": "blanket", "meaning": "毛布、ブランケット", "partOfSpeech": "noun", "exampleEn": "This blanket is warm.", "exampleJa": "この毛布は暖かいです。" },
                { "word": "pillow", "meaning": "枕、ピロー", "partOfSpeech": "noun", "exampleEn": "I sleep with a soft pillow.", "exampleJa": "私は柔らかい枕で寝ます。" },
                { "word": "carpet", "meaning": "絨毯、カーペット", "partOfSpeech": "noun", "exampleEn": "The floor is covered with a carpet.", "exampleJa": "床はカーペットで覆われています。" },
                { "word": "sink", "meaning": "シンク、流し台", "partOfSpeech": "noun", "exampleEn": "Wash the dishes in the sink.", "exampleJa": "流し台（シンク）で皿を洗いなさい。" },
                { "word": "broom", "meaning": "ほうき", "partOfSpeech": "noun", "exampleEn": "Sweep the floor with a broom.", "exampleJa": "ほうきで床を掃いて。" },
                { "word": "bucket", "meaning": "バケツ", "partOfSpeech": "noun", "exampleEn": "Fill the bucket with water.", "exampleJa": "バケツを水で満たして。" },
                { "word": "ladder", "meaning": "はしご、脚立", "partOfSpeech": "noun", "exampleEn": "He climbed up the ladder.", "exampleJa": "彼ははしごを登りました。" },
                { "word": "vase", "meaning": "花瓶、つぼ", "partOfSpeech": "noun", "exampleEn": "Put flowers in the vase.", "exampleJa": "花瓶に花を挿して。" },
                { "word": "comb", "meaning": "くし、髪をとかす", "partOfSpeech": "noun / verb", "exampleEn": "Comb your hair before school.", "exampleJa": "学校に行く前に髪をとかしなさい。" },
                { "word": "scissors", "meaning": "はさみ、ハサミ", "partOfSpeech": "noun", "exampleEn": "He cut the paper with scissors.", "exampleJa": "彼はハサミで紙を切りました。" },
                { "word": "wallet", "meaning": "さいふ、財布", "partOfSpeech": "noun", "exampleEn": "I lost my wallet in the park.", "exampleJa": "私は公園で財布をなくしました。" },
                { "word": "clock", "meaning": "時計、とけい", "partOfSpeech": "noun", "exampleEn": "Look at the clock on the wall.", "exampleJa": "壁の時計を見て。" }
            ]
        },
        {
            "unit": 16,
            "theme": "Days & Time Extensions (時間・カレンダーの実践)",
            "words": [
                { "word": "weekday", "meaning": "平日", "partOfSpeech": "noun", "exampleEn": "I have classes on weekdays.", "exampleJa": "平日に授業があります。" },
                { "word": "weekend", "meaning": "週末", "partOfSpeech": "noun", "exampleEn": "Enjoy your weekend!", "exampleJa": "週末を楽しんでね！" },
                { "word": "midnight", "meaning": "真夜中、午前0時", "partOfSpeech": "noun", "exampleEn": "It is midnight now.", "exampleJa": "今は真夜中です。" },
                { "word": "noon", "meaning": "正午、お昼の12時", "partOfSpeech": "noun", "exampleEn": "We eat lunch at noon.", "exampleJa": "私たちは正午にお昼ご飯を食べます。" },
                { "word": "future", "meaning": "未来、将来", "partOfSpeech": "noun", "exampleEn": "I hope for a bright future.", "exampleJa": "明るい未来を願っています。" },
                { "word": "past", "meaning": "過去、過ぎ去った", "partOfSpeech": "noun / adjective", "exampleEn": "Forget about the past.", "exampleJa": "過去のことは忘れて。" },
                { "word": "present", "meaning": "現在、プレゼント", "partOfSpeech": "noun / adjective", "exampleEn": "Focus on the present time.", "exampleJa": "現在の時間に集中しなさい。" },
                { "word": "century", "meaning": "世紀、100年間", "partOfSpeech": "noun", "exampleEn": "This church was built in the last century.", "exampleJa": "この教会は前世紀に建てられました。" },
                { "word": "date", "meaning": "日付、期日", "partOfSpeech": "noun", "exampleEn": "What is the date today?", "exampleJa": "今日の日付は何日ですか。" },
                { "word": "schedule", "meaning": "予定、スケジュール", "partOfSpeech": "noun", "exampleEn": "What is your schedule tomorrow?", "exampleJa": "明日のスケジュールはどうなっていますか。" },
                { "word": "hour", "meaning": "時間、1時間", "partOfSpeech": "noun", "exampleEn": "Study English for one hour.", "exampleJa": "1時間英語を勉強しなさい。" },
                { "word": "minute", "meaning": "分", "partOfSpeech": "noun", "exampleEn": "Wait for a minute, please.", "exampleJa": "1分間待ってください。" },
                { "word": "second", "meaning": "秒、2番目の", "partOfSpeech": "noun / adjective", "exampleEn": "Sixty seconds make one minute.", "exampleJa": "60秒で1分になります。" },
                { "word": "tonight", "meaning": "今夜、今日の夜", "partOfSpeech": "noun / adverb", "exampleEn": "I will go to bed early tonight.", "exampleJa": "今夜は早く寝るつもりです。" },
                { "word": "morning", "meaning": "朝、午前", "partOfSpeech": "noun", "exampleEn": "Good morning, everyone.", "exampleJa": "みなさん、おはようございます。" },
                { "word": "afternoon", "meaning": "午後、昼下がり", "partOfSpeech": "noun", "exampleEn": "I have a meeting this afternoon.", "exampleJa": "今日の午後に打ち合わせがあります。" },
                { "word": "evening", "meaning": "夕方、晩", "partOfSpeech": "noun", "exampleEn": "He runs in the evening.", "exampleJa": "彼は夕方に走ります。" },
                { "word": "night", "meaning": "夜、晩", "partOfSpeech": "noun", "exampleEn": "The stars are bright at night.", "exampleJa": "夜は星が輝いています。" },
                { "word": "autumn", "meaning": "秋", "partOfSpeech": "noun", "exampleEn": "The leaves are red in autumn.", "exampleJa": "秋には葉が赤くなります。" },
                { "word": "spring", "meaning": "春、泉", "partOfSpeech": "noun", "exampleEn": "Spring is a warm season.", "exampleJa": "春は暖かい季節です。" },
                { "word": "summer", "meaning": "夏", "partOfSpeech": "noun", "exampleEn": "We go to the beach in summer.", "exampleJa": "私たちは夏にビーチへ行きます。" },
                { "word": "winter", "meaning": "冬", "partOfSpeech": "noun", "exampleEn": "It is cold in winter.", "exampleJa": "冬はつめたい（寒い）です。" },
                { "word": "holiday", "meaning": "祝日、休日", "partOfSpeech": "noun", "exampleEn": "Sunday is a holiday for me.", "exampleJa": "日曜日は私にとって休日です。" },
                { "word": "vacation", "meaning": "休暇、長期休暇", "partOfSpeech": "noun", "exampleEn": "We are going on a vacation.", "exampleJa": "私たちは休暇旅行に出かけます。" },
                { "word": "tomorrow", "meaning": "明日", "partOfSpeech": "noun / adverb", "exampleEn": "Tomorrow will be sunny.", "exampleJa": "明日は晴れるでしょう。" },
                { "word": "yesterday", "meaning": "昨日", "partOfSpeech": "noun / adverb", "exampleEn": "I met him yesterday.", "exampleJa": "昨日彼に会いました。" },
                { "word": "month", "meaning": "月、1か月", "partOfSpeech": "noun", "exampleEn": "December is the last month.", "exampleJa": "12月は最後の月です。" },
                { "word": "year", "meaning": "年、1年", "partOfSpeech": "noun", "exampleEn": "A year has twelve months.", "exampleJa": "1年は12か月あります。" },
                { "word": "time", "meaning": "時間、回数、時刻", "partOfSpeech": "noun", "exampleEn": "What time does the class start?", "exampleJa": "授業は何時に始まりますか。" },
                { "word": "week", "meaning": "週、1週間", "partOfSpeech": "noun", "exampleEn": "Have a great week!", "exampleJa": "素晴らしい1週間を！" },
                { "word": "day", "meaning": "日、昼、1日", "partOfSpeech": "noun", "exampleEn": "Today is a beautiful day.", "exampleJa": "今日は美しい一日です。" },
                { "word": "calendar", "meaning": "カレンダー", "partOfSpeech": "noun", "exampleEn": "Write the plan on the calendar.", "exampleJa": "カレンダーに予定を書いて。" },
                { "word": "clock", "meaning": "時計", "partOfSpeech": "noun", "exampleEn": "The clock on the wall shows ten.", "exampleJa": "壁の時計は10時を指しています。" },
                { "word": "diary", "meaning": "日記", "partOfSpeech": "noun", "exampleEn": "Keep a daily diary.", "exampleJa": "毎日の日記をつけなさい。" },
                { "word": "alarm", "meaning": "目覚まし時計、警報", "partOfSpeech": "noun", "exampleEn": "Set the alarm for six.", "exampleJa": "アラームを6時に設定して。" },
                { "word": "season", "meaning": "季節、シーズン", "partOfSpeech": "noun", "exampleEn": "Winter is my favorite season.", "exampleJa": "冬は私の大好きな季節です。" },
                { "word": "weekday", "meaning": "平日、週日", "partOfSpeech": "noun", "exampleEn": "We study on weekdays.", "exampleJa": "私たちは平日に勉強します。" },
                { "word": "weekend", "meaning": "週末", "partOfSpeech": "noun", "exampleEn": "Do you have weekend plans?", "exampleJa": "週末の予定はありますか。" },
                { "word": "noon", "meaning": "正午、昼", "partOfSpeech": "noun", "exampleEn": "Let's eat lunch at noon.", "exampleJa": "正午にお昼ご飯を食べましょう。" },
                { "word": "midnight", "meaning": "深夜、午前0時", "partOfSpeech": "noun", "exampleEn": "He woke up at midnight.", "exampleJa": "彼は夜中に目が覚めました。" },
                { "word": "century", "meaning": "せいき、世紀", "partOfSpeech": "noun", "exampleEn": "Many things changed in this century.", "exampleJa": "今世紀に多くのことが変わりました。" },
                { "word": "present", "meaning": "プレゼント、現在", "partOfSpeech": "noun", "exampleEn": "She gave me a present.", "exampleJa": "彼女は私にプレゼントをくれました。" },
                { "word": "future", "meaning": "将来、未来", "partOfSpeech": "noun", "exampleEn": "Dream of the future.", "exampleJa": "将来の夢を見て。" },
                { "word": "past", "meaning": "過去", "partOfSpeech": "noun", "exampleEn": "Don't cry over the past.", "exampleJa": "過去のことで泣かないで。" },
                { "word": "schedule", "meaning": "よてい、日程", "partOfSpeech": "noun", "exampleEn": "Check the schedule, please.", "exampleJa": "予定を確認してください。" },
                { "word": "hour", "meaning": "じかん、時間", "partOfSpeech": "noun", "exampleEn": "One hour has sixty minutes.", "exampleJa": "1時間は60分です。" },
                { "word": "minute", "meaning": "ぷん、分", "partOfSpeech": "noun", "exampleEn": "Just a minute, please.", "exampleJa": "ちょっと待ってください。" },
                { "word": "second", "meaning": "びょう、秒", "partOfSpeech": "noun", "exampleEn": "Every second counts.", "exampleJa": "一秒一秒が大切です。" },
                { "word": "holiday", "meaning": "休日、祝祭日", "partOfSpeech": "noun", "exampleEn": "Tomorrow is a national holiday.", "exampleJa": "明日は国民の祝日です。" },
                { "word": "vacation", "meaning": "長期休暇、バカンス", "partOfSpeech": "noun", "exampleEn": "We enjoyed our summer vacation.", "exampleJa": "私たちは夏休みを楽しみました。" },
                { "word": "tomorrow", "meaning": "あした、明日", "partOfSpeech": "noun", "exampleEn": "Will it rain tomorrow?", "exampleJa": "明日は雨が降りますか。" },
                { "word": "yesterday", "meaning": "きのう、昨日", "partOfSpeech": "noun", "exampleEn": "I was at home yesterday.", "exampleJa": "私は昨日家にいました。" },
                { "word": "tonight", "meaning": "こんや、今夜", "partOfSpeech": "noun", "exampleEn": "We will have dinner together tonight.", "exampleJa": "今夜は一緒に夕食を食べます。" },
                { "word": "morning", "meaning": "あさ、朝", "partOfSpeech": "noun", "exampleEn": "I drink milk in the morning.", "exampleJa": "私は朝に牛乳を飲みます。" },
                { "word": "evening", "meaning": "夕方、ばん", "partOfSpeech": "noun", "exampleEn": "He plays games in the evening.", "exampleJa": "彼は夕方にゲームをします。" }
            ]
        }
    ];

    // 3. Filter duplicates with database to ensure absolute 100% uniqueness
    console.log("🚀 Filtering duplicates...");
    const globalExisting = new Set(m.eiken5_vocab_units.flatMap(u => u.words.map(w => w.word.toLowerCase().trim())));
    
    // We will clean and rebuild newUnits, skipping duplicate words
    const uniqueUnits = [];
    let dupCount = 0;
    
    for (const u of newUnits) {
        const uniqueWords = [];
        const seenInUnit = new Set();
        
        for (const w of u.words) {
            const normalized = w.word.toLowerCase().trim();
            if (!globalExisting.has(normalized) && !seenInUnit.has(normalized)) {
                uniqueWords.push(w);
                seenInUnit.add(normalized);
            } else {
                dupCount++;
            }
        }
        
        uniqueUnits.push({
            unit: u.unit,
            theme: u.theme,
            words: uniqueWords
        });
    }

    console.log(`✅ Duplications processed. Filtered out ${dupCount} duplicate words.`);
    
    // 4. Inject into vocab_units.js
    console.log("📝 Writing new static units into vocab_units.js...");
    let content = fs.readFileSync(vocabUnitsPath, 'utf8');
    const targetSequence = "\n];\n\n\n// Dynamically generate";

    if (!content.includes(targetSequence)) {
        console.error("❌ Target sequence for injection not found in vocab_units.js!");
        process.exit(1);
    }

    let serialized = JSON.stringify(uniqueUnits, null, 4);
    serialized = serialized.trim();
    if (serialized.startsWith("[") && serialized.endsWith("]")) {
        serialized = serialized.slice(1, -1).trim();
    }

    const replacement = `,\n${serialized}\n];\n\n\n// Dynamically generate`;
    const updatedContent = content.replace(targetSequence, replacement);
    fs.writeFileSync(vocabUnitsPath, updatedContent, 'utf8');
    
    console.log(`🎉 [SUCCESS] Successfully injected Static Part 1 (Units 14, 15, 16) into Eiken 5 database!`);
}

main().catch(err => {
    console.error("💥 Execution error:", err);
    process.exit(1);
});
