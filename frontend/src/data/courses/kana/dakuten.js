// Hiragana Dakuten (濁音) & Handakuten (半濁音) - 25 characters

export const hiragana_dakuten = [
  // が行 (GA-row)
  { id: "hira_ga", japanese: "が", english: "ga", pronunciation: "が", type: "kana", kanaType: "hiragana", row: "ka", katakana: "ガ", strokeCount: 5, mnemonic: { en: "か + ゛ = GA! Like a gate opening", ja: "か + ゛ = ガ！門が開く" }, options: ["ga", "ka", "za", "da"], baseChar: "か" },
  { id: "hira_gi", japanese: "ぎ", english: "gi", pronunciation: "ぎ", type: "kana", kanaType: "hiragana", row: "ka", katakana: "ギ", strokeCount: 6, mnemonic: { en: "き + ゛ = GI! Like a guitar string", ja: "き + ゛ = ギ！ギターの弦" }, options: ["gi", "ki", "ji", "bi"], baseChar: "き" },
  { id: "hira_gu", japanese: "ぐ", english: "gu", pronunciation: "ぐ", type: "kana", kanaType: "hiragana", row: "ka", katakana: "グ", strokeCount: 3, mnemonic: { en: "く + ゛ = GU! A gust of wind", ja: "く + ゛ = グ！突風" }, options: ["gu", "ku", "zu", "du"], baseChar: "く" },
  { id: "hira_ge", japanese: "げ", english: "ge", pronunciation: "げ", type: "kana", kanaType: "hiragana", row: "ka", katakana: "ゲ", strokeCount: 5, mnemonic: { en: "け + ゛ = GE! A game starting", ja: "け + ゛ = ゲ！ゲーム開始" }, options: ["ge", "ke", "ze", "de"], baseChar: "け" },
  { id: "hira_go", japanese: "ご", english: "go", pronunciation: "ご", type: "kana", kanaType: "hiragana", row: "ka", katakana: "ゴ", strokeCount: 4, mnemonic: { en: "こ + ゛ = GO! Ready to go!", ja: "こ + ゛ = ゴ！出発！" }, options: ["go", "ko", "zo", "do"], baseChar: "こ" },

  // ざ行 (ZA-row)
  { id: "hira_za", japanese: "ざ", english: "za", pronunciation: "ざ", type: "kana", kanaType: "hiragana", row: "sa", katakana: "ザ", strokeCount: 5, mnemonic: { en: "さ + ゛ = ZA! Like a pizza!", ja: "さ + ゛ = ザ！ピザ！" }, options: ["za", "sa", "ga", "da"], baseChar: "さ" },
  { id: "hira_ji", japanese: "じ", english: "ji", pronunciation: "じ", type: "kana", kanaType: "hiragana", row: "sa", katakana: "ジ", strokeCount: 3, mnemonic: { en: "し + ゛ = JI! Like a jingle", ja: "し + ゛ = ジ！ジングル" }, options: ["ji", "shi", "gi", "bi"], baseChar: "し" },
  { id: "hira_zu", japanese: "ず", english: "zu", pronunciation: "ず", type: "kana", kanaType: "hiragana", row: "sa", katakana: "ズ", strokeCount: 4, mnemonic: { en: "す + ゛ = ZU! Like a zoo!", ja: "す + ゛ = ズ！動物園（ズー）！" }, options: ["zu", "su", "gu", "du"], baseChar: "す" },
  { id: "hira_ze", japanese: "ぜ", english: "ze", pronunciation: "ぜ", type: "kana", kanaType: "hiragana", row: "sa", katakana: "ゼ", strokeCount: 5, mnemonic: { en: "せ + ゛ = ZE! Full of zeal!", ja: "せ + ゛ = ゼ！熱意（ゼール）！" }, options: ["ze", "se", "ge", "de"], baseChar: "せ" },
  { id: "hira_zo", japanese: "ぞ", english: "zo", pronunciation: "ぞ", type: "kana", kanaType: "hiragana", row: "sa", katakana: "ゾ", strokeCount: 3, mnemonic: { en: "そ + ゛ = ZO! A zone marker", ja: "そ + ゛ = ゾ！ゾーン" }, options: ["zo", "so", "go", "do"], baseChar: "そ" },

  // だ行 (DA-row)
  { id: "hira_da", japanese: "だ", english: "da", pronunciation: "だ", type: "kana", kanaType: "hiragana", row: "ta", katakana: "ダ", strokeCount: 6, mnemonic: { en: "た + ゛ = DA! Like a dad!", ja: "た + ゛ = ダ！ダッド！" }, options: ["da", "ta", "ba", "ga"], baseChar: "た" },
  { id: "hira_di", japanese: "ぢ", english: "di", pronunciation: "ぢ", type: "kana", kanaType: "hiragana", row: "ta", katakana: "ヂ", strokeCount: 4, mnemonic: { en: "ち + ゛ = DI (rare, sounds like JI)", ja: "ち + ゛ = ヂ（稀、じと同じ音）" }, options: ["di", "chi", "ji", "bi"], baseChar: "ち" },
  { id: "hira_du", japanese: "づ", english: "du", pronunciation: "づ", type: "kana", kanaType: "hiragana", row: "ta", katakana: "ヅ", strokeCount: 3, mnemonic: { en: "つ + ゛ = DU (rare, sounds like ZU)", ja: "つ + ゛ = ヅ（稀、ずと同じ音）" }, options: ["du", "tsu", "zu", "gu"], baseChar: "つ" },
  { id: "hira_de", japanese: "で", english: "de", pronunciation: "で", type: "kana", kanaType: "hiragana", row: "ta", katakana: "デ", strokeCount: 3, mnemonic: { en: "て + ゛ = DE! A desk!", ja: "て + ゛ = デ！デスク！" }, options: ["de", "te", "be", "ge"], baseChar: "て" },
  { id: "hira_do", japanese: "ど", english: "do", pronunciation: "ど", type: "kana", kanaType: "hiragana", row: "ta", katakana: "ド", strokeCount: 4, mnemonic: { en: "と + ゛ = DO! A door!", ja: "と + ゛ = ド！ドア！" }, options: ["do", "to", "bo", "go"], baseChar: "と" },

  // ば行 (BA-row)
  { id: "hira_ba", japanese: "ば", english: "ba", pronunciation: "ば", type: "kana", kanaType: "hiragana", row: "ha", katakana: "バ", strokeCount: 5, mnemonic: { en: "は + ゛ = BA! A ball bouncing", ja: "は + ゛ = バ！バウンドするボール" }, options: ["ba", "ha", "da", "pa"], baseChar: "は" },
  { id: "hira_bi", japanese: "び", english: "bi", pronunciation: "び", type: "kana", kanaType: "hiragana", row: "ha", katakana: "ビ", strokeCount: 3, mnemonic: { en: "ひ + ゛ = BI! A bee buzzing!", ja: "ひ + ゛ = ビ！ハチのブーン！" }, options: ["bi", "hi", "di", "pi"], baseChar: "ひ" },
  { id: "hira_bu", japanese: "ぶ", english: "bu", pronunciation: "ぶ", type: "kana", kanaType: "hiragana", row: "ha", katakana: "ブ", strokeCount: 6, mnemonic: { en: "ふ + ゛ = BU! A bull!", ja: "ふ + ゛ = ブ！ブル！" }, options: ["bu", "fu", "du", "pu"], baseChar: "ふ" },
  { id: "hira_be", japanese: "べ", english: "be", pronunciation: "べ", type: "kana", kanaType: "hiragana", row: "ha", katakana: "ベ", strokeCount: 3, mnemonic: { en: "へ + ゛ = BE! A bed to sleep in", ja: "へ + ゛ = ベ！ベッド！" }, options: ["be", "he", "de", "pe"], baseChar: "へ" },
  { id: "hira_bo", japanese: "ぼ", english: "bo", pronunciation: "ぼ", type: "kana", kanaType: "hiragana", row: "ha", katakana: "ボ", strokeCount: 6, mnemonic: { en: "ほ + ゛ = BO! A bowling ball!", ja: "ほ + ゛ = ボ！ボウリング！" }, options: ["bo", "ho", "do", "po"], baseChar: "ほ" },

  // ぱ行 (PA-row - Handakuten)
  { id: "hira_pa", japanese: "ぱ", english: "pa", pronunciation: "ぱ", type: "kana", kanaType: "hiragana", row: "ha", katakana: "パ", strokeCount: 5, mnemonic: { en: "は + ° = PA! Like a party!", ja: "は + ° = パ！パーティー！" }, options: ["pa", "ha", "ba", "da"], baseChar: "は" },
  { id: "hira_pi", japanese: "ぴ", english: "pi", pronunciation: "ぴ", type: "kana", kanaType: "hiragana", row: "ha", katakana: "ピ", strokeCount: 3, mnemonic: { en: "ひ + ° = PI! Like pizza pie!", ja: "ひ + ° = ピ！ピザパイ！" }, options: ["pi", "hi", "bi", "ki"], baseChar: "ひ" },
  { id: "hira_pu", japanese: "ぷ", english: "pu", pronunciation: "ぷ", type: "kana", kanaType: "hiragana", row: "ha", katakana: "プ", strokeCount: 6, mnemonic: { en: "ふ + ° = PU! Like a pudding!", ja: "ふ + ° = プ！プリン！" }, options: ["pu", "fu", "bu", "mu"], baseChar: "ふ" },
  { id: "hira_pe", japanese: "ぺ", english: "pe", pronunciation: "ぺ", type: "kana", kanaType: "hiragana", row: "ha", katakana: "ペ", strokeCount: 3, mnemonic: { en: "へ + ° = PE! Like a pen!", ja: "へ + ° = ペ！ペン！" }, options: ["pe", "he", "be", "te"], baseChar: "へ" },
  { id: "hira_po", japanese: "ぽ", english: "po", pronunciation: "ぽ", type: "kana", kanaType: "hiragana", row: "ha", katakana: "ポ", strokeCount: 6, mnemonic: { en: "ほ + ° = PO! A popping sound!", ja: "ほ + ° = ポ！ポンッ！" }, options: ["po", "ho", "bo", "mo"], baseChar: "ほ" },
];

// Katakana Dakuten & Handakuten - Same structure
export const katakana_dakuten = hiragana_dakuten.map(h => ({
  ...h,
  id: h.id.replace('hira_', 'kata_'),
  japanese: h.katakana,
  kanaType: 'katakana',
  hiragana: h.japanese,
}));
