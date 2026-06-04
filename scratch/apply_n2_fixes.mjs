import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const LISTENING_FILE = path.resolve(__dirname, '../frontend/src/data/courses/jlpt_n2/listening_overview_custom.js');
const QUESTIONS_FILE = path.resolve(__dirname, '../frontend/src/data/questions_jlpt_n2.js');

// 23 Kanji explanations to inject
const KANJI_EXPLANATIONS = {
  n2_k_8: {
    en: '極端 (kyokutan) means "extreme" or "extremity".',
    ja: '「極端」は「きょくたん」と読みます。「普通の程度をはるかに超えていること」を意味します。'
  },
  n2_k_9: {
    en: '深刻 (shinkoku) means "serious", "severe", or "grave".',
    ja: '「深刻」は「しんこく」と読みます。「事態が重大で、見過ごせない状態であること」を意味します。'
  },
  n2_k_10: {
    en: '独特 (dokutoku) means "unique", "peculiar", or "characteristic".',
    ja: '「独特」は「どくとく」と読みます。「そのものだけが特別に持っている様子」を意味します。'
  },
  n2_k_11: {
    en: '有望 (yuubou) means "promising" or "full of hope".',
    ja: '「有望」は「ゆうぼう」と読みます。「将来に大きな希望や発展が期待できること」を意味します。'
  },
  n2_k_12: {
    en: '快適 (kaiteki) means "pleasant", "comfortable", or "agreeable".',
    ja: '「快適」は「かいてき」と読みます。「心身に不快な感じがなく、気持ちが良い様子」を意味します。'
  },
  n2_k_13: {
    en: '苦情 (kujou) means "complaint", "grievance", or "objection".',
    ja: '「苦情」は「くじょう」と読みます。「不快な気持ちや、害を被ったことに対する不満の表明」を意味します。'
  },
  n2_k_14: {
    en: '利益 (rieki) means "profit", "benefit", or "advantage".',
    ja: '「利益」は「りえき」と読みます。「事業などから得られる儲けや、ためになること」を意味します。'
  },
  n2_k_15: {
    en: '現象 (genshou) means "phenomenon".',
    ja: '「現象」は「げんしょう」と読みます。「目に見える形となって現れる事柄」を意味します。'
  },
  n2_k_16: {
    en: '比較 (hikaku) means "comparison".',
    ja: '「比較」は「ひかく」と読みます。「二つ以上のものを並べて、その違いや優劣を比べること」を意味します。'
  },
  n2_k_17: {
    en: '評価 (hyouka) means "evaluation", "valuation", or "appreciation".',
    ja: '「評価」は「ひょうか」と読みます。「価値や能力、成果などを見極めて判定すること」を意味します。'
  },
  n2_k_18: {
    en: '対策 (taisaku) means "countermeasure", "provision", or "step".',
    ja: '「対策」は「たいさく」と読みます。「問題や事件に対処するための具体的な計画や方法」を意味します。'
  },
  n2_k_19: {
    en: '影響 (eikyou) means "influence", "effect", or "consequence".',
    ja: '「影響」は「えいきょう」と読みます。「あるものの働きが他に及んで、変化や反応をもたらすこと」を意味します。'
  },
  n2_k_20: {
    en: '環境 (kankyou) means "environment" or "surroundings".',
    ja: '「環境」は「かんきょう」と読みます。「人間や生物を取り巻く周囲の状況や自然」を意味します。'
  },
  n2_k_21: {
    en: '資源 (shigen) means "resources".',
    ja: '「資源」は「しげん」と読みます。「産業や生活に役立つ、自然界から得られる原材料やエネルギー」を意味します。'
  },
  n2_k_22: {
    en: '構造 (kouzou) means "structure", "construction", or "framework".',
    ja: '「構造」は「こうぞう」と読みます。「いくつかの要素が組み合わさってできている全体的な仕組みや作り」を意味します。'
  },
  n2_k_23: {
    en: '限界 (genkai) means "limit" or "bound".',
    ja: '「限界」は「げんかい」と読みます。「これ以上は超えられないという境目や限度」を意味します。'
  },
  n2_k_24: {
    en: '批判 (hihan) means "criticism" or "judgment".',
    ja: '「批判」は「ひはん」と読みます。「物事の是非や善悪を検討し、正しく判定・指摘すること」を意味します。'
  },
  n2_k_25: {
    en: '方針 (houshin) means "policy", "course", or "objective".',
    ja: '「方針」は「ほうしん」と読みます。「物事を行う上での目指す方向や基本的な計画」を意味します。'
  },
  n2_k_26: {
    en: '普及 (fukyuu) means "diffusion", "spread", or "popularization".',
    ja: '「普及」は「ふきゅう」と読みます。「社会一般に広く行き渡り、親しまれるようになること」を意味します。'
  },
  n2_k_27: {
    en: '役割 (yakuwari) means "role" or "part".',
    ja: '「役割」は「やくわり」と読みます。「それぞれが受け持つべき役目や仕事の分担」を意味します。'
  },
  n2_k_28: {
    en: '期待 (kitai) means "expectation" or "anticipation".',
    ja: '「期待」は「きたい」と読みます。「将来そうなることを望み、楽しみに待つこと」を意味します。'
  },
  n2_k_29: {
    en: '責任 (sekinin) means "responsibility" or "duty".',
    ja: '「責任」は「せきにん」と読みます。「自分が引き受けた任務や、自分の行動の結果に対して果たすべき義務」を意味します。'
  },
  n2_k_30: {
    en: '組織 (soshiki) means "organization" or "system".',
    ja: '「組織」は「そしき」と読みます。「共通の目的のために、人々が体系的に組み合わされた集まり」を意味します。'
  }
};

async function fixListeningOverview() {
  console.log(`🔧 Patching ${path.basename(LISTENING_FILE)} for duplicate IDs...`);
  let content = await fs.readFile(LISTENING_FILE, 'utf8');

  // Match and replace specific duplicates to guarantee 100% correct targets
  const targets = [
    {
      from: `"id": "n2_listen_overview_custom_01",\n    "type": "listening",\n    "category": "listening",\n    "subCategory": "overview",\n    "lessonId": "overview_10"`,
      to: `"id": "n2_listen_overview_custom_010",\n    "type": "listening",\n    "category": "listening",\n    "subCategory": "overview",\n    "lessonId": "overview_10"`
    },
    {
      from: `"id": "n2_listen_overview_custom_02",\n    "type": "listening",\n    "category": "listening",\n    "subCategory": "overview",\n    "lessonId": "overview_11"`,
      to: `"id": "n2_listen_overview_custom_011",\n    "type": "listening",\n    "category": "listening",\n    "subCategory": "overview",\n    "lessonId": "overview_11"`
    },
    {
      from: `"id": "n2_listen_overview_custom_03",\n    "type": "listening",\n    "category": "listening",\n    "subCategory": "overview",\n    "lessonId": "overview_12"`,
      to: `"id": "n2_listen_overview_custom_012",\n    "type": "listening",\n    "category": "listening",\n    "subCategory": "overview",\n    "lessonId": "overview_12"`
    }
  ];

  let appliedCount = 0;
  for (const t of targets) {
    if (content.includes(t.from)) {
      content = content.replace(t.from, t.to);
      appliedCount++;
    } else {
      console.warn(`  ⚠️ Target not found in file: ${t.from.substring(0, 50)}...`);
    }
  }

  if (appliedCount > 0) {
    await fs.writeFile(LISTENING_FILE, content, 'utf8');
    console.log(`  ✅ Successfully patched ${appliedCount} duplicate IDs!`);
  } else {
    console.log(`  ℹ️ No duplicate IDs needed patching.`);
  }
}

async function fixQuestionsKanji() {
  console.log(`🔧 Patching ${path.basename(QUESTIONS_FILE)} for missing explanations...`);
  let content = await fs.readFile(QUESTIONS_FILE, 'utf8');
  let lines = content.split('\n');

  let patchCount = 0;

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];

    // Find if this line defines any of the targets
    for (const [id, exp] of Object.entries(KANJI_EXPLANATIONS)) {
      if (line.includes(`id: '${id}'`) && !line.includes('explanation:')) {
        // Construct the explanation object string
        const expStr = `explanation: { en: ${JSON.stringify(exp.en)}, ja: ${JSON.stringify(exp.ja)} }`;
        // Inject right before choices
        if (line.includes('choices:')) {
          lines[i] = line.replace('choices:', `${expStr}, choices:`);
          patchCount++;
        }
      }
    }
  }

  if (patchCount > 0) {
    await fs.writeFile(QUESTIONS_FILE, lines.join('\n'), 'utf8');
    console.log(`  ✅ Successfully injected ${patchCount} premium explanations!`);
  } else {
    console.log(`  ℹ️ No missing explanations needed patching.`);
  }
}

async function run() {
  try {
    await fixListeningOverview();
    await fixQuestionsKanji();
    console.log('\n🎉 All N2 corrective patches applied successfully.');
  } catch (e) {
    console.error('❌ Failed to apply patches:', e);
    process.exit(1);
  }
}

run();
