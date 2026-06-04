export const BADGES = [
    { id: 'first_steps', icon: '👣', name: 'First Steps', nameJa: '初めの一歩', condition: (ctx) => ctx.totalStudyDays >= 1, desc: 'Log in for the first time', descJa: '初めてログイン' },
    { id: 'three_days', icon: '🌱', name: 'Sprout', nameJa: '芽吹き', condition: (ctx) => ctx.totalStudyDays >= 3, desc: 'Study for 3 days', descJa: '3日間学習' },
    { id: 'week_warrior', icon: '⚔️', name: 'Week Warrior', nameJa: '一週間の戦士', condition: (ctx) => ctx.currentStudyStreak >= 7, desc: '7-day streak', descJa: '7日連続学習' },
    { id: 'century', icon: '💯', name: 'Century', nameJa: '百問突破', condition: (ctx) => (ctx.totalXp || 0) >= 500, desc: 'Earn 500 XP', descJa: '500 XP獲得' },
    { id: 'scholar', icon: '📚', name: 'Scholar', nameJa: '学者', condition: (ctx) => (ctx.masteredWords?.length || 0) >= 50, desc: 'Master 50 words', descJa: '50単語マスター' },
    { id: 'master', icon: '🎓', name: 'Grand Master', nameJa: '達人', condition: (ctx) => (ctx.masteredWords?.length || 0) >= 200, desc: 'Master 200 words', descJa: '200単語マスター' },
    { id: 'inferno', icon: '🔥', name: 'Inferno', nameJa: '灼熱', condition: (ctx) => ctx.currentStudyStreak >= 30, desc: '30-day streak', descJa: '30日連続学習' },
    { id: 'wealthy', icon: '💰', name: 'Wealthy Eagle', nameJa: '富豪イーグル', condition: (ctx) => (ctx.coins || 0) >= 5000, desc: 'Earn 5,000G', descJa: '5,000G保有' },
    { id: 'xp_legend', icon: '⭐', name: 'XP Legend', nameJa: 'XPレジェンド', condition: (ctx) => (ctx.totalXp || 0) >= 5000, desc: 'Earn 5,000 XP', descJa: '5,000 XP獲得' },
    { id: 'month', icon: '📅', name: 'Monthly Devotion', nameJa: '月間達成', condition: (ctx) => ctx.totalStudyDays >= 30, desc: 'Study for 30 days', descJa: '30日間学習' },
    { id: 'social', icon: '🦋', name: 'Social Butterfly', nameJa: 'ソーシャル', condition: (ctx) => ctx.lastSharedDate != null, desc: 'Share once', descJa: '1回シェア' },
    { id: 'premium', icon: '👑', name: 'VIP Eagle', nameJa: 'VIPイーグル', condition: (ctx) => ctx.isPremium, desc: 'Become Premium', descJa: 'プレミアムに加入' },
];
