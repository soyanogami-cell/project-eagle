// ============================================================
// Travel Japanese Themed Quiz Course
// ============================================================

export const travel_japanese_transit = [
  {
    "id": "trv_jp_01",
    "display": "駅で切符を買う際、「新宿までの切符を2枚ください」と伝える正しい表現はどれ？",
    "type": "ticket",
    "options": [
      "新宿までの切符を2枚ください。",
      "新宿駅へ2つの切符を行きます。",
      "新宿で切符の2枚を求めます。",
      "切符を2つ、新宿駅でください。"
    ],
    "answers": [
      "新宿までの切符を2枚ください。"
    ],
    "mode": "JP_TO_EN",
    "explanation": {
      "ja": "切符や紙などの薄くて平たいものを数えるときは、助数詞の「枚（まい）」を使います。そのため、「切符を2枚（にまい）ください」が最も自然で正しい表現です。助数詞の使い分けは日本語学習において極めて重要です。",
      "en": "When counting flat and thin objects like tickets or sheets of paper, you must use the counter suffix 'mai.' Thus, 'kippu wo nimai kudasai' is the correct and natural phrase. Choosing the right counter is a crucial step in mastering Japanese numbers."
    }
  },
  {
    "id": "trv_jp_02",
    "display": "電車の中でアナウンスを聞いています。「次は新宿に（　　　）ます。」\n空欄に入る正しい表現はどれ？",
    "type": "announcement",
    "options": [
      "とまり",
      "まいり",
      "つき",
      "いき"
    ],
    "answers": [
      "まいり"
    ],
    "mode": "JP_TO_EN",
    "explanation": {
      "ja": "日本の電車の車内アナウンスでは、乗客に対して敬意を表すために、自車の動きを「行く・来る」の謙譲語である「参る（まいる）」を使って表現します。そのため、「次は新宿に参ります」が正解です。",
      "en": "In Japanese train announcements, to show respect to passengers, the train's movement ('to go/come') is expressed using the humble verb 'mairu.' Therefore, 'Tsugi wa Shinjuku ni mairimasu' is the standard, polite announcement phrase."
    }
  },
  {
    "id": "trv_jp_03",
    "display": "レストランで注文する際、ベジタリアンメニューがあるか尋ねる正しい表現はどれ？",
    "type": "restaurant",
    "options": [
      "ベジタリアンメニューはありますか？",
      "私はベジタリアンを食べたいです。",
      "ベジタリアン用の料理を作ってください。",
      "ベジタリアンのメニューを持ってきてほしいです。"
    ],
    "answers": [
      "ベジタリアンメニューはありますか？"
    ],
    "mode": "JP_TO_EN",
    "explanation": {
      "ja": "お店に特定のメニューがあるかどうかを確認する際は、「〜はありますか？」と尋ねるのが最も一般的かつ丁寧で失礼のない表現です。「ベジタリアンメニュー（またはベジタリアン対応のメニュー）はありますか？」と尋ねれば、スムーズに伝わります。",
      "en": "When asking if a restaurant has a specific menu, '...wa arimasu ka?' (Is there...?) is the most standard, polite, and natural query. Simply asking 'Bejitarian menyuu wa arimasu ka?' will get your question across perfectly."
    }
  },
  {
    "id": "trv_jp_04",
    "display": "タクシーに乗って、運転手に「浅草寺まで行ってください」と伝える正しい表現はどれ？",
    "type": "taxi",
    "options": [
      "浅草寺までお願いします。",
      "浅草寺へ走ってください。",
      "浅草寺に行ってほしいです。",
      "浅草寺に着いてください。"
    ],
    "answers": [
      "浅草寺までお願いします。"
    ],
    "mode": "JP_TO_EN",
    "explanation": {
      "ja": "タクシーで行き先を伝える際は、「[目的地] までお願いします」という表現が最も自然でよく使われます。「〜へ行ってください」でも通じますが、「〜までお願いします」のほうが柔らかく丁寧な印象になります。",
      "en": "When telling a taxi driver your destination, the pattern '[Destination] made onegai shimasu' (To [Destination], please) is the most natural and widely used expression. Although '...e itte kudasai' works, 'made onegai shimasu' sounds much softer and more polite."
    }
  },
  {
    "id": "trv_jp_05",
    "display": "ホテルでチェックアウトする際、鍵を返しながら伝える正しい挨拶はどれ？",
    "type": "hotel",
    "options": [
      "チェックアウトをお願いします。お世話になりました。",
      "鍵を返します。さようなら。",
      "終わりましたので、行きます。",
      "チェックアウトしてください。"
    ],
    "answers": [
      "チェックアウトをお願いします。お世話になりました。"
    ],
    "mode": "JP_TO_EN",
    "explanation": {
      "ja": "ホテルでのチェックアウト時には、「チェックアウトをお願いします」と伝え、さらに「お世話になりました（おせわになりました）」と一言添えると、滞在への感謝が伝わる大変美しいマナー表現になります。",
      "en": "When checking out of a hotel, saying 'Chekkuauto wo onegai shimasu' and adding 'O-sewa ni narimashita' (Thank you for taking care of me) is a beautiful, customary Japanese manner of showing gratitude for your stay."
    }
  }
];

export const travel_japanese_all = [
  ...travel_japanese_transit
];
