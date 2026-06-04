export const getUiLang = (course) => {
    try {
        const stored = localStorage.getItem('user_ui_lang');
        if (stored === 'ja' || stored === 'en') return stored;
    } catch(e) {}
    try {
        const lang = navigator.language || navigator.languages?.[0] || '';
        if (lang.startsWith('ja')) return 'ja';
        if (lang.startsWith('en')) return 'en';
    } catch(e) {}
    if (course && (course.startsWith('jlpt') || course === 'speaking' || course === 'japanese_kana' || course === 'positive_japanese')) {
        return 'en';
    }
    return 'ja';
};

export const I18N = {
    study: { en: "Study", ja: "学習 (Study)" },
    exam: { en: "Exam", ja: "模擬試験" },
    profile: { en: "Profile", ja: "プロフィール" },
    admin: { en: "Admin", ja: "管理" },
    logout: { en: "Logout", ja: "ログアウト" },
    lesson_clear: { en: "LESSON CLEAR!", ja: "レッスンクリア！" },
    clear_desc: { 
        en: (n) => `Excellent! ${n} questions cleared.\nYour neural pathways are growing stronger! 🧠✨`,
        ja: (n) => `素晴らしい！${n}問クリアしました。\n脳の神経回路が確実に成長しています🧠✨`
    },
    next_lesson: { en: "🚀 Next Lesson", ja: "🚀 次のレッスンへ" },
    view_profile: { en: "📊 View Profile", ja: "📊 プロフィールを見る" },
    weakness_mode: { en: "⚔️ WEAKNESS TRAINING", ja: "⚔️ 弱点特訓モード" },
    sponsored_mode: { en: "🏆 SPONSORED", ja: "🏆 スポンサー" },
    replay: { en: "🔊 Replay", ja: "🔊 もう一度聞く" },
    hint: { en: "💡 Hint", ja: "💡 ヒント" },
    switch_kb: { en: "⌨️ Switch to Keyboard", ja: "⌨️ キーボード入力に切替" },
    switch_mc: { en: "🔘 Switch to Multiple Choice", ja: "🔘 4択モードに切替" },
    correct_ans: { en: "Correct: ", ja: "正解: " },
    your_ans: { en: "Your answer: ", ja: "あなたの解答: " },
    ask_ai: { en: "🤔 Ask AI to Review", ja: "🤔 AIに判定を頼む" },
    ai_thinking: { en: "AI Thinking...", ja: "AIが思考中..." },
    btn_next: { en: "Next ➔", ja: "次へ ➔" },
    press_enter: { en: "Press Enter to continue", ja: "Enterキーで次へ" },
    cog_profile: { en: "Cognitive Profile", ja: "学習プロファイル" },
    mastered_lbl: { en: "🧠 Mastered:", ja: "🧠 習得済み:" },
    total_xp_lbl: { en: "💰 Total G:", ja: "💰 総G:" },
    weak_bottle: { en: "Weakness Bottleneck", ja: "最大の弱点" },
    weak_desc: { en: "AI has detected this category as your primary cognitive bottleneck.", ja: "AIがこのカテゴリを現在の最大の弱点として検知しました。" },
    ai_mentor: { en: "👩‍🏫 AI Mentor Report", ja: "👩‍🏫 AI メンターレポート" },
    gen_report: { en: "🔄 Generate Report", ja: "🔄 レポートを生成" },
    analyzing: { en: "⏳ Analyzing...", ja: "⏳ 分析中..." },
    no_report: { en: "No report for this week yet. Click 'Generate Report' to get AI advice!", ja: "まだ今週のレポートがありません。「レポートを生成」ボタンを押してアドバイスをもらいましょう！" },
    mem_status: { en: "🧠 Memory Status", ja: "🧠 記憶の定着度" },
    tab_weak: { en: "⚠️ Needs Review", ja: "⚠️ 復習が必要" },
    tab_strong: { en: "🔥 Mastered", ja: "🔥 定着済み" },
    tab_unseen: { en: "🌱 Unseen", ja: "🌱 未学習" },
    start_weak: { en: "⚔️ Start Weakness Training", ja: "⚔️ 弱点特訓を開始" },
    no_data: { en: "No data available", ja: "データがありません" },
    exam_title_n5: { en: "JLPT N5 Mock Exam", ja: "JLPT N5 模擬試験" },
    exam_title_gen: { en: "Mock Exam", ja: "模擬試験" },
    time_limit: { en: "Time Limit:", ja: "制限時間:" },
    questions: { en: "Questions:", ja: "問題数:" },
    exam_desc_n5: { en: "(Includes Vocab, Grammar, Reading & Listening)", ja: "（語彙・文法・読解・聴解を含む完全構成）" },
    exam_desc_gen: { en: "(Comprehensive evaluation)", ja: "（全範囲の総合評価テスト）" },
    pass_marks: { en: "* Sectional pass marks apply (<30% fails)", ja: "※ 足切り（各セクション正答率30%未満で不合格）あり" },
    start_exam: { en: "🔥 Start Exam", ja: "🔥 試験を開始する" },
    exam_q_label: { en: "Question", ja: "問題" },
    listen_desc: { en: "Listen to the audio and select the correct option.", ja: "音声を聞いて、正しい選択肢を選んでください。" },
    listen_again: { en: "🔊 Listen Again", ja: "🔊 音声をもう一度聞く" },
    score: { en: "SCORE", ja: "スコア" },
    overall_rate: { en: "OVERALL RATE", ja: "総合正答率" },
    pass_level: { en: "Pass Level!", ja: "合格圏内！" },
    almost_there: { en: "Almost There!", ja: "あともう少し！" },
    failed_sec: { en: "* Passed overall, but failed a section (<30%).", ja: "※総合点はクリアしましたが、正答率30%未満のセクション（足切り）があります。" },
    sec_scores: { en: "📊 Section Scores", ja: "📊 分野別スコア" },
    ret_profile: { en: "Return to Profile", ja: "プロフィールに戻る" },
    words: { en: "words", ja: "単語" },
    counter_desc: { en: "Count these in Japanese:", ja: "正しい数え方を選んでください:"},
    syntax_desc: { en: "Choose the word that goes in the star (★):", ja: "星マーク（★）に入る言葉を選んでください:"},
    memory_recovery: { en: "🧠 Memory Recovery", ja: "🧠 今日の記憶回復グラフ" }, 
    forgot: { en: "Forgot...", ja: "忘却..." },
    type_analysis: { en: "📋 Question Type Analysis", ja: "📋 問題タイプ別分析" },
    time_taken_top3: { en: "⏳ Top 3 Most Time-Consuming", ja: "⏳ 時間がかかった問題 トップ3" },
    review_btn: { en: "Review", ja: "復習" },
    review_play: { en: "Play", ja: "再生する" },
    review_do: { en: "Review", ja: "復習する" },
    review_all: { en: "📝 Review All", ja: "📝 全問を復習する" },
    review_wrong: { en: "❌ Review Only Incorrect", ja: "❌ 間違えた問題だけ復習する" },
    review_fluke: { en: "🎯 Review Flukes (Flagged + Correct)", ja: "🎯 まぐれ当たり？ (フラグ＋正解) を復習" },
    review_flagged_wrong: { en: "🚩 Review Flagged Mistakes", ja: "🚩 迷って間違えた問題 (フラグ＋不正解) を復習" },
    retest_wrong: { en: "🔄 Retest Mistakes", ja: "🔄 間違いを再テスト" },
    return_results: { en: "⬅️ Return to Results", ja: "⬅️ 元の結果に戻る" },
    copy_results: { en: "📋 Copy Results", ja: "📋 結果をコピー" },
    copied_results: { en: "✅ Copied!", ja: "✅ コピーしました！" },
    minutes: { en: "m", ja: "分" },
    seconds: { en: "s", ja: "秒" },
    questions_count: { en: "Qs", ja: "問" },
    change_analysis: { en: "🔄 Answer Change Analysis", ja: "🔄 回答変更分析" },
    changed_questions: { en: "Changed answers", ja: "変更した問題" },
    changed_to_correct: { en: "✅ Changed to Correct", ja: "✅ 変更で正解に" },
    changed_to_wrong: { en: "⚠️ Changed to Incorrect", ja: "⚠️ 変更で不正解に" },
    trust_instincts: { en: "💡 Might be better to trust your first instinct!", ja: "💡 最初の直感を信じた方が良いかも！" }
};

export const I18N_SEC = {
    VOCAB: { en: 'Vocabulary', ja: '言語知識（文字・語彙）' },
    GRAMMAR: { en: 'Grammar', ja: '言語知識（文法）' },
    READING: { en: 'Reading', ja: '読解' },
    LISTENING: { en: 'Listening', ja: '聴解' },
    GENERAL: { en: 'General', ja: '総合問題' }
};
