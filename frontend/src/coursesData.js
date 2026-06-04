import React from 'react';
// Kana Course Data
import { hiragana_basic } from './data/courses/kana/hiragana_basic';
import { katakana_basic } from './data/courses/kana/katakana_basic';
import { hiragana_dakuten, katakana_dakuten } from './data/courses/kana/dakuten';
import { hiragana_combo, katakana_combo } from './data/courses/kana/combo';
import { katakana_words } from './data/courses/kana/katakana_words';

// Data
import { questionsGrade1 } from './data/questions_grade1';
import { questionsGrade2 } from './data/questions_grade2';
import { questionsJLPT5 as jlpt5_base } from './data/questions_jlpt_n5';
import { n5_nouns } from './data/questions_n5_nouns';
import { n5_verbs } from './data/questions_n5_verbs';
import { n5_adjectives_others } from './data/questions_n5_adjectives_others';
import { n5_particles } from './data/questions_n5_particles';
import { n5_master_final } from './data/questions_n5_master_final';
import { n5_reading } from './data/questions_n5_reading';
import { ads_cpm } from './ads_cpm';
import { n5_conjugations } from './data/questions_n5_conjugations';
import { n5_greetings } from './data/questions_n5_greetings';
import { n5_kanji } from './data/questions_n5_kanji';
import { n5_counters } from './data/questions_n5_counters';
import { n5_syntax } from './data/questions_n5_syntax';
import n5_listening_data from './data/n5_listening.json';
import n5_quick_reply_data from './data/n5_quick_reply.json';
import { n5_listening_pics } from './data/questions_n5_listening_pics';
import n5_listening_point from './data/n5_listening_point.json';
import { questionsN5Speaking } from './data/questions_n5_speaking';

// Data - JLPT N4
import { n4_greetings } from './data/questions_n4_greetings';
import { n4_nouns } from './data/questions_n4_nouns';
import { n4_verbs } from './data/questions_n4_verbs';
import { n4_adjectives_others } from './data/questions_n4_adjectives_others';
import { n4_particles } from './data/questions_n4_particles';
import { n4_kanji } from './data/questions_n4_kanji';
import { n4_conjugations } from './data/questions_n4_conjugations';
import { n4_syntax } from './data/questions_n4_syntax';
import { n4_reading } from './data/questions_n4_reading';
import { n4_listening } from './data/questions_n4_listening';
import { n4_master_final } from './data/questions_n4_master_final';
import { n4_honorifics } from './data/questions_n4_honorifics';

// Data - JLPT N3
import { n3_contextual_nouns } from './data/questions_n3_contextual_nouns';
import { n3_grammar_v1 } from './data/questions_n3_grammar_v1';
import { n3_grammar_v1_followup } from './data/questions_n3_grammar_v1_followup';
import { n3_grammar_v2 } from './data/questions_n3_grammar_v2';
import { n3_grammar_v2_followup } from './data/questions_n3_grammar_v2_followup';
import { n3_business_honorifics, n3_business_honorifics_followup } from './data/questions_n3_business_honorifics';
import { n3_listening_task, n3_listening_point, n3_listening_summary, n3_listening_expression, n3_listening_quick } from './data/questions_n3_listening';
import { kanjiCourses, kanjiMasterPool } from './data/questions_n3_kanji_pool';
import { generateDynamicQuizSession } from './utils/quizLogic';
import { n3_syntax } from './data/questions_n3_syntax';
import { n3_s_1 } from './data/questions_n3_syntax_1';
import { n3_s_2 } from './data/questions_n3_syntax_2';
import { n3_reading_short } from './data/questions_n3_reading_short';
import { n3_reading_mid } from './data/questions_n3_reading_mid';
import { n3_reading_long } from './data/questions_n3_reading_long';
import { n3_reading_info } from './data/questions_n3_reading_info';
import { n3_master_final } from './data/questions_n3_master_final';
import { n3_mock_no1_pool } from './data/courses/jlpt_n3/mock_test_no1.js';
import { n5_mock_no1_pool } from './data/courses/jlpt_n5/mock_test_no1.js';
import { n5_mock_no2_pool } from './data/courses/jlpt_n5/mock_test_no2.js';
import { n5_mock_no3_pool } from './data/courses/jlpt_n5/mock_test_no3.js';
import { n4_mock_no1_pool } from './data/courses/jlpt_n4/mock_test_no1.js';
import { n4_mock_no2_pool } from './data/courses/jlpt_n4/mock_test_no2.js';
import { n4_mock_no3_pool } from './data/courses/jlpt_n4/mock_test_no3.js';
import { n2_mock_no1_pool } from './data/courses/jlpt_n2/mock_test_no1.js';
import { n2_mock_no2_pool } from './data/courses/jlpt_n2/mock_test_no2.js';
import { n2_mock_no3_pool } from './data/courses/jlpt_n2/mock_test_no3.js';
import { n2_mock_no4_pool } from './data/courses/jlpt_n2/mock_test_no4.js';
import { n1_mock_no1_pool } from './data/courses/jlpt_n1/mock_test_no1.js';
import { n1_mock_no2_pool } from './data/courses/jlpt_n1/mock_test_no2.js';
import { n1_mock_no3_pool } from './data/courses/jlpt_n1/mock_test_no3.js';


// Data - JLPT N2
import { n2_greetings, n2_nouns, n2_verbs, n2_adjectives_others, n2_particles, n2_kanji, n2_conjugations, n2_syntax, n2_reading, n2_master_final, n2_context_vocab, n2_grammar_distinction, n2_listening } from './data/questions_jlpt_n2';
import { n2_kanji_vol1 } from './data/questions_n2_kanji_vol1';
import { n2_kanji_vol2 } from './data/questions_n2_kanji_vol2';
import { n2_kanji_vol3 } from './data/questions_n2_kanji_vol3';
import { n2_kanji_vol4 } from './data/questions_n2_kanji_vol4';
import { n2_reading_short } from './data/questions_n2_reading_short';
import { n2_reading_mid } from './data/questions_n2_reading_mid';
import { n2_reading_long } from './data/questions_n2_reading_long';
import { n2_reading_info } from './data/questions_n2_reading_info';
import { n2_context_vocab_v2 } from './data/questions_n2_context_vocab_v2';
import { n2_grammar_distinction_v2 } from './data/questions_n2_grammar_distinction_v2';
import { n2_idioms } from './data/questions_n2_idioms';
import { n2_business } from './data/questions_n2_business';
import { n2_kanji_traps } from './data/questions_n2_kanji_traps';
import { n2_adverbs } from './data/questions_n2_adverbs';

// Data - JLPT N1
import { n1_greetings, n1_nouns, n1_verbs, n1_adjectives_others, n1_particles, n1_kanji, n1_conjugations, n1_syntax, n1_reading, n1_context_vocab, n1_grammar_distinction, n1_listening, n1_master_final } from './data/questions_jlpt_n1';
import { n1_kanji_vol1 } from './data/questions_n1_kanji_vol1';
import { n1_kanji_vol2 } from './data/questions_n1_kanji_vol2';
import { n1_kanji_vol3 } from './data/questions_n1_kanji_vol3';
import { n1_kanji_vol4 } from './data/questions_n1_kanji_vol4';
import { n1_kanji_vol5 } from './data/questions_n1_kanji_vol5';
import { n1_kanji_vol6 } from './data/questions_n1_kanji_vol6';
import { n1_kanji_vol7 } from './data/questions_n1_kanji_vol7';
import { n1_kanji_vol8 } from './data/questions_n1_kanji_vol8';
import { n1_kanji_vol9 } from './data/questions_n1_kanji_vol9';
import { n1_kanji_vol10 } from './data/questions_n1_kanji_vol10';
import { n1_context_nouns } from './data/questions_n1_context_nouns';
import { n1_context_verbs } from './data/questions_n1_context_verbs';
import { n1_context_adj } from './data/questions_n1_context_adj';
import { n1_particles_v2 } from './data/questions_n1_particles_v2';
import { n1_context_vocab_v2 } from './data/questions_n1_context_vocab_v2';
import { n1_grammar_dist_v2 } from './data/questions_n1_grammar_dist_v2';
import { n1_conjugations_v2 } from './data/questions_n1_conjugations_v2';
import { n1_syntax_v2 } from './data/questions_n1_syntax_v2';
import { n1_greetings_v2 } from './data/questions_n1_greetings_v2';
import { n1_reading_v2 } from './data/questions_n1_reading_v2';
import { n1_yojijukugo } from './data/questions_n1_yojijukugo';

import { n5_graded_reader, n4_graded_reader, n3_graded_reader, n2_graded_reader, n1_graded_reader } from './data/questions_graded_readers';

// Data - Positive Japanese
import { pos_jp_affirmations, pos_jp_sos, pos_jp_boundaries, pos_jp_relaxed, pos_jp_breathing, pos_jp_gratitude, pos_jp_encourage, pos_jp_workplace } from './data/questions_positive_japanese';

// Data - English Conversation
import { eng_lv1_u1, eng_lv1_u2, eng_lv2_u1, eng_lv2_u2, eng_lv2_u3, english_all } from './data/questions_english_conversation';

// Data - Eiken
import { eiken5_mock1_vocab } from './data/courses/eiken_5/mock1_vocab';
import { eiken5_mock1_conversation } from './data/courses/eiken_5/mock1_conversation';
import { eiken5_mock1_syntax } from './data/courses/eiken_5/mock1_syntax';
import { eiken5_mock1_listening } from './data/courses/eiken_5/mock1_listening';
import { eiken5_all_vocab_questions } from './data/courses/eiken_5/vocab_units';
import { eiken4_all_vocab_questions } from './data/courses/eiken_4/vocab_units';
import { eiken4_mock1_conversation } from './data/courses/eiken_4/mock1_conversation';
import { eiken4_mock1_syntax } from './data/courses/eiken_4/mock1_syntax';
import { eiken4_mock1_listening } from './data/courses/eiken_4/mock1_listening';
import { eiken3_all_vocab_questions } from './data/courses/eiken_3/vocab_units';
import { eiken3_mock1_grammar } from './data/courses/eiken_3/mock1_grammar_reading';
import { eiken3_mock1_reading } from './data/courses/eiken_3/mock1_reading';
import { eiken3_mock1_listening } from './data/courses/eiken_3/mock1_listening';
import { eiken_pre2_vocab_questions, eiken_pre2_fill_in_blank_questions, eiken_pre2_all_questions } from './data/courses/eiken_pre2/vocab_units';
import { eikenpre2_mock1_vocab } from './data/courses/eiken_pre2/mock1_vocab';
import { eikenpre2_mock1_listening } from './data/courses/eiken_pre2/mock1_listening';
import { eiken_2_vocab_questions, eiken_2_fill_in_blank_questions, eiken_2_all_questions } from './data/courses/eiken_2/vocab_units';
import { eiken2_mock1_vocab } from './data/courses/eiken_2/mock1_vocab';
import { eiken2_mock1_grammar_reading } from './data/courses/eiken_2/mock1_grammar_reading';
import { eiken2_mock1_listening } from './data/courses/eiken_2/mock1_listening';
import { eiken_pre1_vocab_questions, eiken_pre1_fill_in_blank_questions, eiken_pre1_all_questions } from './data/courses/eiken_pre1/vocab_units';
import { eikenpre1_mock1_vocab } from './data/courses/eiken_pre1/mock1_vocab';
import { eikenpre1_mock1_grammar_reading } from './data/courses/eiken_pre1/mock1_grammar_reading';
import { eikenpre1_mock1_listening } from './data/courses/eiken_pre1/mock1_listening';
import { eiken_1_vocab_questions, eiken_1_fill_in_blank_questions, eiken_1_all_questions } from './data/courses/eiken_1/vocab_units';
import { eiken1_mock1_vocab } from './data/courses/eiken_1/mock1_vocab';
import { eiken1_mock1_grammar_reading } from './data/courses/eiken_1/mock1_grammar_reading';
import { eiken1_mock1_listening } from './data/courses/eiken_1/mock1_listening';

const n5_listening = [
    ...n5_listening_data.map(q => ({ ...q, type: 'listening' })),
    ...n5_quick_reply_data.map(q => ({ ...q, type: 'listening' }))
];

const n5_all = [
    ...jlpt5_base, ...n5_nouns, ...n5_verbs, ...n5_adjectives_others,
    ...n5_particles, ...n5_master_final, ...n5_reading, ...n5_graded_reader, ...n5_conjugations,
    ...n5_greetings, ...n5_kanji, ...n5_counters, ...n5_syntax, ...n5_listening, ...ads_cpm.map(a => ({ ...a, type: 'ad' }))
];

const n4_all = [
    ...n4_greetings, ...n4_nouns, ...n4_verbs, ...n4_adjectives_others,
    ...n4_particles, ...n4_kanji, ...n4_conjugations, ...n4_syntax, ...n4_honorifics,
    ...n4_reading, ...n4_graded_reader, ...n4_listening, ...n4_master_final, ...ads_cpm.map(a => ({ ...a, type: 'ad' }))
];

const n3_all = [
    ...n3_contextual_nouns, ...kanjiMasterPool, ...n3_grammar_v1, ...n3_grammar_v1_followup, ...n3_grammar_v2, ...n3_grammar_v2_followup,
    ...n3_business_honorifics, ...n3_business_honorifics_followup, ...n3_syntax, ...n3_reading_short, ...n3_reading_mid, ...n3_reading_long, ...n3_reading_info, ...n3_graded_reader, ...n3_listening_task, ...n3_listening_point, ...n3_listening_summary, ...n3_listening_expression, ...n3_listening_quick,
    ...n3_master_final, ...ads_cpm.map(a => ({ ...a, type: 'ad' }))
];

const n2_all = [
    ...n2_greetings, ...n2_nouns, ...n2_verbs, ...n2_adjectives_others,
    ...n2_particles, ...n2_kanji, ...n2_conjugations, ...n2_syntax,
    ...n2_reading, ...n2_graded_reader, ...n2_master_final, ...n2_kanji_vol1.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })), ...n2_kanji_vol1.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })),
    ...n2_kanji_vol2.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })), ...n2_kanji_vol2.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })),
    ...n2_kanji_vol3.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })), ...n2_kanji_vol3.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })),
    ...n2_kanji_vol4.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })), ...n2_kanji_vol4.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })),
    ...n2_reading_short, ...n2_reading_mid, ...n2_reading_long, ...n2_reading_info,
    ...n2_context_vocab_v2, ...n2_grammar_distinction_v2, ...n2_listening, ...n2_idioms,
    ...n2_business, ...n2_kanji_traps, ...n2_adverbs,
    ...ads_cpm.map(a => ({ ...a, type: 'ad' }))
];

const n1_all = [
    ...n1_greetings, ...n1_greetings_v2, ...n1_nouns, ...n1_context_nouns, ...n1_verbs, ...n1_context_verbs, ...n1_adjectives_others, ...n1_context_adj,
    ...n1_particles, ...n1_particles_v2, ...n1_kanji, ...n1_conjugations, ...n1_conjugations_v2, ...n1_syntax, ...n1_syntax_v2,
    ...n1_reading, ...n1_reading_v2, ...n1_graded_reader, ...n1_context_vocab, ...n1_context_vocab_v2, ...n1_yojijukugo, ...n1_grammar_distinction, ...n1_grammar_dist_v2, ...n1_listening,
    ...n1_kanji_vol1.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })), ...n1_kanji_vol1.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })),
    ...n1_kanji_vol2.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })), ...n1_kanji_vol2.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })),
    ...n1_kanji_vol3.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })), ...n1_kanji_vol3.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })),
    ...n1_kanji_vol4.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })), ...n1_kanji_vol4.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })),
    ...n1_kanji_vol5.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })), ...n1_kanji_vol5.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })),
    ...n1_kanji_vol6.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })), ...n1_kanji_vol6.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })),
    ...n1_kanji_vol7.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })), ...n1_kanji_vol7.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })),
    ...n1_kanji_vol8.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })), ...n1_kanji_vol8.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })),
    ...n1_kanji_vol9.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })), ...n1_kanji_vol9.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })),
    ...n1_kanji_vol10.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })), ...n1_kanji_vol10.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })),
    ...ads_cpm.map(a => ({ ...a, type: 'ad' }))
];
const n1_master_final_pool = n1_all.filter(q => q.type !== 'ad');

const n5_mock = n5_all.filter(q => q.type !== 'ad').map(q => ({ ...q, timeLimit: q.timeLimit || 30 }));
const n4_mock = n4_all.filter(q => q.type !== 'ad').map(q => ({ ...q, timeLimit: q.timeLimit || 30 }));
const n3_mock = n3_all.filter(q => q.type !== 'ad').map(q => ({ ...q, timeLimit: q.timeLimit || 30 }));
const n2_mock = n2_all.filter(q => q.type !== 'ad').map(q => ({ ...q, timeLimit: q.timeLimit || 30 }));

const demoCPMGoldenData = [
    { id: 'cpm_1', type: 'demo_cpm', japanese: "私は毎朝スターバックスのコーヒーを飲みます", english: "I drink Starbucks coffee every morning" },
    { id: 'cpm_2', type: 'demo_cpm', japanese: "私は新しいiPadを買いたいです", english: "I want to buy a new iPad" },
    { id: 'cpm_3', type: 'demo_cpm', japanese: "今夜はUber Eatsで夕食を注文しましょう", english: "Let's order dinner from Uber Eats tonight" },
    { id: 'cpm_4', type: 'demo_cpm', japanese: "私は毎日仕事でGeminiを使います", english: "I use Gemini at work every day" },
    { id: 'cpm_5', type: 'demo_cpm', japanese: "Geminiに質問しましょう", english: "Let's ask Gemini a question" },
];

export const COURSES = {
    positive_japanese: {
        name: { en: "🌸 Positive Japanese", ja: "🌸 ポジティブな日本語" },
        categories: {
            all: { name: { en: "All Topics", ja: "総合テスト" }, pool: [...pos_jp_affirmations, ...pos_jp_sos, ...pos_jp_boundaries, ...pos_jp_relaxed, ...pos_jp_breathing, ...pos_jp_gratitude, ...pos_jp_encourage, ...pos_jp_workplace] },
            affirmations: { name: { en: "Lv 1: Affirmations", ja: "Lv 1: 毎日アファメーション" }, pool: pos_jp_affirmations },
            sos: { name: { en: "Lv 2: SOS Phrases", ja: "Lv 2: 感情と疲労のサイン" }, pool: pos_jp_sos },
            boundaries: { name: { en: "Lv 3: Boundary Phrases", ja: "Lv 3: 自分を守る境界線" }, pool: pos_jp_boundaries },
            relaxed: { name: { en: "Lv 4: Relaxed Japanese", ja: "Lv 4: 完璧を手放す" }, pool: pos_jp_relaxed },
            breathing: { name: { en: "Lv 5: Mindfulness Breathing", ja: "Lv 5: 柴犬と深呼吸" }, pool: pos_jp_breathing },
            gratitude: { name: { en: "Lv 6: Gratitude", ja: "Lv 6: 感謝のフレーズ" }, pool: pos_jp_gratitude },
            encourage: { name: { en: "Lv 7: Encouragement", ja: "Lv 7: 励ましの言葉" }, pool: pos_jp_encourage },
            workplace: { name: { en: "Lv 8: Workplace Positivity", ja: "Lv 8: 職場のポジティブ表現" }, pool: pos_jp_workplace }
        }
    },
    japanese_kana: {
        name: { en: "🎌 Japanese Kana (Hiragana & Katakana)", ja: "🎌 ひらがな・カタカナ" },
        categories: {
            hiragana_basic: { name: { en: "Lv 1: Basic Hiragana (46)", ja: "Lv 1: 基本ひらがな (46字)" }, pool: hiragana_basic, totalItems: 46 },
            hiragana_dakuten: { name: { en: "Lv 2: Voiced Hiragana (25)", ja: "Lv 2: 濁音・半濁音 (25字)" }, pool: hiragana_dakuten, totalItems: 25 },
            hiragana_combo: { name: { en: "Lv 3: Combo Hiragana (33)", ja: "Lv 3: 拗音ひらがな (33字)" }, pool: hiragana_combo, totalItems: 33 },
            hiragana_master: { name: { en: "Lv 4: Hiragana Master Test", ja: "Lv 4: ひらがな総合テスト" }, pool: [...hiragana_basic, ...hiragana_dakuten, ...hiragana_combo] },
            katakana_basic: { name: { en: "Lv 5: Basic Katakana (46)", ja: "Lv 5: 基本カタカナ (46字)" }, pool: katakana_basic, totalItems: 46 },
            katakana_dakuten: { name: { en: "Lv 6: Voiced Katakana (25)", ja: "Lv 6: 濁音・半濁音 (25字)" }, pool: katakana_dakuten, totalItems: 25 },
            katakana_combo: { name: { en: "Lv 7: Combo Katakana (33)", ja: "Lv 7: 拗音カタカナ (33字)" }, pool: katakana_combo, totalItems: 33 },
            katakana_words: { name: { en: "Lv 8: Katakana Words (50)", ja: "Lv 8: カタカナ語 (50語)" }, pool: katakana_words, totalItems: 50 },
            kana_master: { name: { en: "Lv 9: All Kana Master", ja: "Lv 9: 全かな総合テスト" }, pool: [...hiragana_basic, ...katakana_basic, ...hiragana_dakuten, ...katakana_dakuten] },
        }
    },
    jlpt_graded_readers: {
        name: { en: "📚 Japanese Graded Readers", ja: "📚 日本語多読・名作読書" },
        categories: {
            all: {
                name: { en: "All Stories (Mixed)", ja: "全作品総合" },
                pool: [...n5_graded_reader, ...n4_graded_reader, ...n3_graded_reader, ...n2_graded_reader, ...n1_graded_reader]
            },
            n5_graded_reader: {
                name: { en: "Lv 1: Graded Reader (Momotaro / Hanasaka / Urashima / Kintaro / Kachi-Kachi)", ja: "Lv 1: 名作読書 — 桃太郎 / 花咲か / 浦島 / 金太郎 / かちかち山 (N5)" },
                pool: n5_graded_reader
            },
            n4_graded_reader: {
                name: { en: "Lv 2: Graded Reader (Kaguya / Issun / Tsuru / Sarukani / Kasa Jizo)", ja: "Lv 2: 名作読書 — かぐや姫 / 一寸法師 / 鶴の恩返し / さるかに / 傘地蔵 (N4)" },
                pool: n4_graded_reader
            },
            n3_graded_reader: {
                name: { en: "Lv 3: Graded Reader (Melos / Gongitsune / Yuki Onna / Taketori / Chumon)", ja: "Lv 3: 名作読書 — メロス / ごん狐 / 雪女 / 竹取 / 注文の多い料理店 (N3)" },
                pool: n3_graded_reader
            },
            n2_graded_reader: {
                name: { en: "Lv 4: Graded Reader (Botchan / Neko / Sangetsuki / Ginga / Ningen)", ja: "Lv 4: 名作読書 — 坊っちゃん / 猫 / 山月記 / 銀河鉄道 / 人間失格 (N2)" },
                pool: n2_graded_reader
            },
            n1_graded_reader: {
                name: { en: "Lv 5: Graded Reader (Rashomon / Kumo / Kokoro / Maihime / Fukuzawa)", ja: "Lv 5: 名作読書 — 羅生門 / 蜘蛛の糸 / こころ / 舞姫 / 学問のすすめ (N1)" },
                pool: n1_graded_reader
            }
        }
    },
    jlpt_n5: {
        name: { en: "🇯🇵 Japanese (JLPT N5)", ja: "🇯🇵 日本語 (JLPT N5)" },
        categories: {
            all: { name: { en: "All Topics (Mixed)", ja: "総合テスト" }, pool: n5_all },
            greetings: { name: { en: "Lv 1: Greetings & Conversation", ja: "Lv 1: 挨拶・会話" }, pool: n5_greetings },
            base: { name: { en: "Lv 2: Basic Words", ja: "Lv 2: 基本単語" }, pool: jlpt5_base.map(q => ({ ...q, mode: 'EN_TO_JP' })) },
            nouns: { name: { en: "Lv 3: Nouns", ja: "Lv 3: 名詞" }, pool: n5_nouns.map(q => ({ ...q, mode: 'EN_TO_JP' })) },
            verbs: { name: { en: "Lv 4: Verbs", ja: "Lv 4: 動詞" }, pool: n5_verbs.map(q => ({ ...q, mode: 'EN_TO_JP' })) },
            adj: { name: { en: "Lv 5: Adjectives & Others", ja: "Lv 5: 形容詞・他" }, pool: n5_adjectives_others.map(q => ({ ...q, mode: 'EN_TO_JP' })) },
            counters: { name: { en: "Lv 6: Counters (Visual)", ja: "Lv 6: 助数詞 (絵文字)" }, pool: n5_counters, fastTrackEnabled: true },
            particles: { name: { en: "Lv 7: Particles", ja: "Lv 7: 助詞" }, pool: n5_particles.map(q => ({ ...q, mode: 'EN_TO_JP' })) },
            kanji: { name: { en: "Lv 8: Kanji Meaning", ja: "Lv 8: 漢字の意味" }, pool: n5_kanji.map(q => ({ ...q, mode: 'JP_TO_EN' })) },
            kanji_reading: { name: { en: "Lv 8.5: Kanji Reading", ja: "Lv 8.5: 漢字の読み" }, pool: n5_kanji.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP' })) },
            conjugations: { name: { en: "Lv 9: Verb Conjugations", ja: "Lv 9: 動詞の活用" }, pool: n5_conjugations },
            syntax: { name: { en: "Lv 10: Sentence Builder", ja: "Lv 10: 文の組み立て" }, pool: n5_syntax },
            reading: { name: { en: "Lv 11: Reading", ja: "Lv 11: 読解" }, pool: n5_reading },
            graded_reader: { name: { en: "Lv 11.5: Graded Reader (50 Stories)", ja: "Lv 11.5: 名作読書 (全50作品)" }, pool: n5_graded_reader },
            master: { name: { en: "Lv 12: Master Final", ja: "Lv 12: 最終テスト" }, pool: n5_master_final },
            listening: { name: { en: "Lv 13: Listening", ja: "Lv 13: 聴解" }, pool: n5_listening },
            listening_pics: { name: { en: "Lv 13.5: Listening with Pictures", ja: "Lv 13.5: 聴解 (画像あり)" }, pool: n5_listening_pics },
            listening_key_points: { name: { en: "Lv 13.6: Listening Key Points", ja: "Lv 13.6: ポイント理解" }, pool: n5_listening_point.map(q => ({ ...q, type: 'listening' })) },
            mock_serious: { name: { en: "Lv 14: N5 Serious Mock Test [Beta]", ja: "Lv 14: N5 本気模擬試験 [Beta]" }, pool: n5_mock_no1_pool, pools: { no1: n5_mock_no1_pool, no2: n5_mock_no2_pool, no3: n5_mock_no3_pool }, isMockTest: true, price: 0 }
        }
    },
    jlpt_n4: {
        name: { en: "🇯🇵 Japanese (JLPT N4) [NEW] 🔨", ja: "🇯🇵 日本語 (JLPT N4) [NEW] 🔨" },
        categories: {
            all: { name: { en: "All Topics (Mixed)", ja: "総合テスト" }, pool: n4_all },
            greetings: { name: { en: "Lv 1: Polite Greetings", ja: "Lv 1: 丁寧な挨拶" }, pool: n4_greetings },
            nouns: { name: { en: "Lv 2: Nouns", ja: "Lv 2: 名詞" }, pool: n4_nouns },
            verbs: { name: { en: "Lv 3: Verbs", ja: "Lv 3: 動詞" }, pool: n4_verbs },
            adj: { name: { en: "Lv 4: Adjectives & Adverbs", ja: "Lv 4: 形容詞・副詞" }, pool: n4_adjectives_others },
            particles: { name: { en: "Lv 5: Particles", ja: "Lv 5: 助詞" }, pool: n4_particles },
            kanji: { name: { en: "Lv 6: Kanji Meaning", ja: "Lv 6: 漢字の意味" }, pool: n4_kanji.map(q => ({ ...q, mode: 'JP_TO_EN' })) },
            kanji_reading: { name: { en: "Lv 7: Kanji Reading", ja: "Lv 7: 漢字の読み" }, pool: n4_kanji.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP' })) },
            conjugations: { name: { en: "Lv 8: Advanced Conjugations", ja: "Lv 8: 高度な活用" }, pool: n4_conjugations },
            syntax: { name: { en: "Lv 9: Sentence Builder", ja: "Lv 9: 文の組み立て" }, pool: n4_syntax },
            honorifics: { name: { en: "Lv 9.5: Honorifics", ja: "Lv 9.5: 敬語マスター" }, pool: n4_honorifics },
            reading: { name: { en: "Lv 10: Reading Comprehension", ja: "Lv 10: 読解" }, pool: n4_reading },
            graded_reader: { name: { en: "Lv 10.5: Graded Reader (50 Stories)", ja: "Lv 10.5: 名作読書 (全50作品)" }, pool: n4_graded_reader },
            listening: { name: { en: "Lv 11: Listening", ja: "Lv 11: 聴解" }, pool: n4_listening },
            master: { name: { en: "Lv 12: Master Final", ja: "Lv 12: 最終テスト" }, pool: n4_master_final },
            mock_serious: { name: { en: "Lv 13: N4 Serious Mock Test", ja: "Lv 13: N4 本気模擬試験" }, pool: n4_mock_no1_pool, pools: { no1: n4_mock_no1_pool, no2: n4_mock_no2_pool, no3: n4_mock_no3_pool }, isMockTest: true, price: 0 },
            mock: { name: { en: "Mock Exam", ja: "模擬試験" }, pool: n4_mock }
        }
    },
    jlpt_n3: {
        name: { en: "🇯🇵 Japanese (JLPT N3) [LIVE]", ja: "🇯🇵 日本語 (JLPT N3) [LIVE]" },
        categories: {
            all: { name: { en: "All Topics (Mixed)", ja: "総合テスト" }, pool: n3_all },
            contextual_nouns: { name: { en: "Lv 1: Contextual Nouns", ja: "Lv 1: 場面別必須名詞" }, pool: n3_contextual_nouns },
            kanji_daily_basic_reading: {
                name: { en: `Lv 2: Basic Daily Kanji (Reading)`, ja: `Lv 2: 日常漢字・基礎 (読み)` },
                pool: [],
                targetTag: 'daily_basic',
                idSuffix: '_reading',
                generatePool: () => generateDynamicQuizSession(kanjiMasterPool, 'daily_basic', 10).map(q => ({ ...q, id: q.id + '_reading', mode: 'EN_TO_JP', type: 'kanji_reading' }))
            },
            kanji_daily_basic_meaning: {
                name: { en: `Lv 2: Basic Daily Kanji (Meaning)`, ja: `Lv 2: 日常漢字・基礎 (意味)` },
                pool: [],
                targetTag: 'daily_basic',
                idSuffix: '_meaning',
                generatePool: () => {
                    const items = generateDynamicQuizSession(kanjiMasterPool, 'daily_basic', 10);
                    const englishPool = kanjiMasterPool.filter(k => k.english).map(k => Array.isArray(k.english) ? k.english[0] : k.english);
                    return items.map(q => {
                        const tgt = Array.isArray(q.english) ? q.english[0] : (q.english || "Unknown");
                        const dummies = englishPool.filter(e => e !== tgt).sort(() => 0.5 - Math.random()).slice(0, 3);
                        return { ...q, id: q.id + '_meaning', mode: 'JP_TO_EN', correct: tgt, options: [tgt, ...dummies].sort(() => 0.5 - Math.random()) };
                    });
                }
            },
            kanji_business_basic_reading: {
                name: { en: `Lv 2: Basic Business Kanji (Reading)`, ja: `Lv 2: ビジネス漢字・基礎 (読み)` },
                pool: [],
                targetTag: 'business_basic',
                idSuffix: '_reading',
                generatePool: () => generateDynamicQuizSession(kanjiMasterPool, 'business_basic', 10).map(q => ({ ...q, id: q.id + '_reading', mode: 'EN_TO_JP', type: 'kanji_reading' }))
            },
            kanji_business_basic_meaning: {
                name: { en: `Lv 2: Basic Business Kanji (Meaning)`, ja: `Lv 2: ビジネス漢字・基礎 (意味)` },
                pool: [],
                targetTag: 'business_basic',
                idSuffix: '_meaning',
                generatePool: () => {
                    const items = generateDynamicQuizSession(kanjiMasterPool, 'business_basic', 10);
                    const englishPool = kanjiMasterPool.filter(k => k.english).map(k => Array.isArray(k.english) ? k.english[0] : k.english);
                    return items.map(q => {
                        const tgt = Array.isArray(q.english) ? q.english[0] : (q.english || "Unknown");
                        const dummies = englishPool.filter(e => e !== tgt).sort(() => 0.5 - Math.random()).slice(0, 3);
                        return { ...q, id: q.id + '_meaning', mode: 'JP_TO_EN', correct: tgt, options: [tgt, ...dummies].sort(() => 0.5 - Math.random()) };
                    });
                }
            },
            kanji_daily_advanced_reading: {
                name: { en: `Lv 2.5: Advanced Daily Kanji (Reading)`, ja: `Lv 2.5: 日常漢字・応用 (読み)` },
                pool: [],
                targetTag: 'daily_advanced',
                idSuffix: '_reading',
                generatePool: () => generateDynamicQuizSession(kanjiMasterPool, 'daily_advanced', 10).map(q => ({ ...q, id: q.id + '_reading', mode: 'EN_TO_JP', type: 'kanji_reading' }))
            },
            kanji_daily_advanced_meaning: {
                name: { en: `Lv 2.5: Advanced Daily Kanji (Meaning)`, ja: `Lv 2.5: 日常漢字・応用 (意味)` },
                pool: [],
                targetTag: 'daily_advanced',
                idSuffix: '_meaning',
                generatePool: () => {
                    const items = generateDynamicQuizSession(kanjiMasterPool, 'daily_advanced', 10);
                    const englishPool = kanjiMasterPool.filter(k => k.english).map(k => Array.isArray(k.english) ? k.english[0] : k.english);
                    return items.map(q => {
                        const tgt = Array.isArray(q.english) ? q.english[0] : (q.english || "Unknown");
                        const dummies = englishPool.filter(e => e !== tgt).sort(() => 0.5 - Math.random()).slice(0, 3);
                        return { ...q, id: q.id + '_meaning', mode: 'JP_TO_EN', correct: tgt, options: [tgt, ...dummies].sort(() => 0.5 - Math.random()) };
                    });
                }
            },
            kanji_business_advanced_reading: {
                name: { en: `Lv 2.5: Advanced Business Kanji (Reading)`, ja: `Lv 2.5: ビジネス漢字・応用 (読み)` },
                pool: [],
                targetTag: 'business_advanced',
                idSuffix: '_reading',
                generatePool: () => generateDynamicQuizSession(kanjiMasterPool, 'business_advanced', 10).map(q => ({ ...q, id: q.id + '_reading', mode: 'EN_TO_JP', type: 'kanji_reading' }))
            },
            kanji_business_advanced_meaning: {
                name: { en: `Lv 2.5: Advanced Business Kanji (Meaning)`, ja: `Lv 2.5: ビジネス漢字・応用 (意味)` },
                pool: [],
                targetTag: 'business_advanced',
                idSuffix: '_meaning',
                generatePool: () => {
                    const items = generateDynamicQuizSession(kanjiMasterPool, 'business_advanced', 10);
                    const englishPool = kanjiMasterPool.filter(k => k.english).map(k => Array.isArray(k.english) ? k.english[0] : k.english);
                    return items.map(q => {
                        const tgt = Array.isArray(q.english) ? q.english[0] : (q.english || "Unknown");
                        const dummies = englishPool.filter(e => e !== tgt).sort(() => 0.5 - Math.random()).slice(0, 3);
                        return { ...q, id: q.id + '_meaning', mode: 'JP_TO_EN', correct: tgt, options: [tgt, ...dummies].sort(() => 0.5 - Math.random()) };
                    });
                }
            },
            kanji_daily_master_reading: {
                name: { en: `Lv 2.6: Master Daily Kanji (Reading)`, ja: `Lv 2.6: 日常漢字・極上 (読み)` },
                pool: [],
                targetTag: 'daily_master',
                idSuffix: '_reading',
                generatePool: () => generateDynamicQuizSession(kanjiMasterPool, 'daily_master', 10).map(q => ({ ...q, id: q.id + '_reading', mode: 'EN_TO_JP', type: 'kanji_reading' }))
            },
            kanji_daily_master_meaning: {
                name: { en: `Lv 2.6: Master Daily Kanji (Meaning)`, ja: `Lv 2.6: 日常漢字・極上 (意味)` },
                pool: [],
                targetTag: 'daily_master',
                idSuffix: '_meaning',
                generatePool: () => {
                    const items = generateDynamicQuizSession(kanjiMasterPool, 'daily_master', 10);
                    const englishPool = kanjiMasterPool.filter(k => k.english).map(k => Array.isArray(k.english) ? k.english[0] : k.english);
                    return items.map(q => {
                        const tgt = Array.isArray(q.english) ? q.english[0] : (q.english || "Unknown");
                        const dummies = englishPool.filter(e => e !== tgt).sort(() => 0.5 - Math.random()).slice(0, 3);
                        return { ...q, id: q.id + '_meaning', mode: 'JP_TO_EN', correct: tgt, options: [tgt, ...dummies].sort(() => 0.5 - Math.random()) };
                    });
                }
            },
            kanji_business_master_reading: {
                name: { en: `Lv 2.6: Master Business Kanji (Reading)`, ja: `Lv 2.6: ビジネス漢字・極上 (読み)` },
                pool: [],
                targetTag: 'business_master',
                idSuffix: '_reading',
                generatePool: () => generateDynamicQuizSession(kanjiMasterPool, 'business_master', 10).map(q => ({ ...q, id: q.id + '_reading', mode: 'EN_TO_JP', type: 'kanji_reading' }))
            },
            kanji_business_master_meaning: {
                name: { en: `Lv 2.6: Master Business Kanji (Meaning)`, ja: `Lv 2.6: ビジネス漢字・極上 (意味)` },
                pool: [],
                targetTag: 'business_master',
                idSuffix: '_meaning',
                generatePool: () => {
                    const items = generateDynamicQuizSession(kanjiMasterPool, 'business_master', 10);
                    const englishPool = kanjiMasterPool.filter(k => k.english).map(k => Array.isArray(k.english) ? k.english[0] : k.english);
                    return items.map(q => {
                        const tgt = Array.isArray(q.english) ? q.english[0] : (q.english || "Unknown");
                        const dummies = englishPool.filter(e => e !== tgt).sort(() => 0.5 - Math.random()).slice(0, 3);
                        return { ...q, id: q.id + '_meaning', mode: 'JP_TO_EN', correct: tgt, options: [tgt, ...dummies].sort(() => 0.5 - Math.random()) };
                    });
                }
            },
            grammar_v1: { name: { en: "Lv 3: Grammar Clusters Vol.1", ja: "Lv 3: 意味別文法Vol.1" }, pool: n3_grammar_v1, autoPlay: false },
            grammar_v1_followup: { name: { en: "Lv 3.5: Grammar Clusters Vol.1 (Followup)", ja: "Lv 3.5: 意味別文法Vol.1 (追撃)" }, pool: n3_grammar_v1_followup, autoPlay: false },
            grammar_v2: { name: { en: "Lv 4: Grammar Clusters Vol.2", ja: "Lv 4: 意味別文法Vol.2" }, pool: n3_grammar_v2, autoPlay: false },
            grammar_v2_followup: { name: { en: "Lv 4.5: Grammar Clusters Vol.2 (Followup)", ja: "Lv 4.5: 意味別文法Vol.2 (追撃)" }, pool: n3_grammar_v2_followup, autoPlay: false },
            business: { name: { en: "Lv 5: Business & Honorifics", ja: "Lv 5: 敬語・謙譲語ドリル" }, pool: n3_business_honorifics, autoPlay: false },
            business_followup: { name: { en: "Lv 5.5: Business Situations (Advanced)", ja: "Lv 5.5: ビジネス敬語（実践・リカバリー）" }, pool: n3_business_honorifics_followup, autoPlay: false },
            syntax_1: { name: { en: "Lv 6: Sentence Builder Vol.1", ja: "Lv 6: 文の組み立て(整序) Vol.1" }, pool: n3_s_1 },
            syntax_2: { name: { en: "Lv 6.5: Sentence Builder Vol.2", ja: "Lv 6.5: 文の組み立て(整序) Vol.2" }, pool: n3_s_2 },
            reading_short: { name: { en: "Lv 7: Short Reading (内容理解・短文)", ja: "Lv 7: 読解 — 短文理解" }, pool: n3_reading_short },
            reading_mid: { name: { en: "Lv 7.5: Mid-length Reading (内容理解・中文)", ja: "Lv 7.5: 読解 — 中文理解" }, pool: n3_reading_mid },
            reading_long: { name: { en: "Lv 8: Long Reading (内容理解・長文)", ja: "Lv 8: 読解 — 長文理解" }, pool: n3_reading_long },
            reading_info: { name: { en: "Lv 8.5: Information Retrieval (情報検索)", ja: "Lv 8.5: 読解 — 情報検索" }, pool: n3_reading_info },
            graded_reader: { name: { en: "Lv 8.6: Graded Reader (50 Stories)", ja: "Lv 8.6: 名作読書 (全50作品)" }, pool: n3_graded_reader },
            listening_task: { name: { en: "[Beta] Lv 9.1: Listening — Task Comprehension (大問1【課題の理解】)", ja: "[Beta] Lv 9.1: 大問1【課題の理解】" }, pool: n3_listening_task },
            listening_point: { name: { en: "[Beta] Lv 9.2: Listening — Point Comprehension (大問2【ポイント理解】)", ja: "[Beta] Lv 9.2: 大問2【ポイント理解】" }, pool: n3_listening_point },
            listening_summary: { name: { en: "[Beta] Lv 9.3: Listening — Overview (大問3【概要理解】)", ja: "[Beta] Lv 9.3: 大問3【概要理解】" }, pool: n3_listening_summary },
            listening_expression: { name: { en: "[Beta] Lv 9.4: Listening — Verbal Expression (大問4【発話表現】)", ja: "[Beta] Lv 9.4: 大問4【発話表現】" }, pool: n3_listening_expression },
            listening_quick: { name: { en: "[Beta] Lv 9.5: Listening — Quick Response (大問5【即時応答】)", ja: "[Beta] Lv 9.5: 大問5【即時応答】" }, pool: n3_listening_quick },
            master: {
                name: { en: "Lv 10: Smart Final", ja: "Lv 10: スマート最終テスト" },
                pool: [],
                generatePool: (masteredWords) => {
                    const allN3Pool = [
                        ...(Array.isArray(n3_contextual_nouns) ? n3_contextual_nouns : []),
                        ...kanjiMasterPool,
                        ...(Array.isArray(n3_grammar_v1) ? n3_grammar_v1 : []),
                        ...(Array.isArray(n3_grammar_v1_followup) ? n3_grammar_v1_followup : []),
                        ...(Array.isArray(n3_grammar_v2) ? n3_grammar_v2 : []),
                        ...(Array.isArray(n3_grammar_v2_followup) ? n3_grammar_v2_followup : []),
                        ...(Array.isArray(n3_business_honorifics) ? n3_business_honorifics : []),
                        ...(Array.isArray(n3_business_honorifics_followup) ? n3_business_honorifics_followup : []),
                        ...(Array.isArray(n3_s_1) ? n3_s_1 : []),
                        ...(Array.isArray(n3_s_2) ? n3_s_2 : []),
                        ...(Array.isArray(n3_reading_short) ? n3_reading_short : []),
                        ...(Array.isArray(n3_reading_mid) ? n3_reading_mid : []),
                        ...(Array.isArray(n3_reading_long) ? n3_reading_long : []),
                        ...(Array.isArray(n3_reading_info) ? n3_reading_info : []),
                        ...(Array.isArray(n3_listening_task) ? n3_listening_task : []),
                        ...(Array.isArray(n3_listening_point) ? n3_listening_point : []),
                        ...(Array.isArray(n3_listening_summary) ? n3_listening_summary : []),
                        ...(Array.isArray(n3_listening_expression) ? n3_listening_expression : []),
                        ...(Array.isArray(n3_listening_quick) ? n3_listening_quick : [])
                    ].filter(q => q && q.id);

                    const weakIds = (masteredWords || [])
                        .filter(w => w && (w.category || '').includes('n3') || (w.course === 'jlpt_n3'))
                        .filter(w => w.interval === undefined || w.interval <= 1)
                        .map(w => w.id);

                    let weakQuestions = allN3Pool.filter(q => weakIds.includes(q.id));

                    if (weakQuestions.length < 50) {
                        const remaining = allN3Pool.filter(q => !weakIds.includes(q.id)).sort(() => 0.5 - Math.random());
                        weakQuestions = [...weakQuestions, ...remaining].slice(0, 50);
                    } else {
                        weakQuestions = weakQuestions.sort(() => 0.5 - Math.random()).slice(0, 50);
                    }

                    return weakQuestions;
                }
            },
            mock: { name: { en: "Lv 10: Full-scale Mock Exam (140m)", ja: "Lv 10: 本番形式 模擬試験 (140分)" }, pool: n3_mock, adminOnly: true },
            mock_serious: { name: { en: "Lv 11: N3 Serious Mock Test", ja: "Lv 11: N3 本気模擬試験" }, pool: n3_mock_no1_pool, pools: { no1: n3_mock_no1_pool }, isMockTest: true, price: 0 }
        }
    },
    jlpt_n2: {
        name: { en: "🇯🇵 Japanese (JLPT N2) [BETA] 🚀", ja: "🇯🇵 日本語 (JLPT N2) [BETA] 🚀" },
        categories: {
            all: { name: { en: "All Topics (Mixed)", ja: "総合テスト" }, pool: n2_all, adminOnly: true },
            kanji_vol1_reading: { name: { en: "Lv 1.1: Vocab & Kanji Vol.1 (Reading)", ja: "Lv 1.1: N2漢字Vol.1 (読み)" }, pool: n2_kanji_vol1.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })) },
            kanji_vol1_meaning: { name: { en: "Lv 1.2: Vocab & Kanji Vol.1 (Meaning)", ja: "Lv 1.2: N2漢字Vol.1 (意味)" }, pool: n2_kanji_vol1.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })) },
            kanji_vol2_reading: { name: { en: "Lv 1.3: Vocab & Kanji Vol.2 (Reading)", ja: "Lv 1.3: N2漢字Vol.2 (読み)" }, pool: n2_kanji_vol2.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })) },
            kanji_vol2_meaning: { name: { en: "Lv 1.4: Vocab & Kanji Vol.2 (Meaning)", ja: "Lv 1.4: N2漢字Vol.2 (意味)" }, pool: n2_kanji_vol2.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })) },
            kanji_vol3_reading: { name: { en: "Lv 1.5: Vocab & Kanji Vol.3 (Reading)", ja: "Lv 1.5: N2漢字Vol.3 (読み)" }, pool: n2_kanji_vol3.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })) },
            kanji_vol3_meaning: { name: { en: "Lv 1.6: Vocab & Kanji Vol.3 (Meaning)", ja: "Lv 1.6: N2漢字Vol.3 (意味)" }, pool: n2_kanji_vol3.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })) },
            kanji_vol4_reading: { name: { en: "Lv 1.7: Vocab & Kanji Vol.4 (Reading)", ja: "Lv 1.7: N2漢字Vol.4 (読み)" }, pool: n2_kanji_vol4.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })) },
            kanji_vol4_meaning: { name: { en: "Lv 1.8: Vocab & Kanji Vol.4 (Meaning)", ja: "Lv 1.8: N2漢字Vol.4 (意味)" }, pool: n2_kanji_vol4.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })) },
            kanji_traps: { name: { en: "Lv 1.9: Kanji Traps (Similar Characters)", ja: "Lv 1.9: 漢字トラップ（似ている漢字）" }, pool: n2_kanji_traps },

            nouns: { name: { en: "Lv 2.1: Abstract Nouns", ja: "Lv 2.1: 抽象名詞" }, pool: n2_nouns },
            verbs: { name: { en: "Lv 2.2: Verbs", ja: "Lv 2.2: 動詞" }, pool: n2_verbs },
            adj: { name: { en: "Lv 2.3: Adjectives", ja: "Lv 2.3: 形容詞" }, pool: n2_adjectives_others },
            adverbs: { name: { en: "Lv 2.4: Adverbs & Onomatopoeia", ja: "Lv 2.4: オノマトペ・副詞" }, pool: n2_adverbs },
            idioms: { name: { en: "Lv 2.5: Idioms & Proverbs", ja: "Lv 2.5: 四字熟語・慣用句" }, pool: n2_idioms },

            greetings: { name: { en: "Lv 3.1: Advanced Business", ja: "Lv 3.1: 上級ビジネス挨拶" }, pool: n2_greetings },
            business: { name: { en: "Lv 3.2: Business & Keigo", ja: "Lv 3.2: 敬語・ビジネスメール" }, pool: n2_business },

            particles: { name: { en: "Lv 4.1: Advanced Particles", ja: "Lv 4.1: 応用助詞" }, pool: n2_particles },
            conjugations: { name: { en: "Lv 4.2: Grammar Patterns", ja: "Lv 4.2: 構文・文法" }, pool: n2_conjugations },
            syntax: { name: { en: "Lv 4.3: Sentence Builder", ja: "Lv 4.3: 文の組み立て" }, pool: n2_syntax },
            context_vocab: { name: { en: "Lv 4.4: Context Vocabulary", ja: "Lv 4.4: 文脈語彙" }, pool: n2_context_vocab_v2 },
            grammar_distinction: { name: { en: "Lv 4.5: Grammar Distinction", ja: "Lv 4.5: 文法弁別" }, pool: n2_grammar_distinction_v2 },

            reading_short: { name: { en: "Lv 5.1: Short Reading (短文理解)", ja: "Lv 5.1: 読解 — 短文理解" }, pool: n2_reading_short },
            reading_mid: { name: { en: "Lv 5.2: Mid Reading (中文理解)", ja: "Lv 5.2: 読解 — 中文理解" }, pool: n2_reading_mid },
            reading_long: { name: { en: "Lv 5.3: Long Reading (長文理解)", ja: "Lv 5.3: 読解 — 長文理解" }, pool: n2_reading_long },
            reading_info: { name: { en: "Lv 5.4: Info Retrieval (情報検索)", ja: "Lv 5.4: 読解 — 情報検索" }, pool: n2_reading_info },
            graded_reader: { name: { en: "Lv 5.5: Graded Reader (50 Stories)", ja: "Lv 5.5: 名作読書 (全50作品)" }, pool: n2_graded_reader },
            listening: { name: { en: "Lv 6.1: Listening Comprehension", ja: "Lv 6.1: 聴解 (リスニング)" }, pool: n2_listening },
            master: { name: { en: "Lv 8: Master Final", ja: "Lv 8: 最終テスト" }, pool: n2_master_final },
            mock_serious: { name: { en: "Lv 10: N2 Serious Mock Test", ja: "Lv 10: N2 本気模擬試験" }, pool: n2_mock_no1_pool, pools: { no1: n2_mock_no1_pool, no2: n2_mock_no2_pool, no3: n2_mock_no3_pool, no4: n2_mock_no4_pool }, isMockTest: true, price: 0 }
        }
    },
    jlpt_n1: {
        name: { en: "🇯🇵 Japanese (JLPT N1) [BETA] 🚀", ja: "🇯🇵 日本語 (JLPT N1) [BETA] 🚀" },
        categories: {
            all: { name: { en: "All Topics (Mixed)", ja: "総合テスト" }, pool: n1_all },
            kanji_vol1_reading: { name: { en: "Lv 1: Vocab & Kanji Vol.1 (Reading)", ja: "Lv 1: N1漢字Vol.1 (読み)" }, pool: n1_kanji_vol1.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })) },
            kanji_vol1_meaning: { name: { en: "Lv 1: Vocab & Kanji Vol.1 (Meaning)", ja: "Lv 1: N1漢字Vol.1 (意味)" }, pool: n1_kanji_vol1.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })) },
            kanji_vol2_reading: { name: { en: "Lv 1.1: Vocab & Kanji Vol.2 (Reading)", ja: "Lv 1.1: N1漢字Vol.2 (読み)" }, pool: n1_kanji_vol2.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })) },
            kanji_vol2_meaning: { name: { en: "Lv 1.1: Vocab & Kanji Vol.2 (Meaning)", ja: "Lv 1.1: N1漢字Vol.2 (意味)" }, pool: n1_kanji_vol2.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })) },
            kanji_vol3_reading: { name: { en: "Lv 1.2: Vocab & Kanji Vol.3 (Reading)", ja: "Lv 1.2: N1漢字Vol.3 (読み)" }, pool: n1_kanji_vol3.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })) },
            kanji_vol3_meaning: { name: { en: "Lv 1.2: Vocab & Kanji Vol.3 (Meaning)", ja: "Lv 1.2: N1漢字Vol.3 (意味)" }, pool: n1_kanji_vol3.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })) },
            kanji_vol4_reading: { name: { en: "Lv 1.3: Vocab & Kanji Vol.4 (Reading)", ja: "Lv 1.3: N1漢字Vol.4 (読み)" }, pool: n1_kanji_vol4.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })) },
            kanji_vol4_meaning: { name: { en: "Lv 1.3: Vocab & Kanji Vol.4 (Meaning)", ja: "Lv 1.3: N1漢字Vol.4 (意味)" }, pool: n1_kanji_vol4.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })) },
            kanji_vol5_reading: { name: { en: "Lv 1.4: Vocab & Kanji Vol.5 (Reading)", ja: "Lv 1.4: N1漢字Vol.5 (読み)" }, pool: n1_kanji_vol5.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })) },
            kanji_vol5_meaning: { name: { en: "Lv 1.4: Vocab & Kanji Vol.5 (Meaning)", ja: "Lv 1.4: N1漢字Vol.5 (意味)" }, pool: n1_kanji_vol5.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })) },
            kanji_vol6_reading: { name: { en: "Lv 1.5: Vocab & Kanji Vol.6 (Reading)", ja: "Lv 1.5: N1漢字Vol.6 (読み)" }, pool: n1_kanji_vol6.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })) },
            kanji_vol6_meaning: { name: { en: "Lv 1.5: Vocab & Kanji Vol.6 (Meaning)", ja: "Lv 1.5: N1漢字Vol.6 (意味)" }, pool: n1_kanji_vol6.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })) },
            kanji_vol7_reading: { name: { en: "Lv 1.6: Vocab & Kanji Vol.7 (Reading)", ja: "Lv 1.6: N1漢字Vol.7 (読み)" }, pool: n1_kanji_vol7.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })) },
            kanji_vol7_meaning: { name: { en: "Lv 1.6: Vocab & Kanji Vol.7 (Meaning)", ja: "Lv 1.6: N1漢字Vol.7 (意味)" }, pool: n1_kanji_vol7.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })) },
            kanji_vol8_reading: { name: { en: "Lv 1.7: Vocab & Kanji Vol.8 (Reading)", ja: "Lv 1.7: N1漢字Vol.8 (読み)" }, pool: n1_kanji_vol8.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })) },
            kanji_vol8_meaning: { name: { en: "Lv 1.7: Vocab & Kanji Vol.8 (Meaning)", ja: "Lv 1.7: N1漢字Vol.8 (意味)" }, pool: n1_kanji_vol8.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })) },
            kanji_vol9_reading: { name: { en: "Lv 1.8: Vocab & Kanji Vol.9 (Reading)", ja: "Lv 1.8: N1漢字Vol.9 (読み)" }, pool: n1_kanji_vol9.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })) },
            kanji_vol9_meaning: { name: { en: "Lv 1.8: Vocab & Kanji Vol.9 (Meaning)", ja: "Lv 1.8: N1漢字Vol.9 (意味)" }, pool: n1_kanji_vol9.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })) },
            kanji_vol10_reading: { name: { en: "Lv 1.9: Vocab & Kanji Vol.10 (Reading)", ja: "Lv 1.9: N1漢字Vol.10 (読み)" }, pool: n1_kanji_vol10.map(q => ({ ...q, type: 'kanji_reading', mode: 'EN_TO_JP', options: q.reading_options })) },
            kanji_vol10_meaning: { name: { en: "Lv 1.9: Vocab & Kanji Vol.10 (Meaning)", ja: "Lv 1.9: N1漢字Vol.10 (意味)" }, pool: n1_kanji_vol10.map(q => ({ ...q, type: 'kanji', mode: 'JP_TO_EN', options: q.meaning_options })) },
            greetings: { name: { en: "Lv 2: Formal Written", ja: "Lv 2: 書面・格式" }, pool: [...n1_greetings, ...n1_greetings_v2] },
            nouns: { name: { en: "Lv 3.1: Academic Nouns (単語帳)", ja: "Lv 3.1: 学術的・抽象名詞" }, pool: n1_nouns },
            context_nouns: { name: { en: "Lv 3.2: Context Nouns (文脈)", ja: "Lv 3.2: 名詞・文脈問題" }, pool: n1_context_nouns },
            verbs: { name: { en: "Lv 4.1: Advanced Verbs (単語帳)", ja: "Lv 4.1: 高度な動詞" }, pool: n1_verbs },
            context_verbs: { name: { en: "Lv 4.2: Context Verbs (文脈)", ja: "Lv 4.2: 動詞・文脈問題" }, pool: n1_context_verbs },
            adj: { name: { en: "Lv 5.1: Advanced Phrases (単語帳)", ja: "Lv 5.1: 高度な形容表現" }, pool: n1_adjectives_others },
            context_adj: { name: { en: "Lv 5.2: Context Adjectives (文脈)", ja: "Lv 5.2: 形容詞・文脈問題" }, pool: n1_context_adj },
            particles: { name: { en: "Lv 6: Complex Particles", ja: "Lv 6: 複雑な助詞" }, pool: [...n1_particles, ...n1_particles_v2] },
            context_vocab: { name: { en: "Lv 7: Contextual Vocabulary", ja: "Lv 7: 文脈語彙" }, pool: [...n1_context_vocab, ...n1_context_vocab_v2] },
            yojijukugo: { name: { en: "Lv 8: Yojijukugo & Proverbs", ja: "Lv 8: 四字熟語・ことわざ" }, pool: n1_yojijukugo },
            grammar_dist: { name: { en: "Lv 9: Grammar Distinction", ja: "Lv 9: 文法弁別" }, pool: [...n1_grammar_distinction, ...n1_grammar_dist_v2] },
            conjugations: { name: { en: "Lv 10: Advanced Grammar", ja: "Lv 10: 上級文法" }, pool: [...n1_conjugations, ...n1_conjugations_v2] },
            syntax: { name: { en: "Lv 11: Sentence Builder", ja: "Lv 11: 文の組み立て" }, pool: [...n1_syntax, ...n1_syntax_v2] },
            reading: { name: { en: "Lv 12: Reading Comprehension", ja: "Lv 12: 読解" }, pool: [...n1_reading, ...n1_reading_v2] },
            graded_reader: { name: { en: "Lv 12.5: Graded Reader (50 Stories)", ja: "Lv 12.5: 名作読書 (全50作品)" }, pool: n1_graded_reader },
            listening: { name: { en: "Lv 13: Idiom Listening", ja: "Lv 13: 慣用句リスニング" }, pool: n1_listening },
            master: { name: { en: "Lv 14: Master Final", ja: "Lv 14: 最終テスト" }, pool: n1_master_final_pool },
            mock_serious: { name: { en: "Lv 15: N1 Serious Mock Test [Beta]", ja: "Lv 15: N1 本気模擬試験 [Beta]" }, pool: n1_mock_no1_pool, pools: { no1: n1_mock_no1_pool, no2: n1_mock_no2_pool, no3: n1_mock_no3_pool }, isMockTest: true, adminOnly: true, price: 0 }
        }
    },
    speaking: {
        name: { en: "🗣️ Japanese Speaking Practice [Admin]", ja: "🗣️ Japanese Speaking Practice [Admin]" },
        adminOnly: true,
        categories: {
            all: { name: { en: "All Topics", ja: "総合" }, pool: questionsN5Speaking, adminOnly: true },
            read_aloud: { name: { en: "Lv 1: Read Aloud", ja: "Lv 1: 音読チェック" }, pool: questionsN5Speaking, adminOnly: true }
        }
    },
    roleplay: {
        name: { en: "🗣️ Interactive Role-play", ja: "🗣️ Interactive Role-play" },
        categories: {
            all: { name: { en: "All Scenarios", ja: "全シナリオ" }, pool: [] }
        }
    },
    eiken_1: {
        name: { en: "🏫 Eiken Grade 1 [Absolute King]", ja: "🏫 英検1級 [絶対王者]" },
        categories: {
            all: { name: { en: "All Topics (Mixed)", ja: "総合テスト" }, pool: eiken_1_all_questions },
            vocab_all: { name: { en: "1st Grade Vocabulary (All)", ja: "1級 必須単語・熟語 (総合)" }, pool: eiken_1_vocab_questions },
            fill_in_all: { name: { en: "1st Grade Fill-in-Blank (All)", ja: "1級 大問1 空所補充 (総合)" }, pool: eiken_1_fill_in_blank_questions },
            stage1_vocab: { 
                name: { en: "Stage 1: Core Vocabulary (Units 1-25)", ja: "ステージ1: 合格コア編 単語・熟語" }, 
                pool: eiken_1_vocab_questions.filter(q => {
                    const m = q.id.match(/_(\d+)$/);
                    const num = m ? parseInt(m[1], 10) : 1;
                    return num >= 1 && num <= 5;
                }) 
            },
            stage1_fill_in: { 
                name: { en: "Stage 1: Core Fill-in-Blank (Units 1-25)", ja: "ステージ1: 合格コア編 短文空所補充" }, 
                pool: eiken_1_fill_in_blank_questions.filter(q => {
                    const m = q.id.match(/_(\d+)$/);
                    const num = m ? parseInt(m[1], 10) : 1;
                    return num >= 1 && num <= 5;
                }) 
            },
            stage2_vocab: { 
                name: { en: "Stage 2: Advanced Vocabulary (Units 26-50)", ja: "ステージ2: 実力養成編 単語・熟語" }, 
                pool: eiken_1_vocab_questions.filter(q => {
                    const m = q.id.match(/_(\d+)$/);
                    const num = m ? parseInt(m[1], 10) : 1;
                    return num >= 6 && num <= 10;
                }) 
            },
            stage2_fill_in: { 
                name: { en: "Stage 2: Advanced Fill-in-Blank (Units 26-50)", ja: "ステージ2: 実力養成編 短文空所補充" }, 
                pool: eiken_1_fill_in_blank_questions.filter(q => {
                    const m = q.id.match(/_(\d+)$/);
                    const num = m ? parseInt(m[1], 10) : 1;
                    return num >= 6 && num <= 10;
                }) 
            },
            stage3_vocab: { 
                name: { en: "Stage 3: Mastery Vocabulary (Units 51-75)", ja: "ステージ3: 極限突破・絶対王者編 単語・熟語" }, 
                pool: eiken_1_vocab_questions.filter(q => {
                    const m = q.id.match(/_(\d+)$/);
                    const num = m ? parseInt(m[1], 10) : 1;
                    return num >= 11 && num <= 15;
                }) 
            },
            stage3_fill_in: { 
                name: { en: "Stage 3: Mastery Fill-in-Blank (Units 51-75)", ja: "ステージ3: 極限突破・絶対王者編 短文空所補充" }, 
                pool: eiken_1_fill_in_blank_questions.filter(q => {
                    const m = q.id.match(/_(\d+)$/);
                    const num = m ? parseInt(m[1], 10) : 1;
                    return num >= 11 && num <= 15;
                }) 
            },
            stage4_vocab: { 
                name: { en: "Stage 4: Mythical & GRE Vocabulary (Units 76-100)", ja: "ステージ4: 神話・超越・GRE教養編 単語・熟語" }, 
                pool: eiken_1_vocab_questions.filter(q => {
                    const m = q.id.match(/_(\d+)$/);
                    const num = m ? parseInt(m[1], 10) : 1;
                    return num >= 16 && num <= 20;
                }) 
            },
            stage4_fill_in: { 
                name: { en: "Stage 4: Mythical & GRE Fill-in-Blank (Units 76-100)", ja: "ステージ4: 神話・超越・GRE教養編 短文空所補充" }, 
                pool: eiken_1_fill_in_blank_questions.filter(q => {
                    const m = q.id.match(/_(\d+)$/);
                    const num = m ? parseInt(m[1], 10) : 1;
                    return num >= 16 && num <= 20;
                }) 
            },
            mock: { name: { en: "🏫 Grade 1: Full Mock Exam No.1", ja: "🏫 1級: 本番形式 模擬試験 No.1" }, pool: [...eiken1_mock1_vocab, ...eiken1_mock1_grammar_reading, ...eiken1_mock1_listening], isMockTest: true, price: 1500 },
            eiken1_vocab_mock: { name: { en: "🏫 Grade 1: Part 1 Vocab Mock", ja: "🏫 1級: 大問1 語句空所補充 (模擬)" }, pool: eiken1_mock1_vocab, price: 0 },
            eiken1_reading_mock: { name: { en: "🏫 Grade 1: Reading Mock", ja: "🏫 1級: 大問2&3 長文読解 (模擬)" }, pool: eiken1_mock1_grammar_reading, price: 0 },
            eiken1_listening_mock: { name: { en: "🏫 Grade 1: Listening Mock", ja: "🏫 1級: リスニング (模擬)" }, pool: eiken1_mock1_listening, price: 0 }
        }
    },
    eiken_pre1: {
        name: { en: "🏫 Eiken Grade Pre-1 [NEW]", ja: "🏫 英検準1級 [NEW]" },
        categories: {
            all: { name: { en: "All Topics (Mixed)", ja: "総合テスト" }, pool: eiken_pre1_all_questions },
            stage1_vocab: { name: { en: "Stage 1: Core Vocab (1-100)", ja: "ステージ1: 合格コア・基礎編 単語クイズ" }, pool: eiken_pre1_vocab_questions.slice(0, 100) },
            stage1_fill_in: { name: { en: "Stage 1: Core Fill-in (1-100)", ja: "ステージ1: 合格コア・基礎編 空所補充" }, pool: eiken_pre1_fill_in_blank_questions.slice(0, 100) },
            stage2_vocab: { name: { en: "Stage 2: Core Vocab (101-200)", ja: "ステージ2: 合格コア・発展編 単語クイズ" }, pool: eiken_pre1_vocab_questions.slice(100, 200) },
            stage2_fill_in: { name: { en: "Stage 2: Core Fill-in (101-200)", ja: "ステージ2: 合格コア・発展編 空所補充" }, pool: eiken_pre1_fill_in_blank_questions.slice(100, 200) },
            stage3_vocab: { name: { en: "Stage 3: Standard Vocab (201-300)", ja: "ステージ3: 実力養成・中堅突破編 単語クイズ" }, pool: eiken_pre1_vocab_questions.slice(200, 300) },
            stage3_fill_in: { name: { en: "Stage 3: Standard Fill-in (201-300)", ja: "ステージ3: 実力養成・中堅突破編 空所補充" }, pool: eiken_pre1_fill_in_blank_questions.slice(200, 300) },
            stage4_vocab: { name: { en: "Stage 4: Standard Vocab (301-400)", ja: "ステージ4: 実力養成・上位安定編 単語クイズ" }, pool: eiken_pre1_vocab_questions.slice(300, 400) },
            stage4_fill_in: { name: { en: "Stage 4: Standard Fill-in (301-400)", ja: "ステージ4: 実力養成・上位安定編 空所補充" }, pool: eiken_pre1_fill_in_blank_questions.slice(300, 400) },
            stage5_vocab: { name: { en: "Stage 5: Advanced Vocab (401-500)", ja: "ステージ5: 極限突破・難関語彙編 単語クイズ" }, pool: eiken_pre1_vocab_questions.slice(400, 500) },
            stage5_fill_in: { name: { en: "Stage 5: Advanced Fill-in (401-500)", ja: "ステージ5: 極限突破・難関語彙編 空所補充" }, pool: eiken_pre1_fill_in_blank_questions.slice(400, 500) },
            mock: { name: { en: "🏫 Grade Pre-1: Full Mock Exam No.1", ja: "🏫 準1級: 本番形式 模擬試験 No.1" }, pool: [...eikenpre1_mock1_vocab, ...eikenpre1_mock1_grammar_reading, ...eikenpre1_mock1_listening], isMockTest: true, price: 1000 },
            eikenpre1_vocab_mock: { name: { en: "🏫 Grade Pre-1: Part 1 Vocab Mock", ja: "🏫 準1級: 大問1 語句空所補充 (模擬)" }, pool: eikenpre1_mock1_vocab, price: 0 },
            eikenpre1_reading_mock: { name: { en: "🏫 Grade Pre-1: Reading Mock", ja: "🏫 準1級: 大問2&3 長文読解 (模擬)" }, pool: eikenpre1_mock1_grammar_reading, price: 0 },
            eikenpre1_listening_mock: { name: { en: "🏫 Grade Pre-1: Listening Mock", ja: "🏫 準1級: リスニング (模擬)" }, pool: eikenpre1_mock1_listening, price: 0 }
        }
    },
    eiken_2: {
        name: { en: "🏫 Eiken Grade 2 [NEW]", ja: "🏫 英検2級 [NEW]" },
        categories: {
            all: { name: { en: "All Topics (Mixed)", ja: "総合テスト" }, pool: eiken_2_all_questions },
            stage1_vocab: { name: { en: "Stage 1: Core Vocab (1-110)", ja: "ステージ1: 合格コア・最頻出編 単語クイズ" }, pool: eiken_2_vocab_questions.slice(0, 110) },
            stage1_fill_in: { name: { en: "Stage 1: Core Fill-in (1-220)", ja: "ステージ1: 合格コア・最頻出編 空所補充" }, pool: eiken_2_fill_in_blank_questions.slice(0, 220) },
            stage2_vocab: { name: { en: "Stage 2: Core Vocab (111-220)", ja: "ステージ2: 合格コア・必須語彙編 単語クイズ" }, pool: eiken_2_vocab_questions.slice(110, 220) },
            stage2_fill_in: { name: { en: "Stage 2: Core Fill-in (221-440)", ja: "ステージ2: 合格コア・必須語彙編 空所補充" }, pool: eiken_2_fill_in_blank_questions.slice(220, 440) },
            stage3_vocab: { name: { en: "Stage 3: Standard Vocab (221-330)", ja: "ステージ3: 実力養成・重要編 単語クイズ" }, pool: eiken_2_vocab_questions.slice(220, 330) },
            stage3_fill_in: { name: { en: "Stage 3: Standard Fill-in (441-660)", ja: "ステージ3: 実力養成・重要編 空所補充" }, pool: eiken_2_fill_in_blank_questions.slice(440, 660) },
            stage4_vocab: { name: { en: "Stage 4: Standard Vocab (331-440)", ja: "ステージ4: 実力養成・応用編 単語クイズ" }, pool: eiken_2_vocab_questions.slice(330, 440) },
            stage4_fill_in: { name: { en: "Stage 4: Standard Fill-in (661-880)", ja: "ステージ4: 実力養成・応用編 空所補充" }, pool: eiken_2_fill_in_blank_questions.slice(660, 880) },
            stage5_vocab: { name: { en: "Stage 5: Advanced Vocab (441-546)", ja: "ステージ5: 極限突破・難関制覇編 単語クイズ" }, pool: eiken_2_vocab_questions.slice(440, 546) },
            stage5_fill_in: { name: { en: "Stage 5: Advanced Fill-in (881-1092)", ja: "ステージ5: 極限突破・難関制覇編 空所補充" }, pool: eiken_2_fill_in_blank_questions.slice(880, 1092) },
            mock: { name: { en: "🏫 Grade 2: Full Mock Exam", ja: "🏫 2級: 本番形式 模擬試験" }, pool: [...eiken2_mock1_vocab, ...eiken2_mock1_grammar_reading, ...eiken2_mock1_listening], isMockTest: true, price: 0 },
            eiken2_vocab_mock: { name: { en: "🏫 Grade 2: Part 1 Vocab Mock", ja: "🏫 2級: 大問1 語句空所補充 (模擬)" }, pool: eiken2_mock1_vocab, price: 0 },
            eiken2_cloze_mock: { name: { en: "🏫 Grade 2: Part 2 Cloze Mock", ja: "🏫 2級: 大問2 長文の空所補充 (模擬)" }, pool: eiken2_mock1_grammar_reading.filter(q => q.taskLabel && q.taskLabel.includes('大問2')), price: 0 },
            eiken2_reading_mock: { name: { en: "🏫 Grade 2: Part 3 Reading Mock", ja: "🏫 2級: 大問3 長文の内容一致 (模擬)" }, pool: eiken2_mock1_grammar_reading.filter(q => q.taskLabel && q.taskLabel.includes('大問3')), price: 0 },
            eiken2_listening_p1_mock: { name: { en: "🏫 Grade 2: Listening Part 1", ja: "🏫 2級: リスニング 第1部 会話文 (模擬)" }, pool: eiken2_mock1_listening.filter(q => q.taskLabel && q.taskLabel.includes('第1部')), price: 0 },
            eiken2_listening_p2_mock: { name: { en: "🏫 Grade 2: Listening Part 2", ja: "🏫 2級: リスニング 第2部 英文読解 (模擬)" }, pool: eiken2_mock1_listening.filter(q => q.taskLabel && q.taskLabel.includes('第2部')), price: 0 }
        }
    },
    eiken_pre2: {
        name: { en: "🏫 Eiken Grade Pre-2 [NEW]", ja: "🏫 英検準2級 [NEW]" },
        categories: {
            all: { name: { en: "All Topics (Mixed)", ja: "総合テスト" }, pool: eiken_pre2_all_questions },
            stage1_vocab: { name: { en: "Stage 1: Core Vocab (1-200)", ja: "ステージ1: 合格コア・最頻出基礎編 単語クイズ" }, pool: eiken_pre2_vocab_questions.slice(0, 200) },
            stage1_fill_in: { name: { en: "Stage 1: Core Fill-in (1-400)", ja: "ステージ1: 合格コア・最頻出基礎編 空所補充" }, pool: eiken_pre2_fill_in_blank_questions.slice(0, 400) },
            stage2_vocab: { name: { en: "Stage 2: Core Vocab (201-400)", ja: "ステージ2: 合格コア・頻出基本編 単語クイズ" }, pool: eiken_pre2_vocab_questions.slice(200, 400) },
            stage2_fill_in: { name: { en: "Stage 2: Core Fill-in (401-800)", ja: "ステージ2: 合格コア・頻出基本編 空所補充" }, pool: eiken_pre2_fill_in_blank_questions.slice(400, 800) },
            stage3_vocab: { name: { en: "Stage 3: Core Vocab (401-600)", ja: "ステージ3: 合格コア・重要語彙編 単語クイズ" }, pool: eiken_pre2_vocab_questions.slice(400, 600) },
            stage3_fill_in: { name: { en: "Stage 3: Core Fill-in (801-1200)", ja: "ステージ3: 合格コア・重要語彙編 空所補充" }, pool: eiken_pre2_fill_in_blank_questions.slice(800, 1200) },
            stage4_vocab: { name: { en: "Stage 4: Standard Vocab (601-800)", ja: "ステージ4: 実力養成・読解基礎編 単語クイズ" }, pool: eiken_pre2_vocab_questions.slice(600, 800) },
            stage4_fill_in: { name: { en: "Stage 4: Standard Fill-in (1201-1600)", ja: "ステージ4: 実力養成・読解基礎編 空所補充" }, pool: eiken_pre2_fill_in_blank_questions.slice(1200, 1600) },
            stage5_vocab: { name: { en: "Stage 5: Standard Vocab (801-1000)", ja: "ステージ5: 実力養成・中堅突破編 単語クイズ" }, pool: eiken_pre2_vocab_questions.slice(800, 1000) },
            stage5_fill_in: { name: { en: "Stage 5: Standard Fill-in (1601-2000)", ja: "ステージ5: 実力養成・中堅突破編 空所補充" }, pool: eiken_pre2_fill_in_blank_questions.slice(1600, 2000) },
            stage6_vocab: { name: { en: "Stage 6: Standard Vocab (1001-1200)", ja: "ステージ6: 実力養成・表現力向上編 単語クイズ" }, pool: eiken_pre2_vocab_questions.slice(1000, 1200) },
            stage6_fill_in: { name: { en: "Stage 6: Standard Fill-in (2001-2400)", ja: "ステージ6: 実力養成・表現力向上編 空所補充" }, pool: eiken_pre2_fill_in_blank_questions.slice(2000, 2400) },
            stage7_vocab: { name: { en: "Stage 7: Standard Vocab (1201-1400)", ja: "ステージ7: 実力養成・応用編 単語クイズ" }, pool: eiken_pre2_vocab_questions.slice(1200, 1400) },
            stage7_fill_in: { name: { en: "Stage 7: Standard Fill-in (2401-2800)", ja: "ステージ7: 実力養成・応用編 空所補充" }, pool: eiken_pre2_fill_in_blank_questions.slice(2400, 2800) },
            stage8_vocab: { name: { en: "Stage 8: Standard Vocab (1401-1600)", ja: "ステージ8: 実力養成・上位安定編 単語クイズ" }, pool: eiken_pre2_vocab_questions.slice(1400, 1600) },
            stage8_fill_in: { name: { en: "Stage 8: Standard Fill-in (2801-3200)", ja: "ステージ8: 実力養成・上位安定編 空所補充" }, pool: eiken_pre2_fill_in_blank_questions.slice(2800, 3200) },
            stage9_vocab: { name: { en: "Stage 9: Advanced Vocab (1601-1800)", ja: "ステージ9: 極限突破・難関制覇編 単語クイズ" }, pool: eiken_pre2_vocab_questions.slice(1600, 1800) },
            stage9_fill_in: { name: { en: "Stage 9: Advanced Fill-in (3201-3600)", ja: "ステージ9: 極限突破・難関制覇編 空所補充" }, pool: eiken_pre2_fill_in_blank_questions.slice(3200, 3600) },
            stage10_vocab: { name: { en: "Stage 10: Advanced Vocab (1801-1979)", ja: "ステージ10: 極限突破・満点対策編 単語クイズ" }, pool: eiken_pre2_vocab_questions.slice(1800, 1979) },
            stage10_fill_in: { name: { en: "Stage 10: Advanced Fill-in (3601-3958)", ja: "ステージ10: 極限突破・満点対策編 空所補充" }, pool: eiken_pre2_fill_in_blank_questions.slice(3600, 3958) },
            mock: { name: { en: "🏫 Grade Pre-2: Full Mock Exam", ja: "🏫 準2級: 本番形式 模擬試験" }, pool: [...eikenpre2_mock1_vocab, ...eikenpre2_mock1_listening], isMockTest: true, price: 0 },
            eikenpre2_vocab_mock: { name: { en: "🏫 Grade Pre-2: Part 1 Vocab Mock", ja: "🏫 準2級: 大問1 語句空所補充 (模擬)" }, pool: eikenpre2_mock1_vocab, price: 0 },
            eikenpre2_listening_mock: { name: { en: "🏫 Grade Pre-2: Listening Mock", ja: "🏫 準2級: リスニング (模擬)" }, pool: eikenpre2_mock1_listening, price: 0 }
        }
    },
    eiken_3: {
        name: { en: "🏫 Eiken Grade 3 [NEW]", ja: "🏫 英検3級 [NEW]" },
        categories: {
            all: { name: { en: "All Topics (Mixed)", ja: "総合テスト" }, pool: [...eiken3_all_vocab_questions, ...eiken3_mock1_grammar, ...eiken3_mock1_reading, ...eiken3_mock1_listening] },
            eiken3_syntax: { name: { en: "Sentence Builder", ja: "3級 並べ替え問題（文型）" }, pool: eiken3_mock1_grammar },
            eiken3_reading: { name: { en: "Reading Comprehension", ja: "3級 長文読解" }, pool: eiken3_mock1_reading },
            eiken3_listening_p1: { name: { en: "Grade 3: Listening Part 1", ja: "3級: リスニング 第1部 (会話の応答文選択)" }, pool: eiken3_mock1_listening.filter(q => q.taskLabel && q.taskLabel.includes('第1部')) },
            eiken3_listening_p2: { name: { en: "Grade 3: Listening Part 2", ja: "3級: リスニング 第2部 (会話の質問選択)" }, pool: eiken3_mock1_listening.filter(q => q.taskLabel && q.taskLabel.includes('第2部')) },
            eiken3_listening_p3: { name: { en: "Grade 3: Listening Part 3", ja: "3級: リスニング 第3部 (英文の質問選択)" }, pool: eiken3_mock1_listening.filter(q => q.taskLabel && q.taskLabel.includes('第3部')) },
            eiken3_mock: { name: { en: "Grade 3: Full Mock Exam", ja: "3級: 本番形式 模擬試験" }, pool: [...eiken3_mock1_grammar, ...eiken3_mock1_reading, ...eiken3_mock1_listening], isMockTest: true, price: 0 },
            // === 英検3級 (Eiken Grade 3) 10ユニット完全編成 ===
            eiken3_vocab_u1: { name: { en: "Unit 1: Advanced Nouns", ja: "3級 単語 Unit 1: 重要な名詞" }, pool: eiken3_all_vocab_questions.filter(q => q.taskLabel && q.taskLabel.includes('Unit 7:')) },
            eiken3_vocab_u2: { name: { en: "Unit 2: Advanced Verbs 1", ja: "3級 単語 Unit 2: 重要な動詞 1" }, pool: eiken3_all_vocab_questions.filter(q => q.taskLabel && q.taskLabel.includes('Unit 2:')) },
            eiken3_vocab_u3: { name: { en: "Unit 3: Adjectives & Adverbs 1", ja: "3級 単語 Unit 3: 形容詞と副詞 1" }, pool: eiken3_all_vocab_questions.filter(q => q.taskLabel && q.taskLabel.includes('Unit 3:')) },
            eiken3_vocab_u4: { name: { en: "Unit 4: Idioms & Phrases 1", ja: "3級 単語 Unit 4: 頻出熟語 1" }, pool: eiken3_all_vocab_questions.filter(q => q.taskLabel && q.taskLabel.includes('Unit 4:')) },
            eiken3_vocab_u5: { name: { en: "Unit 5: Idioms & Phrases 2", ja: "3級 単語 Unit 5: 頻出熟語 2" }, pool: eiken3_all_vocab_questions.filter(q => q.taskLabel && q.taskLabel.includes('Unit 5:')) },
            eiken3_vocab_u6: { name: { en: "Unit 6: Advanced Verbs 2", ja: "3級 単語 Unit 6: 重要な動詞 2" }, pool: eiken3_all_vocab_questions.filter(q => q.taskLabel && q.taskLabel.includes('Unit 8:')) },
            eiken3_vocab_u7: { name: { en: "Unit 7: Advanced Verbs 3", ja: "3級 単語 Unit 7: 重要な動詞 3" }, pool: eiken3_all_vocab_questions.filter(q => q.taskLabel && q.taskLabel.includes('Unit 9:')) },
            eiken3_vocab_u8: { name: { en: "Unit 8: Essential Adjectives", ja: "3級 単語 Unit 8: 必須形容詞" }, pool: eiken3_all_vocab_questions.filter(q => q.taskLabel && q.taskLabel.includes('Unit 10:')) },
            eiken3_vocab_u9: { name: { en: "Unit 9: Idioms & Phrases 3", ja: "3級 単語 Unit 9: 頻出熟語 3" }, pool: eiken3_all_vocab_questions.filter(q => q.taskLabel && q.taskLabel.includes('Unit 11:')) },
            eiken3_vocab_u10: { name: { en: "Unit 10: Conversational Expressions", ja: "3級 単語 Unit 10: 日常会話表現" }, pool: eiken3_all_vocab_questions.filter(q => q.taskLabel && q.taskLabel.includes('Unit 12:')) }
        }
    },
    eiken_4: {
        name: { en: "🏫 Eiken Grade 4 [NEW]", ja: "🏫 英検4級 [NEW]" },
        categories: {
            all: { name: { en: "All Topics (Mixed)", ja: "総合テスト" }, pool: [...eiken4_all_vocab_questions, ...eiken4_mock1_conversation, ...eiken4_mock1_syntax, ...eiken4_mock1_listening] },
            eiken4_conversation: { name: { en: "Conversation Practice", ja: "4級 会話文穴埋め問題" }, pool: eiken4_mock1_conversation },
            eiken4_syntax: { name: { en: "Sentence Builder (Word Order)", ja: "4級 語句整序（並べ替え）" }, pool: eiken4_mock1_syntax },
            eiken4_listening: { name: { en: "Listening Master (75 Questions)", ja: "4級 リスニング（模擬問題75選）" }, pool: eiken4_mock1_listening },

            // === 英検4級 (Eiken Grade 4) ===
            eiken4_vocab_u1: { name: { en: "Unit 1: Verbs (Past & Future)", ja: "4級 単語 Unit 1: 過去と未来の動詞" }, pool: eiken4_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 1:')) },
            eiken4_vocab_u2: { name: { en: "Unit 2: Irregular Verbs", ja: "4級 単語 Unit 2: 不規則動詞" }, pool: eiken4_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 2:')) },
            eiken4_vocab_u3: { name: { en: "Unit 3: Daily Chores", ja: "4級 単語 Unit 3: 家事と日常生活" }, pool: eiken4_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 3:')) },
            eiken4_vocab_u4: { name: { en: "Unit 4: Hobbies & Ent.", ja: "4級 単語 Unit 4: 趣味と娯楽" }, pool: eiken4_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 4:')) },
            eiken4_vocab_u5: { name: { en: "Unit 5: School Life", ja: "4級 単語 Unit 5: 学校生活と教科" }, pool: eiken4_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 5:')) },
            eiken4_vocab_u6: { name: { en: "Unit 6: Health & Body", ja: "4級 単語 Unit 6: 健康、体、感情" }, pool: eiken4_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 6:')) },
            eiken4_vocab_u7: { name: { en: "Unit 7: Places & Dir.", ja: "4級 単語 Unit 7: 街、場所、道案内" }, pool: eiken4_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 7:')) },
            eiken4_vocab_u8: { name: { en: "Unit 8: Shopping & Food", ja: "4級 単語 Unit 8: 買い物、お金、食べ物" }, pool: eiken4_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 8:')) },
            eiken4_vocab_u9: { name: { en: "Unit 9: Nature & Weather", ja: "4級 単語 Unit 9: 自然、天気、季節" }, pool: eiken4_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 9:')) },
            eiken4_vocab_u10: { name: { en: "Unit 10: Important Adj.", ja: "4級 単語 Unit 10: 重要な形容詞" }, pool: eiken4_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 10:')) },
            eiken4_vocab_u11: { name: { en: "Unit 11: Adv. & Prep.", ja: "4級 単語 Unit 11: 副詞と前置詞" }, pool: eiken4_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 11:')) },
            eiken4_vocab_u12: { name: { en: "Unit 12: Conjunctions", ja: "4級 単語 Unit 12: 接続詞と熟語" }, pool: eiken4_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 12:')) },
            eiken4_vocab_u13: { name: { en: "Unit 13: Essential Additions", ja: "4級 単語 Unit 13: 必須追加単語" }, pool: eiken4_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 13:')) },

        }
    },
    eiken_5: {
        name: { en: "🏫 Eiken Grade 5", ja: "🏫 英検5級" },
        categories: {
            all: { name: { en: "All Topics (Mixed)", ja: "総合テスト" }, pool: [...eiken5_all_vocab_questions, ...eiken5_mock1_vocab, ...eiken5_mock1_conversation, ...eiken5_mock1_syntax, ...eiken5_mock1_listening] },

            // === 英検5級 (Eiken Grade 5) ===
            eiken5_vocab_u1: { name: { en: "Unit 1: Pronouns", ja: "5級 単語 Unit 1: 代名詞" }, pool: eiken5_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 1:')) },
            eiken5_vocab_u2: { name: { en: "Unit 2: Family & People", ja: "5級 単語 Unit 2: 家族と人" }, pool: eiken5_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 2:')) },
            eiken5_vocab_u3: { name: { en: "Unit 3: Numbers & Time", ja: "5級 単語 Unit 3: 数字と時間" }, pool: eiken5_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 3:')) },
            eiken5_vocab_u4: { name: { en: "Unit 4: Colors & Body Parts", ja: "5級 単語 Unit 4: 色と体" }, pool: eiken5_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 4:')) },
            eiken5_vocab_u5: { name: { en: "Unit 5: Food & Drinks", ja: "5級 単語 Unit 5: 食べ物と飲み物" }, pool: eiken5_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 5:')) },
            eiken5_vocab_u6: { name: { en: "Unit 6: School & Study", ja: "5級 単語 Unit 6: 学校と勉強" }, pool: eiken5_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 6:')) },
            eiken5_vocab_u7: { name: { en: "Unit 7: Home & Daily Life", ja: "5級 単語 Unit 7: 家と日常生活" }, pool: eiken5_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 7:')) },
            eiken5_vocab_u8: { name: { en: "Unit 8: Nature & Animals", ja: "5級 単語 Unit 8: 自然と動物" }, pool: eiken5_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 8:')) },
            eiken5_vocab_u9: { name: { en: "Unit 9: Basic Verbs 1", ja: "5級 単語 Unit 9: 基本動詞1" }, pool: eiken5_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 9:')) },
            eiken5_vocab_u10: { name: { en: "Unit 10: Basic Verbs 2", ja: "5級 単語 Unit 10: 基本動詞2" }, pool: eiken5_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 10:')) },
            eiken5_vocab_u11: { name: { en: "Unit 11: Adjectives", ja: "5級 単語 Unit 11: 形容詞" }, pool: eiken5_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 11:')) },
            eiken5_vocab_u12: { name: { en: "Unit 12: Question Words & Prep", ja: "5級 単語 Unit 12: 疑問詞・前置詞" }, pool: eiken5_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 12:')) },
            eiken5_vocab_u13: { name: { en: "Unit 13: Essential Additions", ja: "5級 単語 Unit 13: 必須追加単語" }, pool: eiken5_all_vocab_questions.filter(q => q.taskLabel.includes('Unit 13:')) },
            eiken5_vocab_u14: { name: { en: "Unit 14: Basic Verbs 3", ja: "5級 単語 Unit 14: 基本動詞3" }, pool: eiken5_all_vocab_questions.filter(q => q.taskLabel && q.taskLabel.includes('Unit 14:')) },
            eiken5_vocab_u15: { name: { en: "Unit 15: Classroom & House Objects", ja: "5級 単語 Unit 15: 身の回りのモノ・文房具" }, pool: eiken5_all_vocab_questions.filter(q => q.taskLabel && q.taskLabel.includes('Unit 15:')) },
            eiken5_vocab_u16: { name: { en: "Unit 16: Days & Time Extensions", ja: "5級 単語 Unit 16: 時間・カレンダーの実践" }, pool: eiken5_all_vocab_questions.filter(q => q.taskLabel && q.taskLabel.includes('Unit 16:')) },
            eiken5_vocab_u17: { name: { en: "Unit 17: Vehicles & Public Places", ja: "5級 単語 Unit 17: 乗り物と街の建物" }, pool: eiken5_all_vocab_questions.filter(q => q.taskLabel && q.taskLabel.includes('Unit 17:')) },
            eiken5_vocab_u18: { name: { en: "Unit 18: Greetings & Small Talk", ja: "5級 単語 Unit 18: 日常の挨拶と表現" }, pool: eiken5_all_vocab_questions.filter(q => q.taskLabel && q.taskLabel.includes('Unit 18:')) },
            eiken5_vocab_u19: { name: { en: "Unit 19: Grammar Helpers", ja: "5級 単語 Unit 19: 代名詞・所有格の応用" }, pool: eiken5_all_vocab_questions.filter(q => q.taskLabel && q.taskLabel.includes('Unit 19:')) },
            eiken5_vocab_u20: { name: { en: "Unit 20: Common Adjectives 2", ja: "5級 単語 Unit 20: よく使う形容詞 2" }, pool: eiken5_all_vocab_questions.filter(q => q.taskLabel && q.taskLabel.includes('Unit 20:')) },

            eiken5_vocab: { name: { en: "Grade 5: Short Phrases (大問1: 短文の語句空所補充)", ja: "5級: 大問1 短文の語句空所補充" }, pool: eiken5_mock1_vocab },
            eiken5_conversation: { name: { en: "Grade 5: Conversations (大問2: 会話文の文空所補充)", ja: "5級: 大問2 会話文の文空所補充" }, pool: eiken5_mock1_conversation },
            eiken5_syntax: { name: { en: "Grade 5: Word Order (大問3: 日本文付き短文の語句整序)", ja: "5級: 大問3 日本文付き短文の語句整序" }, pool: eiken5_mock1_syntax },
            eiken5_listening_p1: { name: { en: "Grade 5: Listening Part 1", ja: "5級: リスニング 第1部 (応答文)" }, pool: eiken5_mock1_listening.filter(q => q.taskLabel && q.taskLabel.includes('第1部')) },
            eiken5_listening_p2: { name: { en: "Grade 5: Listening Part 2", ja: "5級: リスニング 第2部 (会話)" }, pool: eiken5_mock1_listening.filter(q => q.taskLabel && q.taskLabel.includes('第2部')) },
            eiken5_listening_p3: { name: { en: "Grade 5: Listening Part 3", ja: "5級: リスニング 第3部 (短文)" }, pool: eiken5_mock1_listening.filter(q => q.taskLabel && q.taskLabel.includes('第3部')) },
            eiken5_mock: { name: { en: "Grade 5: Full Mock Exam", ja: "5級: 本番形式 模擬試験" }, pool: [...eiken5_mock1_vocab, ...eiken5_mock1_conversation, ...eiken5_mock1_syntax, ...eiken5_mock1_listening], isMockTest: true, price: 0 }
        }
    },
    grade_1: { name: { en: "🇺🇸 English (Grade 1) 🚧", ja: "🇺🇸 英語 (Grade 1) 🚧" }, adminOnly: true, requireAdmin: true, categories: { all: { name: { en: "All Topics", ja: "総合" }, pool: questionsGrade1 } } },
    demo_cpm_golden: {
        name: { en: "🌟 Pitch Demo (CPM Ad & Golden)", ja: "🌟 Pitch Demo (CPM Ad & Golden)" },
        categories: {
            all: { name: { en: "CPM & Golden Demo", ja: "CPM & Golden Demo" }, pool: demoCPMGoldenData }
        }
    },
    english_conversation: {
        name: { en: "🇺🇸 Practical English", ja: "🇺🇸 ゼロから話せる英会話" },
        categories: {
            all: { name: { en: "All Topics", ja: "総合テスト" }, pool: english_all },
            lv1_u1: { name: { en: "Lv 1 Unit 1: Alphabet & Pronunciation", ja: "Lv 1 Unit 1: アルファベットと発音" }, pool: eng_lv1_u1 },
            lv1_u2: { name: { en: "Lv 1 Unit 2: Colors, Numbers, Basic Words", ja: "Lv 1 Unit 2: 色・数字・基本の単語" }, pool: eng_lv1_u2 },
            lv2_u1: { name: { en: "Lv 2 Unit 1: Intro & Magic Questions", ja: "Lv 2 Unit 1: 自己紹介と魔法の質問" }, pool: eng_lv2_u1 },
            lv2_u2: { name: { en: "Lv 2 Unit 2: Cafe & Restaurant", ja: "Lv 2 Unit 2: カフェ・レストランでのサバイバル" }, pool: eng_lv2_u2 },
            lv2_u3: { name: { en: "Lv 2 Unit 3: City Walk & Shopping", ja: "Lv 2 Unit 3: 街歩きと買い物" }, pool: eng_lv2_u3 }
        }
    },
    toeic_reading: {
        name: { en: "📈 TOEIC Reading (Gamified)", ja: "📈 TOEIC Reading (特化型コース)" },
        categories: {
            all: {
                name: { en: "All Levels", ja: "全レベル総合" },
                pool: [],
                loadPool: () => Promise.all([
                    import('./data/courses/toeic_reading/level_500_p5.js'),
                    import('./data/courses/toeic_reading/level_500_p6.js'),
                    import('./data/courses/toeic_reading/level_500_p7.js'),
                    import('./data/courses/toeic_reading/level_500_p5_v2.js'),
                    import('./data/courses/toeic_reading/level_500_p6_v2.js'),
                    import('./data/courses/toeic_reading/level_500_p7_v2.js'),
                    import('./data/courses/toeic_reading/level_600_p5.js'),
                    import('./data/courses/toeic_reading/level_600_p6.js'),
                    import('./data/courses/toeic_reading/level_600_p7.js'),
                    import('./data/courses/toeic_reading/level_600_p5_v2.js'),
                    import('./data/courses/toeic_reading/level_600_p6_v2.js'),
                    import('./data/courses/toeic_reading/level_600_p7_v2.js'),
                    import('./data/courses/toeic_reading/level_700_p5.js'),
                    import('./data/courses/toeic_reading/level_700_p6.js'),
                    import('./data/courses/toeic_reading/level_700_p7.js'),
                    import('./data/courses/toeic_reading/level_700_p5_v2.js'),
                    import('./data/courses/toeic_reading/level_700_p6_v2.js'),
                    import('./data/courses/toeic_reading/level_700_p7_v2.js'),
                    import('./data/courses/toeic_reading/level_800_p5.js'),
                    import('./data/courses/toeic_reading/level_800_p6.js'),
                    import('./data/courses/toeic_reading/level_800_p7.js'),
                    import('./data/courses/toeic_reading/level_800_p5_v2.js'),
                    import('./data/courses/toeic_reading/level_800_p6_v2.js'),
                    import('./data/courses/toeic_reading/level_800_p7_v2.js'),
                    import('./data/courses/toeic_reading/level_900_p5.js'),
                    import('./data/courses/toeic_reading/level_900_p6.js'),
                    import('./data/courses/toeic_reading/level_900_p7.js'),
                    import('./data/courses/toeic_reading/level_900_p5_v2.js'),
                    import('./data/courses/toeic_reading/level_900_p6_v2.js'),
                    import('./data/courses/toeic_reading/level_900_p7_v2.js')
                ]).then(modules => modules.flatMap(m => [
                    ...(m.part5_unit1 || []),
                    ...(m.part6_unit1 || []),
                    ...(m.part7_unit1 || [])
                ]))
            },
            // === Level 500 ===
            level_500_p5_v1: {
                name: { en: "🥚 Target 500【Part 5】Vol. 1", ja: "🥚 TOEIC目標500点【Part 5】Vol. 1" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_500_p5.js').then(m => m.part5_unit1),
                idPrefix: "toeic_500_p5_",
                excludeString: "_f",
                totalItems: 52
            },
            level_500_p5_v1_secret: {
                name: { en: "🥚🔥 Target 500【Part 5】Vol. 1 Advanced", ja: "🥚🔥 TOEIC目標500点【Part 5 発展】Vol. 1" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_500_p5.js').then(m => {
                    return m.part5_unit1.reduce((acc, q) => {
                        if (q.distractors) {
                            Object.values(q.distractors).forEach(d => {
                                if (d.followUpQuestion) acc.push(d.followUpQuestion);
                            });
                        }
                        return acc;
                    }, []);
                }),
                idPrefix: "toeic_500_p5_",
                requireString: "_f",
                totalItems: 52,
                isSecret: true
            },
            level_500_p5_v2: {
                name: { en: "🥚 Target 500【Part 5】Vol. 2", ja: "🥚 TOEIC目標500点【Part 5】Vol. 2" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_500_p5_v2.js').then(m => m.part5_unit1),
                idPrefix: "toeic_500_p5_v2_",
                excludeString: "_f",
                totalItems: 1
            },
            level_500_p6_v1: {
                name: { en: "🥚 Target 500【Part 6】Vol. 1", ja: "🥚 TOEIC目標500点【Part 6】Vol. 1" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_500_p6.js').then(m => m.part6_unit1),
                idPrefix: "toeic_500_p6_",
                totalItems: 64
            },
            level_500_p6_v2: {
                name: { en: "🥚 Target 500【Part 6】Vol. 2", ja: "🥚 TOEIC目標500点【Part 6】Vol. 2" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_500_p6_v2.js').then(m => m.part6_unit1),
                idPrefix: "toeic_500_p6_v2_",
                totalItems: 4
            },
            level_500_p7_v1: {
                name: { en: "🥚 Target 500【Part 7】Vol. 1", ja: "🥚 TOEIC目標500点【Part 7】Vol. 1" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_500_p7.js').then(m => m.part7_unit1),
                idPrefix: "toeic_500_p7_",
                totalItems: 5
            },
            level_500_p7_v2: {
                name: { en: "🥚 Target 500【Part 7】Vol. 2", ja: "🥚 TOEIC目標500点【Part 7】Vol. 2" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_500_p7_v2.js').then(m => m.part7_unit1),
                idPrefix: "toeic_500_p7_v2_",
                totalItems: 1
            },

            // === Level 600 ===
            level_600_p5_v1: {
                name: { en: "🐣 Target 600【Part 5】Vol. 1", ja: "🐣 TOEIC目標600点【Part 5】Vol. 1" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_600_p5.js').then(m => m.part5_unit1),
                idPrefix: "toeic_600_p5_",
                excludeString: "_f",
                totalItems: 50
            },
            level_600_p5_v1_secret: {
                name: { en: "🐣🔥 Target 600【Part 5】Vol. 1 Advanced", ja: "🐣🔥 TOEIC目標600点【Part 5 発展】Vol. 1" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_600_p5.js').then(m => {
                    return m.part5_unit1.reduce((acc, q) => {
                        if (q.distractors) {
                            Object.values(q.distractors).forEach(d => {
                                if (d.followUpQuestion) acc.push(d.followUpQuestion);
                            });
                        }
                        return acc;
                    }, []);
                }),
                idPrefix: "toeic_600_p5_",
                requireString: "_f",
                totalItems: 50,
                isSecret: true
            },
            level_600_p5_v2: {
                name: { en: "🐣 Target 600【Part 5】Vol. 2", ja: "🐣 TOEIC目標600点【Part 5】Vol. 2" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_600_p5_v2.js').then(m => m.part5_unit1),
                idPrefix: "toeic_600_p5_v2_",
                excludeString: "_f",
                totalItems: 1
            },
            level_600_p6_v1: {
                name: { en: "🐣 Target 600【Part 6】Vol. 1", ja: "🐣 TOEIC目標600点【Part 6】Vol. 1" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_600_p6.js').then(m => m.part6_unit1),
                idPrefix: "toeic_600_p6_",
                totalItems: 40
            },
            level_600_p6_v2: {
                name: { en: "🐣 Target 600【Part 6】Vol. 2", ja: "🐣 TOEIC目標600点【Part 6】Vol. 2" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_600_p6_v2.js').then(m => m.part6_unit1),
                idPrefix: "toeic_600_p6_v2_",
                totalItems: 4
            },
            level_600_p7_v1: {
                name: { en: "🐣 Target 600【Part 7】Vol. 1", ja: "🐣 TOEIC目標600点【Part 7】Vol. 1" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_600_p7.js').then(m => m.part7_unit1),
                idPrefix: "toeic_600_p7_",
                totalItems: 30
            },
            level_600_p7_v2: {
                name: { en: "🐣 Target 600【Part 7】Vol. 2", ja: "🐣 TOEIC目標600点【Part 7】Vol. 2" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_600_p7_v2.js').then(m => m.part7_unit1),
                idPrefix: "toeic_600_p7_v2_",
                totalItems: 1
            },

            // === Level 700 ===
            level_700_p5_v1: {
                name: { en: "🐥 Target 700【Part 5】Vol. 1", ja: "🐥 TOEIC目標700点【Part 5】Vol. 1" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_700_p5.js').then(m => m.part5_unit1),
                idPrefix: "toeic_700_p5_",
                excludeString: "_f",
                totalItems: 50
            },
            level_700_p5_v1_secret: {
                name: { en: "🐥🔥 Target 700【Part 5】Vol. 1 Advanced", ja: "🐥🔥 TOEIC目標700点【Part 5 発展】Vol. 1" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_700_p5.js').then(m => {
                    return m.part5_unit1.reduce((acc, q) => {
                        if (q.distractors) {
                            Object.values(q.distractors).forEach(d => {
                                if (d.followUpQuestion) acc.push(d.followUpQuestion);
                            });
                        }
                        return acc;
                    }, []);
                }),
                idPrefix: "toeic_700_p5_",
                requireString: "_f",
                totalItems: 50,
                isSecret: true
            },
            level_700_p5_v2: {
                name: { en: "🐥 Target 700【Part 5】Vol. 2", ja: "🐥 TOEIC目標700点【Part 5】Vol. 2" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_700_p5_v2.js').then(m => m.part5_unit1),
                idPrefix: "toeic_700_p5_v2_",
                excludeString: "_f",
                totalItems: 1
            },
            level_700_p6_v1: {
                name: { en: "🐥 Target 700【Part 6】Vol. 1", ja: "🐥 TOEIC目標700点【Part 6】Vol. 1" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_700_p6.js').then(m => m.part6_unit1),
                idPrefix: "toeic_700_p6_",
                totalItems: 40
            },
            level_700_p6_v2: {
                name: { en: "🐥 Target 700【Part 6】Vol. 2", ja: "🐥 TOEIC目標700点【Part 6】Vol. 2" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_700_p6_v2.js').then(m => m.part6_unit1),
                idPrefix: "toeic_700_p6_v2_",
                totalItems: 4
            },
            level_700_p7_v1: {
                name: { en: "🐥 Target 700【Part 7】Vol. 1", ja: "🐥 TOEIC目標700点【Part 7】Vol. 1" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_700_p7.js').then(m => m.part7_unit1),
                idPrefix: "toeic_700_p7_",
                totalItems: 30
            },
            level_700_p7_v2: {
                name: { en: "🐥 Target 700【Part 7】Vol. 2", ja: "🐥 TOEIC目標700点【Part 7】Vol. 2" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_700_p7_v2.js').then(m => m.part7_unit1),
                idPrefix: "toeic_700_p7_v2_",
                totalItems: 1
            },

            // === Level 800 ===
            level_800_p5_v1: {
                name: { en: "🦉 Target 800【Part 5】Vol. 1", ja: "🦉 TOEIC目標800点【Part 5】Vol. 1" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_800_p5.js').then(m => m.part5_unit1),
                idPrefix: "toeic_800_p5_",
                excludeString: "_f",
                totalItems: 50
            },
            level_800_p5_v1_secret: {
                name: { en: "🦉🔥 Target 800【Part 5】Vol. 1 Advanced", ja: "🦉🔥 TOEIC目標800点【Part 5 発展】Vol. 1" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_800_p5.js').then(m => {
                    return m.part5_unit1.reduce((acc, q) => {
                        if (q.distractors) {
                            Object.values(q.distractors).forEach(d => {
                                if (d.followUpQuestion) acc.push(d.followUpQuestion);
                            });
                        }
                        return acc;
                    }, []);
                }),
                idPrefix: "toeic_800_p5_",
                requireString: "_f",
                totalItems: 50,
                isSecret: true
            },
            level_800_p5_v2: {
                name: { en: "🦉 Target 800【Part 5】Vol. 2", ja: "🦉 TOEIC目標800点【Part 5】Vol. 2" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_800_p5_v2.js').then(m => m.part5_unit1),
                idPrefix: "toeic_800_p5_v2_",
                excludeString: "_f",
                totalItems: 1
            },
            level_800_p6_v1: {
                name: { en: "🦉 Target 800【Part 6】Vol. 1", ja: "🦉 TOEIC目標800点【Part 6】Vol. 1" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_800_p6.js').then(m => m.part6_unit1),
                idPrefix: "toeic_800_p6_",
                totalItems: 40
            },
            level_800_p6_v2: {
                name: { en: "🦉 Target 800【Part 6】Vol. 2", ja: "🦉 TOEIC目標800点【Part 6】Vol. 2" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_800_p6_v2.js').then(m => m.part6_unit1),
                idPrefix: "toeic_800_p6_v2_",
                totalItems: 4
            },
            level_800_p7_v1: {
                name: { en: "🦉 Target 800【Part 7】Vol. 1", ja: "🦉 TOEIC目標800点【Part 7】Vol. 1" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_800_p7.js').then(m => m.part7_unit1),
                idPrefix: "toeic_800_p7_",
                totalItems: 30
            },
            level_800_p7_v2: {
                name: { en: "🦉 Target 800【Part 7】Vol. 2", ja: "🦉 TOEIC目標800点【Part 7】Vol. 2" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_800_p7_v2.js').then(m => m.part7_unit1),
                idPrefix: "toeic_800_p7_v2_",
                totalItems: 1
            },

            // === Level 900 ===
            level_900_p5_v1: {
                name: { en: "🦅 Target 900【Part 5】Vol. 1", ja: "🦅 TOEIC目標900点【Part 5】Vol. 1" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_900_p5.js').then(m => m.part5_unit1),
                idPrefix: "toeic_900_p5_",
                excludeString: "_f",
                totalItems: 50
            },
            level_900_p5_v1_secret: {
                name: { en: "🦅🔥 Target 900【Part 5】Vol. 1 Advanced", ja: "🦅🔥 TOEIC目標900点【Part 5 発展】Vol. 1" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_900_p5.js').then(m => {
                    return m.part5_unit1.reduce((acc, q) => {
                        if (q.distractors) {
                            Object.values(q.distractors).forEach(d => {
                                if (d.followUpQuestion) acc.push(d.followUpQuestion);
                            });
                        }
                        return acc;
                    }, []);
                }),
                idPrefix: "toeic_900_p5_",
                requireString: "_f",
                totalItems: 50,
                isSecret: true
            },
            level_900_p5_v2: {
                name: { en: "🦅 Target 900【Part 5】Vol. 2", ja: "🦅 TOEIC目標900点【Part 5】Vol. 2" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_900_p5_v2.js').then(m => m.part5_unit1),
                idPrefix: "toeic_900_p5_v2_",
                excludeString: "_f",
                totalItems: 1
            },
            level_900_p6_v1: {
                name: { en: "🦅 Target 900【Part 6】Vol. 1", ja: "🦅 TOEIC目標900点【Part 6】Vol. 1" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_900_p6.js').then(m => m.part6_unit1),
                idPrefix: "toeic_900_p6_",
                totalItems: 40
            },
            level_900_p6_v2: {
                name: { en: "🦅 Target 900【Part 6】Vol. 2", ja: "🦅 TOEIC目標900点【Part 6】Vol. 2" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_900_p6_v2.js').then(m => m.part6_unit1),
                idPrefix: "toeic_900_p6_v2_",
                totalItems: 4
            },
            level_900_p7_v1: {
                name: { en: "🦅 Target 900【Part 7】Vol. 1", ja: "🦅 TOEIC目標900点【Part 7】Vol. 1" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_900_p7.js').then(m => m.part7_unit1),
                idPrefix: "toeic_900_p7_",
                totalItems: 32
            },
            level_900_p7_v2: {
                name: { en: "🦅 Target 900【Part 7】Vol. 2", ja: "🦅 TOEIC目標900点【Part 7】Vol. 2" },
                pool: [],
                loadPool: () => import('./data/courses/toeic_reading/level_900_p7_v2.js').then(m => m.part7_unit1),
                idPrefix: "toeic_900_p7_v2_",
                totalItems: 1
            }
        }
    }
};

// Post-process COURSES to attach masterPool for dynamic categories (like Kanji)
// This ensures that progress bars calculate Mastered count out of the total available pool, not just the random 10-item session pool.
if (COURSES.jlpt_n3 && COURSES.jlpt_n3.categories) {
    const categories = Object.values(COURSES.jlpt_n3.categories);
    for (let i = 0; i < categories.length; i++) {
        const cat = categories[i];
        if (cat && cat.targetTag && Array.isArray(kanjiMasterPool)) {
            const filtered = kanjiMasterPool.filter(function(k) {
                return k && k.tags && k.tags.includes(cat.targetTag);
            });
            cat.masterPool = filtered.map(function(q) {
                return Object.assign({}, q, { id: q.id + (cat.idSuffix || '') });
            });
        }
    }
}