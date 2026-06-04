import { n3_kanji_daily_basic } from './n3_kanji_daily_basic';
import { n3_kanji_daily_advanced } from './n3_kanji_daily_advanced';
import { n3_kanji_business_basic } from './n3_kanji_business_basic';
import { n3_kanji_business_advanced } from './n3_kanji_business_advanced';
import { n3_kanji_daily_master } from './n3_kanji_daily_master';
import { n3_kanji_business_master } from './n3_kanji_business_master';

// ==========================================
// N3 Kanji Pool & Dynamic Courses Definition
// ==========================================

export const kanjiMasterPool = [
    ...n3_kanji_daily_basic,
    ...n3_kanji_daily_advanced,
    ...n3_kanji_business_basic,
    ...n3_kanji_business_advanced,
    ...n3_kanji_daily_master,
    ...n3_kanji_business_master
];
