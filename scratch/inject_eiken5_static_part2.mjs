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

    // 2. Define static, highly curated Eiken 5/4 transition words (Units 17, 18, 19, 20)
    const newUnits = [
        {
            "unit": 17,
            "theme": "Vehicles & Public Places (乗り物と街の建物)",
            "words": [
                { "word": "airplane", "meaning": "飛行機", "partOfSpeech": "noun", "exampleEn": "The airplane flies high.", "exampleJa": "飛行機が高く飛びます。" },
                { "word": "helicopter", "meaning": "ヘリコプター", "partOfSpeech": "noun", "exampleEn": "A helicopter landed here.", "exampleJa": "ヘリコプターがここに着陸しました。" },
                { "word": "motorcycle", "meaning": "オートバイ", "partOfSpeech": "noun", "exampleEn": "He rides a motorcycle.", "exampleJa": "彼はオートバイに乗っています。" },
                { "word": "truck", "meaning": "トラック", "partOfSpeech": "noun", "exampleEn": "The truck carries big boxes.", "exampleJa": "トラックが大きな箱を運んでいます。" },
                { "word": "ship", "meaning": "船（大型の船）", "partOfSpeech": "noun", "exampleEn": "A big ship is in the harbor.", "exampleJa": "大きな船が港にいます。" },
                { "word": "boat", "meaning": "小舟、ボート", "partOfSpeech": "noun", "exampleEn": "We rowed a boat on the lake.", "exampleJa": "私たちは湖でボートを漕ぎました。" },
                { "word": "subway", "meaning": "地下鉄", "partOfSpeech": "noun", "exampleEn": "I take the subway to go home.", "exampleJa": "私は地下鉄に乗って家に帰ります。" },
                { "word": "taxi", "meaning": "タクシー", "partOfSpeech": "noun", "exampleEn": "Let's go by taxi.", "exampleJa": "タクシーで行きましょう。" },
                { "word": "airport", "meaning": "空港", "partOfSpeech": "noun", "exampleEn": "We went to the airport.", "exampleJa": "私たちは空港へ行きました。" },
                { "word": "hospital", "meaning": "病院", "partOfSpeech": "noun", "exampleEn": "She works at a big hospital.", "exampleJa": "彼女は大きな病院で働いています。" },
                { "word": "library", "meaning": "図書館", "partOfSpeech": "noun", "exampleEn": "I borrow books from the library.", "exampleJa": "私は図書館から本を借ります。" },
                { "word": "museum", "meaning": "博物館、美術館", "partOfSpeech": "noun", "exampleEn": "There are old things in the museum.", "exampleJa": "博物館には古いものがあります。" },
                { "word": "theater", "meaning": "劇場、映画館", "partOfSpeech": "noun", "exampleEn": "We watched a play at the theater.", "exampleJa": "私たちは劇場で劇を見ました。" },
                { "word": "hotel", "meaning": "ホテル", "partOfSpeech": "noun", "exampleEn": "We stayed at a cozy hotel.", "exampleJa": "私たちは居心地の良いホテルに泊まりました。" },
                { "word": "restaurant", "meaning": "レストラン", "partOfSpeech": "noun", "exampleEn": "Let's eat lunch at the restaurant.", "exampleJa": "レストランでお昼ご飯を食べよう。" },
                { "word": "bakery", "meaning": "パン屋", "partOfSpeech": "noun", "exampleEn": "This bakery sells delicious bread.", "exampleJa": "このパン屋は美味しいパンを売っています。" },
                { "word": "supermarket", "meaning": "スーパーマーケット", "partOfSpeech": "noun", "exampleEn": "I buy fresh fruit at the supermarket.", "exampleJa": "私はスーパーで新鮮な果物を買います。" },
                { "word": "mall", "meaning": "ショッピングモール", "partOfSpeech": "noun", "exampleEn": "We went shopping at the mall.", "exampleJa": "私たちはモールへ買い物に行きました。" },
                { "word": "bank", "meaning": "銀行、土手", "partOfSpeech": "noun", "exampleEn": "I need to go to the bank.", "exampleJa": "私は銀行に行く必要があります。" },
                { "word": "postoffice", "meaning": "郵便局", "partOfSpeech": "noun", "exampleEn": "Where is the postoffice?", "exampleJa": "郵便局はどこですか。" },
                { "word": "policestation", "meaning": "警察署", "partOfSpeech": "noun", "exampleEn": "Ask for directions at the policestation.", "exampleJa": "警察署で道を尋ねなさい。" },
                { "word": "church", "meaning": "教会", "partOfSpeech": "noun", "exampleEn": "They go to church on Sundays.", "exampleJa": "彼らは日曜日に教会へ行きます。" },
                { "word": "temple", "meaning": "寺、寺院", "partOfSpeech": "noun", "exampleEn": "Kyoto has many old temples.", "exampleJa": "京都にはたくさんの古いお寺があります。" },
                { "word": "shrine", "meaning": "神社", "partOfSpeech": "noun", "exampleEn": "We visit the shrine in New Year.", "exampleJa": "私たちは正月にお参り（神社を訪問）します。" },
                { "word": "castle", "meaning": "城", "partOfSpeech": "noun", "exampleEn": "The castle is very beautiful.", "exampleJa": "そのお城はとても美しいです。" },
                { "word": "bridge", "meaning": "橋、ブリッジ", "partOfSpeech": "noun", "exampleEn": "Cross the bridge to the park.", "exampleJa": "橋を渡って公園へ行きなさい。" },
                { "word": "tower", "meaning": "塔、タワー", "partOfSpeech": "noun", "exampleEn": "Look at that high tower.", "exampleJa": "あの高いタワーを見て。" },
                { "word": "factory", "meaning": "工場", "partOfSpeech": "noun", "exampleEn": "My dad works at a car factory.", "exampleJa": "私の父は自動車工場で働いています。" },
                { "word": "office", "meaning": "事務所、オフィス", "partOfSpeech": "noun", "exampleEn": "His office is on the third floor.", "exampleJa": "彼のオフィスは3階にあります。" },
                { "word": "stadium", "meaning": "競技場、スタジアム", "partOfSpeech": "noun", "exampleEn": "We watched soccer at the stadium.", "exampleJa": "私たちはスタジアムでサッカーを見ました。" },
                { "word": "zoo", "meaning": "動物園", "partOfSpeech": "noun", "exampleEn": "Let's see the lions at the zoo.", "exampleJa": "動物園でライオンを見よう。" },
                { "word": "aquarium", "meaning": "水族館", "partOfSpeech": "noun", "exampleEn": "We saw colorful fish in the aquarium.", "exampleJa": "私たちは水族館でカラフルな魚を見ました。" },
                { "word": "beach", "meaning": "浜辺、ビーチ", "partOfSpeech": "noun", "exampleEn": "I like walking on the sandy beach.", "exampleJa": "私は砂浜を歩くのが好きです。" },
                { "word": "ocean", "meaning": "海洋、大洋、海", "partOfSpeech": "noun", "exampleEn": "The ocean is vast and deep.", "exampleJa": "海（オーシャン）は広大で深いです。" },
                { "word": "lake", "meaning": "湖", "partOfSpeech": "noun", "exampleEn": "Lake Biwa is the biggest in Japan.", "exampleJa": "琵琶湖は日本で一番大きな湖です。" },
                { "word": "hill", "meaning": "丘、小山", "partOfSpeech": "noun", "exampleEn": "We climbed up the grassy hill.", "exampleJa": "私たちは草の生えた丘を登りました。" },
                { "word": "forest", "meaning": "森林、森", "partOfSpeech": "noun", "exampleEn": "Many birds live in the forest.", "exampleJa": "多くの鳥が森に住んでいます。" },
                { "word": "garden", "meaning": "庭、菜園", "partOfSpeech": "noun", "exampleEn": "There are flowers in our garden.", "exampleJa": "私たちの庭には花が咲いています。" },
                { "word": "street", "meaning": "通り、街路", "partOfSpeech": "noun", "exampleEn": "Walk on the side of the street.", "exampleJa": "通りの端を歩きなさい。" },
                { "word": "road", "meaning": "道路、道", "partOfSpeech": "noun", "exampleEn": "The road leads to the mountain.", "exampleJa": "この道は山へと続いています。" },
                { "word": "sidewalk", "meaning": "歩道", "partOfSpeech": "noun", "exampleEn": "Walk safely on the sidewalk.", "exampleJa": "歩道の上を安全に歩きなさい。" },
                { "word": "corner", "meaning": "角、コーナー", "partOfSpeech": "noun", "exampleEn": "Turn right at the corner.", "exampleJa": "角を右に曲がりなさい。" },
                { "word": "crosswalk", "meaning": "横断歩道", "partOfSpeech": "noun", "exampleEn": "Cross at the crosswalk.", "exampleJa": "横断歩道で渡りなさい。" },
                { "word": "tunnel", "meaning": "トンネル", "partOfSpeech": "noun", "exampleEn": "The train goes through a long tunnel.", "exampleJa": "電車は長いトンネルを通り抜けます。" },
                { "word": "garage", "meaning": "ガレージ、車庫", "partOfSpeech": "noun", "exampleEn": "Put the car in the garage.", "exampleJa": "車を車庫に入れなさい。" },
                { "word": "gate", "meaning": "門、ゲート", "partOfSpeech": "noun", "exampleEn": "Please close the school gate.", "exampleJa": "学校の門を閉めてください。" },
                { "word": "fence", "meaning": "垣根、フェンス", "partOfSpeech": "noun", "exampleEn": "The dog jumped over the fence.", "exampleJa": "犬がフェンスを飛び越えました。" },
                { "word": "yard", "meaning": "庭、ヤード", "partOfSpeech": "noun", "exampleEn": "We play catch in the front yard.", "exampleJa": "私たちは前庭でキャッチボールをします。" },
                { "word": "playground", "meaning": "遊び場、運動場", "partOfSpeech": "noun", "exampleEn": "Children are playing on the playground.", "exampleJa": "子供たちが遊び場で遊んでいます。" }
            ]
        },
        {
            "unit": 18,
            "theme": "Greetings & Small Talk (日常の挨拶と表現)",
            "words": [
                { "word": "goodbye", "meaning": "さようなら", "partOfSpeech": "noun / interjection", "exampleEn": "He waved and said goodbye.", "exampleJa": "彼は手を振ってさようならと言いました。" },
                { "word": "please", "meaning": "どうぞ、お願いします", "partOfSpeech": "adverb / interjection", "exampleEn": "Pass me the water, please.", "exampleJa": "水を取ってください。" },
                { "word": "thanks", "meaning": "ありがとう、感謝", "partOfSpeech": "noun / interjection", "exampleEn": "Thanks for your kind help.", "exampleJa": "親切に手伝ってくれてありがとう。" },
                { "word": "welcome", "meaning": "歓迎する、ようこそ", "partOfSpeech": "verb / interjection", "exampleEn": "Welcome to our school!", "exampleJa": "私たちの学校へようこそ！" },
                { "word": "pardon", "meaning": "もう一度言ってください、許し", "partOfSpeech": "interjection / verb", "exampleEn": "Pardon? Can you say that again?", "exampleJa": "何ですか？もう一度言っていただけますか。" },
                { "word": "congratulations", "meaning": "おめでとうございます", "partOfSpeech": "noun / interjection", "exampleEn": "Congratulations on your victory!", "exampleJa": "優勝おめでとうございます！" },
                { "word": "cheers", "meaning": "乾杯、ありがとう", "partOfSpeech": "interjection", "exampleEn": "They raised glasses and said cheers.", "exampleJa": "彼らはグラスを掲げて乾杯と言いました。" },
                { "word": "maybe", "meaning": "たぶん、もしかすると", "partOfSpeech": "adverb", "exampleEn": "Maybe it will rain tomorrow.", "exampleJa": "明日はたぶん雨でしょう。" },
                { "word": "perhaps", "meaning": "ひょっとすると、ことによると", "partOfSpeech": "adverb", "exampleEn": "Perhaps he is at home.", "exampleJa": "ひょっとすると彼は家にいるかもしれません。" },
                { "word": "exactly", "meaning": "その通り、正確に", "partOfSpeech": "adverb", "exampleEn": "You are exactly right.", "exampleJa": "あなたは全くその通り（正しい）です。" },
                { "word": "absolutely", "meaning": "絶対に、完全に、全くその通り", "partOfSpeech": "adverb", "exampleEn": "Are you absolutely sure?", "exampleJa": "絶対に確かですか。" },
                { "word": "indeed", "meaning": "本当に、実際に、なるほど", "partOfSpeech": "adverb / interjection", "exampleEn": "Thank you very much indeed.", "exampleJa": "本当にどうもありがとうございました。" },
                { "word": "really", "meaning": "本当に、実に", "partOfSpeech": "adverb", "exampleEn": "Do you really like English?", "exampleJa": "本当に英語が好きですか。" },
                { "word": "sure", "meaning": "確信して、もちろん", "partOfSpeech": "adjective / adverb", "exampleEn": "Sure, I can help you.", "exampleJa": "もちろん、手伝うことができます。" },
                { "word": "certainly", "meaning": "確かに、もちろん、かしこまりました", "partOfSpeech": "adverb", "exampleEn": "Certainly! I will do it.", "exampleJa": "かしこまりました！私がやります。" },
                { "word": "alright", "meaning": "申し分ない、大丈夫な、了解", "partOfSpeech": "adjective / adverb / interjection", "exampleEn": "Are you feeling alright?", "exampleJa": "気分は大丈夫ですか。" },
                { "word": "greeting", "meaning": "あいさつ", "partOfSpeech": "noun", "exampleEn": "Shake hands as a friendly greeting.", "exampleJa": "親しみやすい挨拶として握手を交わしなさい。" },
                { "word": "handshake", "meaning": "握手", "partOfSpeech": "noun", "exampleEn": "A strong handshake shows confidence.", "exampleJa": "力強い握手は自信を示します。" },
                { "word": "hug", "meaning": "抱きしめる、ハグ", "partOfSpeech": "verb / noun", "exampleEn": "Give your mom a big hug.", "exampleJa": "お母さんに大きなハグをして。" },
                { "word": "wave", "meaning": "手を振る、波", "partOfSpeech": "verb / noun", "exampleEn": "Wave to your friends at the station.", "exampleJa": "駅で友達に手を振りなさい。" },
                { "word": "nod", "meaning": "うなずく、会釈する", "partOfSpeech": "verb / noun", "exampleEn": "He nodded to show agreement.", "exampleJa": "彼は同意を示すためにうなずきました。" },
                { "word": "bow", "meaning": "お辞儀をする、弓", "partOfSpeech": "verb / noun", "exampleEn": "Bow politely in Japan.", "exampleJa": "日本では丁寧にお辞儀をしなさい。" },
                { "word": "sigh", "meaning": "ため息、ため息をつく", "partOfSpeech": "noun / verb", "exampleEn": "She let out a little sigh.", "exampleJa": "彼女は小さいため息をつきました。" },
                { "word": "whisper", "meaning": "ささやく、ささやき声", "partOfSpeech": "verb / noun", "exampleEn": "Whisper quietly in the library.", "exampleJa": "図書館では静かにささやきなさい。" },
                { "word": "shout", "meaning": "叫ぶ、大声", "partOfSpeech": "verb / noun", "exampleEn": "Don't shout in the classroom.", "exampleJa": "教室で叫ばないで。" },
                { "word": "scream", "meaning": "悲鳴、悲鳴をあげる", "partOfSpeech": "verb / noun", "exampleEn": "She screamed at the bug.", "exampleJa": "彼女は虫を見て悲鳴をあげました。" },
                { "word": "chat", "meaning": "雑談、おしゃべりする", "partOfSpeech": "verb / noun", "exampleEn": "We chatted in the cafe.", "exampleJa": "私たちはカフェでおしゃべりしました。" },
                { "word": "dialogue", "meaning": "対話、ダイアログ", "partOfSpeech": "noun", "exampleEn": "Practice the dialogue with a partner.", "exampleJa": "パートナーと一緒に対話を練習しなさい。" },
                { "word": "speech", "meaning": "演説、スピーチ", "partOfSpeech": "noun", "exampleEn": "He made an English speech.", "exampleJa": "彼は英語のスピーチをしました。" },
                { "word": "language", "meaning": "言語、国語", "partOfSpeech": "noun", "exampleEn": "English is a global language.", "exampleJa": "英語は世界共通の言語です。" },
                { "word": "phrase", "meaning": "言い回し、フレーズ、句", "partOfSpeech": "noun", "exampleEn": "Listen to this useful phrase.", "exampleJa": "この役に立つフレーズを聴いて。" },
                { "word": "sentence", "meaning": "文、センテンス", "partOfSpeech": "noun", "exampleEn": "Write a complete sentence, please.", "exampleJa": "完全な一文を書いてください。" },
                { "word": "pronounce", "meaning": "発音する", "partOfSpeech": "verb", "exampleEn": "How do you pronounce this word?", "exampleJa": "この単語はどう発音しますか。" },
                { "word": "translation", "meaning": "翻訳、訳", "partOfSpeech": "noun", "exampleEn": "Check the Japanese translation.", "exampleJa": "日本語訳を確認してください。" },
                { "word": "disagree", "meaning": "意見が合わない、反対する", "partOfSpeech": "verb", "exampleEn": "I disagree with that plan.", "exampleJa": "私はその計画には反対（不一致）です。" },
                { "word": "secret", "meaning": "秘密、ひみつ", "partOfSpeech": "noun / adjective", "exampleEn": "Keep this a secret.", "exampleJa": "これは秘密にしておいて。" },
                { "word": "truth", "meaning": "真実、本当のこと", "partOfSpeech": "noun", "exampleEn": "Tell me the truth.", "exampleJa": "本当のことを教えて。" },
                { "word": "lie", "meaning": "嘘、横たわる", "partOfSpeech": "noun / verb", "exampleEn": "Don't tell a lie.", "exampleJa": "嘘をつかないで。" },
                { "word": "joke", "meaning": "冗談、ジョーク", "partOfSpeech": "noun / verb", "exampleEn": "He told a funny joke.", "exampleJa": "彼は面白いジョークを言いました。" }
            ]
        },
        {
            "unit": 19,
            "theme": "Grammar Helpers (代名詞・所有格の応用)",
            "words": [
                { "word": "myself", "meaning": "私自身", "partOfSpeech": "pronoun", "exampleEn": "I can do it myself.", "exampleJa": "私はそれを自分自身でできます。" },
                { "word": "yourself", "meaning": "あなた自身", "partOfSpeech": "pronoun", "exampleEn": "Take care of yourself.", "exampleJa": "お体に気をつけて（あなた自身を大事に）。" },
                { "word": "himself", "meaning": "彼自身", "partOfSpeech": "pronoun", "exampleEn": "He cleaned the room himself.", "exampleJa": "彼は自分自身で部屋を掃除しました。" },
                { "word": "herself", "meaning": "彼女自身", "partOfSpeech": "pronoun", "exampleEn": "She made this cake herself.", "exampleJa": "彼女は自分自身でこのケーキを作りました。" },
                { "word": "itself", "meaning": "それ自体", "partOfSpeech": "pronoun", "exampleEn": "The cat opened the door itself.", "exampleJa": "猫自身がドアを開けました。" },
                { "word": "ourselves", "meaning": "私たち自身", "partOfSpeech": "pronoun", "exampleEn": "We built the treehouse ourselves.", "exampleJa": "私たちは自分たち自身でツリーハウスを建てました。" },
                { "word": "yourselves", "meaning": "あなたたち自身", "partOfSpeech": "pronoun", "exampleEn": "Enjoy yourselves, kids!", "exampleJa": "みんな、自分たち自身で楽しんでね！" },
                { "word": "themselves", "meaning": "彼ら自身、それら自体", "partOfSpeech": "pronoun", "exampleEn": "They did the homework themselves.", "exampleJa": "彼らは自分たち自身で宿題をしました。" },
                { "word": "somebody", "meaning": "誰か", "partOfSpeech": "pronoun", "exampleEn": "Somebody is knocked on the door.", "exampleJa": "誰かがドアをノックしました。" },
                { "word": "anybody", "meaning": "誰でも、誰も〜ない", "partOfSpeech": "pronoun", "exampleEn": "Is anybody home?", "exampleJa": "誰か家にいますか。" },
                { "word": "noone", "meaning": "誰も〜ない", "partOfSpeech": "pronoun", "exampleEn": "Noone came to the shop.", "exampleJa": "店には誰も来ませんでした。" },
                { "word": "nobody", "meaning": "誰も〜ない", "partOfSpeech": "pronoun", "exampleEn": "Nobody knows the answer.", "exampleJa": "誰も答えを知りません。" },
                { "word": "whom", "meaning": "誰に、誰を（関係代名詞などの目的格）", "partOfSpeech": "pronoun", "exampleEn": "With whom did you go?", "exampleJa": "誰と一緒に行きましたか。" },
                { "word": "where", "meaning": "どこに、どこで", "partOfSpeech": "adverb / conjunction", "exampleEn": "Where is my book?", "exampleJa": "私の本はどこですか。" },
                { "word": "when", "meaning": "いつ、〜するとき", "partOfSpeech": "adverb / conjunction", "exampleEn": "When is your birthday?", "exampleJa": "あなたの誕生日はいつですか。" },
                { "word": "why", "meaning": "なぜ、どうして", "partOfSpeech": "adverb", "exampleEn": "Why are you crying?", "exampleJa": "なぜ泣いているのですか。" },
                { "word": "how", "meaning": "どのように、どれほど", "partOfSpeech": "adverb", "exampleEn": "How do you make this?", "exampleJa": "これはどうやって作るのですか。" },
                { "word": "however", "meaning": "しかしながら、どんなに〜でも", "partOfSpeech": "adverb / conjunction", "exampleEn": "It is cold, however, we went out.", "exampleJa": "寒いです、しかしながら、私たちは出かけました。" },
                { "word": "therefore", "meaning": "したがって、それゆえに", "partOfSpeech": "adverb", "exampleEn": "I studied, therefore, I passed.", "exampleJa": "勉強しました、したがって合格しました。" },
                { "word": "although", "meaning": "〜だけれども、〜にもかかわらず", "partOfSpeech": "conjunction", "exampleEn": "Although it rained, we played.", "exampleJa": "雨が降ったけれども、私たちは遊びました。" },
                { "word": "because", "meaning": "〜だから、〜なので", "partOfSpeech": "conjunction", "exampleEn": "I am happy because it is my birthday.", "exampleJa": "誕生日だから嬉しいです。" },
                { "word": "since", "meaning": "〜なので、〜以来ずっと", "partOfSpeech": "conjunction / preposition", "exampleEn": "Since you are here, let's play.", "exampleJa": "あなたがいるのだから（なので）、遊ぼう。" },
                { "word": "unless", "meaning": "〜でなければ、〜でない限り", "partOfSpeech": "conjunction", "exampleEn": "We will go unless it rains.", "exampleJa": "雨が降らない限り（でなければ）行きます。" },
                { "word": "until", "meaning": "〜までずっと", "partOfSpeech": "conjunction / preposition", "exampleEn": "Wait here until I come back.", "exampleJa": "私が戻るまでここで待っていて。" },
                { "word": "while", "meaning": "〜する間に、〜の一方で", "partOfSpeech": "conjunction", "exampleEn": "He read a book while waiting.", "exampleJa": "彼は待つ間に本を読みました。" },
                { "word": "before", "meaning": "〜の前に、以前に", "partOfSpeech": "preposition / conjunction / adverb", "exampleEn": "Wash hands before eating.", "exampleJa": "食べる前に手を洗いなさい。" },
                { "word": "after", "meaning": "〜の後に、〜の次に", "partOfSpeech": "preposition / conjunction", "exampleEn": "We played soccer after school.", "exampleJa": "放課後（学校の後）にサッカーをしました。" },
                { "word": "between", "meaning": "（2つの）間に", "partOfSpeech": "preposition", "exampleEn": "Sit between Ken and Mary.", "exampleJa": "ケンとメアリーの間に座りなさい。" },
                { "word": "among", "meaning": "（3つ以上の）間に、〜に囲まれて", "partOfSpeech": "preposition", "exampleEn": "She is popular among classmates.", "exampleJa": "彼女は同級生の間で人気があります。" },
                { "word": "through", "meaning": "〜を通り抜けて、〜の間ずっと", "partOfSpeech": "preposition", "exampleEn": "Go through the park.", "exampleJa": "公園を通り抜けなさい。" },
                { "word": "against", "meaning": "〜に対して、〜に反対して、〜に寄りかかって", "partOfSpeech": "preposition", "exampleEn": "We played against a strong team.", "exampleJa": "私たちは強いチームと対戦（対抗）しました。" },
                { "word": "during", "meaning": "〜の間に（特定の期間）", "partOfSpeech": "preposition", "exampleEn": "I slept during the class.", "exampleJa": "私は授業の間に（居眠り）しました。" },
                { "word": "without", "meaning": "〜なしで、〜を持たずに", "partOfSpeech": "preposition", "exampleEn": "Don't go out without an umbrella.", "exampleJa": "傘なしで出かけないで。" }
            ]
        },
        {
            "unit": 20,
            "theme": "Common Adjectives 2 (よく使う形容詞 2)",
            "words": [
                { "word": "afraid", "meaning": "恐れて、怖がって", "partOfSpeech": "adjective", "exampleEn": "I am afraid of spiders.", "exampleJa": "私はクモが怖いです。" },
                { "word": "brave", "meaning": "勇敢な、勇気のある", "partOfSpeech": "adjective", "exampleEn": "He is a brave boy.", "exampleJa": "彼は勇敢な男の子です。" },
                { "word": "proud", "meaning": "誇りにして、自慢の", "partOfSpeech": "adjective", "exampleEn": "I am proud of you.", "exampleJa": "私はあなたを誇りに思います。" },
                { "word": "gentle", "meaning": "優しい、穏やかな", "partOfSpeech": "adjective", "exampleEn": "She has a gentle voice.", "exampleJa": "彼女は優しい声をしています。" },
                { "word": "rude", "meaning": "無礼な、失礼な", "partOfSpeech": "adjective", "exampleEn": "It is rude to point at people.", "exampleJa": "人を指差すのは失礼です。" },
                { "word": "polite", "meaning": "礼儀正しい、丁寧な", "partOfSpeech": "adjective", "exampleEn": "Always be polite to others.", "exampleJa": "常に他人に対して礼儀正しくしなさい。" },
                { "word": "honest", "meaning": "正直な、誠実な", "partOfSpeech": "adjective", "exampleEn": "An honest boy doesn't lie.", "exampleJa": "正直な男の子は嘘をつきません。" },
                { "word": "clever", "meaning": "賢い、利口な", "partOfSpeech": "adjective", "exampleEn": "Dolphins are clever animals.", "exampleJa": "イルカは賢い動物です。" },
                { "word": "silly", "meaning": "おろかな、ひょうきんな", "partOfSpeech": "adjective", "exampleEn": "Don't make a silly face.", "exampleJa": "おどけた（おろかな）顔をしないで。" },
                { "word": "foolish", "meaning": "愚かな、馬鹿げた", "partOfSpeech": "adjective", "exampleEn": "It was a foolish mistake.", "exampleJa": "それは馬鹿げた間違いでした。" },
                { "word": "wise", "meaning": "賢明な、知恵のある", "partOfSpeech": "adjective", "exampleEn": "The grandfather is a wise man.", "exampleJa": "そのおじいちゃんは賢い人です。" },
                { "word": "lazy", "meaning": "怠惰な、怠け者の", "partOfSpeech": "adjective", "exampleEn": "Get up! Don't be lazy.", "exampleJa": "起きなさい！怠けていないで。" },
                { "word": "active", "meaning": "活動的な、積極的な", "partOfSpeech": "adjective", "exampleEn": "He is an active student.", "exampleJa": "彼は活動的な生徒です。" },
                { "word": "strange", "meaning": "奇妙な、見知らぬ", "partOfSpeech": "adjective", "exampleEn": "I heard a strange noise.", "exampleJa": "奇妙な音が聞こえました。" },
                { "word": "normal", "meaning": "普通の、正常な", "partOfSpeech": "adjective", "exampleEn": "It is a normal day.", "exampleJa": "それは普通の一日です。" },
                { "word": "common", "meaning": "共通の、よくある", "partOfSpeech": "adjective", "exampleEn": "We have a common goal.", "exampleJa": "私たちには共通の目標があります。" },
                { "word": "rare", "meaning": "珍しい、稀な", "partOfSpeech": "adjective", "exampleEn": "This is a rare flower.", "exampleJa": "これは珍しい花です。" },
                { "word": "precious", "meaning": "貴重な、大切な", "partOfSpeech": "adjective", "exampleEn": "Time is precious.", "exampleJa": "時間は貴重です。" },
                { "word": "valuable", "meaning": "価値のある、高価な", "partOfSpeech": "adjective", "exampleEn": "This ring is valuable.", "exampleJa": "この指輪は価値があります。" },
                { "word": "rich", "meaning": "豊かな、お金持ちの", "partOfSpeech": "adjective", "exampleEn": "The king is very rich.", "exampleJa": "その王様はとても金持ちです。" },
                { "word": "poor", "meaning": "貧しい、気の毒な", "partOfSpeech": "adjective", "exampleEn": "Help the poor puppy.", "exampleJa": "気の毒な（かわいそうな）子犬を助けて。" },
                { "word": "weak", "meaning": "弱い、かすかな", "partOfSpeech": "adjective", "exampleEn": "I feel weak today.", "exampleJa": "今日は体が弱く（だるく）感じます。" },
                { "word": "thick", "meaning": "厚い、太い", "partOfSpeech": "adjective", "exampleEn": "This is a thick textbook.", "exampleJa": "これは厚い教科書です。" },
                { "word": "thin", "meaning": "薄い、細い", "partOfSpeech": "adjective", "exampleEn": "Use a thin paper.", "exampleJa": "薄い紙を使いなさい。" },
                { "word": "wide", "meaning": "広い、幅の広い", "partOfSpeech": "adjective", "exampleEn": "The street is wide.", "exampleJa": "その通りは広いです。" },
                { "word": "narrow", "meaning": "狭い", "partOfSpeech": "adjective", "exampleEn": "This is a narrow road.", "exampleJa": "これは狭い道です。" },
                { "word": "deep", "meaning": "深い", "partOfSpeech": "adjective", "exampleEn": "The lake is deep.", "exampleJa": "その湖は深いです。" },
                { "word": "shallow", "meaning": "浅い", "partOfSpeech": "adjective", "exampleEn": "The water is shallow here.", "exampleJa": "ここは水が浅いです。" },
                { "word": "sharp", "meaning": "鋭い、よく切れる", "partOfSpeech": "adjective", "exampleEn": "Be careful with that sharp knife.", "exampleJa": "その鋭いナイフには気をつけて。" },
                { "word": "dull", "meaning": "鈍い、つまらない", "partOfSpeech": "adjective", "exampleEn": "This pencil is dull.", "exampleJa": "この鉛筆は（芯が）丸まっています（鈍いです）。" },
                { "word": "rough", "meaning": "荒い、ざらざらした", "partOfSpeech": "adjective", "exampleEn": "The sea is rough today.", "exampleJa": "今日は海が荒れています。" },
                { "word": "smooth", "meaning": "滑らかな、平らな", "partOfSpeech": "adjective", "exampleEn": "The table surface is smooth.", "exampleJa": "テーブルの表面は滑らかです。" },
                { "word": "soft", "meaning": "柔らかい、優しい", "partOfSpeech": "adjective", "exampleEn": "I like this soft cat.", "exampleJa": "私はこの柔らかい猫が好きです。" },
                { "word": "sweet", "meaning": "甘い、優しい", "partOfSpeech": "adjective", "exampleEn": "Apples are sweet.", "exampleJa": "りんごは甘いです。" },
                { "word": "sour", "meaning": "酸っぱい", "partOfSpeech": "adjective", "exampleEn": "Lemons are sour.", "exampleJa": "レモンは酸っぱいです。" },
                { "word": "bitter", "meaning": "苦い", "partOfSpeech": "adjective", "exampleEn": "Coffee is bitter for kids.", "exampleJa": "子供にとってコーヒーは苦いです。" },
                { "word": "salty", "meaning": "塩辛い", "partOfSpeech": "adjective", "exampleEn": "Potato chips are salty.", "exampleJa": "ポテトチップスは塩辛いです。" },
                { "word": "fresh", "meaning": "新鮮な、みずみずしい", "partOfSpeech": "adjective", "exampleEn": "Buy some fresh eggs.", "exampleJa": "新鮮な卵をいくつか買いなさい。" },
                { "word": "stale", "meaning": "新鮮でない、古くなった", "partOfSpeech": "adjective", "exampleEn": "This bread is stale.", "exampleJa": "このパンは古くなっています。" },
                { "word": "dry", "meaning": "乾いた、乾燥した", "partOfSpeech": "adjective", "exampleEn": "The weather is dry today.", "exampleJa": "今日の天気は乾燥しています。" },
                { "word": "wet", "meaning": "濡れた、しめった", "partOfSpeech": "adjective", "exampleEn": "My shoes are wet.", "exampleJa": "私の靴は濡れています。" },
                { "word": "dirty", "meaning": "汚い、汚れた", "partOfSpeech": "adjective", "exampleEn": "Clean your dirty room.", "exampleJa": "汚い部屋を掃除しなさい。" }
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
    
    console.log(`🎉 [SUCCESS] Successfully injected Static Part 2 (Units 17, 18, 19, 20) into Eiken 5 database!`);
}

main().catch(err => {
    console.error("💥 Execution error:", err);
    process.exit(1);
});
