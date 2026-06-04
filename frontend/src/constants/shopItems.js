export const ACCESSORIES = [
    { id: 'hat', imageUrl: '/assets/accessories/hat.png?v=3', name: 'シルクハット', category: 'head', rarity: 'normal', price: 500 },
    { id: 'crown', imageUrl: '/assets/accessories/crown.png?v=3', name: '王冠', category: 'head', rarity: 'epic', price: 5000 },
    { id: 'ribbon', imageUrl: '/assets/accessories/ribbon.png?v=3', name: 'リボン', category: 'head', rarity: 'normal', price: 500 },
    { id: 'glasses', imageUrl: '/assets/accessories/glasses.png?v=3', name: 'メガネ', category: 'eyes', rarity: 'normal', price: 500 },
    
    // New Baby Eagle Accessories
    { id: 'glasses_learn', imageUrl: '/assets/accessories/glasses_learn.png?v=3', name: 'まなびのメガネ', description: 'これをかけると、あたまがすごくよくなる気がするぞ！', category: 'eyes', rarity: 'normal', price: 100 },
    { id: 'crown_royal', imageUrl: '/assets/accessories/crown_royal.png?v=3', name: 'キングのおうかん', description: 'イーグル王国の王様しかかぶれない、ピカピカのおうかん！', category: 'head', rarity: 'epic', price: 500 },
    { id: 'bowtie_red', imageUrl: '/assets/accessories/bowtie_red.png?v=3', name: 'あかい蝶ネクタイ', description: 'とってもおしゃれ！パーティーにおでかけしよう。', category: 'body', rarity: 'normal', price: 150 },
    { id: 'hat_explorer', imageUrl: '/assets/accessories/hat_explorer.png?v=3', name: 'ぼうけんのぼうし', description: 'これをかぶって、あたらしい言葉のジャングルへしゅっぱつだ！', category: 'head', rarity: 'rare', price: 200 },
    { id: 'scarf_rainbow', imageUrl: '/assets/accessories/scarf_rainbow.png?v=3', name: 'にじいろスカーフ', description: '空にかかる虹をつかまえて作った、まほうのスカーフ。', category: 'body', rarity: 'epic', price: 250 },

    // Added Missing Requested Accessories
    { id: 'headphone_cool', imageUrl: '/assets/accessories/headphone_cool.png?v=3', name: 'クールなヘッドフォン', description: 'お気に入りの音楽を聴こう！', category: 'head', rarity: 'rare', price: 200 },
    { id: 'wand_magic', imageUrl: '/assets/accessories/wand_magic.png?v=3', name: '魔法の杖', description: '不思議な魔法が使えるかも！', category: 'body', rarity: 'epic', price: 300 },
    { id: 'crown_flower', imageUrl: '/assets/accessories/crown_flower.png?v=3', name: 'お花の冠', description: '綺麗なお花がいっぱい！', category: 'head', rarity: 'normal', price: 150 },
    { id: 'jetpack_space', imageUrl: '/assets/accessories/jetpack_space.png?v=3', name: '宇宙のジェットパック', description: '星まで飛んでいけそう！', category: 'body', rarity: 'legendary', price: 500 },
    { id: 'sunglasses_star', imageUrl: '/assets/accessories/sunglasses_star.png?v=3', name: 'スターサングラス', description: 'これで君もスーパースター！', category: 'eyes', rarity: 'epic', price: 400 },

    // New Head Accessories
    { id: 'ears_cat', imageUrl: '/assets/accessories/ears_cat.png?v=3', name: 'にゃんこのみみ', description: 'にゃーお！これを つけたら、ねこちゃん みたいに すばやく なれるかも？', category: 'head', rarity: 'normal', price: 120 },
    { id: 'hat_pirate', imageUrl: '/assets/accessories/hat_pirate.png?v=3', name: 'かいぞくのぼうし', description: 'うみの おたからを さがしに いこう！きみも キャプテンだ！', category: 'head', rarity: 'normal', price: 200 },
    { id: 'hat_wizard', imageUrl: '/assets/accessories/hat_wizard.png?v=3', name: 'まほうつかいのぼうし', description: 'ふしぎな じゅもんが つかえそう！ちちん ぷいぷい！', category: 'head', rarity: 'normal', price: 250 },
    { id: 'hood_dinosaur', imageUrl: '/assets/accessories/hood_dinosaur.png?v=3', name: 'きょうりゅうのフード', description: 'ガオー！つよくて かっこいい きょうりゅうに だいへんしん！', category: 'head', rarity: 'epic', price: 300 },
    { id: 'horn_unicorn', imageUrl: '/assets/accessories/horn_unicorn.png?v=3', name: 'ユニコーンのツノ', description: 'きらきら ひかる まほうの ツノ。ゆめが かないそう！', category: 'head', rarity: 'legendary', price: 400 },

    // Premium Auras & Companions
    { id: 'aura-gold', imageUrl: '/assets/accessories/aura-gold.png?v=3', name: '黄金のオーラ', category: 'aura', rarity: 'legendary', price: 50000, g_exclusive: true },
    { id: 'aura-fire', imageUrl: '/assets/accessories/aura-fire.png?v=3', name: '灼熱の闘気', category: 'aura', rarity: 'legendary', price: 50000, g_exclusive: true },
    { id: 'pet-dragon', imageUrl: '/assets/accessories/pet-dragon.png?v=3', name: 'ミニドラゴン', category: 'companion', rarity: 'legendary', price: 100000, g_exclusive: true },
    { id: 'pet-ghost', imageUrl: '/assets/accessories/pet-ghost.png?v=3', name: 'おばけちゃん', category: 'companion', rarity: 'legendary', price: 100000, g_exclusive: true }
];

export const THEMES = [
    { id: 'retro-green', emoji: '🟩', name: 'ゲームボーイ風', rarity: 'epic', price: 20000 },
    { id: 'cyberpunk', emoji: '🌃', name: 'ネオンサイバー', rarity: 'epic', price: 20000 },
    { id: 'sunset', emoji: '🌇', name: '夕焼け', rarity: 'rare', price: 10000 },
    { id: 'sakura', emoji: '🌸', name: 'サクラ', rarity: 'epic', price: 20000 }
];

export const AUDIO_PACKS = [
    { id: 'fanfare', emoji: '🎺', name: 'ファンファーレ', rarity: 'rare', price: 15000 },
    { id: 'heavy-synth', emoji: '🎹', name: 'ヘヴィーシンセ', rarity: 'epic', price: 25000 },
    { id: 'boss-clear', emoji: '⚔️', name: 'ボスクリア', rarity: 'legendary', price: 50000 }
];

export const ALL_ACCESSORIES = ACCESSORIES.map(a => a.id);
export const ALL_THEMES = THEMES.map(a => a.id);
export const ALL_AUDIO = AUDIO_PACKS.map(a => a.id);

export const PREMIUM_COMPANIONS = [
    { id: 'shiba', name: '柴犬 (Shiba Inu)', rarity: 'epic', price: 300, description: '元気いっぱいの忠実なパートナー！' },
    { id: 'neko', name: '猫 (Neko)', rarity: 'epic', price: 1000, description: 'マイペースで可愛い猫のパートナー！にゃーん！' },
    { id: 'kaomoji', name: '顔文字 (Kaomoji)', rarity: 'rare', price: 500, description: '感情豊かに表情が変わる文字の相棒！( ˘ω˘ )' },
    { id: 'smiley', name: 'スマイリー :)', rarity: 'legendary', price: 10000, description: 'いつも画面の隅であなたを応援するテキストの相棒！正解すると喜ぶよ！', g_exclusive: true },
    { id: 'haruka', name: 'ハルカ部長 (Haruka)', rarity: 'legendary', price: 0, description: 'ツンデレHR部長ハルカが、あなたの学習を熱血サポート！' }
];

