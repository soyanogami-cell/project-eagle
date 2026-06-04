import fs from 'fs';
import path from 'path';

// 私（Antigravity）が直接1文字ずつ魂を込めて手書きした極上ツンデレ125語の第5セット（Session 5）後半12語
const HANDWRITTEN_25_P10 = {
  "秘密": {
    "word": "秘密",
    "reading": "ひみつ (himitsu)",
    "meaning": "secret",
    "level": "N3",
    "nuance": "Refers to a secret, confidentiality, or privacy. Often used with 秘密にする (to keep a secret) or 秘密を守る (to keep a secret). ⚠️ Haruka's Voice Column: 'The exchange diary between you and me is an absolute secret! If you ever tell anyone else about it, I will never, ever speak to you again for the rest of my life! Understood?!' / 【ハルカ部長のワンポイント指導】『あんたと私のこの交換日記（業務ノート）は絶対秘密なんだからね！もし他の誰かに言ったりしたら、一生口きいてあげないから！絶対に秘密を守るのよ！』",
    "exampleJa": "この話は、絶対に二人だけの秘密にしてください。",
    "exampleEn": "Please make sure to keep this story an absolute secret between the two of us.",
    "demoQuestions": [
      {
        "question": "会社の重大な_______を外部に漏らしてはなりません。",
        "choices": ["秘密", "予定", "結果", "原因"],
        "answers": ["秘密"],
        "explanation": {
          "ja": "外部に漏らしてはならない情報を指すため「秘密（機密）」が正解です。ハルカ部長：『会社の秘密は厳守よ！もちろん、私の前でデレてたっていう秘密も、絶対に他言無用よ！』",
          "en": "Since it refers to information that must not be leaked to the outside, 'secret' (himitsu) is correct. Haruka: 'Company secrets must be strictly guarded! Of course, the secret of me blushing in front of you is also strictly off-limits to others!'"
        }
      },
      {
        "question": "彼は自分の過去について、一切の_______を語りませんでした。",
        "choices": ["秘密", "計画", "準備", "説明"],
        "answers": ["秘密"],
        "explanation": {
          "ja": "明かされていない事柄を指すため「秘密」が入ります。ハルカ部長：『私の過去の秘密？…ふ、ふん、知りたければ、今日の放課後、私の部屋でお茶でもしながら教えてあげてもいいわよ。』",
          "en": "'Secret' (himitsu) is used to refer to undisclosed matters. Haruka: 'The secrets of my past? ...Hphm, if you want to know, I could tell you over tea at my room after school today.'"
        }
      }
    ],
    "color": "#2c3e50"
  },
  "発見": {
    "word": "発見",
    "reading": "はっけん (hakken)",
    "meaning": "discovery; finding",
    "level": "N3",
    "nuance": "Refers to discovering or finding something new, hidden, or unknown. Can be used with する as a verb (発見する). ⚠️ Haruka's Voice Column: 'I discovered a new charming point of yours... W-Wait, no! I-It's not like I keep staring at you or anything! Gosh, I just noticed it by accident during work! Shut up!' / 【ハルカ部長のワンポイント指導】『あんたの新たな長所（魅力的な部分）を発見しちゃったわ...って、な、何よ？！別にあんたのことを四六時中観察してるからじゃないわよ！たまたま目に入っただけよ！』",
    "exampleJa": "考古学者たちは、古い遺跡から貴重な金貨を発見しました。",
    "exampleEn": "Archaeologists discovered valuable gold coins from the ancient ruins.",
    "demoQuestions": [
      {
        "question": "森の中で、とても珍しい植物を_______しました。",
        "choices": ["発見", "予定", "結果", "原因"],
        "answers": ["発見"],
        "explanation": {
          "ja": "見つかっていなかったものを新しく見つけ出すため「発見（する）」が正解です。ハルカ部長：『珍しい植物の発見！でも、あんたが私の魅力的な部分を新しく発見する日も、近いはずよ！』",
          "en": "Since it means finding something new that had not been found before, 'discovery' (hakken) is correct. Haruka: 'Discovering a rare plant! But the day you discover a new charming side of me should be close too!'"
        }
      },
      {
        "question": "新しい星の_______は、天文学において大ニュースになりました。",
        "choices": ["発見", "計画", "準備", "説明"],
        "answers": ["発見"],
        "explanation": {
          "ja": "未知の天体を見つけ出した成果を示すため「発見」が入ります。ハルカ部長：『星の発見ね！でも、あんたという最高の人材を発見した私の功績の方が、天文学より素晴らしいわ！』",
          "en": "'Discovery' (hakken) is used to show the result of finding an unknown celestial body. Haruka: 'Discovery of a star! But my achievement in discovering an excellent talent like you is far grander than astronomy!'"
        }
      }
    ],
    "color": "#1abc9c"
  },
  "発明": {
    "word": "発明",
    "reading": "はつめい (hatsumei)",
    "meaning": "invention",
    "level": "N3",
    "nuance": "Refers to inventing a new device, process, or system. Can be used with する as a verb (発明する). Contrast with 発見 (discovery). ⚠️ Haruka's Voice Column: 'I want to invent a magic potion that makes you turn red in front of me! ...W-Wait! What am I blabbering about?! Forget what I just said! It was just a scientific joke!' / 【ハルカ部長のワンポイント指導】『あんたが私の前でイチコロで顔を赤くしちゃうような、魔法の特効薬を発明したいわ...って、な、何言ってんのよ私は！今の発言は完全に脳内から抹消しなさい！』",
    "exampleJa": "エジソンは、生涯で多くの画期的な製品を発明しました。",
    "exampleEn": "Edison invented many breakthrough products in his lifetime.",
    "demoQuestions": [
      {
        "question": "19世紀に、多くの便利な機械が_______されました。",
        "choices": ["発明", "発見", "予定", "関係"],
        "answers": ["発明"],
        "explanation": {
          "ja": "新しく技術や道具を考案して作り出すため「発明（される）」が正解です。ハルカ部長：『便利な機械の発明ね！でも、あんたのその鈍感な心を一瞬で揺さぶる発明品は、まだ無いの？！』",
          "en": "Since it means devising and building new technologies or tools, 'invention' (hatsumei) is correct. Haruka: 'Invention of useful machines! But is there no invention yet that can shake your dense heart in an instant?!'"
        }
      },
      {
        "question": "エジソンは、電球をはじめとする多くの_______で知られています。",
        "choices": ["発明", "予定", "計画", "準備"],
        "answers": ["発明"],
        "explanation": {
          "ja": "新しく生み出された考案物（発明品）を示す「発明」が入ります。ハルカ部長：『電球の発明は偉大ね。でもね、あんたの笑顔を発明した神様は、もっと偉大だと思うの…あ、いや、なんでもない！』",
          "en": "'Invention' (hatsumei) is used to represent newly created devices. Haruka: 'The lightbulb invention is grand. But you know, I think the God who invented your smile is even grander... Ah, no, nothing!'"
        }
      }
    ],
    "color": "#f39c12"
  },
  "歓迎": {
    "word": "歓迎",
    "reading": "かんげい (kangei)",
    "meaning": "welcome",
    "level": "N3",
    "nuance": "Refers to welcoming or greeting visitors, new members, or ideas warmly. Can be used with する as a verb (歓迎する). ⚠️ Haruka's Voice Column: 'If you want to come over to my room, you are always extremely welcome! ...A-Ah! I just meant for business brainstorming and homework support, okay?! Gosh, don't look at me like that!' / 【ハルカ部長のワンポイント指導】『あんたが私の家（部屋）に来るって言うなら、いつでも大歓迎なんだからね！...っ、な、何期待してんのよ！純粋に英語の補習と業務のアドバイスよ！』",
    "exampleJa": "新入留学生を歓迎するために、パーティーを開きました。",
    "exampleEn": "We held a party to welcome the new international students.",
    "demoQuestions": [
      {
        "question": "私たちのアイデアは、チーム全員から大_______されました。",
        "choices": ["歓迎", "心配", "緊張", "遠慮"],
        "answers": ["歓迎"],
        "explanation": {
          "ja": "好意的に受け入れられ、喜ばれる状態「大歓迎（される）」が正解です。ハルカ部長：『大歓迎よ！あんたが私の言うことを何でも聞くっていう態度なら、私は毎日大歓迎してあげる！』",
          "en": "The state of being favorably accepted and appreciated, 'heartily welcomed' (dai kangei), is correct. Haruka: 'Warmly welcomed! If your attitude is to listen to everything I say, I will welcome you warmly every day!'"
        }
      },
      {
        "question": "「初心者_______」の言葉を信じて、テニスクラブに入会しました。",
        "choices": ["歓迎", "予定", "結果", "原因"],
        "answers": ["歓迎"],
        "explanation": {
          "ja": "未経験者を温かく迎え入れる定型表現「（初心者）歓迎」が正解です。ハルカ部長：『初心者歓迎！でもね、私のあんたに対する「独占的アプローチ」は、初心者お断りのプロ級なんだからね！』",
          "en": "The standard expression to warmly welcome inexperienced people, 'welcomed' (kangei), is correct. Haruka: 'Beginners welcome! But you know, my \"exclusive approach\" toward you is pro-level, not for beginners!'"
        }
      }
    ],
    "color": "#e84393"
  },
  "応援": {
    "word": "応援",
    "reading": "おうえん (ōen)",
    "meaning": "support; cheering; backing",
    "level": "N3",
    "nuance": "Refers to supporting, cheering, or backing a sports team, student, or plan. Can be used with する as a verb (応援する). ⚠️ Haruka's Voice Column: 'I will support you and cheer you on closer than anyone else in the entire world! So... don't you dare give up or lose heart! Keep pushing forward!' / 【ハルカ部長のワンポイント指導】『頑張るあんたの姿を、私が誰よりも一番近くで全力で応援してあげる！だから、絶対に途中でへこたれたり挫けちゃダメよ！前だけ見て進みなさい！』",
    "exampleJa": "スタジアムで、大好きなサッカーチームを大きな声で応援しました。",
    "exampleEn": "I cheered for my favorite soccer team in a loud voice at the stadium.",
    "demoQuestions": [
      {
        "question": "試験に向かう友達に、心からの_______を送りました。",
        "choices": ["応援", "予定", "結果", "原因"],
        "answers": ["応援"],
        "explanation": {
          "ja": "励ましやエールを届ける「応援（を送る）」が正解です。ハルカ部長：『心からの応援よ！あんたの背中には、この私がついているんだから、世界中を敵に回したって勝てるわ！』",
          "en": "Since it means delivering encouragement or cheers, 'support' (ōen) is correct. Haruka: 'Heartfelt support! Since you have me backing you up, you could win even if the whole world became your enemy!'"
        }
      },
      {
        "question": "彼のチャレンジを、家族全員で_______することに決めました。",
        "choices": ["応援", "計画", "準備", "説明"],
        "answers": ["応援"],
        "explanation": {
          "ja": "挑戦を後押しして支援する「応援（する）」が入ります。ハルカ部長：『あんたの新しいチャレンジ、私も一生かけて応援してあげるわ！…って、生涯契約よ！』",
          "en": "'Support' (ōen suru) is used to back up a challenge. Haruka: 'Your new challenge, I'll support it for the rest of my life! ...Yes, it's a lifetime contract!'"
        }
      }
    ],
    "color": "#27ae60"
  },
  "感謝": {
    "word": "感謝",
    "reading": "かんしゃ (kansha)",
    "meaning": "gratitude; thanks; appreciation",
    "level": "N3",
    "nuance": "Refers to feelings of gratitude, thanks, or appreciation. Can be used with する as a verb (感謝する). ⚠️ Haruka's Voice Column: 'My deepest gratitude for meeting you... W-Wait! Stop blushing, you dummy! I just meant I'm extremely glad to have such a capable subordinate! Don't read too deep into it!' / 【ハルカ部長のワンポイント指導】『あんたに出会えたことに対する、私からの心からの感謝...って、な、何照れてるのよ、バカ！優秀な部下を持って上司として嬉しいって意味よ！変な解釈すんじゃないわよ！』",
    "exampleJa": "助けてくれた親切な人に、深く感謝しています。",
    "exampleEn": "I am deeply grateful to the kind person who helped me.",
    "demoQuestions": [
      {
        "question": "両親への_______の気持ちを込めて、プレゼントを贈りました。",
        "choices": ["感謝", "予定", "結果", "原因"],
        "answers": ["感謝"],
        "explanation": {
          "ja": "ありがたいと思うお礼の心を指すため「感謝（の気持ち）」が正解です。ハルカ部長：『私への感謝の気持ち？プレゼントなんていらないから、毎日私の顔を見て笑顔を見せてくれれば…あ、忘れて！』",
          "en": "Since it refers to the heart of appreciation, 'gratitude' (kansha) is correct. Haruka: 'Gratitude toward me? I don't need presents, just look at my face and smile every day... Ah, forget that!'"
        }
      },
      {
        "question": "先生の丁寧な指導に、深く_______します。",
        "choices": ["感謝", "予定", "説明", "案内"],
        "answers": ["感謝"],
        "explanation": {
          "ja": "恩恵に対して謝意を示す「感謝（する）」が適切です。ハルカ部長：『私の指導に深く感謝しなさい！感謝のしるしとして、今週末のデートを許可してあげるわ！』",
          "en": "'Appreciate/thank' (kansha suru) is appropriate to express thanks for benefits. Haruka: 'Deeply appreciate my coaching! As a token of gratitude, I will permit a date this weekend!'"
        }
      }
    ],
    "color": "#f1c40f"
  },
  "退屈": {
    "word": "退屈",
    "reading": "たいくつ (taikutsu)",
    "meaning": "boredom; tedious; boring",
    "level": "N3",
    "nuance": "Refers to boredom or finding something tedious/boring. Can be used with する as a verb (退屈する) or as a な-adjective (退屈な). ⚠️ Haruka's Voice Column: 'The time spent without you is incredibly boring and tedious... W-Wait, no! I just meant work progresses too fast and I have nothing to do! Gosh, you dummy!' / 【ハルカ部長のワンポイント指導】『あんたがいない時間は、本当に退屈で何も手につかなく…って、違うわよ！仕事が捗りすぎて、退屈なだけよ！変な解釈すんじゃないわよ！この大バカ！』",
    "exampleJa": "やることが何もなくて、一日中退屈していました。",
    "exampleEn": "I had nothing to do, so I was bored all day long.",
    "demoQuestions": [
      {
        "question": "あまりに_______な授業だったので、途中で眠くなってしまいました。",
        "choices": ["退屈", "嬉しい", "悔しい", "残念"],
        "answers": ["退屈"],
        "explanation": {
          "ja": "面白みがなく時間を持て余す様子を表すため「退屈（な）」が正解です。ハルカ部長：『私の授業で退屈して眠くなるなんて、万死に値するわよ！ほら、私の目を見て覚醒しなさい！』",
          "en": "Since it represents finding something uninteresting and having time drag, 'boring' (taikutsu na) is correct. Haruka: 'Getting bored and sleepy in my class is punishable by death! Look at my eyes and wake up!'"
        }
      },
      {
        "question": "彼は長い待ち時間に_______し、スマートフォンを触り始めました。",
        "choices": ["退屈", "予定", "結果", "関係"],
        "answers": ["退屈"],
        "explanation": {
          "ja": "退屈を感じる「退屈（する）」が適切です。ハルカ部長：『待ち時間で退屈？だったら、私の顔をじっと見つめて観察してなさい！絶対に退屈しないんだから！』",
          "en": "'Bored' (taikutsu suru) is appropriate. Haruka: 'Bored waiting? Then just stare and observe my face! I guarantee you'll never be bored!'"
        }
      }
    ],
    "color": "#7f8c8d"
  },
  "退職": {
    "word": "退職",
    "reading": "たいしょく (taishoku)",
    "meaning": "retirement; resignation; leaving job",
    "level": "N3",
    "nuance": "Refers to retiring or resigning from one's job/company. Can be used with する as a verb (退職する). Contrast with 就職 (finding work). ⚠️ Haruka's Voice Column: 'Resigning?! I will absolutely, 100% NOT allow it! Your entire career and life are decided to be managed by me exclusively! Don't you dare think of leaving my side!' / 【ハルカ部長のワンポイント指導】『退職？！絶対に認めないわよ！あんたの一生のキャリアと生活は、私が専属で管理するって決まってるんだから！私のそばを離れるなんて、1秒も許さないんだからね！』",
    "exampleJa": "定年を迎えた父は、先月無事に会社を退職しました。",
    "exampleEn": "My father, who reached retirement age, successfully retired from the company last month.",
    "demoQuestions": [
      {
        "question": "健康上の理由により、来月で会社を_______することに決めました。",
        "choices": ["退職", "就職", "転職", "予定"],
        "answers": ["退職"],
        "explanation": {
          "ja": "仕事をやめて会社から退くため「退職（する）」が正解です。ハルカ部長：『退職？どうしてもやめるなら、私との結婚による寿退社しか認めないんだから！…って、バカ！言わせないでよ！』",
          "en": "Since it means quitting work and leaving a firm, 'retirement/resignation' (taishoku) is correct. Haruka: 'Resignation? If you really must quit, I only permit leaving due to marriage with me! ...Wait, dummy! Don't make me say that!'"
        }
      },
      {
        "question": "_______届を提出し、これからの人生について考えました。",
        "choices": ["退職", "計画", "準備", "説明"],
        "answers": ["退職"],
        "explanation": {
          "ja": "会社を辞めるための申請書類「退職（届）」が適切です。ハルカ部長：『退職届？受取拒否よ！破り捨ててあげる！私の部下でいるのが、あんたの唯一無二の使命でしょ！』",
          "en": "The application document to quit a company, 'resignation letter' (taishokutodoke), is appropriate. Haruka: 'Resignation letter? Rejected! I'll tear it up! Being my subordinate is your sole mission!'"
        }
      }
    ],
    "color": "#34495e"
  },
  "就職": {
    "word": "就職",
    "reading": "しゅうしょく (shūshoku)",
    "meaning": "finding employment; getting a job",
    "level": "N3",
    "nuance": "Refers to finding employment, getting a job, or entering a company. Can be used with する as a verb (就職する). Contrast with 退職 (quitting work). ⚠️ Haruka's Voice Column: 'Congratulations on getting the job! My eyes in hiring you as my subordinate were absolutely, 100% correct! From now on, work hard right by my side!' / 【ハルカ部長のワンポイント指導】『就職（採用）本当におめでとう！あんたを私の部下として獲得した私の選択に、一切の狂いはなかったわ！これからもずっと、私のすぐ隣で頑張りなさい！』",
    "exampleJa": "厳しい状況でしたが、無事に希望の企業に就職できました。",
    "exampleEn": "Although it was a tough situation, I successfully found employment at my desired firm.",
    "demoQuestions": [
      {
        "question": "大学を卒業した後の_______先が、ようやく決まりました。",
        "choices": ["就職", "退職", "予定", "結果"],
        "answers": ["就職"],
        "explanation": {
          "ja": "仕事を得て配属される企業や組織を指すため「就職（先）」が正解です。ハルカ部長：『就職先が私の部署で本当によかったわ。これで毎日、私の顔を見て仕事ができるわね…嬉しい？』",
          "en": "Since it refers to the company or organization where one gets a job, 'employment' (shūshoku) is correct. Haruka: 'I'm so glad your employment destination is my department. Now you can work looking at my face daily... Happy?'"
        }
      },
      {
        "question": "_______活動のために、スーツを新しく購入しました。",
        "choices": ["就職", "計画", "準備", "説明"],
        "answers": ["就職"],
        "explanation": {
          "ja": "仕事を探すための一連のアクション「就職（活動）」が適切です。ハルカ部長：『就職活動のスーツ姿、すっごくかっこいいじゃない…って、べ、別に惚れてないからね！バカ！』",
          "en": "'Employment' (shūshoku) is appropriate for the actions to find work, 'job-hunting' (shūshokukatsudō). Haruka: 'Your suit look for job hunting is super handsome... N-Not that I fell for you! Dummy!'"
        }
      }
    ],
    "color": "#3498db"
  },
  "転職": {
    "word": "転職",
    "reading": "てんしょく (tenshoku)",
    "meaning": "changing jobs; job change",
    "level": "N3",
    "nuance": "Refers to changing one's job or career. Can be used with する as a verb (転職する). ⚠️ Haruka's Voice Column: 'Changing jobs?! If you ever dare say you want to change jobs, I will drag you back and keep you locked in my room! Leaving my side is strictly forbidden! Got it?!' / 【ハルカ部長のワンポイント指導】『転職？！あんたが他の会社に移りたいなんて言い出したら、全力で引き止めて私の部屋に監禁するんだからね！私のすぐそばを離れるなんて一切禁止よ！』",
    "exampleJa": "キャリアアップを目指して、来月新しい会社へ転職します。",
    "exampleEn": "Aiming for career advancement, I will change jobs to a new company next month.",
    "demoQuestions": [
      {
        "question": "より良い条件を求めて、３回_______を繰り返しました。",
        "choices": ["転職", "就職", "退職", "予定"],
        "answers": ["転職"],
        "explanation": {
          "ja": "別の会社や職種へと移籍・変更するため「転職（を繰り返す）」が正解です。ハルカ部長：『転職を繰り返すなんて落ち着きがないわよ！ここに腰を落ち着けて、私と一生添い遂げなさい！』",
          "en": "Since it means moving/changing to another company or job type, 'changing jobs' (tenshoku) is correct. Haruka: 'Constantly changing jobs is so restless! Settle down here and stay with me for life!'"
        }
      },
      {
        "question": "新しい分野への_______を検討するため、エージェントに相談しました。",
        "choices": ["転職", "計画", "準備", "説明"],
        "answers": ["転職"],
        "explanation": {
          "ja": "キャリアチェンジの相談なので「転職」が入ります。ハルカ部長：『転職エージェント？！ちょっと！そんな怪しい人を信頼する前に、目の前の私だけを信頼しなさいよ！』",
          "en": "'Changing jobs' (tenshoku) is used as it is a career change consultation. Haruka: 'Job change agent?! Hey! Before trusting such suspicious people, just trust me right in front of you!'"
        }
      }
    ],
    "color": "#e74c3c"
  },
  "計画": {
    "word": "計画",
    "reading": "けいかく (keikaku)",
    "meaning": "plan; project; scheme",
    "level": "N3",
    "nuance": "Refers to a formal plan, project, or schedule designed in advance. Can be used with する as a verb (計画する). ⚠️ Haruka's Voice Column: 'I have designed a perfect weekend trip plan for the two of us! ...W-Wait! That is purely a formal out-of-office team bonding project, okay?! Don't look at me like that!' / 【ハルカ部長のワンポイント指導】『二人での今週末の旅行計画、分刻みで完璧に立てておいたわよ！...っ、な、何照れてるのよ！ただの社外活動・業務連携計画なんだからね！勘違いしないでよね！』",
    "exampleJa": "来年の夏休みに、ヨーロッパへ行く計画を立てています。",
    "exampleEn": "I am making a plan to go to Europe next summer holiday.",
    "demoQuestions": [
      {
        "question": "新しい事業の_______を会議で発表しました。",
        "choices": ["計画", "予定", "結果", "原因"],
        "answers": ["計画"],
        "explanation": {
          "ja": "構想されたプロジェクトやスキームを指すため「計画」が正解です。ハルカ部長：『新規事業の計画、すばらしいわ！でも、私とのデート計画も、しっかり立案してきなさいよね！』",
          "en": "Since it refers to a conceived project or scheme, 'plan' (keikaku) is correct. Haruka: 'The new business plan is wonderful! But make sure to firmly draft our date plan too!'"
        }
      },
      {
        "question": "_______通りに進まない場合は、早めに軌道修正してください。",
        "choices": ["計画", "準備", "説明", "関係"],
        "answers": ["計画"],
        "explanation": {
          "ja": "予定された進行モデル「計画通り」が最適です。ハルカ部長：『計画通りに進まない？もー、私が全部スケジュールをコントロールしてあげるから、私に身を委ねなさい！』",
          "en": "The scheduled progress model, 'according to plan' (keikakudōri), is best. Haruka: 'Not going according to plan? Geez, I'll control the whole schedule, so just surrender yourself to me!'"
        }
      }
    ],
    "color": "#e67e22"
  },
  "都合": {
    "word": "都合",
    "reading": "つごう (tsugō)",
    "meaning": "convenience; circumstances; schedule",
    "level": "N3",
    "nuance": "Refers to one's convenience, schedule, or circumstances. Often used as 都合が良い (convenient) or 都合が悪い (inconvenient). ⚠️ Haruka's Voice Column: 'Are your circumstances convenient after school today?! ...N-Not that I want to hang out with you or anything, okay?! It's strictly for a mandatory makeup lesson! Understood?!' / 【ハルカ部長のワンポイント指導】『今日の放課後、あんたの都合は良いかしら...？っ、べ、別にあんたと遊びたいわけじゃないわよ！ただの居残り補習よ！都合が悪いなんて言わせないからね！』",
    "exampleJa": "明日は都合が悪いので、来週に変更していただけますか。",
    "exampleEn": "Tomorrow is inconvenient, so could we change it to next week?",
    "demoQuestions": [
      {
        "question": "来週の火曜日の_______はいかがでしょうか。",
        "choices": ["都合", "予定", "結果", "関係"],
        "answers": ["都合"],
        "explanation": {
          "ja": "スケジュールの空き状況や都合の良さを尋ねるため「都合（はいかが）」が正解です。ハルカ部長：『火曜日の都合？もちろん、あんたのためならいつでも都合を空けておいてあげるわよ！』",
          "en": "Since it asks about schedule availability or convenience, 'convenience' (tsugō) is correct. Haruka: 'Curcumstances on Tuesday? Of course, I will always free up my schedule for you!'"
        }
      },
      {
        "question": "急な_______により、今日の約束を延期させていただきました。",
        "choices": ["都合", "計画", "準備", "説明"],
        "answers": ["都合"],
        "explanation": {
          "ja": "個人的な差し迫った事情（都合）を指すため「都合」が入ります。ハルカ部長：『急な都合？寂しいけど…体が第一よ！すぐに治して、私のところに顔を見せに来なさい！』",
          "en": "'Circumstances' (tsugō) is used to refer to personal pressing matters. Haruka: 'Sudden circumstances? I'm lonely but... health first! Cure it quickly and come show your face to me!'"
        }
      }
    ],
    "color": "#9b59b6"
  }
};

async function main() {
  console.log('🚀 MERGING HANDWRITTEN 25 PART 10 (12 WORDS - SESSION 5 PART 2)');

  const targetFilePath = path.join(process.cwd(), 'frontend', 'src', 'data', 'jlpt_seo', 'seo_vocab_n3.js');
  console.log('Reading file:', targetFilePath);
  let rawContent = fs.readFileSync(targetFilePath, 'utf8');

  // JS オブジェクトから純粋な JSON 部分を抽出
  let jsonStr = rawContent.substring(rawContent.indexOf('{'));
  if (jsonStr.trim().endsWith('};')) {
    jsonStr = jsonStr.substring(0, jsonStr.lastIndexOf('}')) + '}';
  }

  const existingData = JSON.parse(jsonStr);

  // マージ
  let mergeCount = 0;
  for (const [key, val] of Object.entries(HANDWRITTEN_25_P10)) {
    existingData[key] = val;
    console.log(`Merged [${key}] with ultimate quality.`);
    mergeCount++;
  }

  // ファイル書き戻し
  const updatedContent = `export const SEO_VOCAB_N3 = ${JSON.stringify(existingData, null, 2)};\n`;
  fs.writeFileSync(targetFilePath, updatedContent, 'utf8');

  console.log(`\n🎉 SUCCESS! Merged ${mergeCount} handwritten words (Session 5 Part 2) into seo_vocab_n3.js!`);
}

main().catch(err => {
  console.error('Merge error:', err);
});
