import fs from 'fs';

const existing = JSON.parse(fs.readFileSync('/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/scratch/existing_eiken_1_vocab.json', 'utf8'));

const existingWords = new Set(existing.words.map(w => w.toLowerCase().trim()));
const existingIdioms = new Set(existing.idioms.map(i => i.toLowerCase().trim()));

const wordsCandidates = [
  // GRE Vocab Candidates
  "abscission", "anodize", "bilious", "casuistry", "demurrage",
  "effluvium", "excoriate", "fulminate", "harbinger", "imbroglio",
  "lachrymose", "nonpareil", "obloquy", "paroxysm", "recreant",
  "supercilious", "tergiversate", "uxorious", "vitiate", "welter",
  "zeitgeist", "distend", "soporific", "specious", "stolid",
  "chary", "apocryphal", "arcane", "assiduous", "cacophony",
  "calumny", "chicanery", "clandestine", "dearth", "didactic",
  "dilatory", "equanimity", "esoteric", "fastidious", "garrulous",
  "iconoclast", "imperturbable", "inimical", "intractable", "laconic",
  "loquacious", "malleable", "mercurial", "obdurate", "obsequious",
  "obviate", "onerous", "opprobrium", "ostentatious", "paucity",
  "pellucid", "perfidy", "phlegmatic", "platitude", "pragmatic",
  "precocious", "recondite", "reticent", "sedulous", "spurious",
  "surreptitious", "trenchant", "vacillate", "venerate", "veracity",
  "vilify", "vitriolic", "vituperate", "zealot"
];

const idiomsCandidates = [
  // Idiom/Phrasal Verb Candidates
  "bear out", "bring to bear on", "brush off", "cast aspersion on",
  "chalk up to", "claw back", "dawn on", "delve into",
  "keep at bay", "make light of", "nose out", "lay bare",
  "set forth", "bring round", "back down", "pass off as",
  "bear the brunt of", "play second fiddle", "throw down the gauntlet",
  "take up the cudgels", "curry favor with", "take the bull by the horns",
  "leave in the lurch", "skirt around", "stem the tide",
  "rife with", "conduce to", "fritter away", "make a clean breast of",
  "run the gauntlet", "gloss over", "hammer out", "harp on",
  "iron out", "rule out", "shrug off", "ward off",
  "weed out", "zero in on", "fall back on", "taper off",
  "tide over", "wear down", "wind down", "wipe out"
];

console.log("=== Checking Word Candidates ===");
const cleanWords = [];
for (const w of wordsCandidates) {
  const norm = w.toLowerCase().trim();
  if (existingWords.has(norm)) {
    console.log(`❌ [DUPLICATED] Word: ${w}`);
  } else {
    cleanWords.push(w);
  }
}

console.log("\n=== Checking Idiom Candidates ===");
const cleanIdioms = [];
for (const i of idiomsCandidates) {
  const norm = i.toLowerCase().trim();
  if (existingIdioms.has(norm)) {
    console.log(`❌ [DUPLICATED] Idiom: ${i}`);
  } else {
    cleanIdioms.push(i);
  }
}

console.log(`\nClean Words Available (${cleanWords.length}):`);
console.log(JSON.stringify(cleanWords, null, 2));

console.log(`\nClean Idioms Available (${cleanIdioms.length}):`);
console.log(JSON.stringify(cleanIdioms, null, 2));
