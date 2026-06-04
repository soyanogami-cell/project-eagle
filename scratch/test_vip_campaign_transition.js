// test_vip_campaign_transition.js
// VIPキャンペーン自動切り替えロジックの単体テストスクリプト

const getVipCampaignConfigMock = (mockDateStr) => {
    const now = new Date(mockDateStr);
    const transitionDate = new Date('2026-06-01T00:00:00+09:00');
    
    if (now < transitionDate) {
        return {
            campaignId: 'may_last_chance',
            price: '$49.99',
            priceId: 'price_1TYKk6Gr9dTblI831opkET8U',
            titleJa: '👑 【限定20枠・残り18枠】創設メンバー永久VIP特別オファー',
            badgeJa: '🔥 5月31日までの期間限定',
            deadline: transitionDate.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' }),
            spotsTextJa: '残り 18 枠！',
            spotsProgress: 5,
        };
    } else {
        const stripePriceId99 = 'price_1TYKk6Gr9dTblI831opkET8U_99_MOCK'; // process.env.REACT_APP_STRIPE_PRICE_VIP_99
        const saleEndTime = new Date('2026-06-08T00:00:00+09:00');
        
        return {
            campaignId: 'june_special_sale',
            price: '$99.99',
            priceId: stripePriceId99,
            titleJa: '👑 【6月特別セール・半額】永久VIP会員プロ権限',
            badgeJa: '🔥 6月特別セール開催中',
            deadline: saleEndTime.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' }),
            spotsTextJa: '残り 9 枠！',
            spotsProgress: 55,
        };
    }
};

const runTests = () => {
    const testCases = [
        { name: "1. 5月31日 朝（$49.99 が表示されるべき）", date: "2026-05-31T09:00:00+09:00" },
        { name: "2. 5月31日 深夜 駆け込み時間帯（$49.99 が表示されるべき）", date: "2026-05-31T23:59:00+09:00" },
        { name: "3. 6月1日 ちょうど日付変更（$99.99 に切り替わるべき）", date: "2026-06-01T00:00:00+09:00" },
        { name: "4. 6月1日 午前中（$99.99 が表示されるべき）", date: "2026-06-01T10:00:00+09:00" },
        { name: "5. 6月5日 セール期間中（$99.99 が表示されるべき）", date: "2026-06-05T12:00:00+09:00" },
    ];

    console.log("=== VIP CAMPAIGN AUTOMATIC TRANSITION TEST ===\n");
    testCases.forEach((tc) => {
        const config = getVipCampaignConfigMock(tc.date);
        console.log(`[TEST] ${tc.name}`);
        console.log(`- 判定日時 (日本時間): ${tc.date}`);
        console.log(`- キャンペーンID:     ${config.campaignId}`);
        console.log(`- 価格表記:           ${config.price}`);
        console.log(`- Stripe Price ID:   ${config.priceId}`);
        console.log(`- バッジ文言:         ${config.badgeJa}`);
        console.log(`- タイトル:           ${config.titleJa}`);
        console.log(`- 進行度ゲージ:       ${config.spotsProgress}%`);
        console.log(`- デッドライン:       ${config.deadline}`);
        console.log("------------------------------------------\n");
    });
};

runTests();
