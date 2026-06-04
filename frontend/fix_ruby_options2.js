const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/data/questions_n3_contextual_nouns.js');
let content = fs.readFileSync(filePath, 'utf-8');

const missingOptionsMap = {
  "日時": "日(にち)時(じ)",
  "時間": "時(じ)間(かん)",
  "経費": "経(けい)費(ひ)",
  "金額": "金(きん)額(がく)",
  "募集": "募(ぼ)集(しゅう)",
  "就職": "就(しゅう)職(しょく)",
  "失敗": "失(しっ)敗(ぱい)",
  "毎日": "毎(まい)日(にち)",
  "時給": "時(じ)給(きゅう)",
  "お詫び": "お詫(わ)び",
  "移動": "移(い)動(どう)",
  "運送": "運(うん)送(そう)",
  "周り": "周(まわ)り",
  "横": "横(よこ)",
  "田舎": "田(いな)舎(か)",
  "外側": "外(そと)側(がわ)",
  "全体": "全(ぜん)体(たい)",
  "上着": "上(うわ)着(ぎ)",
  "効率": "効(こう)率(りつ)",
  "順番": "順(じゅん)番(ばん)",
  "都合": "都(つ)合(ごう)",
  "同意": "同(どう)意(い)",
  "応援": "応(おう)援(えん)",
  "我慢": "我(が)慢(まん)",
  "禁止": "禁(きん)止(し)",
  "性格": "性(せい)格(かく)",
  "気分": "気(き)分(ぶん)",
  "関心": "関(かん)心(しん)",
  "習慣": "習(しゅう)慣(かん)",
  "場合": "場(ば)合(あい)",
  "計画": "計(けい)画(かく)",
  "思考": "思(し)考(こう)",
  "記念": "記(き)念(ねん)",
  "歴史": "歴(れき)史(し)",
  "決心": "決(けっ)心(しん)",
  "入院": "入(にゅう)院(いん)",
  "看病": "看(かん)病(びょう)",
  "能力": "能(のう)力(りょく)",
  "損失": "損(そん)失(しつ)",
  "不足": "不(ふ)足(そく)",
  "劇場": "劇(げき)場(じょう)",
  "看板": "看(かん)板(ばん)",
};

let match;
let regex = /"ruby_options":\s*\[([\s\S]*?)\]/g;
let newContent = content;

while ((match = regex.exec(content)) !== null) {
  let inner = match[1];
  let replacedInner = inner;
  
  for (let key in missingOptionsMap) {
    if (replacedInner.includes(`"${key}"`)) {
        replacedInner = replacedInner.replace(`"${key}"`, `"${missingOptionsMap[key]}"`);
    }
  }
  
  if (inner !== replacedInner) {
      newContent = newContent.replace(match[0], `"ruby_options": [${replacedInner}]`);
  }
}

fs.writeFileSync(filePath, newContent, 'utf-8');
console.log('Fixed missed options successfully!');
