// Combo characters (拗音 Yōon) - きゃ, しゃ, etc.

const combos = [
  // KY-
  { base: "ki", combo: "ya", hira: "きゃ", kata: "キャ", rom: "kya" },
  { base: "ki", combo: "yu", hira: "きゅ", kata: "キュ", rom: "kyu" },
  { base: "ki", combo: "yo", hira: "きょ", kata: "キョ", rom: "kyo" },
  // SH-
  { base: "shi", combo: "ya", hira: "しゃ", kata: "シャ", rom: "sha" },
  { base: "shi", combo: "yu", hira: "しゅ", kata: "シュ", rom: "shu" },
  { base: "shi", combo: "yo", hira: "しょ", kata: "ショ", rom: "sho" },
  // CH-
  { base: "chi", combo: "ya", hira: "ちゃ", kata: "チャ", rom: "cha" },
  { base: "chi", combo: "yu", hira: "ちゅ", kata: "チュ", rom: "chu" },
  { base: "chi", combo: "yo", hira: "ちょ", kata: "チョ", rom: "cho" },
  // NY-
  { base: "ni", combo: "ya", hira: "にゃ", kata: "ニャ", rom: "nya" },
  { base: "ni", combo: "yu", hira: "にゅ", kata: "ニュ", rom: "nyu" },
  { base: "ni", combo: "yo", hira: "にょ", kata: "ニョ", rom: "nyo" },
  // HY-
  { base: "hi", combo: "ya", hira: "ひゃ", kata: "ヒャ", rom: "hya" },
  { base: "hi", combo: "yu", hira: "ひゅ", kata: "ヒュ", rom: "hyu" },
  { base: "hi", combo: "yo", hira: "ひょ", kata: "ヒョ", rom: "hyo" },
  // MY-
  { base: "mi", combo: "ya", hira: "みゃ", kata: "ミャ", rom: "mya" },
  { base: "mi", combo: "yu", hira: "みゅ", kata: "ミュ", rom: "myu" },
  { base: "mi", combo: "yo", hira: "みょ", kata: "ミョ", rom: "myo" },
  // RY-
  { base: "ri", combo: "ya", hira: "りゃ", kata: "リャ", rom: "rya" },
  { base: "ri", combo: "yu", hira: "りゅ", kata: "リュ", rom: "ryu" },
  { base: "ri", combo: "yo", hira: "りょ", kata: "リョ", rom: "ryo" },
  // GY-
  { base: "gi", combo: "ya", hira: "ぎゃ", kata: "ギャ", rom: "gya" },
  { base: "gi", combo: "yu", hira: "ぎゅ", kata: "ギュ", rom: "gyu" },
  { base: "gi", combo: "yo", hira: "ぎょ", kata: "ギョ", rom: "gyo" },
  // JY-
  { base: "ji", combo: "ya", hira: "じゃ", kata: "ジャ", rom: "ja" },
  { base: "ji", combo: "yu", hira: "じゅ", kata: "ジュ", rom: "ju" },
  { base: "ji", combo: "yo", hira: "じょ", kata: "ジョ", rom: "jo" },
  // BY-
  { base: "bi", combo: "ya", hira: "びゃ", kata: "ビャ", rom: "bya" },
  { base: "bi", combo: "yu", hira: "びゅ", kata: "ビュ", rom: "byu" },
  { base: "bi", combo: "yo", hira: "びょ", kata: "ビョ", rom: "byo" },
  // PY-
  { base: "pi", combo: "ya", hira: "ぴゃ", kata: "ピャ", rom: "pya" },
  { base: "pi", combo: "yu", hira: "ぴゅ", kata: "ピュ", rom: "pyu" },
  { base: "pi", combo: "yo", hira: "ぴょ", kata: "ピョ", rom: "pyo" },
];

const allRomaji = combos.map(c => c.rom);

function generateOptions(correct) {
  const others = allRomaji.filter(r => r !== correct);
  const shuffled = others.sort(() => Math.random() - 0.5).slice(0, 3);
  return [correct, ...shuffled].sort(() => Math.random() - 0.5);
}

export const hiragana_combo = combos.map(c => ({
  id: `hira_${c.rom}`,
  japanese: c.hira,
  english: c.rom,
  pronunciation: c.hira,
  type: "kana",
  kanaType: "hiragana",
  row: "combo",
  katakana: c.kata,
  mnemonic: { en: `${c.base} + small ${c.combo} = ${c.rom}`, ja: `${c.base}行 + 小さい${c.combo} = ${c.rom}` },
  options: [c.rom, ...allRomaji.filter(r => r !== c.rom).sort(() => 0.5 - Math.random()).slice(0, 3)],
}));

export const katakana_combo = combos.map(c => ({
  id: `kata_${c.rom}`,
  japanese: c.kata,
  english: c.rom,
  pronunciation: c.kata,
  type: "kana",
  kanaType: "katakana",
  row: "combo",
  hiragana: c.hira,
  mnemonic: { en: `${c.base} + small ${c.combo} = ${c.rom}`, ja: `${c.base}行 + 小さい${c.combo} = ${c.rom}` },
  options: [c.rom, ...allRomaji.filter(r => r !== c.rom).sort(() => 0.5 - Math.random()).slice(0, 3)],
}));
