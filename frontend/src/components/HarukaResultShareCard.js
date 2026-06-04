import React, { forwardRef } from 'react';

// Upgraded 2D Reaction engine matching accuracy against affection level
export const getHarukaReaction = (accuracy, affectionLevel = 1) => {
    const isDere = affectionLevel >= 3;

    if (accuracy >= 95) {
        return {
            emoji: isDere ? '💖' : '😳',
            avatar: '/images/haruka_blushing.png',
            title: '完璧超人級 / God Tier',
            quote: isDere 
                ? '「す、凄すぎるわ…！やっぱりあなたは私の見込んだ通りの人ね。ふ、ふん、もう私の隣にいるのが当たり前になっちゃったじゃない…///」'
                : '「コ、コレは…全問正解に近いじゃない！バ、バカ、嬉しくなんか…！でも、本当に凄いわね…///」',
            tweet: isDere
                ? '親密度MAXのハルカ部長にデレデレで褒められた！もう隣にいるのが当たり前！？'
                : 'ハルカ部長にツンデレ褒めされた！Project EagleのJLPTクイズで最高ランク達成！ ///',
            color: 'linear-gradient(135deg, #ff007f, #ff758c)',
            accentColor: '#ff007f',
            stamp: {
                text: '合格絶対保証',
                subText: 'GUARANTEED',
                color: '#ffd700',
                glow: 'rgba(255, 215, 0, 0.4)'
            },
            prediction: '98% (合格確実！)',
            weakness: '特になし (Perfect!)'
        };
    } else if (accuracy >= 80) {
        return {
            emoji: isDere ? '🥰' : '🌟',
            avatar: '/images/haruka_happy.png',
            title: 'エリート級 / Elite Class',
            quote: isDere
                ? '「さすが私の自慢のパートナーね！微塵も驚かないわよ。だってあなたの努力、毎日一番近くで見てるんだから！」'
                : '「まあまあね！でも、私にしごかれた成果が出たってことでしょ？ちゃんと感謝しなさいよね！」',
            tweet: isDere
                ? '親密度MAXのハルカ部長に「私の自慢のパートナー」とデレ顔で認められた！'
                : 'ハルカ部長に「私にしごかれた成果ね！」とドヤ顔で褒められた！合格確実ロードマップ進行中！',
            color: 'linear-gradient(135deg, #00f2fe, #4facfe)',
            accentColor: '#00f2fe',
            stamp: {
                text: '大変よくできました',
                subText: 'EXCELLENT',
                color: '#00f2fe',
                glow: 'rgba(0, 242, 254, 0.4)'
            },
            prediction: '88% (合格安全圏)',
            weakness: '聴解表現 / Daily Listening'
        };
    } else if (accuracy >= 60) {
        return {
            emoji: isDere ? '🤭' : '⚔️',
            avatar: '/images/haruka_tsundere.png',
            title: '合格安全圏 / Safe Pass',
            quote: isDere
                ? '「合格ラインクリアね、頑張ったじゃない！…え？嬉しそう？べ、別にあなたが合格して嬉しいわけじゃ…あーもう！お祝いにケーキ奢って！」'
                : '「合格ラインクリアね。でも、これくらいで満足しないで！もっと上があるんだから、次もついてきなさい！」',
            tweet: isDere
                ? '合格ラインをクリア！ハルカ部長から照れながら「お祝いにケーキ奢って！」と要求された！'
                : 'JLPTクイズで合格ラインクリア！ハルカ部長に「満足しないで次もついてきなさい！」とハッパをかけられた！',
            color: 'linear-gradient(135deg, #2ecc71, #00b894)',
            accentColor: '#2ecc71',
            stamp: {
                text: '合格ライン到達',
                subText: 'PASSED',
                color: '#2ecc71',
                glow: 'rgba(46, 204, 113, 0.4)'
            },
            prediction: '68% (合格見込み)',
            weakness: '文法接続 / Grammar Linkage'
        };
    } else if (accuracy >= 40) {
        return {
            emoji: isDere ? '🥺' : '💢',
            avatar: '/images/haruka_angry.png',
            title: '要特訓級 / Needs Training',
            quote: isDere
                ? '「ちょっと、今日は調子悪かったの？あまり無理しちゃダメよ。ほら、今日は特訓お休みにして、一緒に美味しいものでも食べに行こ？」'
                : '「ちょっと、本気出しなさいよ！こんなところで立ち止まるつもり？明日はみっちり特訓だからね！」',
            tweet: isDere
                ? '正答率が落ちてしまい、ハルカ部長に「無理しちゃダメよ。美味しいものでも食べに行こ？」と優しく心配された！'
                : '正答率イマイチ…。ハルカ部長に「明日はみっちり特訓だからね！」と怒られました。特訓行ってきます！',
            color: 'linear-gradient(135deg, #f39c12, #e67e22)',
            accentColor: '#f39c12',
            stamp: {
                text: '要再試験',
                subText: 'RETAKE',
                color: '#f39c12',
                glow: 'rgba(243, 156, 18, 0.4)'
            },
            prediction: '35% (要努力)',
            weakness: '語彙漢字 / Kanji Reading'
        };
    } else {
        return {
            emoji: isDere ? '😭' : '💀',
            avatar: '/images/haruka_angry.png',
            title: '壊滅級 / Redo Basics',
            quote: isDere
                ? '「はぁ…ボロボロじゃない。無茶しすぎよ、バカ！ほら、私がつきっきりで教えてあげるから。落ち込んでないで、元気出しなさいよね！」'
                : '「はぁ？何この点数…？バカ！お仕置きよ！明日から一から徹底的にしごき直してあげるわ！」',
            tweet: isDere
                ? '壊滅的な点数を取ってしまい、親密度MAXのハルカ部長につきっきりでしごかれることになりました///'
                : 'ハルカ部長にお仕置き確定になりました…壊滅的なスコアで徹底的にしごき直されます…！',
            color: 'linear-gradient(135deg, #ff416c, #ff4b2b)',
            accentColor: '#ff416c',
            stamp: {
                text: 'お仕置き確定',
                subText: 'PUNISHED',
                color: '#ff007f',
                glow: 'rgba(255, 0, 127, 0.4)'
            },
            prediction: '8% (徹底再教育)',
            weakness: '基礎単語 / Core Vocab'
        };
    }
};

function formatTime(totalSec) {
    if (!totalSec || totalSec <= 0) return '—';
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return m > 0 ? `${m}m ${s < 10 ? '0' : ''}${s}s` : `${s}s`;
}

const HarukaResultShareCard = forwardRef(({ stats, courseName, displayName, harukaRole, harukaAffectionLevel = 1, freezeAnimation = false }, ref) => {
    const reaction = getHarukaReaction(stats.accuracy, harukaAffectionLevel);
    const date = new Date().toLocaleDateString('ja-JP', { month: 'short', day: 'numeric', year: 'numeric' });
    const isDere = harukaAffectionLevel >= 3;

    // Role display translator
    const getRoleName = (role) => {
        switch (role) {
            case 'Intern': return '見習い / Intern';
            case 'Chief': return '主任 / Chief';
            case 'Director': return '部長 / Director';
            case 'Executive': return '常務 / Executive';
            case 'President': return '社長 / President';
            default: return '部長 / Director';
        }
    };

    return (
        <div 
            ref={ref}
            style={{
                width: '600px',
                height: '800px',
                background: '#090d16',
                backgroundImage: 'radial-gradient(circle at top right, rgba(0, 242, 254, 0.12), transparent 450px), radial-gradient(circle at bottom left, rgba(255, 0, 127, 0.1), transparent 450px)',
                color: '#fff',
                fontFamily: '"Inter", "SF Pro Display", "Noto Sans JP", sans-serif',
                padding: '40px',
                boxSizing: 'border-box',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                overflow: 'hidden',
                border: '4px solid #1a2333',
                borderRadius: '8px'
            }}
        >
            {/* Styles Injection for mascot Live Breathing & Heartbeat animations (LIMIT BREAK) */}
            <style>{`
                @keyframes harukaLiveBreath {
                    0%, 100% { transform: translateY(10px) scale(1); }
                    50% { transform: translateY(4px) scale(1.025); }
                }
                @keyframes harukaLiveHeartbeat {
                    0%, 100% { transform: translateY(10px) scale(1); }
                    20% { transform: translateY(0px) scale(1.03); }
                    35% { transform: translateY(6px) scale(1.01); }
                    50% { transform: translateY(2px) scale(1.022); }
                }
                @keyframes harukaFloatHeart {
                    0% { transform: translateY(0) scale(0.5); opacity: 0; }
                    20% { opacity: 0.85; }
                    100% { transform: translateY(-90px) scale(1.2); opacity: 0; }
                }
                .haruka-breath-active {
                    animation: harukaLiveBreath 3.5s ease-in-out infinite;
                    transform-origin: bottom center;
                }
                .haruka-heartbeat-active {
                    animation: harukaLiveHeartbeat 0.85s cubic-bezier(0.25, 0.8, 0.25, 1) infinite;
                    transform-origin: bottom center;
                }
                .live-heart {
                    position: absolute;
                    animation: harukaFloatHeart 2.2s ease-in-out infinite;
                    pointer-events: none;
                    text-shadow: 0 0 12px rgba(255,0,127,0.6);
                    z-index: 25;
                }
            `}</style>

            {/* Cyber Grid Overlay Background */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)',
                backgroundSize: '25px 25px',
                pointerEvents: 'none',
                opacity: 0.8
            }} />

            {/* Glowing Orbs behind Haruka & Stats */}
            <div style={{ position: 'absolute', bottom: '-80px', left: '-80px', width: '320px', height: '320px', background: reaction.accentColor, filter: 'blur(100px)', opacity: 0.28, borderRadius: '50%' }} />
            <div style={{ position: 'absolute', top: '150px', right: '-100px', width: '300px', height: '300px', background: '#00f2fe', filter: 'blur(90px)', opacity: 0.15, borderRadius: '50%' }} />

            {/* Header */}
            <div style={{ position: 'relative', zIndex: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '15px' }}>
                <div>
                    <h1 style={{ margin: 0, fontSize: '1.7rem', fontWeight: '950', letterSpacing: '-0.5px', background: 'linear-gradient(90deg, #00f2fe, #ff007f)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        🦅 PROJECT EAGLE
                    </h1>
                    <p style={{ margin: '3px 0 0 0', color: '#64748b', fontSize: '0.85rem', fontWeight: '800', letterSpacing: '2px', textTransform: 'uppercase' }}>
                        AI Japanese Trainer
                    </p>
                </div>
                <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                    <p style={{ margin: 0, color: '#f8fafc', fontSize: '0.95rem', fontWeight: '800' }}>{date}</p>
                    <p style={{ margin: 0, color: reaction.accentColor, fontSize: '0.9rem', fontWeight: '900', letterSpacing: '1px' }}>{courseName || 'JLPT Training'}</p>
                    {stats.streak > 0 && (
                        <div style={{
                            background: 'linear-gradient(135deg, #ff7e5f, #feb47b)',
                            color: '#090d16',
                            padding: '3px 10px',
                            borderRadius: '8px',
                            fontSize: '0.74rem',
                            fontWeight: '950',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            boxShadow: '0 0 12px rgba(255, 126, 95, 0.45)',
                            marginTop: '2px',
                            border: '1px solid rgba(255,255,255,0.15)'
                        }}>
                            🔥 {stats.streak}日連続継続中
                        </div>
                    )}
                </div>
            </div>

            {/* Mid Area: Haruka on Left, Stats on Right */}
            <div style={{ position: 'relative', zIndex: 10, flex: 1, display: 'flex', gap: '20px', alignItems: 'stretch', padding: '20px 0 10px' }}>
                
                {/* Left side: Haruka Portrait & Speech Bubble */}
                <div style={{ flex: '1.1', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative' }}>
                    
                    {/* Speech Bubble */}
                    <div style={{
                        background: 'rgba(26, 35, 51, 0.85)',
                        backdropFilter: 'blur(8px)',
                        border: `2px solid ${reaction.accentColor}`,
                        borderRadius: '20px',
                        padding: '16px 20px',
                        position: 'relative',
                        marginBottom: '15px',
                        boxShadow: `0 8px 30px rgba(0,0,0,0.5), 0 0 15px ${reaction.accentColor}22`
                    }}>
                        {/* Bubble header */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '4px' }}>
                            <span style={{ color: '#00f2fe', fontSize: '0.78rem', fontWeight: '900', letterSpacing: '1px' }}>
                                HR {getRoleName(harukaRole).split(' ')[0]}ハルカ
                                {isDere && <span style={{ color: '#ff007f', marginLeft: '6px', textShadow: '0 0 8px #ff007f' }}>💖デレ期</span>}
                            </span>
                            <span style={{ color: reaction.accentColor, fontSize: '0.85rem' }}>{reaction.emoji}</span>
                        </div>
                        <p style={{
                            margin: 0,
                            fontSize: '0.92rem',
                            fontWeight: '800',
                            lineHeight: '1.5',
                            color: '#f8fafc',
                            wordBreak: 'break-all'
                        }}>
                            {reaction.quote}
                        </p>
                        
                        {/* Speech Bubble Arrow */}
                        <div style={{
                            position: 'absolute',
                            bottom: '-12px',
                            left: '40px',
                            width: '0',
                            height: '0',
                            borderStyle: 'solid',
                            borderWidth: '12px 12px 0 0',
                            borderColor: `${reaction.accentColor} transparent transparent transparent`,
                        }} />
                        <div style={{
                            position: 'absolute',
                            bottom: '-9px',
                            left: '41px',
                            width: '0',
                            height: '0',
                            borderStyle: 'solid',
                            borderWidth: '10px 10px 0 0',
                            borderColor: 'rgba(26, 35, 51, 0.9) transparent transparent transparent',
                        }} />
                    </div>

                    {/* Haruka Portrait Image Wrapper */}
                    <div style={{
                        flex: 1,
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'center',
                        overflow: 'hidden',
                        borderRadius: '24px',
                        background: 'linear-gradient(to top, rgba(26,35,51,0.5), transparent)'
                    }}>
                        {/* Blushing floating hearts under Dere Mode (LIMIT BREAK) */}
                        {!freezeAnimation && isDere && stats.accuracy >= 60 && (
                            <>
                                <span className="live-heart" style={{ bottom: '80px', left: '20px', animationDelay: '0s', fontSize: '1.2rem' }}>💖</span>
                                <span className="live-heart" style={{ bottom: '140px', left: '110px', animationDelay: '0.7s', fontSize: '1rem' }}>💕</span>
                                <span className="live-heart" style={{ bottom: '210px', left: '45px', animationDelay: '1.4s', fontSize: '0.95rem' }}>✨</span>
                            </>
                        )}

                        <img 
                            src={reaction.avatar} 
                            alt="Haruka Mascot"
                            className={freezeAnimation ? '' : (isDere && stats.accuracy >= 80 ? 'haruka-heartbeat-active' : 'haruka-breath-active')}
                            style={{
                                width: '105%',
                                height: 'auto',
                                maxHeight: '360px',
                                objectFit: 'contain',
                                filter: 'drop-shadow(0 15px 25px rgba(0,0,0,0.6))'
                            }}
                        />

                        {/* Handdrawn evaluation Seal Stamp (EXTREME ENHANCEMENT) */}
                        <div style={{
                            position: 'absolute',
                            bottom: '30px',
                            left: '10px',
                            width: '115px',
                            height: '115px',
                            border: `3px dashed ${reaction.stamp.color}`,
                            borderRadius: '50%',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transform: 'rotate(-18deg)',
                            color: reaction.stamp.color,
                            fontFamily: '"Georgia", "Hiragino Mincho ProN", serif',
                            fontWeight: '900',
                            fontSize: '0.85rem',
                            letterSpacing: '1px',
                            boxShadow: `inset 0 0 10px ${reaction.stamp.color}33, 0 0 15px ${reaction.stamp.glow}`,
                            textShadow: `0 0 4px ${reaction.stamp.color}33`,
                            backgroundColor: 'rgba(9, 13, 22, 0.75)',
                            backdropFilter: 'blur(3px)',
                            zIndex: 30
                        }}>
                            {/* Inner Stamp border */}
                            <div style={{
                                position: 'absolute',
                                inset: '4px',
                                border: `1.2px solid ${reaction.stamp.color}`,
                                borderRadius: '50%'
                            }} />
                            <span style={{ fontSize: '0.58rem', opacity: 0.8, marginBottom: '2px', textTransform: 'uppercase' }}>EAGLE SEAL</span>
                            <span style={{ fontSize: '0.78rem', borderBottom: `1px solid ${reaction.stamp.color}`, paddingBottom: '2px', marginBottom: '2px', width: '85%', textAlign: 'center', fontWeight: '950' }}>
                                {reaction.stamp.text}
                            </span>
                            <span style={{ fontSize: '0.55rem', fontWeight: 'bold', letterSpacing: '0.5px' }}>{reaction.stamp.subText}</span>
                        </div>
                    </div>
                </div>

                {/* Right side: Cyber Stats Display & Predictions */}
                <div style={{ flex: '0.9', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '12px' }}>
                    
                    {/* Accuracy Card */}
                    <div style={{
                        background: 'rgba(26, 35, 51, 0.45)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        borderRadius: '16px',
                        padding: '12px 18px',
                        position: 'relative',
                        overflow: 'hidden',
                        boxShadow: '0 8px 20px rgba(0,0,0,0.2)'
                    }}>
                        <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'linear-gradient(to bottom, #00f2fe, #4facfe)' }} />
                        <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.75rem', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase' }}>正答率 / Accuracy</p>
                        <p style={{ margin: '4px 0 0 0', fontSize: '2.3rem', fontWeight: '950', background: 'linear-gradient(135deg, #00f2fe, #4facfe)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-1px' }}>
                            {stats.accuracy}%
                        </p>
                    </div>

                    {/* Time Card */}
                    <div style={{
                        background: 'rgba(26, 35, 51, 0.45)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        borderRadius: '16px',
                        padding: '12px 18px',
                        position: 'relative',
                        overflow: 'hidden',
                        boxShadow: '0 8px 20px rgba(0,0,0,0.2)'
                    }}>
                        <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'linear-gradient(to bottom, #fbbf24, #f59e0b)' }} />
                        <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.75rem', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase' }}>経過時間 / Speed</p>
                        <p style={{ margin: '4px 0 0 0', fontSize: '2.3rem', fontWeight: '950', background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-1px' }}>
                            {formatTime(stats.speed)}
                        </p>
                    </div>

                    {/* Prediction & Weakness Dashboard (EXTREME ENHANCEMENT) */}
                    <div style={{
                        background: 'rgba(26, 35, 51, 0.55)',
                        border: '1.5px solid rgba(255,255,255,0.08)',
                        borderRadius: '18px',
                        padding: '16px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',
                        boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
                        position: 'relative'
                    }}>
                        {/* Glow indicator line */}
                        <div style={{ position: 'absolute', top: 0, left: '20px', right: '20px', height: '1.5px', background: 'linear-gradient(90deg, transparent, #00f2fe, #ff007f, transparent)' }} />
                        
                        <div>
                            <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.5px' }}>📈 AI合格確率予測 / Pass Predictor</span>
                            <p style={{ margin: '2px 0 0 0', fontSize: '1.15rem', fontWeight: '950', color: '#00f2fe', textShadow: '0 0 8px rgba(0,242,254,0.3)' }}>
                                {reaction.prediction}
                            </p>
                        </div>
                        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '8px' }}>
                            <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.5px' }}>⚠️ 弱点強化エリア / Target Weakspot</span>
                            <p style={{ margin: '2px 0 0 0', fontSize: '1.05rem', fontWeight: '950', color: '#ff758c', textShadow: '0 0 8px rgba(255,117,140,0.3)' }}>
                                {reaction.weakness}
                            </p>
                        </div>
                    </div>

                    {/* Rank evaluation Card */}
                    <div style={{
                        background: reaction.color,
                        borderRadius: '16px',
                        padding: '12px 18px',
                        color: '#fff',
                        boxShadow: `0 8px 20px ${reaction.accentColor}33`,
                        textAlign: 'center',
                        border: '1px solid rgba(255,255,255,0.1)'
                    }}>
                        <p style={{ margin: 0, fontSize: '0.7rem', fontWeight: '900', letterSpacing: '1.5px', textTransform: 'uppercase', opacity: 0.9 }}>ハルカの評価判定 / Verdict</p>
                        <p style={{ margin: '3px 0 0 0', fontSize: '1.15rem', fontWeight: '900', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                            {reaction.title}
                        </p>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div style={{
                position: 'relative',
                zIndex: 10,
                borderTop: '1px dashed rgba(255,255,255,0.15)',
                paddingTop: '20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #00f2fe, #ff007f)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.15rem',
                        fontWeight: '950',
                        boxShadow: '0 4px 10px rgba(0, 242, 254, 0.3)',
                        border: '2px solid #fff'
                    }}>
                        {displayName ? displayName.charAt(0).toUpperCase() : 'E'}
                    </div>
                    <div>
                        <p style={{ margin: 0, fontSize: '0.95rem', fontWeight: '900', color: '#f8fafc' }}>{displayName || 'Eagle Learner'}</p>
                        <p style={{ margin: '2px 0 0 0', fontSize: '0.75rem', fontWeight: '800', color: '#64748b' }}>
                            役職: <span style={{ color: '#00f2fe' }}>{getRoleName(harukaRole)}</span>
                        </p>
                    </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <p style={{ margin: 0, fontSize: '0.75rem', fontWeight: '800', color: '#64748b' }}>AIで日本語学習＆試験対策</p>
                    <p style={{ margin: '2px 0 0 0', fontSize: '0.9rem', fontWeight: '900', color: '#f8fafc', letterSpacing: '0.5px' }}>soya-eagle-online.com</p>
                </div>
            </div>
        </div>
    );
});

export default HarukaResultShareCard;
