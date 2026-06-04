import fs from 'fs';

const shortFilePath = './frontend/src/data/questions_n3_reading_short.js';
let content = fs.readFileSync(shortFilePath, 'utf8');

const replacements = [
  ["question: '筆者はこのパン屋についてどう思っているか。',", "question: '筆者は この パン屋 について どう 思っているか。',"],
  ["question: '筆者が「明日もがんばろう」と思うのはなぜか。',", "question: '筆者が 「明日も がんばろう」と 思うのは なぜか。',"],
  ["question: '筆者が言いたいことは何か。',", "question: '筆者が 言いたいことは 何か。',"],
  ["question: '筆者が困っていることは何か。',", "question: '筆者が 困っていることは 何か。',"],
  ["question: '筆者が料理について感じていることは何か。',", "question: '筆者が 料理について 感じていることは 何か。',"],
  ["question: '筆者が同窓会で感じたことは何か。',", "question: '筆者が 同窓会で 感じたことは 何か。',"],
  ["question: '筆者がこの店に行きたくない理由は何か。',", "question: '筆者が この 店に 行きたくない 理由は 何か。',"],
  ["question: '筆者は母の言葉についてどう思っているか。',", "question: '筆者は 母の 言葉について どう 思っているか。',"],
  ["question: '筆者はなぜ折りたたみ傘を持ち歩こうと思ったのか。',", "question: '筆者は なぜ 折りたたみ傘を 持ち歩こうと 思ったのか。',"],
  ["question: '筆者が新しいアパートを選んだ一番の理由は何か。',", "question: '筆者が 新しい アパートを 選んだ 一番の 理由は 何か。',"],
  ["question: '筆者が一番伝えたいことは何か。',", "question: '筆者が 一番 伝えたいことは 何か。',"],
  ["question: '筆者がこの文章で伝えたいことは何か。',", "question: '筆者が この文章で 伝えたいことは 何か。',"],
  ["question: '筆者が仕事に慣れることができた理由は何か。',", "question: '筆者が 仕事に 慣れることができた 理由は 何か。',"],
  ["question: '筆者が遅刻する原因は何か。',", "question: '筆者が 遅刻する 原因は 何か。',"],
  ["question: '筆者が最も伝えたいことは何か。',", "question: '筆者が 最も 伝えたいことは 何か。',"],
  ["question: '筆者が本を売らない理由は何か。',", "question: '筆者が 本を 売らない 理由は 何か。',"],
  ["question: '筆者はどういう人だと考えられるか。',", "question: '筆者は どういう人だと 考えられるか。',"],
  ["question: '筆者が夜眠れるようになった理由は何か。',", "question: '筆者が 夜 眠れるように なった 理由は 何か。',"],
  ["question: '筆者が先生の言葉から学んだことは何か。',", "question: '筆者が 先生 の 言葉から 学んだことは 何か。',"],
  ["question: '筆者が秋を好きな理由として述べていないことはどれか。',", "question: '筆者 が 秋 を 好きな 理由 として 述べていない こと は どれか。',"],
  ["question: '筆者のミスが減った理由は何か。',", "question: '筆者の ミスが 減った 理由は 何か。',"],
  ["question: '筆者が手書きの手紙について思っていることは何か。',", "question: '筆者 が 手書き の 手紙 について 思っている こと は 何か。',"],
  ["question: '筆者の睡眠が改善した原因は何か。',", "question: '筆者 の 睡眠 が 改善 した 原因 は 何か。',"],
  ["question: '筆者にとって朝のコーヒーの時間はどのようなものか。',", "question: '筆者 にとって 朝 の コーヒー の 時間 は どのような ものか。',"],
  ["question: '筆者が今年プレゼントの選び方を変えようと思った理由は何か。',", "question: '筆者が 今年 プレゼントの 選び方を 変えようと 思った 理由は 何か。',"],
  ["question: '筆者が花火を見た時に感じたことは何か。',", "question: '筆者 が 花火 を 見た 時 に 感じた こと は 何か。',"],
  ["question: '筆者が料理について感じたことは何か。',", "question: '筆者 が 料理 について 感じた こと は 何か。',"],
  ["question: '筆者がメールについて問題だと感じていることは何か。',", "question: '筆者が メールについて 問題だと 感じている ことは 何か。',"],
  ["question: '植物を育てることで筆者に起きた変化は何か。',", "question: '植物を 育てる ことで 筆者に 起きた 変化は 何か。',"],
  ["question: '筆者が天気予報を確認するようになったきっかけは何か。',", "question: '筆者が 天気予報を 確認する ように なった きっかけは 何か。',"],
  ["question: '筆者と納豆の関係はどう変わったか。',", "question: '筆者と 納豆の 関係は どう 変わったか。',"],
  ["question: '筆者が言いたいことは何か。',", "question: '筆者が 言いたい ことは 何か。',"],
  ["question: '筆者が伝えたいことは何か。',", "question: '筆者が 伝えたい ことは 何か。',"],
  ["question: '筆者がダイエットについて考えていることは何か。',", "question: '筆者が ダイエットについて 考えている ことは 何か。',"],
  ["question: '筆者の図書館に対するイメージはどう変わったか。',", "question: '筆者の 図書館に 対する イメージは どう 変わったか。',"],
  ["question: '筆者の通勤ストレスが減った理由は何か。',", "question: '筆者の 通勤 ストレスが 減った 理由は 何か。',"],
  ["question: '筆者がカラオケを楽しめた理由は何か。',", "question: '筆者が カラオケを 楽しめた 理由は 何か。',"],
  ["question: '日本人が感謝の場面で「すみません」と言う理由は何か。',", "question: '日本人が 感謝の 場面では 「すみません」と 言う 理由は 何か。',"]
];

let replaceCount = 0;
for (const [orig, spaced] of replacements) {
    if (content.includes(orig)) {
        content = content.replace(orig, spaced);
        replaceCount++;
    } else {
        console.warn('Could not find:', orig);
    }
}
fs.writeFileSync(shortFilePath, content, 'utf8');
console.log(`Replaced ${replaceCount} strings in short.js`);
