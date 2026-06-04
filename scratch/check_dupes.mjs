import fs from 'fs';

const existing = JSON.parse(fs.readFileSync('/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/scratch/existing_eiken_1_vocab.json', 'utf8'));

const candidateWords = [
  "abscond", "adumbrate", "abstruse", "anodyne", "antipathy",
  "apocryphal", "apotheosis", "approbation", "artless", "attenuate",
  "axiomatic", "bombastic", "burnish", "chary", "conundrum",
  "craven", "delineate", "demur", "derision", "desultory",
  "diatribe", "dilettante", "dirge", "disabuse", "dissemble",
  "ebullient", "eclectic", "efficacy", "effrontery", "elegy",
  "elicit", "equanimity", "erudite", "exigent", "extemporaneous",
  "facetious", "foment", "frugality", "gainsay", "goad",
  "grandiloquent", "hyperbole", "idolatry", "immutable", "impassive",
  "impermeable", "imperturbable", "impervious", "implode", "incongruous",
  "inconsequential", "indeterminate", "indigence", "indolent", "inert",
  "ingenuous", "insipid", "insularity", "intractable", "inure",
  "irascible", "irresolute", "lassitude"
];

console.log("=== Word Duplication Check ===");
const wordDupes = candidateWords.filter(w => existing.words.includes(w.toLowerCase()));
console.log(`Word Dupes found: ${wordDupes.length}`);
const okWords = candidateWords.filter(w => !existing.words.includes(w.toLowerCase()));
console.log(`OK Words count: ${okWords.length}`);
console.log(`OK Words:`, okWords);
