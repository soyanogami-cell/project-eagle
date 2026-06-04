import fs from 'fs';

const existing = JSON.parse(fs.readFileSync('/Users/soyanogamimackbookairm5/Desktop/project-eagle (メイン)/scratch/existing_eiken_1_vocab.json', 'utf8'));

const existingWords = new Set(existing.words.map(w => w.toLowerCase().trim()));
const existingIdioms = new Set(existing.idioms.map(i => i.toLowerCase().trim()));

const wordsCandidates = [
  "adulation", "aggrandize", "astringent", "avuncular", "badinage",
  "bedizen", "bombast", "carping", "circuitous", "coalesce",
  "coda", "commensurate", "compendium", "complaisant", "condign",
  "contrite", "credulous", "culpable", "decorous", "denigrate",
  "diffident", "discomfit", "discrepancy", "disingenuous", "disinterested",
  "divest", "effusive", "emollient", "endemic", "engender",
  "equable", "erratic", "eulogy", "euphemism", "expatiate",
  "expiate", "explicate", "expository", "extirpate", "extrapolate",
  "facilitate", "fallacious", "fallow", "fatuous", "felicitous",
  "fervid", "filibuster", "fledgling", "flout", "fractious",
  "gongoozler", "grovelling", "guile", "halcyon", "hedonism",
  "heretical", "hermit", "ignominious", "impecunious", "implicit",
  "importune", "imprecate", "impregnable", "impromptu", "impudent",
  "inadvertent", "inane", "incipient", "inconsequential", "incontinent",
  "incredulous", "inculcate", "indefatigable", "indolent", "indubitable",
  "inexorable", "inscrutable", "interdict", "inveigh", "inveigle",
  "invidious", "itinerant", "jaundiced", "jocular", "jocund",
  "judicious", "lethargic", "libertine", "lionize", "luminous",
  "macabre", "malingerer", "martinet", "meretricious", "meticulous",
  "militate", "mirth", "miscreant", "monolithic", "morose",
  "munificent", "myopic", "neophyte", "nettle", "obeisance",
  "obliterate", "obtrude", "occlude", "opaque", "palatial",
  "palliate", "peccadillo", "pedantic", "penchant", "peremptory",
  "perigee", "permeable", "peroration", "pertinacious", "petulant",
  "philistine", "pinnacle", "piquant", "pique", "placid",
  "plasticity", "plaudit", "plethora", "polemical", "prate",
  "precarious", "precept", "precursor", "predeliction", "preeminent",
  "preempt", "preen", "prefatory", "premonition", "preponderance",
  "presage", "prescience", "preternatural", "prevaricate", "pristine",
  "probity", "prodigal", "prodigious", "prognosticate", "prolix",
  "propinquity", "propitiate", "prosaic", "proscribe", "prowess",
  "prude", "prurient", "pulchritude", "pundit", "putrid",
  "pyromania", "quack", "quail", "qualm", "quell",
  "quibble", "quietus", "quintessence", "quiver", "quotidian",
  "rabid", "raconteur", "ramification", "rancor", "rapacious",
  "rapprochement", "rarefy", "ratiocination", "recant", "reciprocal",
  "recrimination", "rectitude", "redolent", "refulgent", "refutation",
  "reiterate", "remiss", "remonstrate", "rendezvous", "rendition",
  "renounce", "reparable", "repartee", "repress", "reprehensible",
  "repugnant", "requite", "rescind", "resolute", "resplendent",
  "restitution", "restive", "resurgent", "retinue", "retort",
  "retribtion", "retrograde", "retrospective", "revelry", "reverie",
  "revile", "rhapsodize", "rhetoric", "ribald", "rift",
  "rigor", "risible", "roster", "rotund", "rubric",
  "rudimentary", "rue", "ruffian", "ruminate", "sabotage",
  "saccharine", "sacrilegious", "sacrosanct", "sanctimonious", "sanguine",
  "sapient", "sarcasm", "sardonic", "sartorial", "satiate",
  "scathing", "schism", "scintilla", "scintillate", "scion",
  "scourge", "scrupulous", "sectarian", "sedentary", "sedition",
  "seemly", "seminal", "sentinel", "sepulcher", "sequester",
  "seraphic", "serendipity", "serpentine", "servile", "shibboleth",
  "sidereal", "sinecure", "sinuous", "skepticism", "skirmish",
  "sluggard", "smattering", "sobriety", "sojourn", "solecism",
  "solemnity", "solicitous", "soliloquy", "solvent", "somnambulist",
  "somnolent", "sonorous", "sophist", "sophistication", "spartan",
  "spasmodic", "spendthrift", "splenetic", "squalid", "squander",
  "staid", "stalwart", "stentorian", "stipulate", "stoic",
  "stratagem", "stricture", "strident", "stringent", "subjugate",
  "submissive", "suborn", "subpoena", "substantive", "succinct",
  "succour", "suffuse", "sullied", "sultry", "summation",
  "sumptuous", "sunder", "superannuated", "supererogatory", "supervene",
  "supine", "supplant", "supple", "supplicate", "surly",
  "surmise", "surmount", "surrogate", "surveillance", "sybarite",
  "symbiosis", "synoptic", "synthesis", "tactile", "tainted",
  "talisman", "tautology", "temperance", "temporize", "tendentious",
  "tenet", "tepid", "termagant", "terrestrial", "tessellated",
  "thrall", "thrift", "thwart", "timorous", "titular",
  "tome", "torpid", "totemic", "traduce", "transcend",
  "travail", "travesty", "trepidation", "tribulation", "trite",
  "truism", "truncate", "tumid", "turbulence", "turpitude",
  "tyro", "umbrage", "unctuous", "undulate", "unearth",
  "untoward", "upbraid", "usury", "vacuous", "vagary",
  "valedictory", "valorous", "vehement", "venal",
  "verdant", "verisimilitude", "veritable", "vex",
  "vicissitude", "victuals", "virago", "virulent", "visage",
  "vivacious", "volition", "vouchsafe", "waft",
  "waggish", "wan", "wanton", "wend", "wether",
  "wheedle", "whelp", "whet", "wiliness", "wily",
  "wizened", "wonted", "wrest", "writhe", "wry",
  "yarn", "yaw", "yeoman", "yoke", "zany",
  "zephyr"
];

const idiomsCandidates = [
  // Idiom/Phrasal Verb Candidates
  "back down", "bear out", "bear the brunt of", "bring round",
  "bring to bear on", "brush off", "cast aspersion on", "chalk up to",
  "claw back", "dawn on", "delve into", "keep at bay",
  "lay bare", "leave in the lurch", "make light of", "nose out",
  "play second fiddle", "rife with", "set forth", "skirt around",
  "stem the tide", "take the bull by the horns", "take up the cudgels", "throw down the gauntlet",
  "bite the bullet", "burn the midnight oil", "call it a day", "cut corners",
  "get out of hand", "hit the nail on the head", "let the cat out of the bag", "miss the boat",
  "on the ball", "pull someone's leg", "spill the beans", "take with a grain of salt",
  "through thick and thin", "under the weather", "up in the air", "face the music",
  "bark up the wrong tree", "beat around the bush", "cry over spilled milk", "hit the sack",
  "keep one's chin up", "let sleeping dogs lie", "once in a blue moon", "piece of cake",
  "run out of steam", "see eye to eye", "skate on thin ice", "steal someone's thunder",
  "take the plunge", "walk on eggshells", "wash one's hands of", "cross that bridge when we come to it",
  "cry wolf", "curiosity killed the cat", "dont count your chickens", "every cloud has a silver lining",
  "haste makes waste", "its always darkest before the dawn", "make a mountain out of a molehill",
  "burn bridges", "cast pearls before swine", "dog-eat-dog", "feather one's nest",
  "gird up one's loins", "have a bone to pick", "in the blink of an eye", "kill two birds with one stone",
  "make both ends meet", "sour grapes", "take forty winks", "the last straw",
  "throw in the towel", "turn over a new leaf", "under a cloud", "wear one's heart on one's sleeve",
  "worth one's salt", "skirt the borders of", "conduce to", "fritter away",
  "run the gauntlet",
  // More Idioms
  "die down", "draw up", "drop out", "go under", "hold back",
  "keep up with", "look down on", "make up for", "pass away", "pass out",
  "put off", "put up with", "run out of", "set off", "stand out",
  "take after", "take over", "turn down", "wind up", "yield to",
  "live up to", "get wind of", "keep in check", "take in one's stride", "leave much to be desired",
  "fall prey to", "gain the upper hand", "play havoc with", "make head or tail of"
];

console.log("=== Checking Word Candidates ===");
const cleanWords = [];
for (const w of wordsCandidates) {
  const norm = w.toLowerCase().trim();
  if (existingWords.has(norm)) {
    // console.log(`❌ [DUPLICATED] Word: ${w}`);
  } else {
    cleanWords.push(w);
  }
}

console.log("\n=== Checking Idiom Candidates ===");
const cleanIdioms = [];
for (const i of idiomsCandidates) {
  const norm = i.toLowerCase().trim();
  if (existingIdioms.has(norm)) {
    // console.log(`❌ [DUPLICATED] Idiom: ${i}`);
  } else {
    cleanIdioms.push(i);
  }
}

console.log(`\nClean Words Available (${cleanWords.length}):`);
console.log(JSON.stringify(cleanWords.slice(0, 85), null, 2));

console.log(`\nClean Idioms Available (${cleanIdioms.length}):`);
console.log(JSON.stringify(cleanIdioms.slice(0, 85), null, 2));
