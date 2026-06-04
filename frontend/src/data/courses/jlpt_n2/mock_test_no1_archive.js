import { 
    n2_greetings, n2_nouns, n2_verbs, n2_adjectives_others, n2_particles, n2_kanji, n2_conjugations, n2_syntax, 
    n2_reading, n2_master_final, n2_context_vocab, n2_grammar_distinction, n2_listening 
} from '../../questions_jlpt_n2.js';
import { n2_kanji_vol1 } from '../../questions_n2_kanji_vol1.js';
import { n2_reading_short } from '../../questions_n2_reading_short.js';
import { n2_reading_mid } from '../../questions_n2_reading_mid.js';
import { n2_reading_long } from '../../questions_n2_reading_long.js';
import { n2_reading_info } from '../../questions_n2_reading_info.js';
import { n2_context_vocab_v2 } from '../../questions_n2_context_vocab_v2.js';
import { n2_grammar_distinction_v2 } from '../../questions_n2_grammar_distinction_v2.js';
import { n2_idioms } from '../../questions_n2_idioms.js';
import { n2_kanji_traps } from '../../questions_n2_kanji_traps.js';
import { n2_adverbs } from '../../questions_n2_adverbs.js';

// Helper to reliably slice questions for the mock test
const getQuestions = (pool, count, examSection, typeOverride) => {
    return pool.slice(0, count).map(q => ({
        ...q,
        isMock: true,
        examSection,
        type: typeOverride || q.type
    }));
};

// --- Language Knowledge (Vocabulary / Kanji) - 32 questions ---
// 1. Kanji Reading (5)
const mock_n2_kanji_reading = getQuestions(n2_kanji_vol1, 5, 'VOCABULARY', 'kanji_reading').map(q => ({ ...q, mode: 'EN_TO_JP', options: q.reading_options }));

// 2. Kanji Orthography/Meaning (5)
const mock_n2_kanji_meaning = getQuestions(n2_kanji_traps, 5, 'VOCABULARY', 'kanji').map(q => ({ ...q, mode: 'JP_TO_EN' }));

// 3. Word Formation / Idioms (5)
const mock_n2_idioms = getQuestions(n2_idioms, 5, 'VOCABULARY');

// 4. Context Vocab (7)
const mock_n2_context = getQuestions(n2_context_vocab_v2, 7, 'VOCABULARY');

// 5. Paraphrasing (Synonyms) (5) - using adverbs/adjectives
const mock_n2_paraphrase = getQuestions(n2_adverbs, 5, 'VOCABULARY');

// 6. Usage (5) - using nouns/verbs
const mock_n2_usage = getQuestions(n2_nouns, 5, 'VOCABULARY');


// --- Grammar (22 questions) ---
// 7. Grammar form (12)
const mock_n2_grammar_form = getQuestions(n2_grammar_distinction_v2, 12, 'GRAMMAR');

// 8. Sentence Assembly (5)
const mock_n2_syntax = getQuestions(n2_syntax, 5, 'GRAMMAR');

// 9. Text Grammar (5) - using conjugations for now
const mock_n2_text_grammar = getQuestions(n2_conjugations, 5, 'GRAMMAR');


// --- Reading (21 questions) ---
// 10. Short Reading (5)
const mock_n2_reading_short = getQuestions(n2_reading_short, 5, 'READING');

// 11. Mid Reading (9)
const mock_n2_reading_mid = getQuestions(n2_reading_mid, 9, 'READING');

// 12. Long Reading (4)
const mock_n2_reading_long = getQuestions(n2_reading_long, 4, 'READING');

// 13. Info Retrieval (3)
const mock_n2_reading_info = getQuestions(n2_reading_info, 3, 'READING');


// --- Listening (30 questions) ---
const mock_n2_listening = getQuestions(n2_listening, 30, 'LISTENING');


export const n2_mock_no1_pool = [
    // Vocabulary (32)
    ...mock_n2_kanji_reading,
    ...mock_n2_kanji_meaning,
    ...mock_n2_idioms,
    ...mock_n2_context,
    ...mock_n2_paraphrase,
    ...mock_n2_usage,
    
    // Grammar (22)
    ...mock_n2_grammar_form,
    ...mock_n2_syntax,
    ...mock_n2_text_grammar,
    
    // Reading (21)
    ...mock_n2_reading_short,
    ...mock_n2_reading_mid,
    ...mock_n2_reading_long,
    ...mock_n2_reading_info,
    
    // Listening (30)
    ...mock_n2_listening
];
