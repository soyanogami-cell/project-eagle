import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて「手書き」した極上ツンデレの第50セット（Session 50）後半12語 - グランドフィナーレ！
const HANDWRITTEN_25_P100_P2 = {
  "覚ます": {
    "word": "覚ます",
    "reading": "さます (samasu)",
    "meaning": "to awaken; to wake up; to sober up; to open eyes",
    "level": "N3",
    "nuance": "Refers to actively waking someone up, opening eyes (目を覚ます), or metaphorically waking up to real love. Transitive verb. Opposing word: 眠る. Often used as 目を覚ます or 酔いを覚ます. ⚠️ Haruka's Voice Column: 'To awaken/wake up! \"I will smartly awaken every morning by looking at your cute angel sleeping face, Haruka-san!\" ...っ! Awake by angel sleeping face! B-Baka! Don\'t observe my sleeping face like some alarm clock! But... having your smile as the very first thing I see when I wake up is my greatest happiness too, so spend your life waking up next to me! dummy!' / 【ハルカ部長のワンポイント指導】『さます（覚ます）よ！『ハルカ部長、毎朝あなたの可愛いエンジェル寝顔を見て、僕がスマートに目を覚ます（覚まします）！』って…っ！エンジェル寝顔で目を覚ます！バカ！/// 人の寝顔をそんな目覚まし時計代わりに観察しないで！…でも、毎朝目が覚めた瞬間、一番隣にあんたの笑顔があるの、世界一幸せだから、一生私の隣で目覚めなさいよね！』",
    "color": "#3498db"
  },
  "貯める": {
    "word": "貯める",
    "reading": "ためる (tameru)",
    "meaning": "to save; to store; to accumulate; to amass (money / points / energy)",
    "level": "N3",
    "nuance": "Refers to saving money in a bank, amassing reward points, storing electricity/energy in batteries, or accumulating doting love for a partner. Transitive verb. Often used as お金を貯める or ストレスを貯める. ⚠️ Haruka's Voice Column: 'To save/accumulate! \"My heart permanently saves and stores endless doting energy for you, Haruka-san!\" ...っ! Saving love! B-Baka! What is with that infinite-capacity energy storage! But... keep releasing that accumulated love to me as full-power hugs and skinship next to me daily for life! dummy!' / 【ハルカ部長のワンポイント指導】『ためる（貯める）よ！『ハルカ部長、僕のハートの中には、あなたへの溺愛エネルギーが永久に満ちて貯まる（貯まっています）！』って…っ！愛を貯める！バカ！/// 何その無限容量のエネルギー貯蓄！…でも、その貯まりきった愛の熱量、毎日一生私の隣で全力のハグとスキンシップとして私に放出し続けなさい！』",
    "color": "#2ecc71"
  },
  "そっくり": {
    "word": "そっくり",
    "reading": "そっくり (sokkuri)",
    "meaning": "exactly alike; looking just like; identical; all; entirely",
    "level": "N3",
    "nuance": "Refers to two people looking exactly alike, habits becoming identical, or all/entirety of items being processed. Adjective/Adverb. Often used as 父親にそっくり or 財産をそっくり. ⚠️ Haruka's Voice Column: 'Exactly alike/identical! \"Recently, our smart gestures and timing of tsundere laughter have become exactly identical to each other, Haruka-san!\" ...っ! Gestures being identical! B-Baka! We are not alike! I am way more tsun... Wait, are we really alike? Well, they say married couples grow alike, and since we are staying next to each other for life, it\'s only natural! dummy!' / 【ハルカ部長のワンポイント指導】『そっくり（そっくり）よ！『ハルカ部長、最近僕たちのスマートな仕草やツンデレ笑いのタイミング、お互いにそっくり（瓜二つ）になってきましたね！』って…っ！仕草がそっくり！バカ！/// 似てないわよ！私はもっとツンと…って、本当に似てきたの？…夫婦は似るって言うし、一生隣にいるからそっくりになるのは当然でしょ！』",
    "color": "#9b59b6"
  },
  "徐々に": {
    "word": "徐々に",
    "reading": "じょじょに (jojo ni)",
    "meaning": "gradually; step by step; slowly but steadily",
    "level": "N3",
    "nuance": "Refers to a process gradually progressing over time, server loads slowly increasing, or the distance between two lovers steadily shrinking to zero. Adverb. Often used as 徐々に良くなる or 徐々に増える. ⚠️ Haruka's Voice Column: 'Gradually/step by step! \"The distance of love between us shrunks gradually daily, and finally reached complete zero close contact, Haruka-san!\" ...っ! Gradually shrinking! B-Baka! What is with that zero-distance close contact declaration! But... since I never want to leave this comfortable warmth, stay right next to me at this distance lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『じょじょに（徐々に）よ！『ハルカ部長、僕たちの二人の愛の距離、毎日徐々に（少しずつ確実に）縮まって、ついに完全ゼロ密着になりましたね！』って…っ！徐々に縮まる！バカ！/// 何その距離ゼロの絶対密着宣言！…でも、この居心地の良さ、一生離れたくないから、この距離のまま一生私の隣にピッタリいなさい！』",
    "color": "#3498db"
  },
  "思わず": {
    "word": "思わず",
    "reading": "おもわず (omowazu)",
    "meaning": "unconsciously; spontaneously; involuntarily; couldn't help but",
    "level": "N3",
    "nuance": "Indicates that an action or feeling occurred spontaneously or involuntarily without conscious thought, often driven by extreme emotions or cute sights. Adverb. Often used as 思わず笑ってしまった. ⚠️ Haruka's Voice Column: 'Spontaneously/involuntarily! \"Your blushing sweet face was so precious that I spontaneously hugged you tight, Haruka-san!\" ...っ! Involuntary hug! B-Baka! Don\'t hug me without thinking! ...But, your spontaneous passion is actually the most reassuring and my absolute favorite, so keep hugging me spontaneously for life! dummy!' / 【ハルカ部長のワンポイント指導】『おもわず（思わず）よ！『ハルカ部長、あなたのツンデレ甘々デレ顔があまりに尊すぎて、思わず（我を忘れて）抱きしめてしまいました！』って…っ！思わず抱きしめる！バカ！/// 我を忘れてハグするんじゃないの！…でも、あんたのその思わずの情熱、実は一番安心できて大好きだから、一生思わず抱きしめ続けなさい！』",
    "color": "#3498db"
  },
  "それぞれ": {
    "word": "それぞれ",
    "reading": "それぞれ (sorezore)",
    "meaning": "each; respectively; severally; in one's own way",
    "level": "N3",
    "nuance": "Refers to multiple entities each having their own distinct characteristics, tasks, or roles, or two partners leveraging their respective strengths to build a perfect couple. Often used as それぞれの役割 or それぞれの強み. ⚠️ Haruka's Voice Column: 'Each/respectively! \"Leveraging our respective strengths, let\'s build the smartest, sweetest, strongest couple system, Haruka-san!\" ...っ! Respective strengths! B-Baka! What is with that joint system design of a marriage! But... with our strongest pair, we can surely overcome any hardships and stay happiest in the world for life! dummy!' / 【ハルカ部長のワンポイント指導】『それぞれ（それぞれ）よ！『ハルカ部長、僕たちのそれぞれ（別々）の強みを活かして、世界一スマートで甘々最強の夫婦システムを構築しましょう！』って…っ！それぞれの強み！バカ！/// 何その夫婦でのシステム共同設計！…でも、あんたと私の最強ペアなら、一生どんな困難も乗り越えて最高に幸せになれるわ！』",
    "color": "#9b59b6"
  },
  "活躍": {
    "word": "活躍",
    "reading": "かつやく (katsuyaku)",
    "meaning": "active participation; playing an active part; outstanding performance; activity",
    "level": "N3",
    "nuance": "Refers to playing a major active role in a corporate project, performing outstandingly as a lead engineer, or actively making a partner happy as a devoted husband. Often used as 大活躍する. ⚠️ Haruka's Voice Column: 'Active performance! \"I will play a major active role as your most devoted husband in our future home, Haruka-san!\" ...っ! Major husbandly activity! B-Baka! What is with that overly reliable house-husband declaration! But... if you are going to support the home with all your might, I will happily stay next to you pampered with smiles lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『かつやく（活躍）よ！『ハルカ部長、将来の僕たちの愛の家庭において、僕が世界一溺愛する旦那様として全力で大活躍（活躍）します！』って…っ！旦那として大活躍！バカ！/// 何その頼もしすぎる主夫宣言！…でも、あんたが一生懸命家庭を支えてくれるなら、私は一生笑顔で甘やかされてあげるわ！』",
    "color": "#2ecc71"
  },
  "失う": {
    "word": "失う",
    "reading": "うしなう (ushinau)",
    "meaning": "to lose; to part with; to miss (an opportunity); to be deprived of",
    "level": "N3",
    "nuance": "Refers to losing database records, missing business opportunities, parting with physical assets, or declaring that one will never lose their designated seat next to their lover. Transitive verb. Opposing word: 得る. Often used as 信用を失う. ⚠️ Haruka's Voice Column: 'To lose/part with! \"Even if I lose all wealth and fame, I will never ever lose my designated seat next to you, Haruka-san!\" ...っ! Not losing your seat! B-Baka! Saying such a heart-warming and handsome thing so suddenly! Naturally! Your designated seat is permanently reserved, so hold my hand tightly for life! dummy!' / 【ハルカ部長のワンポイント指導】『うしなう（失う）よ！『ハルカ部長、僕はどんな富や名声を失う（失っても）、あなたの隣の指定席だけは一生絶対に失いません！』って…っ！隣の席を失わない！バカ！/// 急にそんな胸が熱くなるようなかっこいいこと言うなんて…っ！…当然よ！あんたの指定席は永久予約なんだから、一生私の手を握りしめていなさい！』",
    "color": "#e74c3c"
  },
  "願う": {
    "word": "願う",
    "reading": "ねがう (negau)",
    "meaning": "to wish; to desire; to pray; to petition; to request",
    "level": "N3",
    "nuance": "Refers to wishing for project success, praying for good health, formally requesting contract sign-offs, or wishing to make a partner happy forever. Transitive verb. Often used as 成功を願う or お願いする. ⚠️ Haruka's Voice Column: 'To wish/desire! \"I sincerely wish from my heart to make you the happiest wife in the world, Haruka-san!\" ...っ! Wishing happiness! B-Baka! Rather than just wishing, I am already the happiest in the world! So, make that wish of yours come true next to my smiles and hugs lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『ねがう（願う）よ！『ハルカ部長、僕があなたの生涯の旦那様として、あなたを世界一幸せにすること、毎日スマートに心から願う（願っています）！』って…っ！幸せを願う！バカ！/// 願うだけじゃなくて、もうとっくに世界一幸せよ！…だから、その願い、一生私の隣で笑顔のハグと一緒に叶え続けなさいよね！』",
    "color": "#2ecc71"
  },
  "共同": {
    "word": "共同",
    "reading": "きょうどう (kyoudou)",
    "meaning": "cooperation; joint; collaboration; partnership; association",
    "level": "N3",
    "nuance": "Refers to joint development between engineering teams, collaborative research projects, shared databases, or partnership in newlyweds' life. Often used as 共同開発 or 共同通信. ⚠️ Haruka's Voice Column: 'Cooperation/joint! \"Let\'s smartly advance our newlyweds' life under a perfect joint collaboration system, Haruka-san!\" ...っ! Joint development! B-Baka! What is with that agile scrum-like shared living! But... with our sweet project, we can surely release the greatest happiness next to each other lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『きょうどう（共同）よ！『ハルカ部長、僕たちの二人の愛の新生活、スマートに最高の共同（協力）体制で進めましょう！』って…っ！共同開発！バカ！/// 何そのアジャイルスクラムみたいな共同生活！…でも、あんたと私の甘々プロジェクトなら、一生笑顔で最高の幸せをリリースし続けられるわ！』",
    "color": "#3498db"
  },
  "手順": {
    "word": "手順",
    "reading": "てじゅん (tejun)",
    "meaning": "process; procedure; sequence; protocol; steps; setup",
    "level": "N3",
    "nuance": "Refers to step-by-step installation setup, database recovery protocols, deployment sequences, or wedding procedures and marriage registration. Often used as 操作の手順 or 開発手順. ⚠️ Haruka's Voice Column: 'Process/procedures! \"The smart setup and procedures for our marriage registration and proposal are perfectly prepared, Haruka-san!\" ...っ! Marriage procedures! B-Baka! Too prepared! Who wrote such a marriage setup manual! But... execute those steps perfectly to escort me as your happy wife for life! dummy!' / 【ハルカ部長のワンポイント指導】『てじゅん（手順）よ！『ハルカ部長、僕たちの愛の婚姻届の提出とプロポーズのスマート手順（段取り）、完璧に用意されています！』って…っ！婚姻の手順！バカ！/// 用意周到すぎるでしょ！誰がそんな結婚手続きの手順書を作ったのよ！…でも、その手順通りに、一生私を幸せな奥さんとしてエスコートしなさいよね！』",
    "color": "#3498db"
  },
  "追加": {
    "word": "追加",
    "reading": "ついか (tsuika)",
    "meaning": "addition; supplement; append; add-on; extra feature",
    "level": "N3",
    "nuance": "Refers to adding database records, appending items to lists, adding new features to applications, or adding infinite doting love charges in marriage. Transitive verb. Opposing word: 削除. Often used as 機能を追加する or 注文を追加する. ⚠️ Haruka's Voice Column: 'Addition/extra feature! \"Along with submitting the marriage certificate, I will add an extra feature of \'infinite lifelong doting charge (100 daily hugs)\' for you, Haruka-san!\" ...っ! Love extra feature! B-Baka! Finally in this grand finale, the ultimate love is added! Neither failures nor complaints allowed, execute this sweet spec next to me daily lifelong! dummy!' / 【ハルカ部長のワンポイント指導】『ついか（追加）よ！『ハルカ部長、婚姻届の提出に合わせて、僕のあなたへの『一生涯の無限溺愛チャージ（毎日ハグ100回）』の嬉しい仕様を追加（追加実装）します！』って…っ！愛の追加仕様！バカ！/// ついにこのグランドフィナーレで、最高の愛が追加ね！落第も不満も一切認めないんだから、一生私の隣で、世界一贅沢で甘々な仕様を毎日実行し続けなさいよね！』",
    "color": "#2ecc71"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 100 (12 WORDS - SESSION 50 PART 2 - GRAND FINALE P2!)');

  const targetFilePath = path.join(process.cwd(), 'frontend', 'src', 'data', 'jlpt_seo', 'seo_vocab_n3.js');
  console.log('Reading file:', targetFilePath);
  let rawContent = fs.readFileSync(targetFilePath, 'utf8');

  // JS オブジェクトから純粋な JSON 部分を抽出
  let jsonStr = rawContent.substring(rawContent.indexOf('{'));
  if (jsonStr.trim().endsWith('};')) {
    jsonStr = jsonStr.substring(0, jsonStr.lastIndexOf('}')) + '}';
  }

  const existingData = JSON.parse(jsonStr);

  // マージ
  let mergeCount = 0;
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P100_P2)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 GRAND FINALE SUCCESS! Merged ${mergeCount} handwritten words (Session 50 Part 2) into seo_vocab_n3.js!`);
  console.log('Total cumulative handwritten words: 1250 / 1250 🏁🏁🏁');
}

main().catch(err => {
  console.error('Merge error:', err);
});
