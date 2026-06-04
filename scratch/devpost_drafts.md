Devpostなどの公式応募フォームに入力する質問項目に対して、**今回実施したセキュリティ強化（Firebase AI Logic SDKへの移行）や最適化の取り組みを最大限にアピールできる英文**を作成しました。

そのままコピー＆ペースト（コピペ）してご使用いただけます。各項目の意味（日本語訳）もあわせて掲載しています。

---

### 1. Problem to solve (解決したい課題)
> **【日本語訳】**
> 語学学習者（JLPT、英検、TOEIC）は、高額な個人レッスンなしでは、双方向でリアルタイムな対話練習や発音評価、文脈に応じたフィードバックを得るのが難しい状況にあります。また、初期段階のAIエージェントのプロトタイプを本番運用に移行する際、クライアントサイドでのAPIキーの露出や、クォータの不正利用、データベースルールの脆弱性など、セキュリティ上の重大な課題が存在していました。

**【コピペ用英文】**
```text
Language learners (JLPT, Eiken, TOEIC) struggle to get affordable, interactive, and personalized speaking practice, pronunciation evaluations, and contextual feedback. At the same time, transitioning early-stage AI prototypes to production-grade applications poses severe security challenges, such as exposed client-side API keys, database rules vulnerability, and quota abuse risks.
```

---

### 2. Our solution (ソリューション・エージェントの仕組み)
> **【日本語訳】**
> Soya Project Eagleは、語学学習を没入感のある旅に変えるゲーム性の高い語学学習プラットフォームです。リアルタイムのAIスピーキングシミュレーション、レベル別単語ドリル、JSON構造化出力を活用した日記添削（Lines Diary）、JLPTの模擬試験などを提供します。私たちのエージェントは、すべてのマルチモーダルプロンプト、音声入力、発音評
<truncated 2843 bytes>
が非常にスムーズになりました。さらに、静的なSEOアセットを大量に公開する際にFirebase Hostingのストレージ容量制限に直面しましたが、特定の除外ルールを設定してデプロイ容量を80%削減し、最適化することに成功しました。

**【コピペ用英文】**
```text
We discovered that migrating client-side REST direct fetches to the official Firebase AI Logic SDK drastically cleaned up our codebase while entirely securing our AI credentials. We were amazed by the ultra-low latency of Gemini 3.5 Flash, making real-time voice-interactive pronunciation grading feel completely seamless. Additionally, we navigated Firebase Hosting storage quota limits during bulk releases of static SEO assets, leading us to implement strict configuration ignore rules that reduced our deployment bundle size by 80%.
```

---

### 6. Third-party integrations (サードパーティ連携と権利確認)
> **【日本語訳】**
> 安全な請求処理とVIPパス購入のためのStripe SDK/API、進捗メール通知のためのResend API、日本語テキスト解析用の標準npmライブラリ（Kuroshiro/Kuromoji）、音声フォーマット変換用のffmpeg。私たちは、使用しているすべての連携ライブラリおよびAPIについて、正当な権利および使用許可を保有していることを確認しています。

**【コピペ用英文】**
```text
Stripe SDK/API (for processing secure billing and VIP purchases), Resend API (for transactional emails and user progress notifications), and standard npm packages (Kuroshiro/Kuromoji for Japanese text parsing, fluent-ffmpeg for audio file formatting). We confirm that we have full rights and authorization to use all listed integrations.
```

---

提出期限までまだ余裕がありますので、デモ動画の準備などと合わせて、このテキストを貼り付けて準備を進めてください。素晴らしい結果になることを心より祈っております！