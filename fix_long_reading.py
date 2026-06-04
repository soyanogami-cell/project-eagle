import re

filepath = './frontend/src/data/questions_n3_reading_long.js'
with open(filepath, 'r', encoding='utf-8') as f:
    text = f.read()

# Typos in Base Texts
# Passage D
text = text.replace('している出を見ると、', 'しているのを見ると、')
text = text.replace('しているだを見ると、', 'しているのをみると、') # Wait, pron was 'するだをみると' -> 'しているだをみると'? Let's check: '海外旅行をしていたりする出を見ると' -> 'かいがいたびいをしていたりするだをみると'
text = text.replace('海外旅行をしていたりする出を見ると、', '海外旅行をしていたりするのを見ると、')
text = text.replace('つがいい写真だけを', 'つごうがいいしゃしんだけを')
text = text.replace('詰がいい写真だけを', '都合がいい写真だけを')

# Replacements for `pronunciation` specifically

# Passage A
text = text.replace('はじずかしい', 'はずかしい')
text = text.replace('いまれている', 'うまれている')
text = text.replace('れいえば、', 'たとえば、')
text = text.replace('ごった。', 'かたった。')
text = text.replace('ひほんのおしそだでは', 'にほんのきょういくでは')
text = text.replace('てんかずがしたがる', 'てんすうがさがる')
text = text.replace('かんちがえると', 'まちがえると')
text = text.replace('かんちがいをおそれる', 'まちがいをおそれる')
text = text.replace('かんちがいをおそれていては', 'まちがいをおそれていては')
text = text.replace('なぜしっぱいしたのか', 'なぜしっぱいしたのか') # No change
text = text.replace('どういうごをかえるか', 'どうこうどうをかえるか')
text = text.replace('おもようなのだ', 'じゅうようなのだ')
text = text.replace('だいいちあゆ', 'だいいっぽ')

# Passage B
text = text.replace('なにきないかいわ', 'なにげないかいわ')

# Passage C
text = text.replace('ひほんひとのどくしょりょう', 'にほんじんのどくしょりょう')
text = text.replace('ねんねんへすくしている', 'ねんねんげんしょうしている')
text = text.replace('わかいよかでは', 'わかいせだいでは')
text = text.replace('うごがのほうがたのだから', 'どうがのほうがらくだから')
text = text.replace('うごが', 'どうが')
text = text.replace('ぶんしょうをしょくりょくがむあする', 'ぶんしょうをかくちからがこうじょうする')
text = text.replace('ひとつのものごにぼっとうする', 'ひとつのものがたりにぼっとうする')
text = text.replace('よいやすいき', 'よいきゅうそく')
text = text.replace('みじかじかん', 'たんじかん')
text = text.replace('あなたのひといをゆたかに', 'あなたのじんせいをゆたかに')
text = text.replace('つうしにじゃまされる', 'つうちにじゃまされる')

# Passage D
text = text.replace('しょくことをしていたり', 'しょくじをしていたり')
text = text.replace('かいがいたびいを', 'かいがいりょこうを')
text = text.replace('するだをみると', 'するのをみると')
text = text.replace('SNSのなかのよかい', 'SNSのなかのせかい')
text = text.replace('げんじつのよかい', 'げんじつのせかい')

# Passage E
text = text.replace('べんつよする', 'べんきょうする')
text = text.replace('べんつよしても', 'べんきょうしても')
text = text.replace('つづつづすること', 'けいぞくすること')
text = text.replace('すくしずつ', 'すこしずつ')
text = text.replace('みじかきかん', 'たんきかん')
text = text.replace('かんちがえること', 'まちがえること')

# Passage F
text = text.replace('べんつよは', 'べんきょうは')
text = text.replace('ひといはよりゆたか', 'じんせいはよりゆたか')
text = text.replace('おおまなに', 'だいがくに')
text = text.replace('うごがサイト', 'どうがサイト')
text = text.replace('せんもんてきなししき', 'せんもんてきなちしき')
text = text.replace('たもつりょく', 'たもつちから')

# Passage G
text = text.replace('ひほんのしょくぶんか', 'にほんのしょくぶんか')
text = text.replace('ひほんのでんとうてきな', 'にほんのでんとうてきな')
text = text.replace('ひほんひとの', 'にほんじんの')
text = text.replace('ひほんのほこるべき', 'にほんのほこるべき')
text = text.replace('えいやしなバランス', 'えいようバランス')
text = text.replace('しょくこと', 'しょくじ')
text = text.replace('しょくべる', 'たべる')
text = text.replace('なかこころ', 'ちゅうしん')
text = text.replace('わかいよか', 'わかいせだい')
text = text.replace('つぎのよか', 'つぎのせだい')
text = text.replace('ひときがたかまっている', 'にんきがたかまっている')
text = text.replace('よかいなか', 'せかいじゅう')
text = text.replace('がいこくひと', 'がいこくじん')

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(text)

print("Long reading regex replacements completed.")
