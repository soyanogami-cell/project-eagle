const fs = require('fs');
let text = fs.readFileSync('frontend/src/data/courses/jlpt_n3/listening_point_custom.js', 'utf8');

const replacements = {
    "n3_listen_point_custom_011": "急に教室のエアコンが壊れちゃったみたいで、発表する教室が別の建物の部屋に変わったんだ。",
    "n3_listen_point_custom_013": "当日の朝は、普段飲んでいる薬でも、絶対に飲んではいけません。",
    "n3_listen_point_custom_014": "夜中でも大型のトラックがビュンビュン走るから、その音がうるさくて、全然よく眠れないんだよね。",
    "n3_listen_point_custom_015": "ポケットに入れていた私の財布をどこかで落としたことに気がついたんです。",
    "n3_listen_point_custom_018": "スポーツそのものを純粋に楽しむ心を忘れないようにしてきたからです。",
    "n3_listen_point_custom_020": "実は、来週まったく同じシリーズの新しいモデルが発売されるらしくて、お店としては古い在庫を早く処分したかったみたい。",
    "n3_listen_point_custom_023": "実は、最近うちで飼っている犬の具合があまりよくなくて……火曜日にどうしても動物病院に連れて行かなければならなくなったんです。",
    "n3_listen_point_custom_025": "一番嬉しいのはお昼ご飯がついていることなの。",
    "n3_listen_point_custom_027": "私がずっと好きだった面白い先生が先月で国に帰ってしまってね。",
    "n3_listen_point_custom_029": "今週末にインターネットで注文した大きな本棚が届くんだ。",
    "n3_listen_point_custom_030": "この部屋の広さだと、そのベッドを入れたら歩く場所がなくなりそうなので……。",
    "n3_listen_point_custom_033": "昨日から少し胃の調子が悪くてね。",
    "n3_listen_point_custom_034": "あの人気店だと、注文してから軽く20分は待たされるから、絶対に会議の時間に間に合わないわよ。",
    "n3_listen_point_custom_036": "３階の部屋にしか、その専用の機械（プロジェクター）が置いてないことに気づいたのよ。",
    "n3_listen_point_custom_038": "普通の洗濯では落ちない特殊な油のシミがございまして……。現在、特別な薬を使って手作業でシミ抜きを行っております。",
    "n3_listen_point_custom_039": "先月その映画の元の話になった原作の小説を読んだんだけど、最後がすごく意外な終わり方だったんだ。",
    "n3_listen_point_custom_040": "綺麗な星空の下で、自然の心地よい風を感じながら音楽を聴けるなんて、最高じゃない？"
};

for (const [id, newHint] of Object.entries(replacements)) {
    const regex = new RegExp(`(id:\\s*"${id}"[\\s\\S]*?hint_keyword:\\s*")(.*?)(")`, 'm');
    text = text.replace(regex, `$1${newHint}$3`);
}

fs.writeFileSync('frontend/src/data/courses/jlpt_n3/listening_point_custom.js', text);
console.log("Run complete. Checking syntax:");
